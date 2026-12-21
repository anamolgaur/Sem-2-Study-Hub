/* BAITE101 Module 2: Sequential circuits. Lessons m2-1 to m2-6. */
COURSE.lessons.push({
  id: 'm2-1',
  mod: 2,
  title: 'Sequential circuits and latches',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">A sequential circuit remembers. Its output depends on the inputs <b>and</b> on what happened before, which is stored in memory elements. The simplest memory element is the latch, built from two gates with feedback.</p>

<h2>Combinational vs sequential</h2>
<p>In Module 1 every circuit was <b>combinational</b>: the outputs were a fixed function of the present inputs, like $S=A\oplus B$. A <b>sequential</b> circuit has a combinational part plus <b>memory elements</b>. The memory outputs (the <b>present state</b>) are fed back into the combinational part, which decides the <b>next state</b> and the outputs.</p>
<div class="tw"><table><tr><th class="l">Combinational</th><th class="l">Sequential</th></tr>
<tr><td class="l">Output = f(present inputs)</td><td class="l">Output = f(present inputs, present state)</td></tr>
<tr><td class="l">No memory, no feedback</td><td class="l">Memory elements with feedback</td></tr>
<tr><td class="l">Adders, MUX, decoders</td><td class="l">Latches, flip-flops, registers, counters</td></tr>
<tr><td class="l">Described by a truth table</td><td class="l">Described by a state table / state diagram</td></tr></table></div>
<p>There are two kinds of sequential circuit:</p>
<ul><li><b>Synchronous</b>: the state can change only at discrete instants set by a <b>clock</b> signal. Memory elements are clocked flip-flops. Almost everything in this module is synchronous.</li>
<li><b>Asynchronous</b>: the state can change whenever an input changes. Latches and ripple counters behave this way.</li></ul>
<div class="box def"><p class="t">Key words</p>
<p>$Q(t)$ = <b>present state</b> (the value stored now). $Q(t+1)$ = <b>next state</b> (the value after the next change). We also write $Q^+$ for $Q(t+1)$. A memory element that stores one bit has two stable states, $Q=1$ (<b>set</b>) and $Q=0$ (<b>reset</b> or clear), and two outputs $Q$ and $\overline{Q}$.</p></div>

<h2>SR latch with NOR gates</h2>
<p>Cross-couple two NOR gates: each output feeds an input of the other gate.</p>
<svg viewBox="0 0 330 165" class="fig" role="img" aria-label="Cross-coupled latch"><path d="M130,30 Q156.18,30 167.4,47 Q156.18,64 130,64 Q140.2,47 130,30 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="171.4" cy="47" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M130,110 Q156.18,110 167.4,127 Q156.18,144 130,144 Q140.2,127 130,110 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="171.4" cy="127" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="175.4" y1="47" x2="290" y2="47" stroke="currentColor" stroke-width="1.4"/><line x1="175.4" y1="127" x2="290" y2="127" stroke="currentColor" stroke-width="1.4"/><text x="298" y="51" fill="currentColor" font-size="13" text-anchor="start">Q</text><text x="298" y="131" fill="currentColor" font-size="13" text-anchor="start">Q&#773;</text><circle cx="240" cy="47" r="2.6" fill="currentColor"/><circle cx="240" cy="127" r="2.6" fill="currentColor"/><path d="M240,47 L240,80 L110,100 L110,119 L136,119" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M240,127 L240,94 L100,74 L100,55 L136,55" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="30" y1="39" x2="136" y2="39" stroke="currentColor" stroke-width="1.4"/><text x="24" y="43" fill="currentColor" font-size="13" text-anchor="end">R</text><line x1="30" y1="135" x2="136" y2="135" stroke="currentColor" stroke-width="1.4"/><text x="24" y="139" fill="currentColor" font-size="13" text-anchor="end">S</text></svg>
<p>From the figure, $Q=\overline{R+\overline{Q}}$ and $\overline{Q}=\overline{S+Q}$. Remember that a NOR output is 1 only when <b>both</b> its inputs are 0, so a 1 on any input forces the output to 0.</p>
<ul><li>$S=1,R=0$: the lower gate has a 1 input, so $\overline{Q}=0$. The upper gate now sees $R=0,\overline{Q}=0$, so $Q=1$. The latch is <b>set</b>.</li>
<li>$S=0,R=0$ after that: the lower gate sees $S=0,Q=1$, so $\overline{Q}$ stays 0 and $Q$ stays 1. The latch <b>holds</b> (remembers) the last value.</li>
<li>$S=0,R=1$: $Q=0$, then $\overline{Q}=1$. The latch is <b>reset</b>.</li>
<li>$S=1,R=1$: both gates have a 1 input, so $Q=\overline{Q}=0$. The outputs are no longer complements. Worse, if $S$ and $R$ then return to 0 together, both gates try to go to 1 and whichever is faster wins. The final state is unpredictable, so $S=R=1$ is <b>forbidden</b>.</li></ul>
<div class="tw"><table><tr><th>$S$</th><th>$R$</th><th>$Q$</th><th>$\overline{Q}$</th><th class="l">Action</th></tr>
<tr><td>0</td><td>0</td><td colspan="2">previous values</td><td class="l">hold (no change)</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>1</td><td class="l">reset</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>0</td><td class="l">set</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>0</td><td class="l">forbidden</td></tr></table></div>

<h2>$\overline{S}\,\overline{R}$ latch with NAND gates</h2>
<p>Cross-coupled NAND gates give the same idea with <b>active-low</b> inputs. A NAND output is 0 only when both inputs are 1, so a 0 on any input forces the output to 1.</p>
<svg viewBox="0 0 330 165" class="fig" role="img" aria-label="Cross-coupled latch"><path d="M130,30 L150.4,30 A17,17 0 0 1 150.4,64 L130,64 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="171.4" cy="47" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M130,110 L150.4,110 A17,17 0 0 1 150.4,144 L130,144 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="171.4" cy="127" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="175.4" y1="47" x2="290" y2="47" stroke="currentColor" stroke-width="1.4"/><line x1="175.4" y1="127" x2="290" y2="127" stroke="currentColor" stroke-width="1.4"/><text x="298" y="51" fill="currentColor" font-size="13" text-anchor="start">Q</text><text x="298" y="131" fill="currentColor" font-size="13" text-anchor="start">Q&#773;</text><circle cx="240" cy="47" r="2.6" fill="currentColor"/><circle cx="240" cy="127" r="2.6" fill="currentColor"/><path d="M240,47 L240,80 L110,100 L110,119 L130,119" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M240,127 L240,94 L100,74 L100,55 L130,55" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="30" y1="39" x2="130" y2="39" stroke="currentColor" stroke-width="1.4"/><text x="24" y="43" fill="currentColor" font-size="13" text-anchor="end">S&#773;</text><line x1="30" y1="135" x2="130" y2="135" stroke="currentColor" stroke-width="1.4"/><text x="24" y="139" fill="currentColor" font-size="13" text-anchor="end">R&#773;</text></svg>
<div class="tw"><table><tr><th>$\overline{S}$</th><th>$\overline{R}$</th><th>$Q$</th><th>$\overline{Q}$</th><th class="l">Action</th></tr>
<tr><td>1</td><td>1</td><td colspan="2">previous values</td><td class="l">hold</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td class="l">set</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="l">reset</td></tr>
<tr><td>0</td><td>0</td><td>1</td><td>1</td><td class="l">forbidden</td></tr></table></div>

<h2>Gated (clocked) SR latch</h2>
<p>Add an enable input $En$ (often the clock): two extra NAND gates pass $S$ and $R$ to a NAND latch only while $En=1$. With $En=0$ the latch holds, whatever $S$ and $R$ do. With $En=1$ it behaves as an active-high SR latch.</p>
<div class="box formula"><p class="t">Gated SR latch (En = 1)</p>
<p>$$Q(t+1)=S+\overline{R}\,Q(t),\qquad SR=0 \text{ (forbidden: } S=R=1\text{)}$$
With $En=0$: $Q(t+1)=Q(t)$.</p></div>

<h2>Gated D latch</h2>
<p>The forbidden input is a nuisance. Feed the gated SR latch with $S=D$ and $R=\overline{D}$ through an inverter. Now $S$ and $R$ are always complements, so $S=R=1$ can never happen.</p>
<svg viewBox="0 0 450 165" class="fig" role="img" aria-label="Gated D latch built from four NAND gates and an inverter"><g transform="translate(120,0)"><path d="M130,30 L150.4,30 A17,17 0 0 1 150.4,64 L130,64 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="171.4" cy="47" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M130,110 L150.4,110 A17,17 0 0 1 150.4,144 L130,144 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="171.4" cy="127" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="175.4" y1="47" x2="290" y2="47" stroke="currentColor" stroke-width="1.4"/><line x1="175.4" y1="127" x2="290" y2="127" stroke="currentColor" stroke-width="1.4"/><text x="298" y="51" fill="currentColor" font-size="13" text-anchor="start">Q</text><text x="298" y="131" fill="currentColor" font-size="13" text-anchor="start">Q&#773;</text><circle cx="240" cy="47" r="2.6" fill="currentColor"/><circle cx="240" cy="127" r="2.6" fill="currentColor"/><path d="M240,47 L240,80 L110,100 L110,119 L130,119" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M240,127 L240,94 L100,74 L100,55 L130,55" stroke="currentColor" fill="none" stroke-width="1.4"/></g><path d="M150,26 L165.6,26 A13,13 0 0 1 165.6,52 L150,52 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="182.6" cy="39" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M150,122 L165.6,122 A13,13 0 0 1 165.6,148 L150,148 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="182.6" cy="135" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="186.6" y1="39" x2="250" y2="39" stroke="currentColor" stroke-width="1.4"/><line x1="186.6" y1="135" x2="250" y2="135" stroke="currentColor" stroke-width="1.4"/><line x1="34" y1="33" x2="150" y2="33" stroke="currentColor" stroke-width="1.4"/><text x="8" y="37" fill="currentColor" font-size="13" text-anchor="start">D</text><circle cx="60" cy="33" r="2.6" fill="currentColor"/><path d="M60,33 L60,141 L86,141" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M86,133 L86,149 L104,141 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="108" cy="141" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="112" y1="141" x2="150" y2="141" stroke="currentColor" stroke-width="1.4"/><line x1="34" y1="87" x2="130" y2="87" stroke="currentColor" stroke-width="1.4"/><text x="8" y="91" fill="currentColor" font-size="13" text-anchor="start">En</text><circle cx="130" cy="87" r="2.6" fill="currentColor"/><path d="M130,45 L130,129" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="130" y1="45" x2="150" y2="45" stroke="currentColor" stroke-width="1.4"/><line x1="130" y1="129" x2="150" y2="129" stroke="currentColor" stroke-width="1.4"/></svg>
<div class="box"><p class="t">Gated D latch</p>
<p>$En=1$: $Q=D$ (the output follows the input; the latch is <b>transparent</b>).<br>$En=0$: $Q$ holds the value $D$ had at the moment $En$ went to 0.</p></div>
<div class="tw"><table><tr><th>$En$</th><th>$D$</th><th>$Q(t+1)$</th><th class="l">Action</th></tr>
<tr><td>0</td><td>X</td><td>$Q(t)$</td><td class="l">no change</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td class="l">reset</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td class="l">set</td></tr></table></div>
<p>Because a latch responds to the <b>level</b> of $En$ for the whole time it is high, it is called <b>level-sensitive</b> (level-triggered). The next lesson shows why that causes trouble and how flip-flops fix it.</p>

<div class="wex"><p class="lab">Worked example 1 · NOR latch trace</p>
<p class="q">A NOR SR latch starts with $Q=0$. The inputs $(S,R)$ are applied in order: $10,\ 00,\ 01,\ 00,\ 11,\ 00$. Find $Q$ and $\overline{Q}$ after each input.</p>
<p class="sol">Solution</p><ol>
<li>$SR=10$: set, so $Q=1,\ \overline{Q}=0$.</li>
<li>$SR=00$: hold, so $Q=1,\ \overline{Q}=0$.</li>
<li>$SR=01$: reset, so $Q=0,\ \overline{Q}=1$.</li>
<li>$SR=00$: hold, so $Q=0,\ \overline{Q}=1$.</li>
<li>$SR=11$: both NOR gates have a 1 input, so $Q=0,\ \overline{Q}=0$ (not complements).</li>
<li>$SR=00$ straight after $11$: both gates switch towards 1 at once and the faster gate wins. The state is unpredictable.</li></ol>
<p class="ans">Answer: $Q=1,1,0,0,0,?$ and $\overline{Q}=0,0,1,1,0,?$. The last two steps show why $S=R=1$ is forbidden.</p></div>

<div class="wex"><p class="lab">Worked example 2 · NAND latch trace</p>
<p class="q">A NAND $\overline{S}\,\overline{R}$ latch starts reset ($Q=0$). Apply $(\overline{S},\overline{R})=11,\ 01,\ 11,\ 10,\ 11,\ 00$. Find $Q$ each time.</p>
<p class="sol">Solution</p><ol>
<li>$11$: both inputs inactive (high), hold: $Q=0$.</li>
<li>$01$: $\overline{S}=0$ is active, set: $Q=1$.</li>
<li>$11$: hold: $Q=1$.</li>
<li>$10$: $\overline{R}=0$ is active, reset: $Q=0$.</li>
<li>$11$: hold: $Q=0$.</li>
<li>$00$: both active, so $Q=\overline{Q}=1$: forbidden.</li></ol>
<p class="ans">Answer: $Q=0,1,1,0,0$, then the forbidden state $Q=\overline{Q}=1$.</p></div>

<div class="wex"><p class="lab">Worked example 3 · Gated D latch</p>
<p class="q">A gated D latch starts with $Q=0$. Apply $(En,D)=(1,1),(1,0),(0,1),(0,0),(1,1),(0,0)$. Find $Q$.</p>
<p class="sol">Solution</p><ol>
<li>$(1,1)$: transparent, $Q=D=1$.</li>
<li>$(1,0)$: still transparent, $Q=0$.</li>
<li>$(0,1)$: latch closed, $D$ is ignored, $Q$ stays $0$.</li>
<li>$(0,0)$: closed, $Q=0$.</li>
<li>$(1,1)$: open, $Q=1$.</li>
<li>$(0,0)$: closed, $Q$ holds $1$.</li></ol>
<p class="ans">Answer: $Q=1,0,0,0,1,1$.</p></div>

<h2>Seeing the latch in time</h2>
<p>A timing diagram shows every signal against time. Read it column by column: in each column look at $S$ and $R$, decide the action, then write $Q$. The coloured bands name the action.</p>
<svg viewBox="0 0 538 178" class="fig" role="img" aria-label="Timing diagram of a NOR SR latch with set, hold, reset and S=R=1 intervals"><text x="269" y="14" font-size="12" text-anchor="middle" class="t-acc">NOR SR latch: S and R pulses (Q starts at 0)</text><rect x="70" y="18" width="38" height="136" class="f-blue"/><text x="89" y="170" font-size="10" text-anchor="middle" class="t-blue">hold</text><rect x="108" y="18" width="76" height="136" class="f-green"/><text x="146" y="170" font-size="10" text-anchor="middle" class="t-green">set</text><rect x="184" y="18" width="38" height="136" class="f-blue"/><text x="203" y="170" font-size="10" text-anchor="middle" class="t-blue">hold</text><rect x="222" y="18" width="76" height="136" class="f-red"/><text x="260" y="170" font-size="10" text-anchor="middle" class="t-red">reset</text><rect x="298" y="18" width="38" height="136" class="f-blue"/><text x="317" y="170" font-size="10" text-anchor="middle" class="t-blue">hold</text><rect x="336" y="18" width="38" height="136" class="f-green"/><text x="355" y="170" font-size="10" text-anchor="middle" class="t-green">set</text><rect x="374" y="18" width="38" height="136" class="f-blue"/><text x="393" y="170" font-size="10" text-anchor="middle" class="t-blue">hold</text><rect x="412" y="18" width="38" height="136" class="f-red"/><text x="431" y="170" font-size="10" text-anchor="middle" class="t-red">reset</text><rect x="450" y="18" width="38" height="136" class="f-amber"/><text x="469" y="170" font-size="10" text-anchor="middle" class="t-amber">S=R=1</text><rect x="488" y="18" width="38" height="136" class="f-green"/><text x="507" y="170" font-size="10" text-anchor="middle" class="t-green">set</text><text x="62" y="41" font-size="12" text-anchor="end" class="t-green">S</text><path d="M70,46 L108,46 L108,28 L146,28 L146,28 L184,28 L184,46 L222,46 L222,46 L260,46 L260,46 L298,46 L298,46 L336,46 L336,28 L374,28 L374,46 L412,46 L412,46 L450,46 L450,28 L488,28 L488,28 L526,28" fill="none" class="s-green" stroke-width="2"/><text x="62" y="75" font-size="12" text-anchor="end" class="t-red">R</text><path d="M70,80 L108,80 L108,80 L146,80 L146,80 L184,80 L184,80 L222,80 L222,62 L260,62 L260,62 L298,62 L298,80 L336,80 L336,80 L374,80 L374,80 L412,80 L412,62 L450,62 L450,62 L488,62 L488,80 L526,80" fill="none" class="s-red" stroke-width="2"/><text x="62" y="109" font-size="12" text-anchor="end" class="t-blue">Q</text><path d="M70,114 L108,114 L108,96 L146,96 L146,96 L184,96 L184,96 L222,96 L222,114 L260,114 L260,114 L298,114 L298,114 L336,114 L336,96 L374,96 L374,96 L412,96 L412,114 L450,114 L450,114 L488,114 L488,96 L526,96" fill="none" class="s-blue" stroke-width="2"/><text x="62" y="143" font-size="12" text-anchor="end" class="t-purple">Q'</text><path d="M70,130 L108,130 L108,148 L146,148 L146,148 L184,148 L184,148 L222,148 L222,130 L260,130 L260,130 L298,130 L298,130 L336,130 L336,148 L374,148 L374,148 L412,148 L412,130 L450,130 L450,148 L488,148 L488,148 L526,148" fill="none" class="s-purple" stroke-width="2"/></svg>
<p>Notice three things. (1) In the <span class="hl-b">hold</span> columns $Q$ simply continues the previous value. (2) A long set pulse ($S=1$ for two columns) does nothing extra: once set, the latch stays set. (3) In the <span class="hl-y">$S=R=1$</span> column both $Q$ and $\overline{Q}$ are 0, so they are not complements; here $S$ drops first and the latch ends up set, so nothing unpredictable happens. Only when $S$ and $R$ fall <b>together</b> from $11$ is the result a race.</p>

<h2>The latch as a two-state machine</h2>
<p>Because the latch stores one bit it has exactly two states. Drawing them as circles and the input combinations as arrows gives the first <b>state diagram</b> of the course; Lesson m2-6 uses the same picture for bigger circuits.</p>
<svg viewBox="0 0 480 162" class="fig" role="img" aria-label="State diagram of the SR latch: two states with set, reset and hold arrows"><circle cx="150" cy="80" r="26" class="s-blue f-blue" stroke-width="2"/><text x="150" y="79" font-size="12" text-anchor="middle" class="t-blue">Q=0</text><text x="150" y="92" font-size="10" text-anchor="middle" class="t-blue">reset</text><circle cx="340" cy="80" r="26" class="s-green f-green" stroke-width="2"/><text x="340" y="79" font-size="12" text-anchor="middle" class="t-green">Q=1</text><text x="340" y="92" font-size="10" text-anchor="middle" class="t-green">set</text><path d="M174.5,71.2 Q245,46 315.5,71.2" fill="none" class="s-green" stroke-width="1.6"/><polygon points="315.5,71.2 307.9,71.8 310,65.9" class="d-green"/><text x="245" y="52.6" font-size="11" text-anchor="middle" class="t-green">SR = 10</text><path d="M315.5,88.8 Q245,114 174.5,88.8" fill="none" class="s-red" stroke-width="1.6"/><polygon points="174.5,88.8 182.1,88.2 180,94.1" class="d-red"/><text x="245" y="115.4" font-size="11" text-anchor="middle" class="t-red">SR = 01</text><path d="M127.2,92.5 C110.4,125.1 110.4,34.9 127.2,67.5" fill="none" class="s-blue" stroke-width="1.6"/><polygon points="127.2,67.5 121.2,62.8 126.8,59.9" class="d-blue"/><text x="94" y="84" font-size="11" text-anchor="end" class="t-blue">SR = 00, 01</text><path d="M362.8,67.5 C379.6,34.9 379.6,125.1 362.8,92.5" fill="none" class="s-green" stroke-width="1.6"/><polygon points="362.8,92.5 368.8,97.2 363.2,100.1" class="d-green"/><text x="396" y="84" font-size="11" text-anchor="start" class="t-green">SR = 00, 10</text><text x="245" y="152" font-size="11" text-anchor="middle" class="t-amber">SR = 11 is not allowed, so it has no arrow</text></svg>

<h2>How the NOR latch settles, gate by gate</h2>
<p>Each gate takes one propagation delay $t_{pd}$ to respond. Click through to watch a set operation ripple round the loop.</p>
<div class="steps">
<div class="st"><b>Start:</b> $S=0,\ R=0$, latch reset: $Q=0,\ \overline{Q}=1$. Lower gate sees $(S,Q)=(0,0)$ and gives 1; upper gate sees $(R,\overline{Q})=(0,1)$ and gives 0. Everything is consistent, so nothing moves.</div>
<div class="st"><b>$t=0$:</b> $S$ rises to 1. The lower gate now sees $(1,0)$, but its output has not changed yet.</div>
<div class="st"><b>$t=t_{pd}$:</b> lower gate output falls: $\overline{Q}=\overline{1+0}=0$. The upper gate now sees $(R,\overline{Q})=(0,0)$.</div>
<div class="st"><b>$t=2t_{pd}$:</b> upper gate output rises: $Q=\overline{0+0}=1$. This $Q=1$ is fed back to the lower gate.</div>
<div class="st"><b>$t=3t_{pd}$:</b> lower gate sees $(1,1)$ and keeps $\overline{Q}=0$. The loop is stable in the set state.</div>
<div class="st"><b>$S$ returns to 0:</b> lower gate sees $(0,1)$, output still 0. The feedback holds $Q=1$: the latch has <b>remembered</b>. Lesson: the set pulse must last at least about $2t_{pd}$ (the <b>minimum pulse width</b>), or the loop may not latch.</div>
</div>

<h2>The gated D latch in time</h2>
<svg viewBox="0 0 538 144" class="fig" role="img" aria-label="Gated D latch waveform showing transparent and closed intervals"><text x="269" y="14" font-size="12" text-anchor="middle" class="t-acc">Gated D latch: Q copies D only while En = 1</text><rect x="70" y="18" width="38" height="102" class="f-gray"/><text x="89" y="136" font-size="10" text-anchor="middle" class="t-gray">closed</text><rect x="108" y="18" width="114" height="102" class="f-amber"/><text x="165" y="136" font-size="10" text-anchor="middle" class="t-amber">transparent</text><rect x="222" y="18" width="114" height="102" class="f-gray"/><text x="279" y="136" font-size="10" text-anchor="middle" class="t-gray">closed</text><rect x="336" y="18" width="76" height="102" class="f-amber"/><text x="374" y="136" font-size="10" text-anchor="middle" class="t-amber">transparent</text><rect x="412" y="18" width="114" height="102" class="f-gray"/><text x="469" y="136" font-size="10" text-anchor="middle" class="t-gray">closed</text><text x="62" y="41" font-size="12" text-anchor="end" class="t-amber">En</text><path d="M70,46 L108,46 L108,28 L146,28 L146,28 L184,28 L184,28 L222,28 L222,46 L260,46 L260,46 L298,46 L298,46 L336,46 L336,28 L374,28 L374,28 L412,28 L412,46 L450,46 L450,46 L488,46 L488,46 L526,46" fill="none" class="s-amber" stroke-width="2"/><text x="62" y="75" font-size="12" text-anchor="end" class="t-teal">D</text><path d="M70,62 L108,62 L108,62 L146,62 L146,80 L184,80 L184,62 L222,62 L222,62 L260,62 L260,80 L298,80 L298,80 L336,80 L336,80 L374,80 L374,62 L412,62 L412,62 L450,62 L450,80 L488,80 L488,62 L526,62" fill="none" class="s-teal" stroke-width="2"/><text x="62" y="109" font-size="12" text-anchor="end" class="t-blue">Q</text><path d="M70,114 L108,114 L108,96 L146,96 L146,114 L184,114 L184,96 L222,96 L222,96 L260,96 L260,96 L298,96 L298,96 L336,96 L336,114 L374,114 L374,96 L412,96 L412,96 L450,96 L450,96 L488,96 L488,96 L526,96" fill="none" class="s-blue" stroke-width="2"/></svg>
<p>In the amber windows ($En=1$) the latch is <b>transparent</b>: every change of $D$, even a short glitch, passes straight to $Q$. In the grey windows the latch is closed and $Q$ holds the value $D$ had at the falling edge of $En$. That transparency is exactly what Lesson m2-2 fixes with edge triggering.</p>

<h2>All four latches side by side</h2>
<div class="tw"><table><tr><th class="l">Latch</th><th>Inputs active</th><th>Hold input</th><th>Set input</th><th>Reset input</th><th>Not allowed</th></tr>
<tr><td class="l">NOR SR</td><td class="b">high</td><td>$SR=00$</td><td class="g">$10$</td><td class="r">$01$</td><td class="y">$11$ (both outputs 0)</td></tr>
<tr><td class="l">NAND $\overline{S}\,\overline{R}$</td><td class="p">low</td><td>$\overline{S}\,\overline{R}=11$</td><td class="g">$01$</td><td class="r">$10$</td><td class="y">$00$ (both outputs 1)</td></tr>
<tr><td class="l">Gated SR (NAND)</td><td class="b">high, while $En=1$</td><td>$En=0$ or $SR=00$</td><td class="g">$En=1,SR=10$</td><td class="r">$En=1,SR=01$</td><td class="y">$En=1,SR=11$</td></tr>
<tr><td class="l">Gated D</td><td class="b">high, while $En=1$</td><td>$En=0$</td><td class="g">$En=1,D=1$</td><td class="r">$En=1,D=0$</td><td class="g">none</td></tr></table></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>For any latch question write a three-column habit: <b>inputs</b>, <b>action word</b> (hold / set / reset / not allowed), <b>$Q$</b>. Examiners give the marks for the action words as well as the 0s and 1s, and the word "hold" stops you writing a wrong constant in a no-change row.</p></div>

<div class="wex"><p class="lab">Worked example 4 · Gated SR latch trace</p>
<p class="q">A gated SR latch starts with $Q=0$. Apply $(En,S,R)=(0,1,0),\ (1,1,0),\ (1,0,0),\ (1,0,1),\ (0,1,0),\ (1,0,0)$. Find $Q$ after each.</p>
<p class="sol">Solution</p><ol>
<li>$(0,1,0)$: $En=0$, inputs ignored: $Q=0$.</li>
<li>$(1,1,0)$: enabled, set: $Q=1$.</li>
<li>$(1,0,0)$: enabled, hold: $Q=1$.</li>
<li>$(1,0,1)$: enabled, reset: $Q=0$.</li>
<li>$(0,1,0)$: disabled, the set request is ignored: $Q=0$.</li>
<li>$(1,0,0)$: hold: $Q=0$.</li></ol>
<p class="ans">Answer: $Q=0,1,1,0,0,0$.</p></div>

<div class="wex"><p class="lab">Worked example 5 · Why a latch debounces a switch</p>
<p class="q">A mechanical switch bounces: when it is thrown, the contact makes and breaks several times in a few milliseconds. Show how a NAND $\overline{S}\,\overline{R}$ latch gives one clean change.</p>
<p class="sol">Solution</p><ol>
<li>Wire the two throws of the switch to $\overline{S}$ and $\overline{R}$, each with a pull-up resistor, so the input touched by the switch is 0 and the other is 1.</li>
<li>Throw the switch towards $\overline{S}$. The first touch makes $\overline{S}=0$: the latch sets, $Q=1$.</li>
<li>During a bounce the contact lifts off, so $\overline{S}\,\overline{R}=11$: that is <b>hold</b>, so $Q$ stays 1.</li>
<li>Each further touch is another set, which changes nothing. The switch never reaches $\overline{R}$ while bouncing, so no reset occurs.</li></ol>
<p class="ans">Answer: $Q$ changes once, on the first contact, and the bounces are absorbed by the hold row.</p></div>

<p><b>Try these first</b>, then reveal.</p>
<div class="reveal"><button type="button" class="btn">Show answer: NOR latch with $Q=1$, apply $SR=01$, then $SR=00$</button><div hidden><p>$SR=01$ resets ($Q=0$, $\overline{Q}=1$); $SR=00$ holds the 0. Final $Q=0$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: which latch input is "do nothing" for NAND, and why?</button><div hidden><p>$\overline{S}\,\overline{R}=11$. A NAND gate with one input at 1 just inverts its other input, so both gates pass the feedback unchanged and the stored value is kept.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: a glitch on D while En = 1. Does it reach Q?</button><div hidden><p>Yes. The D latch is transparent while enabled, so the glitch appears on $Q$. If the glitch happens while $En=0$ it is ignored.</p></div></div>

<div class="box exam"><p class="t">Past-paper link: CAT-1 B1 2025-26</p>
<p>Q4 of that paper (10 marks) described a new "XY" flip-flop only by what each input combination does (toggle, 1, 0, no change) and asked for its characteristic table, characteristic equation, state diagram and excitation table. The hold / set / reset rows and the two-state diagram in this lesson are the raw material for exactly that question (solved in Lesson m2-5).</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>The forbidden input is $S=R=1$ for the NOR latch but $\overline{S}=\overline{R}=0$ for the NAND latch. In the NAND latch, $11$ means <b>hold</b>.</li>
<li>Saying the forbidden state is "both outputs 1" for a NOR latch. NOR gives $Q=\overline{Q}=0$; NAND gives $Q=\overline{Q}=1$.</li>
<li>Calling a latch a flip-flop. A latch is level-sensitive (transparent while enabled). A flip-flop changes only at a clock <b>edge</b>.</li>
<li>Forgetting that a latch output depends on its previous state: in the "hold" row write "previous value", not 0.</li></ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Sequential vs combinational</div><div class="bk">Sequential = combinational logic + memory with feedback; output depends on inputs and present state.</div></div>
<div class="flip"><div class="fr">NOR latch: not allowed input and outputs</div><div class="bk">$S=R=1$ gives $Q=\overline{Q}=0$; dropping both together is a race.</div></div>
<div class="flip"><div class="fr">NAND latch: not allowed input and outputs</div><div class="bk">$\overline{S}=\overline{R}=0$ gives $Q=\overline{Q}=1$. Input $11$ means hold.</div></div>
<div class="flip"><div class="fr">SR latch equation</div><div class="bk">$Q^+=S+\overline{R}Q$ with $SR=0$</div></div>
<div class="flip"><div class="fr">Gated D latch</div><div class="bk">$En=1$: $Q=D$ (transparent). $En=0$: hold.</div></div>
<div class="flip"><div class="fr">Level-sensitive</div><div class="bk">Responds for the whole time the enable is high, not just at an edge.</div></div>
<div class="flip"><div class="fr">Minimum pulse width</div><div class="bk">About $2t_{pd}$ for a NOR latch: the input must stay until the feedback loop has latched.</div></div>
<div class="flip"><div class="fr">Classic latch application</div><div class="bk">Switch debouncing with a NAND $\overline{S}\,\overline{R}$ latch.</div></div>
</div>
`,
  quiz: [
    {q: 'What makes a circuit sequential rather than combinational?', o: ['It has more than two inputs', 'Its outputs depend on stored past values as well as present inputs', 'It uses only NAND gates', 'It has no feedback'], a: 1, w: 'Sequential circuits have memory (feedback), so the output depends on the present state too.'},
    {q: 'In a NOR SR latch, which input combination is forbidden?', o: ['S=0, R=0', 'S=0, R=1', 'S=1, R=0', 'S=1, R=1'], a: 3, w: 'S=R=1 forces Q and Q-bar both to 0, and returning both to 0 together gives an unpredictable state.'},
    {q: String.raw`In a NAND $\overline{S}\,\overline{R}$ latch, the input $\overline{S}=1,\overline{R}=1$ means`, o: ['set', 'reset', 'hold (no change)', 'forbidden'], a: 2, w: 'NAND latch inputs are active-low, so 1 on both means neither is active: the latch holds.'},
    {q: 'What do the outputs of a NOR latch read when S = R = 1?', o: ['Q = 1, Q-bar = 0', 'Q = 0, Q-bar = 1', 'Q = 0, Q-bar = 0', 'Q = 1, Q-bar = 1'], a: 2, w: 'Each NOR gate has a 1 on an input, so both outputs are 0.'},
    {q: 'A gated D latch has En = 1. Its output', o: ['holds the old value', 'follows D', 'toggles', 'is forced to 0'], a: 1, w: 'With En = 1 the D latch is transparent: Q = D.'},
    {q: 'How does the gated D latch remove the forbidden SR input?', o: ['It uses NOR gates', 'It sets S = D and R = D-bar, so S and R are never both 1', 'It adds a second clock', 'It ties R to ground'], a: 1, w: 'With R the complement of S, the combination S = R = 1 cannot occur.'},
    {q: String.raw`The characteristic equation of the SR latch (with $SR=0$) is`, o: [String.raw`$Q^+=S+\overline{R}Q$`, String.raw`$Q^+=\overline{S}+RQ$`, String.raw`$Q^+=S\oplus Q$`, String.raw`$Q^+=SR+Q$`], a: 0, w: 'Next state is 1 if set, or if not reset and already 1.'},
    {q: String.raw`A NAND $\overline{S}\,\overline{R}$ latch gets $\overline{S}=\overline{R}=0$. Its outputs are`, o: [String.raw`$Q=\overline{Q}=1$`, String.raw`$Q=\overline{Q}=0$`, String.raw`$Q=1,\overline{Q}=0$`, 'unchanged'], a: 0, w: 'A 0 on any NAND input forces its output to 1, so both outputs go to 1. Both-0 outputs belong to the NOR latch; "unchanged" is the 11 (hold) input.'},
    {q: 'After S rises, about how many gate delays does a NOR SR latch need before both outputs are settled?', o: ['1', '2', '4', '0 (it is instant)'], a: 1, w: 'Q-bar falls after one delay, then Q rises after a second. One delay changes only one output; no gate is instant.'},
    {q: 'Which circuit is the standard way to debounce a mechanical switch?', o: ['A NAND SR latch', 'A T flip-flop with T = 1', 'A 2-to-1 multiplexer', 'An XOR gate'], a: 0, w: 'The bounces only produce the hold input (11) of the NAND latch, so Q changes once. A T flip-flop would toggle on every bounce; MUX and XOR have no memory.'},
    {q: 'A gated SR latch has En = 0, S = 1, R = 0. The output', o: ['sets to 1', 'resets to 0', 'keeps its previous value', 'toggles'], a: 2, w: 'With En = 0 the input NAND gates output 1 and the inner latch holds; S and R are ignored. Set would need En = 1; this latch has no toggle mode.'},
    {q: 'While En = 1, D in a gated D latch has a short glitch. Q', o: ['ignores it', 'shows the same glitch', 'goes to the forbidden state', 'toggles once'], a: 1, w: 'The D latch is transparent while enabled, so Q follows D, glitch included. It ignores D only while En = 0; a D latch has no forbidden state and no toggle.'},
    {q: 'Which of these is NOT a sequential circuit?', o: ['Shift register', '3-to-8 decoder', 'Ripple counter', 'Gated D latch'], a: 1, w: 'A decoder output depends only on its present inputs. Registers, counters and latches all store state.'},
    {q: String.raw`Spot the error: "In a NAND latch, $\overline{S}=0,\ \overline{R}=1$ resets the latch."`, o: ['No error', 'It sets the latch (Q = 1)', 'It is the forbidden input', 'It holds the latch'], a: 1, w: 'The NAND latch inputs are active-low: S-bar = 0 activates set. Reset is S-bar R-bar = 10; hold is 11; forbidden is 00.'}
  ],
  exam: [
    {q: 'Draw the logic diagram of an SR latch using NOR gates. Write its function table and explain each row. Why is the input S = R = 1 not allowed?', m: 6, ans: String.raw`<ol>
<li>Diagram: two NOR gates cross-coupled. Gate 1 has inputs $R$ and $\overline{Q}$ and gives $Q$. Gate 2 has inputs $S$ and $Q$ and gives $\overline{Q}$. (1.5 marks)</li>
<li>Equations: $Q=\overline{R+\overline{Q}}$, $\overline{Q}=\overline{S+Q}$.</li>
<li>Table: $SR=00$ hold; $01$ reset ($Q=0$); $10$ set ($Q=1$); $11$ forbidden ($Q=\overline{Q}=0$). (2 marks)</li>
<li>Explanation: a 1 on a NOR input forces its output to 0. $S=1$ forces $\overline{Q}=0$, then gate 1 gives $Q=1$. With $SR=00$ the feedback keeps the old value. (1.5 marks)</li>
<li>$S=R=1$: both outputs are 0, so $Q$ and $\overline{Q}$ are no longer complements. When both inputs return to 0 at the same time, both gates head for 1 and the faster gate decides the state, so the next state is unpredictable. That is why $SR=0$ must hold. (1 mark)</li></ol>`},
    {q: 'Show how a gated D latch is obtained from a gated SR latch. Draw the circuit using NAND gates only (with one inverter), give its function table and explain the term "transparent".', m: 6, ans: String.raw`<ol>
<li>Start from a gated SR latch: two input NAND gates (inputs $S,En$ and $R,En$) feeding a cross-coupled NAND latch.</li>
<li>Connect $S=D$ and $R=\overline{D}$ (inverter from $D$). Then $S$ and $R$ can never both be 1, so the forbidden input is gone.</li>
<li>Function table: $En=0$: $Q(t+1)=Q(t)$. $En=1,D=0$: $Q=0$. $En=1,D=1$: $Q=1$.</li>
<li>Check one row: $En=1,D=1$: the top NAND gives $\overline{1\cdot1}=0$, which is an active-low set on the NAND latch, so $Q=1$.</li>
<li>Transparent: while $En=1$, $Q$ copies every change of $D$, as if the latch were a wire. When $En$ goes to 0 the last value is held.</li></ol>`},
    {q: 'A NAND latch starts with Q = 1. Inputs (S-bar, R-bar) are applied in the order 11, 10, 11, 01, 00. Tabulate Q and Q-bar after each input and comment on the last one.', m: 4, ans: String.raw`<ol>
<li>$11$: hold, $Q=1,\overline{Q}=0$.</li>
<li>$10$: $\overline{R}=0$ active, reset: $Q=0,\overline{Q}=1$.</li>
<li>$11$: hold: $Q=0,\overline{Q}=1$.</li>
<li>$01$: $\overline{S}=0$ active, set: $Q=1,\overline{Q}=0$.</li>
<li>$00$: both active, both NAND outputs are forced to 1: $Q=\overline{Q}=1$. This is the forbidden condition; if both inputs return to 1 together the state is unpredictable.</li></ol>`},
    {q: 'Define (a) sequential circuit, (b) present state and next state, (c) latch. Give one example of each kind of sequential circuit (synchronous and asynchronous).', m: 4, ans: String.raw`<ol>
<li>(a) A <b>sequential circuit</b> is a combinational circuit plus memory elements with feedback; its outputs depend on the present inputs and the stored state. (1 mark)</li>
<li>(b) <b>Present state</b> $Q(t)$ is the value stored now; <b>next state</b> $Q(t+1)$ is the value after the next change (next clock edge in a synchronous circuit). (1 mark)</li>
<li>(c) A <b>latch</b> is a 1-bit level-sensitive memory element built from two cross-coupled gates. (1 mark)</li>
<li>Examples: synchronous: a counter built from clocked flip-flops sharing one clock. Asynchronous: an SR latch, or a ripple counter. (1 mark)</li></ol>`},
    {q: 'A NOR SR latch starts with Q = 0. The inputs (S, R) in successive intervals are 10, 00, 01, 10, 00, 01, 11. Draw the waveforms of Q and Q-bar and name the action in each interval.', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Interval</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td>$SR$</td><td>10</td><td>00</td><td>01</td><td>10</td><td>00</td><td>01</td><td>11</td></tr>
<tr><td>Action</td><td class="g">set</td><td class="b">hold</td><td class="r">reset</td><td class="g">set</td><td class="b">hold</td><td class="r">reset</td><td class="y">not allowed</td></tr>
<tr><td>$Q$</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>$\overline{Q}$</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr></table></div>
<p>Draw $Q$ as a square wave following the $Q$ row and $\overline{Q}$ as its complement, except in interval 7 where both are 0 (mark it as the invalid region). Marks: 1 for actions, 2 for $Q$, 1 for $\overline{Q}$, 1 for identifying interval 7 and saying the next state is unpredictable if both inputs fall together.</p>`},
    {q: 'A gated D latch starts with Q = 1. In successive intervals (En, D) = (1,0), (1,1), (0,1), (0,0), (1,0), (1,1), (0,0). Find Q in each interval and explain, using this example, why a D latch cannot be used where the output must change only once per clock period.', m: 5, ans: String.raw`<ol>
<li>$Q$: $(1,0)\to0$, $(1,1)\to1$, $(0,1)\to1$, $(0,0)\to1$, $(1,0)\to0$, $(1,1)\to1$, $(0,0)\to1$. So $Q=0,1,1,1,0,1,1$. (3 marks)</li>
<li>In the first enable window $Q$ changed twice ($1\to0\to1$), and again in the second window. A latch passes every change of $D$ while enabled. (1 mark)</li>
<li>In a synchronous system the next state must be taken once per clock period. If a latch output feeds back (through logic) to its own input, it can change several times while the clock is high. Edge-triggered flip-flops (Lesson m2-2) sample only at the edge. (1 mark)</li></ol>`},
    {q: 'With the help of a neat diagram, explain how a NAND S-bar R-bar latch is used to remove contact bounce from a mechanical switch. Draw the expected Q waveform when the switch is moved to the set side and bounces three times.', m: 6, ans: String.raw`<ol>
<li>Circuit: an SPDT switch whose common terminal is grounded. Throw A is connected to $\overline{S}$, throw B to $\overline{R}$, each pulled up to $V_{CC}$ through a resistor. (2 marks)</li>
<li>Switch at B: $\overline{R}=0,\ \overline{S}=1$, latch reset, $Q=0$.</li>
<li>Switch moved to A: during travel both inputs are 1 (hold, $Q=0$). First touch on A: $\overline{S}=0$, latch sets, $Q=1$. (1 mark)</li>
<li>Each bounce lifts the contact: inputs $11$, hold, $Q$ stays 1. Each re-touch is another set: still $Q=1$. (2 marks)</li>
<li>Waveform: $\overline{S}$ shows several 0 pulses (bounces); $Q$ is one clean rising edge at the first touch and then stays high. (1 mark)</li></ol>`}
  ]
});

COURSE.lessons.push({
  id: 'm2-2',
  mod: 2,
  title: 'Clocks, triggering and the edge-triggered D flip-flop',
  min: 30,
  html: String.raw`
<p class="lead">A clock tells every memory element in a synchronous circuit when to change. Whether an element responds to the clock's <b>level</b> or to its <b>edge</b> is the difference between a latch and a flip-flop.</p>

<h2>The clock signal</h2>
<p>A clock is a square wave. One <b>period</b> $T$ contains a high part and a low part.</p>
<div class="box formula"><p class="t">Clock terms</p>
<p>$$f=\frac{1}{T},\qquad \text{duty cycle}=\frac{t_{high}}{T}\times100\%$$
<b>Positive (rising) edge</b>: the change from 0 to 1. <b>Negative (falling) edge</b>: the change from 1 to 0.</p></div>
<div class="tw"><table><tr><th class="l">Triggering</th><th class="l">Responds to</th><th class="l">Device</th></tr>
<tr><td class="l">Level (high)</td><td class="l">the whole time clock $=1$</td><td class="l">gated latch</td></tr>
<tr><td class="l">Positive edge</td><td class="l">the instant clock goes $0\to1$</td><td class="l">edge-triggered flip-flop</td></tr>
<tr><td class="l">Negative edge</td><td class="l">the instant clock goes $1\to0$</td><td class="l">edge-triggered flip-flop (bubble on clock)</td></tr>
<tr><td class="l">Pulse (master-slave)</td><td class="l">inputs read while clock $=1$, output changes at $1\to0$</td><td class="l">master-slave flip-flop</td></tr></table></div>

<h2>Why latches are a problem</h2>
<p>In a synchronous circuit the memory outputs go through combinational logic and come back to the memory inputs. If the memory is a latch, it is transparent for the whole time the clock is high. A new output races round the loop and can change the latch again in the same pulse, and again. The final value then depends on gate delays and pulse width, not on the design. We want each memory element to change <b>exactly once</b> per clock period. That is what a <b>flip-flop</b> does.</p>
<div class="box def"><p class="t">Latch vs flip-flop</p>
<p><b>Latch</b>: level-sensitive, transparent while enabled. <b>Flip-flop</b>: edge-triggered, samples its input at the clock edge only, and holds the value for the rest of the period.</p></div>

<h2>The edge-triggered D flip-flop</h2>
<p>One way to build it (Mano and Ciletti) is with two D latches in series, a <b>master</b> and a <b>slave</b>. The master is enabled when $Clk=0$; the slave is enabled when $Clk=1$ (through an inverter).</p>
<ul><li>While $Clk=0$: the master follows $D$; the slave is closed, so $Q$ does not change.</li>
<li>At the rising edge: the master closes, freezing the value $D$ had at the edge. The slave opens and copies it to $Q$.</li>
<li>While $Clk=1$: the master is closed, so changes on $D$ cannot reach $Q$.</li></ul>
<p>So $Q$ changes only at the positive edge, to the value of $D$ just before the edge. In symbols, a small triangle (the <b>dynamic indicator</b>) at the clock input means edge-triggered; a bubble in front of it means negative edge.</p>
<div class="box formula"><p class="t">D flip-flop</p>
<p>$$Q(t+1)=D$$ evaluated at the active clock edge. Between edges, $Q$ holds.</p></div>
<p>The waveform below shows the difference. $D$ is the same for both devices. The latch (enable = clock) follows $D$ while the clock is high; the flip-flop only looks at $D$ at each rising edge (dotted lines).</p>
<svg viewBox="0 0 552 144" class="fig" role="img" aria-label="Clock, D, gated D latch output and positive-edge D flip-flop output"><line x1="102" y1="4" x2="102" y2="138" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="182" y1="4" x2="182" y2="138" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="262" y1="4" x2="262" y2="138" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="342" y1="4" x2="342" y2="138" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="422" y1="4" x2="422" y2="138" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="502" y1="4" x2="502" y2="138" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><text x="56" y="25" fill="currentColor" font-size="12" text-anchor="end">Clk</text><path d="M62,31 L82,31 L102,31 L102,11 L122,11 L142,11 L142,31 L162,31 L182,31 L182,11 L202,11 L222,11 L222,31 L242,31 L262,31 L262,11 L282,11 L302,11 L302,31 L322,31 L342,31 L342,11 L362,11 L382,11 L382,31 L402,31 L422,31 L422,11 L442,11 L462,11 L462,31 L482,31 L502,31 L502,11 L522,11 L542,11" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="56" y="59" fill="currentColor" font-size="12" text-anchor="end">D</text><path d="M62,65 L82,65 L82,45 L102,45 L122,45 L142,45 L162,45 L162,65 L182,65 L202,65 L202,45 L222,45 L242,45 L262,45 L282,45 L282,65 L302,65 L322,65 L342,65 L342,45 L362,45 L382,45 L382,65 L402,65 L422,65 L442,65 L462,65 L462,45 L482,45 L502,45 L502,65 L522,65 L542,65" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="56" y="93" fill="currentColor" font-size="12" text-anchor="end">Q latch</text><path d="M62,99 L82,99 L102,99 L102,79 L122,79 L142,79 L162,79 L182,79 L182,99 L202,99 L202,79 L222,79 L242,79 L262,79 L282,79 L282,99 L302,99 L322,99 L342,99 L342,79 L362,79 L382,79 L402,79 L422,79 L422,99 L442,99 L462,99 L482,99 L502,99 L522,99 L542,99" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="56" y="127" fill="currentColor" font-size="12" text-anchor="end">Q FF</text><path d="M62,133 L82,133 L102,133 L102,113 L122,113 L142,113 L162,113 L182,113 L182,133 L202,133 L222,133 L242,133 L262,133 L262,113 L282,113 L302,113 L322,113 L342,113 L362,113 L382,113 L402,113 L422,113 L422,133 L442,133 L462,133 L482,133 L502,133 L522,133 L542,133" stroke="currentColor" fill="none" stroke-width="1.4"/></svg>

<h2>Timing parameters</h2>
<ul><li><b>Setup time</b> $t_{su}$: $D$ must be stable for this long <b>before</b> the edge.</li>
<li><b>Hold time</b> $t_h$: $D$ must stay stable for this long <b>after</b> the edge.</li>
<li><b>Propagation delay</b> $t_{pd}$: time from the clock edge to the change at $Q$.</li></ul>
<div class="box formula"><p class="t">Maximum clock frequency of a synchronous circuit</p>
<p>$$T_{min}=t_{pd,FF}+t_{comb}+t_{su},\qquad f_{max}=\frac{1}{T_{min}}$$</p></div>

<h2>Asynchronous inputs: preset and clear</h2>
<p>Most flip-flop chips also have <b>direct</b> inputs that act immediately, without waiting for the clock. They are usually active-low and are used to force a known state at power-on.</p>
<div class="tw"><table><tr><th>$\overline{PRE}$</th><th>$\overline{CLR}$</th><th class="l">Effect</th></tr>
<tr><td>1</td><td>1</td><td class="l">normal clocked operation</td></tr>
<tr><td>0</td><td>1</td><td class="l">$Q=1$ at once (preset)</td></tr>
<tr><td>1</td><td>0</td><td class="l">$Q=0$ at once (clear)</td></tr>
<tr><td>0</td><td>0</td><td class="l">not allowed</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 1 · Reading the latch and flip-flop waveforms</p>
<p class="q">Use the waveform above. After each of the six rising edges, what are the latch output and the flip-flop output, and where do they differ?</p>
<p class="sol">Solution</p><ol>
<li>The flip-flop takes the value of $D$ at each rising edge: $D=1,0,1,1,0,0$, so after the edges $Q_{FF}=1,0,1,1,0,0$, constant in between.</li>
<li>The latch copies $D$ during every high half. In the 2nd pulse $D$ goes $0\to1$ while the clock is high, so the latch ends that pulse at $1$, while the flip-flop holds $0$ for the whole period.</li>
<li>In the 3rd pulse $D$ goes $1\to0$ while the clock is high. The latch ends at $0$; the flip-flop holds the $1$ it caught at the edge.</li>
<li>Just before the 6th edge $D$ is 1 for a while, but the clock is low then, so the latch ignores it, and $D$ is back to 0 by the 6th edge.</li></ol>
<p class="ans">Answer: they differ in the 2nd and 3rd clock periods, where $D$ changes while the clock is high. The flip-flop changes at most once per period.</p></div>

<div class="wex"><p class="lab">Worked example 2 · Clock arithmetic</p>
<p class="q">A clock runs at $50$ MHz and is high for $8$ ns of each cycle. Find the period and duty cycle.</p>
<p class="sol">Solution</p><ol>
<li>$T=1/f=1/(50\times10^6)=20$ ns.</li>
<li>Duty cycle $=8/20\times100\%=40\%$.</li></ol>
<p class="ans">Answer: $T=20$ ns, duty cycle $40\%$.</p></div>

<div class="wex"><p class="lab">Worked example 3 · Maximum clock frequency</p>
<p class="q">In a synchronous circuit the flip-flops have $t_{pd}=12$ ns and $t_{su}=3$ ns, and the slowest combinational path between flip-flops takes $20$ ns. Find the maximum clock frequency.</p>
<p class="sol">Solution</p><ol>
<li>After an edge, $Q$ settles after $12$ ns, the logic needs $20$ ns more, and the next input must be stable $3$ ns before the next edge.</li>
<li>$T_{min}=12+20+3=35$ ns.</li>
<li>$f_{max}=1/35\text{ ns}\approx28.57$ MHz.</li></ol>
<p class="ans">Answer: about $28.6$ MHz.</p></div>

<div class="wex"><p class="lab">Worked example 4 · Frequency division</p>
<p class="q">A flip-flop is wired so that it complements (toggles) at every rising edge. The clock is $8$ MHz. What is the output frequency? What if three such stages are cascaded, each clocked by the previous output?</p>
<p class="sol">Solution</p><ol>
<li>The output changes once per clock period, so one output period takes two clock periods.</li>
<li>Output frequency $=8/2=4$ MHz (with a 50% duty cycle).</li>
<li>Each stage halves the frequency, so three stages give $8/2^3=1$ MHz.</li></ol>
<p class="ans">Answer: $4$ MHz; $1$ MHz after three stages.</p></div>
<svg viewBox="0 0 530 110" class="fig" role="img" aria-label="T flip-flop with T=1 halves the clock frequency"><line x1="80" y1="4" x2="80" y2="104" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="160" y1="4" x2="160" y2="104" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="240" y1="4" x2="240" y2="104" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="320" y1="4" x2="320" y2="104" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="400" y1="4" x2="400" y2="104" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="480" y1="4" x2="480" y2="104" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><text x="34" y="25" fill="currentColor" font-size="12" text-anchor="end">Clk</text><path d="M40,31 L60,31 L80,31 L80,11 L100,11 L120,11 L120,31 L140,31 L160,31 L160,11 L180,11 L200,11 L200,31 L220,31 L240,31 L240,11 L260,11 L280,11 L280,31 L300,31 L320,31 L320,11 L340,11 L360,11 L360,31 L380,31 L400,31 L400,11 L420,11 L440,11 L440,31 L460,31 L480,31 L480,11 L500,11 L520,11" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="34" y="59" fill="currentColor" font-size="12" text-anchor="end">T</text><path d="M40,45 L60,45 L80,45 L100,45 L120,45 L140,45 L160,45 L180,45 L200,45 L220,45 L240,45 L260,45 L280,45 L300,45 L320,45 L340,45 L360,45 L380,45 L400,45 L420,45 L440,45 L460,45 L480,45 L500,45 L520,45" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="34" y="93" fill="currentColor" font-size="12" text-anchor="end">Q</text><path d="M40,99 L60,99 L80,99 L80,79 L100,79 L120,79 L140,79 L160,79 L160,99 L180,99 L200,99 L220,99 L240,99 L240,79 L260,79 L280,79 L300,79 L320,79 L320,99 L340,99 L360,99 L380,99 L400,99 L400,79 L420,79 L440,79 L460,79 L480,79 L480,99 L500,99 L520,99" stroke="currentColor" fill="none" stroke-width="1.4"/></svg>

<h2>Inside the edge-triggered D flip-flop</h2>
<svg viewBox="0 0 440 180" class="fig" role="img" aria-label="Positive-edge D flip-flop built from a master D latch and a slave D latch"><text x="40" y="72" font-size="13" text-anchor="middle" class="t-teal">D</text><line x1="50" y1="68" x2="110" y2="68" class="s-teal" stroke-width="1.6"/><polygon points="110,68 103,71.2 103,64.8" class="d-teal"/><rect x="110" y="40" width="90" height="70" rx="4" class="s-blue f-blue" stroke-width="1.8"/><text x="116" y="72" font-size="11" text-anchor="start" class="t-blue">D</text><text x="116" y="96" font-size="11" text-anchor="start" class="t-blue">En</text><text x="194" y="72" font-size="11" text-anchor="end" class="t-blue">Qm</text><text x="155" y="124" font-size="11" text-anchor="middle" class="t-blue">master D latch</text><line x1="200" y1="68" x2="260" y2="68" class="s-amber" stroke-width="1.6"/><polygon points="260,68 253,71.2 253,64.8" class="d-amber"/><text x="230" y="60" font-size="11" text-anchor="middle" class="t-amber">Qm</text><rect x="260" y="40" width="90" height="70" rx="4" class="s-green f-green" stroke-width="1.8"/><text x="266" y="72" font-size="11" text-anchor="start" class="t-green">D</text><text x="266" y="96" font-size="11" text-anchor="start" class="t-green">En</text><text x="344" y="72" font-size="11" text-anchor="end" class="t-green">Q</text><text x="305" y="124" font-size="11" text-anchor="middle" class="t-green">slave D latch</text><line x1="350" y1="68" x2="410" y2="68" class="s-green" stroke-width="1.6"/><polygon points="410,68 403,71.2 403,64.8" class="d-green"/><text x="422" y="72" font-size="13" text-anchor="middle" class="t-green">Q</text><text x="30" y="150" font-size="13" text-anchor="middle" class="t-purple">Clk</text><line x1="50" y1="146" x2="240" y2="146" class="s-purple" stroke-width="1.6"/><line x1="90" y1="146" x2="90" y2="92" class="s-purple" stroke-width="1.6"/><path d="M84,122 L96,122 L90,110 Z" class="s-purple f-purple" stroke-width="1.4"/><circle cx="90" cy="106.5" r="3.5" class="s-purple f-bg" stroke-width="1.4"/><line x1="90" y1="103" x2="90" y2="92" class="s-purple" stroke-width="1.6"/><line x1="90" y1="92" x2="110" y2="92" class="s-purple" stroke-width="1.6"/><polygon points="110,92 103,95.2 103,88.8" class="d-purple"/><line x1="240" y1="146" x2="240" y2="92" class="s-purple" stroke-width="1.6"/><line x1="240" y1="92" x2="260" y2="92" class="s-purple" stroke-width="1.6"/><polygon points="260,92 253,95.2 253,88.8" class="d-purple"/><text x="118" y="170" font-size="11" text-anchor="start" class="t-blue">master open when Clk = 0</text><text x="262" y="170" font-size="11" text-anchor="start" class="t-green">slave open when Clk = 1</text></svg>
<p>The inverter makes the two latches open at opposite times, so there is never a moment when $D$ can run straight through both. Click through one clock cycle:</p>
<div class="steps">
<div class="st"><b>Clk = 0:</b> master open (its $En=\overline{Clk}=1$), so $Q_m$ follows $D$. Slave closed, so $Q$ holds its old value.</div>
<div class="st"><b>Rising edge ($0\to1$):</b> master closes and freezes $Q_m$ = the value of $D$ just before the edge. At the same moment the slave opens.</div>
<div class="st"><b>Clk = 1:</b> slave open, so $Q=Q_m$. Master closed, so any change of $D$ now is blocked. $Q$ has changed exactly once.</div>
<div class="st"><b>Falling edge ($1\to0$):</b> slave closes and holds $Q$; master opens again and starts following $D$ for the next edge. $Q$ does not change here.</div>
<div class="st"><b>Result:</b> $Q$ changes only at the rising edge, to the value $D$ had just before it: a positive-edge-triggered D flip-flop. Move the inverter to the slave's clock and you get a negative-edge flip-flop.</div>
</div>

<h2>Setup, hold and propagation delay in one picture</h2>
<svg viewBox="0 0 420 182" class="fig" role="img" aria-label="Setup time before the clock edge, hold time after it, and propagation delay to Q"><text x="220" y="14" font-size="12" text-anchor="middle" class="t-acc">Setup and hold window around a rising edge</text><text x="52" y="48" font-size="12" text-anchor="end" class="t-purple">Clk</text><path d="M60,52 L200,52 L200,26 L330,26 L330,52 L400,52" fill="none" class="s-purple" stroke-width="2"/><rect x="160" y="60" width="40" height="44" class="f-green"/><rect x="200" y="60" width="18" height="44" class="f-teal"/><text x="52" y="90" font-size="12" text-anchor="end" class="t-teal">D</text><path d="M60,96 L120,96 L130,70 L250,70 L260,96 L400,96" fill="none" class="s-teal" stroke-width="2"/><path d="M120,70 L130,96" fill="none" class="s-teal" stroke-width="2"/><line x1="200" y1="22" x2="200" y2="150" class="s-gray" stroke-width="1"/><text x="180" y="118" font-size="11" text-anchor="middle" class="t-green">t_su</text><text x="209" y="118" font-size="11" text-anchor="middle" class="t-teal">t_h</text><text x="52" y="142" font-size="12" text-anchor="end" class="t-blue">Q</text><path d="M60,146 L232,146 L238,128 L400,128" fill="none" class="s-blue" stroke-width="2"/><line x1="200" y1="160" x2="232" y2="160" class="s-blue" stroke-width="1.6"/><polygon points="232,160 225,163.2 225,156.8" class="d-blue"/><text x="216" y="174" font-size="11" text-anchor="middle" class="t-blue">t_pd</text><text x="300" y="112" font-size="11" text-anchor="middle" class="t-green">D must not change</text><text x="300" y="124" font-size="11" text-anchor="middle" class="t-green">inside the shaded window</text></svg>
<p>The edge is not an infinitely thin moment for real hardware. The master latch needs $D$ steady for $t_{su}$ before the edge and $t_h$ after it. If $D$ changes inside that window the flip-flop may take either value, or hang between 0 and 1 for a while (<b>metastability</b>). $Q$ then appears $t_{pd}$ after the edge.</p>

<div class="box formula"><p class="t">Timing checks for a synchronous path (flip-flop to logic to flip-flop)</p>
<p>$$\text{Setup: } T_{clk}\ \ge\ t_{pd,FF}+t_{comb,max}+t_{su}\qquad \text{Hold: } t_{pd,FF}+t_{comb,min}\ \ge\ t_h$$
Slack $=T_{clk}-(t_{pd}+t_{comb}+t_{su})$; negative slack means the design fails at that clock.</p></div>

<h2>Rising edge vs falling edge on the same input</h2>
<svg viewBox="0 0 512 164" class="fig" role="img" aria-label="Waveforms of a positive-edge and a negative-edge D flip-flop driven by the same D"><text x="256" y="14" font-size="12" text-anchor="middle" class="t-acc">Same D, two flip-flops: rising-edge (blue) and falling-edge (pink)</text><line x1="110" y1="18" x2="110" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="170" y1="18" x2="170" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="230" y1="18" x2="230" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="290" y1="18" x2="290" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="350" y1="18" x2="350" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="410" y1="18" x2="410" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="470" y1="18" x2="470" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><text x="72" y="41" font-size="12" text-anchor="end" class="t-purple">Clk</text><path d="M80,46 L95,46 L95,46 L110,46 L110,28 L125,28 L125,28 L140,28 L140,46 L155,46 L155,46 L170,46 L170,28 L185,28 L185,28 L200,28 L200,46 L215,46 L215,46 L230,46 L230,28 L245,28 L245,28 L260,28 L260,46 L275,46 L275,46 L290,46 L290,28 L305,28 L305,28 L320,28 L320,46 L335,46 L335,46 L350,46 L350,28 L365,28 L365,28 L380,28 L380,46 L395,46 L395,46 L410,46 L410,28 L425,28 L425,28 L440,28 L440,46 L455,46 L455,46 L470,46 L470,28 L485,28 L485,28 L500,28" fill="none" class="s-purple" stroke-width="2"/><text x="72" y="75" font-size="12" text-anchor="end" class="t-teal">D</text><path d="M80,80 L95,80 L95,80 L110,80 L110,80 L125,80 L125,62 L140,62 L140,62 L155,62 L155,62 L170,62 L170,62 L185,62 L185,80 L200,80 L200,80 L215,80 L215,80 L230,80 L230,80 L245,80 L245,80 L260,80 L260,80 L275,80 L275,62 L290,62 L290,62 L305,62 L305,62 L320,62 L320,62 L335,62 L335,62 L350,62 L350,62 L365,62 L365,80 L380,80 L380,80 L395,80 L395,80 L410,80 L410,80 L425,80 L425,62 L440,62 L440,62 L455,62 L455,80 L470,80 L470,80 L485,80 L485,80 L500,80" fill="none" class="s-teal" stroke-width="2"/><text x="72" y="109" font-size="12" text-anchor="end" class="t-blue">Q (pos)</text><path d="M80,114 L95,114 L95,114 L110,114 L110,114 L125,114 L125,114 L140,114 L140,114 L155,114 L155,114 L170,114 L170,96 L185,96 L185,96 L200,96 L200,96 L215,96 L215,96 L230,96 L230,114 L245,114 L245,114 L260,114 L260,114 L275,114 L275,114 L290,114 L290,96 L305,96 L305,96 L320,96 L320,96 L335,96 L335,96 L350,96 L350,96 L365,96 L365,96 L380,96 L380,96 L395,96 L395,96 L410,96 L410,114 L425,114 L425,114 L440,114 L440,114 L455,114 L455,114 L470,114 L470,114 L485,114 L485,114 L500,114" fill="none" class="s-blue" stroke-width="2"/><text x="72" y="143" font-size="12" text-anchor="end" class="t-pink">Q (neg)</text><path d="M80,148 L95,148 L95,148 L110,148 L110,148 L125,148 L125,148 L140,148 L140,130 L155,130 L155,130 L170,130 L170,130 L185,130 L185,130 L200,130 L200,148 L215,148 L215,148 L230,148 L230,148 L245,148 L245,148 L260,148 L260,148 L275,148 L275,148 L290,148 L290,148 L305,148 L305,148 L320,148 L320,130 L335,130 L335,130 L350,130 L350,130 L365,130 L365,130 L380,130 L380,148 L395,148 L395,148 L410,148 L410,148 L425,148 L425,148 L440,148 L440,130 L455,130 L455,130 L470,130 L470,130 L485,130 L485,130 L500,130" fill="none" class="s-pink" stroke-width="2"/></svg>
<div class="wex"><p class="lab">Worked example 5 · Positive- and negative-edge D flip-flops</p>
<p class="q">In the figure, both flip-flops start at 0. Read $D$ just before each rising edge (dotted lines) and each falling edge, and give both outputs.</p>
<p class="sol">Solution</p><ol>
<li>Rising edges 1 to 7: $D$ just before = $0,1,0,1,1,0,0$. The positive-edge output takes these values: $Q_{pos}=0,1,0,1,1,0,0$.</li>
<li>Falling edges 1 to 6: $D$ just before = $1,0,0,1,0,1$. So $Q_{neg}=1,0,0,1,0,1$, each value appearing half a period later than a rising-edge change would.</li>
<li>Check one case: between rising edges 4 and 5, $D$ is 1 throughout, so both flip-flops end up at 1, but the negative-edge one gets there at falling edge 4.</li></ol>
<p class="ans">Answer: $Q_{pos}=0,1,0,1,1,0,0$; $Q_{neg}=1,0,0,1,0,1$. Same input, different output, because they sample at different instants.</p></div>

<div class="wex"><p class="lab">Worked example 6 · Preset and clear override the clock</p>
<p class="q">A positive-edge D flip-flop has active-low $\overline{PRE}$ and $\overline{CLR}$. Events in order: (1) $\overline{CLR}=0$; (2) $\overline{CLR}=1$, then a rising edge with $D=1$; (3) $\overline{CLR}=0$ between edges; (4) a rising edge with $D=1$ while $\overline{CLR}$ is still 0; (5) $\overline{CLR}=1$, $\overline{PRE}=0$; (6) $\overline{PRE}=1$, then a rising edge with $D=0$. Give $Q$ after each event.</p>
<p class="sol">Solution</p><ol>
<li>Clear acts at once: $Q=0$.</li>
<li>Normal clocked operation: $Q=D=1$.</li>
<li>Clear acts without a clock edge: $Q=0$.</li>
<li>The edge is ignored because clear is still active: $Q=0$.</li>
<li>Preset acts at once: $Q=1$.</li>
<li>Normal again: $Q=D=0$.</li></ol>
<p class="ans">Answer: $Q=0,1,0,0,1,0$.</p></div>

<div class="wex"><p class="lab">Worked example 7 · Does the design meet a 40 MHz clock?</p>
<p class="q">Flip-flops: $t_{pd}=10$ ns (minimum $4$ ns), $t_{su}=4$ ns, $t_h=3$ ns. Combinational logic between flip-flops: longest path $12$ ns, shortest path $1$ ns. Check setup and hold at $40$ MHz and find $f_{max}$.</p>
<p class="sol">Solution</p><ol>
<li>$T_{clk}=1/40\text{ MHz}=25$ ns.</li>
<li>Setup needs $10+12+4=26$ ns. Slack $=25-26=-1$ ns: <b>fails</b>.</li>
<li>$f_{max}=1/26\text{ ns}\approx38.46$ MHz.</li>
<li>Hold: $4+1=5\ \text{ns}\ \ge t_h=3$ ns: <b>passes</b> (hold does not depend on the clock period).</li></ol>
<p class="ans">Answer: setup fails by 1 ns at 40 MHz; the circuit works up to about $38.5$ MHz; hold is satisfied.</p></div>

<h2>Four ways to respond to a clock</h2>
<div class="tw"><table><tr><th class="l">Device</th><th>Samples inputs</th><th>Output changes</th><th>Changes per period</th><th>Symbol</th></tr>
<tr><td class="l">Gated latch</td><td class="y">whole high level</td><td class="y">any time $En=1$</td><td class="r">many</td><td>no triangle</td></tr>
<tr><td class="l">Positive-edge flip-flop</td><td class="g">at $0\to1$</td><td class="g">just after $0\to1$</td><td class="g">at most 1</td><td>triangle</td></tr>
<tr><td class="l">Negative-edge flip-flop</td><td class="g">at $1\to0$</td><td class="g">just after $1\to0$</td><td class="g">at most 1</td><td>bubble + triangle</td></tr>
<tr><td class="l">Master-slave (pulse)</td><td class="b">whole high level (master)</td><td class="b">at $1\to0$</td><td class="g">at most 1</td><td>pulse symbol at output</td></tr></table></div>

<div class="box tip"><p class="t">Exam tip: drawing flip-flop waveforms</p>
<p>First draw a thin dotted vertical line at every <b>active</b> edge. Read $D$ (or $J,K$, $T$) just to the left of each line. Only then draw $Q$, changing it only on the dotted lines. This one habit removes most waveform mistakes.</p></div>

<p><b>Try these first</b>, then reveal.</p>
<div class="reveal"><button type="button" class="btn">Show answer: clock high for 15 ns of a 60 ns period</button><div hidden><p>$f=1/60\text{ ns}\approx16.67$ MHz, duty cycle $=15/60=25\%$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: $t_{pd}=8$, $t_{comb}=15$, $t_{su}=2$ ns. Maximum clock?</button><div hidden><p>$T_{min}=25$ ns, so $f_{max}=40$ MHz.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: a 10 MHz clock through four toggling stages</button><div hidden><p>$10/2^4=0.625$ MHz $=625$ kHz.</p></div></div>

<div class="box exam"><p class="t">Past-paper link: CAT-1 B1 2025-26</p>
<p>Q5 of that paper (10 marks) asked for a <b>synchronous</b> sequential circuit with T flip-flops from a state diagram. "Synchronous" means every flip-flop is edge-triggered and shares one clock, so the circuit moves along exactly one arrow of the state diagram per clock period. That is only true because of the edge triggering explained here.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Drawing a flip-flop output that changes in the middle of a clock pulse. A positive-edge flip-flop changes only at rising edges.</li>
<li>Using the value of $D$ after the edge. Use the value just <b>before</b> the edge (it must be stable for the setup time).</li>
<li>Thinking preset and clear wait for the clock. They act immediately.</li>
<li>Forgetting the bubble: a triangle with a bubble means <b>negative</b>-edge triggered.</li></ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Frequency and duty cycle</div><div class="bk">$f=1/T$; duty cycle $=t_{high}/T\times100\%$</div></div>
<div class="flip"><div class="fr">Latch vs flip-flop</div><div class="bk">Latch: level-sensitive, transparent. Flip-flop: edge-triggered, one change per period.</div></div>
<div class="flip"><div class="fr">Two-latch positive-edge D flip-flop</div><div class="bk">Master open at $Clk=0$, slave open at $Clk=1$; $Q$ changes at $0\to1$.</div></div>
<div class="flip"><div class="fr">Setup time</div><div class="bk">$D$ stable for $t_{su}$ before the active edge.</div></div>
<div class="flip"><div class="fr">Hold time</div><div class="bk">$D$ stable for $t_h$ after the active edge.</div></div>
<div class="flip"><div class="fr">Maximum clock frequency</div><div class="bk">$f_{max}=1/(t_{pd}+t_{comb}+t_{su})$</div></div>
<div class="flip"><div class="fr">Bubble + triangle on the clock pin</div><div class="bk">Negative-edge triggered.</div></div>
<div class="flip"><div class="fr">$\overline{PRE}=0$</div><div class="bk">$Q=1$ immediately, without a clock edge (asynchronous).</div></div>
</div>
`,
  quiz: [
    {q: 'A clock has a frequency of 25 MHz. Its period is', o: ['25 ns', '40 ns', '4 ns', '400 ns'], a: 1, w: 'T = 1/f = 1/(25 x 10^6) s = 40 ns.'},
    {q: 'An edge-triggered D flip-flop samples D', o: ['for the whole time the clock is high', 'only at the active clock edge', 'only when D changes', 'continuously'], a: 1, w: 'Edge-triggered means it responds only at the clock transition.'},
    {q: 'In a master-slave D flip-flop with the master enabled at Clk = 0, the output changes at', o: ['the rising edge', 'the falling edge', 'every level change of D', 'never'], a: 0, w: 'The master closes and the slave opens when the clock goes from 0 to 1.'},
    {q: 'The small triangle drawn at a clock input means', o: ['active-low input', 'edge-triggered (dynamic) input', 'asynchronous input', 'tri-state output'], a: 1, w: 'The triangle is the dynamic indicator for edge triggering.'},
    {q: 'Setup time is the time for which the data input must be stable', o: ['after the clock edge', 'before the clock edge', 'while the clock is low', 'after Q changes'], a: 1, w: 'Setup time is before the edge; hold time is after.'},
    {q: 'With t_pd = 10 ns, t_comb = 25 ns and t_su = 5 ns, the maximum clock frequency is', o: ['25 MHz', '40 MHz', '28.6 MHz', '100 MHz'], a: 0, w: 'T_min = 10 + 25 + 5 = 40 ns, so f_max = 25 MHz.'},
    {q: 'An active-low CLR input of a flip-flop, when made 0,', o: ['clears Q at the next clock edge', 'clears Q immediately', 'sets Q immediately', 'has no effect unless D = 0'], a: 1, w: 'Asynchronous clear acts at once, independent of the clock.'},
    {q: 'A negative-edge-triggered flip-flop changes its output', o: ['when the clock goes from 1 to 0', 'when the clock goes from 0 to 1', 'while the clock is 0', 'while the clock is 1'], a: 0, w: 'Negative edge = falling edge (1 to 0). 0 to 1 is the positive edge; the two level options describe latches, not flip-flops.'},
    {q: 'D changes 1 ns after the active clock edge. The flip-flop has t_su = 3 ns and t_h = 2 ns. This violates', o: ['the setup time', 'the hold time', 'the propagation delay', 'nothing'], a: 1, w: 'Hold time requires D stable for 2 ns after the edge; it changed after only 1 ns. Setup concerns the time before the edge; propagation delay is a property of the flip-flop, not a requirement on D.'},
    {q: 'A clock has period 60 ns and is high for 15 ns. Its duty cycle is', o: ['15%', '25%', '40%', '75%'], a: 1, w: '15/60 = 0.25 = 25%. 75% is the low fraction; 40% and 15% do not come from these numbers.'},
    {q: String.raw`A D flip-flop has $\overline{PRE}=0$, $\overline{CLR}=1$ and no clock edge occurs. $Q$ is`, o: ['unchanged until the next edge', '1 immediately', '0 immediately', 'equal to D'], a: 1, w: 'Preset is asynchronous and active-low: 0 forces Q = 1 at once. Waiting for an edge or copying D is clocked behaviour; 0 would be clear.'},
    {q: 'In a positive-edge D flip-flop built from two D latches, which latch is transparent while Clk = 1?', o: ['The master', 'The slave', 'Both', 'Neither'], a: 1, w: 'The master is enabled by Clk-bar (open when Clk = 0) and the slave by Clk (open when Clk = 1). Both open at once would make the device transparent like a latch.'},
    {q: 'Flip-flop t_pd = 8 ns, longest logic path 15 ns, t_su = 2 ns. The maximum clock frequency is', o: ['40 MHz', '43.5 MHz', '50 MHz', '125 MHz'], a: 0, w: 'T_min = 8 + 15 + 2 = 25 ns, so f = 40 MHz. 43.5 MHz forgets t_su (23 ns); 125 MHz uses only t_pd.'},
    {q: 'A 10 MHz clock drives four cascaded toggling flip-flops. The last output frequency is', o: ['2.5 MHz', '1.25 MHz', '625 kHz', '40 MHz'], a: 2, w: 'Each stage halves the frequency: 10/16 = 0.625 MHz. 2.5 MHz is after two stages, 1.25 MHz after three; frequency never increases.'}
  ],
  exam: [
    {q: 'Distinguish between level triggering and edge triggering. Explain, with a waveform, why a level-sensitive latch is unsuitable as the memory element of a synchronous sequential circuit.', m: 6, ans: String.raw`<ol>
<li>Level triggering: the device responds to its inputs for the whole time the enable (clock) is at its active level. A gated latch is level-triggered and transparent while enabled.</li>
<li>Edge triggering: the device samples its inputs only at a clock transition ($0\to1$ for positive edge, $1\to0$ for negative edge) and holds the value until the next active edge.</li>
<li>Waveform: draw a clock, a $D$ input that changes while the clock is high, a latch output that follows $D$ during the high level, and a flip-flop output that changes only at rising edges (as in this lesson's figure).</li>
<li>Problem: in a synchronous circuit the memory outputs feed back through combinational logic. With a latch, a change at the output reaches the input while the latch is still transparent, so the state can change several times in one pulse. The result depends on delays and pulse width. A flip-flop changes once per clock period, so the circuit is predictable.</li></ol>`},
    {q: 'Explain the construction of a positive-edge-triggered D flip-flop from two D latches. Draw the circuit and explain its working in each part of the clock cycle.', m: 6, ans: String.raw`<ol>
<li>Circuit: master D latch with input $D$ and enable $\overline{Clk}$; its output $Y$ goes to the D input of a slave D latch with enable $Clk$; slave output is $Q$.</li>
<li>$Clk=0$: master enabled, $Y$ follows $D$. Slave disabled, $Q$ holds.</li>
<li>Rising edge: master disabled, so $Y$ is frozen at the value $D$ had at the edge. Slave enabled, so $Q=Y$.</li>
<li>$Clk=1$: master disabled, so changes in $D$ do not affect $Y$ or $Q$.</li>
<li>Falling edge: slave disabled (holds $Q$), master enabled again. No change at $Q$.</li>
<li>Result: $Q$ changes only at the positive edge and $Q(t+1)=D$.</li></ol>`},
    {q: 'A synchronous circuit uses flip-flops with propagation delay 15 ns, setup time 5 ns and hold time 2 ns. The longest combinational path between flip-flops is 30 ns. (a) Find the maximum clock frequency. (b) If the clock is 25 MHz with 60% duty cycle, find the high and low times.', m: 4, ans: String.raw`<ol>
<li>(a) $T_{min}=t_{pd}+t_{comb}+t_{su}=15+30+5=50$ ns, so $f_{max}=1/50\text{ ns}=20$ MHz. (Hold time does not enter this formula.)</li>
<li>(b) $T=1/25\text{ MHz}=40$ ns. High time $=0.6\times40=24$ ns, low time $=16$ ns.</li>
<li>Note: $25$ MHz is above $f_{max}=20$ MHz, so this circuit would fail at that clock.</li></ol>`},
    {q: 'Define setup time, hold time and propagation delay of a flip-flop with a neat timing diagram. A synchronous circuit uses flip-flops with t_pd = 10 ns (minimum 4 ns), t_su = 4 ns, t_h = 3 ns, and combinational paths between flip-flops of 12 ns (longest) and 1 ns (shortest). Will it work with a 40 MHz clock? Find f_max and check the hold condition.', m: 10, ans: String.raw`<svg viewBox="0 0 420 182" class="fig" role="img" aria-label="Setup time before the clock edge, hold time after it, and propagation delay to Q"><text x="220" y="14" font-size="12" text-anchor="middle" class="t-acc">Setup and hold window around a rising edge</text><text x="52" y="48" font-size="12" text-anchor="end" class="t-purple">Clk</text><path d="M60,52 L200,52 L200,26 L330,26 L330,52 L400,52" fill="none" class="s-purple" stroke-width="2"/><rect x="160" y="60" width="40" height="44" class="f-green"/><rect x="200" y="60" width="18" height="44" class="f-teal"/><text x="52" y="90" font-size="12" text-anchor="end" class="t-teal">D</text><path d="M60,96 L120,96 L130,70 L250,70 L260,96 L400,96" fill="none" class="s-teal" stroke-width="2"/><path d="M120,70 L130,96" fill="none" class="s-teal" stroke-width="2"/><line x1="200" y1="22" x2="200" y2="150" class="s-gray" stroke-width="1"/><text x="180" y="118" font-size="11" text-anchor="middle" class="t-green">t_su</text><text x="209" y="118" font-size="11" text-anchor="middle" class="t-teal">t_h</text><text x="52" y="142" font-size="12" text-anchor="end" class="t-blue">Q</text><path d="M60,146 L232,146 L238,128 L400,128" fill="none" class="s-blue" stroke-width="2"/><line x1="200" y1="160" x2="232" y2="160" class="s-blue" stroke-width="1.6"/><polygon points="232,160 225,163.2 225,156.8" class="d-blue"/><text x="216" y="174" font-size="11" text-anchor="middle" class="t-blue">t_pd</text><text x="300" y="112" font-size="11" text-anchor="middle" class="t-green">D must not change</text><text x="300" y="124" font-size="11" text-anchor="middle" class="t-green">inside the shaded window</text></svg><ol>
<li>Setup time $t_{su}$: minimum time $D$ must be stable <b>before</b> the active edge. Hold time $t_h$: minimum time it must stay stable <b>after</b> the edge. Propagation delay $t_{pd}$: time from the edge until $Q$ changes. Diagram as above. (3 marks)</li>
<li>$T_{clk}=1/40\text{ MHz}=25$ ns. (1 mark)</li>
<li>Setup: $t_{pd}+t_{comb,max}+t_{su}=10+12+4=26$ ns $&gt;25$ ns, slack $-1$ ns, so the circuit <b>fails</b> at 40 MHz. (2 marks)</li>
<li>$f_{max}=1/26\text{ ns}\approx38.46$ MHz. (2 marks)</li>
<li>Hold: $t_{pd,min}+t_{comb,min}=4+1=5\text{ ns}\ge t_h=3$ ns: satisfied, at any clock frequency. (2 marks)</li></ol>`},
    {q: 'A positive-edge and a negative-edge D flip-flop, both starting at 0, share the same clock and D. The values of D just before the rising edges 1 to 5 are 1, 1, 0, 1, 0 and just before the falling edges 1 to 5 are 1, 0, 0, 1, 1. Tabulate both outputs after every edge and sketch the waveforms.', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Edge (in time order)</th><th>R1</th><th>F1</th><th>R2</th><th>F2</th><th>R3</th><th>F3</th><th>R4</th><th>F4</th><th>R5</th><th>F5</th></tr>
<tr><td>$D$ just before</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>$Q_{pos}$</td><td class="b">1</td><td>1</td><td class="b">1</td><td>1</td><td class="b">0</td><td>0</td><td class="b">1</td><td>1</td><td class="b">0</td><td>0</td></tr>
<tr><td>$Q_{neg}$</td><td>0</td><td class="p">1</td><td>1</td><td class="p">0</td><td>0</td><td class="p">0</td><td>0</td><td class="p">1</td><td>1</td><td class="p">1</td></tr></table></div>
<p>$Q_{pos}$ changes only at R-columns (shaded blue), $Q_{neg}$ only at F-columns (shaded purple). Marks: 2 for each output row, 1 for the sketch with dotted edge lines.</p>`},
    {q: 'What are asynchronous (direct) inputs of a flip-flop? Give the function table of a D flip-flop with active-low preset and clear and explain why they are needed at power-on.', m: 4, ans: String.raw`<ol>
<li>Direct inputs act immediately, independent of the clock, and override the clocked inputs. (1 mark)</li>
<li>Table: $\overline{PRE}\,\overline{CLR}=11$: normal clocked operation ($Q^+=D$ at the edge); $01$: $Q=1$ at once; $10$: $Q=0$ at once; $00$: not allowed (both outputs forced high). (2 marks)</li>
<li>At power-on a flip-flop wakes up in a random state. Pulsing $\overline{CLR}$ (or $\overline{PRE}$) puts every flip-flop of a counter or controller into a known starting state, so the first clock edge starts from a defined state. (1 mark)</li></ol>`},
    {q: 'Compare a latch and a flip-flop under six headings, and state which one is used as the memory element in synchronous sequential circuits and why.', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Heading</th><th class="l">Latch</th><th class="l">Flip-flop</th></tr>
<tr><td class="l">Triggering</td><td class="l">level (enable high or low)</td><td class="l">edge (rising or falling)</td></tr>
<tr><td class="l">Transparency</td><td class="l">transparent while enabled</td><td class="l">never transparent</td></tr>
<tr><td class="l">Output changes per period</td><td class="l">possibly many</td><td class="l">at most one</td></tr>
<tr><td class="l">Gate count</td><td class="l">fewer (e.g. 4 NAND for gated D)</td><td class="l">more (two latches)</td></tr>
<tr><td class="l">Symbol</td><td class="l">no triangle at enable</td><td class="l">dynamic indicator (triangle)</td></tr>
<tr><td class="l">Typical use</td><td class="l">debouncing, transparent buffers</td><td class="l">registers, counters, state machines</td></tr></table></div>
<p>Flip-flops are used in synchronous circuits because their output changes once per clock edge; a latch output can race round a feedback loop several times while enabled. (1 mark per row, total 6.)</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm2-3',
  mod: 2,
  title: 'Flip-flops SR, D, JK, T: characteristic and excitation tables',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Four flip-flop types appear in every exam. For each you must know three things by heart: the <b>characteristic table</b> (what it does), the <b>characteristic equation</b> (the same thing as algebra) and the <b>excitation table</b> (what inputs you need for a wanted change, used in design).</p>
<svg viewBox="0 0 500 126" class="fig" role="img" aria-label="Graphic symbols of SR, D, JK and T flip-flops"><rect x="30" y="24" width="56" height="74" class="s-blue f-blue" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="35" y="46.5" fill="currentColor" font-size="11" text-anchor="start">S</text><path d="M30,55 L39,61 L30,67" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="35" y="83.5" fill="currentColor" font-size="11" text-anchor="start">R</text><text x="81" y="52.6667" fill="currentColor" font-size="11" text-anchor="end">Q</text><text x="81" y="77.3333" fill="currentColor" font-size="11" text-anchor="end">Q&#773;</text><text x="58" y="19" fill="currentColor" font-size="11" text-anchor="middle">SR flip-flop</text><line x1="16" y1="42.5" x2="30" y2="42.5" stroke="currentColor" stroke-width="1.4"/><line x1="16" y1="61" x2="30" y2="61" stroke="currentColor" stroke-width="1.4"/><line x1="16" y1="79.5" x2="30" y2="79.5" stroke="currentColor" stroke-width="1.4"/><line x1="86" y1="48.6667" x2="100" y2="48.6667" stroke="currentColor" stroke-width="1.4"/><line x1="86" y1="73.3333" x2="100" y2="73.3333" stroke="currentColor" stroke-width="1.4"/><rect x="150" y="24" width="56" height="74" class="s-blue f-blue" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="155" y="52.6667" fill="currentColor" font-size="11" text-anchor="start">D</text><path d="M150,67.3333 L159,73.3333 L150,79.3333" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="201" y="52.6667" fill="currentColor" font-size="11" text-anchor="end">Q</text><text x="201" y="77.3333" fill="currentColor" font-size="11" text-anchor="end">Q&#773;</text><text x="178" y="19" fill="currentColor" font-size="11" text-anchor="middle">D flip-flop</text><line x1="136" y1="48.6667" x2="150" y2="48.6667" stroke="currentColor" stroke-width="1.4"/><line x1="136" y1="73.3333" x2="150" y2="73.3333" stroke="currentColor" stroke-width="1.4"/><line x1="206" y1="48.6667" x2="220" y2="48.6667" stroke="currentColor" stroke-width="1.4"/><line x1="206" y1="73.3333" x2="220" y2="73.3333" stroke="currentColor" stroke-width="1.4"/><rect x="270" y="24" width="56" height="74" class="s-blue f-blue" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="275" y="46.5" fill="currentColor" font-size="11" text-anchor="start">J</text><path d="M270,55 L279,61 L270,67" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="275" y="83.5" fill="currentColor" font-size="11" text-anchor="start">K</text><text x="321" y="52.6667" fill="currentColor" font-size="11" text-anchor="end">Q</text><text x="321" y="77.3333" fill="currentColor" font-size="11" text-anchor="end">Q&#773;</text><text x="298" y="19" fill="currentColor" font-size="11" text-anchor="middle">JK flip-flop</text><line x1="256" y1="42.5" x2="270" y2="42.5" stroke="currentColor" stroke-width="1.4"/><line x1="256" y1="61" x2="270" y2="61" stroke="currentColor" stroke-width="1.4"/><line x1="256" y1="79.5" x2="270" y2="79.5" stroke="currentColor" stroke-width="1.4"/><line x1="326" y1="48.6667" x2="340" y2="48.6667" stroke="currentColor" stroke-width="1.4"/><line x1="326" y1="73.3333" x2="340" y2="73.3333" stroke="currentColor" stroke-width="1.4"/><rect x="390" y="24" width="56" height="74" class="s-blue f-blue" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="395" y="52.6667" fill="currentColor" font-size="11" text-anchor="start">T</text><path d="M390,67.3333 L399,73.3333 L390,79.3333" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="441" y="52.6667" fill="currentColor" font-size="11" text-anchor="end">Q</text><text x="441" y="77.3333" fill="currentColor" font-size="11" text-anchor="end">Q&#773;</text><text x="418" y="19" fill="currentColor" font-size="11" text-anchor="middle">T flip-flop</text><line x1="376" y1="48.6667" x2="390" y2="48.6667" stroke="currentColor" stroke-width="1.4"/><line x1="376" y1="73.3333" x2="390" y2="73.3333" stroke="currentColor" stroke-width="1.4"/><line x1="446" y1="48.6667" x2="460" y2="48.6667" stroke="currentColor" stroke-width="1.4"/><line x1="446" y1="73.3333" x2="460" y2="73.3333" stroke="currentColor" stroke-width="1.4"/><text x="250" y="118" fill="currentColor" font-size="11" text-anchor="middle">The triangle marks the clock input: the flip-flop changes only at the clock edge.</text></svg>

<h2>Characteristic tables and equations</h2>
<p>A characteristic table gives $Q(t+1)$ for each input combination, with $Q(t)$ the present state. All four flip-flops below are clocked: the change happens at the active clock edge.</p>
<div class="tw"><table><tr><th colspan="3">SR flip-flop</th><th></th><th colspan="3">JK flip-flop</th></tr>
<tr><th>$S$</th><th>$R$</th><th>$Q(t+1)$</th><th></th><th>$J$</th><th>$K$</th><th>$Q(t+1)$</th></tr>
<tr><td>0</td><td>0</td><td>$Q(t)$ no change</td><td></td><td>0</td><td>0</td><td>$Q(t)$ no change</td></tr>
<tr><td>0</td><td>1</td><td>0 reset</td><td></td><td>0</td><td>1</td><td>0 reset</td></tr>
<tr><td>1</td><td>0</td><td>1 set</td><td></td><td>1</td><td>0</td><td>1 set</td></tr>
<tr><td>1</td><td>1</td><td>? not allowed</td><td></td><td>1</td><td>1</td><td>$\overline{Q(t)}$ complement (toggle)</td></tr></table></div>
<div class="tw"><table><tr><th colspan="2">D flip-flop</th><th></th><th colspan="2">T flip-flop</th></tr>
<tr><th>$D$</th><th>$Q(t+1)$</th><th></th><th>$T$</th><th>$Q(t+1)$</th></tr>
<tr><td>0</td><td>0 reset</td><td></td><td>0</td><td>$Q(t)$ no change</td></tr>
<tr><td>1</td><td>1 set</td><td></td><td>1</td><td>$\overline{Q(t)}$ complement</td></tr></table></div>
<div class="box formula"><p class="t">Characteristic equations (memorise)</p>
<p>$$\begin{aligned}\text{SR: }&Q(t+1)=S+\overline{R}\,Q, && SR=0\\ \text{D: }&Q(t+1)=D\\ \text{JK: }&Q(t+1)=J\overline{Q}+\overline{K}Q\\ \text{T: }&Q(t+1)=T\oplus Q=T\overline{Q}+\overline{T}Q\end{aligned}$$</p></div>
<p>The JK flip-flop is the SR flip-flop with the forbidden input put to use: $J=K=1$ complements the output. The T ("toggle") flip-flop is a JK with $J$ and $K$ tied together. A JK can be built from a D flip-flop with $D=J\overline{Q}+\overline{K}Q$, and a T from a D with $D=T\oplus Q$.</p>

<h2>Excitation tables</h2>
<p>In design we know the change we want ($Q(t)\to Q(t+1)$) and need the inputs that cause it. Read each characteristic table backwards. When two input combinations both produce the change, the input that differs between them is a <b>don't care</b>, X.</p>
<div class="tw"><table><tr><th>$Q(t)$</th><th>$Q(t+1)$</th><th>$S$</th><th>$R$</th><th>$J$</th><th>$K$</th><th>$D$</th><th>$T$</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>X</td><td>0</td><td>X</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>X</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>X</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>X</td><td>0</td><td>X</td><td>0</td><td>1</td><td>0</td></tr></table></div>
<div class="box def"><p class="t">Shortcuts</p>
<p>D: $D=Q(t+1)$. T: $T=Q(t)\oplus Q(t+1)$ (1 when the bit must change). JK: when $Q=0$ only $J$ matters and $J=Q(t+1)$; when $Q=1$ only $K$ matters and $K=\overline{Q(t+1)}$. The JK table has the most X entries, which is why JK designs usually give the simplest logic.</p></div>

<div class="tool"><p class="tt">Flip-flop simulator <span>pick a type, set the inputs, press Clock edge</span></p>
<div class="row"><select data-x="ff" aria-label="Flip-flop type"><option value="JK">JK flip-flop</option><option value="SR">SR flip-flop</option><option value="D">D flip-flop</option><option value="T">T flip-flop</option></select>
<button type="button" class="btn" data-x="i0">J = 0</button><button type="button" class="btn" data-x="i1">K = 0</button>
<button type="button" class="btn" data-x="clk">Clock edge</button><button type="button" class="btn" data-x="rst">Reset (Q = 0)</button></div>
<div class="out" data-x="wave"></div>
<div class="out" data-x="log"></div></div>

<div class="tool"><p class="tt">Excitation table lookup <span>pick a flip-flop and the change you want</span></p>
<div class="row"><select data-x="exff" aria-label="Flip-flop type"><option value="JK">JK</option><option value="SR">SR</option><option value="D">D</option><option value="T">T</option></select>
<button type="button" class="btn" data-x="t0">0 to 0</button><button type="button" class="btn" data-x="t1">0 to 1</button><button type="button" class="btn" data-x="t2">1 to 0</button><button type="button" class="btn" data-x="t3">1 to 1</button></div>
<div class="out" data-x="exout">Choose a transition.</div></div>

<div class="wex"><p class="lab">Worked example 1 · Characteristic equation of the JK flip-flop</p>
<p class="q">Derive the characteristic equation of the JK flip-flop from its characteristic table.</p>
<p class="sol">Solution</p><ol>
<li>Write the table with $Q(t)$ as a third input. $Q(t+1)=1$ for $JKQ=001$ (hold 1), $100$ and $101$ (set), and $110$ (toggle 0 to 1).</li>
<li>So $Q(t+1)=\sum m(1,4,5,6)$ with variables $J,K,Q$.</li>
<li>K-map below: $m_4,m_6$ (row $J=1$, columns $KQ=00,10$) give $J\overline{Q}$. $m_1,m_5$ (column $KQ=01$) give $\overline{K}Q$.</li>
<li>$Q(t+1)=J\overline{Q}+\overline{K}Q$.</li></ol>
<div class="tw"><table><tr><th>$Q(t+1)$ &nbsp;</th><th>$KQ$=00</th><th>01</th><th>11</th><th>10</th></tr><tr><th>$J$=0</th><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><th>1</th><td>1</td><td>1</td><td>0</td><td>1</td></tr></table></div>
<p class="ans">Answer: $Q(t+1)=J\overline{Q}+\overline{K}Q$.</p></div>

<div class="wex"><p class="lab">Worked example 2 · Excitation table of the SR flip-flop</p>
<p class="q">Derive the excitation table of the SR flip-flop.</p>
<p class="sol">Solution</p><ol>
<li>$0\to0$: "no change" ($SR=00$) and "reset" ($SR=01$) both leave 0. $S=0$, $R$ = X.</li>
<li>$0\to1$: only "set" ($SR=10$) works. $S=1,R=0$.</li>
<li>$1\to0$: only "reset" ($SR=01$). $S=0,R=1$.</li>
<li>$1\to1$: "no change" ($00$) or "set" ($10$). $S$ = X, $R=0$.</li></ol>
<p class="ans">Answer: $0\to0$: $0X$; $0\to1$: $10$; $1\to0$: $01$; $1\to1$: $X0$ (written as $SR$).</p></div>

<div class="wex"><p class="lab">Worked example 3 · JK timing diagram</p>
<p class="q">A positive-edge JK flip-flop starts with $Q=0$. Before the six rising edges the inputs are $(J,K)=(1,0),(0,0),(1,1),(1,1),(0,1),(0,0)$. Find $Q$ after each edge and draw the timing diagram.</p>
<p class="sol">Solution</p><ol>
<li>Edge 1: $JK=10$, set: $Q=1$.</li>
<li>Edge 2: $00$, no change: $Q=1$.</li>
<li>Edge 3: $11$, toggle: $Q=0$.</li>
<li>Edge 4: $11$, toggle: $Q=1$.</li>
<li>Edge 5: $01$, reset: $Q=0$.</li>
<li>Edge 6: $00$, no change: $Q=0$.</li></ol>
<svg viewBox="0 0 530 178" class="fig" role="img" aria-label="JK flip-flop timing diagram"><line x1="80" y1="4" x2="80" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="160" y1="4" x2="160" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="240" y1="4" x2="240" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="320" y1="4" x2="320" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="400" y1="4" x2="400" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="480" y1="4" x2="480" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><text x="34" y="25" fill="currentColor" font-size="12" text-anchor="end">Clk</text><path d="M40,31 L60,31 L80,31 L80,11 L100,11 L120,11 L120,31 L140,31 L160,31 L160,11 L180,11 L200,11 L200,31 L220,31 L240,31 L240,11 L260,11 L280,11 L280,31 L300,31 L320,31 L320,11 L340,11 L360,11 L360,31 L380,31 L400,31 L400,11 L420,11 L440,11 L440,31 L460,31 L480,31 L480,11 L500,11 L520,11" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="34" y="59" fill="currentColor" font-size="12" text-anchor="end">J</text><path d="M40,45 L60,45 L80,45 L100,45 L120,45 L120,65 L140,65 L160,65 L180,65 L200,65 L200,45 L220,45 L240,45 L260,45 L280,45 L300,45 L320,45 L340,45 L360,45 L360,65 L380,65 L400,65 L420,65 L440,65 L460,65 L480,65 L500,65 L520,65" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="34" y="93" fill="currentColor" font-size="12" text-anchor="end">K</text><path d="M40,99 L60,99 L80,99 L100,99 L120,99 L140,99 L160,99 L180,99 L200,99 L200,79 L220,79 L240,79 L260,79 L280,79 L300,79 L320,79 L340,79 L360,79 L380,79 L400,79 L420,79 L440,79 L440,99 L460,99 L480,99 L500,99 L520,99" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="34" y="127" fill="currentColor" font-size="12" text-anchor="end">Q</text><path d="M40,133 L60,133 L80,133 L80,113 L100,113 L120,113 L140,113 L160,113 L180,113 L200,113 L220,113 L240,113 L240,133 L260,133 L280,133 L300,133 L320,133 L320,113 L340,113 L360,113 L380,113 L400,113 L400,133 L420,133 L440,133 L460,133 L480,133 L500,133 L520,133" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="34" y="161" fill="currentColor" font-size="12" text-anchor="end">Q&#773;</text><path d="M40,147 L60,147 L80,147 L80,167 L100,167 L120,167 L140,167 L160,167 L180,167 L200,167 L220,167 L240,167 L240,147 L260,147 L280,147 L300,147 L320,147 L320,167 L340,167 L360,167 L380,167 L400,167 L400,147 L420,147 L440,147 L460,147 L480,147 L500,147 L520,147" stroke="currentColor" fill="none" stroke-width="1.4"/></svg>
<p class="ans">Answer: $Q=1,1,0,1,0,0$. Load the same inputs into the simulator to check.</p></div>

<div class="wex"><p class="lab">Worked example 4 · T and D for the same sequence</p>
<p class="q">(a) A T flip-flop starts at $Q=0$ and gets $T=1,1,0,1,1$ at five edges. (b) Which $D$ inputs would make a D flip-flop produce the same $Q$ sequence?</p>
<p class="sol">Solution</p><ol>
<li>(a) $T=1$ toggles, $T=0$ holds: $Q=1,0,0,1,0$.</li>
<li>(b) For a D flip-flop, $D=Q(t+1)$, so $D=1,0,0,1,0$.</li>
<li>Check with $T=Q(t)\oplus Q(t+1)$: the pairs $0\to1,1\to0,0\to0,0\to1,1\to0$ give $T=1,1,0,1,1$, as given.</li></ol>
<p class="ans">Answer: (a) $Q=1,0,0,1,0$; (b) $D=1,0,0,1,0$.</p></div>

<h2>State diagrams of the four flip-flops</h2>
<svg viewBox="0 0 650 300" class="fig" role="img" aria-label="State diagrams of the SR, JK, D and T flip-flops, two states each"><text x="150" y="16" font-size="13" text-anchor="middle" class="t-acc">SR flip-flop</text><circle cx="90" cy="80" r="20" class="s-blue f-blue" stroke-width="2"/><text x="90" y="84" font-size="12" text-anchor="middle" class="t-blue">0</text><circle cx="210" cy="80" r="20" class="s-green f-green" stroke-width="2"/><text x="210" y="84" font-size="12" text-anchor="middle" class="t-green">1</text><path d="M108.4,72 Q150,54 191.6,72" fill="none" class="s-green" stroke-width="1.6"/><polygon points="191.6,72 184,72.2 186.5,66.4" class="d-green"/><text x="150" y="57" font-size="10" text-anchor="middle" class="t-green">10</text><path d="M191.6,88 Q150,106 108.4,88" fill="none" class="s-red" stroke-width="1.6"/><polygon points="108.4,88 116,87.8 113.5,93.6" class="d-red"/><text x="150" y="111" font-size="10" text-anchor="middle" class="t-red">01</text><path d="M72.4,89.6 C54.4,120.6 54.4,39.4 72.4,70.4" fill="none" class="s-blue" stroke-width="1.6"/><polygon points="72.4,70.4 66.2,66 71.6,62.8" class="d-blue"/><text x="40" y="84" font-size="10" text-anchor="end" class="t-blue">00, 01</text><path d="M227.6,70.4 C245.6,39.4 245.6,120.6 227.6,89.6" fill="none" class="s-green" stroke-width="1.6"/><polygon points="227.6,89.6 233.8,94 228.4,97.2" class="d-green"/><text x="260" y="84" font-size="10" text-anchor="start" class="t-green">00, 10</text><text x="490" y="16" font-size="13" text-anchor="middle" class="t-acc">JK flip-flop</text><circle cx="430" cy="80" r="20" class="s-blue f-blue" stroke-width="2"/><text x="430" y="84" font-size="12" text-anchor="middle" class="t-blue">0</text><circle cx="550" cy="80" r="20" class="s-green f-green" stroke-width="2"/><text x="550" y="84" font-size="12" text-anchor="middle" class="t-green">1</text><path d="M448.4,72 Q490,54 531.6,72" fill="none" class="s-green" stroke-width="1.6"/><polygon points="531.6,72 524,72.2 526.5,66.4" class="d-green"/><text x="490" y="57" font-size="10" text-anchor="middle" class="t-green">10, 11</text><path d="M531.6,88 Q490,106 448.4,88" fill="none" class="s-red" stroke-width="1.6"/><polygon points="448.4,88 456,87.8 453.5,93.6" class="d-red"/><text x="490" y="111" font-size="10" text-anchor="middle" class="t-red">01, 11</text><path d="M412.4,89.6 C394.4,120.6 394.4,39.4 412.4,70.4" fill="none" class="s-blue" stroke-width="1.6"/><polygon points="412.4,70.4 406.2,66 411.6,62.8" class="d-blue"/><text x="380" y="84" font-size="10" text-anchor="end" class="t-blue">00, 01</text><path d="M567.6,70.4 C585.6,39.4 585.6,120.6 567.6,89.6" fill="none" class="s-green" stroke-width="1.6"/><polygon points="567.6,89.6 573.8,94 568.4,97.2" class="d-green"/><text x="600" y="84" font-size="10" text-anchor="start" class="t-green">00, 10</text><text x="150" y="138" font-size="10" text-anchor="middle" class="t-amber">SR = 11 not allowed</text><text x="150" y="166" font-size="13" text-anchor="middle" class="t-acc">D flip-flop</text><circle cx="90" cy="230" r="20" class="s-blue f-blue" stroke-width="2"/><text x="90" y="234" font-size="12" text-anchor="middle" class="t-blue">0</text><circle cx="210" cy="230" r="20" class="s-green f-green" stroke-width="2"/><text x="210" y="234" font-size="12" text-anchor="middle" class="t-green">1</text><path d="M108.4,222 Q150,204 191.6,222" fill="none" class="s-green" stroke-width="1.6"/><polygon points="191.6,222 184,222.2 186.5,216.4" class="d-green"/><text x="150" y="207" font-size="10" text-anchor="middle" class="t-green">1</text><path d="M191.6,238 Q150,256 108.4,238" fill="none" class="s-red" stroke-width="1.6"/><polygon points="108.4,238 116,237.8 113.5,243.6" class="d-red"/><text x="150" y="261" font-size="10" text-anchor="middle" class="t-red">0</text><path d="M72.4,239.6 C54.4,270.6 54.4,189.4 72.4,220.4" fill="none" class="s-blue" stroke-width="1.6"/><polygon points="72.4,220.4 66.2,216 71.6,212.8" class="d-blue"/><text x="40" y="234" font-size="10" text-anchor="end" class="t-blue">0</text><path d="M227.6,220.4 C245.6,189.4 245.6,270.6 227.6,239.6" fill="none" class="s-green" stroke-width="1.6"/><polygon points="227.6,239.6 233.8,244 228.4,247.2" class="d-green"/><text x="260" y="234" font-size="10" text-anchor="start" class="t-green">1</text><text x="490" y="166" font-size="13" text-anchor="middle" class="t-acc">T flip-flop</text><circle cx="430" cy="230" r="20" class="s-blue f-blue" stroke-width="2"/><text x="430" y="234" font-size="12" text-anchor="middle" class="t-blue">0</text><circle cx="550" cy="230" r="20" class="s-green f-green" stroke-width="2"/><text x="550" y="234" font-size="12" text-anchor="middle" class="t-green">1</text><path d="M448.4,222 Q490,204 531.6,222" fill="none" class="s-green" stroke-width="1.6"/><polygon points="531.6,222 524,222.2 526.5,216.4" class="d-green"/><text x="490" y="207" font-size="10" text-anchor="middle" class="t-green">1</text><path d="M531.6,238 Q490,256 448.4,238" fill="none" class="s-red" stroke-width="1.6"/><polygon points="448.4,238 456,237.8 453.5,243.6" class="d-red"/><text x="490" y="261" font-size="10" text-anchor="middle" class="t-red">1</text><path d="M412.4,239.6 C394.4,270.6 394.4,189.4 412.4,220.4" fill="none" class="s-blue" stroke-width="1.6"/><polygon points="412.4,220.4 406.2,216 411.6,212.8" class="d-blue"/><text x="380" y="234" font-size="10" text-anchor="end" class="t-blue">0</text><path d="M567.6,220.4 C585.6,189.4 585.6,270.6 567.6,239.6" fill="none" class="s-green" stroke-width="1.6"/><polygon points="567.6,239.6 573.8,244 568.4,247.2" class="d-green"/><text x="600" y="234" font-size="10" text-anchor="start" class="t-green">0</text><text x="325" y="292" font-size="11" text-anchor="middle" class="t-mute">Circle = stored Q. Arrow label = inputs at the clock edge (SR, JK, D or T).</text></svg>
<p>A flip-flop is the smallest sequential circuit: two states ($Q=0$ and $Q=1$) and arrows labelled with the inputs present at the clock edge. Reading the diagram one way gives the characteristic table; reading it the other way gives the excitation table.</p>
<div class="box tip"><p class="t">Exam tip: excitation table straight from the state diagram</p>
<p>To find the inputs for a change $Q(t)\to Q(t+1)$, look at that one arrow (or self-loop). If its label lists two input pairs that differ in one bit, that bit is X. Example: the JK arrow $0\to1$ is labelled $10, 11$, so $J=1$, $K=$ X.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides) · The JK flip-flop from its word description</p>
<p class="q">A JK flip-flop has four operations. When $JK=00, 10, 01, 11$ the outputs are no change, 1, 0 and toggle. (a) Tabulate the characteristic table. (b) Derive the characteristic equation. (c) Draw the state diagram. (d) Derive the excitation table.</p>
<p class="sol">Solution</p><ol>
<li>(a) With $Q$ as an input the table has 8 rows. $Q^+=Q$ for $JK=00$; $1$ for $10$; $0$ for $01$; $\overline{Q}$ for $11$. So $Q^+=1$ at $JKQ=001,100,101,110$, i.e. $\sum m(1,4,5,6)$.</li>
<li>(b) K-map (rows $J$, columns $KQ$): $m_4,m_6$ give $J\overline{Q}$; $m_1,m_5$ give $\overline{K}Q$. $Q^+=J\overline{Q}+\overline{K}Q$.</li>
<li>(c) State diagram: the JK panel of the figure above. Self-loop on 0 labelled $00,01$; arrow $0\to1$ labelled $10,11$; arrow $1\to0$ labelled $01,11$; self-loop on 1 labelled $00,10$.</li>
<li>(d) Read each arrow: $0\to0$: $0$X; $0\to1$: $1$X; $1\to0$: X$1$; $1\to1$: X$0$.</li></ol>
<p class="ans">Answer: $Q^+=J\overline{Q}+\overline{K}Q$; excitation $0\text{X},1\text{X},\text{X}1,\text{X}0$ for the four transitions.</p></div>

<p>Click through the same excitation table, built one transition at a time:</p>
<div class="steps">
<div class="st"><b>$0\to0$:</b> which JK rows leave a 0 at 0? Hold ($00$) and reset ($01$). $J=0$ in both, $K$ differs, so $J=0$, $K=$ X.</div>
<div class="st"><b>$0\to1$:</b> set ($10$) and toggle ($11$) both turn 0 into 1. $J=1$, $K=$ X.</div>
<div class="st"><b>$1\to0$:</b> reset ($01$) and toggle ($11$) both turn 1 into 0. $K=1$, $J=$ X.</div>
<div class="st"><b>$1\to1$:</b> hold ($00$) and set ($10$) keep a 1. $K=0$, $J=$ X.</div>
<div class="st"><b>Pattern:</b> every row has exactly one X. When $Q=0$ only $J$ matters ($J=Q^+$); when $Q=1$ only $K$ matters ($K=\overline{Q^+}$).</div>
</div>

<h2>The T flip-flop on a timing diagram</h2>
<svg viewBox="0 0 510 130" class="fig" role="img" aria-label="Timing diagram of a T flip-flop with T = 1,1,0,1,0,0,1,1"><text x="255" y="14" font-size="12" text-anchor="middle" class="t-acc">T flip-flop, rising edge, Q starts at 0: toggles only when T = 1</text><line x1="78" y1="18" x2="78" y2="118" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="134" y1="18" x2="134" y2="118" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="190" y1="18" x2="190" y2="118" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="246" y1="18" x2="246" y2="118" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="302" y1="18" x2="302" y2="118" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="358" y1="18" x2="358" y2="118" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="414" y1="18" x2="414" y2="118" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="470" y1="18" x2="470" y2="118" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><text x="42" y="41" font-size="12" text-anchor="end" class="t-purple">Clk</text><path d="M50,46 L64,46 L64,46 L78,46 L78,28 L92,28 L92,28 L106,28 L106,46 L120,46 L120,46 L134,46 L134,28 L148,28 L148,28 L162,28 L162,46 L176,46 L176,46 L190,46 L190,28 L204,28 L204,28 L218,28 L218,46 L232,46 L232,46 L246,46 L246,28 L260,28 L260,28 L274,28 L274,46 L288,46 L288,46 L302,46 L302,28 L316,28 L316,28 L330,28 L330,46 L344,46 L344,46 L358,46 L358,28 L372,28 L372,28 L386,28 L386,46 L400,46 L400,46 L414,46 L414,28 L428,28 L428,28 L442,28 L442,46 L456,46 L456,46 L470,46 L470,28 L484,28 L484,28 L498,28" fill="none" class="s-purple" stroke-width="2"/><text x="42" y="75" font-size="12" text-anchor="end" class="t-teal">T</text><path d="M50,62 L64,62 L64,62 L78,62 L78,62 L92,62 L92,62 L106,62 L106,62 L120,62 L120,62 L134,62 L134,62 L148,62 L148,62 L162,62 L162,80 L176,80 L176,80 L190,80 L190,80 L204,80 L204,80 L218,80 L218,62 L232,62 L232,62 L246,62 L246,62 L260,62 L260,62 L274,62 L274,80 L288,80 L288,80 L302,80 L302,80 L316,80 L316,80 L330,80 L330,80 L344,80 L344,80 L358,80 L358,80 L372,80 L372,80 L386,80 L386,62 L400,62 L400,62 L414,62 L414,62 L428,62 L428,62 L442,62 L442,62 L456,62 L456,62 L470,62 L470,62 L484,62 L484,62 L498,62" fill="none" class="s-teal" stroke-width="2"/><text x="42" y="109" font-size="12" text-anchor="end" class="t-blue">Q</text><path d="M50,114 L64,114 L64,114 L78,114 L78,96 L92,96 L92,96 L106,96 L106,96 L120,96 L120,96 L134,96 L134,114 L148,114 L148,114 L162,114 L162,114 L176,114 L176,114 L190,114 L190,114 L204,114 L204,114 L218,114 L218,114 L232,114 L232,114 L246,114 L246,96 L260,96 L260,96 L274,96 L274,96 L288,96 L288,96 L302,96 L302,96 L316,96 L316,96 L330,96 L330,96 L344,96 L344,96 L358,96 L358,96 L372,96 L372,96 L386,96 L386,96 L400,96 L400,96 L414,96 L414,114 L428,114 L428,114 L442,114 L442,114 L456,114 L456,114 L470,114 L470,96 L484,96 L484,96 L498,96" fill="none" class="s-blue" stroke-width="2"/></svg>
<div class="wex"><p class="lab">Worked example 6 · T waveform and divide-by-2</p>
<p class="q">A rising-edge T flip-flop starts at $Q=0$. Before the eight edges, $T=1,1,0,1,0,0,1,1$. Find $Q$ after each edge. What happens if $T$ is held at 1 and the clock is 8 MHz?</p>
<p class="sol">Solution</p><ol>
<li>$T=1$ toggles, $T=0$ holds: $0\to1\to0\to0\to1\to1\to1\to0\to1$.</li>
<li>So $Q=1,0,0,1,1,1,0,1$ after edges 1 to 8 (blue trace above).</li>
<li>With $T=1$ always, $Q$ toggles on every rising edge, so one full cycle of $Q$ takes two clock periods: $f_Q=8/2=4$ MHz with a 50% duty cycle.</li></ol>
<p class="ans">Answer: $Q=1,0,0,1,1,1,0,1$; with $T=1$ the flip-flop divides the clock by 2 (4 MHz).</p></div>

<div class="wex"><p class="lab">Worked example 7 · One output sequence, four flip-flops</p>
<p class="q">A flip-flop starts at $Q=0$ and must produce $Q=1,1,0,0,1$ after five edges. Give the inputs needed for an SR, a JK, a D and a T flip-flop.</p>
<p class="sol">Solution</p><ol>
<li>Transitions: $0\to1$, $1\to1$, $1\to0$, $0\to0$, $0\to1$.</li>
<li>SR (excitation $10$, X$0$, $01$, $0$X): $SR=10,\ \text{X}0,\ 01,\ 0\text{X},\ 10$.</li>
<li>JK: $1\text{X},\ \text{X}0,\ \text{X}1,\ 0\text{X},\ 1\text{X}$.</li>
<li>D: $D=Q^+$: $1,1,0,0,1$.</li>
<li>T: $T=Q\oplus Q^+$: $1,0,1,0,1$.</li></ol>
<p class="ans">Answer: SR $10,\text{X}0,01,0\text{X},10$; JK $1\text{X},\text{X}0,\text{X}1,0\text{X},1\text{X}$; D $1,1,0,0,1$; T $1,0,1,0,1$.</p></div>

<h2>The four flip-flops side by side</h2>
<div class="tw"><table><tr><th class="l">Type</th><th>Hold</th><th>Set</th><th>Reset</th><th>Toggle</th><th>Invalid input</th><th>X entries in excitation table</th><th class="l">Typical use</th></tr>
<tr><td class="l">SR</td><td class="g">$00$</td><td class="g">$10$</td><td class="g">$01$</td><td class="r">no</td><td class="r">$11$</td><td class="y">2 of 8</td><td class="l">simple set/reset control</td></tr>
<tr><td class="l">JK</td><td class="g">$00$</td><td class="g">$10$</td><td class="g">$01$</td><td class="g">$11$</td><td class="g">none</td><td class="g">4 of 8</td><td class="l">least logic in designs</td></tr>
<tr><td class="l">D</td><td class="r">needs $D=Q$</td><td class="g">$1$</td><td class="g">$0$</td><td class="r">no</td><td class="g">none</td><td class="r">0 of 4</td><td class="l">registers, shift registers</td></tr>
<tr><td class="l">T</td><td class="g">$0$</td><td class="r">no</td><td class="r">no</td><td class="g">$1$</td><td class="g">none</td><td class="r">0 of 4</td><td class="l">counters, divide-by-2</td></tr></table></div>

<div class="box exam"><p class="t">Asked in CAT-1 B1 2025-26 (Q4, 10 marks)</p>
<p>An "XY flip-flop" with four operations (for $XY=00,01,10,11$: toggle, 1, 0, no change) had to be described in four parts: characteristic table, characteristic equation, state diagram and excitation table. That is exactly the routine of worked example 5, applied to a made-up flip-flop. The full solution is in the next-but-one lesson (converting and designing flip-flops).</p></div>

<p><b>Try these first</b>, then reveal.</p>
<div class="reveal"><button type="button" class="btn">Show answer: JK with $J=K=1$ for five edges from $Q=0$</button><div hidden><p>It toggles every time: $Q=1,0,1,0,1$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: JK with $K=\overline{J}$. What flip-flop is it?</button><div hidden><p>$Q^+=J\overline{Q}+\overline{K}Q=J\overline{Q}+JQ=J$. It is a D flip-flop with $D=J$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: SR inputs to keep $Q=1$</button><div hidden><p>Hold ($00$) or set ($10$) both work, so $S=$ X, $R=0$.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Mixing up the characteristic table (inputs give next state) and the excitation table (change gives inputs). Design questions always need the <b>excitation</b> table.</li>
<li>Writing $K=0$ for the JK transition $0\to1$. Both $JK=10$ and $JK=11$ give $0\to1$, so $K$ = X.</li>
<li>Writing $T=Q(t+1)$. The T input is 1 when the bit <b>changes</b>: $T=Q(t)\oplus Q(t+1)$.</li>
<li>Saying the JK flip-flop has a forbidden input. $J=K=1$ is allowed and toggles.</li></ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">SR characteristic equation</div><div class="bk">$Q^+=S+\overline{R}Q$, with $SR=0$</div></div>
<div class="flip"><div class="fr">JK characteristic equation</div><div class="bk">$Q^+=J\overline{Q}+\overline{K}Q$</div></div>
<div class="flip"><div class="fr">T characteristic equation</div><div class="bk">$Q^+=T\oplus Q$</div></div>
<div class="flip"><div class="fr">D excitation</div><div class="bk">$D=Q^+$</div></div>
<div class="flip"><div class="fr">T excitation</div><div class="bk">$T=Q\oplus Q^+$ (1 when the bit changes)</div></div>
<div class="flip"><div class="fr">JK excitation ($00,01,10,11$)</div><div class="bk">$0\text{X},\ 1\text{X},\ \text{X}1,\ \text{X}0$</div></div>
<div class="flip"><div class="fr">SR excitation ($00,01,10,11$)</div><div class="bk">$0\text{X},\ 10,\ 01,\ \text{X}0$</div></div>
<div class="flip"><div class="fr">Characteristic vs excitation table</div><div class="bk">Characteristic: inputs give $Q^+$ (analysis). Excitation: wanted change gives inputs (design).</div></div>
</div>
`,
  quiz: [
    {q: String.raw`The characteristic equation of the JK flip-flop is`, o: [String.raw`$Q^+=J\overline{Q}+\overline{K}Q$`, String.raw`$Q^+=JQ+K\overline{Q}$`, String.raw`$Q^+=J+\overline{K}Q$`, String.raw`$Q^+=J\oplus K$`], a: 0, w: 'From the K-map of the table with Q as a variable: J Q-bar + K-bar Q.'},
    {q: 'For a JK flip-flop to go from Q = 0 to Q = 1, the inputs must be', o: ['J = 1, K = 0', 'J = 1, K = X', 'J = X, K = 0', 'J = 0, K = 1'], a: 1, w: 'Set (10) and toggle (11) both work, so K is a don\'t care.'},
    {q: 'For a T flip-flop the excitation is', o: [String.raw`$T=Q(t+1)$`, String.raw`$T=\overline{Q(t+1)}$`, String.raw`$T=Q(t)\oplus Q(t+1)$`, String.raw`$T=Q(t)\,Q(t+1)$`], a: 2, w: 'T must be 1 exactly when the output changes.'},
    {q: 'An SR flip-flop must go from 1 to 1. The required inputs are', o: ['S = 1, R = 0', 'S = X, R = 0', 'S = 0, R = X', 'S = 0, R = 0'], a: 1, w: 'No change (00) or set (10) keep the 1, so S is a don\'t care, R must be 0.'},
    {q: 'A T flip-flop starts at 1 and receives T = 1, 0, 1 at three edges. The outputs are', o: ['0, 0, 1', '0, 1, 0', '1, 1, 0', '0, 0, 0'], a: 0, w: 'Toggle to 0, hold 0, toggle to 1.'},
    {q: 'Which flip-flop is obtained by tying the J and K inputs of a JK flip-flop together?', o: ['D', 'T', 'SR', 'Master-slave D'], a: 1, w: 'J = K = T gives hold for T = 0 and toggle for T = 1.'},
    {q: 'Why do JK flip-flop designs usually need the least logic?', o: ['JK flip-flops are faster', 'The JK excitation table has the most don\'t-care entries', 'JK has fewer inputs', 'JK needs no clock'], a: 1, w: 'Half the JK excitation entries are X, giving bigger K-map groups.'},
    {q: 'In the excitation table of a D flip-flop, the transition 1 to 0 needs', o: ['D = 0', 'D = 1', 'D = X', 'D = Q'], a: 0, w: 'D = Q(t+1), and the next state is 0. D = 1 would keep it at 1; D is never a don\'t care because only one input value gives each next state.'},
    {q: 'A JK flip-flop is at Q = 1 and must stay at 1. The inputs are', o: ['J = X, K = 0', 'J = 1, K = X', 'J = 0, K = X', 'J = X, K = 1'], a: 0, w: 'Hold (00) and set (10) both keep a 1, so J is X and K must be 0. K = 1 would reset or toggle it to 0; the J-only answers belong to the Q = 0 rows.'},
    {q: 'How many X (don\'t care) entries are there in the full JK excitation table (4 rows, 2 inputs)?', o: ['4', '2', '0', '8'], a: 0, w: 'Every row has exactly one X: 0X, 1X, X1, X0, so 4 of the 8 entries. The SR table has 2; D and T have none; 8 would mean the inputs never matter.'},
    {q: 'In the state diagram of a T flip-flop, the self-loops on both states are labelled', o: ['T = 0', 'T = 1', 'T = 0 on state 0 and T = 1 on state 1', 'X'], a: 0, w: 'T = 0 means no change, so it keeps the flip-flop in the same state. T = 1 always moves to the other state; the third option describes a D flip-flop.'},
    {q: 'A D flip-flop has its D input connected to its own Q-bar output. On every active edge it', o: ['toggles, dividing the clock frequency by 2', 'holds its state', 'sets to 1', 'becomes unstable'], a: 0, w: 'Q(t+1) = D = Q-bar, so it complements every edge, like a T flip-flop with T = 1. It cannot hold or stay at 1; it is not unstable because the change happens only at the edge.'},
    {q: 'Spot the error: a student writes the T excitation table as 0 to 0: 0, 0 to 1: 1, 1 to 0: 0, 1 to 1: 1. What is wrong?', o: ['The last two rows: they copied Q(t+1) instead of Q(t) XOR Q(t+1)', 'The first two rows', 'Nothing, it is correct', 'T should be X in every row'], a: 0, w: 'For T, 1 to 0 needs T = 1 (a change) and 1 to 1 needs T = 0. The first two rows happen to be right because Q(t) = 0 there; T is never X.'},
    {q: String.raw`Using $Q^+=J\overline{Q}+\overline{K}Q$ with $J=1$, $K=1$, $Q=1$, the next state is`, o: ['0', '1', 'Q', 'undefined'], a: 0, w: 'J Q-bar = 1·0 = 0 and K-bar Q = 0·1 = 0, so Q+ = 0: the toggle case. 1 would be a hold or set; JK has no undefined input.'},
    {q: 'A flip-flop must produce Q = 0, 1, 1 from Q = 1 at three edges. The T inputs are', o: ['1, 1, 0', '0, 1, 1', '1, 0, 1', '0, 1, 0'], a: 0, w: 'T = Q XOR Q+: 1 to 0 gives 1, 0 to 1 gives 1, 1 to 1 gives 0. The option 0, 1, 1 copies the outputs (that would be the D inputs).'}
  ],
  exam: [
    {q: 'For the SR, JK, D and T flip-flops, give the graphic symbol, characteristic table, characteristic equation and excitation table.', m: 10, ans: String.raw`<ol>
<li>Symbols: rectangle with the data inputs ($S,R$ / $J,K$ / $D$ / $T$), a clock input with the dynamic triangle, outputs $Q$ and $\overline{Q}$. (2 marks)</li>
<li>Characteristic tables: SR: $00$ hold, $01$ reset, $10$ set, $11$ not allowed. JK: $00$ hold, $01$ reset, $10$ set, $11$ toggle. D: $Q^+=D$. T: $0$ hold, $1$ toggle. (3 marks)</li>
<li>Equations: $Q^+=S+\overline{R}Q$ ($SR=0$); $Q^+=J\overline{Q}+\overline{K}Q$; $Q^+=D$; $Q^+=T\oplus Q$. (2 marks)</li>
<li>Excitation table, rows $Q\to Q^+$ = $00,01,10,11$: $SR$: $0X,10,01,X0$. $JK$: $0X,1X,X1,X0$. $D$: $0,1,0,1$. $T$: $0,1,1,0$. (3 marks)</li></ol>`},
    {q: 'Derive the characteristic equation of the SR flip-flop using a K-map, treating S = R = 1 as a don\'t care. Hence explain the condition SR = 0.', m: 5, ans: String.raw`<ol>
<li>Variables $S,R,Q$. $Q^+=1$ for $SRQ=001$ (hold 1), $100$, $101$ (set). Don't cares at $110,111$.</li>
<li>So $Q^+=\sum m(1,4,5)+d(6,7)$.</li>
<li>K-map: the row $S=1$ ($m_4,m_5,m_6,m_7$ using the don't cares) gives $S$. The pair $m_1,m_5$ ($R=0,Q=1$) gives $\overline{R}Q$.</li>
<li>$Q^+=S+\overline{R}Q$.</li>
<li>The equation used the don't cares as 1s. It is only valid if $S=R=1$ never occurs, which is written $SR=0$.</li></ol>`},
    {q: 'A negative-edge-triggered JK flip-flop has Q = 1 initially. The inputs before successive falling edges are JK = 00, 01, 10, 11, 11, 00, 10. Tabulate Q after each edge and sketch the timing diagram.', m: 5, ans: String.raw`<ol>
<li>$00$: hold, $Q=1$.</li>
<li>$01$: reset, $Q=0$.</li>
<li>$10$: set, $Q=1$.</li>
<li>$11$: toggle, $Q=0$.</li>
<li>$11$: toggle, $Q=1$.</li>
<li>$00$: hold, $Q=1$.</li>
<li>$10$: set, $Q=1$.</li>
<li>Timing diagram: clock with seven falling edges; $J,K$ drawn as given, changing between edges; $Q$ changes only at falling edges: $1\to1\to0\to1\to0\to1\to1\to1$.</li></ol>`},
    {q: 'A PN flip-flop (exercise from your class slides) has four operations: clear to 0, no change, complement and set to 1 when PN = 00, 01, 10 and 11 respectively. (a) Tabulate the characteristic table. (b) Derive the characteristic equation. (c) Tabulate the excitation table. (d) Draw the state diagram.', m: 10, ans: String.raw`<ol>
<li>(a) Characteristic table (3 marks):</li></ol>
<div class="tw"><table><tr><th>$P$</th><th>$N$</th><th>$Q$</th><th>$Q^+$</th><th class="l">operation</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="l">clear</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td class="l">clear</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>0</td><td class="l">no change</td></tr><tr><td>0</td><td>1</td><td>1</td><td class="g">1</td><td class="l">no change</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td class="g">1</td><td class="l">complement</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td class="l">complement</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td class="g">1</td><td class="l">set</td></tr><tr><td>1</td><td>1</td><td>1</td><td class="g">1</td><td class="l">set</td></tr></table></div>
<ol start="2"><li>(b) $Q^+=\sum m(3,4,6,7)$ over $PNQ$. K-map groups: $m_4,m_6$ give $P\overline{Q}$; $m_3,m_7$ give $NQ$. $Q^+=P\overline{Q}+NQ$. (3 marks)</li>
<li>(c) Excitation table (2 marks): $0\to0$: $P=0,N=$ X; $0\to1$: $P=1,N=$ X; $1\to0$: $P=$ X$,N=0$; $1\to1$: $P=$ X$,N=1$.</li>
<li>(d) State diagram (2 marks): two states 0 and 1. Self-loop on 0 labelled $00,01$; arrow $0\to1$ labelled $10,11$; arrow $1\to0$ labelled $00,10$; self-loop on 1 labelled $01,11$.</li>
<li>Note: $Q^+=P\overline{Q}+NQ$ is a JK flip-flop with $J=P$ and $K=\overline{N}$.</li></ol>`},
    {q: 'A flip-flop starts at Q = 1 and must give Q = 0, 0, 1, 1, 0 after five clock edges. Tabulate the inputs required if it is (a) an SR, (b) a JK, (c) a D and (d) a T flip-flop.', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Edge</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>Transition</td><td>$1\to0$</td><td>$0\to0$</td><td>$0\to1$</td><td>$1\to1$</td><td>$1\to0$</td></tr>
<tr><td>$SR$</td><td>01</td><td>0X</td><td>10</td><td>X0</td><td>01</td></tr>
<tr><td>$JK$</td><td>X1</td><td>0X</td><td>1X</td><td>X0</td><td>X1</td></tr>
<tr><td>$D$</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>$T$</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr></table></div>
<p>Each row comes from that flip-flop's excitation table. 1 mark for the transitions, 1 mark for each flip-flop row.</p>`},
    {q: 'Derive the characteristic equation of the T flip-flop from its characteristic table, and show how a D flip-flop with one extra gate behaves as a T flip-flop.', m: 5, ans: String.raw`<ol>
<li>Table with $Q$ as input: $TQ=00\to0$, $01\to1$, $10\to1$, $11\to0$. (1 mark)</li>
<li>$Q^+=\overline{T}Q+T\overline{Q}=T\oplus Q$. The two 1s are diagonal, so no grouping is possible. (2 marks)</li>
<li>A D flip-flop gives $Q^+=D$. Put an XOR gate in front: $D=T\oplus Q$. Then $Q^+=T\oplus Q$, the T flip-flop equation. (2 marks)</li></ol>`},
    {q: 'Distinguish between the characteristic table and the excitation table of a flip-flop. Which one is used in analysis and which in design?', m: 2, ans: String.raw`<p>Characteristic table: given the inputs and $Q(t)$, it gives $Q(t+1)$; used in <b>analysis</b>. Excitation table: given the required change $Q(t)\to Q(t+1)$, it gives the inputs (with X where either value works); used in <b>design</b>. (1 mark each)</p>`}
  ],
  init: function (root) {
    var g = function (s) { return root.querySelector('[data-x="' + s + '"]'); };
    var sel = g('ff'), b0 = g('i0'), b1 = g('i1'), wave = g('wave'), log = g('log');
    var NAMES = {JK: ['J', 'K'], SR: ['S', 'R'], D: ['D'], T: ['T']};
    var st = {ff: 'JK', inp: [0, 0], q: 0, hist: []};
    function comp(v) { return v === 'X' ? 'X' : 1 - v; }
    function next(ff, a, b, q) {
      if (ff === 'D') return [a, a ? 'set' : 'reset'];
      if (ff === 'T') return a ? [comp(q), 'toggle'] : [q, 'no change'];
      if (a && b) return ff === 'JK' ? [comp(q), 'toggle'] : ['X', 'not allowed (S = R = 1)'];
      if (a) return [1, 'set'];
      if (b) return [0, 'reset'];
      return [q, 'no change'];
    }
    function label() {
      var n = NAMES[st.ff];
      b0.textContent = n[0] + ' = ' + st.inp[0];
      if (n.length > 1) { b1.style.display = ''; b1.textContent = n[1] + ' = ' + st.inp[1]; }
      else b1.style.display = 'none';
    }
    function row(segs, y) {
      var hi = y + 4, lo = y + 22, d = '', prev = null, out = '';
      segs.forEach(function (s) {
        if (s[2] === 'X') {
          out += '<rect x="' + s[0] + '" y="' + hi + '" width="' + (s[1] - s[0]) + '" height="18" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>';
          prev = null; return;
        }
        var yy = s[2] ? hi : lo;
        if (prev === null) d += ' M' + s[0] + ',' + yy;
        else if (prev !== s[2]) d += ' L' + s[0] + ',' + yy;
        d += ' L' + s[1] + ',' + yy; prev = s[2];
      });
      if (d) out += '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.5"/>';
      return out;
    }
    function draw() {
      var n = NAMES[st.ff], H = st.hist, cw = 40, lw = 46;
      if (!H.length) {
        wave.innerHTML = 'Q = ' + st.q + '. Set the inputs and press Clock edge.';
        log.innerHTML = ''; return;
      }
      var names = ['Clk'].concat(n).concat(['Q', 'Q̅']);
      var W = lw + H.length * cw + 6, Ht = names.length * 30 + 6;
      var s = '<svg viewBox="0 0 ' + W + ' ' + Ht + '" class="fig" role="img" aria-label="Timing diagram">';
      names.forEach(function (nm, r) {
        var y = r * 30 + 2, segs = [];
        s += '<text x="' + (lw - 6) + '" y="' + (y + 18) + '" fill="currentColor" font-size="12" text-anchor="end">' + nm + '</text>';
        H.forEach(function (h, i) {
          var x0 = lw + i * cw, xm = x0 + cw / 2, x1 = x0 + cw;
          if (r === 0) { segs.push([x0, xm, 0]); segs.push([xm, x1, 1]); }
          else if (r <= n.length) segs.push([x0, x1, h.inp[r - 1]]);
          else if (nm === 'Q') { segs.push([x0, xm, h.q0]); segs.push([xm, x1, h.q1]); }
          else { segs.push([x0, xm, comp(h.q0)]); segs.push([xm, x1, comp(h.q1)]); }
        });
        s += row(segs, y);
      });
      H.forEach(function (h, i) {
        var x = lw + i * cw + cw / 2;
        s += '<line x1="' + x + '" y1="2" x2="' + x + '" y2="' + (Ht - 2) + '" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2,3"/>';
      });
      wave.innerHTML = s + '</svg>';
      var t = '<div class="tw"><table><tr><th>Edge</th><th>' + n.join('') + '</th><th>Q(t)</th><th>Q(t+1)</th><th class="l">Action</th></tr>';
      H.forEach(function (h, i) {
        t += '<tr><td>' + (i + 1) + '</td><td>' + h.inp.slice(0, n.length).join('') + '</td><td>' + h.q0 + '</td><td>' + h.q1 + '</td><td class="l">' + h.act + '</td></tr>';
      });
      log.innerHTML = t + '</table></div>';
    }
    function reset() { st.q = 0; st.hist = []; draw(); }
    sel.addEventListener('change', function () { st.ff = sel.value; st.inp = [0, 0]; label(); reset(); });
    b0.addEventListener('click', function () { st.inp[0] = 1 - st.inp[0]; label(); });
    b1.addEventListener('click', function () { st.inp[1] = 1 - st.inp[1]; label(); });
    g('clk').addEventListener('click', function () {
      var r = next(st.ff, st.inp[0], st.inp[1], st.q);
      st.hist.push({inp: st.inp.slice(), q0: st.q, q1: r[0], act: r[1]});
      if (st.hist.length > 12) st.hist.shift();
      st.q = r[0]; draw();
    });
    g('rst').addEventListener('click', reset);
    label(); draw();

    var exsel = g('exff'), exout = g('exout');
    var EXT = {
      JK: [['0', 'X', 'J K = 00 (no change) and 01 (reset) both leave Q at 0, so K does not matter.'],
           ['1', 'X', 'J K = 10 (set) and 11 (toggle) both take Q from 0 to 1, so K does not matter.'],
           ['X', '1', 'J K = 01 (reset) and 11 (toggle) both take Q from 1 to 0, so J does not matter.'],
           ['X', '0', 'J K = 00 (no change) and 10 (set) both keep Q at 1, so J does not matter.']],
      SR: [['0', 'X', 'S R = 00 (no change) and 01 (reset) both leave Q at 0.'],
           ['1', '0', 'Only S R = 10 (set) takes Q from 0 to 1.'],
           ['0', '1', 'Only S R = 01 (reset) takes Q from 1 to 0.'],
           ['X', '0', 'S R = 00 (no change) and 10 (set) both keep Q at 1.']],
      D: [['0'], ['1'], ['0'], ['1']],
      T: [['0'], ['1'], ['1'], ['0']]
    };
    var TR = ['0 to 0', '0 to 1', '1 to 0', '1 to 1'];
    function show(k) {
      var ff = exsel.value, n = NAMES[ff], e = EXT[ff][k], h;
      if (ff === 'D') h = 'D = ' + e[0] + ', because the next state of a D flip-flop is simply D.';
      else if (ff === 'T') h = 'T = ' + e[0] + (e[0] === '1' ? ', because the output must change.' : ', because the output must stay the same.');
      else h = n[0] + ' = ' + e[0] + ', ' + n[1] + ' = ' + e[1] + ' (X = don\'t care). ' + e[2];
      var t = '<p><b>Q: ' + TR[k] + '.</b> ' + h + '</p><div class="tw"><table><tr><th>Q(t)</th><th>Q(t+1)</th>' + n.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>';
      EXT[ff].forEach(function (r, i) {
        var c = TR[i].split(' to ');
        var cells = '<td>' + c[0] + '</td><td>' + c[1] + '</td>' + r.slice(0, n.length).map(function (v) { return '<td>' + v + '</td>'; }).join('');
        if (i === k) cells = cells.replace(/<td>/g, '<td><b>').replace(/<\/td>/g, '</b></td>');
        t += '<tr>' + cells + '</tr>';
      });
      exout.innerHTML = t + '</table></div>';
    }
    var cur = -1;
    [0, 1, 2, 3].forEach(function (k) { g('t' + k).addEventListener('click', function () { cur = k; show(k); }); });
    exsel.addEventListener('change', function () { if (cur >= 0) show(cur); });
  }
});

COURSE.lessons.push({
  id: 'm2-4',
  mod: 2,
  title: 'Race-around condition and the master-slave JK flip-flop',
  min: 25,
  hy: true,
  html: String.raw`
<p class="lead">A JK flip-flop built from a <b>level-triggered</b> latch misbehaves when $J=K=1$: it keeps toggling for as long as the clock is high. This is the race-around condition, a favourite short-answer and 10-mark question. The master-slave JK flip-flop is the classic cure.</p>

<h2>A level-triggered JK flip-flop</h2>
<p>Take a gated SR latch and feed the outputs back to the input gates:</p>
<p>$$S=J\,\overline{Q}\cdot Clk,\qquad R=K\,Q\cdot Clk$$</p>
<p>The feedback makes sure only one of $S,R$ can be active: $S$ needs $Q=0$ and $R$ needs $Q=1$. So the forbidden $S=R=1$ never reaches the latch, and $J=K=1$ means "complement".</p>

<h2>The race-around condition</h2>
<p>Let $J=K=1$ and $Q=0$. When the clock goes high, $S=1$ and the latch sets: after one propagation delay $t_{pd}$, $Q=1$. But the clock is still high, and now $R=KQ=1$, so after another $t_{pd}$ the latch resets, then sets again, and so on. The output oscillates between 0 and 1 for the whole pulse.</p>
<svg viewBox="0 0 488 110" class="fig" role="img" aria-label="Race-around: with J=K=1 a level-triggered JK flip-flop toggles again and again while the clock is high"><text x="52" y="25" fill="currentColor" font-size="12" text-anchor="end">Clk</text><path d="M58,31 L72,31 L86,31 L100,31 L114,31 L114,11 L128,11 L142,11 L156,11 L170,11 L184,11 L198,11 L212,11 L226,11 L240,11 L254,11 L268,11 L282,11 L296,11 L310,11 L324,11 L338,11 L352,11 L366,11 L380,11 L394,11 L408,11 L422,11 L422,31 L436,31 L450,31 L464,31 L478,31" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="52" y="59" fill="currentColor" font-size="12" text-anchor="end">J=K=1</text><path d="M58,45 L72,45 L86,45 L100,45 L114,45 L128,45 L142,45 L156,45 L170,45 L184,45 L198,45 L212,45 L226,45 L240,45 L254,45 L268,45 L282,45 L296,45 L310,45 L324,45 L338,45 L352,45 L366,45 L380,45 L394,45 L408,45 L422,45 L436,45 L450,45 L464,45 L478,45" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="52" y="93" fill="currentColor" font-size="12" text-anchor="end">Q</text><path d="M58,99 L72,99 L86,99 L100,99 L114,99 L128,99 L142,99 L156,99 L170,99 L170,79 L184,79 L198,79 L212,79 L226,79 L240,79 L240,99 L254,99 L268,99 L282,99 L296,99 L310,99 L310,79 L324,79 L338,79 L352,79 L366,79 L380,79 L380,99 L394,99 L408,99 L422,99 L436,99 L450,99 L464,99 L478,99" stroke="currentColor" fill="none" stroke-width="1.4"/></svg>
<div class="box def"><p class="t">Race-around condition</p>
<p>In a level-triggered JK flip-flop with $J=K=1$, the output toggles repeatedly while the clock is high, because the new output is fed back while the latch is still enabled. It happens when the clock pulse width is greater than the propagation delay: $t_{pw}>t_{pd}$. The state at the end of the pulse is unpredictable.</p></div>
<p>Ways to avoid it:</p>
<ol><li>Make $t_{pw}<t_{pd}<T$ (very short clock pulses). Hard to guarantee in practice.</li>
<li>Use an <b>edge-triggered</b> JK flip-flop, which samples $J,K$ only at the edge.</li>
<li>Use a <b>master-slave</b> JK flip-flop.</li></ol>

<h2>Master-slave JK flip-flop</h2>
<p>Two gated SR latches in series. The <b>master</b> is enabled when $Clk=1$; the <b>slave</b> is enabled when $Clk=0$ through an inverter. The feedback to the master's input gates comes from the <b>slave</b> outputs $Q,\overline{Q}$.</p>
<svg viewBox="0 0 470 190" class="fig" role="img" aria-label="Master-slave JK flip-flop: master enabled when the clock is 1, slave when it is 0"><rect x="130" y="30" width="90" height="100" class="s-blue f-blue" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="175" y="24" fill="currentColor" font-size="11" text-anchor="middle">Master</text><text x="175" y="84" fill="currentColor" font-size="9" text-anchor="middle">gated SR</text><rect x="300" y="30" width="90" height="100" class="s-blue f-blue" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="345" y="24" fill="currentColor" font-size="11" text-anchor="middle">Slave</text><text x="345" y="84" fill="currentColor" font-size="9" text-anchor="middle">gated SR</text><text x="135" y="59" fill="currentColor" font-size="11" text-anchor="start">S</text><text x="135" y="109" fill="currentColor" font-size="11" text-anchor="start">R</text><text x="135" y="84" fill="currentColor" font-size="9" text-anchor="start">En</text><text x="305" y="59" fill="currentColor" font-size="11" text-anchor="start">S</text><text x="305" y="109" fill="currentColor" font-size="11" text-anchor="start">R</text><text x="305" y="84" fill="currentColor" font-size="9" text-anchor="start">En</text><text x="215" y="59" fill="currentColor" font-size="11" text-anchor="end">Y</text><text x="215" y="109" fill="currentColor" font-size="11" text-anchor="end">Y&#773;</text><text x="385" y="59" fill="currentColor" font-size="11" text-anchor="end">Q</text><text x="385" y="109" fill="currentColor" font-size="11" text-anchor="end">Q&#773;</text><line x1="220" y1="55" x2="300" y2="55" stroke="currentColor" stroke-width="1.4"/><line x1="220" y1="105" x2="300" y2="105" stroke="currentColor" stroke-width="1.4"/><path d="M70,42 L85.6,42 A13,13 0 0 1 85.6,68 L70,68 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M70,92 L85.6,92 A13,13 0 0 1 85.6,118 L70,118 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M98.6,55 L130,55" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M98.6,105 L130,105" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="30" y1="49" x2="70" y2="49" stroke="currentColor" stroke-width="1.4"/><text x="26" y="53" fill="currentColor" font-size="12" text-anchor="end">J</text><line x1="30" y1="111" x2="70" y2="111" stroke="currentColor" stroke-width="1.4"/><text x="26" y="115" fill="currentColor" font-size="12" text-anchor="end">K</text><line x1="390" y1="55" x2="440" y2="55" stroke="currentColor" stroke-width="1.4"/><text x="446" y="59" fill="currentColor" font-size="12" text-anchor="start">Q</text><line x1="390" y1="105" x2="440" y2="105" stroke="currentColor" stroke-width="1.4"/><text x="446" y="109" fill="currentColor" font-size="12" text-anchor="start">Q&#773;</text><circle cx="420" cy="105" r="2.6" fill="currentColor"/><path d="M420,105 L420,150 L55,150 L55,61 L70,61" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="410" cy="55" r="2.6" fill="currentColor"/><path d="M410,55 L410,12 L45,12 L45,99 L70,99" stroke="currentColor" fill="none" stroke-width="1.4"/><line x1="30" y1="175" x2="110" y2="175" stroke="currentColor" stroke-width="1.4"/><text x="26" y="179" fill="currentColor" font-size="12" text-anchor="end">Clk</text><circle cx="110" cy="175" r="2.6" fill="currentColor"/><path d="M110,175 L110,80 L130,80" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M110,175 L240,175" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M240,167 L240,183 L258,175 Z" class="s-purple f-purple" stroke="currentColor" fill="none" stroke-width="1.4"/><circle cx="262" cy="175" r="4" class="s-purple f-bg" stroke="currentColor" fill="none" stroke-width="1.4"/><path d="M266,175 L280,175 L280,80 L300,80" stroke="currentColor" fill="none" stroke-width="1.4"/></svg>
<div class="tw"><table><tr><th class="l">Clock</th><th class="l">Master</th><th class="l">Slave</th></tr>
<tr><td class="l">$Clk=1$</td><td class="l">enabled: $Y$ responds to $J,K$ (with $S_m=J\overline{Q}$, $R_m=KQ$)</td><td class="l">disabled: $Q$ unchanged</td></tr>
<tr><td class="l">$1\to0$ edge</td><td class="l">disabled: $Y$ frozen</td><td class="l">enabled: $Q$ copies $Y$</td></tr>
<tr><td class="l">$Clk=0$</td><td class="l">disabled</td><td class="l">enabled, but its input $Y$ is not changing</td></tr></table></div>
<p><b>Why there is no race-around:</b> while the master is enabled, $Q$ and $\overline{Q}$ cannot change (the slave is locked). So the master's inputs $J\overline{Q}$ and $KQ$ are constant during the pulse, and the master changes at most once. The slave then changes once, at the falling edge. With $J=K=1$ the output toggles exactly once per clock pulse.</p>
<div class="box"><p class="t">Master-slave JK summary</p>
<p>Inputs are read while $Clk=1$; the output changes at the falling edge ($1\to0$). It obeys the JK characteristic equation $Q(t+1)=J\overline{Q}+\overline{K}Q$, applied once per pulse.</p></div>

<h2>1s catching</h2>
<p>A master-slave JK has one weakness. Suppose $Q=0$ and $K=0$. If $J$ goes to 1 even briefly (a glitch) while $Clk=1$, the master sets. It cannot be reset during the same pulse, because $R_m=KQ=0$ while $Q=0$. At the falling edge the slave copies the 1, even though $J$ was 0 at the edge. This is called <b>1s catching</b>. The cure is to keep $J,K$ stable while the clock is high, or use an edge-triggered JK.</p>
<svg viewBox="0 0 594 192" class="fig" role="img" aria-label="Master-slave JK timing: the output changes at the falling edge; the last pulse shows 1s catching"><line x1="150" y1="4" x2="150" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="234" y1="4" x2="234" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="318" y1="4" x2="318" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="402" y1="4" x2="402" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="486" y1="4" x2="486" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><line x1="570" y1="4" x2="570" y2="172" stroke="currentColor" stroke-dasharray="2,3" stroke-width="0.8"/><text x="60" y="25" fill="currentColor" font-size="12" text-anchor="end">Clk</text><path d="M66,31 L80,31 L94,31 L108,31 L108,11 L122,11 L136,11 L150,11 L150,31 L164,31 L178,31 L192,31 L192,11 L206,11 L220,11 L234,11 L234,31 L248,31 L262,31 L276,31 L276,11 L290,11 L304,11 L318,11 L318,31 L332,31 L346,31 L360,31 L360,11 L374,11 L388,11 L402,11 L402,31 L416,31 L430,31 L444,31 L444,11 L458,11 L472,11 L486,11 L486,31 L500,31 L514,31 L528,31 L528,11 L542,11 L556,11 L570,11 L570,31 L584,31" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="60" y="59" fill="currentColor" font-size="12" text-anchor="end">J</text><path d="M66,65 L80,65 L80,45 L94,45 L108,45 L122,45 L136,45 L150,45 L164,45 L178,45 L192,45 L206,45 L220,45 L234,45 L248,45 L262,45 L276,45 L290,45 L304,45 L318,45 L332,45 L332,65 L346,65 L360,65 L374,65 L388,65 L402,65 L416,65 L430,65 L444,65 L458,65 L458,45 L472,45 L472,65 L486,65 L500,65 L514,65 L528,65 L542,65 L556,65 L570,65 L584,65" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="60" y="93" fill="currentColor" font-size="12" text-anchor="end">K</text><path d="M66,99 L80,99 L94,99 L108,99 L122,99 L136,99 L150,99 L164,99 L164,79 L178,79 L192,79 L206,79 L220,79 L234,79 L248,79 L262,79 L276,79 L290,79 L304,79 L318,79 L332,79 L346,79 L360,79 L374,79 L388,79 L402,79 L416,79 L416,99 L430,99 L444,99 L458,99 L472,99 L486,99 L500,99 L514,99 L528,99 L542,99 L556,99 L570,99 L584,99" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="60" y="127" fill="currentColor" font-size="12" text-anchor="end">Q master</text><path d="M66,133 L80,133 L94,133 L108,133 L108,113 L122,113 L136,113 L150,113 L164,113 L178,113 L192,113 L192,133 L206,133 L220,133 L234,133 L248,133 L262,133 L276,133 L276,113 L290,113 L304,113 L318,113 L332,113 L346,113 L360,113 L360,133 L374,133 L388,133 L402,133 L416,133 L430,133 L444,133 L458,133 L458,113 L472,113 L486,113 L500,113 L514,113 L528,113 L542,113 L556,113 L570,113 L584,113" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="60" y="161" fill="currentColor" font-size="12" text-anchor="end">Q</text><path d="M66,167 L80,167 L94,167 L108,167 L122,167 L136,167 L150,167 L150,147 L164,147 L178,147 L192,147 L206,147 L220,147 L234,147 L234,167 L248,167 L262,167 L276,167 L290,167 L304,167 L318,167 L318,147 L332,147 L346,147 L360,147 L374,147 L388,147 L402,147 L402,167 L416,167 L430,167 L444,167 L458,167 L472,167 L486,167 L486,147 L500,147 L514,147 L528,147 L542,147 L556,147 L570,147 L584,147" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="129" y="189" fill="currentColor" font-size="10" text-anchor="middle">set</text><text x="213" y="189" fill="currentColor" font-size="10" text-anchor="middle">toggle</text><text x="297" y="189" fill="currentColor" font-size="10" text-anchor="middle">toggle</text><text x="381" y="189" fill="currentColor" font-size="10" text-anchor="middle">reset</text><text x="465" y="189" fill="currentColor" font-size="10" text-anchor="middle">1s catch</text><text x="549" y="189" fill="currentColor" font-size="10" text-anchor="middle">hold</text></svg>

<div class="wex"><p class="lab">Worked example 1 · How unpredictable is race-around?</p>
<p class="q">In an idealised level-triggered JK flip-flop the feedback loop delay is $15$ ns and $J=K=1$, $Q=0$. How many times does $Q$ toggle, and what is the final $Q$, for a clock pulse width of (a) $50$ ns, (b) $40$ ns?</p>
<p class="sol">Solution</p><ol>
<li>The output toggles every $15$ ns while the clock is high: at $15,30,45,\dots$ ns.</li>
<li>(a) $50$ ns: toggles at $15,30,45$ ns, so 3 times. An odd number of toggles from $0$ gives $Q=1$.</li>
<li>(b) $40$ ns: toggles at $15,30$ ns, so 2 times, ending at $Q=0$.</li>
<li>A small change in pulse width (or in gate delay, which varies with temperature) changes the result.</li></ol>
<p class="ans">Answer: (a) 3 toggles, $Q=1$; (b) 2 toggles, $Q=0$. The final state is unpredictable in practice.</p></div>

<div class="wex"><p class="lab">Worked example 2 · Tracing a master-slave JK flip-flop</p>
<p class="q">A master-slave JK flip-flop starts with $Q=0$. During six clock pulses the inputs are: $JK=10$, $11$, $11$, $01$, then $J$ pulses to 1 briefly during the 5th high level with $K=0$, then $JK=00$. Find the master output $Y$ and $Q$ after each falling edge (see the waveform above).</p>
<p class="sol">Solution</p><ol>
<li>Pulse 1, $JK=10$, $Q=0$: $S_m=J\overline{Q}=1$, master sets, $Y=1$. Falling edge: $Q=1$.</li>
<li>Pulse 2, $JK=11$, $Q=1$: $S_m=0$, $R_m=KQ=1$, master resets, $Y=0$. Falling edge: $Q=0$ (one toggle only).</li>
<li>Pulse 3, $JK=11$, $Q=0$: $S_m=1$, $Y=1$. Falling edge: $Q=1$.</li>
<li>Pulse 4, $JK=01$, $Q=1$: $R_m=1$, $Y=0$. Falling edge: $Q=0$.</li>
<li>Pulse 5: the short $J$ pulse makes $S_m=1$, so $Y=1$. $R_m=KQ=0$ cannot undo it. Falling edge: $Q=1$, although $J=0$ at the edge (1s catching).</li>
<li>Pulse 6, $JK=00$: no change, $Q=1$.</li></ol>
<p class="ans">Answer: $Q=1,0,1,0,1,1$. The toggles happen once per pulse, so there is no race-around; pulse 5 shows 1s catching.</p></div>

<div class="wex"><p class="lab">Worked example 3 · Edge-triggered vs master-slave output timing</p>
<p class="q">A clock has rising edges at $t=0,10,20$ ns and falling edges at $5,15,25$ ns. $J=K=1$ throughout and $Q=0$ at the start. When does $Q$ change for (a) a positive-edge-triggered JK, (b) a master-slave JK?</p>
<p class="sol">Solution</p><ol>
<li>(a) Positive edge: $Q$ toggles at $0,10,20$ ns (plus $t_{pd}$): $Q=1$ from $0$, $0$ from $10$, $1$ from $20$.</li>
<li>(b) Master-slave: the master toggles while the clock is high; the slave copies at the falling edges, so $Q$ toggles at $5,15,25$ ns.</li>
<li>Both toggle once per period; only the instant differs.</li></ol>
<p class="ans">Answer: (a) at $0,10,20$ ns; (b) at $5,15,25$ ns.</p></div>

<h2>Seeing race-around next to the cures</h2>
<svg viewBox="0 0 567 164" class="fig" role="img" aria-label="Race-around in a level-triggered JK compared with master-slave and edge-triggered JK flip-flops"><text x="283.5" y="14" font-size="12" text-anchor="middle" class="t-acc">J = K = 1 on three JK flip-flops (loop delay 6 ns, pulse 20 ns)</text><text x="92" y="41" font-size="12" text-anchor="end" class="t-purple">Clk</text><path d="M100,46 L107,46 L107,46 L114,46 L114,46 L121,46 L121,46 L128,46 L128,46 L135,46 L135,28 L142,28 L142,28 L149,28 L149,28 L156,28 L156,28 L163,28 L163,28 L170,28 L170,28 L177,28 L177,28 L184,28 L184,28 L191,28 L191,28 L198,28 L198,28 L205,28 L205,46 L212,46 L212,46 L219,46 L219,46 L226,46 L226,46 L233,46 L233,46 L240,46 L240,46 L247,46 L247,46 L254,46 L254,46 L261,46 L261,46 L268,46 L268,46 L275,46 L275,28 L282,28 L282,28 L289,28 L289,28 L296,28 L296,28 L303,28 L303,28 L310,28 L310,28 L317,28 L317,28 L324,28 L324,28 L331,28 L331,28 L338,28 L338,28 L345,28 L345,46 L352,46 L352,46 L359,46 L359,46 L366,46 L366,46 L373,46 L373,46 L380,46 L380,46 L387,46 L387,46 L394,46 L394,46 L401,46 L401,46 L408,46 L408,46 L415,46 L415,28 L422,28 L422,28 L429,28 L429,28 L436,28 L436,28 L443,28 L443,28 L450,28 L450,28 L457,28 L457,28 L464,28 L464,28 L471,28 L471,28 L478,28 L478,28 L485,28 L485,46 L492,46 L492,46 L499,46 L499,46 L506,46 L506,46 L513,46 L513,46 L520,46 L520,46 L527,46 L527,46 L534,46 L534,46 L541,46 L541,46 L548,46 L548,46 L555,46" fill="none" class="s-purple" stroke-width="2"/><text x="92" y="75" font-size="12" text-anchor="end" class="t-red">level JK</text><path d="M100,80 L107,80 L107,80 L114,80 L114,80 L121,80 L121,80 L128,80 L128,80 L135,80 L135,80 L142,80 L142,80 L149,80 L149,80 L156,80 L156,62 L163,62 L163,62 L170,62 L170,62 L177,62 L177,80 L184,80 L184,80 L191,80 L191,80 L198,80 L198,62 L205,62 L205,62 L212,62 L212,62 L219,62 L219,62 L226,62 L226,62 L233,62 L233,62 L240,62 L240,62 L247,62 L247,62 L254,62 L254,62 L261,62 L261,62 L268,62 L268,62 L275,62 L275,62 L282,62 L282,62 L289,62 L289,62 L296,62 L296,80 L303,80 L303,80 L310,80 L310,80 L317,80 L317,62 L324,62 L324,62 L331,62 L331,62 L338,62 L338,80 L345,80 L345,80 L352,80 L352,80 L359,80 L359,80 L366,80 L366,80 L373,80 L373,80 L380,80 L380,80 L387,80 L387,80 L394,80 L394,80 L401,80 L401,80 L408,80 L408,80 L415,80 L415,80 L422,80 L422,80 L429,80 L429,80 L436,80 L436,62 L443,62 L443,62 L450,62 L450,62 L457,62 L457,80 L464,80 L464,80 L471,80 L471,80 L478,80 L478,62 L485,62 L485,62 L492,62 L492,62 L499,62 L499,62 L506,62 L506,62 L513,62 L513,62 L520,62 L520,62 L527,62 L527,62 L534,62 L534,62 L541,62 L541,62 L548,62 L548,62 L555,62" fill="none" class="s-red" stroke-width="2"/><text x="92" y="109" font-size="12" text-anchor="end" class="t-green">master-slave</text><path d="M100,114 L107,114 L107,114 L114,114 L114,114 L121,114 L121,114 L128,114 L128,114 L135,114 L135,114 L142,114 L142,114 L149,114 L149,114 L156,114 L156,114 L163,114 L163,114 L170,114 L170,114 L177,114 L177,114 L184,114 L184,114 L191,114 L191,114 L198,114 L198,114 L205,114 L205,96 L212,96 L212,96 L219,96 L219,96 L226,96 L226,96 L233,96 L233,96 L240,96 L240,96 L247,96 L247,96 L254,96 L254,96 L261,96 L261,96 L268,96 L268,96 L275,96 L275,96 L282,96 L282,96 L289,96 L289,96 L296,96 L296,96 L303,96 L303,96 L310,96 L310,96 L317,96 L317,96 L324,96 L324,96 L331,96 L331,96 L338,96 L338,96 L345,96 L345,114 L352,114 L352,114 L359,114 L359,114 L366,114 L366,114 L373,114 L373,114 L380,114 L380,114 L387,114 L387,114 L394,114 L394,114 L401,114 L401,114 L408,114 L408,114 L415,114 L415,114 L422,114 L422,114 L429,114 L429,114 L436,114 L436,114 L443,114 L443,114 L450,114 L450,114 L457,114 L457,114 L464,114 L464,114 L471,114 L471,114 L478,114 L478,114 L485,114 L485,96 L492,96 L492,96 L499,96 L499,96 L506,96 L506,96 L513,96 L513,96 L520,96 L520,96 L527,96 L527,96 L534,96 L534,96 L541,96 L541,96 L548,96 L548,96 L555,96" fill="none" class="s-green" stroke-width="2"/><text x="92" y="143" font-size="12" text-anchor="end" class="t-blue">pos-edge</text><path d="M100,148 L107,148 L107,148 L114,148 L114,148 L121,148 L121,148 L128,148 L128,148 L135,148 L135,130 L142,130 L142,130 L149,130 L149,130 L156,130 L156,130 L163,130 L163,130 L170,130 L170,130 L177,130 L177,130 L184,130 L184,130 L191,130 L191,130 L198,130 L198,130 L205,130 L205,130 L212,130 L212,130 L219,130 L219,130 L226,130 L226,130 L233,130 L233,130 L240,130 L240,130 L247,130 L247,130 L254,130 L254,130 L261,130 L261,130 L268,130 L268,130 L275,130 L275,148 L282,148 L282,148 L289,148 L289,148 L296,148 L296,148 L303,148 L303,148 L310,148 L310,148 L317,148 L317,148 L324,148 L324,148 L331,148 L331,148 L338,148 L338,148 L345,148 L345,148 L352,148 L352,148 L359,148 L359,148 L366,148 L366,148 L373,148 L373,148 L380,148 L380,148 L387,148 L387,148 L394,148 L394,148 L401,148 L401,148 L408,148 L408,148 L415,148 L415,130 L422,130 L422,130 L429,130 L429,130 L436,130 L436,130 L443,130 L443,130 L450,130 L450,130 L457,130 L457,130 L464,130 L464,130 L471,130 L471,130 L478,130 L478,130 L485,130 L485,130 L492,130 L492,130 L499,130 L499,130 L506,130 L506,130 L513,130 L513,130 L520,130 L520,130 L527,130 L527,130 L534,130 L534,130 L541,130 L541,130 L548,130 L548,130 L555,130" fill="none" class="s-blue" stroke-width="2"/></svg>
<p>Same clock, $J=K=1$, all three start at 0. The <span class="hl-r">level-triggered JK</span> toggles every 6 ns for as long as the clock is high: three toggles in a 20 ns pulse, so it ends up changed, but a slightly longer gate delay (7 ns: two toggles) would leave it unchanged. The <span class="hl-g">master-slave</span> and <span class="hl-b">edge-triggered</span> versions toggle exactly once per period, at the falling and the rising edge respectively.</p>

<div class="box formula"><p class="t">Race-around in numbers (idealised)</p>
<p>Toggles during one pulse $\;N=\left\lfloor \dfrac{t_{pw}}{t_{pd}}\right\rfloor$ (when $J=K=1$). Final state: changed if $N$ is odd, unchanged if $N$ is even.</p>
<p>No race-around (level-triggered JK): $\;t_{pw}&lt;t_{pd}&lt;T$.</p></div>

<p>Click through what happens inside a level-triggered JK with $J=K=1$, $Q=0$:</p>
<div class="steps">
<div class="st"><b>Clock goes high.</b> $S=J\overline{Q}\cdot Clk=1$, $R=KQ\cdot Clk=0$: the latch starts to set.</div>
<div class="st"><b>After $t_{pd}$:</b> $Q=1$. The clock is <i>still high</i>, so now $S=0$ and $R=KQ=1$: the latch starts to reset.</div>
<div class="st"><b>After $2t_{pd}$:</b> $Q=0$ again, so $S=1$ again. The loop repeats.</div>
<div class="st"><b>Clock goes low.</b> Both $S$ and $R$ become 0 and $Q$ freezes wherever the oscillation happened to be. That final value depends on $t_{pw}/t_{pd}$, which drifts with temperature and supply: <b>race-around</b>.</div>
<div class="st"><b>Master-slave cure:</b> the feedback comes from the slave, which is locked while $Clk=1$. So $J\overline{Q}$ and $KQ$ cannot change during the pulse and the master changes at most once.</div>
</div>

<h2>Master-slave JK waveforms</h2>
<svg viewBox="0 0 542 194" class="fig" role="img" aria-label="Master-slave JK waveforms: master changes while the clock is high, Q copies it at each falling edge"><text x="271" y="14" font-size="12" text-anchor="middle" class="t-acc">Master-slave JK, J = K = 1, Q starts at 0</text><rect x="90" y="18" width="44" height="136" class="f-blue"/><rect x="134" y="18" width="44" height="136" class="f-green"/><rect x="178" y="18" width="44" height="136" class="f-blue"/><rect x="222" y="18" width="44" height="136" class="f-green"/><rect x="266" y="18" width="44" height="136" class="f-blue"/><rect x="310" y="18" width="44" height="136" class="f-green"/><rect x="354" y="18" width="44" height="136" class="f-blue"/><rect x="398" y="18" width="44" height="136" class="f-green"/><rect x="442" y="18" width="44" height="136" class="f-blue"/><rect x="486" y="18" width="44" height="136" class="f-green"/><line x1="134" y1="18" x2="134" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="222" y1="18" x2="222" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="310" y1="18" x2="310" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="398" y1="18" x2="398" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="486" y1="18" x2="486" y2="152" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><text x="82" y="41" font-size="12" text-anchor="end" class="t-purple">Clk</text><path d="M90,28 L112,28 L112,28 L134,28 L134,46 L156,46 L156,46 L178,46 L178,28 L200,28 L200,28 L222,28 L222,46 L244,46 L244,46 L266,46 L266,28 L288,28 L288,28 L310,28 L310,46 L332,46 L332,46 L354,46 L354,28 L376,28 L376,28 L398,28 L398,46 L420,46 L420,46 L442,46 L442,28 L464,28 L464,28 L486,28 L486,46 L508,46 L508,46 L530,46" fill="none" class="s-purple" stroke-width="2"/><text x="82" y="75" font-size="12" text-anchor="end" class="t-teal">J = K</text><path d="M90,62 L112,62 L112,62 L134,62 L134,62 L156,62 L156,62 L178,62 L178,62 L200,62 L200,62 L222,62 L222,62 L244,62 L244,62 L266,62 L266,62 L288,62 L288,62 L310,62 L310,62 L332,62 L332,62 L354,62 L354,62 L376,62 L376,62 L398,62 L398,62 L420,62 L420,62 L442,62 L442,62 L464,62 L464,62 L486,62 L486,62 L508,62 L508,62 L530,62" fill="none" class="s-teal" stroke-width="2"/><text x="82" y="109" font-size="12" text-anchor="end" class="t-blue">Y (master)</text><path d="M90,96 L112,96 L112,96 L134,96 L134,96 L156,96 L156,96 L178,96 L178,114 L200,114 L200,114 L222,114 L222,114 L244,114 L244,114 L266,114 L266,96 L288,96 L288,96 L310,96 L310,96 L332,96 L332,96 L354,96 L354,114 L376,114 L376,114 L398,114 L398,114 L420,114 L420,114 L442,114 L442,96 L464,96 L464,96 L486,96 L486,96 L508,96 L508,96 L530,96" fill="none" class="s-blue" stroke-width="2"/><text x="82" y="143" font-size="12" text-anchor="end" class="t-green">Q (slave)</text><path d="M90,148 L112,148 L112,148 L134,148 L134,130 L156,130 L156,130 L178,130 L178,130 L200,130 L200,130 L222,130 L222,148 L244,148 L244,148 L266,148 L266,148 L288,148 L288,148 L310,148 L310,130 L332,130 L332,130 L354,130 L354,130 L376,130 L376,130 L398,130 L398,148 L420,148 L420,148 L442,148 L442,148 L464,148 L464,148 L486,148 L486,130 L508,130 L508,130 L530,130" fill="none" class="s-green" stroke-width="2"/><text x="134" y="174" font-size="11" text-anchor="start" class="t-blue">blue band: master enabled (Clk = 1)</text><text x="134" y="188" font-size="11" text-anchor="start" class="t-green">green band: slave enabled (Clk = 0)</text></svg>
<p>The master output $Y$ is decided during the high level; the slave copies it at the falling edge. With $J=K=1$, $Q=0,1,0,1,0,1$: one toggle per pulse, so $f_Q=f_{clk}/2$.</p>

<div class="wex"><p class="lab">Worked example 4 · Master-slave trace starting from Q = 1</p>
<p class="q">A master-slave JK flip-flop has $Q=1$. During six clock pulses $JK=01,10,11,00,11,01$ (steady during each high level). Find the master output $Y$ at the end of each high level and $Q$ after each falling edge.</p>
<p class="sol">Solution</p><ol>
<li>Pulse 1, $JK=01$, $Q=1$: $R_m=KQ=1$, $Y=0$. Falling edge: $Q=0$.</li>
<li>Pulse 2, $10$, $Q=0$: $S_m=J\overline{Q}=1$, $Y=1$. $Q=1$.</li>
<li>Pulse 3, $11$, $Q=1$: $R_m=1$, $Y=0$. $Q=0$.</li>
<li>Pulse 4, $00$: master holds, $Y=0$. $Q=0$.</li>
<li>Pulse 5, $11$, $Q=0$: $S_m=1$, $Y=1$. $Q=1$.</li>
<li>Pulse 6, $01$, $Q=1$: $R_m=1$, $Y=0$. $Q=0$.</li></ol>
<p class="ans">Answer: $Y=Q=0,1,0,0,1,0$ (the slave always ends a period equal to the master).</p></div>

<div class="wex"><p class="lab">Worked example 5 · 0s catching too</p>
<p class="q">A master-slave JK has $Q=1$ and $J=K=0$ at every falling edge, but $K$ has a short glitch to 1 in the middle of the 2nd high level. What is $Q$ after the 2nd falling edge? Would a negative-edge-triggered JK behave the same way?</p>
<p class="sol">Solution</p><ol>
<li>During the glitch $R_m=KQ=1\cdot1=1$, so the master resets: $Y=0$.</li>
<li>After the glitch $S_m=J\overline{Q}=0$ (because $J=0$), so nothing can set the master back.</li>
<li>At the falling edge the slave copies $Y$: $Q=0$, although $JK=00$ (hold) at the edge.</li>
<li>A negative-edge-triggered JK only looks at $J,K$ at the edge, sees $00$ and keeps $Q=1$.</li></ol>
<p class="ans">Answer: master-slave gives $Q=0$ (the glitch is "caught"); edge-triggered keeps $Q=1$.</p></div>

<h2>Three JK flip-flops compared</h2>
<div class="tw"><table><tr><th class="l">Property</th><th>Level-triggered JK</th><th>Master-slave JK</th><th>Edge-triggered JK</th></tr>
<tr><td class="l">Inputs read</td><td class="y">whole high level</td><td class="y">whole high level (master)</td><td class="g">only at the edge</td></tr>
<tr><td class="l">Output changes</td><td class="r">any time during the pulse</td><td class="b">at the falling edge</td><td class="b">at the active edge</td></tr>
<tr><td class="l">Changes per pulse ($J=K=1$)</td><td class="r">many (race-around)</td><td class="g">exactly one</td><td class="g">exactly one</td></tr>
<tr><td class="l">Glitch on $J$ or $K$ while high</td><td class="r">acts on it</td><td class="r">caught (1s / 0s catching)</td><td class="g">ignored</td></tr>
<tr><td class="l">Used today?</td><td class="r">no</td><td class="y">textbook / older ICs</td><td class="g">yes (standard)</td></tr></table></div>

<div class="box tip"><p class="t">Exam tip: the 10-mark race-around answer</p>
<p>Score all the marks with five parts: (1) the gated JK circuit with $S=J\overline{Q}Clk$, $R=KQClk$; (2) the explanation that $Q$ is fed back while the clock is still high; (3) a waveform with $Q$ oscillating inside the pulse; (4) the condition $t_{pw}&gt;t_{pd}$ and the cure $t_{pw}&lt;t_{pd}&lt;T$; (5) the master-slave diagram with the inverter on the slave clock and feedback from the slave.</p></div>

<p><b>Try these first</b>, then reveal.</p>
<div class="reveal"><button type="button" class="btn">Show answer: loop delay 7 ns, pulse 20 ns, $J=K=1$, $Q=0$</button><div hidden><p>$\lfloor 20/7\rfloor=2$ toggles (at 7 and 14 ns), so $Q$ ends at 0: it looks as if nothing happened.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: in a master-slave JK, where does the master's feedback come from?</button><div hidden><p>From the slave outputs $Q$ and $\overline{Q}$, which are frozen while the master is enabled.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: clock 25 MHz, 50% duty, $t_{pd}=15$ ns. Race-around?</button><div hidden><p>$T=40$ ns, $t_{pw}=20$ ns $&gt;15$ ns, so yes: one toggle at 15 ns and the condition $t_{pw}&lt;t_{pd}$ fails.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Saying race-around happens in edge-triggered flip-flops. It is a problem of level-triggered JK flip-flops with $J=K=1$.</li>
<li>Confusing race-around (repeated toggling, JK) with the race in an SR latch when $S=R=1$ is removed (unpredictable final state).</li>
<li>Saying the master-slave output changes at the rising edge. The master works while $Clk=1$; the output appears at the falling edge.</li>
<li>Taking the master's feedback from the master outputs. It comes from the slave outputs, which is the whole point.</li></ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Race-around condition</div><div class="bk">Level-triggered JK, $J=K=1$, $t_{pw}&gt;t_{pd}$: $Q$ toggles repeatedly during one pulse.</div></div>
<div class="flip"><div class="fr">Condition to avoid race-around</div><div class="bk">$t_{pw}&lt;t_{pd}&lt;T$</div></div>
<div class="flip"><div class="fr">Master enabled when</div><div class="bk">$Clk=1$ (slave enabled when $Clk=0$ via an inverter)</div></div>
<div class="flip"><div class="fr">Master-slave output changes</div><div class="bk">At the falling edge, once per pulse</div></div>
<div class="flip"><div class="fr">Feedback in master-slave JK</div><div class="bk">From the slave outputs, which are locked during the pulse</div></div>
<div class="flip"><div class="fr">1s catching</div><div class="bk">A brief 1 on $J$ (or $K$) while the clock is high is latched by the master and appears at $Q$.</div></div>
<div class="flip"><div class="fr">Best cure for both problems</div><div class="bk">Edge-triggered JK: inputs sampled only at the edge.</div></div>
<div class="flip"><div class="fr">$J=K=1$ for many pulses</div><div class="bk">$Q$ toggles once per pulse: $f_Q=f_{clk}/2$</div></div>
</div>
`,
  quiz: [
    {q: 'Race-around occurs in a level-triggered JK flip-flop when', o: ['J = K = 0', 'J = 1, K = 0', 'J = K = 1 and the pulse width exceeds the propagation delay', 'the clock frequency is very low and J = 0'], a: 2, w: 'With J = K = 1 the output keeps toggling while the clock stays high, if t_pw > t_pd.'},
    {q: 'In a master-slave JK flip-flop, the master is enabled when', o: ['Clk = 0', 'Clk = 1', 'Q = 1', 'J = K'], a: 1, w: 'Master enabled at Clk = 1, slave at Clk = 0.'},
    {q: 'The output of a master-slave JK flip-flop changes', o: ['at the rising edge', 'at the falling edge', 'whenever J changes', 'while the clock is high'], a: 1, w: 'The slave copies the master when the clock falls to 0.'},
    {q: 'Why does the master-slave arrangement remove race-around?', o: ['It uses NOR gates', 'The slave outputs cannot change while the master is enabled, so the master changes at most once per pulse', 'It doubles the clock frequency', 'It removes the feedback'], a: 1, w: 'The feedback to the master comes from the slave, which is locked while Clk = 1.'},
    {q: 'Which condition avoids race-around in a simple level-triggered JK flip-flop?', o: [String.raw`$t_{pw}>t_{pd}$`, String.raw`$t_{pw}<t_{pd}<T$`, String.raw`$T<t_{pd}$`, String.raw`$t_{pd}=0$`], a: 1, w: 'The pulse must end before the output can feed back, and the period must exceed the delay.'},
    {q: '1s catching in a master-slave JK flip-flop means', o: ['the output is stuck at 1 forever', 'a brief 1 on J during the high clock is caught by the master and passed to Q', 'Q toggles twice per pulse', 'the flip-flop ignores J = 1'], a: 1, w: 'With Q = 0 the master cannot be reset in the same pulse, so a glitch on J sets the output.'},
    {q: 'An idealised level-triggered JK flip-flop has J = K = 1, a loop delay of 6 ns and a clock pulse width of 20 ns. How many times does Q toggle during one pulse?', o: ['3', '1', '2', '20'], a: 0, w: 'Toggles at 6, 12 and 18 ns; the next would be at 24 ns, after the pulse ends. One toggle is what a proper flip-flop does; 2 would need a loop delay above 6.67 ns.'},
    {q: 'A level-triggered JK has t_pd = 25 ns. Which clock avoids race-around?', o: ['pulse width 20 ns, period 50 ns', 'pulse width 30 ns, period 60 ns', 'pulse width 20 ns, period 20 ns', 'pulse width 50 ns, period 100 ns'], a: 0, w: 'The condition is t_pw < t_pd < T: 20 < 25 < 50. Pulse widths of 30 or 50 ns exceed t_pd; a 20 ns period is shorter than t_pd, so the output would not settle before the next pulse.'},
    {q: 'A master-slave JK has Q = 1 and J = K = 0 at the falling edge, but K glitched to 1 while the clock was high. After the falling edge', o: ['Q = 0', 'Q = 1', 'Q toggles twice', 'Q is undefined'], a: 0, w: 'The glitch made R_m = KQ = 1, so the master reset, and nothing could set it back (J = 0). The slave copies 0. An edge-triggered JK would keep Q = 1.'},
    {q: 'Spot the error: "A master-slave JK flip-flop samples J and K only at the falling edge."', o: ['Wrong: the master responds to J and K during the whole high level', 'Wrong: it samples at the rising edge', 'Correct', 'Wrong: it never samples J and K'], a: 0, w: 'The master is open for the whole high level; only the output transfer happens at the falling edge. That is why it is called pulse-triggered and why 1s catching exists.'},
    {q: 'Why is a master-slave flip-flop called pulse-triggered?', o: ['Its next state depends on the inputs during the whole clock pulse, and the output appears at the end of the pulse', 'It needs a very short clock pulse', 'It has a pulse output', 'It triggers on both edges'], a: 0, w: 'The master takes in the inputs over the pulse and the slave releases the result at the trailing edge. It does not need short pulses (that is the level-triggered cure) and it changes once per pulse, not at both edges.'},
    {q: 'A master-slave D flip-flop is not affected by 1s catching because', o: ['its master is a D latch, so the last D value before the edge wins', 'it has no master', 'D never glitches', 'it is level-triggered'], a: 0, w: 'A D latch follows D while open, so an earlier glitch is overwritten by the steady value before the edge. The JK master cannot undo a set when Q = 0 and K is irrelevant, which is the cause of 1s catching.'},
    {q: 'A master-slave JK with J = K = 1 is clocked at 8 MHz. The frequency of Q is', o: ['4 MHz', '8 MHz', '16 MHz', '2 MHz'], a: 0, w: 'It toggles once per pulse, so Q completes one cycle every two clock periods. 8 MHz would mean Q copies the clock; 2 MHz is two divide-by-2 stages.'}
  ],
  exam: [
    {q: 'What is the race-around condition in a JK flip-flop? Explain how it occurs and describe, with a neat diagram and timing waveforms, how the master-slave JK flip-flop eliminates it.', m: 10, ans: String.raw`<ol>
<li>Definition (2 marks): in a level-triggered JK flip-flop with $J=K=1$, the output toggles repeatedly while the clock is high, because each new output is fed back through the input gates ($S=J\overline{Q}Clk$, $R=KQClk$) while the latch is still enabled. It occurs when $t_{pw}>t_{pd}$; the final state is unpredictable.</li>
<li>Waveform (1 mark): clock high for several $t_{pd}$, $Q$ oscillating during the high level.</li>
<li>Remedies (1 mark): $t_{pw}<t_{pd}<T$; edge triggering; master-slave.</li>
<li>Diagram (2 marks): master gated SR latch enabled by $Clk$, input gates $S_m=J\overline{Q}$, $R_m=KQ$ with $Q,\overline{Q}$ from the slave; slave gated SR latch enabled by $\overline{Clk}$ with inputs $Y,\overline{Y}$ from the master.</li>
<li>Working (3 marks): $Clk=1$: master responds, slave locked, so $Q$ is constant and the master changes at most once. $Clk$ falls: master locked, slave copies $Y$. $Clk=0$: master locked. So $Q$ changes once per pulse, at the falling edge.</li>
<li>Waveform (1 mark): $J=K=1$, $Q$ toggling once at each falling edge.</li></ol>`},
    {q: 'Write the truth table of a master-slave JK flip-flop and draw its output waveform for a clock of 5 pulses with J = K = 1 throughout, starting from Q = 0. Mention one limitation of the master-slave flip-flop.', m: 5, ans: String.raw`<ol>
<li>Truth table (at the falling edge): $JK=00$ no change; $01$ reset; $10$ set; $11$ toggle.</li>
<li>With $J=K=1$, $Q$ toggles at each falling edge: after pulses 1 to 5, $Q=1,0,1,0,1$. The output is a square wave of half the clock frequency.</li>
<li>Waveform: clock; $Q$ low until the first falling edge, then alternating at each falling edge.</li>
<li>Limitation: 1s catching (and 0s catching): a glitch on $J$ (or $K$) while the clock is high is stored by the master and appears at the output, so $J,K$ must be stable during the high level. It is also slower, since the output appears only after the pulse ends.</li></ol>`},
    {q: 'Compare a level-triggered JK flip-flop, a master-slave JK flip-flop and an edge-triggered JK flip-flop under the headings: when inputs are sampled, when the output changes, race-around.', m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Type</th><th class="l">Inputs sampled</th><th class="l">Output changes</th><th class="l">Race-around</th></tr>
<tr><td class="l">Level-triggered</td><td class="l">whole high level</td><td class="l">any time during high level</td><td class="l">yes, when $J=K=1$ and $t_{pw}>t_{pd}$</td></tr>
<tr><td class="l">Master-slave</td><td class="l">whole high level (master)</td><td class="l">falling edge (slave)</td><td class="l">no (but 1s catching)</td></tr>
<tr><td class="l">Edge-triggered</td><td class="l">at the edge only (setup/hold window)</td><td class="l">at the active edge</td><td class="l">no</td></tr></table></div>`},
    {q: 'A master-slave JK flip-flop starts with Q = 0. During seven clock pulses (steady inputs during each high level) JK = 11, 10, 00, 11, 01, 11, 11. Tabulate the master output Y and the output Q after each pulse and draw the waveforms of Clk, Y and Q.', m: 8, ans: String.raw`<div class="tw"><table><tr><th>Pulse</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td>$JK$</td><td>11</td><td>10</td><td>00</td><td>11</td><td>01</td><td>11</td><td>11</td></tr>
<tr><td>$Q$ before</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>Action</td><td>toggle</td><td>set</td><td>hold</td><td>toggle</td><td>reset</td><td>toggle</td><td>toggle</td></tr>
<tr><td>$Y$ (during high)</td><td class="b">1</td><td class="b">1</td><td class="b">1</td><td class="b">0</td><td class="b">0</td><td class="b">1</td><td class="b">0</td></tr>
<tr><td>$Q$ (after falling edge)</td><td class="g">1</td><td class="g">1</td><td class="g">1</td><td class="g">0</td><td class="g">0</td><td class="g">1</td><td class="g">0</td></tr></table></div>
<p>Waveforms: $Y$ changes during the high level (just after each rising edge), $Q$ changes only at falling edges and follows $Y$ half a period later, as in the master-slave figure of this lesson. Marks: 4 for the table, 4 for the waveforms.</p>`},
    {q: 'A level-triggered JK flip-flop with J = K = 1 has a feedback loop delay of 8 ns and starts at Q = 0. The clock is 20 MHz. Find the number of toggles and the final state per pulse for duty cycles of (a) 50% and (b) 40%. (c) What is the largest duty cycle at 20 MHz that avoids race-around?', m: 5, ans: String.raw`<ol>
<li>$T=1/20\text{ MHz}=50$ ns. (1 mark)</li>
<li>(a) $t_{pw}=25$ ns. Toggles at $8,16,24$ ns: $N=\lfloor25/8\rfloor=3$, odd, so $Q$ ends at 1. (1.5 marks)</li>
<li>(b) $t_{pw}=20$ ns. Toggles at $8,16$ ns: $N=2$, even, so $Q$ ends at 0. (1.5 marks)</li>
<li>(c) Need $t_{pw}&lt;t_{pd}=8$ ns, so duty cycle $&lt;8/50=16\%$. (1 mark)</li></ol>`},
    {q: 'What is 1s catching in a master-slave JK flip-flop? Explain with a waveform and state how it is avoided.', m: 5, ans: String.raw`<ol>
<li>Definition (1 mark): with $Q=0$, a brief 1 on $J$ while the clock is high sets the master. Because $R_m=KQ=0$ while $Q=0$, the master cannot be reset again during that pulse, so at the falling edge $Q$ becomes 1 even though $J=0$ at the edge.</li>
<li>Waveform (2 marks): Clk with three pulses; $J$ with a narrow spike inside the 2nd high level and 0 elsewhere; $K=0$; master $Y$ jumps to 1 at the spike and stays; $Q$ goes to 1 at the 2nd falling edge.</li>
<li>Avoiding it (2 marks): keep $J$ and $K$ stable while the clock is high (change them only while $Clk=0$), or use an edge-triggered JK flip-flop, which samples $J,K$ only at the edge. The same effect with $K$ when $Q=1$ is sometimes called 0s catching.</li></ol>`},
    {q: 'Define the race-around condition and give two ways to eliminate it.', m: 2, ans: String.raw`<p>Race-around: in a level-triggered JK flip-flop with $J=K=1$, the output toggles repeatedly while the clock is high (because $t_{pw}&gt;t_{pd}$), leaving an unpredictable final state. (1 mark) Remedies: keep $t_{pw}&lt;t_{pd}&lt;T$; use a master-slave JK; use an edge-triggered JK (any two, 1 mark).</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm2-5',
  mod: 2,
  title: 'Converting flip-flops and designing a new flip-flop',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">"Convert a JK flip-flop into a T flip-flop" and "design an XY flip-flop that does this, using a JK" are standard CAT questions. Both use one procedure: the target's characteristic table, then the given flip-flop's excitation table, then K-maps.</p>

<h2>The conversion procedure</h2>
<p>We have an <b>available</b> flip-flop (the one in the box) and want it to behave as a <b>required</b> one. We add logic in front of the available flip-flop's inputs.</p>
<div class="box def"><p class="t">Steps</p>
<ol style="margin:0"><li>Write the <b>characteristic table of the required</b> flip-flop, with $Q(t)$ as an extra input: one row per input combination and $Q(t)$, giving $Q(t+1)$.</li>
<li>For each row, look up the <b>excitation table of the available</b> flip-flop to find its inputs that produce $Q(t)\to Q(t+1)$.</li>
<li>Make a K-map for each available input, with the required inputs and $Q(t)$ as variables. Simplify.</li>
<li>Draw the logic in front of the available flip-flop, including the feedback from $Q$ if the equations use it.</li></ol></div>
<p>All twelve conversions, worked out this way and checked by computer:</p>
<div class="tw"><table><tr><th>Available (given)</th><th>Required (target)</th><th>Connect</th></tr><tr><td>JK</td><td>T</td><td>$J=T,\ K=T$</td></tr><tr><td>JK</td><td>D</td><td>$J=D,\ K=\overline{D}$</td></tr><tr><td>JK</td><td>SR</td><td>$J=S,\ K=R$</td></tr><tr><td>SR</td><td>JK</td><td>$S=J\overline{Q},\ R=KQ$</td></tr><tr><td>SR</td><td>D</td><td>$S=D,\ R=\overline{D}$</td></tr><tr><td>SR</td><td>T</td><td>$S=T\overline{Q},\ R=TQ$</td></tr><tr><td>D</td><td>JK</td><td>$D=J\overline{Q}+\overline{K}Q$</td></tr><tr><td>D</td><td>T</td><td>$D=T\oplus Q$</td></tr><tr><td>D</td><td>SR</td><td>$D=S+\overline{R}Q$</td></tr><tr><td>T</td><td>JK</td><td>$T=J\overline{Q}+KQ$</td></tr><tr><td>T</td><td>D</td><td>$T=D\oplus Q$</td></tr><tr><td>T</td><td>SR</td><td>$T=S\overline{Q}+RQ$</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 1 · JK to T</p>
<p class="q">Convert a JK flip-flop into a T flip-flop.</p>
<p class="sol">Solution</p><ol>
<li>Required: T. Available: JK. Conversion table (T characteristic, then JK excitation):</li></ol>
<div class="tw"><table><tr><th>$T$</th><th>$Q(t)$</th><th>$Q(t+1)$</th><th>$J$</th><th>$K$</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>X</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>X</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>1</td><td>X</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>X</td><td>1</td></tr></table></div>
<ol start="2"><li>K-map for $J$ (variables $T,Q$): 1 at $TQ=10$, X at $01,11$. The group $T=1$ gives $J=T$.</li>
<li>K-map for $K$: 1 at $TQ=11$, X at $00,10$. The group $T=1$ gives $K=T$.</li>
<li>Circuit: join $J$ and $K$ and drive them from $T$.</li></ol>
<svg viewBox="0 0 260 125" class="fig" role="img" aria-label="JK flip-flop converted to a T flip-flop by joining J and K"><rect x="120" y="20" width="56" height="78" class="s-blue f-blue" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="125" y="43.5" fill="currentColor" font-size="11" text-anchor="start">J</text><path d="M120,53 L129,59 L120,65" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="125" y="82.5" fill="currentColor" font-size="11" text-anchor="start">K</text><text x="171" y="50" fill="currentColor" font-size="11" text-anchor="end">Q</text><text x="171" y="76" fill="currentColor" font-size="11" text-anchor="end">Q&#773;</text><line x1="90" y1="39.5" x2="120" y2="39.5" stroke="currentColor" stroke-width="1.4"/><line x1="90" y1="78.5" x2="120" y2="78.5" stroke="currentColor" stroke-width="1.4"/><line x1="90" y1="39.5" x2="90" y2="78.5" stroke="currentColor" stroke-width="1.4"/><circle cx="90" cy="59" r="2.6" fill="currentColor"/><line x1="40" y1="59" x2="90" y2="59" stroke="currentColor" stroke-width="1.4"/><text x="36" y="63" fill="currentColor" font-size="13" text-anchor="end">T</text><line x1="176" y1="46" x2="200" y2="46" stroke="currentColor" stroke-width="1.4"/><line x1="176" y1="72" x2="200" y2="72" stroke="currentColor" stroke-width="1.4"/><text x="206" y="50" fill="currentColor" font-size="12" text-anchor="start">Q</text><text x="206" y="76" fill="currentColor" font-size="12" text-anchor="start">Q&#773;</text><line x1="100" y1="112" x2="120" y2="112" stroke="currentColor" stroke-width="1.4"/><text x="96" y="116" fill="currentColor" font-size="11" text-anchor="end">Clk</text><path d="M120,112 L110,112" stroke="currentColor" fill="none" stroke-width="1.4"/></svg>
<p class="ans">Answer: $J=K=T$.</p></div>

<div class="wex"><p class="lab">Worked example 2 · SR to JK</p>
<p class="q">Convert an SR flip-flop into a JK flip-flop.</p>
<p class="sol">Solution</p><ol>
<li>Rows $J,K,Q(t)\to Q(t+1)$ with SR excitation:</li></ol>
<div class="tw"><table><tr><th>$J$</th><th>$K$</th><th>$Q(t)$</th><th>$Q(t+1)$</th><th>$S$</th><th>$R$</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>X</td></tr>
<tr><td>0</td><td>0</td><td>1</td><td>1</td><td>X</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>X</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>1</td><td>X</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr></table></div>
<ol start="2"><li>$S$: 1 at minterms $4,6$; X at $1,5$. Group $m_4,m_6$ ($J=1,Q=0$): $S=J\overline{Q}$.</li>
<li>$R$: 1 at $3,7$; X at $0,2$. Group $m_3,m_7$ ($K=1,Q=1$): $R=KQ$.</li>
<li>Circuit: AND gate $J\cdot\overline{Q}$ into $S$, AND gate $K\cdot Q$ into $R$, with $Q,\overline{Q}$ fed back from the outputs.</li>
<li>Note: $S$ and $R$ can never both be 1, since one needs $Q=0$ and the other $Q=1$.</li></ol>
<p class="ans">Answer: $S=J\overline{Q}$, $R=KQ$.</p></div>

<div class="wex"><p class="lab">Worked example 3 · D to JK and T to D</p>
<p class="q">(a) Convert a D flip-flop into a JK flip-flop. (b) Convert a T flip-flop into a D flip-flop.</p>
<p class="sol">Solution</p><ol>
<li>(a) For a D flip-flop, $D=Q(t+1)$. So $D$ must equal the JK next state: $D=J\overline{Q}+\overline{K}Q$ (the JK characteristic equation). Circuit: two AND gates and an OR gate, with $Q,\overline{Q}$ fed back.</li>
<li>(b) For a T flip-flop, $T=Q(t)\oplus Q(t+1)$. Required next state $=D$, so $T=D\oplus Q$. Table: $DQ=00\to T=0$, $01\to1$, $10\to1$, $11\to0$. Circuit: one XOR gate.</li></ol>
<p class="ans">Answer: (a) $D=J\overline{Q}+\overline{K}Q$; (b) $T=D\oplus Q$.</p></div>

<h2>Designing a new flip-flop</h2>
<p>Exam questions invent a flip-flop (an "XY" or "PN" flip-flop) by describing what each input combination does, and ask four things: (a) characteristic table, (b) characteristic equation, (c) excitation table, (d) build it from a given flip-flop. Part (d) is just the conversion procedure with the new flip-flop as the required one.</p>

<div class="wex"><p class="lab">Worked example 4 · An XY flip-flop (4 parts)</p>
<p class="q">An XY flip-flop complements its state when $XY=00$, sets when $XY=01$, resets when $XY=10$ and does not change when $XY=11$. (a) Give its characteristic table. (b) Derive the characteristic equation. (c) Give the excitation table. (d) Implement it using a JK flip-flop and also using a D flip-flop.</p>
<p class="sol">Solution</p><ol>
<li>(a) Characteristic table:</li></ol>
<div class="tw"><table><tr><th>$X$</th><th>$Y$</th><th>$Q(t)$</th><th>$Q(t+1)$</th><th class="l">Action</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>1</td><td class="l" rowspan="2">complement</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>1</td><td class="l" rowspan="2">set</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>0</td><td class="l" rowspan="2">reset</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>0</td><td class="l" rowspan="2">no change</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td></tr></table></div>
<ol start="2"><li>(b) $Q(t+1)=\sum m(0,2,3,7)$ with variables $X,Y,Q$. On the map, $m_0,m_2$ ($X=0,Q=0$) give $\overline{X}\,\overline{Q}$, and $m_3,m_7$ ($Y=1,Q=1$) give $YQ$.</li></ol>
<div class="tw"><table><tr><th>$Q(t+1)$ &nbsp;</th><th>$YQ$=00</th><th>01</th><th>11</th><th>10</th></tr><tr><th>$X$=0</th><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><th>1</th><td>0</td><td>0</td><td>1</td><td>0</td></tr></table></div>
<ol start="3"><li>$Q(t+1)=\overline{X}\,\overline{Q}+YQ$.</li>
<li>(c) Excitation table: read the characteristic table for each change.<br>
$0\to0$: rows $XY=10,11$ (with $Q=0$): $X=1$, $Y$ = X.<br>
$0\to1$: rows $XY=00,01$: $X=0$, $Y$ = X.<br>
$1\to0$: rows $XY=00,10$: $X$ = X, $Y=0$.<br>
$1\to1$: rows $XY=01,11$: $X$ = X, $Y=1$.</li></ol>
<div class="tw"><table><tr><th>$Q(t)$</th><th>$Q(t+1)$</th><th>$X$</th><th>$Y$</th></tr>
<tr><td>0</td><td>0</td><td>1</td><td>X</td></tr><tr><td>0</td><td>1</td><td>0</td><td>X</td></tr>
<tr><td>1</td><td>0</td><td>X</td><td>0</td></tr><tr><td>1</td><td>1</td><td>X</td><td>1</td></tr></table></div>
<ol start="5"><li>(d) With a JK flip-flop: compare $Q^+=\overline{X}\,\overline{Q}+YQ$ with $Q^+=J\overline{Q}+\overline{K}Q$. They match when $J=\overline{X}$ and $\overline{K}=Y$, i.e. $K=\overline{Y}$. (The full conversion table with K-maps gives the same.)</li>
<li>Circuit: inverter from $X$ to $J$, inverter from $Y$ to $K$.</li>
<li>With a D flip-flop: $D=Q(t+1)=\overline{X}\,\overline{Q}+YQ$: two AND gates, an OR gate, inverters for $X$ and $Q$ (or use $\overline{Q}$ from the flip-flop).</li></ol>
<p class="ans">Answer: $Q(t+1)=\overline{X}\,\overline{Q}+YQ$; excitation $0\to0$: $1X$, $0\to1$: $0X$, $1\to0$: $X0$, $1\to1$: $X1$; JK: $J=\overline{X}$, $K=\overline{Y}$; D: $D=\overline{X}\,\overline{Q}+YQ$.</p></div>

<div class="wex"><p class="lab">Worked example 5 · PN flip-flop converted to a D flip-flop</p>
<p class="q">A PN flip-flop clears to 0 when $PN=00$, does not change when $PN=01$, complements when $PN=10$ and sets to 1 when $PN=11$. Find its characteristic equation and excitation table, and show how to use it as a D flip-flop.</p>
<p class="sol">Solution</p><ol>
<li>$Q^+=1$ for $PNQ=011$ (no change, Q = 1), $100$ (complement of 0), $110,111$ (set): $\sum m(3,4,6,7)$.</li>
<li>Map: $m_4,m_6$ give $P\overline{Q}$; $m_3,m_7$ give $NQ$. So $Q^+=P\overline{Q}+NQ$.</li>
<li>Excitation: $0\to0$: rows $00,01$, so $P=0$, $N$ = X. $0\to1$: rows $10,11$, so $P=1$, $N$ = X. $1\to0$: rows $00,10$, so $P$ = X, $N=0$. $1\to1$: rows $01,11$, so $P$ = X, $N=1$.</li>
<li>As a D flip-flop (required D, available PN): $Q=0$: $D=0$ needs $P=0$, $D=1$ needs $P=1$, $N$ = X. $Q=1$: $D=0$ needs $N=0$, $D=1$ needs $N=1$, $P$ = X.</li>
<li>So $P=D$ and $N=D$ (using the don't cares): connect $D$ to both inputs.</li></ol>
<p class="ans">Answer: $Q^+=P\overline{Q}+NQ$; excitation $0X,1X,X0,X1$; for a D flip-flop, $P=N=D$.</p></div>

<div class="tool"><p class="tt">New flip-flop designer <span>choose what each input combination does</span></p>
<div class="row"><span>XY = 00</span><select data-x="b0" aria-label="Action for XY = 00"></select><span>01</span><select data-x="b1" aria-label="Action for XY = 01"></select></div>
<div class="row"><span>XY = 10</span><select data-x="b2" aria-label="Action for XY = 10"></select><span>11</span><select data-x="b3" aria-label="Action for XY = 11"></select></div>
<div class="row"><button type="button" class="btn" data-x="go">Design it</button><button type="button" class="btn" data-x="ex">Load worked example 4</button></div>
<div class="out" data-x="nf"></div></div>

<h2>What a conversion looks like as hardware</h2>
<svg viewBox="0 0 600 175" class="fig" role="img" aria-label="Block diagram of a flip-flop conversion: required inputs and Q feed conversion logic driving the available flip-flop"><text x="300" y="16" font-size="12" text-anchor="middle" class="t-acc">Converting a flip-flop: logic in front of the one you have</text><text x="30" y="70" font-size="11" text-anchor="start" class="t-teal">required</text><text x="30" y="84" font-size="11" text-anchor="start" class="t-teal">inputs</text><text x="30" y="98" font-size="11" text-anchor="start" class="t-teal">(e.g. J, K)</text><line x1="100" y1="80" x2="160" y2="80" class="s-teal" stroke-width="1.6"/><polygon points="160,80 153,83.2 153,76.8" class="d-teal"/><rect x="160" y="45" width="170" height="80" rx="6" class="s-purple f-purple" stroke-width="1.6"/><text x="245" y="75" font-size="11" text-anchor="middle" class="t-purple">conversion logic</text><text x="245" y="89" font-size="11" text-anchor="middle" class="t-purple">from K-maps:</text><text x="245" y="103" font-size="11" text-anchor="middle" class="t-purple">req. char + avail. exc.</text><line x1="330" y1="80" x2="390" y2="80" class="s-amber" stroke-width="1.6"/><polygon points="390,80 383,83.2 383,76.8" class="d-amber"/><text x="360" y="72" font-size="11" text-anchor="middle" class="t-amber">D or T</text><rect x="390" y="45" width="90" height="80" rx="4" class="s-blue f-blue" stroke-width="1.8"/><text x="396" y="84" font-size="11" text-anchor="start" class="t-blue">in</text><text x="474" y="69" font-size="11" text-anchor="end" class="t-blue">Q</text><text x="474" y="109" font-size="11" text-anchor="end" class="t-blue">Q'</text><path d="M390,101 L399,107 L390,113" fill="none" class="s-blue" stroke-width="1.4"/><text x="435" y="139" font-size="11" text-anchor="middle" class="t-blue">available flip-flop</text><line x1="480" y1="65" x2="560" y2="65" class="s-green" stroke-width="1.6"/><polygon points="560,65 553,68.2 553,61.9" class="d-green"/><text x="570" y="69" font-size="12" text-anchor="start" class="t-green">Q</text><polyline points="520,65 520,150 245,150 245,125" fill="none" class="s-green" stroke-width="1.6"/><polygon points="245,125 248.2,132 241.8,132" class="d-green"/><text x="380" y="165" font-size="11" text-anchor="middle" class="t-green">Q fed back: every K-map has Q(t) as a variable</text><text x="350" y="111" font-size="11" text-anchor="end" class="t-purple">Clk</text><line x1="356" y1="107" x2="388" y2="107" class="s-purple" stroke-width="1.6"/><polygon points="388,107 381,110.2 381,103.8" class="d-purple"/></svg>
<div class="box formula"><p class="t">Conversion in one line</p>
<p>available input $=f(\text{required inputs},\,Q)$, where each row of the table is (required <b>characteristic</b> row) $\to$ (available <b>excitation</b> entry). Then simplify each available input with a K-map that includes $Q$.</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 B1 2025-26 (Q4, 10 marks)</p>
<p>The XY flip-flop of worked example 4 (toggle for $XY=00$, 1 for $01$, 0 for $10$, no change for $11$) is exactly the flip-flop in that paper. It asked for (i) the characteristic table, (ii) the characteristic equation, (iii) the <b>state diagram</b> and (iv) the excitation table. Parts (i), (ii) and (iv) are in worked example 4; the state diagram is below.</p></div>
<svg viewBox="0 0 540 180" class="fig" role="img" aria-label="State diagram of the XY flip-flop from CAT-1 question 4"><text x="270" y="18" font-size="12" text-anchor="middle" class="t-acc">XY flip-flop (CAT-1 Q4): 00 toggle, 01 set, 10 reset, 11 hold</text><circle cx="170" cy="90" r="26" class="s-blue f-blue" stroke-width="2"/><text x="170" y="94" font-size="12" text-anchor="middle" class="t-blue">Q=0</text><circle cx="370" cy="90" r="26" class="s-green f-green" stroke-width="2"/><text x="370" y="94" font-size="12" text-anchor="middle" class="t-green">Q=1</text><path d="M194.5,81.2 Q270,54 345.5,81.2" fill="none" class="s-green" stroke-width="1.6"/><polygon points="345.5,81.2 337.9,81.8 340,75.9" class="d-green"/><text x="270" y="61.6" font-size="11" text-anchor="middle" class="t-green">00, 01</text><path d="M345.5,98.8 Q270,126 194.5,98.8" fill="none" class="s-red" stroke-width="1.6"/><polygon points="194.5,98.8 202.1,98.2 200,104.1" class="d-red"/><text x="270" y="126.4" font-size="11" text-anchor="middle" class="t-red">00, 10</text><path d="M147.2,102.5 C130.4,135.1 130.4,44.9 147.2,77.5" fill="none" class="s-blue" stroke-width="1.6"/><polygon points="147.2,77.5 141.2,72.8 146.8,69.9" class="d-blue"/><text x="114" y="94" font-size="11" text-anchor="end" class="t-blue">10, 11</text><path d="M392.8,77.5 C409.6,44.9 409.6,135.1 392.8,102.5" fill="none" class="s-green" stroke-width="1.6"/><polygon points="392.8,102.5 398.8,107.2 393.2,110.1" class="d-green"/><text x="426" y="94" font-size="11" text-anchor="start" class="t-green">01, 11</text><text x="270" y="170" font-size="11" text-anchor="middle" class="t-mute">Labels are XY. Each state has 4 outgoing labels in total (2 inputs).</text></svg>
<p>To draw it, take each row of the characteristic table and put its $XY$ label on the arrow from $Q(t)$ to $Q(t+1)$. Check: each state has exactly four labels leaving it ($00,01,10,11$).</p>

<p>Click through a complete conversion, JK to D:</p>
<div class="steps">
<div class="st"><b>Roles.</b> Required: D (what the outside world sees). Available: JK (what is in the box). So the table uses the D <b>characteristic</b> table and the JK <b>excitation</b> table.</div>
<div class="st"><b>Table.</b> $DQ=00$: $0\to0$, $JK=0$X. $DQ=01$: $1\to0$, $JK=$X$1$. $DQ=10$: $0\to1$, $JK=1$X. $DQ=11$: $1\to1$, $JK=$X$0$.</div>
<div class="st"><b>K-map for $J$</b> (variables $D,Q$): 1 at $DQ=10$, X at $01,11$. The group $D=1$ gives $J=D$.</div>
<div class="st"><b>K-map for $K$:</b> 1 at $DQ=01$, X at $00,10$. The group $D=0$ gives $K=\overline{D}$.</div>
<div class="st"><b>Circuit.</b> $D$ goes straight to $J$ and through an inverter to $K$. No feedback from $Q$ is needed here because the don't cares removed it.</div>
</div>

<div class="wex"><p class="lab">Worked example 6 · T to JK with K-maps</p>
<p class="q">Convert a T flip-flop into a JK flip-flop.</p>
<p class="sol">Solution</p><ol>
<li>Required JK characteristic, available T excitation ($T=Q\oplus Q^+$):</li></ol>
<div class="tw"><table><tr><th>$J$</th><th>$K$</th><th>$Q$</th><th>$Q^+$</th><th>$T$</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td class="g">1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="g">1</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>1</td><td class="g">1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td class="g">1</td></tr></table></div>
<ol start="2"><li>$T=\sum m(3,4,6,7)$ over $JKQ$. K-map: $m_4,m_6$ ($J=1,Q=0$) give $J\overline{Q}$; $m_3,m_7$ ($K=1,Q=1$) give $KQ$.</li>
<li>$T=J\overline{Q}+KQ$: two AND gates and an OR gate, with $Q$ and $\overline{Q}$ fed back.</li></ol>
<p class="ans">Answer: $T=J\overline{Q}+KQ$.</p></div>

<div class="wex"><p class="lab">Worked example 7 · T to SR (using the forbidden input)</p>
<p class="q">Convert a T flip-flop into an SR flip-flop.</p>
<p class="sol">Solution</p><ol>
<li>Rows with $SR=11$ never occur, so they are don't cares ($m_6,m_7$ over $SRQ$).</li>
<li>$T=1$ where the state must change: $SRQ=011$ (reset a 1) and $100$ (set a 0), i.e. $m_3,m_4$.</li>
<li>K-map: $m_4$ with X at $m_6$ gives $S\overline{Q}$; $m_3$ with X at $m_7$ gives $RQ$.</li></ol>
<p class="ans">Answer: $T=S\overline{Q}+RQ$.</p></div>

<h2>How much logic does each conversion need?</h2>
<div class="tw"><table><tr><th>Available ↓ / Required →</th><th>SR</th><th>JK</th><th>D</th><th>T</th></tr>
<tr><th>SR</th><td>-</td><td class="r">$S=J\overline{Q},R=KQ$</td><td class="y">$S=D,R=\overline{D}$</td><td class="r">$S=T\overline{Q},R=TQ$</td></tr>
<tr><th>JK</th><td class="g">$J=S,K=R$</td><td>-</td><td class="y">$J=D,K=\overline{D}$</td><td class="g">$J=K=T$</td></tr>
<tr><th>D</th><td class="r">$S+\overline{R}Q$</td><td class="r">$J\overline{Q}+\overline{K}Q$</td><td>-</td><td class="y">$T\oplus Q$</td></tr>
<tr><th>T</th><td class="r">$S\overline{Q}+RQ$</td><td class="r">$J\overline{Q}+KQ$</td><td class="y">$D\oplus Q$</td><td>-</td></tr></table></div>
<p><span class="tag green">green</span> wires only, <span class="tag amber">amber</span> one gate, <span class="tag red">red</span> two or more gates with $Q$ feedback. All entries were rechecked by computer from the tables.</p>

<div class="box tip"><p class="t">Exam tip: shortcut and check</p>
<p>If the available flip-flop is D, skip the table: $D$ = the required characteristic equation. If it is T: $T=Q\oplus(\text{required }Q^+)$. For JK and SR you need the table, but you can always check your answer by substituting it into the available flip-flop's characteristic equation: e.g. $J=D,K=\overline{D}$ gives $Q^+=D\overline{Q}+DQ=D$.</p></div>

<p><b>Try these first</b>, then reveal.</p>
<div class="reveal"><button type="button" class="btn">Show answer: SR to D</button><div hidden><p>$S=D$, $R=\overline{D}$ (never both 1, so the forbidden input cannot occur).</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: D to SR</button><div hidden><p>$D=S+\overline{R}Q$, the SR characteristic equation.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: the CAT XY flip-flop built from a D flip-flop</button><div hidden><p>$D=\overline{X}\,\overline{Q}+YQ$ (its characteristic equation).</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Using the <b>characteristic</b> table of the available flip-flop. Step 2 needs its <b>excitation</b> table.</li>
<li>Leaving $Q(t)$ out of the K-maps. The required flip-flop's next state depends on $Q(t)$, so every K-map has $Q$ as a variable.</li>
<li>Swapping roles: in "convert JK to T", T is the required behaviour and JK is the flip-flop you actually have.</li>
<li>In a new-flip-flop excitation table, missing a don't care. If two input combinations give the same change and differ in one input, that input is X.</li></ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Tables used in a conversion</div><div class="bk">Characteristic table of the required; excitation table of the available.</div></div>
<div class="flip"><div class="fr">JK to T</div><div class="bk">$J=K=T$</div></div>
<div class="flip"><div class="fr">JK to D</div><div class="bk">$J=D$, $K=\overline{D}$</div></div>
<div class="flip"><div class="fr">SR to JK</div><div class="bk">$S=J\overline{Q}$, $R=KQ$</div></div>
<div class="flip"><div class="fr">D to anything</div><div class="bk">$D$ = required characteristic equation</div></div>
<div class="flip"><div class="fr">T to anything</div><div class="bk">$T=Q\oplus Q^+_{\text{required}}$; e.g. $T=J\overline{Q}+KQ$</div></div>
<div class="flip"><div class="fr">CAT XY flip-flop (00 toggle, 01 set, 10 reset, 11 hold)</div><div class="bk">$Q^+=\overline{X}\,\overline{Q}+YQ$; JK: $J=\overline{X}$, $K=\overline{Y}$</div></div>
<div class="flip"><div class="fr">New flip-flop: 4 parts</div><div class="bk">Characteristic table, characteristic equation, state diagram or excitation table, implementation</div></div>
</div>
`,
  quiz: [
    {q: 'To convert a JK flip-flop into a T flip-flop, connect', o: ['J = T, K = 0', 'J = T, K = T-bar', 'J = K = T', 'J = 1, K = T'], a: 2, w: 'Tying J and K to T gives hold for 0 and toggle for 1.'},
    {q: 'When converting flip-flop A (available) to behave as B (required), which tables are used?', o: ['Characteristic of A and B', 'Characteristic of B and excitation of A', 'Excitation of B and characteristic of A', 'Excitation of both'], a: 1, w: 'B\'s characteristic table gives the wanted change; A\'s excitation table gives the inputs that produce it.'},
    {q: 'To convert a T flip-flop into a D flip-flop,', o: [String.raw`$T=D$`, String.raw`$T=\overline{D}$`, String.raw`$T=D\oplus Q$`, String.raw`$T=DQ$`], a: 2, w: 'T must be 1 when the next state D differs from the present state Q.'},
    {q: 'Converting SR to JK gives', o: [String.raw`$S=J,\ R=K$`, String.raw`$S=J\overline{Q},\ R=KQ$`, String.raw`$S=\overline{J}Q,\ R=K\overline{Q}$`, String.raw`$S=JK,\ R=\overline{J}$`], a: 1, w: 'The feedback ensures S and R are never both 1.'},
    {q: String.raw`A new flip-flop has $Q^+=\overline{X}\,\overline{Q}+YQ$. Using a JK flip-flop, the connections are`, o: [String.raw`$J=X,\ K=Y$`, String.raw`$J=\overline{X},\ K=\overline{Y}$`, String.raw`$J=\overline{X},\ K=Y$`, String.raw`$J=Y,\ K=X$`], a: 1, w: 'Match with J Q-bar + K-bar Q: J = X-bar and K-bar = Y.'},
    {q: 'To convert a D flip-flop into a JK flip-flop, D should be', o: [String.raw`$J\oplus K$`, String.raw`$J\overline{Q}+\overline{K}Q$`, String.raw`$JQ+K\overline{Q}$`, String.raw`$J+K$`], a: 1, w: 'D must equal the required next state, which is the JK characteristic equation.'},
    {q: 'To convert a T flip-flop into a JK flip-flop, T must be', o: [String.raw`$J\overline{Q}+KQ$`, String.raw`$J\overline{Q}+\overline{K}Q$`, String.raw`$J\oplus K$`, String.raw`$JK$`], a: 0, w: 'T must be 1 exactly when the JK flip-flop would change: set a 0 (J = 1, Q = 0) or reset a 1 (K = 1, Q = 1). J Q-bar + K-bar Q is the JK next state, which is what a D input would need, not T.'},
    {q: 'To convert a T flip-flop into an SR flip-flop, T must be', o: [String.raw`$S\overline{Q}+RQ$`, String.raw`$S+\overline{R}Q$`, String.raw`$S\oplus R$`, String.raw`$SR$`], a: 0, w: 'T = 1 only for set-when-0 and reset-when-1; SR = 11 rows are don\'t cares. S + R-bar Q is the D input for the same conversion.'},
    {q: String.raw`For the CAT XY flip-flop ($XY$ = 00 toggle, 01 set, 10 reset, 11 no change), $Q^+$ is`, o: [String.raw`$\overline{X}\,\overline{Q}+YQ$`, String.raw`$X\overline{Q}+\overline{Y}Q$`, String.raw`$\overline{X}+YQ$`, String.raw`$X\oplus Y\oplus Q$`], a: 0, w: 'Q+ = 1 at XYQ = 000, 010, 011, 111 (minterms 0, 2, 3, 7): groups X-bar Q-bar and YQ. X-bar + YQ would also make 001 (toggle of 1) equal 1, which is wrong.'},
    {q: 'In the state diagram of the CAT XY flip-flop, the arrow from Q = 1 to Q = 0 is labelled', o: ['00, 10', '01, 11', '10, 11', '00, 01'], a: 0, w: 'A 1 becomes 0 under toggle (00) and reset (10). 01 and 11 keep the 1; 10, 11 is the self-loop on 0; 00, 01 is the arrow from 0 to 1.'},
    {q: 'In a conversion where the available flip-flop is D, the K-map step is', o: ['not needed beyond simplifying the required characteristic equation, because D = Q+', 'impossible', 'done with the D excitation table having X entries', 'done without Q as a variable'], a: 0, w: 'The D excitation is D = Q+, so D equals the required next-state function. The D table has no X entries, and Q is usually needed as a variable.'},
    {q: 'You convert JK to D and get J = D, K = D-bar. A quick check by substitution gives', o: [String.raw`$Q^+=D\overline{Q}+DQ=D$`, String.raw`$Q^+=\overline{D}$`, String.raw`$Q^+=D\oplus Q$`, String.raw`$Q^+=Q$`], a: 0, w: 'Substitute into J Q-bar + K-bar Q: D Q-bar + D Q = D, which is the D behaviour. The other results would be an inverter, a T flip-flop or a frozen output.'},
    {q: 'Which conversion needs no gates at all (only wires)?', o: ['JK to T', 'JK to D', 'D to T', 'SR to JK'], a: 0, w: 'J and K are simply joined to T. JK to D needs an inverter, D to T needs an XOR and SR to JK needs two AND gates with feedback.'}
  ],
  exam: [
    {q: 'Convert a JK flip-flop into a T flip-flop. Show the conversion table, K-maps and the logic diagram.', m: 5, ans: String.raw`<ol>
<li>Conversion table ($T$, $Q$, $Q^+$, $J$, $K$): $0\,0\,0\,0\,X$; $0\,1\,1\,X\,0$; $1\,0\,1\,1\,X$; $1\,1\,0\,X\,1$. (2 marks)</li>
<li>K-map for $J$ (rows $T$, columns $Q$): 1 at $T=1,Q=0$; X at $Q=1$. $J=T$. (1 mark)</li>
<li>K-map for $K$: 1 at $T=1,Q=1$; X at $Q=0$. $K=T$. (1 mark)</li>
<li>Diagram: JK flip-flop with $J$ and $K$ joined to input $T$; clock unchanged. (1 mark)</li></ol>`},
    {q: 'Convert an SR flip-flop into a JK flip-flop and a D flip-flop into a T flip-flop. Show the tables and final circuits.', m: 8, ans: String.raw`<ol>
<li>SR to JK: table of $J,K,Q\to Q^+$ with SR excitation (as in worked example 2). $S=\sum m(4,6)+d(1,5)=J\overline{Q}$; $R=\sum m(3,7)+d(0,2)=KQ$. Circuit: two 2-input AND gates with feedback from $\overline{Q}$ and $Q$. (4 marks)</li>
<li>D to T: required T: $TQ=00\to Q^+=0$, $01\to1$, $10\to1$, $11\to0$. D excitation: $D=Q^+$. So $D=\sum m(1,2)=T\overline{Q}+\overline{T}Q=T\oplus Q$. Circuit: XOR of $T$ and $Q$ into $D$. (4 marks)</li></ol>`},
    {q: 'An XY flip-flop resets when XY = 00, complements when XY = 01, does not change when XY = 10 and sets when XY = 11. (a) Give its characteristic table. (b) Derive its characteristic equation. (c) Give its excitation table. (d) Implement it using a T flip-flop.', m: 10, ans: String.raw`<ol>
<li>(a) $XYQ\to Q^+$: $000\to0$, $001\to0$ (reset); $010\to1$, $011\to0$ (complement); $100\to0$, $101\to1$ (no change); $110\to1$, $111\to1$ (set). (2 marks)</li>
<li>(b) $Q^+=\sum m(2,5,6,7)$.</li></ol>
<div class="tw"><table><tr><th>$Q(t+1)$ &nbsp;</th><th>$YQ$=00</th><th>01</th><th>11</th><th>10</th></tr><tr><th>$X$=0</th><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><th>1</th><td>0</td><td>1</td><td>1</td><td>1</td></tr></table></div>
<ol start="3"><li>Groups: $m_2,m_6$ ($Y=1,Q=0$) give $Y\overline{Q}$; $m_5,m_7$ ($X=1,Q=1$) give $XQ$. $Q^+=Y\overline{Q}+XQ$. (3 marks)</li>
<li>(c) $0\to0$: $XY=00,10$ so $X$ = X, $Y=0$. $0\to1$: $01,11$ so $X$ = X, $Y=1$. $1\to0$: $00,01$ so $X=0$, $Y$ = X. $1\to1$: $10,11$ so $X=1$, $Y$ = X. (2 marks)</li>
<li>(d) T flip-flop: $T=Q\oplus Q^+$, so $T=1$ wherever the state changes: $001$ ($1\to0$), $010$ ($0\to1$), $011$ ($1\to0$) and $110$ ($0\to1$). $T=\sum m(1,2,3,6)$.</li></ol>
<div class="tw"><table><tr><th>$T$ &nbsp;</th><th>$YQ$=00</th><th>01</th><th>11</th><th>10</th></tr><tr><th>$X$=0</th><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><th>1</th><td>0</td><td>0</td><td>0</td><td>1</td></tr></table></div>
<ol start="6"><li>Groups: $m_2,m_6$ ($Y=1,Q=0$) give $Y\overline{Q}$; $m_1,m_3$ ($X=0,Q=1$) give $\overline{X}Q$. So $T=\overline{X}Q+Y\overline{Q}$. Circuit: two AND gates and an OR gate into $T$, with $Q,\overline{Q}$ fed back. (3 marks)</li>
<li>Check: $XY=11,Q=0$: $T=0+1=1$, so $Q$ goes to 1 (set). Correct.</li>
<li>(Alternative with JK: $J=Y$, $K=\overline{X}$, by matching $Q^+=Y\overline{Q}+XQ$ with $J\overline{Q}+\overline{K}Q$.)</li></ol>`},
    {q: 'Design the logic needed to make a T flip-flop work as a JK flip-flop.', m: 5, ans: String.raw`<ol>
<li>Required JK, available T. Table $J,K,Q\to Q^+$ and $T=Q\oplus Q^+$:</li>
<li>$000\to0$ ($T=0$); $001\to1$ (0); $010\to0$ (0); $011\to0$ (1); $100\to1$ (1); $101\to1$ (0); $110\to1$ (1); $111\to0$ (1).</li>
<li>$T=\sum m(3,4,6,7)$. Groups: $m_4,m_6$ give $J\overline{Q}$; $m_3,m_7$ give $KQ$.</li>
<li>$T=J\overline{Q}+KQ$. Circuit: AND($J,\overline{Q}$), AND($K,Q$), OR into $T$.</li></ol>`},
    {q: 'An XY flip-flop has four operations. When inputs X and Y are 00, 01, 10 and 11 respectively, the outputs are toggle, 1, 0 and no change. (i) Tabulate the characteristic table. (ii) Derive the characteristic equation. (iii) Draw the state diagram. (iv) Derive the excitation table. (Asked in CAT-1 B1 2025-26, Q4)', m: 10, ans: String.raw`<ol>
<li>(i) Characteristic table (3 marks): $XYQ\to Q^+$: $000\to1$, $001\to0$ (toggle); $010\to1$, $011\to1$ (set); $100\to0$, $101\to0$ (reset); $110\to0$, $111\to1$ (no change).</li>
<li>(ii) $Q^+=\sum m(0,2,3,7)$. K-map (rows $X$, columns $YQ$ = 00, 01, 11, 10): row $X=0$: $1,0,1,1$; row $X=1$: $0,0,1,0$. Groups: $m_0,m_2$ give $\overline{X}\,\overline{Q}$; $m_3,m_7$ give $YQ$. $Q^+=\overline{X}\,\overline{Q}+YQ$. (3 marks)</li>
<li>(iii) State diagram (2 marks):</li></ol>
<svg viewBox="0 0 540 180" class="fig" role="img" aria-label="State diagram of the XY flip-flop from CAT-1 question 4"><text x="270" y="18" font-size="12" text-anchor="middle" class="t-acc">XY flip-flop (CAT-1 Q4): 00 toggle, 01 set, 10 reset, 11 hold</text><circle cx="170" cy="90" r="26" class="s-blue f-blue" stroke-width="2"/><text x="170" y="94" font-size="12" text-anchor="middle" class="t-blue">Q=0</text><circle cx="370" cy="90" r="26" class="s-green f-green" stroke-width="2"/><text x="370" y="94" font-size="12" text-anchor="middle" class="t-green">Q=1</text><path d="M194.5,81.2 Q270,54 345.5,81.2" fill="none" class="s-green" stroke-width="1.6"/><polygon points="345.5,81.2 337.9,81.8 340,75.9" class="d-green"/><text x="270" y="61.6" font-size="11" text-anchor="middle" class="t-green">00, 01</text><path d="M345.5,98.8 Q270,126 194.5,98.8" fill="none" class="s-red" stroke-width="1.6"/><polygon points="194.5,98.8 202.1,98.2 200,104.1" class="d-red"/><text x="270" y="126.4" font-size="11" text-anchor="middle" class="t-red">00, 10</text><path d="M147.2,102.5 C130.4,135.1 130.4,44.9 147.2,77.5" fill="none" class="s-blue" stroke-width="1.6"/><polygon points="147.2,77.5 141.2,72.8 146.8,69.9" class="d-blue"/><text x="114" y="94" font-size="11" text-anchor="end" class="t-blue">10, 11</text><path d="M392.8,77.5 C409.6,44.9 409.6,135.1 392.8,102.5" fill="none" class="s-green" stroke-width="1.6"/><polygon points="392.8,102.5 398.8,107.2 393.2,110.1" class="d-green"/><text x="426" y="94" font-size="11" text-anchor="start" class="t-green">01, 11</text><text x="270" y="170" font-size="11" text-anchor="middle" class="t-mute">Labels are XY. Each state has 4 outgoing labels in total (2 inputs).</text></svg>
<ol start="4"><li>(iv) Excitation table (2 marks): $0\to0$: $X=1$, $Y=$ X; $0\to1$: $X=0$, $Y=$ X; $1\to0$: $X=$ X, $Y=0$; $1\to1$: $X=$ X, $Y=1$.</li></ol>`},
    {q: 'Convert a T flip-flop into an SR flip-flop. Show the conversion table, K-map and logic diagram.', m: 6, ans: String.raw`<ol>
<li>Conversion table (3 marks): $SRQ\to Q^+\to T$: $000\to0\to0$; $001\to1\to0$; $010\to0\to0$; $011\to0\to1$; $100\to1\to1$; $101\to1\to0$; $110$, $111$: not allowed, X.</li>
<li>K-map (rows $S$, columns $RQ$): 1 at $m_3,m_4$, X at $m_6,m_7$. $m_4$ with $m_6$ gives $S\overline{Q}$; $m_3$ with $m_7$ gives $RQ$. (2 marks)</li>
<li>$T=S\overline{Q}+RQ$: AND($S,\overline{Q}$), AND($R,Q$), OR into $T$, with $Q,\overline{Q}$ fed back from the flip-flop. (1 mark)</li></ol>`},
    {q: 'Convert a JK flip-flop into a D flip-flop. Show the conversion table and K-maps, and verify the result using the JK characteristic equation.', m: 5, ans: String.raw`<ol>
<li>Table (2 marks): $DQ=00$: $0\to0$, $JK=0$X; $01$: $1\to0$, X$1$; $10$: $0\to1$, $1$X; $11$: $1\to1$, X$0$.</li>
<li>K-maps (2 marks): $J$: 1 at $DQ=10$, X at $01,11$, so $J=D$. $K$: 1 at $01$, X at $00,10$, so $K=\overline{D}$.</li>
<li>Check (1 mark): $Q^+=J\overline{Q}+\overline{K}Q=D\overline{Q}+DQ=D$.</li></ol>`}
  ],
  init: function (root) {
    var g = function (s) { return root.querySelector('[data-x="' + s + '"]'); };
    var OPTS = [['0', 'reset (Q+ = 0)'], ['1', 'set (Q+ = 1)'], ['Q', 'no change (Q+ = Q)'], ['N', 'complement (Q+ = Q̅)']];
    var sels = [g('b0'), g('b1'), g('b2'), g('b3')], out = g('nf');
    sels.forEach(function (s, i) {
      s.innerHTML = OPTS.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('');
      s.value = ['N', '1', '0', 'Q'][i];
    });
    function bitc(x) { var c = 0; while (x) { c += x & 1; x >>= 1; } return c; }
    function minimize(n, ones, dcs, names) {
      var N = 1 << n, care = {}, i;
      ones.forEach(function (m) { care[m] = 1; }); dcs.forEach(function (m) { care[m] = 1; });
      if (!ones.length) return '0';
      var full = true; for (i = 0; i < N; i++) if (!care[i]) full = false;
      if (full) return '1';
      var imps = [];
      for (var mask = 0; mask < N; mask++) for (var val = 0; val < N; val++) {
        if (val & ~mask) continue;
        var ok = true;
        for (var m = 0; m < N; m++) if ((m & mask) === val && !care[m]) { ok = false; break; }
        if (ok) imps.push([mask, val]);
      }
      var primes = imps.filter(function (a) {
        return !imps.some(function (b) { return (b[0] !== a[0] || b[1] !== a[1]) && (b[0] & a[0]) === b[0] && (a[1] & b[0]) === b[1]; });
      }).filter(function (p) { return ones.some(function (m) { return (m & p[0]) === p[1]; }); });
      var best = null;
      function covers(c) { return ones.every(function (m) { return c.some(function (p) { return (m & p[0]) === p[1]; }); }); }
      function rec(start, k, c) {
        if (c.length === k) {
          if (covers(c)) { var cost = 0; c.forEach(function (p) { cost += bitc(p[0]); }); if (!best || cost < best.cost) best = {cost: cost, t: c.slice()}; }
          return;
        }
        for (var j = start; j < primes.length; j++) { c.push(primes[j]); rec(j + 1, k, c); c.pop(); }
      }
      for (var k = 1; k <= primes.length && !best; k++) rec(0, k, []);
      return best.t.map(function (p) {
        var s = '';
        for (var j = 0; j < n; j++) { var b = 1 << (n - 1 - j); if (p[0] & b) s += (p[1] & b) ? names[j] : '\\overline{' + names[j] + '}'; }
        return s || '1';
      }).join('+');
    }
    function nextq(act, q) { return act === '0' ? 0 : act === '1' ? 1 : act === 'Q' ? q : 1 - q; }
    function run() {
      var acts = sels.map(function (s) { return s.value; }), V = ['X', 'Y', 'Q'];
      var rows = [], qp = [], T = [], J1 = [], Jd = [], K1 = [], Kd = [];
      for (var m = 0; m < 8; m++) {
        var xy = m >> 1, q = m & 1, qn = nextq(acts[xy], q);
        if (qn) qp.push(m);
        if (q ^ qn) T.push(m);
        if (q === 0) { if (qn) J1.push(m); Kd.push(m); } else { Jd.push(m); if (!qn) K1.push(m); }
        rows.push('<tr><td>' + (xy >> 1) + '</td><td>' + (xy & 1) + '</td><td>' + q + '</td><td>' + qn + '</td></tr>');
      }
      var h = '<p><b>(a) Characteristic table</b></p><div class="tw"><table><tr><th>X</th><th>Y</th><th>Q(t)</th><th>Q(t+1)</th></tr>' + rows.join('') + '</table></div>';
      h += '<p><b>(b) Characteristic equation:</b> $Q(t+1)=' + minimize(3, qp, [], V) + '$</p>';
      var ex = '<div class="tw"><table><tr><th>Q(t)</th><th>Q(t+1)</th><th class="l">Inputs X Y</th></tr>';
      [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(function (tr) {
        var c = [];
        for (var xy = 0; xy < 4; xy++) if (nextq(acts[xy], tr[0]) === tr[1]) c.push(xy);
        var s;
        if (c.length === 0) s = 'impossible: this flip-flop can never make this change';
        else if (c.length === 4) s = 'X X (any input)';
        else if (c.length === 1) s = (c[0] >> 1) + ' ' + (c[0] & 1);
        else if (c.length === 2 && (c[0] >> 1) === (c[1] >> 1)) s = (c[0] >> 1) + ' X';
        else if (c.length === 2 && (c[0] & 1) === (c[1] & 1)) s = 'X ' + (c[0] & 1);
        else s = 'XY = ' + c.map(function (v) { return (v >> 1) + '' + (v & 1); }).join(' or ');
        ex += '<tr><td>' + tr[0] + '</td><td>' + tr[1] + '</td><td class="l">' + s + '</td></tr>';
      });
      h += '<p><b>(c) Excitation table</b></p>' + ex + '</table></div>';
      h += '<p><b>(d) Implementations</b> (K-maps in X, Y, Q, simplified by computer):</p><ul>';
      h += '<li>With a D flip-flop: $D=' + minimize(3, qp, [], V) + '$</li>';
      h += '<li>With a T flip-flop: $T=' + minimize(3, T, [], V) + '$</li>';
      h += '<li>With a JK flip-flop: $J=' + minimize(3, J1, Jd, V) + '$, $K=' + minimize(3, K1, Kd, V) + '$</li></ul>';
      out.innerHTML = h;
      if (window.renderMath) window.renderMath(out);
    }
    g('go').addEventListener('click', run);
    g('ex').addEventListener('click', function () { ['N', '1', '0', 'Q'].forEach(function (v, i) { sels[i].value = v; }); run(); });
  }
});

COURSE.lessons.push({
  id: 'm2-6',
  mod: 2,
  title: 'Analysis of clocked sequential circuits; Mealy and Moore',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">"Analyse the given circuit: find the state equations, state table and state diagram" is a guaranteed CAT question. Analysis means working out what a circuit does from its diagram. It is mechanical once you follow the steps.</p>

<h2>The parts of a clocked sequential circuit</h2>
<p>Flip-flops hold the <b>state</b> (for two flip-flops $A,B$ there are four states $AB=00,01,10,11$). Combinational logic computes the <b>flip-flop input equations</b> (what goes into each $D$, $T$ or $J,K$) and the <b>output equations</b>, from the present state and the external inputs. At each clock edge the flip-flops move to the next state.</p>
<div class="box def"><p class="t">Analysis procedure</p>
<ol style="margin:0"><li><b>Input equations</b>: read from the diagram what drives each flip-flop input, and the output equation(s).</li>
<li><b>State (next-state) equations</b>: substitute into the characteristic equation of each flip-flop, e.g. for JK $A(t+1)=J_A\overline{A}+\overline{K_A}A$; for D, $A(t+1)=D_A$; for T, $A(t+1)=T_A\oplus A$.</li>
<li><b>State table</b>: one row per present state and input combination, giving the next state and the output.</li>
<li><b>State diagram</b>: a circle per state, an arrow per row of the table, labelled with the input (and the output, for Mealy).</li></ol></div>
<p>A state table can be written in two layouts. The <b>long</b> form has one row for each (present state, input) pair. The <b>compact</b> form has one row per state with separate columns for each input value. Both are accepted.</p>

<h2>Mealy and Moore machines</h2>
<div class="tw"><table><tr><th class="l"></th><th class="l">Mealy</th><th class="l">Moore</th></tr>
<tr><td class="l">Output depends on</td><td class="l">present state <b>and</b> present inputs</td><td class="l">present state only</td></tr>
<tr><td class="l">State diagram label</td><td class="l">on arrows: input/output, e.g. $1/0$</td><td class="l">inside the circle: state/output, e.g. $11/1$; arrows show input only</td></tr>
<tr><td class="l">Output timing</td><td class="l">can change as soon as an input changes (even between clock edges)</td><td class="l">changes only after a clock edge, so it is synchronised</td></tr>
<tr><td class="l">Number of states</td><td class="l">usually fewer</td><td class="l">usually one or more extra</td></tr>
<tr><td class="l">Spot it in a circuit</td><td class="l">an input wire goes directly into the output logic</td><td class="l">output logic uses only flip-flop outputs</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 1 · Circuit with D flip-flops (Mealy)</p>
<p class="q">A circuit has two D flip-flops $A,B$, input $x$ and output $y$, with $D_A=Ax+Bx$, $D_B=\overline{A}x$, $y=(A+B)\overline{x}$. Find the state equations, state table and state diagram. What does the circuit do?</p>
<p class="sol">Solution</p><ol>
<li>State equations (D flip-flop: next state = $D$): $A(t+1)=Ax+Bx$, $B(t+1)=\overline{A}x$. Output $y=(A+B)\overline{x}$.</li>
<li>Evaluate for all 8 combinations of $A,B,x$:</li></ol>
<div class="tw"><table><tr><th>$A$</th><th>$B$</th><th>$x$</th><th>$A(t+1)$</th><th>$B(t+1)$</th><th>$y$</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr></table></div>
<ol start="3"><li>Compact form:</li></ol>
<div class="tw"><table><tr><th>Present $AB$</th><th>Next ($x=0$)</th><th>Next ($x=1$)</th><th>$y$ ($x=0$)</th><th>$y$ ($x=1$)</th></tr><tr><td>00</td><td>00</td><td>01</td><td>0</td><td>0</td></tr><tr><td>01</td><td>00</td><td>11</td><td>1</td><td>0</td></tr><tr><td>10</td><td>00</td><td>10</td><td>1</td><td>0</td></tr><tr><td>11</td><td>00</td><td>10</td><td>1</td><td>0</td></tr></table></div>
<ol start="4"><li>The output depends on $x$, so this is a <b>Mealy</b> machine. Arrows are labelled $x/y$.</li></ol>
<svg viewBox="0 0 390 260" class="fig" role="img" aria-label="State diagram of the D flip-flop circuit: four states AB with Mealy labels x/y"><defs><marker id="m2ah1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><circle cx="80" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="64" fill="currentColor" font-size="12" text-anchor="middle">00</text><circle cx="300" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="64" fill="currentColor" font-size="12" text-anchor="middle">01</text><circle cx="300" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="204" fill="currentColor" font-size="12" text-anchor="middle">11</text><circle cx="80" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="204" fill="currentColor" font-size="12" text-anchor="middle">10</text><path d="M60.1902,69.5692 C40.9844,100.172 40.9844,19.8281 60.1902,50.4308" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah1)"/><text x="20" y="64" fill="currentColor" font-size="11" text-anchor="middle">0/0</text><path d="M101.32,54.5731 Q190,32 278.68,54.5731" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah1)"/><text x="190" y="39" fill="currentColor" font-size="11" text-anchor="middle">1/0</text><path d="M278.68,65.4269 Q190,88 101.32,65.4269" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah1)"/><text x="190" y="89" fill="currentColor" font-size="11" text-anchor="middle">0/1</text><path d="M300,82 Q300,130 300,178" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah1)"/><text x="289" y="134" fill="currentColor" font-size="11" text-anchor="middle">1/0</text><path d="M278,200 Q190,200 102,200" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah1)"/><text x="190" y="193" fill="currentColor" font-size="11" text-anchor="middle">1/0</text><path d="M281.439,188.189 Q190,130 98.5606,71.8113" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah1)"/><text x="205" y="122" fill="currentColor" font-size="11" text-anchor="middle">0/1</text><path d="M80,178 Q80,130 80,82" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah1)"/><text x="62" y="134" fill="currentColor" font-size="11" text-anchor="middle">0/1</text><path d="M60.1902,209.569 C40.9844,240.172 40.9844,159.828 60.1902,190.431" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah1)"/><text x="20" y="204" fill="currentColor" font-size="11" text-anchor="middle">1/0</text></svg>
<ol start="5"><li>Meaning: any $x=0$ sends the circuit to $00$; any $x=1$ sends it to a state other than $00$. So the state is $00$ exactly when the previous input was 0. Then $y=(A+B)\overline{x}=1$ exactly when the previous input was 1 and the present input is 0.</li></ol>
<p class="ans">Answer: state table and diagram above; the circuit outputs 1 when it sees the input sequence $1$ followed by $0$.</p></div>

<div class="wex"><p class="lab">Worked example 2 · Circuit with JK flip-flops</p>
<p class="q">A circuit has JK flip-flops $A,B$ and input $x$, with $J_A=B$, $K_A=B\overline{x}$, $J_B=\overline{x}$, $K_B=A\oplus x$. There is no separate output. Derive the state equations, state table and state diagram.</p>
<p class="sol">Solution</p><ol>
<li>State equation for $A$: $A(t+1)=J_A\overline{A}+\overline{K_A}A=\overline{A}B+\overline{(B\overline{x})}A=\overline{A}B+A(\overline{B}+x)=\overline{A}B+A\overline{B}+Ax$.</li>
<li>For $B$: $B(t+1)=J_B\overline{B}+\overline{K_B}B=\overline{x}\,\overline{B}+\overline{(A\oplus x)}B=\overline{B}\,\overline{x}+ABx+\overline{A}B\overline{x}$.</li>
<li>Alternatively, evaluate $J,K$ row by row and apply the JK rules (00 hold, 01 reset, 10 set, 11 toggle). Both give:</li></ol>
<div class="tw"><table><tr><th>$A$</th><th>$B$</th><th>$x$</th><th>$J_A$</th><th>$K_A$</th><th>$J_B$</th><th>$K_B$</th><th>$A(t+1)$</th><th>$B(t+1)$</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr></table></div>
<ol start="4"><li>Check one row: $A=1,B=1,x=0$: $J_A=1,K_A=1$, toggle, $A\to0$. $J_B=1,K_B=1\oplus0=1$, toggle, $B\to0$. Next state $00$. Matches.</li></ol>
<svg viewBox="0 0 390 260" class="fig" role="img" aria-label="State diagram of the JK flip-flop circuit"><defs><marker id="m2ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><circle cx="80" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="64" fill="currentColor" font-size="12" text-anchor="middle">00</text><circle cx="300" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="64" fill="currentColor" font-size="12" text-anchor="middle">01</text><circle cx="300" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="204" fill="currentColor" font-size="12" text-anchor="middle">10</text><circle cx="80" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="204" fill="currentColor" font-size="12" text-anchor="middle">11</text><path d="M60.1902,69.5692 C40.9844,100.172 40.9844,19.8281 60.1902,50.4308" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah2)"/><text x="20" y="64" fill="currentColor" font-size="11" text-anchor="middle">1</text><path d="M102,60 Q190,60 278,60" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah2)"/><text x="190" y="75" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M300,82 Q300,130 300,178" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah2)"/><text x="289" y="134" fill="currentColor" font-size="11" text-anchor="middle">1</text><path d="M281.439,71.8113 Q190,130 98.5606,188.189" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah2)"/><text x="205" y="122" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M278,200 Q190,200 102,200" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah2)"/><text x="190" y="193" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M319.81,190.431 C339.016,159.828 339.016,240.172 319.81,209.569" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah2)"/><text x="360" y="204" fill="currentColor" font-size="11" text-anchor="middle">1</text><path d="M80,178 Q80,130 80,82" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah2)"/><text x="62" y="134" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M60.1902,209.569 C40.9844,240.172 40.9844,159.828 60.1902,190.431" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah2)"/><text x="20" y="204" fill="currentColor" font-size="11" text-anchor="middle">1</text></svg>
<p class="ans">Answer: as in the table; the diagram arrows are labelled with $x$ only (no output).</p></div>

<div class="wex"><p class="lab">Worked example 3 · Circuit with T flip-flops (Moore)</p>
<p class="q">A circuit has T flip-flops $A,B$, input $x$ and output $y$, with $T_A=Bx$, $T_B=x$, $y=AB$. Analyse it.</p>
<p class="sol">Solution</p><ol>
<li>State equations: $A(t+1)=A\oplus Bx$, $B(t+1)=B\oplus x$.</li>
<li>State table:</li></ol>
<div class="tw"><table><tr><th>$A$</th><th>$B$</th><th>$x$</th><th>$T_A$</th><th>$T_B$</th><th>$A(t+1)$</th><th>$B(t+1)$</th><th>$y$</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr></table></div>
<ol start="3"><li>$y=AB$ uses only flip-flop outputs, so this is a <b>Moore</b> machine; the output is written in each circle.</li></ol>
<svg viewBox="0 0 390 260" class="fig" role="img" aria-label="Moore state diagram of the T flip-flop circuit"><defs><marker id="m2ah3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><circle cx="80" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="58" fill="currentColor" font-size="12" text-anchor="middle">00</text><text x="80" y="72" fill="currentColor" font-size="10" text-anchor="middle">y=0</text><circle cx="300" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="58" fill="currentColor" font-size="12" text-anchor="middle">01</text><text x="300" y="72" fill="currentColor" font-size="10" text-anchor="middle">y=0</text><circle cx="300" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="198" fill="currentColor" font-size="12" text-anchor="middle">10</text><text x="300" y="212" fill="currentColor" font-size="10" text-anchor="middle">y=0</text><circle cx="80" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="198" fill="currentColor" font-size="12" text-anchor="middle">11</text><text x="80" y="212" fill="currentColor" font-size="10" text-anchor="middle">y=1</text><path d="M60.1902,69.5692 C40.9844,100.172 40.9844,19.8281 60.1902,50.4308" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah3)"/><text x="20" y="64" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M102,60 Q190,60 278,60" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah3)"/><text x="190" y="75" fill="currentColor" font-size="11" text-anchor="middle">1</text><path d="M319.81,50.4308 C339.016,19.8281 339.016,100.172 319.81,69.5692" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah3)"/><text x="360" y="64" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M300,82 Q300,130 300,178" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah3)"/><text x="289" y="134" fill="currentColor" font-size="11" text-anchor="middle">1</text><path d="M319.81,190.431 C339.016,159.828 339.016,240.172 319.81,209.569" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah3)"/><text x="360" y="204" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M278,200 Q190,200 102,200" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah3)"/><text x="190" y="193" fill="currentColor" font-size="11" text-anchor="middle">1</text><path d="M60.1902,209.569 C40.9844,240.172 40.9844,159.828 60.1902,190.431" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah3)"/><text x="20" y="204" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M80,178 Q80,130 80,82" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah3)"/><text x="91" y="134" fill="currentColor" font-size="11" text-anchor="middle">1</text></svg>
<ol start="4"><li>With $x=0$ the state stays; with $x=1$ it steps $00\to01\to10\to11\to00$. It is a 2-bit binary counter that counts clock pulses while $x=1$, with $y=1$ in state $11$.</li></ol>
<p class="ans">Answer: a Moore 2-bit up counter enabled by $x$, output 1 in state $11$.</p></div>

<h2>Mealy and Moore as block diagrams</h2>
<svg viewBox="0 0 610 295" class="fig" role="img" aria-label="Block diagrams of Mealy and Moore machines; in the Mealy machine the input also feeds the output logic"><text x="300" y="14" font-size="13" text-anchor="middle" class="t-acc">Mealy machine: output = f(state, input)</text><text x="20" y="82" font-size="11" text-anchor="start" class="t-teal">inputs</text><line x1="70" y1="78" x2="110" y2="78" class="s-teal" stroke-width="1.6"/><polygon points="110,78 103,81.2 103,74.8" class="d-teal"/><rect x="110" y="50" width="120" height="56" rx="6" class="s-purple f-purple" stroke-width="1.6"/><text x="170" y="75" font-size="11" text-anchor="middle" class="t-purple">next-state</text><text x="170" y="89" font-size="11" text-anchor="middle" class="t-purple">logic</text><line x1="230" y1="78" x2="280" y2="78" class="s-amber" stroke-width="1.6"/><polygon points="280,78 273,81.2 273,74.8" class="d-amber"/><rect x="280" y="50" width="100" height="56" rx="6" class="s-blue f-blue" stroke-width="1.6"/><text x="330" y="75" font-size="11" text-anchor="middle" class="t-blue">flip-flops</text><text x="330" y="89" font-size="11" text-anchor="middle" class="t-blue">(clocked)</text><line x1="380" y1="78" x2="430" y2="78" class="s-blue" stroke-width="1.6"/><polygon points="430,78 423,81.2 423,74.8" class="d-blue"/><rect x="430" y="50" width="100" height="56" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="480" y="75" font-size="11" text-anchor="middle" class="t-green">output</text><text x="480" y="89" font-size="11" text-anchor="middle" class="t-green">logic</text><line x1="530" y1="78" x2="570" y2="78" class="s-green" stroke-width="1.6"/><polygon points="570,78 563,81.2 563,74.8" class="d-green"/><text x="574" y="82" font-size="11" text-anchor="start" class="t-green">out</text><polyline points="405,78 405,122 170,122 170,106" fill="none" class="s-blue" stroke-width="1.6"/><polygon points="170,106 173.2,113 166.8,113" class="d-blue"/><text x="290" y="136" font-size="10" text-anchor="middle" class="t-blue">present state fed back</text><polyline points="90,78 90,40 480,40 480,50" fill="none" class="s-red" stroke-width="1.6"/><polygon points="480,50 476.9,43 483.1,43" class="d-red"/><text x="470" y="35" font-size="10" text-anchor="end" class="t-red">input goes straight to output logic</text><text x="300" y="164" font-size="13" text-anchor="middle" class="t-acc">Moore machine: output = f(state) only</text><text x="20" y="232" font-size="11" text-anchor="start" class="t-teal">inputs</text><line x1="70" y1="228" x2="110" y2="228" class="s-teal" stroke-width="1.6"/><polygon points="110,228 103,231.2 103,224.8" class="d-teal"/><rect x="110" y="200" width="120" height="56" rx="6" class="s-purple f-purple" stroke-width="1.6"/><text x="170" y="225" font-size="11" text-anchor="middle" class="t-purple">next-state</text><text x="170" y="239" font-size="11" text-anchor="middle" class="t-purple">logic</text><line x1="230" y1="228" x2="280" y2="228" class="s-amber" stroke-width="1.6"/><polygon points="280,228 273,231.2 273,224.8" class="d-amber"/><rect x="280" y="200" width="100" height="56" rx="6" class="s-blue f-blue" stroke-width="1.6"/><text x="330" y="225" font-size="11" text-anchor="middle" class="t-blue">flip-flops</text><text x="330" y="239" font-size="11" text-anchor="middle" class="t-blue">(clocked)</text><line x1="380" y1="228" x2="430" y2="228" class="s-blue" stroke-width="1.6"/><polygon points="430,228 423,231.2 423,224.8" class="d-blue"/><rect x="430" y="200" width="100" height="56" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="480" y="225" font-size="11" text-anchor="middle" class="t-green">output</text><text x="480" y="239" font-size="11" text-anchor="middle" class="t-green">logic</text><line x1="530" y1="228" x2="570" y2="228" class="s-green" stroke-width="1.6"/><polygon points="570,228 563,231.2 563,224.8" class="d-green"/><text x="574" y="232" font-size="11" text-anchor="start" class="t-green">out</text><polyline points="405,228 405,272 170,272 170,256" fill="none" class="s-blue" stroke-width="1.6"/><polygon points="170,256 173.2,263 166.8,263" class="d-blue"/><text x="290" y="286" font-size="10" text-anchor="middle" class="t-blue">present state fed back</text></svg>
<p>The only difference is the <span class="hl-r">red wire</span>: in a Mealy machine the input reaches the output logic directly. That is how you spot the type in a circuit diagram, and it is why a Mealy output can change between clock edges, as the waveform below shows.</p>
<svg viewBox="0 0 542 198" class="fig" role="img" aria-label="Timing diagram of the Mealy circuit of worked example 1 for x = 0,1,1,0,1,0,0,1"><text x="271" y="14" font-size="12" text-anchor="middle" class="t-acc">Worked example 1 circuit: y = (A + B) x′ reacts to x between clock edges</text><line x1="80" y1="18" x2="80" y2="186" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="140" y1="18" x2="140" y2="186" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="200" y1="18" x2="200" y2="186" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="260" y1="18" x2="260" y2="186" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="320" y1="18" x2="320" y2="186" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="380" y1="18" x2="380" y2="186" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="440" y1="18" x2="440" y2="186" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><line x1="500" y1="18" x2="500" y2="186" stroke="currentColor" stroke-dasharray="2 3" stroke-width="0.8" opacity="0.6"/><text x="42" y="41" font-size="12" text-anchor="end" class="t-purple">Clk</text><path d="M50,46 L65,46 L65,46 L80,46 L80,28 L95,28 L95,28 L110,28 L110,46 L125,46 L125,46 L140,46 L140,28 L155,28 L155,28 L170,28 L170,46 L185,46 L185,46 L200,46 L200,28 L215,28 L215,28 L230,28 L230,46 L245,46 L245,46 L260,46 L260,28 L275,28 L275,28 L290,28 L290,46 L305,46 L305,46 L320,46 L320,28 L335,28 L335,28 L350,28 L350,46 L365,46 L365,46 L380,46 L380,28 L395,28 L395,28 L410,28 L410,46 L425,46 L425,46 L440,46 L440,28 L455,28 L455,28 L470,28 L470,46 L485,46 L485,46 L500,46 L500,28 L515,28 L515,28 L530,28" fill="none" class="s-purple" stroke-width="2"/><text x="42" y="75" font-size="12" text-anchor="end" class="t-teal">x</text><path d="M50,80 L65,80 L65,80 L80,80 L80,80 L95,80 L95,80 L110,80 L110,62 L125,62 L125,62 L140,62 L140,62 L155,62 L155,62 L170,62 L170,62 L185,62 L185,62 L200,62 L200,62 L215,62 L215,62 L230,62 L230,80 L245,80 L245,80 L260,80 L260,80 L275,80 L275,80 L290,80 L290,62 L305,62 L305,62 L320,62 L320,62 L335,62 L335,62 L350,62 L350,80 L365,80 L365,80 L380,80 L380,80 L395,80 L395,80 L410,80 L410,80 L425,80 L425,80 L440,80 L440,80 L455,80 L455,80 L470,80 L470,62 L485,62 L485,62 L500,62 L500,62 L515,62 L515,62 L530,62" fill="none" class="s-teal" stroke-width="2"/><text x="42" y="109" font-size="12" text-anchor="end" class="t-blue">A</text><path d="M50,114 L65,114 L65,114 L80,114 L80,114 L95,114 L95,114 L110,114 L110,114 L125,114 L125,114 L140,114 L140,114 L155,114 L155,114 L170,114 L170,114 L185,114 L185,114 L200,114 L200,96 L215,96 L215,96 L230,96 L230,96 L245,96 L245,96 L260,96 L260,114 L275,114 L275,114 L290,114 L290,114 L305,114 L305,114 L320,114 L320,114 L335,114 L335,114 L350,114 L350,114 L365,114 L365,114 L380,114 L380,114 L395,114 L395,114 L410,114 L410,114 L425,114 L425,114 L440,114 L440,114 L455,114 L455,114 L470,114 L470,114 L485,114 L485,114 L500,114 L500,114 L515,114 L515,114 L530,114" fill="none" class="s-blue" stroke-width="2"/><text x="42" y="143" font-size="12" text-anchor="end" class="t-blue">B</text><path d="M50,148 L65,148 L65,148 L80,148 L80,148 L95,148 L95,148 L110,148 L110,148 L125,148 L125,148 L140,148 L140,130 L155,130 L155,130 L170,130 L170,130 L185,130 L185,130 L200,130 L200,130 L215,130 L215,130 L230,130 L230,130 L245,130 L245,130 L260,130 L260,148 L275,148 L275,148 L290,148 L290,148 L305,148 L305,148 L320,148 L320,130 L335,130 L335,130 L350,130 L350,130 L365,130 L365,130 L380,130 L380,148 L395,148 L395,148 L410,148 L410,148 L425,148 L425,148 L440,148 L440,148 L455,148 L455,148 L470,148 L470,148 L485,148 L485,148 L500,148 L500,130 L515,130 L515,130 L530,130" fill="none" class="s-blue" stroke-width="2"/><text x="42" y="177" font-size="12" text-anchor="end" class="t-red">y</text><path d="M50,182 L65,182 L65,182 L80,182 L80,182 L95,182 L95,182 L110,182 L110,182 L125,182 L125,182 L140,182 L140,182 L155,182 L155,182 L170,182 L170,182 L185,182 L185,182 L200,182 L200,182 L215,182 L215,182 L230,182 L230,164 L245,164 L245,164 L260,164 L260,182 L275,182 L275,182 L290,182 L290,182 L305,182 L305,182 L320,182 L320,182 L335,182 L335,182 L350,182 L350,164 L365,164 L365,164 L380,164 L380,182 L395,182 L395,182 L410,182 L410,182 L425,182 L425,182 L440,182 L440,182 L455,182 L455,182 L470,182 L470,182 L485,182 L485,182 L500,182 L500,182 L515,182 L515,182 L530,182" fill="none" class="s-red" stroke-width="2"/></svg>
<p>In clock period 4 the state is $AB=11$. As soon as $x$ falls to 0 (half-way through the period), $y=(A+B)\overline{x}$ becomes 1, before any clock edge. At the next rising edge the state goes to $00$ and $y$ returns to 0. A Moore output would wait for the edge.</p>

<div class="box formula"><p class="t">State equation for each flip-flop type</p>
<p>$$\text{D: }Q^+=D\qquad \text{T: }Q^+=T\oplus Q\qquad \text{JK: }Q^+=J\overline{Q}+\overline{K}Q\qquad \text{SR: }Q^+=S+\overline{R}Q$$
Rows in a long state table $=2^{\,(\text{flip-flops}+\text{inputs})}$; arrows per state $=2^{\,\text{inputs}}$.</p></div>

<div class="wex"><p class="lab">Worked example 4 · Mixed flip-flops (D and T), Moore output</p>
<p class="q">Flip-flop $A$ is a D flip-flop with $D_A=x\oplus B$. Flip-flop $B$ is a T flip-flop with $T_B=A\overline{x}$. The output is $z=A\overline{B}$. Analyse the circuit.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st"><b>Step 1, input and output equations:</b> $D_A=x\oplus B$, $T_B=A\overline{x}$, $z=A\overline{B}$. $z$ uses only flip-flop outputs, so it is a <b>Moore</b> circuit.</div>
<div class="st"><b>Step 2, state equations:</b> $A^+=D_A=x\oplus B$; $B^+=T_B\oplus B=A\overline{x}\oplus B$.</div>
<div class="st"><b>Step 3, state table</b> (evaluate all 8 rows):
<div class="tw"><table><tr><th>$A$</th><th>$B$</th><th>$x$</th><th>$D_A$</th><th>$T_B$</th><th>$A^+$</th><th>$B^+$</th><th>$z$</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td class="y">1</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td class="y">1</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr></table></div></div>
<div class="st"><b>Step 4, check one row:</b> $AB=10$, $x=0$: $D_A=0\oplus0=0$, $T_B=1\cdot1=1$ so $B$ toggles $0\to1$. Next state $01$, as in the table.</div>
<div class="st"><b>Step 5, state diagram:</b> Moore, so each circle holds $AB/z$ and the arrows carry only $x$ (figure below).</div>
</div>
<svg viewBox="0 0 420 300" class="fig" role="img" aria-label="Moore state diagram of worked example 4 with states 00/0, 01/0, 11/0 and 10/1"><text x="210" y="16" font-size="12" text-anchor="middle" class="t-acc">Worked example 4: Moore, state AB / output z</text><circle cx="90" cy="70" r="26" class="s-acc f-acc" stroke-width="2"/><text x="90" y="74" font-size="12" text-anchor="middle" class="t-acc">00/0</text><circle cx="330" cy="70" r="26" class="s-acc f-acc" stroke-width="2"/><text x="330" y="74" font-size="12" text-anchor="middle" class="t-acc">01/0</text><circle cx="330" cy="230" r="26" class="s-acc f-acc" stroke-width="2"/><text x="330" y="234" font-size="12" text-anchor="middle" class="t-acc">11/0</text><circle cx="90" cy="230" r="26" class="s-amber f-amber" stroke-width="2"/><text x="90" y="234" font-size="12" text-anchor="middle" class="t-amber">10/1</text><path d="M67.2,82.5 C50.4,115.1 50.4,24.9 67.2,57.5" fill="none" class="s-teal" stroke-width="1.6"/><polygon points="67.2,57.5 61.2,52.8 66.8,49.9" class="d-teal"/><text x="34" y="74" font-size="11" text-anchor="end" class="t-teal">x=0</text><path d="M96.9,95.1 Q112,150 96.9,204.9" fill="none" class="s-teal" stroke-width="1.6"/><polygon points="96.9,204.9 95.7,197.3 101.8,199" class="d-teal"/><text x="114.4" y="154" font-size="12" text-anchor="middle" class="t-teal">1</text><path d="M336.9,95.1 Q352,150 336.9,204.9" fill="none" class="s-teal" stroke-width="1.6"/><polygon points="336.9,204.9 335.7,197.3 341.8,199" class="d-teal"/><text x="354.4" y="154" font-size="12" text-anchor="middle" class="t-teal">0</text><path d="M352.8,57.5 C369.6,24.9 369.6,115.1 352.8,82.5" fill="none" class="s-teal" stroke-width="1.6"/><polygon points="352.8,82.5 358.8,87.2 353.2,90.1" class="d-teal"/><text x="386" y="74" font-size="11" text-anchor="start" class="t-teal">x=1</text><path d="M304.4,234.7 Q210,252 115.6,234.7" fill="none" class="s-teal" stroke-width="1.6"/><polygon points="115.6,234.7 123,232.9 121.9,239" class="d-teal"/><text x="210" y="257.3" font-size="12" text-anchor="middle" class="t-teal">0</text><path d="M323.1,204.9 Q308,150 323.1,95.1" fill="none" class="s-teal" stroke-width="1.6"/><polygon points="323.1,95.1 324.3,102.7 318.2,101" class="d-teal"/><text x="305.6" y="154" font-size="12" text-anchor="middle" class="t-teal">1</text><path d="M109.2,212.5 Q197.8,131.7 306.4,81" fill="none" class="s-teal" stroke-width="1.6"/><polygon points="306.4,81 301.4,86.8 298.8,81.1" class="d-teal"/><text x="197.3" y="134.9" font-size="12" text-anchor="middle" class="t-teal">0</text><path d="M67.2,242.5 C50.4,275.1 50.4,184.9 67.2,217.5" fill="none" class="s-teal" stroke-width="1.6"/><polygon points="67.2,217.5 61.2,212.8 66.8,209.9" class="d-teal"/><text x="34" y="234" font-size="11" text-anchor="end" class="t-teal">x=1</text></svg>
<p class="ans">Answer: Moore machine; $A^+=x\oplus B$, $B^+=B\oplus A\overline{x}$; $z=1$ only in state $10$.</p></div>

<div class="wex"><p class="lab">Worked example 5 · Running an input sequence through a circuit</p>
<p class="q">Start the circuit of worked example 1 in $AB=00$ and apply $x=0,1,1,0,1,0,0,1$. List the states and outputs.</p>
<p class="sol">Solution</p><ol>
<li>Use the compact table. For each clock: output from (present state, $x$), then move to the next state.</li></ol>
<div class="tw"><table><tr><th>Clock</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr>
<tr><td>Present $AB$</td><td>00</td><td>00</td><td>01</td><td>11</td><td>00</td><td>01</td><td>00</td><td>00</td></tr>
<tr><td>$x$</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>$y$</td><td>0</td><td>0</td><td>0</td><td class="g">1</td><td>0</td><td class="g">1</td><td>0</td><td>0</td></tr>
<tr><td>Next $AB$</td><td>00</td><td>01</td><td>11</td><td>00</td><td>01</td><td>00</td><td>00</td><td>01</td></tr></table></div>
<ol start="2"><li>$y=1$ at clocks 4 and 6, exactly where the input has just gone $1\to0$.</li></ol>
<p class="ans">Answer: $y=0,0,0,1,0,1,0,0$: the circuit detects the pattern "10".</p></div>

<h2>Analysis vs design</h2>
<div class="tw"><table><tr><th class="l"></th><th class="l">Analysis (this lesson)</th><th class="l">Design (next lesson)</th></tr>
<tr><td class="l">Start from</td><td class="l b">a circuit diagram</td><td class="l g">a word description or state diagram</td></tr>
<tr><td class="l">Flip-flop table used</td><td class="l b">characteristic equation / table</td><td class="l g">excitation table</td></tr>
<tr><td class="l">K-maps needed?</td><td class="l b">no (just evaluate)</td><td class="l g">yes, for every flip-flop input</td></tr>
<tr><td class="l">End with</td><td class="l b">state table, state diagram, what it does</td><td class="l g">input equations and logic diagram</td></tr></table></div>

<div class="box tip"><p class="t">Exam tip: never lose the state-table marks</p>
<p>Always add the flip-flop input columns ($J_A,K_A,\dots$ or $T_A,\dots$) to the state table before the next-state columns. Examiners give marks for them, and they let you check each row twice (by the equation and by the flip-flop rule).</p></div>

<div class="box exam"><p class="t">Past-paper link: CAT-1 B1 2025-26 (Q5, 10 marks)</p>
<p>Q5 gave a state diagram and asked to "find the state table" before designing with T flip-flops. Reading a state diagram into a state table (one row per arrow) is the skill practised here; the design half is in the next lesson.</p></div>

<p><b>Try these first</b>, then reveal.</p>
<div class="reveal"><button type="button" class="btn">Show answer: 3 flip-flops and 2 inputs. Rows in the long state table?</button><div hidden><p>$2^{3+2}=32$ rows; each of the 8 states has $2^2=4$ arrows.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: $D_A=x\oplus B$ from $AB=01$ with $x=1$</button><div hidden><p>$A^+=1\oplus1=0$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: is $y=A\overline{B}+x$ Mealy or Moore?</button><div hidden><p>Mealy, because the input $x$ appears in the output equation.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Writing $A(t+1)=J_A$ for a JK flip-flop. Substitute into $J\overline{Q}+\overline{K}Q$, or use the JK rules row by row.</li>
<li>Forgetting the $\oplus$ for T flip-flops: $A(t+1)=T_A\oplus A$, not $T_A$.</li>
<li>For a Mealy circuit, writing the output inside the circle, or computing it from the <b>next</b> state. Mealy outputs use the present state and present input.</li>
<li>Missing arrows. Every state needs one outgoing arrow for each input value: $2^{\text{inputs}}$ arrows per state.</li></ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Analysis steps</div><div class="bk">Input equations, state equations, state table, state diagram, describe the function.</div></div>
<div class="flip"><div class="fr">JK state equation</div><div class="bk">$A^+=J_A\overline{A}+\overline{K_A}A$</div></div>
<div class="flip"><div class="fr">T state equation</div><div class="bk">$A^+=T_A\oplus A$</div></div>
<div class="flip"><div class="fr">Mealy</div><div class="bk">Output = f(state, input); label arrows input/output.</div></div>
<div class="flip"><div class="fr">Moore</div><div class="bk">Output = f(state); write state/output in the circle.</div></div>
<div class="flip"><div class="fr">Rows of a long state table</div><div class="bk">$2^{\,\text{flip-flops}+\text{inputs}}$</div></div>
<div class="flip"><div class="fr">How to spot Mealy in a circuit</div><div class="bk">An input wire goes straight into the output logic.</div></div>
<div class="flip"><div class="fr">Mealy output timing</div><div class="bk">Can change as soon as an input changes, between clock edges.</div></div>
</div>
`,
  quiz: [
    {q: 'For a T flip-flop A with input T_A, the state equation is', o: [String.raw`$A(t+1)=T_A$`, String.raw`$A(t+1)=T_A\oplus A$`, String.raw`$A(t+1)=T_A A$`, String.raw`$A(t+1)=\overline{T_A}$`], a: 1, w: 'A T flip-flop complements when T = 1.'},
    {q: 'In a Moore machine the output depends on', o: ['inputs only', 'present state only', 'present state and inputs', 'next state and inputs'], a: 1, w: 'Moore outputs are functions of the state alone.'},
    {q: 'A circuit has output z = A B x. It is a', o: ['Moore machine', 'Mealy machine', 'combinational circuit', 'asynchronous circuit'], a: 1, w: 'The output uses the input x directly, so it is Mealy.'},
    {q: 'A sequential circuit with 2 flip-flops and 1 input has how many arrows in its state diagram?', o: ['4', '6', '8', '16'], a: 2, w: 'Four states, each with two arrows (x = 0 and x = 1).'},
    {q: String.raw`For JK flip-flop $A$ with $J_A=1$, $K_A=1$, if $A=1$ now then $A(t+1)=$`, o: ['1', '0', 'X', 'unchanged'], a: 1, w: 'J = K = 1 toggles.'},
    {q: 'In a Mealy state diagram, an arrow labelled 1/0 means', o: ['state 1 has output 0', 'input 1 gives output 0 on this transition', 'go from state 1 to state 0', 'input 0 gives output 1'], a: 1, w: 'Mealy arrows are labelled input/output.'},
    {q: String.raw`With D flip-flops $D_A=Ax+Bx$, $D_B=\overline{A}x$, from state $AB=01$ with $x=1$ the next state is`, o: ['00', '01', '10', '11'], a: 3, w: 'D_A = 0 + 1 = 1, D_B = 1 x 1 = 1.'},
    {q: 'In a Mealy circuit the output can change', o: ['whenever an input changes, even between clock edges', 'only at the active clock edge', 'only when the state changes', 'never while the clock is high'], a: 0, w: 'Mealy outputs depend directly on the inputs, so an input change shows up after a gate delay. Changing only at clock edges (with the state) is Moore behaviour.'},
    {q: String.raw`In worked example 4 ($D_A=x\oplus B$, $T_B=A\overline{x}$), state $AB=10$ with $x=0$ goes to`, o: ['01', '10', '11', '00'], a: 0, w: 'D_A = 0 XOR 0 = 0, and T_B = 1 so B toggles 0 to 1: next state 01. 10 would mean nothing changed; 11 forgets that A takes D_A = 0.'},
    {q: 'A circuit has 3 flip-flops and 2 inputs. Its long-form state table has how many rows?', o: ['32', '8', '16', '64'], a: 0, w: 'One row per combination of 3 state bits and 2 input bits: 2^5 = 32. 8 counts only the states; 16 and 64 use the wrong exponent.'},
    {q: 'For an SR flip-flop A in an analysis problem, the state equation is', o: [String.raw`$A^+=S_A+\overline{R_A}A$`, String.raw`$A^+=S_A\overline{A}+R_AA$`, String.raw`$A^+=S_A\oplus R_A$`, String.raw`$A^+=S_A$`], a: 0, w: 'Substitute into the SR characteristic equation S + R-bar Q (valid while S_A R_A = 0). The second option has the wrong form, and the others ignore the hold behaviour.'},
    {q: 'A compact state table for a circuit with one input x has, for each present state,', o: ['two next-state columns (x = 0 and x = 1)', 'one next-state column', 'four next-state columns', 'no output columns'], a: 0, w: 'Compact form puts one column per input value: 2^1 = 2. Four columns would be for two inputs; Mealy circuits also get one output column per input value.'},
    {q: 'The circuit of worked example 1 starts at 00 and receives x = 1 then x = 0. The outputs y are', o: ['0, 1', '0, 0', '1, 0', '1, 1'], a: 0, w: 'First clock: state 00, x = 1, y = (0+0)·0 = 0, next 01. Second: state 01, x = 0, y = (0+1)·1 = 1. The circuit flags a 1 followed by a 0.'},
    {q: 'Which statement about a Moore output is true?', o: ['It stays constant for the whole clock period', 'It is always 0 in the reset state', 'It needs more flip-flops than a Mealy output for every problem', 'It depends on the present input'], a: 0, w: 'A Moore output depends on the state only, and the state changes only at clock edges. It need not be 0 at reset, and it often (not always) needs an extra state. Dependence on the input is Mealy.'},
    {q: String.raw`For JK flip-flop $A$ with $J_A=B\overline{x}$ and $K_A=\overline{B}x$, the simplified state equation is`, o: [String.raw`$A^+=AB+A\overline{x}+B\overline{x}$`, String.raw`$A^+=B\overline{x}$`, String.raw`$A^+=A\oplus B$`, String.raw`$A^+=\overline{A}B\overline{x}$`], a: 0, w: 'A+ = J A-bar + K-bar A = A-bar B x-bar + A(B + x-bar) = minterms 2, 4, 6, 7, which simplify to AB + Ax-bar + Bx-bar. Writing A+ = J_A ignores the K input and the hold case.'}
  ],
  exam: [
    {q: 'A sequential circuit has two JK flip-flops A and B and one input x. The flip-flop inputs are J_A = x, K_A = B, J_B = x, K_B = A-bar. Derive the state equations, the state table and the state diagram.', m: 10, ans: String.raw`<ol>
<li>Input equations: $J_A=x$, $K_A=B$, $J_B=x$, $K_B=\overline{A}$. (1 mark)</li>
<li>State equations: $A(t+1)=x\overline{A}+\overline{B}A$; $B(t+1)=x\overline{B}+AB$. (3 marks)</li>
<li>State table (3 marks):</li></ol>
<div class="tw"><table><tr><th>$A$</th><th>$B$</th><th>$x$</th><th>$J_A$</th><th>$K_A$</th><th>$J_B$</th><th>$K_B$</th><th>$A(t+1)$</th><th>$B(t+1)$</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr></table></div>
<ol start="4"><li>Check: $AB=11$, $x=0$: $J_A=0,K_A=1$ reset $A=0$; $J_B=0,K_B=0$ hold $B=1$. Next $01$. Matches the equations: $A^+=0+0=0$, $B^+=0+1=1$.</li>
<li>State diagram (3 marks): arrows labelled with $x$; $11$ goes to $01$ for both values of $x$.</li></ol>
<svg viewBox="0 0 390 260" class="fig" role="img" aria-label="State diagram for the JK analysis exam question"><defs><marker id="m2ah9" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><circle cx="80" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="64" fill="currentColor" font-size="12" text-anchor="middle">00</text><circle cx="300" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="64" fill="currentColor" font-size="12" text-anchor="middle">01</text><circle cx="300" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="204" fill="currentColor" font-size="12" text-anchor="middle">11</text><circle cx="80" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="204" fill="currentColor" font-size="12" text-anchor="middle">10</text><path d="M60.1902,69.5692 C40.9844,100.172 40.9844,19.8281 60.1902,50.4308" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah9)"/><text x="20" y="64" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M98.5606,71.8113 Q190,130 281.439,188.189" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah9)"/><text x="170" y="122" fill="currentColor" font-size="11" text-anchor="middle">1</text><path d="M278,60 Q190,60 102,60" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah9)"/><text x="190" y="53" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M281.439,71.8113 Q190,130 98.5606,188.189" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah9)"/><text x="222" y="150" fill="currentColor" font-size="11" text-anchor="middle">1</text><path d="M60.1902,209.569 C40.9844,240.172 40.9844,159.828 60.1902,190.431" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah9)"/><text x="20" y="204" fill="currentColor" font-size="11" text-anchor="middle">0</text><path d="M102,200 Q190,200 278,200" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah9)"/><text x="190" y="215" fill="currentColor" font-size="11" text-anchor="middle">1</text><path d="M300,178 Q300,130 300,82" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah9)"/><text x="311" y="134" fill="currentColor" font-size="11" text-anchor="middle">0, 1</text></svg>`},
    {q: 'A sequential circuit with D flip-flops A, B, input x and output z has D_A = Bx + A x-bar, D_B = A-bar x + B x-bar, z = A B-bar x. (a) Is it a Mealy or a Moore circuit? (b) Obtain the state table and state diagram.', m: 10, ans: String.raw`<ol>
<li>(a) $z$ depends directly on the input $x$, so it is a <b>Mealy</b> circuit. (1 mark)</li>
<li>State equations: $A(t+1)=Bx+A\overline{x}$, $B(t+1)=\overline{A}x+B\overline{x}$. (2 marks)</li>
<li>(b) State table (4 marks):</li></ol>
<div class="tw"><table><tr><th>Present $AB$</th><th>Next ($x=0$)</th><th>Next ($x=1$)</th><th>$z$ ($x=0$)</th><th>$z$ ($x=1$)</th></tr><tr><td>00</td><td>00</td><td>01</td><td>0</td><td>0</td></tr><tr><td>01</td><td>01</td><td>11</td><td>0</td><td>0</td></tr><tr><td>10</td><td>10</td><td>00</td><td>0</td><td>1</td></tr><tr><td>11</td><td>11</td><td>10</td><td>0</td><td>0</td></tr></table></div>
<ol start="4"><li>State diagram (3 marks), arrows labelled $x/z$:</li></ol>
<svg viewBox="0 0 390 260" class="fig" role="img" aria-label="State diagram for the D analysis exam question"><defs><marker id="m2ah10" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><circle cx="80" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="64" fill="currentColor" font-size="12" text-anchor="middle">00</text><circle cx="300" cy="60" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="64" fill="currentColor" font-size="12" text-anchor="middle">01</text><circle cx="300" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="300" y="204" fill="currentColor" font-size="12" text-anchor="middle">11</text><circle cx="80" cy="200" r="22" class="s-acc f-acc" stroke="currentColor" fill="none" stroke-width="1.4"/><text x="80" y="204" fill="currentColor" font-size="12" text-anchor="middle">10</text><path d="M60.1902,69.5692 C40.9844,100.172 40.9844,19.8281 60.1902,50.4308" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah10)"/><text x="20" y="64" fill="currentColor" font-size="11" text-anchor="middle">0/0</text><path d="M102,60 Q190,60 278,60" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah10)"/><text x="190" y="75" fill="currentColor" font-size="11" text-anchor="middle">1/0</text><path d="M319.81,50.4308 C339.016,19.8281 339.016,100.172 319.81,69.5692" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah10)"/><text x="360" y="64" fill="currentColor" font-size="11" text-anchor="middle">0/0</text><path d="M300,82 Q300,130 300,178" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah10)"/><text x="289" y="134" fill="currentColor" font-size="11" text-anchor="middle">1/0</text><path d="M278,200 Q190,200 102,200" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah10)"/><text x="190" y="193" fill="currentColor" font-size="11" text-anchor="middle">1/0</text><path d="M319.81,190.431 C339.016,159.828 339.016,240.172 319.81,209.569" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah10)"/><text x="360" y="204" fill="currentColor" font-size="11" text-anchor="middle">0/0</text><path d="M60.1902,209.569 C40.9844,240.172 40.9844,159.828 60.1902,190.431" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah10)"/><text x="20" y="204" fill="currentColor" font-size="11" text-anchor="middle">0/0</text><path d="M80,178 Q80,130 80,82" stroke="currentColor" fill="none" stroke-width="1.3" marker-end="url(#m2ah10)"/><text x="91" y="134" fill="currentColor" font-size="11" text-anchor="middle">1/1</text></svg>
<ol start="5"><li>Note: with $x=0$ every state holds; $x=1$ moves $00\to01\to11\to10\to00$, and $z=1$ on the step from $10$ to $00$.</li></ol>`},
    {q: 'Compare Mealy and Moore models of sequential circuits. Draw the general block diagram of each.', m: 5, ans: String.raw`<ol>
<li>Block diagrams: both have next-state logic feeding flip-flops, with the flip-flop outputs fed back to the next-state logic. Mealy: the output logic takes the flip-flop outputs <b>and</b> the inputs. Moore: the output logic takes only the flip-flop outputs.</li>
<li>Differences: Mealy output depends on state and input, Moore on state only. Mealy labels arrows input/output; Moore labels states state/output. Mealy outputs can change when an input changes (asynchronously, and may glitch); Moore outputs change only after a clock edge. A Mealy machine usually needs fewer states and responds one clock earlier; a Moore machine is easier to make glitch-free.</li></ol>`},
    {q: 'A sequential circuit has a T flip-flop A and a JK flip-flop B, input x and output y, with T_A = Bx, J_B = x-bar, K_B = A and y = ABx. (a) Is it Mealy or Moore? (b) Derive the state equations. (c) Obtain the state table and draw the state diagram.', m: 10, ans: String.raw`<ol>
<li>(a) $y$ contains the input $x$, so it is a <b>Mealy</b> circuit. (1 mark)</li>
<li>(b) $A^+=T_A\oplus A=A\oplus Bx$; $B^+=J_B\overline{B}+\overline{K_B}B=\overline{x}\,\overline{B}+\overline{A}B$. (3 marks)</li>
<li>(c) State table (4 marks):</li></ol>
<div class="tw"><table><tr><th>$A$</th><th>$B$</th><th>$x$</th><th>$T_A$</th><th>$J_B$</th><th>$K_B$</th><th>$A^+$</th><th>$B^+$</th><th>$y$</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td class="g">1</td></tr></table></div>
<ol start="4"><li>State diagram (2 marks), arrows labelled $x/y$: $00\xrightarrow{0/0}01$, $00\xrightarrow{1/0}00$; $01\xrightarrow{0/0}01$, $01\xrightarrow{1/0}11$; $10\xrightarrow{0/0}11$, $10\xrightarrow{1/0}10$; $11\xrightarrow{0/0}10$, $11\xrightarrow{1/1}00$.</li></ol>`},
    {q: 'For the circuit with D_A = Bx + A x-bar, D_B = A-bar x + B x-bar and z = A B-bar x, start in state AB = 00 and apply the input sequence x = 1, 1, 1, 1, 0, 1. Tabulate the present state, next state and output for each clock.', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Clock</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>Present $AB$</td><td>00</td><td>01</td><td>11</td><td>10</td><td>00</td><td>00</td></tr>
<tr><td>$x$</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>Next $AB$</td><td>01</td><td>11</td><td>10</td><td>00</td><td>00</td><td>01</td></tr>
<tr><td>$z$</td><td>0</td><td>0</td><td>0</td><td class="g">1</td><td>0</td><td>0</td></tr></table></div>
<p>With $x=1$ the circuit counts $00\to01\to11\to10\to00$ (Gray order) and $z=1$ on the step that completes the cycle; $x=0$ holds the state. 1 mark per correct column pair, approximately.</p>`},
    {q: 'A JK flip-flop A has J_A = B x-bar and K_A = B-bar x. Derive and simplify its state equation.', m: 4, ans: String.raw`<ol>
<li>$A^+=J_A\overline{A}+\overline{K_A}A=\overline{A}B\overline{x}+\overline{(\overline{B}x)}A=\overline{A}B\overline{x}+A(B+\overline{x})$. (2 marks)</li>
<li>Minterms over $ABx$: $\overline{A}B\overline{x}=m_2$; $AB=m_6,m_7$; $A\overline{x}=m_4,m_6$. So $A^+=\sum m(2,4,6,7)$. (1 mark)</li>
<li>K-map: $m_6,m_7$ give $AB$; $m_4,m_6$ give $A\overline{x}$; $m_2,m_6$ give $B\overline{x}$. $A^+=AB+A\overline{x}+B\overline{x}$. (1 mark)</li></ol>`},
    {q: 'Define state table and state diagram. How many rows does the state table of a circuit with n flip-flops and m inputs have?', m: 2, ans: String.raw`<p>State table: lists, for every present state and input combination, the next state and the output. State diagram: the same information as a graph, one circle per state and one labelled arrow per transition. (1 mark) Rows in the long form: $2^{n+m}$. (1 mark)</p>`}
  ]
});

