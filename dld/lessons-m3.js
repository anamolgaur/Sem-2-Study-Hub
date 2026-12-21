/* BAITE101 Module 3: Computer organization (Hamacher, Vranesic, Zaky, 5th ed., chapters 1 and 2) */

COURSE.lessons.push({
  id: 'm3-1',
  mod: 3,
  title: 'Functional units, operational concepts and bus structures',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">A computer is five blocks (input, memory, ALU, control, output) joined by wires called buses. This lesson shows what each block does, which registers sit inside the processor, and walks through exactly how one instruction is fetched and executed.</p>

<div class="box def"><p class="t">What is a computer? (from your slides)</p>
<p>A computer is a fast electronic calculating machine that <b>accepts</b> digitised input, <b>processes</b> it according to a list of internally stored instructions (a <b>program</b>), and <b>produces</b> output. Instructions say what to do; <b>data</b> are the operands the instructions work on (numbers or encoded characters), all stored as bits.</p></div>

<h2>Computer types</h2>
<p>Your slides open with the kinds of computer in use. Hamacher (5th ed.) groups them by size, cost and purpose:</p>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">What it is</th><th class="l">Examples</th></tr>
<tr><td class="l b">Embedded computers</td><td class="l">Built into a larger product to control it; the user does not see a "computer". Cheap, low power, one fixed job</td><td class="l">Washing machine, car engine control, camera, drone flight controller</td></tr>
<tr><td class="l g">Personal computers</td><td class="l">General-purpose machines for one user: desktops, workstations (more powerful, for engineering and graphics) and portable notebooks</td><td class="l">Laptop, desktop, CAD workstation</td></tr>
<tr><td class="l y">Servers and enterprise systems</td><td class="l">Large machines shared by many users over a network; hold big databases and handle many requests</td><td class="l">Bank servers, mainframes, web servers</td></tr>
<tr><td class="l p">Supercomputers and grid computers</td><td class="l">The fastest machines, for large numerical calculations; grid computing joins many networked computers into one large resource</td><td class="l">Weather forecasting, aircraft design, scientific simulation</td></tr>
</table></div>
<p>Older lists (4th ed. and many slides) name the same family as <b>desktop</b>, <b>notebook</b>, <b>workstation</b>, <b>enterprise system / server</b> and <b>supercomputer</b>. In a 2-mark answer, name the type, one line on what it does and one example.</p>

<h2>The five functional units</h2>
<svg viewBox="0 0 460 240" class="fig" role="img" aria-label="Block diagram of the five functional units: input and output connect to memory and processor; the processor contains the ALU and the control unit, which sends control signals to every unit">
<defs><marker id="m31a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="20" width="90" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="55" y="45" font-size="13" text-anchor="middle" class="t-blue">Input</text>
<rect x="10" y="170" width="90" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="55" y="195" font-size="13" text-anchor="middle" class="t-green">Output</text>
<rect x="175" y="20" width="120" height="40" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="235" y="38" font-size="13" text-anchor="middle" class="t-purple">Memory</text><text x="235" y="53" font-size="10" text-anchor="middle" class="t-mute">programs + data</text>
<rect x="150" y="95" width="300" height="130" rx="8" class="s-acc" fill="none" stroke-width="2" stroke-dasharray="6 4"/><text x="300" y="112" font-size="12" text-anchor="middle" class="t-acc">Processor (CPU)</text>
<rect x="170" y="125" width="115" height="55" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="227" y="150" font-size="13" text-anchor="middle" class="t-amber">ALU</text><text x="227" y="166" font-size="10" text-anchor="middle" class="t-mute">+ registers</text>
<rect x="315" y="125" width="115" height="55" rx="6" class="s-red f-red" stroke-width="2"/><text x="372" y="150" font-size="13" text-anchor="middle" class="t-red">Control</text><text x="372" y="166" font-size="10" text-anchor="middle" class="t-mute">timing signals</text>
<line x1="100" y1="40" x2="173" y2="40" stroke="currentColor" stroke-width="1.5" marker-end="url(#m31a)"/>
<line x1="100" y1="55" x2="168" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#m31a)"/>
<line x1="227" y1="62" x2="227" y2="123" stroke="currentColor" stroke-width="1.5" marker-start="url(#m31a)" marker-end="url(#m31a)"/>
<line x1="170" y1="175" x2="102" y2="190" stroke="currentColor" stroke-width="1.5" marker-end="url(#m31a)"/>
<line x1="285" y1="152" x2="313" y2="152" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
<line x1="372" y1="123" x2="372" y2="40" class="s-red" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="372" y1="40" x2="297" y2="40" class="s-red" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#m31a)"/>
<text x="366" y="85" font-size="10" text-anchor="end" class="t-red">control signals</text>
<text x="10" y="235" font-size="10" class="t-mute">solid = data and instructions, dashed = control</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Unit</th><th class="l">Job</th><th class="l">Examples</th></tr>
<tr><td class="l b">Input</td><td class="l">Accepts coded information from people or other machines, converts it to binary and passes it to memory or the processor</td><td class="l">Keyboard, mouse, microphone, network card</td></tr>
<tr><td class="l p">Memory</td><td class="l">Stores programs and data. <b>Primary</b> memory is fast semiconductor storage organised as words; <b>secondary</b> memory (disk, SSD) is larger, slower and cheaper</td><td class="l">RAM, cache, disk</td></tr>
<tr><td class="l y">ALU</td><td class="l">Performs arithmetic and logic operations on operands held in processor registers</td><td class="l">Add, compare, AND, shift</td></tr>
<tr><td class="l r">Control</td><td class="l">Coordinates everything: instructions say <b>what</b> happens, the control unit's timing signals say <b>when</b></td><td class="l">Generates Read, Write, ALU-function signals</td></tr>
<tr><td class="l g">Output</td><td class="l">Converts processed binary results into a form the outside world can use</td><td class="l">Display, printer, speaker</td></tr>
</table></div>
<p>The ALU and control unit together (with the registers) form the <b>processor</b> (CPU). Input and output units together are called the <b>I/O</b> unit.</p>
<div class="box def"><p class="t">Stored-program concept</p>
<p>Instructions and data are both kept in the same memory as binary words. The processor fetches instructions one at a time from memory and executes them. Changing the program only means changing memory contents, not rewiring.</p></div>

<h2>Memory terms you must know</h2>
<ul>
<li><b>Word</b>: the group of $n$ bits the memory stores or retrieves in one basic operation. The number of bits is the <b>word length</b>, typically 16 to 64 bits.</li>
<li><b>Address</b>: each word location has a distinct number, its address.</li>
<li><b>Random access memory (RAM)</b>: any location can be reached in the same short, fixed time, whatever its address.</li>
<li><b>Memory access time</b>: time to access one word. <b>Cache</b> is a small, fast RAM tightly coupled to the processor; <b>main memory</b> is larger and slower.</li>
</ul>
<div class="box formula"><p class="t">Formula: address space and capacity</p>
<p>With $k$ address bits there are $2^k$ addressable locations. Capacity $= 2^k \times (\text{bits per location})$.</p>
<p>Byte-addressable: words $= 2^k / (\text{bytes per word})$.</p></div>
<div class="tw"><table>
<tr><th class="l">Level</th><th>Speed</th><th>Size</th><th>Cost per bit</th></tr>
<tr><td class="l">Processor registers</td><td class="g">fastest</td><td class="r">tiny</td><td class="r">highest</td></tr>
<tr><td class="l">Cache (primary)</td><td class="g">very fast</td><td class="y">small</td><td class="y">high</td></tr>
<tr><td class="l">Main memory (primary)</td><td class="y">fast</td><td class="y">medium</td><td class="y">medium</td></tr>
<tr><td class="l">Secondary (disk, SSD, optical)</td><td class="r">slow</td><td class="g">huge</td><td class="g">lowest</td></tr>
</table></div>
<p>Your slides' rule: lower access time means higher cost, which is why a computer uses a few fast levels and one big slow level.</p>

<h2>Basic operational concepts</h2>
<p>Inside the processor are some special registers plus general-purpose registers $R_0$ to $R_{n-1}$:</p>
<div class="tw"><table>
<tr><th>Register</th><th class="l">Holds</th></tr>
<tr><td class="b">PC</td><td class="l">Program counter: the <b>address of the next instruction</b> to fetch</td></tr>
<tr><td class="b">IR</td><td class="l">Instruction register: the instruction currently being executed; its output drives the control circuits</td></tr>
<tr><td class="g">MAR</td><td class="l">Memory address register: the address of the location to be accessed</td></tr>
<tr><td class="g">MDR</td><td class="l">Memory data register: the data being written to or read from memory</td></tr>
<tr><td class="y">$R_0 \dots R_{n-1}$</td><td class="l">General-purpose registers for operands and results (faster than cache)</td></tr>
</table></div>
<svg viewBox="0 0 460 230" class="fig" role="img" aria-label="Connection between processor and memory: MAR drives the address lines and MDR the data lines; inside the processor are PC, IR, control, general-purpose registers and the ALU on an internal path">
<defs><marker id="m31b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="25" width="85" height="180" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="52" y="110" font-size="13" text-anchor="middle" class="t-purple">Memory</text><text x="52" y="127" font-size="10" text-anchor="middle" class="t-mute">words</text>
<rect x="135" y="10" width="315" height="210" rx="8" class="s-acc" fill="none" stroke-width="2" stroke-dasharray="6 4"/><text x="440" y="26" font-size="11" text-anchor="end" class="t-acc">Processor</text>
<rect x="150" y="40" width="64" height="30" rx="4" class="s-teal f-teal" stroke-width="2"/><text x="182" y="60" font-size="12" text-anchor="middle" class="t-teal">MAR</text>
<rect x="150" y="160" width="64" height="30" rx="4" class="s-teal f-teal" stroke-width="2"/><text x="182" y="180" font-size="12" text-anchor="middle" class="t-teal">MDR</text>
<line x1="150" y1="55" x2="97" y2="55" stroke="currentColor" stroke-width="1.5" marker-end="url(#m31b)"/><text x="122" y="48" font-size="9" text-anchor="middle" class="t-mute">address</text>
<line x1="148" y1="175" x2="97" y2="175" stroke="currentColor" stroke-width="1.5" marker-start="url(#m31b)" marker-end="url(#m31b)"/><text x="122" y="168" font-size="9" text-anchor="middle" class="t-mute">data</text>
<line x1="97" y1="115" x2="148" y2="115" class="s-red" stroke-width="1.5" stroke-dasharray="4 3"/><text x="122" y="108" font-size="9" text-anchor="middle" class="t-red">R / W</text>
<rect x="150" y="100" width="64" height="30" rx="4" class="s-red f-red" stroke-width="2"/><text x="182" y="120" font-size="11" text-anchor="middle" class="t-red">Control</text>
<line x1="232" y1="35" x2="232" y2="205" class="s-gray" stroke-width="4"/><text x="240" y="214" font-size="9" class="t-mute">internal path</text>
<line x1="214" y1="55" x2="232" y2="55" stroke="currentColor"/><line x1="214" y1="175" x2="232" y2="175" stroke="currentColor"/><line x1="214" y1="115" x2="232" y2="115" stroke="currentColor"/>
<rect x="255" y="40" width="64" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="287" y="60" font-size="12" text-anchor="middle" class="t-blue">PC</text>
<rect x="255" y="85" width="64" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="287" y="105" font-size="12" text-anchor="middle" class="t-blue">IR</text>
<line x1="232" y1="55" x2="255" y2="55" stroke="currentColor"/><line x1="232" y1="100" x2="255" y2="100" stroke="currentColor"/>
<rect x="340" y="40" width="95" height="80" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="387" y="62" font-size="12" text-anchor="middle" class="t-amber">R0</text><text x="387" y="82" font-size="12" text-anchor="middle" class="t-amber">R1 ...</text><text x="387" y="102" font-size="12" text-anchor="middle" class="t-amber">R(n-1)</text>
<rect x="340" y="145" width="95" height="45" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="387" y="172" font-size="13" text-anchor="middle" class="t-amber">ALU</text>
<line x1="232" y1="130" x2="340" y2="130" stroke="currentColor"/><line x1="387" y1="120" x2="387" y2="145" stroke="currentColor" marker-start="url(#m31b)" marker-end="url(#m31b)"/>
<line x1="232" y1="168" x2="340" y2="168" stroke="currentColor"/>
</svg>

<h3>Typical operating steps (from your slides)</h3>
<ol>
<li>The program is placed in memory (through an input device); PC is set to the first instruction.</li>
<li>$MAR \leftarrow [PC]$; a <b>Read</b> signal goes to memory; the instruction arrives in MDR; $IR \leftarrow [MDR]$.</li>
<li>Decode. Operands come from registers, or from memory (address to MAR, Read, MDR to ALU).</li>
<li>The ALU performs the operation; the result goes to a register, or to memory (address to MAR, result to MDR, <b>Write</b>).</li>
<li>During all this the PC is incremented to point at the next instruction.</li>
</ol>

<h3>Executing Add LOCA, R0</h3>
<p>In Hamacher's notation the <b>destination is written last</b>: <code>Add LOCA, R0</code> means $R0 \leftarrow [LOCA] + [R0]$. Square brackets mean "contents of".</p>
<p>Click through a trace with real numbers. The instruction is at address 1000 (4-byte instructions), LOCA = 2000, memory holds M[2000] = 25 and R0 = 17 at the start.</p>
<div class="steps">
<div class="st"><b>Step 1 (fetch).</b> $MAR \leftarrow [PC] = 1000$. Control sends <b>Read</b>. <span class="tag blue">PC = 1000</span> <span class="tag green">MAR = 1000</span></div>
<div class="st"><b>Step 2 (fetch).</b> Memory puts the instruction word in MDR. $IR \leftarrow [MDR]$ = "Add LOCA, R0". $PC \leftarrow [PC] + 4 = 1004$. <span class="tag blue">PC = 1004</span> <span class="tag blue">IR = Add 2000, R0</span></div>
<div class="st"><b>Step 3 (decode).</b> Control reads IR: the operation is Add, one operand is in memory at 2000, the other and the destination is R0.</div>
<div class="st"><b>Step 4 (operand fetch).</b> $MAR \leftarrow 2000$; Read; $MDR \leftarrow M[2000] = 25$. <span class="tag green">MAR = 2000</span> <span class="tag green">MDR = 25</span></div>
<div class="st"><b>Step 5 (execute).</b> ALU adds $[MDR] + [R0] = 25 + 17 = 42$; the result is written into R0. <span class="tag amber">R0 = 42</span></div>
<div class="st"><b>Step 6 (done).</b> Memory is unchanged (M[2000] is still 25). PC already holds 1004, so the next fetch starts there. Two memory reads were needed: one for the instruction, one for the operand.</div>
</div>
<div class="box"><p class="t">Fetch phase and execute phase</p>
<p>Steps 1 and 2 are the <b>fetch phase</b> (same for every instruction); steps 3 to 5 are the <b>execute phase</b> (depends on the instruction). Every instruction repeats this cycle.</p></div>
<p>If an instruction stores a result in memory, the address goes to MAR, the data to MDR, and control sends <b>Write</b>.</p>
<h3>Interrupts, briefly</h3>
<p>A device that needs attention sends an <b>interrupt request</b>. The processor finishes the current instruction, saves its state (PC and status), runs an <b>interrupt-service routine</b>, then restores the state and resumes. Details are in Module 4.</p>

<div class="reveal"><button type="button" class="btn">Try it first: how many memory accesses does Add R1, R2, R3 need?</button><div hidden><p>Only <b>one</b>: the instruction fetch. All three operands are registers, so the execute phase never touches memory. Compare <code>Add LOCA, R0</code> (two reads) and <code>Add LOCA, LOCB</code> on a memory-to-memory machine (instruction fetch, two operand reads and one write = four accesses, more if the addresses need extra instruction words).</p></div></div>

<h2>Bus structures</h2>
<div class="box def"><p class="t">Bus</p>
<p>A <b>bus</b> is a group of parallel wires shared by the units; each wire carries one bit. A bus has <b>address</b> lines, <b>data</b> lines (as many as the word length, per your slides) and <b>control</b> lines (Read, Write, timing, bus requests). Only one pair of units can use a bus at a time.</p></div>
<svg viewBox="0 0 460 130" class="fig" role="img" aria-label="Single bus with input, output, memory and processor attached; the bus carries address, data and control lines">
<rect x="20" y="66" width="420" height="10" rx="3" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="30" y="12" width="85" height="32" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="72" y="33" font-size="12" text-anchor="middle" class="t-blue">Input</text>
<rect x="135" y="12" width="85" height="32" rx="5" class="s-green f-green" stroke-width="2"/><text x="177" y="33" font-size="12" text-anchor="middle" class="t-green">Output</text>
<rect x="240" y="12" width="85" height="32" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="282" y="33" font-size="12" text-anchor="middle" class="t-purple">Memory</text>
<rect x="345" y="12" width="85" height="32" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="387" y="33" font-size="12" text-anchor="middle" class="t-amber">Processor</text>
<line x1="72" y1="44" x2="72" y2="66" stroke="currentColor" stroke-width="2"/><line x1="177" y1="44" x2="177" y2="66" stroke="currentColor" stroke-width="2"/><line x1="282" y1="44" x2="282" y2="66" stroke="currentColor" stroke-width="2"/><line x1="387" y1="44" x2="387" y2="66" stroke="currentColor" stroke-width="2"/>
<text x="230" y="98" font-size="11" text-anchor="middle" class="t-acc">single bus = address + data + control lines</text>
<text x="230" y="116" font-size="10" text-anchor="middle" class="t-mute">one transfer at a time; cheap and easy to extend</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Single-bus structure</th><th class="l">Multiple-bus structure</th></tr>
<tr><td class="l">All units share one bus</td><td class="l">Two or more buses (for example a processor-memory bus and an I/O bus)</td></tr>
<tr><td class="l r">Only one transfer at a time</td><td class="l g">Several transfers can happen in parallel (more concurrency)</td></tr>
<tr><td class="l g">Low cost, simple, flexible for attaching devices</td><td class="l r">Higher cost and complexity</td></tr>
<tr><td class="l r">Slow devices hold up fast ones</td><td class="l g">Higher performance</td></tr>
</table></div>
<p><b>Speed mismatch (your slides: drawbacks of the single bus).</b> Devices on one bus run at very different speeds: printers and keyboards are slow, disks faster, memory and processor fastest. Fixes:</p>
<div class="cards"><div class="card2 blue"><b>Buffer registers</b>Each device interface holds data during a transfer. The processor fills a printer's buffer at bus speed and moves on; the printer drains it slowly.</div>
<div class="card2 green"><b>Two-bus structure</b>A high-performance bus for processor and memory, a low-performance bus for slow devices, and a <b>bridge</b> between them.</div>
<div class="card2 amber"><b>Bus arbitration</b>Control lines decide which unit gets the bus when several request it at once.</div></div>
<svg viewBox="0 0 460 140" class="fig" role="img" aria-label="Two-bus structure: processor and memory on a high-speed bus, a bridge connecting to a slow I/O bus with printer and keyboard">
<rect x="20" y="42" width="250" height="8" rx="3" class="s-green f-green" stroke-width="1.5"/>
<rect x="200" y="106" width="250" height="8" rx="3" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="30" y="6" width="85" height="26" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="72" y="24" font-size="11" text-anchor="middle" class="t-amber">Processor</text>
<rect x="135" y="6" width="75" height="26" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="172" y="24" font-size="11" text-anchor="middle" class="t-purple">Memory</text>
<line x1="72" y1="32" x2="72" y2="42" stroke="currentColor" stroke-width="2"/><line x1="172" y1="32" x2="172" y2="42" stroke="currentColor" stroke-width="2"/>
<rect x="205" y="64" width="62" height="28" rx="5" class="s-red f-red" stroke-width="2"/><text x="236" y="82" font-size="11" text-anchor="middle" class="t-red">Bridge</text>
<line x1="236" y1="50" x2="236" y2="64" stroke="currentColor" stroke-width="2"/><line x1="236" y1="92" x2="236" y2="106" stroke="currentColor" stroke-width="2"/>
<rect x="290" y="68" width="62" height="26" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="321" y="85" font-size="10" text-anchor="middle" class="t-blue">Printer</text>
<rect x="370" y="68" width="70" height="26" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="405" y="85" font-size="10" text-anchor="middle" class="t-blue">Keyboard</text>
<line x1="321" y1="94" x2="321" y2="106" stroke="currentColor" stroke-width="2"/><line x1="405" y1="94" x2="405" y2="106" stroke="currentColor" stroke-width="2"/>
<text x="25" y="66" font-size="10" class="t-green">high-speed processor-memory bus</text><text x="300" y="132" font-size="10" class="t-amber">low-speed I/O bus</text>
</svg>

<div class="wex"><p class="lab">Worked example A (from your class slides)</p>
<p class="q">List the steps needed to execute the machine instruction <code>Add LOCA, R0</code> in terms of transfers between the components and simple control commands. The instruction is stored at location INSTR, and this address is initially in PC.</p>
<p class="sol">Solution</p>
<ol><li>Transfer the contents of PC to MAR.</li>
<li>Issue a Read command to memory and wait until the requested word is in MDR.</li>
<li>Transfer the instruction from MDR to IR and decode it.</li>
<li>Transfer the address LOCA from IR to MAR.</li>
<li>Issue a Read command and wait until MDR is loaded with the operand.</li>
<li>Transfer the contents of MDR to the ALU.</li>
<li>Transfer the contents of R0 to the ALU.</li>
<li>Add the two operands in the ALU and transfer the result into R0.</li>
<li>Transfer the contents of PC to the ALU, add 1, and transfer the incremented address back to PC.</li></ol>
<p class="ans">Answer: 9 steps as listed. Your slides add 1 to PC because each instruction there occupies one word; on a byte-addressable machine with 4-byte instructions it would be $PC \leftarrow [PC] + 4$.</p></div>

<div class="wex"><p class="lab">Worked example B (from your class slides)</p>
<p class="q">Give a short sequence of machine instructions for "add the contents of memory location A to those of location B and place the answer in location C". Only <code>Load LOC, Ri</code> and <code>Store Ri, LOC</code> may move data between memory and a register. Do not destroy A or B.</p>
<p class="sol">Solution</p>
<ol><li><code>Load A, R0</code>: $R0 \leftarrow [A]$.</li>
<li><code>Load B, R1</code>: $R1 \leftarrow [B]$.</li>
<li><code>Add R0, R1</code>: $R1 \leftarrow [R0] + [R1]$ (destination last).</li>
<li><code>Store R1, C</code>: $C \leftarrow [R1]$. A and B are only read, never written.</li></ol>
<p class="ans">Answer: Load A, R0; Load B, R1; Add R0, R1; Store R1, C.</p></div>

<div class="wex"><p class="lab">Worked example C (assignment from your class slides)</p>
<p class="q">List the steps needed to execute <code>Add R1, R2, R3</code>, stored at INSTR, whose address is initially in PC.</p>
<p class="sol">Solution</p>
<ol><li>Transfer PC to MAR; issue Read; wait until the instruction is in MDR.</li>
<li>Transfer MDR to IR and decode: three register operands, $R3 \leftarrow [R1] + [R2]$.</li>
<li>Transfer the contents of R1 to the ALU.</li>
<li>Transfer the contents of R2 to the ALU.</li>
<li>Add in the ALU and transfer the result into R3.</li>
<li>Transfer PC to the ALU, add 1 (one-word instructions; 4 on a byte-addressable machine) and put the result back in PC.</li></ol>
<p class="ans">Answer: 6 steps, with only one memory access (the fetch). R1 and R2 are unchanged.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">List the register transfers needed to execute <code>Move R1, LOC</code> (store R1 into memory location LOC) on a machine with 4-byte instructions.</p>
<p class="sol">Solution</p>
<ol><li>Fetch: $MAR \leftarrow [PC]$, Read; $IR \leftarrow [MDR]$; $PC \leftarrow [PC]+4$.</li>
<li>Decode: the instruction writes to memory location LOC.</li>
<li>$MAR \leftarrow LOC$ and $MDR \leftarrow [R1]$.</li>
<li>Control issues Write; memory stores $[MDR]$ at address LOC.</li></ol>
<p class="ans">Answer: one memory read (fetch) and one memory write (store); MAR carries the address and MDR the data each time.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A byte-addressable machine has a 24-bit MAR. What is the largest memory it can address? If the word length is 32 bits, how many words is that?</p>
<p class="sol">Solution</p>
<ol><li>Addresses: $2^{24} = 16{,}777{,}216$ bytes $= 16$ MB.</li>
<li>Each 32-bit word is 4 bytes, so words $= 2^{24}/4 = 2^{22} = 4{,}194{,}304$ (4 M words).</li></ol>
<p class="ans">Answer: 16 MB, which is 4 M words of 32 bits.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A word-addressable memory has 64 K words of 16 bits each. What sizes should MAR and MDR be?</p>
<p class="sol">Solution</p>
<ol><li>64 K $= 2^{16}$ locations, so MAR needs 16 bits.</li>
<li>MDR holds one word, so MDR is 16 bits.</li></ol>
<p class="ans">Answer: MAR = 16 bits, MDR = 16 bits.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A processor has 20 address lines and 16 data lines, and the memory is word-addressable. (a) How many words can it address? (b) What is the capacity in bytes? (c) A memory-to-memory instruction <code>Add A, B</code> ($B \leftarrow [A] + [B]$) occupies three words: the opcode word and two address words. How many memory accesses does it need?</p>
<p class="sol">Solution</p>
<ol><li>(a) $2^{20} = 1{,}048{,}576$ words (1 M words).</li>
<li>(b) Each word is 16 bits = 2 bytes, so $2^{20}\times 2 = 2{,}097{,}152$ bytes = 2 MB.</li>
<li>(c) Fetch: 3 reads (opcode word and two address words). Execute: read A, read B, write B = 3 accesses. Total 6.</li></ol>
<p class="ans">Answer: 1 M words; 2 MB; 6 memory accesses.</p></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>For "list the steps" questions, write one transfer per line in register-transfer form ($MAR \leftarrow [PC]$) and say Read or Write each time memory is touched. Label the fetch and execute phases. Mention the PC increment: missing it is the most common lost mark.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying PC holds the current instruction. PC holds the <b>address of the next</b> instruction; IR holds the current instruction.</li>
<li>Mixing up MAR and MDR: MAR sizes the address space, MDR sizes the data word.</li>
<li>Forgetting to increment the PC in the fetch phase.</li>
<li>Reading <code>Add LOCA, R0</code> as "store into LOCA". In Hamacher (5th ed.) the last operand is the destination.</li>
<li>Saying a Read changes memory. Reading copies the word; only Write overwrites.</li>
</ul></div>

<div class="box note"><p class="t">Beyond the syllabus</p>
<p>A machine with one memory for both instructions and data is a <b>von Neumann</b> machine. A <b>Harvard</b> machine has separate instruction and data memories so it can fetch an instruction and a data word at the same time; modern processors use separate instruction and data caches for the same reason.</p></div>

<details class="ans"><summary>Try yourself: why can a single bus slow down a system?</summary><p>Only one transfer can use the bus at a time, so a slow device or a long transfer makes every other unit wait. Multiple buses or buffer registers reduce the waiting.</p></details>
<div class="reveal"><button type="button" class="btn">Try it first: which registers change during the fetch of every instruction?</button><div hidden><p>MAR (gets PC), MDR (gets the instruction word), IR (gets MDR) and PC (incremented). The general-purpose registers are untouched during fetch.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Five functional units?</div><div class="bk">Input, memory, ALU, control, output. ALU + control (+ registers) = processor.</div></div>
<div class="flip"><div class="fr">What does PC hold?</div><div class="bk">The address of the next instruction to be fetched.</div></div>
<div class="flip"><div class="fr">MAR vs MDR</div><div class="bk">MAR: address of the location to access. MDR: the data read from or written to that location.</div></div>
<div class="flip"><div class="fr">Fetch phase in three transfers</div><div class="bk">$MAR \leftarrow [PC]$, Read; $IR \leftarrow [MDR]$; $PC \leftarrow [PC] + 4$.</div></div>
<div class="flip"><div class="fr">Stored-program concept</div><div class="bk">Program and data share one memory as binary words; instructions are fetched and executed one by one.</div></div>
<div class="flip"><div class="fr">Single bus: main drawback</div><div class="bk">Only one transfer at a time; slow devices hold up fast ones.</div></div>
<div class="flip"><div class="fr">Two fixes for speed mismatch</div><div class="bk">Buffer registers in device interfaces; two-bus structure with a bridge.</div></div>
<div class="flip"><div class="fr">$k$ address lines give</div><div class="bk">$2^k$ addressable locations.</div></div>
</div>
`,
  quiz: [
    {q: 'Which register holds the address of the next instruction to be fetched?', o: ['IR', 'MAR', 'PC', 'MDR'], a: 2, w: 'The program counter always points to the next instruction. IR holds the current instruction; MAR and MDR are the memory interface registers.'},
    {q: 'During the fetch phase, the instruction read from memory first arrives in', o: ['IR', 'MDR', 'MAR', 'R0'], a: 1, w: 'All data read from memory lands in MDR and is then copied into IR. MAR only ever holds addresses.'},
    {q: 'A byte-addressable machine has a 32-bit address. Its maximum memory is', o: ['32 MB', '4 GB', '4 MB', '16 GB'], a: 1, w: String.raw`$2^{32}$ bytes = 4 GB. 32 MB would need only 25 address bits.`},
    {q: 'The main drawback of a single-bus structure is', o: ['High cost', 'Only one transfer can take place at a time', 'Devices cannot be added', 'It needs separate address and data memories'], a: 1, w: 'All units share the bus, so transfers are serialised. A single bus is actually cheap and easy to extend.'},
    {q: 'Which unit sends the timing and control signals to all other units?', o: ['ALU', 'Memory', 'Control unit', 'Input unit'], a: 2, w: 'The control unit decides when each operation happens. The ALU only computes.'},
    {q: 'Buffer registers in device interfaces are mainly used to', o: ['Store the program', 'Smooth out speed differences between devices on the bus', 'Hold the PC', 'Perform addition'], a: 1, w: 'A fast processor can deposit data in a buffer and continue, while the slow device drains it.'},
    {q: 'A microcontroller inside a washing machine is an example of', o: ['A supercomputer', 'An embedded computer', 'An enterprise system', 'A workstation'], a: 1, w: 'It is built into a product to control it: an embedded computer. Workstations and enterprise systems are general-purpose.'},
    {q: 'In a two-bus structure, the unit that passes data between the fast bus and the slow I/O bus is the', o: ['Bridge', 'MAR', 'Arbiter', 'Cache'], a: 0, w: 'A bridge connects the high-performance bus to the low-performance bus. An arbiter decides who uses a bus; it does not join buses.'},
    {q: 'A processor has 20 address lines. How many locations can it address?', o: ['20', '1 M', '20 K', '2 M'], a: 1, w: String.raw`$2^{20} = 1{,}048{,}576$ = 1 M. 2 M would need 21 lines.`},
    {q: 'How many memory accesses does Add R1, R2, R3 need in total?', o: ['0', '1', '3', '4'], a: 1, w: 'Only the instruction fetch touches memory; all operands are registers.'},
    {q: 'How many memory reads does Add LOCA, R0 need in total?', o: ['1', '2', '3', '0'], a: 1, w: 'One read to fetch the instruction and one to fetch the operand at LOCA. The result goes to R0, so there is no write.'},
    {q: 'Arrange from fastest to slowest:', o: ['Cache, registers, main memory, disk', 'Registers, cache, main memory, disk', 'Registers, main memory, cache, disk', 'Disk, main memory, cache, registers'], a: 1, w: 'Registers are inside the processor, cache is tightly coupled to it, then main memory, then secondary storage.'},
    {q: 'The stored-program concept means', o: ['Programs are wired into the control unit', 'Instructions and data are held in the same memory as binary words', 'Data is stored on disk only', 'Each instruction has its own memory'], a: 1, w: 'Changing the program only changes memory contents. Separate instruction memory would be a Harvard design.'},
    {q: 'Which statement about MDR is correct?', o: ['Its size sets the number of addressable locations', 'It holds the word being read from or written to memory', 'It holds the next instruction address', 'It is only used for output devices'], a: 1, w: 'MDR is the data buffer between processor and memory. The address space is set by MAR.'},
    {q: 'After a Read from location 600, the contents of location 600 are', o: ['Cleared to 0', 'Unchanged', 'Copied into MAR', 'Moved to the stack'], a: 1, w: 'A read copies the word into MDR; memory keeps its contents. MAR holds 600 (the address), not the data.'}
  ],
  exam: [
    {q: 'With a neat block diagram explain the functional units of a computer. Explain the role of PC, IR, MAR and MDR while executing the instruction Add LOCA, R0.', m: 10, ans: String.raw`<p><b>Functional units</b> (draw the five-block diagram): input, memory, ALU, control, output. Input accepts coded data; memory stores programs and data as words with addresses (primary and secondary); ALU does arithmetic/logic on register operands; control generates timing and control signals; output delivers results. ALU + control + registers = processor.</p>
<p><b>Registers</b>: PC holds the address of the next instruction; IR holds the instruction being executed; MAR holds the address for the memory access; MDR holds the word read or to be written; $R_0..R_{n-1}$ are general-purpose.</p>
<p><b>Execution of Add LOCA, R0</b> ($R0 \leftarrow [LOCA]+[R0]$):</p>
<ol><li>$MAR \leftarrow [PC]$, Read.</li><li>$IR \leftarrow [MDR]$, $PC \leftarrow [PC]+4$.</li><li>Decode.</li><li>$MAR \leftarrow LOCA$, Read; operand into MDR.</li><li>ALU: $R0 \leftarrow [MDR]+[R0]$.</li></ol>
<p>Steps 1-2 fetch; 3-5 execute. Mention that an interrupt is checked after the instruction completes.</p>
<p>Marks: diagram 2, units 3, registers 2, execution steps 3.</p>`},
    {q: 'Compare single-bus and multiple-bus structures. How are speed differences between devices on a bus handled?', m: 6, ans: String.raw`<p>Single bus: one shared set of address, data and control lines; low cost, flexible for attaching devices, but only one transfer at a time, so throughput is limited. Multiple buses: separate buses (e.g. processor-memory and I/O) allow concurrent transfers and better performance at higher cost and complexity.</p>
<p>Speed differences: devices have <b>buffer registers</b>. The processor writes a whole data item into the buffer at bus speed and continues; the slow device then works from its buffer. Alternatively a <b>two-bus structure</b> puts processor and memory on a fast bus and slow devices on a slow bus joined by a <b>bridge</b>. Control lines arbitrate when several units request the bus.</p>`},
    {q: 'A byte-addressable computer has 32-bit words and a 30-bit address. (a) What is the memory capacity in bytes and in words? (b) What are the sizes of MAR and MDR? (c) List the register transfers to fetch an instruction.', m: 6, ans: String.raw`<p>(a) $2^{30}$ bytes = 1 GB; words = $2^{30}/4 = 2^{28}$ = 256 M words.</p>
<p>(b) MAR = 30 bits (one byte address); MDR = 32 bits (one word).</p>
<p>(c) $MAR \leftarrow [PC]$; Read; wait for memory; $IR \leftarrow [MDR]$; $PC \leftarrow [PC]+4$.</p>`},
    {q: 'List the steps needed to execute Add R1, R2, R3 in terms of transfers between components and simple control commands. The instruction is at INSTR, whose address is in PC. How many memory accesses are needed? Compare with Add LOCA, R0.', m: 5, ans: String.raw`<ol><li>PC to MAR; Read; wait until MDR holds the instruction.</li><li>MDR to IR; decode.</li><li>R1 to ALU.</li><li>R2 to ALU.</li><li>Add; result to R3.</li><li>PC to ALU, add 1 (or 4 for byte addressing), result to PC.</li></ol>
<p>Memory accesses: 1 (fetch only). Add LOCA, R0 needs 2 (fetch, then operand read from LOCA), so it is slower: register operands avoid memory traffic.</p>`},
    {q: 'Describe the typical operating steps a computer follows when executing a program stored in memory. Mention how operands are obtained and where results are stored.', m: 5, ans: String.raw`<ol><li>The program is loaded into memory through an input device; PC is set to the first instruction.</li>
<li>Fetch: PC to MAR, Read signal, instruction arrives in MDR, MDR to IR.</li>
<li>Decode and execute: operands come from general-purpose registers, or from memory (address to MAR, Read, MDR to ALU).</li>
<li>The ALU performs the operation.</li>
<li>The result is stored in a register, or in memory (address to MAR, result to MDR, Write).</li>
<li>PC is incremented during execution to point to the next instruction; the cycle repeats. Interrupt requests are serviced between instructions.</li></ol>`},
    {q: 'Classify computers into types with one line of description and one example each. Explain the memory hierarchy (registers, cache, main memory, secondary storage) with respect to speed, size and cost.', m: 8, ans: String.raw`<p><b>Types</b>: embedded (built into products, e.g. washing machine controller); personal computers: desktop, notebook, workstation (single user, general purpose); servers and enterprise systems (shared databases, e.g. bank server); supercomputers and grid computers (large numerical work, e.g. weather forecasting).</p>
<p><b>Hierarchy</b>: registers (inside the CPU, fastest, very few, highest cost per bit), then cache (small fast RAM close to the processor), then main memory (larger, slower RAM, random access with fixed access time), then secondary storage (disk, SSD, optical: huge, slowest, cheapest, non-volatile). Lower access time means higher cost, so a few fast levels hold frequently used data and a big slow level holds everything.</p>
<p>Marks: types 4, hierarchy 4.</p>`},
    {q: 'A processor has a 24-bit address bus and a 16-bit data bus with word-addressable memory. (a) Find the capacity in words and in bytes. (b) A memory-to-memory instruction Add A, B occupies three words (opcode word and two address words). How many memory accesses does it take, and what is the minimum time if each access takes 50 ns?', m: 6, ans: String.raw`<p>(a) $2^{24} = 16{,}777{,}216$ words = 16 M words of 2 bytes = 32 MB.</p>
<p>(b) Fetch: 3 reads. Execute: read A, read B, write B: 3 accesses. Total 6 accesses; $6\times50 = 300$ ns minimum (ignoring ALU time).</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm3-2',
  mod: 3,
  title: 'Performance: T = N x S / R, CPI, MIPS and SPEC',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">How fast a computer runs a program depends on three numbers: how many instructions run, how many clock cycles each takes, and how fast the clock ticks. Almost every performance numerical in CAT-2 is this one equation.</p>

<h2>The basic performance equation</h2>
<div class="box def"><p class="t">Terms</p>
<p><b>Clock cycle</b> (period $P$): the regular time interval set by the processor clock; one basic step takes one cycle. <b>Clock rate</b> $R = 1/P$ in Hz. <b>CPI</b> (cycles per instruction, Hamacher's $S$): average number of basic steps per instruction. <b>Benchmark</b>: a standard program used to compare machines.</p>
<p>Your slides list three factors behind performance: the <b>compiler</b>, the <b>instruction set</b> and the <b>hardware design</b>.</p></div>
<div class="box formula"><p class="t">Key formula (Hamacher)</p>
$$T = \frac{N \times S}{R}$$
<p>$T$ = processor time to run the program (seconds); $N$ = number of machine instructions <b>actually executed</b> (loops counted every time round); $S$ = average number of basic steps (clock cycles) per instruction, also called <b>CPI</b>; $R$ = clock rate in cycles per second (Hz).</p>
<p>Clock period $P = 1/R$. So equivalently $T = N \times CPI \times P$.</p></div>

<h3>The processor clock (from your slides)</h3>
<p>Processor circuits are driven by a <b>clock</b>, a square-wave timing signal. Each instruction is split into basic steps, and each step takes one clock cycle of length $P$. 500 million cycles per second is 500 MHz; 1250 million cycles per second is 1.25 GHz.</p>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Clock waveform: each period P is one cycle; instruction 1 takes 3 cycles and instruction 2 takes 2 cycles">
<path d="M20 70 L20 30 L50 30 L50 70 L80 70 L80 30 L110 30 L110 70 L140 70 L140 30 L170 30 L170 70 L200 70 L200 30 L230 30 L230 70 L260 70 L260 30 L290 30 L290 70 L320 70 L320 30 L350 30 L350 70 L380 70 L380 30 L410 30 L410 70 L440 70" fill="none" class="s-acc" stroke-width="2.5"/>
<line x1="20" y1="18" x2="80" y2="18" stroke="currentColor" stroke-width="1"/><line x1="20" y1="13" x2="20" y2="23" stroke="currentColor"/><line x1="80" y1="13" x2="80" y2="23" stroke="currentColor"/>
<text x="50" y="12" font-size="11" text-anchor="middle" class="t-acc">P = 1/R</text>
<rect x="20" y="85" width="180" height="28" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="110" y="104" font-size="12" text-anchor="middle" class="t-blue">Instruction 1: S = 3 cycles</text>
<rect x="200" y="85" width="120" height="28" rx="5" class="s-green f-green" stroke-width="2"/><text x="260" y="104" font-size="12" text-anchor="middle" class="t-green">Instr 2: S = 2</text>
<rect x="320" y="85" width="120" height="28" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="380" y="104" font-size="12" text-anchor="middle" class="t-amber">Instr 3: S = 2</text>
<text x="230" y="138" font-size="11" text-anchor="middle" class="t-mute">7 cycles for 3 instructions: average S = 7/3, T = 7P</text>
</svg>

<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="Three levers on execution time: N reduced by compiler and instruction set, S reduced by pipelining and simpler instructions, R raised by faster technology; all feed T">
<defs><marker id="m32a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="10" width="140" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="80" y="29" font-size="13" text-anchor="middle" class="t-blue">N (fewer)</text><text x="80" y="45" font-size="10" text-anchor="middle" class="t-mute">compiler, instruction set</text>
<rect x="10" y="62" width="140" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="80" y="81" font-size="13" text-anchor="middle" class="t-green">S (smaller)</text><text x="80" y="97" font-size="10" text-anchor="middle" class="t-mute">pipelining, simple steps</text>
<rect x="10" y="114" width="140" height="44" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="80" y="133" font-size="13" text-anchor="middle" class="t-amber">R (higher)</text><text x="80" y="149" font-size="10" text-anchor="middle" class="t-mute">faster circuits</text>
<line x1="150" y1="32" x2="296" y2="78" stroke="currentColor" stroke-width="1.5" marker-end="url(#m32a)"/>
<line x1="150" y1="84" x2="296" y2="84" stroke="currentColor" stroke-width="1.5" marker-end="url(#m32a)"/>
<line x1="150" y1="136" x2="296" y2="90" stroke="currentColor" stroke-width="1.5" marker-end="url(#m32a)"/>
<rect x="300" y="58" width="150" height="54" rx="8" class="s-red f-red" stroke-width="2"/><text x="375" y="82" font-size="14" text-anchor="middle" class="t-red">T = N x S / R</text><text x="375" y="100" font-size="10" text-anchor="middle" class="t-mute">smaller T = faster</text>
<text x="225" y="160" font-size="10" text-anchor="middle" class="t-mute">the levers interact: fewer, bigger instructions often raise S</text>
</svg>
<p>To make $T$ smaller you can reduce $N$ (better compiler, more powerful instructions), reduce $S$ (pipelining, simpler instructions) or increase $R$ (faster technology, shorter steps). The catch: these are linked. Powerful instructions reduce $N$ but often raise $S$; a faster clock may need simpler steps, raising $S$.</p>

<h2>CPI from an instruction mix</h2>
<div class="box formula"><p class="t">Average CPI</p>
$$CPI = \sum_i f_i \times CPI_i$$
<p>$f_i$ = fraction of executed instructions in class $i$; $CPI_i$ = cycles for that class. Fractions must add up to 1.</p></div>

<h2>MIPS</h2>
<div class="box formula"><p class="t">Millions of instructions per second</p>
$$MIPS = \frac{N}{T \times 10^6} = \frac{R}{CPI \times 10^6}$$
<p>MIPS is easy to quote but misleading across different instruction sets: a machine with simple instructions can have a higher MIPS rating yet take longer for the same task.</p></div>

<h2>Comparing machines and speedup</h2>
<div class="box formula"><p class="t">Speedup</p>
$$\text{Speedup of B over A} = \frac{T_A}{T_B}$$
<p>"B is 1.25 times faster" means $T_A/T_B = 1.25$.</p></div>
<h3>Pipelining and superscalar operation</h3>
<p>Pipelining overlaps the steps of successive instructions so that, ideally, one instruction completes every cycle: effective $S$ approaches 1. A <b>superscalar</b> processor has several execution units and can complete more than one instruction per cycle, so effective $S$ can go below 1.</p>
<svg viewBox="0 0 460 175" class="fig" role="img" aria-label="Pipelining: four instructions each with fetch, decode and execute stages overlapped so that after the pipe fills one instruction finishes every cycle">
<text x="10" y="18" font-size="11" class="t-mute">cycle</text>
<text x="105" y="18" font-size="11" text-anchor="middle" class="t-mute">1</text><text x="155" y="18" font-size="11" text-anchor="middle" class="t-mute">2</text><text x="205" y="18" font-size="11" text-anchor="middle" class="t-mute">3</text><text x="255" y="18" font-size="11" text-anchor="middle" class="t-mute">4</text><text x="305" y="18" font-size="11" text-anchor="middle" class="t-mute">5</text><text x="355" y="18" font-size="11" text-anchor="middle" class="t-mute">6</text>
<text x="10" y="45" font-size="12" class="t-acc">I1</text><text x="10" y="75" font-size="12" class="t-acc">I2</text><text x="10" y="105" font-size="12" class="t-acc">I3</text><text x="10" y="135" font-size="12" class="t-acc">I4</text>
<rect x="80" y="28" width="50" height="24" class="s-blue f-blue"/><text x="105" y="45" font-size="11" text-anchor="middle" class="t-blue">F</text>
<rect x="130" y="28" width="50" height="24" class="s-green f-green"/><text x="155" y="45" font-size="11" text-anchor="middle" class="t-green">D</text>
<rect x="180" y="28" width="50" height="24" class="s-amber f-amber"/><text x="205" y="45" font-size="11" text-anchor="middle" class="t-amber">E</text>
<rect x="130" y="58" width="50" height="24" class="s-blue f-blue"/><text x="155" y="75" font-size="11" text-anchor="middle" class="t-blue">F</text>
<rect x="180" y="58" width="50" height="24" class="s-green f-green"/><text x="205" y="75" font-size="11" text-anchor="middle" class="t-green">D</text>
<rect x="230" y="58" width="50" height="24" class="s-amber f-amber"/><text x="255" y="75" font-size="11" text-anchor="middle" class="t-amber">E</text>
<rect x="180" y="88" width="50" height="24" class="s-blue f-blue"/><text x="205" y="105" font-size="11" text-anchor="middle" class="t-blue">F</text>
<rect x="230" y="88" width="50" height="24" class="s-green f-green"/><text x="255" y="105" font-size="11" text-anchor="middle" class="t-green">D</text>
<rect x="280" y="88" width="50" height="24" class="s-amber f-amber"/><text x="305" y="105" font-size="11" text-anchor="middle" class="t-amber">E</text>
<rect x="230" y="118" width="50" height="24" class="s-blue f-blue"/><text x="255" y="135" font-size="11" text-anchor="middle" class="t-blue">F</text>
<rect x="280" y="118" width="50" height="24" class="s-green f-green"/><text x="305" y="135" font-size="11" text-anchor="middle" class="t-green">D</text>
<rect x="330" y="118" width="50" height="24" class="s-amber f-amber"/><text x="355" y="135" font-size="11" text-anchor="middle" class="t-amber">E</text>
<text x="230" y="165" font-size="11" text-anchor="middle" class="t-mute">4 instructions in 6 cycles, not 12; then one finishes per cycle</text>
</svg>
<div class="box formula"><p class="t">Formula: ideal pipeline (k stages, n instructions, 1 cycle per stage)</p>
$$\text{cycles} = k + (n-1), \qquad \text{speedup} = \frac{n\,k}{k + n - 1} \to k \text{ for large } n$$</div>
<h3>Amdahl's law (useful extra)</h3>
<p>If a fraction $f$ of the run time is sped up by a factor $s$, overall speedup $= \dfrac{1}{(1-f) + f/s}$. The part you do not improve limits the gain.</p>

<h2>SPEC rating</h2>
<div class="box formula"><p class="t">SPEC</p>
$$\text{SPEC ratio}_i = \frac{\text{running time on reference computer}}{\text{running time on computer under test}}$$
$$\text{SPEC rating} = \left(\prod_{i=1}^{n} \text{SPEC ratio}_i\right)^{1/n} \quad \text{(geometric mean)}$$
<p>A SPEC rating of 50 means the computer is 50 times as fast as the reference machine on that benchmark suite.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A program executes $5 \times 10^8$ instructions with an average CPI of 2.5 on a 2 GHz processor. Find the execution time and the MIPS rating.</p>
<p class="sol">Solution</p>
<ol><li>$T = \dfrac{N \times S}{R} = \dfrac{5\times10^8 \times 2.5}{2\times10^9} = \dfrac{1.25\times10^9}{2\times10^9} = 0.625$ s.</li>
<li>$MIPS = \dfrac{R}{CPI\times10^6} = \dfrac{2000\times10^6}{2.5\times10^6} = 800$.</li>
<li>Check: $N/(T\times10^6) = 5\times10^8/(0.625\times10^6) = 800$.</li></ol>
<p class="ans">Answer: $T = 0.625$ s, 800 MIPS.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A 1.5 GHz processor runs a program whose instruction mix is: class A 40% (CPI 1), class B 30% (CPI 2), class C 20% (CPI 3), class D 10% (CPI 4). Find the average CPI and the MIPS rating.</p>
<p class="sol">Solution</p>
<ol><li>$CPI = 0.4(1) + 0.3(2) + 0.2(3) + 0.1(4) = 0.4 + 0.6 + 0.6 + 0.4 = 2.0$.</li>
<li>$MIPS = 1500/2.0 = 750$.</li></ol>
<p class="ans">Answer: CPI = 2.0, 750 MIPS.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Machine M1 runs at 2 GHz with CPI 2.0. Machine M2 runs at 1.5 GHz with CPI 1.2. Both execute the same $N$ instructions. Which is faster and by how much?</p>
<p class="sol">Solution</p>
<ol><li>Time per instruction on M1 $= 2.0/(2\times10^9) = 1.0$ ns.</li>
<li>Time per instruction on M2 $= 1.2/(1.5\times10^9) = 0.8$ ns.</li>
<li>Speedup of M2 over M1 $= 1.0/0.8 = 1.25$.</li></ol>
<p class="ans">Answer: M2 is 1.25 times faster, despite its slower clock.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">(a) A designer raises the clock rate by 20%, but this increases the average CPI by 10%; N is unchanged. Is the change worth it? (b) On three benchmark programs the reference machine takes 500, 600 and 800 s and the computer under test takes 50, 40 and 100 s. Find the SPEC rating.</p>
<p class="sol">Solution</p>
<ol><li>$T_{new}/T_{old} = \dfrac{1.1\,S/(1.2\,R)}{S/R} = 1.1/1.2 = 0.9167$, so speedup $= 1.2/1.1 = 1.09$. Worth it: about 9% faster.</li>
<li>SPEC ratios: $500/50 = 10$, $600/40 = 15$, $800/100 = 8$.</li>
<li>SPEC rating $= (10\times15\times8)^{1/3} = 1200^{1/3} \approx 10.63$.</li></ol>
<p class="ans">Answer: speedup 1.09; SPEC rating about 10.63.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">A CPU is driven by a 2 GHz clock. (a) Compute the duration of one clock cycle. (b) If an instruction takes 4 clock cycles on average, find the performance in MIPS. (c) A program of 400 million instructions takes 2 seconds. How many clock cycles does an instruction take on average?</p>
<p class="sol">Solution</p>
<ol><li>(a) $R = 2\times10^9$ Hz, so $P = 1/R = 0.5\times10^{-9}$ s $= 0.5$ ns.</li>
<li>(b) $MIPS = \dfrac{R}{CPI\times10^6} = \dfrac{2\times10^9}{4\times10^6} = 500$.</li>
<li>(c) Total cycles $= R\times T = 2\times10^9\times2 = 4\times10^9$. $CPI = \dfrac{4\times10^9}{400\times10^6} = 10$.</li></ol>
<p class="ans">Answer: 0.5 ns; 500 MIPS; 10 cycles per instruction.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides)</p>
<p class="q">A 3.2 GHz CPU takes 4 clock cycles for data-processing (arithmetic and logic) instructions and 10 cycles for data-transfer (load and store) instructions. A program of one million instructions has 60% data-processing and 40% data-transfer instructions. How long does it run?</p>
<p class="sol">Solution</p>
<ol><li>Total cycles $= 0.6\times4\times10^6 + 0.4\times10\times10^6 = 2.4\times10^6 + 4\times10^6 = 6.4\times10^6$.</li>
<li>Average CPI $= 6.4$ (check: $0.6\times4 + 0.4\times10$).</li>
<li>$T = \dfrac{6.4\times10^6}{3.2\times10^9} = 2\times10^{-3}$ s.</li></ol>
<p class="ans">Answer: 2 ms.</p></div>

<div class="wex"><p class="lab">Worked example 7 (why MIPS misleads)</p>
<p class="q">A 500 MHz machine has instruction classes A (CPI 1), B (CPI 2) and C (CPI 3). For one program, compiler 1 produces 5 M class-A, 1 M class-B and 1 M class-C instructions; compiler 2 produces 10 M A, 1 M B and 1 M C. Which code runs faster, and which has the higher MIPS rating?</p>
<p class="sol">Solution</p>
<ol><li>Compiler 1: cycles $= 5(1) + 1(2) + 1(3) = 10$ M; $T_1 = 10\times10^6 / 500\times10^6 = 0.02$ s; $N_1 = 7$ M; $MIPS_1 = 7/0.02 = 350$.</li>
<li>Compiler 2: cycles $= 10(1) + 1(2) + 1(3) = 15$ M; $T_2 = 0.03$ s; $N_2 = 12$ M; $MIPS_2 = 12/0.03 = 400$.</li>
<li>Compiler 2 has the higher MIPS but takes 50% longer: its extra instructions are cheap ones that pad the instruction count.</li></ol>
<p class="ans">Answer: compiler 1 is faster (20 ms vs 30 ms) even though compiler 2 rates 400 MIPS against 350.</p></div>

<div class="wex"><p class="lab">Worked example 8 (pipelining)</p>
<p class="q">A non-pipelined 1 GHz processor takes 5 cycles for every instruction. A 5-stage pipelined version completes one instruction per cycle once full. Compare the time for 1000 instructions.</p>
<p class="sol">Solution</p>
<ol><li>Non-pipelined: $T = 1000\times5/10^9 = 5\ \mu s$.</li>
<li>Pipelined: cycles $= k + n - 1 = 5 + 999 = 1004$, so $T = 1.004\ \mu s$ (effective $S = 1.004$).</li>
<li>Speedup $= 5/1.004 \approx 4.98$, close to the ideal 5 (the number of stages).</li></ol>
<p class="ans">Answer: 5 µs versus 1.004 µs, a speedup of about 4.98.</p></div>

<p>Step through a full CAT-style numerical, one line at a time:</p>
<div class="steps">
<div class="st"><b>Question.</b> A 2.5 GHz processor runs $8\times10^8$ instructions: 50% ALU (CPI 1), 30% load/store (CPI 3), 20% branch (CPI 2). Find CPI, $T$ and MIPS. Then find $T$ if a better compiler removes a quarter of the ALU instructions.</div>
<div class="st"><b>Step 1: average CPI.</b> $0.5(1) + 0.3(3) + 0.2(2) = 0.5 + 0.9 + 0.4 = 1.8$.</div>
<div class="st"><b>Step 2: time.</b> $T = \dfrac{8\times10^8 \times 1.8}{2.5\times10^9} = \dfrac{1.44\times10^9}{2.5\times10^9} = 0.576$ s.</div>
<div class="st"><b>Step 3: MIPS.</b> $\dfrac{2500}{1.8} \approx 1388.9$ MIPS.</div>
<div class="st"><b>Step 4: new counts.</b> ALU $= 4\times10^8 \times 0.75 = 3\times10^8$; load/store $2.4\times10^8$ and branch $1.6\times10^8$ unchanged. New $N = 7\times10^8$.</div>
<div class="st"><b>Step 5: new cycles.</b> $3\times10^8(1) + 2.4\times10^8(3) + 1.6\times10^8(2) = (3 + 7.2 + 3.2)\times10^8 = 13.4\times10^8$.</div>
<div class="st"><b>Step 6: new time and speedup.</b> $T = 1.34\times10^9 / 2.5\times10^9 = 0.536$ s. Speedup $= 0.576/0.536 \approx 1.075$. Note the new CPI is $13.4/7 \approx 1.914$: CPI went <b>up</b> but time went <b>down</b>, because N fell more.</div>
</div>

<div class="reveal"><button type="button" class="btn">Try it first: a 4 GHz processor executes 2 billion clock cycles of work. How long?</button><div hidden><p>$T = \text{cycles}/R = 2\times10^9/4\times10^9 = 0.5$ s. You do not need N or CPI separately when total cycles are given.</p></div></div>

<div class="tool"><p class="tt">Performance calculator <span>enter the mix as percent:CPI pairs</span></p>
<div class="row"><label>Instructions executed (millions) <input data-x="n" type="number" value="500" min="0" step="any"></label>
<label>Clock rate (GHz) <input data-x="r" type="number" value="1.5" min="0" step="any"></label></div>
<div class="row"><label>Mix <input data-x="mix" type="text" value="40:1, 30:2, 20:3, 10:4" size="28"></label>
<button class="btn" data-x="go" type="button">Calculate</button></div>
<div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using the number of instructions in the program listing for $N$. Use the number <b>executed</b>; a loop body run 100 times counts 100 times.</li>
<li>Forgetting units: GHz is $10^9$, MHz is $10^6$. Convert before dividing.</li>
<li>Comparing machines by clock rate or MIPS alone. Only execution time for the same task is a fair comparison.</li>
<li>Using the arithmetic mean for SPEC. It is the geometric mean.</li>
<li>Thinking a lower CPI always means a faster program. A change can raise CPI and still cut time if it cuts N more (see the step-through).</li>
</ul></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>Write the formula first, list $N$, $S$, $R$ with units converted ($\text{GHz} = 10^9$), then substitute. Give $T$ in sensible units (ms, µs) and state which machine is faster and by what factor $T_{slow}/T_{fast}$. Most numericals carry 1 mark for the formula and 1 for units.</p></div>

<div class="tw"><table>
<tr><th class="l">Technique</th><th>N</th><th>S</th><th>R</th></tr>
<tr><td class="l">Optimising compiler</td><td class="g">down</td><td class="y">same or down</td><td>same</td></tr>
<tr><td class="l">Powerful (CISC) instructions</td><td class="g">down</td><td class="r">up</td><td class="r">often down</td></tr>
<tr><td class="l">Simple (RISC) instructions</td><td class="r">up</td><td class="g">down</td><td class="g">up</td></tr>
<tr><td class="l">Pipelining</td><td>same</td><td class="g">towards 1</td><td class="g">up (shorter steps)</td></tr>
<tr><td class="l">Superscalar</td><td>same</td><td class="g">below 1</td><td>same</td></tr>
<tr><td class="l">Faster IC technology</td><td>same</td><td>same</td><td class="g">up</td></tr>
</table></div>

<div class="reveal"><button type="button" class="btn">Try it first: machine X has a 3 GHz clock and CPI 2; machine Y has 2 GHz and CPI 1.2. Same program. Which is faster?</button><div hidden><p>Time per instruction: X $= 2/3$ ns $\approx 0.667$ ns; Y $= 1.2/2 = 0.6$ ns. Y is faster by $0.667/0.6 \approx 1.11$ times, despite its slower clock.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Basic performance equation</div><div class="bk">$T = N\times S/R$ (N executed instructions, S cycles per instruction, R clock rate).</div></div>
<div class="flip"><div class="fr">Clock period of 2 GHz</div><div class="bk">$P = 1/R = 0.5$ ns.</div></div>
<div class="flip"><div class="fr">MIPS formula</div><div class="bk">$MIPS = R/(CPI\times10^6) = N/(T\times10^6)$.</div></div>
<div class="flip"><div class="fr">Average CPI from a mix</div><div class="bk">$\sum f_i \times CPI_i$, fractions adding to 1.</div></div>
<div class="flip"><div class="fr">SPEC rating</div><div class="bk">Geometric mean of SPEC ratios (reference time / test time).</div></div>
<div class="flip"><div class="fr">Pipelining affects which term?</div><div class="bk">Effective S, towards 1. Superscalar pushes it below 1.</div></div>
<div class="flip"><div class="fr">Is N the program length?</div><div class="bk">No: N is the number of instructions executed, counting every loop pass.</div></div>
<div class="flip"><div class="fr">Amdahl's law</div><div class="bk">Speedup $= 1/((1-f) + f/s)$; the unimproved part limits the gain.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`In $T = N \times S / R$, $S$ stands for`, o: ['Number of instructions', 'Average clock cycles per instruction', 'Clock rate', 'Size of memory'], a: 1, w: 'S is the average number of basic steps (cycles) per instruction, i.e. CPI.'},
    {q: 'A 2 GHz processor has CPI 4. Its MIPS rating is', o: ['8000', '500', '50', '2000'], a: 1, w: String.raw`$2000/4 = 500$ MIPS.`},
    {q: String.raw`$10^9$ instructions, CPI 2, clock 1 GHz. Execution time?`, o: ['0.5 s', '1 s', '2 s', '4 s'], a: 2, w: String.raw`$10^9 \times 2 / 10^9 = 2$ s.`},
    {q: 'Mix: 50% CPI 1, 50% CPI 3. Average CPI?', o: ['1.5', '2', '3', '4'], a: 1, w: String.raw`$0.5(1)+0.5(3) = 2$.`},
    {q: 'SPEC rating is computed as', o: ['Arithmetic mean of ratios', 'Harmonic mean of times', 'Geometric mean of SPEC ratios', 'Maximum ratio'], a: 2, w: 'The overall SPEC rating is the geometric mean of the individual ratios.'},
    {q: 'Pipelining mainly reduces which term of the performance equation?', o: ['N', 'S (effective)', 'R', 'None'], a: 1, w: 'Overlapping instructions brings the effective cycles per instruction towards 1.'},
    {q: 'Why can MIPS be misleading?', o: ['It ignores the clock rate', 'Different instruction sets do different amounts of work per instruction', 'It is always constant', 'It uses the geometric mean'], a: 1, w: 'A machine with simple instructions may execute more of them per second but need many more for the same job.'},
    {q: 'The clock period of a 500 MHz processor is', o: ['0.5 ns', '2 ns', '5 ns', '20 ns'], a: 1, w: String.raw`$P = 1/(500\times10^6) = 2\times10^{-9}$ s. 0.5 ns is the period of a 2 GHz clock.`},
    {q: 'N in the basic performance equation is', o: ['The number of instructions in the object program', 'The number of instruction executions, counting loops every pass', 'The number of registers', 'The number of clock cycles'], a: 1, w: 'Your slides stress this: N is the actual number of instruction executions; some instructions run many times, some never.'},
    {q: 'Compiler 1 gives 350 MIPS and 20 ms; compiler 2 gives 400 MIPS and 30 ms on the same machine. Which is better?', o: ['Compiler 2, higher MIPS', 'Compiler 1, shorter execution time', 'They are equal', 'Cannot tell without CPI'], a: 1, w: 'Execution time for the same task is the only fair measure; higher MIPS came from padding with cheap instructions.'},
    {q: 'Which change does NOT reduce T (other factors fixed)?', o: ['Raising R', 'Lowering S', 'Raising N', 'Overlapping instruction execution'], a: 2, w: 'T is proportional to N, so more executed instructions means more time.'},
    {q: String.raw`A program needs $6\times10^9$ cycles on a 3 GHz CPU. Its execution time is`, o: ['0.5 s', '2 s', '18 s', '6 s'], a: 1, w: String.raw`$T = \text{cycles}/R = 6\times10^9/3\times10^9 = 2$ s.`},
    {q: String.raw`Half of a program's run time is made infinitely fast. The maximum overall speedup is`, o: ['1.5', '2', '4', 'Infinite'], a: 1, w: String.raw`Amdahl: $1/(0.5 + 0) = 2$. The untouched half still takes its full time.`},
    {q: 'A 3-stage ideal pipeline runs 4 instructions in how many cycles?', o: ['4', '6', '7', '12'], a: 1, w: String.raw`$k + n - 1 = 3 + 3 = 6$. 12 is the non-pipelined count.`},
    {q: 'SPEC ratios of 2, 8 and 4 give a SPEC rating of', o: ['4.67', '4', '8', '14'], a: 1, w: String.raw`Geometric mean $= (2\times8\times4)^{1/3} = 64^{1/3} = 4$. 4.67 is the arithmetic mean, which SPEC does not use.`}
  ],
  exam: [
    {q: 'Write the basic performance equation and explain each term. How do pipelining, superscalar operation, clock rate and the instruction set affect each term?', m: 10, ans: String.raw`<p>$T = N\times S/R$: $T$ processor time, $N$ dynamic instruction count, $S$ average cycles per instruction, $R$ clock rate.</p>
<ul><li><b>Pipelining</b>: overlaps fetch/decode/execute of successive instructions; effective $S \to 1$.</li>
<li><b>Superscalar</b>: multiple execution units issue several instructions per cycle; effective $S < 1$.</li>
<li><b>Clock rate</b>: better IC technology raises $R$; dividing work into smaller steps raises $R$ but may raise $S$.</li>
<li><b>Instruction set</b>: complex (CISC) instructions reduce $N$ but increase $S$; simple (RISC) instructions increase $N$ but allow small $S$ and high $R$.</li>
<li><b>Compiler</b>: an optimising compiler reduces $N\times S$.</li></ul>
<p>Performance is measured with benchmarks such as SPEC: SPEC ratio = reference time / test time; rating = geometric mean.</p>`},
    {q: 'A program has 2 million instructions: 50% ALU (4 cycles), 20% load (5 cycles), 10% store (4 cycles), 20% branch (3 cycles). The clock is 500 MHz. Find (a) average CPI, (b) execution time, (c) MIPS rating.', m: 6, ans: String.raw`<p>(a) $CPI = 0.5(4)+0.2(5)+0.1(4)+0.2(3) = 2+1+0.4+0.6 = 4.0$.</p>
<p>(b) $T = 2\times10^6 \times 4 / (500\times10^6) = 0.016$ s = 16 ms.</p>
<p>(c) $MIPS = 500/4 = 125$.</p>`},
    {q: 'Machine A (1 GHz) runs a program in 10 s. A designer wants machine B to run it in 6 s, but B needs 1.2 times as many clock cycles as A. What clock rate must B have?', m: 5, ans: String.raw`<p>Cycles on A $= T\times R = 10 \times 10^9 = 10^{10}$.</p>
<p>Cycles on B $= 1.2\times10^{10}$.</p>
<p>$R_B = 1.2\times10^{10} / 6 = 2\times10^9$ Hz = 2 GHz.</p>`},
    {q: 'A floating-point unit is made 10 times faster. Floating-point work was 40% of the original run time. Find the overall speedup.', m: 4, ans: String.raw`<p>Amdahl: speedup $= 1/((1-0.4)+0.4/10) = 1/(0.6+0.04) = 1/0.64 = 1.5625$.</p><p>Only about 1.56 times faster, because 60% of the time is unaffected.</p>`},
    {q: 'A CPU is driven by a 2 GHz clock. (a) Compute the duration of one clock cycle. (b) If an instruction takes 4 clock cycles on average, compute the performance in MIPS. (c) A program of 400 million instructions takes 2 seconds; find the average number of cycles per instruction. (from your class slides)', m: 6, ans: String.raw`<p>(a) $P = 1/R = 1/(2\times10^9) = 0.5\times10^{-9}$ s = 0.5 ns. (2 marks)</p>
<p>(b) $MIPS = R/(CPI\times10^6) = 2\times10^9/(4\times10^6) = 500$ MIPS. (2 marks)</p>
<p>(c) Total cycles $= R\times T = 2\times10^9\times2 = 4\times10^9$; $CPI = 4\times10^9/400\times10^6 = 10$. (2 marks)</p>`},
    {q: 'A 500 MHz machine has classes A, B, C with CPI 1, 2 and 3. Compiler 1 generates 5 M A, 1 M B and 1 M C instructions; compiler 2 generates 10 M A, 1 M B and 1 M C. Find the execution time and MIPS for each, and explain why MIPS is a poor measure of performance.', m: 8, ans: String.raw`<p>Compiler 1: cycles $= 5+2+3 = 10$ M; $T = 10^7/5\times10^8 = 0.02$ s; $MIPS = 7\times10^6/(0.02\times10^6) = 350$.</p>
<p>Compiler 2: cycles $= 10+2+3 = 15$ M; $T = 0.03$ s; $MIPS = 12\times10^6/(0.03\times10^6) = 400$.</p>
<p>Compiler 2 has the higher MIPS but is 1.5 times slower. MIPS counts instructions, not work: it ignores how much each instruction does, varies between programs on the same machine, and cannot compare different instruction sets. Execution time (or a benchmark-based rating such as SPEC) is the reliable measure.</p>
<p>Marks: calculations 5, explanation 3.</p>`},
    {q: 'A non-pipelined processor at 1 GHz needs 5 cycles per instruction. It is redesigned as a 5-stage pipeline with the same clock. (a) Find the time to execute 1000 instructions before and after. (b) What is the speedup, and what is its upper limit? (c) Which term of $T = NS/R$ has changed? Why does the ideal not hold in practice?', m: 6, ans: String.raw`<p>(a) Before: $1000\times5/10^9 = 5\ \mu s$. After: $(5 + 999)$ cycles $= 1004$ ns $= 1.004\ \mu s$.</p>
<p>(b) Speedup $= 5/1.004 \approx 4.98$; the limit for large $n$ is the number of stages, 5.</p>
<p>(c) Effective S fell from 5 to about 1 (N and R unchanged). In practice hazards (data dependences, branches, memory delays) stall the pipeline, and stage delays are unequal, so S stays above 1.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function fmt(x) { return Number(x.toPrecision(4)).toString(); }
    function tstr(t) {
      if (t >= 1) return fmt(t) + ' s';
      if (t >= 1e-3) return fmt(t * 1e3) + ' ms';
      if (t >= 1e-6) return fmt(t * 1e6) + ' us';
      return fmt(t * 1e9) + ' ns';
    }
    function run() {
      var out = q('out');
      var N = parseFloat(q('n').value) * 1e6, R = parseFloat(q('r').value) * 1e9;
      var parts = q('mix').value.split(','), tot = 0, cyc = 0, ok = true;
      parts.forEach(function (p) {
        var a = p.split(':');
        if (a.length !== 2) { ok = false; return; }
        var f = parseFloat(a[0]), c = parseFloat(a[1]);
        if (!(f >= 0) || !(c > 0)) { ok = false; return; }
        tot += f; cyc += f * c;
      });
      if (!ok || !(tot > 0) || !(N > 0) || !(R > 0)) { out.textContent = 'Check the inputs: positive numbers, mix like 40:1, 60:2'; return; }
      var cpi = cyc / tot, T = N * cpi / R, mips = R / (cpi * 1e6);
      var note = Math.abs(tot - 100) > 1e-9 ? ' (percentages added to ' + fmt(tot) + ', so they were scaled to 100)' : '';
      out.textContent = 'Average CPI = ' + fmt(cpi) + note + ' | T = N x CPI / R = ' + tstr(T) + ' | MIPS = ' + fmt(mips);
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm3-3',
  mod: 3,
  title: 'Memory locations, byte addressing, endianness and instruction formats',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Memory is a long row of numbered bytes. This lesson covers how words sit in that row (alignment, big and little endian), and how many addresses an instruction carries (three, two, one or zero).</p>

<h2>Memory locations and addresses</h2>
<p>Memory holds millions of bits, handled in groups: a <b>word</b> of $n$ bits. A memory with $k$-bit addresses has $2^k$ addressable locations (the <b>address space</b>). A 24-bit address gives $2^{24}$ = 16 M locations; a 32-bit address gives $2^{32}$ = 4 G.</p>
<div class="box formula"><p class="t">Formula: addresses, words and alignment</p>
<p>Locations $= 2^k$ for a $k$-bit address. Byte-addressable with $b$-byte words: word $i$ starts at byte address $b \times i$, and an address $A$ is aligned when $A \bmod b = 0$.</p></div>
<h3>Byte addressability</h3>
<p>Almost all modern machines give each <b>byte</b> its own address. With 32-bit (4-byte) words, successive words are at addresses 0, 4, 8, 12, ...</p>
<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Byte-addressable memory with 32-bit words: word 0 holds bytes 0 to 3, word 4 holds bytes 4 to 7, word 8 holds bytes 8 to 11; a 4-byte item starting at byte 6 is unaligned and straddles two words">
<text x="20" y="20" font-size="11" class="t-mute">word address</text><text x="270" y="20" font-size="11" text-anchor="middle" class="t-mute">byte addresses inside the word</text>
<text x="60" y="52" font-size="12" text-anchor="middle" class="t-acc">0</text><text x="60" y="92" font-size="12" text-anchor="middle" class="t-acc">4</text><text x="60" y="132" font-size="12" text-anchor="middle" class="t-acc">8</text>
<rect x="110" y="32" width="80" height="30" class="s-blue f-blue"/><rect x="190" y="32" width="80" height="30" class="s-blue f-blue"/><rect x="270" y="32" width="80" height="30" class="s-blue f-blue"/><rect x="350" y="32" width="80" height="30" class="s-blue f-blue"/>
<text x="150" y="52" font-size="12" text-anchor="middle" class="t-blue">0</text><text x="230" y="52" font-size="12" text-anchor="middle" class="t-blue">1</text><text x="310" y="52" font-size="12" text-anchor="middle" class="t-blue">2</text><text x="390" y="52" font-size="12" text-anchor="middle" class="t-blue">3</text>
<rect x="110" y="72" width="80" height="30" class="s-gray f-bg"/><rect x="190" y="72" width="80" height="30" class="s-gray f-bg"/><rect x="270" y="72" width="80" height="30" class="s-red f-red"/><rect x="350" y="72" width="80" height="30" class="s-red f-red"/>
<text x="150" y="92" font-size="12" text-anchor="middle" fill="currentColor">4</text><text x="230" y="92" font-size="12" text-anchor="middle" fill="currentColor">5</text><text x="310" y="92" font-size="12" text-anchor="middle" class="t-red">6</text><text x="390" y="92" font-size="12" text-anchor="middle" class="t-red">7</text>
<rect x="110" y="112" width="80" height="30" class="s-red f-red"/><rect x="190" y="112" width="80" height="30" class="s-red f-red"/><rect x="270" y="112" width="80" height="30" class="s-gray f-bg"/><rect x="350" y="112" width="80" height="30" class="s-gray f-bg"/>
<text x="150" y="132" font-size="12" text-anchor="middle" class="t-red">8</text><text x="230" y="132" font-size="12" text-anchor="middle" class="t-red">9</text><text x="310" y="132" font-size="12" text-anchor="middle" fill="currentColor">10</text><text x="390" y="132" font-size="12" text-anchor="middle" fill="currentColor">11</text>
<text x="110" y="165" font-size="11" class="t-blue">blue: aligned word at address 0 (one access)</text>
<text x="110" y="182" font-size="11" class="t-red">red: 4-byte item at 6 is unaligned (two accesses)</text>
</svg>
<div class="box def"><p class="t">Word alignment</p>
<p>A word is <b>aligned</b> if its address is a multiple of the number of bytes in the word. 32-bit words: aligned addresses are 0, 4, 8, ...; 64-bit words: 0, 8, 16, ... Aligned accesses take one memory cycle; unaligned ones may need two.</p></div>

<h2>Big-endian and little-endian</h2>
<div class="box def"><p class="t">Definitions</p>
<p><b>Big-endian</b>: lower byte addresses hold the <b>more significant</b> bytes of a word (the "big end" first).<br><b>Little-endian</b>: lower byte addresses hold the <b>less significant</b> bytes.</p>
<p>In both cases the word address is the address of its lowest-numbered byte.</p></div>
<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="The word 12345678 hex stored at address 1000: big-endian puts 12 at 1000 and 78 at 1003; little-endian puts 78 at 1000 and 12 at 1003">
<text x="230" y="18" font-size="12" text-anchor="middle" class="t-acc">word 0x12345678 at address 1000 (12 = most significant byte)</text>
<text x="70" y="40" font-size="11" text-anchor="middle" class="t-mute">address</text>
<text x="160" y="40" font-size="11" text-anchor="middle" class="t-mute">1000</text><text x="240" y="40" font-size="11" text-anchor="middle" class="t-mute">1001</text><text x="320" y="40" font-size="11" text-anchor="middle" class="t-mute">1002</text><text x="400" y="40" font-size="11" text-anchor="middle" class="t-mute">1003</text>
<text x="70" y="72" font-size="12" text-anchor="middle" class="t-blue">Big-endian</text>
<rect x="120" y="50" width="80" height="34" class="s-red f-red" stroke-width="2"/><text x="160" y="72" font-size="14" text-anchor="middle" class="t-red">12</text>
<rect x="200" y="50" width="80" height="34" class="s-amber f-amber" stroke-width="2"/><text x="240" y="72" font-size="14" text-anchor="middle" class="t-amber">34</text>
<rect x="280" y="50" width="80" height="34" class="s-teal f-teal" stroke-width="2"/><text x="320" y="72" font-size="14" text-anchor="middle" class="t-teal">56</text>
<rect x="360" y="50" width="80" height="34" class="s-blue f-blue" stroke-width="2"/><text x="400" y="72" font-size="14" text-anchor="middle" class="t-blue">78</text>
<text x="70" y="122" font-size="12" text-anchor="middle" class="t-green">Little-endian</text>
<rect x="120" y="100" width="80" height="34" class="s-blue f-blue" stroke-width="2"/><text x="160" y="122" font-size="14" text-anchor="middle" class="t-blue">78</text>
<rect x="200" y="100" width="80" height="34" class="s-teal f-teal" stroke-width="2"/><text x="240" y="122" font-size="14" text-anchor="middle" class="t-teal">56</text>
<rect x="280" y="100" width="80" height="34" class="s-amber f-amber" stroke-width="2"/><text x="320" y="122" font-size="14" text-anchor="middle" class="t-amber">34</text>
<rect x="360" y="100" width="80" height="34" class="s-red f-red" stroke-width="2"/><text x="400" y="122" font-size="14" text-anchor="middle" class="t-red">12</text>
<text x="230" y="160" font-size="11" text-anchor="middle" class="t-mute">same colour = same byte; bits inside a byte never move</text>
</svg>
<div class="tool"><p class="tt">Endianness explorer <span>type a 32-bit hex word and an address</span></p>
<div class="row"><label>Word (hex) <input data-x="hw" type="text" value="12345678" size="10"></label>
<label>Address <input data-x="ha" type="number" value="1000" min="0" step="1"></label>
<button class="btn" data-x="hgo" type="button">Show bytes</button></div>
<div class="out" data-x="hout"></div></div>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">The 32-bit word 0x12345678 is stored at word address 1000. Show the byte contents of addresses 1000 to 1003 in big-endian and little-endian machines.</p>
<p class="sol">Solution</p>
<ol><li>The bytes from most to least significant are 12, 34, 56, 78 (hex).</li>
<li>Big-endian puts the most significant first: 1000:12, 1001:34, 1002:56, 1003:78.</li>
<li>Little-endian puts the least significant first: 1000:78, 1001:56, 1002:34, 1003:12.</li></ol>
<div class="tw"><table><tr><th>Address</th><th>1000</th><th>1001</th><th>1002</th><th>1003</th></tr>
<tr><td>Big-endian</td><td>12</td><td>34</td><td>56</td><td>78</td></tr>
<tr><td>Little-endian</td><td>78</td><td>56</td><td>34</td><td>12</td></tr></table></div>
<p class="ans">Answer: as in the table. Characters of a string are stored one per byte in increasing addresses on both machines.</p></div>

<h2>Memory operations</h2>
<ul><li><b>Load</b> (Read, Fetch): the processor sends an address and requests a read; memory returns a copy of the contents (the location is unchanged).</li>
<li><b>Store</b> (Write): the processor sends an address and data; the old contents are overwritten.</li></ul>

<h2>Instruction set architecture and notation</h2>
<p>The <b>instruction set architecture (ISA)</b> is the programmer-visible part of the machine: instructions, registers, addressing modes, data types and memory model. Instructions must support four kinds of operation: data transfer between memory and registers, arithmetic and logic on data, program sequencing and control, and I/O transfer.</p>
<p><b>Register transfer notation</b>: $R1 \leftarrow [LOC]$ means "R1 gets the contents of LOC"; $R3 \leftarrow [R1] + [R2]$.</p>
<p><b>Assembly notation</b> (Hamacher 5th ed., destination last): <code>Move LOC, R1</code> means $R1 \leftarrow [LOC]$; <code>Add R1, R2, R3</code> means $R3 \leftarrow [R1]+[R2]$.</p>

<h2>Instruction formats: 3, 2, 1 and 0 address</h2>
<div class="tw"><table>
<tr><th>Type</th><th class="l">Form</th><th class="l">Meaning</th><th class="l">Notes</th></tr>
<tr><td>3-address</td><td class="l">Add A, B, C</td><td class="l">$C \leftarrow [A]+[B]$</td><td class="l">Short programs, long instructions</td></tr>
<tr><td>2-address</td><td class="l">Add A, B</td><td class="l">$B \leftarrow [A]+[B]$</td><td class="l">One operand is overwritten; needs Move</td></tr>
<tr><td>1-address</td><td class="l">Add A</td><td class="l">$AC \leftarrow [AC]+[A]$</td><td class="l">Implicit accumulator AC; Load/Store move data</td></tr>
<tr><td>0-address</td><td class="l">Add</td><td class="l">pop two, push sum</td><td class="l">Operands on a stack; Push/Pop carry addresses</td></tr>
</table></div>
<p>Fewer addresses per instruction means shorter instructions but more instructions per program.</p>
<svg viewBox="0 0 460 180" class="fig" role="img" aria-label="Field layouts: 3-address has opcode and three address fields; 2-address has opcode and two; 1-address has opcode and one; 0-address has only an opcode">
<text x="10" y="30" font-size="12" class="t-acc">3-addr</text>
<rect x="70" y="14" width="70" height="26" class="s-red f-red"/><text x="105" y="32" font-size="11" text-anchor="middle" class="t-red">opcode</text>
<rect x="140" y="14" width="100" height="26" class="s-blue f-blue"/><text x="190" y="32" font-size="11" text-anchor="middle" class="t-blue">source 1</text>
<rect x="240" y="14" width="100" height="26" class="s-blue f-blue"/><text x="290" y="32" font-size="11" text-anchor="middle" class="t-blue">source 2</text>
<rect x="340" y="14" width="100" height="26" class="s-green f-green"/><text x="390" y="32" font-size="11" text-anchor="middle" class="t-green">destination</text>
<text x="10" y="72" font-size="12" class="t-acc">2-addr</text>
<rect x="70" y="56" width="70" height="26" class="s-red f-red"/><text x="105" y="74" font-size="11" text-anchor="middle" class="t-red">opcode</text>
<rect x="140" y="56" width="100" height="26" class="s-blue f-blue"/><text x="190" y="74" font-size="11" text-anchor="middle" class="t-blue">source</text>
<rect x="240" y="56" width="100" height="26" class="s-green f-green"/><text x="290" y="74" font-size="11" text-anchor="middle" class="t-green">source + dest</text>
<text x="10" y="114" font-size="12" class="t-acc">1-addr</text>
<rect x="70" y="98" width="70" height="26" class="s-red f-red"/><text x="105" y="116" font-size="11" text-anchor="middle" class="t-red">opcode</text>
<rect x="140" y="98" width="100" height="26" class="s-blue f-blue"/><text x="190" y="116" font-size="11" text-anchor="middle" class="t-blue">address</text>
<text x="250" y="116" font-size="11" class="t-mute">+ implicit accumulator</text>
<text x="10" y="156" font-size="12" class="t-acc">0-addr</text>
<rect x="70" y="140" width="70" height="26" class="s-red f-red"/><text x="105" y="158" font-size="11" text-anchor="middle" class="t-red">opcode</text>
<text x="150" y="158" font-size="11" class="t-mute">operands on top of the stack</text>
</svg>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Write programs to evaluate $X = (A+B)\times(C+D)$ using 3-, 2-, 1- and 0-address instructions. Do not change A, B, C, D. Use T as a temporary.</p>
<p class="sol">Solution</p>
<ol><li>3-address (3 instructions): <code>Add A, B, T</code>; <code>Add C, D, X</code>; <code>Multiply T, X, X</code>.</li>
<li>2-address (5 instructions): <code>Move A, T</code>; <code>Add B, T</code>; <code>Move C, X</code>; <code>Add D, X</code>; <code>Multiply T, X</code>.</li>
<li>1-address (7 instructions): <code>Load A</code>; <code>Add B</code>; <code>Store T</code>; <code>Load C</code>; <code>Add D</code>; <code>Multiply T</code>; <code>Store X</code>.</li>
<li>0-address (8 instructions): <code>Push A</code>; <code>Push B</code>; <code>Add</code>; <code>Push C</code>; <code>Push D</code>; <code>Add</code>; <code>Multiply</code>; <code>Pop X</code>. (The postfix form is A B + C D + *.)</li></ol>
<p class="ans">Answer: 3, 5, 7 and 8 instructions respectively.</p></div>
<p>Click through the 0-address program with A = 2, B = 3, C = 4, D = 5 (stack top on the right):</p>
<div class="steps">
<div class="st"><b>Push A.</b> Stack: [2]</div>
<div class="st"><b>Push B.</b> Stack: [2, 3]</div>
<div class="st"><b>Add.</b> Pop 3 and 2, push 5. Stack: [5]</div>
<div class="st"><b>Push C.</b> Stack: [5, 4]</div>
<div class="st"><b>Push D.</b> Stack: [5, 4, 5]</div>
<div class="st"><b>Add.</b> Pop 5 and 4, push 9. Stack: [5, 9]</div>
<div class="st"><b>Multiply.</b> Pop 9 and 5, push 45. Stack: [45]</div>
<div class="st"><b>Pop X.</b> X = 45, stack empty. Check: $(2+3)\times(4+5) = 45$. The program is the postfix form A B + C D + *.</div>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A machine has 32-bit instructions and 12-bit addresses. 250 two-address instructions are defined. Using an expanding opcode, how many one-address instructions can be added?</p>
<p class="sol">Solution</p>
<ol><li>A two-address instruction uses $2\times12 = 24$ bits for addresses, leaving $32-24 = 8$ opcode bits: $2^8 = 256$ patterns.</li>
<li>250 are used, so $256-250 = 6$ patterns are free to act as escape prefixes.</li>
<li>Each prefix leaves 12 bits (the second address field) as extra opcode bits: $2^{12} = 4096$ one-address instructions per prefix.</li>
<li>Total $= 6\times4096 = 24{,}576$.</li></ol>
<p class="ans">Answer: 24,576 one-address instructions.</p></div>

<div class="wex"><p class="lab">Worked example 4 (program size and memory traffic)</p>
<p class="q">For the four programs of Worked example 2, the opcode is 8 bits and every memory address is 16 bits. Find the program size in bytes, and the number of data-memory accesses (reads + writes) each program makes. Assume the 0-address machine keeps its stack in processor registers.</p>
<p class="sol">Solution</p>
<ol><li>Instruction sizes: 3-address $8 + 3(16) = 56$ bits = 7 bytes; 2-address $8 + 32 = 40$ bits = 5 bytes; 1-address $8 + 16 = 24$ bits = 3 bytes; Push/Pop 3 bytes, Add/Multiply 1 byte.</li>
<li>Program sizes: $3\times7 = 21$; $5\times5 = 25$; $7\times3 = 21$; $5\times3 + 3\times1 = 18$ bytes.</li>
<li>Data accesses, 3-address: each instruction reads two operands and writes one: $3\times3 = 9$.</li>
<li>2-address: Move A,T (1 read, 1 write) = 2; Add B,T (2 reads, 1 write) = 3; Move C,X = 2; Add D,X = 3; Multiply T,X = 3. Total 13.</li>
<li>1-address: every instruction touches memory once: 7. 0-address: four Push reads and one Pop write: 5.</li></ol>
<div class="tw"><table><tr><th>Format</th><th>Instructions</th><th>Bytes</th><th>Data accesses</th></tr>
<tr><td>3-address</td><td class="g">3</td><td>21</td><td class="y">9</td></tr>
<tr><td>2-address</td><td>5</td><td class="r">25</td><td class="r">13</td></tr>
<tr><td>1-address</td><td>7</td><td>21</td><td>7</td></tr>
<tr><td>0-address</td><td class="r">8</td><td class="g">18</td><td class="g">5</td></tr></table></div>
<p class="ans">Answer: as in the table. Fewest instructions is not the same as smallest or least memory traffic; this is why registers (cheap to name, no memory access) are used for temporaries in real machines.</p></div>

<div class="wex"><p class="lab">Worked example 5 (expanding opcode)</p>
<p class="q">A machine has 16-bit instructions and 4-bit address fields. It needs 15 three-address, 14 two-address, 31 one-address and 16 zero-address instructions. Show that an expanding opcode makes this possible.</p>
<p class="sol">Solution</p>
<ol><li>Three-address: 4-bit opcode + 12 address bits. $2^4 = 16$ patterns; 15 used (0000 to 1110); 1111 is an escape.</li>
<li>Two-address: 1111 + 4 more opcode bits + 8 address bits: 16 patterns; 14 used, 2 escapes left (1111 1110, 1111 1111).</li>
<li>One-address: each escape + 4 bits + 4 address bits: $2\times16 = 32$ patterns; 31 used, 1 escape left.</li>
<li>Zero-address: that escape + 4 bits = 16 instructions, all 16 bits are opcode.</li></ol>
<p class="ans">Answer: possible: 15 + 14 + 31 + 16 instructions fit exactly.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">A byte-addressable machine has 64-bit words. Which of the addresses 1000, 1004, 2048, 3002 can hold an aligned word? For a 32-bit machine?</p>
<p class="sol">Solution</p>
<ol><li>64-bit (8-byte) words need multiples of 8: $1000 = 8\times125$ yes; 1004 no ($1004/8 = 125.5$); $2048 = 8\times256$ yes; 3002 no.</li>
<li>32-bit words need multiples of 4: 1000, 1004, 2048 yes; 3002 no ($3002/4 = 750.5$).</li></ol>
<p class="ans">Answer: 64-bit: 1000 and 2048. 32-bit: 1000, 1004 and 2048.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: the string "VIT" is stored at address 500 on a big-endian and on a little-endian machine. What is in byte 500?</button><div hidden><p>'V' on both. Characters are stored one per byte in increasing addresses (V at 500, I at 501, T at 502) on both machines; endianness only affects how bytes are numbered inside a multi-byte number.</p></div></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>For "write the program in 3, 2, 1 and 0 address" questions, state your convention (destination last), give each program as a numbered list, and finish with a one-line count comparison. Draw the stack after each 0-address instruction for full marks.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Thinking endianness changes the bit order inside a byte. It only changes the order of bytes within a word.</li>
<li>Giving consecutive 32-bit word addresses as 0, 1, 2 on a byte-addressable machine. They are 0, 4, 8.</li>
<li>Mixing conventions: in Hamacher's 5th edition the destination is the last operand. Say which convention you use in the exam.</li>
<li>In 0-address code, forgetting that Subtract and Divide use the order "second-from-top op top".</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Big-endian</div><div class="bk">Lowest address holds the most significant byte.</div></div>
<div class="flip"><div class="fr">Little-endian</div><div class="bk">Lowest address holds the least significant byte.</div></div>
<div class="flip"><div class="fr">Aligned 32-bit word</div><div class="bk">Starts at a multiple of 4 (0, 4, 8, ...).</div></div>
<div class="flip"><div class="fr">$k$-bit address gives</div><div class="bk">$2^k$ addressable locations (bytes if byte-addressable).</div></div>
<div class="flip"><div class="fr">1-address instructions use</div><div class="bk">An implicit accumulator as source and destination.</div></div>
<div class="flip"><div class="fr">0-address Add</div><div class="bk">Pops the top two stack items and pushes their sum.</div></div>
<div class="flip"><div class="fr">ISA</div><div class="bk">Programmer-visible machine: instructions, registers, addressing modes, data types, memory model.</div></div>
<div class="flip"><div class="fr">Four kinds of instructions</div><div class="bk">Data transfer, arithmetic/logic, sequencing/control, I/O.</div></div>
</div>
`,
  quiz: [
    {q: 'On a little-endian machine, 0xAABBCCDD stored at address 200. Byte at address 200 is', o: ['AA', 'BB', 'CC', 'DD'], a: 3, w: 'Little-endian stores the least significant byte at the lowest address.'},
    {q: 'Which address is NOT aligned for a 64-bit word?', o: ['0', '16', '40', '52'], a: 3, w: '52 is not a multiple of 8.'},
    {q: 'A 1-address instruction uses which implicit operand?', o: ['Stack top', 'Accumulator', 'PC', 'MAR'], a: 1, w: 'The accumulator is the implied source and destination.'},
    {q: 'Evaluating (A+B)*(C+D) with 0-address instructions needs how many instructions (including Pop X)?', o: ['5', '6', '7', '8'], a: 3, w: '4 Push, 2 Add, 1 Multiply, 1 Pop = 8.'},
    {q: 'In Hamacher notation, Add R1, R2, R3 means', o: [String.raw`$R1 \leftarrow [R2]+[R3]$`, String.raw`$R3 \leftarrow [R1]+[R2]$`, String.raw`$R2 \leftarrow [R1]+[R3]$`, 'Add three registers into R0'], a: 1, w: 'The destination is the last operand in the 5th edition.'},
    {q: 'A Load operation', o: ['Destroys the memory contents', 'Copies memory contents into the processor, leaving memory unchanged', 'Writes the processor register into memory', 'Clears the MDR'], a: 1, w: 'Reading is non-destructive in the programmer view.'},
    {q: 'On a big-endian machine, 0xAABBCCDD stored at address 200. The byte at address 203 is', o: ['AA', 'BB', 'CC', 'DD'], a: 3, w: 'Big-endian puts the most significant byte AA at 200, so the least significant DD ends up at 203.'},
    {q: 'On a byte-addressable machine with 32-bit words, the word after the one at 1020 starts at', o: ['1021', '1022', '1024', '1028'], a: 2, w: 'Each 32-bit word is 4 bytes, so consecutive words are 4 addresses apart.'},
    {q: 'Evaluating (A+B)*(C+D) with 1-address instructions needs', o: ['3', '5', '7', '8'], a: 2, w: 'Load A, Add B, Store T, Load C, Add D, Multiply T, Store X: 7. 5 is the 2-address count.'},
    {q: 'Endianness changes', o: ['The bit order inside each byte', 'The order of bytes within a multi-byte word', 'The order of characters in a string', 'The word length'], a: 1, w: 'Only byte order within a word changes. Strings are stored one character per byte in increasing addresses either way.'},
    {q: 'A memory-to-memory 3-address instruction Add A, B, C makes how many data-memory accesses?', o: ['1', '2', '3', '4'], a: 2, w: 'Two operand reads and one result write, plus the instruction fetch itself.'},
    {q: 'Which of these is NOT part of the instruction set architecture?', o: ['The addressing modes', 'The number of programmer-visible registers', 'The size of the cache', 'The instruction formats'], a: 2, w: 'Cache size is an implementation detail invisible to the instruction set; the program runs unchanged whatever the cache size.'},
    {q: 'In 0-address code, Push A; Push B; Subtract computes', o: ['B - A', 'A - B', 'A + B', '-(A + B)'], a: 1, w: 'Subtract computes (second from top) minus (top) = A - B.'},
    {q: 'A 32-bit instruction names three registers out of 32. How many bits remain for the opcode?', o: ['15', '17', '27', '5'], a: 1, w: String.raw`Each register field needs $\log_2 32 = 5$ bits: $3\times5 = 15$; $32 - 15 = 17$.`}
  ],
  exam: [
    {q: 'Explain byte addressability, word alignment, and big-endian and little-endian assignments with a diagram. Show how the 32-bit number 0x0A0B0C0D at address 2000 is stored in each.', m: 8, ans: String.raw`<p>Byte addressability: each byte has its own address; 32-bit words occupy addresses 0, 4, 8, ... Word alignment: a word starts at an address that is a multiple of its size in bytes, so it can be accessed in one memory operation.</p>
<p>Big-endian: lower addresses hold more significant bytes. Little-endian: lower addresses hold less significant bytes. Both use the lowest byte address as the word address.</p>
<div class="tw"><table><tr><th>Address</th><th>2000</th><th>2001</th><th>2002</th><th>2003</th></tr><tr><td>Big</td><td>0A</td><td>0B</td><td>0C</td><td>0D</td></tr><tr><td>Little</td><td>0D</td><td>0C</td><td>0B</td><td>0A</td></tr></table></div>`},
    {q: String.raw`Write programs to evaluate $Y = (A - B) \times C + D$ using three-, two-, one- and zero-address instructions. Compare the formats.`, m: 10, ans: String.raw`<p>3-address (taking <code>Subtract A, B, T</code> to mean $T \leftarrow [A]-[B]$): <code>Subtract A, B, T</code>; <code>Multiply T, C, T</code>; <code>Add T, D, Y</code>. (3)</p>
<p>2-address: <code>Move A, T</code>; <code>Subtract B, T</code> ($T\leftarrow[T]-[B]$); <code>Multiply C, T</code>; <code>Add D, T</code>; <code>Move T, Y</code>. (5)</p>
<p>1-address: <code>Load A</code>; <code>Subtract B</code>; <code>Multiply C</code>; <code>Add D</code>; <code>Store Y</code>. (5)</p>
<p>0-address: <code>Push A</code>; <code>Push B</code>; <code>Subtract</code>; <code>Push C</code>; <code>Multiply</code>; <code>Push D</code>; <code>Add</code>; <code>Pop Y</code>. (8)</p>
<p>Comparison: more addresses per instruction gives fewer but longer instructions and more memory accesses per instruction; fewer addresses gives shorter instructions but longer programs. Stack machines have the shortest instructions.</p>`},
    {q: 'A processor has 16-bit instructions and 8 general registers. (a) If an instruction specifies two registers, how many opcodes are possible? (b) If one register and a 6-bit immediate are used instead, how many?', m: 4, ans: String.raw`<p>(a) Each register field needs $\log_2 8 = 3$ bits; two fields = 6 bits; opcode = $16-6 = 10$ bits = $2^{10} = 1024$ opcodes.</p>
<p>(b) $3+6 = 9$ bits used; opcode $= 7$ bits = 128 opcodes.</p>`},
    {q: 'What is meant by the instruction set architecture? Explain register transfer notation and assembly language notation with examples. List the four types of operations an instruction set must support.', m: 5, ans: String.raw`<p>ISA: the programmer-visible part of the machine: instruction formats and operations, registers, addressing modes, data types and memory model. (1)</p>
<p>RTN: $R1 \leftarrow [LOC]$ (R1 gets the contents of LOC); $R3 \leftarrow [R1]+[R2]$; square brackets mean "contents of". (1.5)</p>
<p>Assembly notation (Hamacher, destination last): <code>Move LOC, R1</code>; <code>Add R1, R2, R3</code>. (1.5)</p>
<p>Operations: data transfer between memory and registers; arithmetic and logic; program sequencing and control; I/O transfers. (1)</p>`},
    {q: String.raw`For $X = (A+B)\times(C+D)$, assume 8-bit opcodes and 16-bit addresses. Compare 3-, 2-, 1- and 0-address programs in number of instructions, program size in bytes and data-memory accesses (stack held in the processor).`, m: 8, ans: String.raw`<p>Programs as in the lesson (3, 5, 7, 8 instructions).</p>
<p>Instruction sizes 7, 5, 3 bytes; 0-address Push/Pop 3 bytes, operations 1 byte.</p>
<p>Sizes: 21, 25, 21, 18 bytes. Data accesses: 9, 13, 7, 5.</p>
<p>Conclusion: fewer addresses give shorter instructions but more of them; total size and memory traffic depend on the mix. Register operands reduce both, which is why load/store machines keep temporaries in registers.</p>`},
    {q: 'A machine has 16-bit instructions and 4-bit address fields. Can it have 15 three-address, 14 two-address, 31 one-address and 16 zero-address instructions? Show the opcode allocation.', m: 6, ans: String.raw`<p>Three-address: opcodes 0000 to 1110 (15); escape 1111.</p>
<p>Two-address: 1111 xxxx with 14 of 16 values used; escapes 1111 1110 and 1111 1111.</p>
<p>One-address: the 2 escapes x 16 = 32 patterns; 31 used; one escape left (e.g. 1111 1111 1111).</p>
<p>Zero-address: that escape + 4 bits = 16 instructions. All fit, so yes.</p>`},
    {q: 'Show how the 32-bit value 0x1A2B3C4D and the string "CAT2" are stored from address 4000 on big-endian and little-endian machines. Is address 4002 aligned for a 32-bit word?', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Address</th><th>4000</th><th>4001</th><th>4002</th><th>4003</th></tr>
<tr><td>Big (number)</td><td>1A</td><td>2B</td><td>3C</td><td>4D</td></tr>
<tr><td>Little (number)</td><td>4D</td><td>3C</td><td>2B</td><td>1A</td></tr>
<tr><td>String (both)</td><td>C</td><td>A</td><td>T</td><td>2</td></tr></table></div>
<p>Strings are stored one character per byte in increasing addresses on both machines. 4002 is not a multiple of 4, so it is not aligned for a 32-bit word.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function run() {
      var out = q('hout'), h = String(q('hw').value).replace(/^0x/i, '').trim().toUpperCase(), a = parseInt(q('ha').value, 10);
      if (!/^[0-9A-F]{1,8}$/.test(h) || !(a >= 0)) { out.textContent = 'Enter up to 8 hex digits and a non-negative address.'; return; }
      while (h.length < 8) h = '0' + h;
      var b = [h.slice(0, 2), h.slice(2, 4), h.slice(4, 6), h.slice(6, 8)];
      var big = [], lit = [];
      for (var i = 0; i < 4; i++) { big.push((a + i) + ': ' + b[i]); lit.push((a + i) + ': ' + b[3 - i]); }
      out.innerHTML = 'Big-endian: ' + big.join(' | ') + '<br>Little-endian: ' + lit.join(' | ') + '<br>Aligned for a 32-bit word: ' + (a % 4 === 0 ? 'yes' : 'no (' + a + ' is not a multiple of 4)');
    }
    q('hgo').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm3-4',
  mod: 3,
  title: 'Instruction sequencing and addressing modes',
  min: 60,
  hy: true,
  html: String.raw`
<p class="lead">Instructions run one after another unless a branch changes the PC. Each operand is found through an addressing mode. Computing the effective address (EA) for each mode is a guaranteed CAT-2 question.</p>

<h2>Straight-line sequencing</h2>
<p>To compute $C = A + B$ with 4-byte instructions starting at address $i$:</p>
<pre><code>i      Move  A, R0
i+4    Add   B, R0
i+8    Move  R0, C</code></pre>
<p>The PC holds $i$, then $i+4$, then $i+8$: it is incremented by 4 after each fetch.</p>
<div class="box def"><p class="t">Straight-line sequencing and the two phases (from your slides)</p>
<p>The processor fetches and executes instructions one at a time in order of increasing addresses: <b>straight-line sequencing</b>. Each instruction has an <b>instruction fetch</b> phase (the word at the address in PC goes into IR) and an <b>instruction execute</b> phase (IR is decoded and the operation is performed). After the instruction at $i+8$, PC holds $i+12$.</p></div>

<h2>Branching and condition codes</h2>
<p>A <b>branch</b> loads a new address into the PC. A <b>conditional branch</b> does so only if a condition holds, otherwise execution falls through. The condition comes from <b>condition code flags</b> set by the last arithmetic or logic operation:</p>
<div class="tw"><table><tr><th>Flag</th><th class="l">Set to 1 when</th></tr>
<tr><td>N</td><td class="l">result is negative</td></tr><tr><td>Z</td><td class="l">result is zero</td></tr>
<tr><td>V</td><td class="l">arithmetic overflow occurred</td></tr><tr><td>C</td><td class="l">a carry-out resulted</td></tr></table></div>
<p>The flags sit together in the <b>condition code register</b> (status register). <code>Branch&gt;0</code> is taken when N = 0 and Z = 0; <code>Branch=0</code> when Z = 1; <code>Branch&lt;0</code> when N = 1.</p>
<div class="wex"><p class="lab">Worked example: setting the flags</p>
<p class="q">An 8-bit processor adds the following pairs (hex). Give the result and the N, Z, V, C flags: (a) 7F + 01, (b) FF + 01, (c) 50 + 90, (d) 90 + 90.</p>
<p class="sol">Solution</p>
<ol><li>(a) 7F + 01 = 80. As signed numbers $127 + 1 = 128$, which does not fit in 8 bits, so V = 1; bit 7 of 80 is 1 so N = 1; Z = 0; no carry out, C = 0.</li>
<li>(b) FF + 01 = 1 00: the 8-bit result is 00 with a carry out. N = 0, Z = 1, V = 0 ($-1 + 1 = 0$ is fine), C = 1.</li>
<li>(c) 50 + 90 = E0: $80 + (-112) = -32$, correct. N = 1, Z = 0, V = 0, C = 0.</li>
<li>(d) 90 + 90 = 1 20: result 20 with carry. $(-112) + (-112) = -224$ overflows, so V = 1; N = 0, Z = 0, C = 1.</li></ol>
<div class="tw"><table><tr><th>Sum</th><th>Result</th><th>N</th><th>Z</th><th>V</th><th>C</th></tr>
<tr><td>7F + 01</td><td>80</td><td class="g">1</td><td>0</td><td class="r">1</td><td>0</td></tr>
<tr><td>FF + 01</td><td>00</td><td>0</td><td class="g">1</td><td>0</td><td class="y">1</td></tr>
<tr><td>50 + 90</td><td>E0</td><td class="g">1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>90 + 90</td><td>20</td><td>0</td><td>0</td><td class="r">1</td><td class="y">1</td></tr></table></div>
<p class="ans">Answer: as in the table. V means the signed answer is wrong; C means an unsigned carry out. They are independent.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write a loop to add $n$ numbers starting at NUM1 (4-byte words) and store the sum in SUM. How many instructions are executed for $n = 100$?</p>
<p class="sol">Solution</p>
<ol><li>Program (R1 counts, R2 points, R0 sums):</li></ol>
<pre><code>        Move      N, R1
        Move      #NUM1, R2
        Clear     R0
LOOP    Add       (R2), R0
        Add       #4, R2
        Decrement R1
        Branch&gt;0  LOOP
        Move      R0, SUM</code></pre>
<ol start="2"><li>Three instructions before the loop, 4 in the loop body (run $n$ times), 1 after: $3 + 4n + 1 = 4n + 4$.</li>
<li>For $n = 100$: $4(100)+4 = 404$.</li></ol>
<p class="ans">Answer: 404 instructions executed (only 8 in the listing).</p></div>
<p>Click through the same loop for $n = 3$ with NUM1 = 2000 holding 10, 20, 30:</p>
<div class="steps">
<div class="st"><b>Set-up.</b> <code>Move N, R1</code>: R1 = 3. <code>Move #NUM1, R2</code>: R2 = 2000. <code>Clear R0</code>: R0 = 0. (3 instructions)</div>
<div class="st"><b>Pass 1.</b> <code>Add (R2), R0</code>: R0 = 0 + M[2000] = 10. <code>Add #4, R2</code>: R2 = 2004. <code>Decrement R1</code>: R1 = 2, so N = 0, Z = 0. <code>Branch&gt;0</code>: taken, back to LOOP.</div>
<div class="st"><b>Pass 2.</b> R0 = 10 + 20 = 30. R2 = 2008. R1 = 1 (N = 0, Z = 0). Branch taken.</div>
<div class="st"><b>Pass 3.</b> R0 = 30 + 30 = 60. R2 = 2012. R1 = 0, so <span class="tag amber">Z = 1</span>. <code>Branch&gt;0</code> is <b>not</b> taken; PC simply moves to the next instruction.</div>
<div class="st"><b>Finish.</b> <code>Move R0, SUM</code>: SUM = 60. Instructions executed $= 3 + 4(3) + 1 = 16 = 4n + 4$.</div>
</div>

<h2>Addressing modes</h2>
<div class="box def"><p class="t">Addressing mode and effective address</p>
<p>An <b>addressing mode</b> is the rule an instruction uses to locate its operand. The <b>effective address (EA)</b> is the memory address where the operand is finally found. Immediate and register modes have no memory EA.</p></div>
<div class="tw"><table>
<tr><th class="l">Mode</th><th class="l">Assembler syntax</th><th class="l">Effective address / operand</th><th class="l">Use</th></tr>
<tr><td class="l">Immediate</td><td class="l">#Value</td><td class="l">Operand = Value (no EA)</td><td class="l">Constants</td></tr>
<tr><td class="l">Register</td><td class="l">Ri</td><td class="l">Operand = [Ri] (no EA)</td><td class="l">Fast temporaries</td></tr>
<tr><td class="l">Absolute (direct)</td><td class="l">LOC</td><td class="l">EA = LOC</td><td class="l">Global variables</td></tr>
<tr><td class="l">Indirect</td><td class="l">(Ri) or (LOC)</td><td class="l">EA = [Ri] or EA = [LOC]</td><td class="l">Pointers</td></tr>
<tr><td class="l">Index</td><td class="l">X(Ri)</td><td class="l">EA = [Ri] + X</td><td class="l">Arrays, record fields</td></tr>
<tr><td class="l">Base with index</td><td class="l">(Ri, Rj)</td><td class="l">EA = [Ri] + [Rj]</td><td class="l">2-D arrays</td></tr>
<tr><td class="l">Base with index and offset</td><td class="l">X(Ri, Rj)</td><td class="l">EA = [Ri] + [Rj] + X</td><td class="l">Arrays of records</td></tr>
<tr><td class="l">Relative</td><td class="l">X(PC)</td><td class="l">EA = [PC] + X</td><td class="l">Branch targets, position-independent code</td></tr>
<tr><td class="l">Autoincrement</td><td class="l">(Ri)+</td><td class="l">EA = [Ri]; then Ri += operand size</td><td class="l">Stepping through lists, Pop</td></tr>
<tr><td class="l">Autodecrement</td><td class="l">-(Ri)</td><td class="l">Ri -= operand size first; then EA = [Ri]</td><td class="l">Push</td></tr>
</table></div>
<div class="box formula"><p class="t">Key rules</p>
<ul><li>Indirection is shown with parentheses: <code>(R1)</code> means "the operand's address is in R1".</li>
<li>In relative mode, PC has already been incremented past the current instruction when EA is computed.</li>
<li>Autoincrement: use, then increment. Autodecrement: decrement, then use.</li></ul></div>
<p>The two memory pictures below use the data from your slides: a two-word instruction "Load to AC" at 200 and 201 (word-addressable), address field 500, next instruction at 202, R1 = 400, XR = 100.</p>
<svg viewBox="0 0 460 285" class="fig" role="img" aria-label="Memory picture for direct, indirect and register indirect modes: direct goes from address field 500 to M[500] = 800; indirect then follows 800 to M[800] = 300; register indirect goes from R1 = 400 to M[400] = 700">
<defs><marker id="m34a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="360" y="10" font-size="10" text-anchor="middle" class="t-mute">memory</text>
<g font-size="11" fill="currentColor"><text x="292" y="31" text-anchor="end" class="t-mute">200</text><text x="292" y="57" text-anchor="end" class="t-mute">201</text><text x="292" y="83" text-anchor="end" class="t-mute">202</text><text x="292" y="109" text-anchor="end" class="t-mute">399</text><text x="292" y="135" text-anchor="end" class="t-mute">400</text><text x="292" y="161" text-anchor="end" class="t-mute">500</text><text x="292" y="187" text-anchor="end" class="t-mute">600</text><text x="292" y="213" text-anchor="end" class="t-mute">702</text><text x="292" y="239" text-anchor="end" class="t-mute">800</text></g>
<rect x="300" y="14" width="120" height="26" class="s-gray f-gray"/><text x="360" y="31" font-size="11" text-anchor="middle" fill="currentColor">Load to AC, mode</text>
<rect x="300" y="40" width="120" height="26" class="s-gray f-gray"/><text x="360" y="57" font-size="11" text-anchor="middle" fill="currentColor">500 (field)</text>
<rect x="300" y="66" width="120" height="26" class="s-gray f-gray"/><text x="360" y="83" font-size="11" text-anchor="middle" fill="currentColor">next instruction</text>
<rect x="300" y="92" width="120" height="26" class="s-gray f-bg"/><text x="360" y="109" font-size="12" text-anchor="middle" fill="currentColor">450</text>
<rect x="300" y="118" width="120" height="26" class="s-green f-green" stroke-width="2"/><text x="360" y="135" font-size="12" text-anchor="middle" class="t-green">700</text>
<rect x="300" y="144" width="120" height="26" class="s-blue f-blue" stroke-width="2"/><text x="360" y="161" font-size="12" text-anchor="middle" class="t-blue">800</text>
<rect x="300" y="170" width="120" height="26" class="s-gray f-bg"/><text x="360" y="187" font-size="12" text-anchor="middle" fill="currentColor">900</text>
<rect x="300" y="196" width="120" height="26" class="s-gray f-bg"/><text x="360" y="213" font-size="12" text-anchor="middle" fill="currentColor">325</text>
<rect x="300" y="222" width="120" height="26" class="s-red f-red" stroke-width="2"/><text x="360" y="239" font-size="12" text-anchor="middle" class="t-red">300</text>
<rect x="10" y="118" width="110" height="26" rx="4" class="s-green f-green" stroke-width="2"/><text x="65" y="135" font-size="12" text-anchor="middle" class="t-green">R1 = 400</text>
<rect x="10" y="144" width="110" height="26" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="65" y="161" font-size="12" text-anchor="middle" class="t-blue">field = 500</text>
<line x1="120" y1="131" x2="296" y2="131" class="s-green" stroke-width="2" marker-end="url(#m34a)"/><text x="205" y="125" font-size="10" text-anchor="middle" class="t-green">register indirect: EA = 400</text>
<line x1="120" y1="157" x2="296" y2="157" class="s-blue" stroke-width="2" marker-end="url(#m34a)"/><text x="205" y="175" font-size="10" text-anchor="middle" class="t-blue">direct: EA = 500</text>
<path d="M422 157 C458 172 458 222 424 235" fill="none" class="s-red" stroke-width="2" marker-end="url(#m34a)"/><text x="452" y="200" font-size="10" text-anchor="end" class="t-red">[500]</text>
<text x="10" y="266" font-size="11" class="t-blue">direct: AC = 800</text><text x="140" y="266" font-size="11" class="t-red">indirect: EA = 800, AC = 300</text><text x="10" y="282" font-size="11" class="t-green">register indirect: AC = 700 (register mode: AC = 400, no memory)</text>
</svg>
<svg viewBox="0 0 460 285" class="fig" role="img" aria-label="Memory picture for indexed, relative, autoincrement and autodecrement modes: XR 100 plus 500 gives 600; PC 202 plus 500 gives 702; autoincrement uses 400 then R1 becomes 401; autodecrement makes R1 399 first and uses 399">
<defs><marker id="m34b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="360" y="10" font-size="10" text-anchor="middle" class="t-mute">memory</text>
<g font-size="11" fill="currentColor"><text x="292" y="31" text-anchor="end" class="t-mute">200</text><text x="292" y="57" text-anchor="end" class="t-mute">201</text><text x="292" y="83" text-anchor="end" class="t-mute">202</text><text x="292" y="109" text-anchor="end" class="t-mute">399</text><text x="292" y="135" text-anchor="end" class="t-mute">400</text><text x="292" y="161" text-anchor="end" class="t-mute">500</text><text x="292" y="187" text-anchor="end" class="t-mute">600</text><text x="292" y="213" text-anchor="end" class="t-mute">702</text><text x="292" y="239" text-anchor="end" class="t-mute">800</text></g>
<rect x="300" y="14" width="120" height="26" class="s-gray f-gray"/><text x="360" y="31" font-size="11" text-anchor="middle" fill="currentColor">Load to AC, mode</text>
<rect x="300" y="40" width="120" height="26" class="s-gray f-gray"/><text x="360" y="57" font-size="11" text-anchor="middle" fill="currentColor">500 (field)</text>
<rect x="300" y="66" width="120" height="26" class="s-gray f-gray"/><text x="360" y="83" font-size="11" text-anchor="middle" fill="currentColor">next instruction</text>
<rect x="300" y="92" width="120" height="26" class="s-teal f-teal" stroke-width="2"/><text x="360" y="109" font-size="12" text-anchor="middle" class="t-teal">450</text>
<rect x="300" y="118" width="120" height="26" class="s-pink f-pink" stroke-width="2"/><text x="360" y="135" font-size="12" text-anchor="middle" class="t-pink">700</text>
<rect x="300" y="144" width="120" height="26" class="s-gray f-bg"/><text x="360" y="161" font-size="12" text-anchor="middle" fill="currentColor">800</text>
<rect x="300" y="170" width="120" height="26" class="s-amber f-amber" stroke-width="2"/><text x="360" y="187" font-size="12" text-anchor="middle" class="t-amber">900</text>
<rect x="300" y="196" width="120" height="26" class="s-purple f-purple" stroke-width="2"/><text x="360" y="213" font-size="12" text-anchor="middle" class="t-purple">325</text>
<rect x="300" y="222" width="120" height="26" class="s-gray f-bg"/><text x="360" y="239" font-size="12" text-anchor="middle" fill="currentColor">300</text>
<rect x="10" y="98" width="110" height="40" rx="4" class="s-teal f-teal" stroke-width="2"/><text x="65" y="115" font-size="12" text-anchor="middle" class="t-teal">R1 = 400</text><text x="65" y="130" font-size="9" text-anchor="middle" class="t-mute">pointer</text>
<rect x="10" y="170" width="110" height="26" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="65" y="187" font-size="12" text-anchor="middle" class="t-amber">XR = 100</text>
<rect x="10" y="196" width="110" height="26" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="65" y="213" font-size="12" text-anchor="middle" class="t-purple">PC = 202</text>
<line x1="120" y1="106" x2="296" y2="106" class="s-teal" stroke-width="2" marker-end="url(#m34b)"/><text x="205" y="100" font-size="10" text-anchor="middle" class="t-teal">-(R1): R1 = 399 first</text>
<line x1="120" y1="128" x2="296" y2="131" class="s-pink" stroke-width="2" marker-end="url(#m34b)"/><text x="205" y="146" font-size="10" text-anchor="middle" class="t-pink">(R1)+: use 400, then R1 = 401</text>
<line x1="120" y1="183" x2="296" y2="183" class="s-amber" stroke-width="2" marker-end="url(#m34b)"/><text x="205" y="177" font-size="10" text-anchor="middle" class="t-amber">indexed: 100 + 500 = 600</text>
<line x1="120" y1="209" x2="296" y2="209" class="s-purple" stroke-width="2" marker-end="url(#m34b)"/><text x="205" y="203" font-size="10" text-anchor="middle" class="t-purple">relative: 202 + 500 = 702</text>
<text x="10" y="266" font-size="11" class="t-amber">indexed: AC = 900</text><text x="150" y="266" font-size="11" class="t-purple">relative: AC = 325</text>
<text x="10" y="282" font-size="11" class="t-pink">autoincrement: AC = 700</text><text x="190" y="282" font-size="11" class="t-teal">autodecrement: AC = 450</text>
</svg>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A two-word instruction <code>Load R0, operand</code> is at addresses 300 and 301 (word-addressable memory); its address field is $X = 600$. The next instruction is at 302. R1 = 500 and R2 = 50. Memory: M[499] = 410, M[500] = 720, M[550] = 330, M[600] = 850, M[650] = 275, M[850] = 190, M[902] = 640. Find the EA and the value loaded into R0 for each mode.</p>
<p class="sol">Solution</p>
<ol><li>Immediate (#600): the operand is in the instruction (at 301): value 600.</li>
<li>Direct (600): EA = 600, value = M[600] = 850.</li>
<li>Indirect ((600)): EA = M[600] = 850, value = M[850] = 190.</li>
<li>Register (R1): value = 500 (no memory access).</li>
<li>Register indirect ((R1)): EA = 500, value = 720.</li>
<li>Index (600(R2)): EA = 600 + 50 = 650, value = 275.</li>
<li>Base with index ((R1, R2)): EA = 500 + 50 = 550, value = 330.</li>
<li>Relative (600(PC)): PC = 302, EA = 302 + 600 = 902, value = 640.</li>
<li>Autoincrement ((R1)+): EA = 500, value = 720, then R1 = 501.</li>
<li>Autodecrement (-(R1)): R1 = 499 first, EA = 499, value = 410.</li></ol>
<div class="tw"><table><tr><th class="l">Mode</th><th>EA</th><th>R0</th></tr>
<tr><td class="l">Immediate</td><td>301</td><td>600</td></tr><tr><td class="l">Direct</td><td>600</td><td>850</td></tr>
<tr><td class="l">Indirect</td><td>850</td><td>190</td></tr><tr><td class="l">Register</td><td>-</td><td>500</td></tr>
<tr><td class="l">Register indirect</td><td>500</td><td>720</td></tr><tr><td class="l">Index</td><td>650</td><td>275</td></tr>
<tr><td class="l">Base with index</td><td>550</td><td>330</td></tr><tr><td class="l">Relative</td><td>902</td><td>640</td></tr>
<tr><td class="l">Autoincrement</td><td>500</td><td>720</td></tr><tr><td class="l">Autodecrement</td><td>499</td><td>410</td></tr></table></div>
<p class="ans">Answer: as in the table.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Rewrite the loop of Worked example 1 using autoincrement mode, and count the instructions executed for $n = 100$.</p>
<p class="sol">Solution</p>
<pre><code>        Move      N, R1
        Move      #NUM1, R2
        Clear     R0
LOOP    Add       (R2)+, R0
        Decrement R1
        Branch&gt;0  LOOP
        Move      R0, SUM</code></pre>
<ol><li>The pointer update is folded into the Add, so the loop body has 3 instructions.</li>
<li>Executed: $3 + 3n + 1 = 3(100) + 4 = 304$.</li></ol>
<p class="ans">Answer: 304 instructions (100 fewer than before).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A 4-byte instruction <code>Branch&gt;0 LOOP</code> is at address 2000, and LOOP is at 1980. What offset is stored if the branch uses relative mode?</p>
<p class="sol">Solution</p>
<ol><li>When EA is computed, PC = 2000 + 4 = 2004.</li>
<li>Offset $X = 1980 - 2004 = -24$.</li></ol>
<p class="ans">Answer: $-24$.</p></div>

<h3>Implied mode and your slides' notation</h3>
<p>Your slides add <b>implied</b> mode: no address field, the operand is fixed by the instruction itself (CMA complement accumulator, INC, DEC, and zero-address stack instructions). They write the modes destination-last, for example <code>Mov #200, R1</code> (immediate), <code>MOV R2, R1</code> (register), <code>MOV (R2), R1</code> (register indirect), <code>MOV 2000, R1</code> (direct), <code>MOV (2000), R1</code> (memory indirect). <b>Displacement</b> addressing is the general form EA = A + [R]; relative (R = PC), index (R = index register XR) and base modes are special cases.</p>

<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">A two-word instruction "Load to AC" is at addresses 200 and 201; its address field (at 201) is 500 and the next instruction is at 202. PC = 200, R1 = 400, XR = 100. Memory: M[399] = 450, M[400] = 700, M[500] = 800, M[600] = 900, M[702] = 325, M[800] = 300. Find the effective address and the value loaded into AC for each addressing mode.</p>
<p class="sol">Solution</p>
<ol><li>Direct: EA = 500, AC = M[500] = 800.</li>
<li>Immediate: the operand is the address field itself, AC = 500 (EA = 201, the word holding it).</li>
<li>Indirect: EA = M[500] = 800, AC = M[800] = 300.</li>
<li>Relative: after fetching both words PC = 202, so EA = 202 + 500 = 702, AC = 325.</li>
<li>Indexed: EA = XR + 500 = 100 + 500 = 600, AC = 900.</li>
<li>Register: AC = [R1] = 400 (no EA).</li>
<li>Register indirect: EA = [R1] = 400, AC = 700.</li>
<li>Autoincrement: EA = 400, AC = 700, then R1 = 401.</li>
<li>Autodecrement: R1 = 399 first, EA = 399, AC = 450.</li></ol>
<div class="tw"><table><tr><th class="l">Mode</th><th>EA</th><th>AC</th></tr>
<tr><td class="l">Direct</td><td>500</td><td>800</td></tr><tr><td class="l">Immediate</td><td>201</td><td>500</td></tr>
<tr><td class="l">Indirect</td><td>800</td><td>300</td></tr><tr><td class="l">Relative</td><td>702</td><td>325</td></tr>
<tr><td class="l">Indexed</td><td>600</td><td>900</td></tr><tr><td class="l">Register</td><td>-</td><td>400</td></tr>
<tr><td class="l">Register indirect</td><td>400</td><td>700</td></tr><tr><td class="l">Autoincrement</td><td>400</td><td>700</td></tr>
<tr><td class="l">Autodecrement</td><td>399</td><td>450</td></tr></table></div>
<p class="ans">Answer: as in the table (this matches the table on your slides; the slide leaves the immediate EA blank because no memory access is needed for the operand).</p></div>

<h3>Index mode for records</h3>
<p>A list of student records, each 16 bytes: ID at offset 0, test scores at offsets 4, 8, 12. With R0 pointing at a record, <code>Add 4(R0), R1</code> adds test 1; after each record, <code>Add #16, R0</code> moves to the next. The offset is fixed, the register moves.</p>

<div class="tool"><p class="tt">Effective-address calculator <span>word-addressable, two-word instruction at PC</span></p>
<div class="row"><label>Mode <select data-x="mode">
<option value="dir">Direct</option><option value="imm">Immediate</option><option value="ind">Indirect</option><option value="rel">Relative</option><option value="idx">Indexed (XR + field)</option><option value="reg">Register (R1)</option><option value="rind">Register indirect (R1)</option><option value="bi">Base with index (R1, XR)</option><option value="ainc">Autoincrement (R1)+</option><option value="adec">Autodecrement -(R1)</option></select></label></div>
<div class="row"><label>Instruction at <input data-x="pc" type="number" value="200" step="1"></label><label>Field <input data-x="x" type="number" value="500" step="1"></label><label>R1 <input data-x="r1" type="number" value="400" step="1"></label><label>XR <input data-x="xr" type="number" value="100" step="1"></label></div>
<div class="row"><label>Memory (address:value) <input data-x="mem" type="text" value="399:450, 400:700, 500:800, 600:900, 702:325, 800:300" size="40"></label>
<button class="btn p" data-x="go" type="button">Find EA</button></div>
<div class="out" data-x="out"></div></div>

<div class="wex"><p class="lab">Worked example 6 (base with index and offset)</p>
<p class="q">A 2-D array of 4-byte words is stored row by row. R1 holds the start address of the current row (R1 = 3000), R2 holds the byte offset of a column within the row (R2 = 12). The instruction is <code>Load 8(R1, R2), R0</code>. Find the EA. What does each part of the address represent?</p>
<p class="sol">Solution</p>
<ol><li>Base with index and offset: EA $= [R1] + [R2] + X = 3000 + 12 + 8 = 3020$.</li>
<li>R1 picks the row, R2 picks the column within it, and the constant 8 picks a field (for example the third word of a record stored there).</li></ol>
<p class="ans">Answer: EA = 3020.</p></div>

<div class="wex"><p class="lab">Worked example 7 (choosing a mode)</p>
<p class="q">Name the best addressing mode for each: (a) adding the constant 1 to a register; (b) reading the variable COUNT at a fixed address; (c) following a pointer held in R3; (d) reading field 2 of a record pointed to by R4; (e) branching back 20 bytes; (f) pushing onto a stack that grows downwards.</p>
<p class="sol">Solution</p>
<ol><li>(a) Immediate: <code>Add #1, R0</code>.</li><li>(b) Absolute (direct): <code>Move COUNT, R0</code>.</li><li>(c) Register indirect: <code>Move (R3), R0</code>.</li>
<li>(d) Index: <code>Move 8(R4), R0</code> if each field is 4 bytes.</li><li>(e) Relative: the offset is added to the updated PC.</li><li>(f) Autodecrement: <code>Move R0, -(SP)</code>.</li></ol>
<p class="ans">Answer: immediate, absolute, register indirect, index, relative, autodecrement.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: R1 = 2000 and Move (R1)+, R0 runs on a byte-addressable machine reading 4-byte words. What is R1 afterwards?</button><div hidden><p>2004. Autoincrement adds the <b>operand size</b>: 4 for words, 1 for bytes. On the word-addressable slide example it adds 1.</p></div></div>

<div class="tw"><table>
<tr><th class="l">Mode</th><th>Memory accesses for the operand</th><th class="l">Speed</th></tr>
<tr><td class="l">Register</td><td class="g">0</td><td class="l g">fastest</td></tr>
<tr><td class="l">Immediate</td><td class="g">0 (already fetched with the instruction)</td><td class="l g">fast</td></tr>
<tr><td class="l">Direct, register indirect, index, relative, auto</td><td class="y">1</td><td class="l y">medium</td></tr>
<tr><td class="l">Memory indirect (LOC)</td><td class="r">2</td><td class="l r">slowest</td></tr>
</table></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>In the EA table question, draw the memory picture first, then fill a table with three columns: mode, EA, value loaded. Say "PC = address of next instruction" before relative mode, and show R1 before and after for the auto modes. Two-word instructions on a word-addressable machine move PC by 2.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using the address of the current instruction in relative mode. Use the updated PC (address of the next instruction).</li>
<li>Autodecrement: decrementing after the access. It decrements first.</li>
<li>Giving an EA for immediate or register mode. The operand is in the instruction or register; there is no memory EA (immediate's operand sits in the instruction word itself).</li>
<li>Counting the listing instead of the executed instructions in loop questions.</li>
<li>Confusing V and C: V is signed overflow, C is unsigned carry out; both, one or neither can be set.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Index mode X(Ri)</div><div class="bk">EA = [Ri] + X.</div></div>
<div class="flip"><div class="fr">Relative mode X(PC)</div><div class="bk">EA = [PC] + X, with PC already pointing to the next instruction.</div></div>
<div class="flip"><div class="fr">Indirect (LOC)</div><div class="bk">EA = [LOC]: memory holds the operand's address; two accesses.</div></div>
<div class="flip"><div class="fr">(Ri)+ vs -(Ri)</div><div class="bk">Autoincrement: use then increment. Autodecrement: decrement then use.</div></div>
<div class="flip"><div class="fr">Immediate #Value</div><div class="bk">Operand is in the instruction; no EA.</div></div>
<div class="flip"><div class="fr">Four flags</div><div class="bk">N negative, Z zero, V overflow, C carry.</div></div>
<div class="flip"><div class="fr">Branch&gt;0 is taken when</div><div class="bk">N = 0 and Z = 0.</div></div>
<div class="flip"><div class="fr">Loop instruction count</div><div class="bk">before + (body x passes) + after; e.g. $3 + 4n + 1$.</div></div>
</div>
`,
  quiz: [
    {q: 'R1 = 1000, X = 20. The EA of 20(R1) is', o: ['20', '1000', '1020', 'M[1020]'], a: 2, w: 'Index mode: EA = [R1] + X = 1020.'},
    {q: 'Which mode is best for accessing a constant like 5?', o: ['Direct', 'Immediate', 'Indirect', 'Relative'], a: 1, w: 'Immediate mode places the constant in the instruction.'},
    {q: 'In -(R2), the register is', o: ['Decremented after use', 'Decremented before use', 'Unchanged', 'Incremented before use'], a: 1, w: 'Autodecrement decrements first, then uses the new value as EA.'},
    {q: 'An instruction at 500 (2 words, word-addressable) uses relative mode with X = 30. EA =', o: ['530', '532', '502', '30'], a: 1, w: 'PC = 502 after the fetch; 502 + 30 = 532.'},
    {q: 'The Z flag is set when', o: ['The result is negative', 'The result is zero', 'A carry-out occurs', 'Overflow occurs'], a: 1, w: 'Z stands for zero.'},
    {q: 'Which mode needs two memory accesses to get the operand (after fetch)?', o: ['Register indirect', 'Memory indirect (LOC)', 'Index', 'Immediate'], a: 1, w: 'One access reads the address stored at LOC, the second reads the operand.'},
    {q: 'A loop body has 5 instructions and runs 50 times; 2 instructions before and 1 after. Total executed?', o: ['8', '250', '253', '255'], a: 2, w: '2 + 5 x 50 + 1 = 253.'},
    {q: 'Using your slide data (instruction at 200-201, field 500, PC = 202 after fetch), relative mode loads AC with', o: ['800', '325', '900', '500'], a: 1, w: 'EA = 202 + 500 = 702 and M[702] = 325. 800 is the direct-mode value; 900 is indexed.'},
    {q: 'Which mode implements Push on a stack that grows towards lower addresses?', o: ['Autoincrement on the destination', 'Autodecrement on the destination', 'Immediate', 'Relative'], a: 1, w: 'Move NEWITEM, -(SP): decrement SP, then store. Autoincrement suits Pop.'},
    {q: String.raw`X(Ri, Rj) with X = 8, [Ri] = 1000, [Rj] = 40. EA =`, o: ['1008', '1040', '1048', '48'], a: 2, w: 'Base with index and offset: 1000 + 40 + 8 = 1048.'},
    {q: '8-bit add 7F + 01. Which flags are set?', o: ['C only', 'N and V', 'Z and C', 'None'], a: 1, w: 'Result 80: bit 7 is 1 (N), and 127 + 1 overflows the signed range (V). No carry out of bit 7, so C = 0.'},
    {q: 'Position-independent code mainly relies on', o: ['Absolute mode', 'Relative mode', 'Memory indirect mode', 'Immediate mode'], a: 1, w: 'Relative addresses are offsets from the PC, so the code works wherever it is loaded. Absolute addresses would need changing.'},
    {q: 'CMA (complement accumulator) is an example of', o: ['Immediate mode', 'Implied mode', 'Direct mode', 'Index mode'], a: 1, w: 'There is no address field; the operand (the accumulator) is implied by the opcode, as your slides say.'},
    {q: 'A loop body of 3 instructions runs 100 times, with 3 instructions before and 1 after. Instructions executed?', o: ['7', '300', '304', '404'], a: 2, w: '3 + 3 x 100 + 1 = 304 (the autoincrement version). 404 is the version with a 4-instruction body.'},
    {q: 'After Decrement R1 makes R1 = 0, Branch>0 LOOP', o: ['Is taken because Z = 1', 'Falls through because Z = 1', 'Is taken because N = 0', 'Causes an overflow'], a: 1, w: 'Branch>0 needs a positive result (N = 0 and Z = 0). Z = 1 means the loop ends.'}
  ],
  exam: [
    {q: 'Explain any eight addressing modes with assembler syntax, EA calculation and an example of use.', m: 10, ans: String.raw`<p>Give the table: immediate (#Value; operand = value), register (Ri; operand = [Ri]), absolute (LOC; EA = LOC), indirect ((Ri) or (LOC); EA = [Ri] or [LOC]), index (X(Ri); EA = [Ri]+X), base with index ((Ri,Rj); EA = [Ri]+[Rj]), base with index and offset (X(Ri,Rj); EA = [Ri]+[Rj]+X), relative (X(PC); EA = [PC]+X), autoincrement ((Ri)+; EA = [Ri] then increment), autodecrement (-(Ri); decrement then EA = [Ri]).</p>
<p>For each add a use: constants, temporaries, globals, pointers, arrays/record fields, 2-D arrays, arrays of records, branches and position-independent code, list traversal and Pop, Push.</p>
<p>Include a numerical illustration like Worked example 2 for full marks.</p>`},
    {q: 'An instruction Load R0, 400 is stored in two words at 200 and 201 (word-addressable). R1 = 300, R2 = 100. M[299] = 50, M[300] = 600, M[400] = 700, M[500] = 800, M[601] = 900, M[602] = 450, M[700] = 350. Find the EA and the operand for: immediate, direct, indirect, register indirect (R1), index 400(R2), relative, autodecrement -(R1).', m: 8, ans: String.raw`<ul><li>Immediate: operand 400 (from word 201).</li>
<li>Direct: EA 400, operand 700.</li>
<li>Indirect: EA = M[400] = 700, operand = M[700] = 350.</li>
<li>Register indirect: EA 300, operand 600.</li>
<li>Index: EA = 400 + 100 = 500, operand 800.</li>
<li>Relative: PC = 202 (next instruction), EA = 202 + 400 = 602, operand 450.</li>
<li>Autodecrement: R1 = 299, EA 299, operand 50.</li></ul>`},
    {q: 'Write an assembly program using index mode to find the sums of three test scores over N student records (16 bytes each: ID, Test1, Test2, Test3) starting at LIST. Store the sums in SUM1, SUM2, SUM3.', m: 8, ans: String.raw`<pre><code>        Move      #LIST, R0
        Clear     R1
        Clear     R2
        Clear     R3
        Move      N, R4
LOOP    Add       4(R0), R1
        Add       8(R0), R2
        Add       12(R0), R3
        Add       #16, R0
        Decrement R4
        Branch&gt;0  LOOP
        Move      R1, SUM1
        Move      R2, SUM2
        Move      R3, SUM3</code></pre>
<p>R0 points at the current record; the fixed offsets 4, 8, 12 select the fields (index mode); R4 counts records. Instructions executed: $5 + 6N + 3 = 6N + 8$.</p>`},
    {q: 'Explain the condition code flags N, Z, V and C. For an 8-bit processor find the result and flags for (a) 7F + 01, (b) FF + 01, (c) 90 + 90 (hex). Which flags does Branch>0 test?', m: 6, ans: String.raw`<p>N = 1 if the result is negative (MSB = 1); Z = 1 if the result is zero; V = 1 on signed overflow; C = 1 on carry out of the MSB. They are held in the condition code (status) register and tested by conditional branches. (2)</p>
<p>(a) 80: N = 1, Z = 0, V = 1, C = 0. (b) 00: N = 0, Z = 1, V = 0, C = 1. (c) 20: N = 0, Z = 0, V = 1, C = 1. (3)</p>
<p>Branch&gt;0 is taken if N = 0 and Z = 0. (1)</p>`},
    {q: 'Trace the program that adds a list of n numbers (Move N, R1; Move #NUM1, R2; Clear R0; LOOP: Add (R2), R0; Add #4, R2; Decrement R1; Branch>0 LOOP; Move R0, SUM) for n = 3 with NUM1 = 2000 holding 10, 20, 30. Show R0, R1, R2 after each pass and count the instructions executed.', m: 6, ans: String.raw`<div class="tw"><table><tr><th>After</th><th>R0</th><th>R1</th><th>R2</th><th>Branch</th></tr>
<tr><td>set-up</td><td>0</td><td>3</td><td>2000</td><td>-</td></tr>
<tr><td>pass 1</td><td>10</td><td>2</td><td>2004</td><td>taken</td></tr>
<tr><td>pass 2</td><td>30</td><td>1</td><td>2008</td><td>taken</td></tr>
<tr><td>pass 3</td><td>60</td><td>0</td><td>2012</td><td>not taken (Z = 1)</td></tr></table></div>
<p>SUM = 60. Executed: $3 + 4\times3 + 1 = 16$ instructions; in general $4n + 4$.</p>`},
    {q: 'Write an assembly program (Hamacher notation, destination last) to find the largest of N signed numbers stored from LIST (4-byte words, N at least 1) and store it in MAX. Use autoincrement where possible and explain the role of the condition codes.', m: 8, ans: String.raw`<pre><code>        Move      #LIST, R2      R2 points to the list
        Move      N, R1          R1 counts the elements
        Move      (R2)+, R0      first element is the current maximum
LOOP    Decrement R1
        Branch=0  DONE           no elements left
        Compare   (R2), R0       flags from [R0] - [element]
        Branch&gt;=0 SKIP           current max is not smaller: keep it
        Move      (R2), R0       new maximum
SKIP    Add       #4, R2         next element
        Branch    LOOP
DONE    Move      R0, MAX</code></pre>
<p>Compare sets N, Z, V from $[R0] - [\text{element}]$ without storing the difference; Branch&gt;=0 tests the signed result. Decrement sets Z when the count runs out. Marks: logic 4, correct modes 2, explanation 2.</p>`},
    {q: 'Explain displacement addressing (EA = A + [R]) and show how relative, index and base modes are special cases. Also explain implied mode with examples.', m: 5, ans: String.raw`<p>Displacement: the instruction holds a constant A and names a register R; EA = A + [R].</p>
<ul><li>Relative: R = PC, so EA = [PC] + X; used for branches and position-independent code.</li>
<li>Index: R = index register (XR) or any Ri, EA = X + [Ri]; the constant is the array base or field offset and the register steps through elements.</li>
<li>Base: the register holds a base address (e.g. the start of a segment or record) and the constant is the displacement within it; base with index adds a second register.</li></ul>
<p>Implied: no address field; the operand is fixed by the opcode, e.g. CMA (complement accumulator), INC, DEC, and zero-address stack instructions.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function mem() {
      var M = {};
      String(q('mem').value).split(',').forEach(function (p) {
        var a = p.split(':');
        if (a.length === 2) { var k = parseInt(a[0], 10), v = parseInt(a[1], 10); if (!isNaN(k) && !isNaN(v)) M[k] = v; }
      });
      return M;
    }
    function run() {
      var m = q('mode').value, X = parseInt(q('x').value, 10), R1 = parseInt(q('r1').value, 10), XR = parseInt(q('xr').value, 10), PC = parseInt(q('pc').value, 10);
      var out = q('out');
      if ([X, R1, XR, PC].some(isNaN)) { out.textContent = 'Fill every box with a whole number.'; return; }
      var M = mem(), ea = null, val = null, note = '';
      if (m === 'imm') { val = X; note = 'The operand is the field itself, fetched with the instruction from word ' + (PC + 1) + '. No memory access for the operand.'; }
      else if (m === 'dir') { ea = X; note = 'EA is the field.'; }
      else if (m === 'ind') {
        if (!(X in M)) { out.textContent = 'Indirect: M[' + X + '] is not in the memory list, so the EA is unknown.'; return; }
        ea = M[X]; note = 'First access reads M[' + X + '] = ' + ea + ' (an address); the second reads the operand.';
      }
      else if (m === 'rel') { ea = PC + 2 + X; note = 'After fetching both words PC = ' + (PC + 2) + '; EA = ' + (PC + 2) + ' + ' + X + '.'; }
      else if (m === 'idx') { ea = XR + X; note = 'EA = [XR] + field = ' + XR + ' + ' + X + '.'; }
      else if (m === 'reg') { val = R1; note = 'The operand is in R1. No EA, no memory access.'; }
      else if (m === 'rind') { ea = R1; note = 'EA = [R1].'; }
      else if (m === 'bi') { ea = R1 + XR; note = 'EA = [R1] + [XR] = ' + R1 + ' + ' + XR + '.'; }
      else if (m === 'ainc') { ea = R1; note = 'Use EA = ' + R1 + ', then R1 becomes ' + (R1 + 1) + '.'; }
      else if (m === 'adec') { ea = R1 - 1; note = 'R1 becomes ' + (R1 - 1) + ' first, then EA = ' + (R1 - 1) + '.'; }
      if (ea !== null) val = (ea in M) ? M[ea] : null;
      out.textContent = 'EA = ' + (ea === null ? 'none' : ea) + ' | AC gets ' + (val === null ? '(M[' + ea + '] not in the memory list)' : val) + ' | ' + note;
    }
    q('go').addEventListener('click', run);
    q('mode').addEventListener('change', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm3-5',
  mod: 3,
  title: 'Assembly language, stacks, queues and subroutines',
  min: 60,
  hy: true,
  html: String.raw`
<p class="lead">Assembly language gives names to instructions and addresses. The stack makes subroutine calls (including nested ones) work. Stack traces with SP values are common 10-mark questions.</p>

<h2>Assembly language</h2>
<p>An <b>assembler</b> translates mnemonics (Move, Add, Branch) and symbolic names into machine code. The source program is translated into an object program, which a <b>loader</b> places in memory.</p>
<div class="tw"><table><tr><th class="l">Assembler directive</th><th class="l">Meaning</th></tr>
<tr><td class="l">SUM EQU 200</td><td class="l">The name SUM stands for the value 200</td></tr>
<tr><td class="l">ORIGIN 204</td><td class="l">Place what follows starting at address 204</td></tr>
<tr><td class="l">N DATAWORD 100</td><td class="l">Reserve a word labelled N with initial value 100</td></tr>
<tr><td class="l">NUM1 RESERVE 400</td><td class="l">Reserve 400 bytes labelled NUM1</td></tr>
<tr><td class="l">END START</td><td class="l">End of source; execution begins at START</td></tr>
<tr><td class="l">RETURN</td><td class="l">Point where control returns to the operating system</td></tr></table></div>
<p>Directives (pseudo-instructions) guide the assembler and produce no machine instruction. A <b>two-pass assembler</b> builds a symbol table in pass 1 (so forward references like a branch to a later label work) and generates code in pass 2. Numbers: <code>#93</code> is decimal, <code>#%01011101</code> is binary, and hexadecimal values carry a hex prefix (the value 5D hex equals 93 decimal).</p>
<div class="wex"><p class="lab">Worked example A (assembler directives and the symbol table)</p>
<p class="q">The source program below adds 100 numbers (Hamacher's example). Find the address of every instruction and the value of every symbol. Instructions and data words are 4 bytes.</p>
<pre><code>SUM     EQU       200
        ORIGIN    204
N       DATAWORD  100
NUM1    RESERVE   400
        ORIGIN    100
START   Move      N, R1
        Move      #NUM1, R2
        Clear     R0
LOOP    Add       (R2), R0
        Add       #4, R2
        Decrement R1
        Branch&gt;0  LOOP
        Move      R0, SUM
        RETURN
        END       START</code></pre>
<p class="sol">Solution</p>
<ol><li>SUM EQU 200: the name SUM means 200; no memory is used.</li>
<li>ORIGIN 204 then N DATAWORD 100: N is the word at 204, holding the value 100 (the count).</li>
<li>NUM1 RESERVE 400: 400 bytes (100 words) from 208 to 607; NUM1 = 208.</li>
<li>ORIGIN 100: code starts at 100. START = 100, then 104, 108; LOOP = 112; 116, 120, 124 (Branch); 128 (Move R0, SUM); RETURN at 132.</li>
<li>END START tells the loader to begin execution at 100.</li></ol>
<div class="tw"><table><tr><th>Symbol</th><th>SUM</th><th>N</th><th>NUM1</th><th>START</th><th>LOOP</th></tr>
<tr><td>Value</td><td class="p">200</td><td class="b">204</td><td class="b">208</td><td class="g">100</td><td class="g">112</td></tr></table></div>
<p class="ans">Answer: the symbol table above. Pass 1 of a two-pass assembler builds exactly this table; pass 2 uses it to fill in addresses such as the branch target LOOP.</p></div>

<h2>Stacks</h2>
<div class="box def"><p class="t">Stack (LIFO) with the stack pointer SP</p>
<p>A stack is a list where items are added and removed only at the <b>top</b>: last in, first out. In Hamacher's convention the stack grows towards <b>lower addresses</b>, and SP points to the current top element.</p>
<p><b>Push</b> (32-bit word): <code>Subtract #4, SP</code> then <code>Move NEWITEM, (SP)</code>, or in one instruction <code>Move NEWITEM, -(SP)</code>.</p>
<p><b>Pop</b>: <code>Move (SP), ITEM</code> then <code>Add #4, SP</code>, or <code>Move (SP)+, ITEM</code>.</p></div>
<svg viewBox="0 0 460 250" class="fig" role="img" aria-label="A stack of words in memory (from your slides): low addresses at the top; SP points to the current top element -28; BOTTOM points to the bottom element 43; push decrements SP and pop increments it">
<defs><marker id="m35a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="230" y="16" font-size="11" text-anchor="middle" class="t-mute">low address</text>
<rect x="170" y="24" width="120" height="26" class="s-gray f-bg"/><text x="230" y="41" font-size="11" text-anchor="middle" class="t-mute">free</text>
<rect x="170" y="50" width="120" height="26" class="s-gray f-bg"/><text x="230" y="67" font-size="11" text-anchor="middle" class="t-mute">free</text>
<rect x="170" y="76" width="120" height="28" class="s-amber f-amber" stroke-width="2"/><text x="230" y="95" font-size="13" text-anchor="middle" class="t-amber">-28</text>
<rect x="170" y="104" width="120" height="28" class="s-blue f-blue" stroke-width="2"/><text x="230" y="123" font-size="13" text-anchor="middle" class="t-blue">17</text>
<rect x="170" y="132" width="120" height="28" class="s-blue f-blue" stroke-width="2"/><text x="230" y="151" font-size="13" text-anchor="middle" class="t-blue">739</text>
<rect x="170" y="160" width="120" height="28" class="s-blue f-blue" stroke-width="2"/><text x="230" y="179" font-size="13" text-anchor="middle" class="t-blue">...</text>
<rect x="170" y="188" width="120" height="28" class="s-green f-green" stroke-width="2"/><text x="230" y="207" font-size="13" text-anchor="middle" class="t-green">43</text>
<text x="230" y="234" font-size="11" text-anchor="middle" class="t-mute">high address</text>
<rect x="30" y="76" width="70" height="28" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="65" y="95" font-size="12" text-anchor="middle" class="t-amber">SP</text>
<line x1="100" y1="90" x2="166" y2="90" class="s-amber" stroke-width="2" marker-end="url(#m35a)"/>
<text x="65" y="122" font-size="10" text-anchor="middle" class="t-mute">current top</text>
<rect x="30" y="188" width="70" height="28" rx="4" class="s-green f-green" stroke-width="2"/><text x="65" y="207" font-size="12" text-anchor="middle" class="t-green">BOTTOM</text>
<line x1="100" y1="202" x2="166" y2="202" class="s-green" stroke-width="2" marker-end="url(#m35a)"/>
<path d="M300 90 C345 90 345 55 300 55" fill="none" class="s-red" stroke-width="2" marker-end="url(#m35a)"/><text x="340" y="50" font-size="11" class="t-red">Push: SP - 4, store</text>
<path d="M300 63 C370 63 370 118 300 118" fill="none" class="s-teal" stroke-width="2" marker-end="url(#m35a)"/><text x="358" y="100" font-size="11" class="t-teal">Pop: read, SP + 4</text>
</svg>
<p>Safe versions check for <b>overflow</b> (pushing when full: SP would go below the stack's lowest allowed address) and <b>underflow</b> (popping when empty).</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">SP = 2000 and the stack is empty (the first item will go at 1996). Push 25, push 17, push 9, then pop once. Show SP and the stack after each step.</p>
<p class="sol">Solution</p>
<ol><li>Push 25: SP = 1996, M[1996] = 25.</li>
<li>Push 17: SP = 1992, M[1992] = 17.</li>
<li>Push 9: SP = 1988, M[1988] = 9.</li>
<li>Pop: item = M[1988] = 9, SP = 1992. (The 9 is still physically in memory but is no longer part of the stack.)</li></ol>
<p class="ans">Answer: final SP = 1992, top of stack = 17, popped value 9.</p></div>

<div class="tool"><p class="tt">Stack simulator <span>4-byte words, stack grows downwards, room for 6 words</span></p>
<div class="row"><label>Initial SP (empty) <input data-x="sp" type="number" value="2000" step="4"></label><button class="btn" data-x="rst" type="button">Reset</button></div>
<div class="row"><label>Value <input data-x="val" type="number" value="25" step="1"></label><button class="btn p" data-x="push" type="button">Push</button><button class="btn" data-x="pop" type="button">Pop</button></div>
<div class="out" data-x="sout"></div></div>

<h2>Queues</h2>
<p>A <b>queue</b> is first in, first out. Items are added at the back and removed from the front, so it needs <b>two pointers</b> and both ends move. To avoid the queue drifting through memory, it is kept in a fixed region and the pointers wrap round: a <b>circular buffer</b>.</p>
<div class="tw"><table><tr><th class="l">Stack</th><th class="l">Queue</th></tr>
<tr><td class="l">LIFO</td><td class="l">FIFO</td></tr><tr><td class="l">One pointer (SP); one end fixed</td><td class="l">Two pointers (IN, OUT); both ends move</td></tr>
<tr><td class="l">Used for subroutine linkage, expression evaluation</td><td class="l">Used for I/O buffers, keyboard input</td></tr></table></div>
<div class="wex"><p class="lab">Worked example B (circular queue)</p>
<p class="q">A queue of bytes uses a fixed buffer at addresses 100 to 104 (5 bytes). IN points to the next free byte and OUT to the oldest item; both start at 100. Show IN, OUT and the contents after: add A, B, C; remove one; add D, E.</p>
<p class="sol">Solution</p>
<ol><li>Add A, B, C: bytes 100, 101, 102 hold A, B, C; IN = 103, OUT = 100.</li>
<li>Remove: A leaves from 100; OUT = 101.</li>
<li>Add D at 103, E at 104; IN would become 105, which is past the end, so it wraps to 100.</li>
<li>Queue now holds B, C, D, E (4 items, OUT = 101, IN = 100). One more item would make IN equal OUT, so with this rule a 5-byte buffer holds at most 4 items (the empty case is IN = OUT).</li></ol>
<p class="ans">Answer: OUT = 101, IN = 100 (wrapped), contents B, C, D, E.</p></div>

<h2>Subroutines</h2>
<p>A <b>subroutine</b> is a block of code called from several places. <code>Call SUB</code> saves the <b>return address</b> (the updated PC, which points to the instruction after the Call) and branches to SUB. <code>Return</code> branches back to the saved address.</p>
<div class="box def"><p class="t">Subroutine linkage</p>
<ul><li><b>Link register</b>: Call stores the return address in a special register. Fast, but a second call would overwrite it.</li>
<li><b>Stack</b>: Call pushes the return address; Return pops it into PC. This supports <b>nesting</b> and recursion, because the last subroutine called is the first to return: exactly LIFO.</li></ul></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">SP = 5000 (stack empty, 4-byte words). The main program has <code>Call SUB1</code> at address 1000. SUB1 starts at 2000 and has <code>Call SUB2</code> at 2040. SUB2 starts at 3000. Instructions are 4 bytes. Trace PC, SP and the stack through both calls and both returns.</p>
<p class="sol">Solution</p>
<ol><li>Call SUB1 (at 1000): return address 1004 is pushed; SP = 4996, M[4996] = 1004; PC = 2000.</li>
<li>Call SUB2 (at 2040): return address 2044 is pushed; SP = 4992, M[4992] = 2044; PC = 3000.</li>
<li>Return in SUB2: pop 2044 into PC; SP = 4996.</li>
<li>Return in SUB1: pop 1004 into PC; SP = 5000.</li></ol>
<div class="tw"><table><tr><th class="l">Event</th><th>PC after</th><th>SP after</th><th class="l">Stack (top first)</th></tr>
<tr><td class="l">Call SUB1</td><td>2000</td><td>4996</td><td class="l">1004</td></tr>
<tr><td class="l">Call SUB2</td><td>3000</td><td>4992</td><td class="l">2044, 1004</td></tr>
<tr><td class="l">Return (SUB2)</td><td>2044</td><td>4996</td><td class="l">1004</td></tr>
<tr><td class="l">Return (SUB1)</td><td>1004</td><td>5000</td><td class="l">empty</td></tr></table></div>
<p class="ans">Answer: the stack returns control in reverse order of calls, which is why nested calls need a stack, not a single link register.</p></div>
<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Processor stack in four snapshots of the nested-call trace: after Call SUB1 it holds 1004; after Call SUB2 it holds 2044 above 1004; after the first Return it holds 1004; after the second it is empty">
<g font-size="11" text-anchor="middle" fill="currentColor">
<text x="60" y="16" class="t-acc">after Call SUB1</text><text x="175" y="16" class="t-acc">after Call SUB2</text><text x="290" y="16" class="t-acc">Return (SUB2)</text><text x="405" y="16" class="t-acc">Return (SUB1)</text>
<rect x="20" y="60" width="80" height="30" class="s-gray f-bg"/><rect x="20" y="90" width="80" height="30" class="s-blue f-blue" stroke-width="2"/><text x="60" y="110" class="t-blue">1004</text>
<rect x="135" y="60" width="80" height="30" class="s-amber f-amber" stroke-width="2"/><text x="175" y="80" class="t-amber">2044</text><rect x="135" y="90" width="80" height="30" class="s-blue f-blue" stroke-width="2"/><text x="175" y="110" class="t-blue">1004</text>
<rect x="250" y="60" width="80" height="30" class="s-gray f-bg"/><text x="290" y="80" class="t-mute">(2044)</text><rect x="250" y="90" width="80" height="30" class="s-blue f-blue" stroke-width="2"/><text x="290" y="110" class="t-blue">1004</text>
<rect x="365" y="60" width="80" height="30" class="s-gray f-bg"/><rect x="365" y="90" width="80" height="30" class="s-gray f-bg"/><text x="405" y="110" class="t-mute">(1004)</text>
<text x="60" y="140" fill="currentColor">SP = 4996</text><text x="175" y="140" fill="currentColor">SP = 4992</text><text x="290" y="140" fill="currentColor">SP = 4996</text><text x="405" y="140" fill="currentColor">SP = 5000</text>
<text x="60" y="158" class="t-green">PC = 2000</text><text x="175" y="158" class="t-green">PC = 3000</text><text x="290" y="158" class="t-green">PC = 2044</text><text x="405" y="158" class="t-green">PC = 1004</text>
</g>
<text x="230" y="182" font-size="10" text-anchor="middle" class="t-mute">rows: 4992 (upper), 4996 (lower); grey = free</text>
</svg>

<h3>Parameter passing</h3>
<p><b>Through registers</b>: the caller puts arguments (e.g. list address and count) in registers before the Call; the result returns in a register. Fast but limited by the number of registers. <b>Through the stack</b>: the caller pushes parameters, calls, and later removes them; the subroutine reaches them with index mode relative to SP, e.g. <code>Move 16(SP), R1</code>.</p>
<div class="box formula"><p class="t">Rule: stack offsets and SP arithmetic</p>
<p>With 4-byte words, an item with $k$ words above it on the stack is at $4k(SP)$. After $p$ pushes and $q$ pops, $SP_{new} = SP_{old} - 4(p - q)$. A Call counts as one push and a Return as one pop.</p></div>
<h3>Stack frame</h3>
<p>Each active subroutine owns a <b>stack frame</b> holding its parameters, return address, the old frame pointer, saved registers and local variables. A <b>frame pointer (FP)</b> points to a fixed place in the frame, so parameters and locals have fixed offsets (e.g. <code>8(FP)</code>) even while SP moves. On entry: <code>Move FP, -(SP)</code>; <code>Move SP, FP</code>. On exit: <code>Move (SP)+, FP</code> after restoring SP.</p>
<svg viewBox="0 0 460 330" class="fig" role="img" aria-label="Stack frame from your slides: saved registers at the top near SP, then three local variables at -12, -8 and -4 from FP, saved FP where FP points, return address, then four parameters at 8, 12, 16 and 20 from FP">
<defs><marker id="m35b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="230" y="14" font-size="10" text-anchor="middle" class="t-mute">low address (top of stack)</text>
<g font-size="12" text-anchor="middle" fill="currentColor">
<rect x="160" y="20" width="140" height="26" class="s-gray f-gray"/><text x="230" y="38" fill="currentColor">saved [R1]</text>
<rect x="160" y="46" width="140" height="26" class="s-gray f-gray"/><text x="230" y="64" fill="currentColor">saved [R0]</text>
<rect x="160" y="72" width="140" height="26" class="s-amber f-amber"/><text x="230" y="90" class="t-amber">localvar3</text>
<rect x="160" y="98" width="140" height="26" class="s-amber f-amber"/><text x="230" y="116" class="t-amber">localvar2</text>
<rect x="160" y="124" width="140" height="26" class="s-amber f-amber"/><text x="230" y="142" class="t-amber">localvar1</text>
<rect x="160" y="150" width="140" height="26" class="s-red f-red" stroke-width="2"/><text x="230" y="168" class="t-red">saved [FP]</text>
<rect x="160" y="176" width="140" height="26" class="s-purple f-purple"/><text x="230" y="194" class="t-purple">return address</text>
<rect x="160" y="202" width="140" height="26" class="s-blue f-blue"/><text x="230" y="220" class="t-blue">param1</text>
<rect x="160" y="228" width="140" height="26" class="s-blue f-blue"/><text x="230" y="246" class="t-blue">param2</text>
<rect x="160" y="254" width="140" height="26" class="s-blue f-blue"/><text x="230" y="272" class="t-blue">param3</text>
<rect x="160" y="280" width="140" height="26" class="s-blue f-blue"/><text x="230" y="298" class="t-blue">param4</text>
</g>
<g font-size="11" class="t-mute"><text x="310" y="90">-12(FP)</text><text x="310" y="116">-8(FP)</text><text x="310" y="142">-4(FP)</text><text x="310" y="168">0(FP)</text><text x="310" y="194">4(FP)</text><text x="310" y="220">8(FP)</text><text x="310" y="246">12(FP)</text><text x="310" y="272">16(FP)</text><text x="310" y="298">20(FP)</text></g>
<rect x="30" y="20" width="70" height="26" rx="4" class="s-acc f-acc" stroke-width="2"/><text x="65" y="38" font-size="12" text-anchor="middle" class="t-acc">SP</text><line x1="100" y1="33" x2="156" y2="33" stroke="currentColor" stroke-width="1.5" marker-end="url(#m35b)"/>
<rect x="30" y="150" width="70" height="26" rx="4" class="s-red f-red" stroke-width="2"/><text x="65" y="168" font-size="12" text-anchor="middle" class="t-red">FP</text><line x1="100" y1="163" x2="156" y2="163" class="s-red" stroke-width="1.5" marker-end="url(#m35b)"/>
<text x="400" y="132" font-size="10" text-anchor="middle" class="t-amber">locals: negative</text><text x="405" y="262" font-size="10" text-anchor="middle" class="t-blue">parameters:</text><text x="405" y="275" font-size="10" text-anchor="middle" class="t-blue">positive offsets</text>
<text x="230" y="324" font-size="10" text-anchor="middle" class="t-mute">high address; the whole shaded block is one subroutine's stack frame</text>
</svg>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Write a subroutine LISTADD that adds N numbers; the caller passes the count in R1 and the list address in R2, and gets the sum in R0.</p>
<p class="sol">Solution</p>
<pre><code>Calling program:
        Move      N, R1
        Move      #NUM1, R2
        Call      LISTADD
        Move      R0, SUM

Subroutine:
LISTADD Clear     R0
LOOP    Add       (R2)+, R0
        Decrement R1
        Branch&gt;0  LOOP
        Return</code></pre>
<ol><li>Parameters go in through R1 and R2; the result comes back in R0.</li>
<li>Call pushes (or links) the address of <code>Move R0, SUM</code>; Return resumes there.</li></ol>
<p class="ans">Answer: as above. If the subroutine used other registers it should save them on the stack first and restore them before Return.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Rewrite LISTADD so that the parameters (list address NUM1 and count N) and the result are passed on the processor stack. The subroutine must save and restore R0 to R2. Show the stack at the deepest point and explain each offset.</p>
<p class="sol">Solution</p>
<pre><code>Calling program:
        Move          #NUM1, -(SP)    push parameters
        Move          N, -(SP)
        Call          LISTADD         (top of stack at level 2)
        Move          4(SP), SUM      save result
        Add           #8, SP          restore top of stack (level 1)

LISTADD MoveMultiple  R0-R2, -(SP)    save registers (level 3)
        Move          16(SP), R1      initialise counter to N
        Move          20(SP), R2      initialise pointer to the list
        Clear         R0
LOOP    Add           (R2)+, R0
        Decrement     R1
        Branch&gt;0      LOOP
        Move          R0, 20(SP)      put result on the stack
        MoveMultiple  (SP)+, R0-R2    restore registers
        Return</code></pre>
<ol><li>Stack at level 3 (top first, 4-byte words): [R2] at 0(SP), [R1] at 4(SP), [R0] at 8(SP), return address at 12(SP), N at 16(SP), NUM1 at 20(SP).</li>
<li>So <code>16(SP)</code> fetches N and <code>20(SP)</code> fetches the list address. The sum overwrites the NUM1 slot.</li>
<li>After MoveMultiple pops three registers and Return pops the return address, SP points to N (level 2); the result is one word above, at <code>4(SP)</code>.</li>
<li><code>Add #8, SP</code> removes the two parameter words, returning the stack to level 1.</li></ol>
<p class="ans">Answer: offsets 16 and 20 reach the parameters because three saved registers and the return address (4 words = 16 bytes) sit above them.</p></div>
<p>Click through the same program with real addresses: SP = 2000 at level 1 (2000 holds the existing top item), the list is at NUM1 = 5000 and N = 3.</p>
<div class="steps">
<div class="st"><b>Move #NUM1, -(SP).</b> SP = 1996, M[1996] = 5000 (the list address: a parameter passed by reference).</div>
<div class="st"><b>Move N, -(SP).</b> SP = 1992, M[1992] = 3 (the count: passed by value).</div>
<div class="st"><b>Call LISTADD.</b> The return address (the address of <code>Move 4(SP), SUM</code>) is pushed: SP = 1988. This is <span class="tag blue">level 2</span>.</div>
<div class="st"><b>MoveMultiple R0-R2, -(SP).</b> [R0] at 1984, [R1] at 1980, [R2] at 1976; SP = 1976 <span class="tag amber">level 3</span>. Now 16(SP) = 1992 holds N and 20(SP) = 1996 holds NUM1.</div>
<div class="st"><b>Loop.</b> R1 = 3, R2 = 5000; the loop adds the three numbers into R0. <code>Move R0, 20(SP)</code> writes the sum into 1996, overwriting the list address.</div>
<div class="st"><b>MoveMultiple (SP)+, R0-R2.</b> Registers restored; SP = 1988. <b>Return</b> pops the return address; SP = 1992 (level 2).</div>
<div class="st"><b>Move 4(SP), SUM.</b> 4(SP) = 1996 holds the sum, copied to SUM. <b>Add #8, SP</b>: SP = 2000, back at level 1. The stack is exactly as before the call.</div>
</div>
<svg viewBox="0 0 460 230" class="fig" role="img" aria-label="LISTADD stack at level 3: SP 1976 holds R2, 1980 R1, 1984 R0, 1988 return address, 1992 N, 1996 NUM1; offsets 0 to 20 from SP">
<g font-size="12" text-anchor="middle" fill="currentColor">
<rect x="170" y="10" width="140" height="28" class="s-gray f-gray"/><text x="240" y="29" fill="currentColor">[R2]</text>
<rect x="170" y="38" width="140" height="28" class="s-gray f-gray"/><text x="240" y="57" fill="currentColor">[R1]</text>
<rect x="170" y="66" width="140" height="28" class="s-gray f-gray"/><text x="240" y="85" fill="currentColor">[R0]</text>
<rect x="170" y="94" width="140" height="28" class="s-purple f-purple" stroke-width="2"/><text x="240" y="113" class="t-purple">return address</text>
<rect x="170" y="122" width="140" height="28" class="s-blue f-blue" stroke-width="2"/><text x="240" y="141" class="t-blue">N</text>
<rect x="170" y="150" width="140" height="28" class="s-green f-green" stroke-width="2"/><text x="240" y="169" class="t-green">NUM1, later the sum</text>
<rect x="170" y="178" width="140" height="28" class="s-gray f-bg"/><text x="240" y="197" class="t-mute">old top (level 1)</text>
</g>
<g font-size="11" text-anchor="end" class="t-mute"><text x="160" y="29">1976</text><text x="160" y="57">1980</text><text x="160" y="85">1984</text><text x="160" y="113">1988</text><text x="160" y="141">1992</text><text x="160" y="169">1996</text><text x="160" y="197">2000</text></g>
<g font-size="11" class="t-acc"><text x="320" y="29">0(SP) level 3</text><text x="320" y="57">4(SP)</text><text x="320" y="85">8(SP)</text><text x="320" y="113">12(SP) level 2 SP</text><text x="320" y="141">16(SP)</text><text x="320" y="169">20(SP)</text><text x="320" y="197">level 1 SP</text></g>
<text x="230" y="224" font-size="10" text-anchor="middle" class="t-mute">offsets are from SP at level 3 (SP = 1976)</text>
</svg>

<div class="wex"><p class="lab">Worked example 5 (frame pointer)</p>
<p class="q">A subroutine is entered with SP = 3000 just after Call pushed its return address; the caller had pushed two parameters before the Call. The subroutine runs <code>Move FP, -(SP)</code>; <code>Move SP, FP</code>; <code>Subtract #8, SP</code> (two local words). Give FP, SP and the addresses of the parameters and locals, as offsets from FP.</p>
<p class="sol">Solution</p>
<ol><li>Return address at 3000; parameters at 3004 (param1, pushed last) and 3008 (param2).</li>
<li><code>Move FP, -(SP)</code>: SP = 2996, old FP saved at 2996. <code>Move SP, FP</code>: FP = 2996.</li>
<li><code>Subtract #8, SP</code>: SP = 2988; locals at 2992 = -4(FP) and 2988 = -8(FP).</li>
<li>Return address = 4(FP) = 3000; param1 = 8(FP) = 3004; param2 = 12(FP) = 3008.</li></ol>
<p class="ans">Answer: FP = 2996, SP = 2988; parameters at 8(FP) and 12(FP), locals at -4(FP) and -8(FP), matching the frame picture.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: SP = 1000. Call SUB at address 400 (4-byte instruction). What are SP, M[SP] and PC just after the Call?</button><div hidden><p>SP = 996, M[996] = 404 (the return address = updated PC), PC = address of SUB. Return will pop 404 into PC and restore SP = 1000.</p></div></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>In every stack question, write SP after each instruction and draw the stack with addresses and offsets. Say "stack grows towards lower addresses, SP points to the top element" at the start: it earns the convention mark and makes your offsets checkable.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Pushing by incrementing SP. With Hamacher's convention the stack grows downwards: Push decrements, Pop increments.</li>
<li>Saving the address of the Call instruction as the return address. It is the address of the <b>next</b> instruction.</li>
<li>Using a single link register for nested calls without saving it: the first return address is lost.</li>
<li>Forgetting that popping does not erase memory; it only moves SP.</li>
<li>Forgetting that the caller must remove pushed parameters after the Return (<code>Add #8, SP</code>), or the stack slowly creeps.</li>
<li>Counting stack offsets without the return address word that Call pushed.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Push in one instruction</div><div class="bk"><code>Move NEWITEM, -(SP)</code></div></div>
<div class="flip"><div class="fr">Pop in one instruction</div><div class="bk"><code>Move (SP)+, ITEM</code></div></div>
<div class="flip"><div class="fr">Return address saved by Call</div><div class="bk">The updated PC: the address of the instruction after the Call.</div></div>
<div class="flip"><div class="fr">Why a stack for nesting?</div><div class="bk">Return addresses are used in LIFO order, the reverse of the calls.</div></div>
<div class="flip"><div class="fr">Link register drawback</div><div class="bk">A nested Call overwrites it unless it is saved first.</div></div>
<div class="flip"><div class="fr">Frame pointer</div><div class="bk">Fixed reference in a stack frame: parameters at +8(FP) up, locals at -4(FP) down.</div></div>
<div class="flip"><div class="fr">Queue needs</div><div class="bk">Two pointers (IN and OUT); kept in a circular buffer.</div></div>
<div class="flip"><div class="fr">Two-pass assembler</div><div class="bk">Pass 1 builds the symbol table; pass 2 generates code, so forward references work.</div></div>
</div>
`,
  quiz: [
    {q: 'With the stack growing towards lower addresses, Push is', o: [String.raw`Move ITEM, (SP)+`, String.raw`Move ITEM, -(SP)`, String.raw`Move (SP)+, ITEM`, String.raw`Move -(SP), ITEM`], a: 1, w: 'Decrement SP first, then store: autodecrement on the destination.'},
    {q: 'A Call at address 600 (4-byte instruction). The return address saved is', o: ['600', '602', '604', 'Address of the subroutine'], a: 2, w: 'The updated PC, 604, is saved.'},
    {q: 'Why is a stack ideal for nested subroutine calls?', o: ['It is faster than registers', 'Returns happen in reverse order of calls (LIFO)', 'It uses no memory', 'It avoids the need for a PC'], a: 1, w: 'The most recently called subroutine returns first.'},
    {q: 'SP = 3000. After three Push and one Pop of 4-byte words, SP =', o: ['2988', '2992', '2996', '3008'], a: 1, w: '3000 - 12 + 4 = 2992.'},
    {q: 'A queue differs from a stack because', o: ['It uses one pointer', 'Both its ends move', 'It is LIFO', 'It cannot be in memory'], a: 1, w: 'Items enter at one end and leave at the other, so two pointers move.'},
    {q: 'An assembler directive such as EQU', o: ['Generates a machine instruction', 'Gives information to the assembler and generates no instruction', 'Is executed at run time', 'Is a branch'], a: 1, w: 'Directives are pseudo-operations for the assembler.'},
    {q: 'Pop in a single instruction (stack grows downwards) is', o: [String.raw`Move -(SP), ITEM`, String.raw`Move (SP)+, ITEM`, String.raw`Move ITEM, (SP)+`, String.raw`Move ITEM, -(SP)`], a: 1, w: 'Read the top item, then increment SP: autoincrement on the source. Move ITEM, -(SP) is a Push.'},
    {q: 'Subroutine linkage with only a link register fails for nested calls because', o: ['It is too slow', 'The second Call overwrites the first return address', 'It cannot hold an address', 'Return cannot read it'], a: 1, w: 'There is one link register; unless the subroutine saves it before calling another, the earlier return address is lost.'},
    {q: 'In the stack-based LISTADD, the subroutine reads N with 16(SP) because above N on the stack sit', o: ['Only the return address', 'Three saved registers and the return address', 'Two parameters', 'The frame pointer only'], a: 1, w: '[R2], [R1], [R0] and the return address: 4 words = 16 bytes.'},
    {q: 'A two-pass assembler is needed mainly to handle', o: ['Comments', 'Forward references to labels defined later', 'Immediate operands', 'Directives like END'], a: 1, w: 'Pass 1 collects every label address, so pass 2 can fill in a branch to a later label.'},
    {q: 'The directive ORIGIN 100 means', o: ['The program has 100 instructions', 'Place the following code or data starting at address 100', 'Reserve 100 bytes', 'Start executing at instruction 100'], a: 1, w: 'ORIGIN sets the assembly address. RESERVE reserves space; END START gives the execution start.'},
    {q: 'The main advantage of a frame pointer over using SP offsets is', o: ['It saves memory', 'Offsets to parameters and locals stay fixed even when SP changes', 'It avoids Call', 'It speeds up the ALU'], a: 1, w: 'SP moves as items are pushed and popped inside the subroutine; FP stays put for the whole call.'},
    {q: 'In Hamacher\'s LISTADD with registers, passing #NUM1 in R2 is an example of', o: ['Passing by value', 'Passing by reference', 'Passing through the stack', 'Immediate return'], a: 1, w: 'The address of the list is passed, not the numbers themselves: pass by reference. N in R1 is passed by value.'},
    {q: 'SP = 4000 (word stack). After Call SUB, then inside SUB two Push and one Pop, then Return, SP =', o: ['3992', '3996', '4000', '4004'], a: 1, w: String.raw`Call: 3996; two pushes: 3988; pop: 3992; Return pops one word: 3996. The pushes and pops inside SUB are unbalanced, so Return would pop the wrong word: a classic bug.`}
  ],
  exam: [
    {q: 'What is a stack? Explain push and pop operations with SP, including checks for overflow and underflow. Why are stacks used for subroutine linkage? Illustrate with a nested call.', m: 10, ans: String.raw`<p>Stack: LIFO list; SP points to top; grows to lower addresses.</p>
<p>Take a stack that may occupy 1500 to 2000, with the bottom element at 2000 (SP = 2004 when empty). Hamacher's <code>Compare src, dst</code> sets the flags from $[dst]-[src]$.</p>
<p>Safe push: <code>Compare #1500, SP</code>; <code>Branch&lt;=0 FULLERROR</code> (SP already at the top limit); <code>Move NEWITEM, -(SP)</code>.</p>
<p>Safe pop: <code>Compare #2000, SP</code>; <code>Branch&gt;0 EMPTYERROR</code> (SP is below the bottom element, so nothing to pop); <code>Move (SP)+, ITEM</code>.</p>
<p>Subroutine linkage: Call pushes the return address and loads PC; Return pops it. Nested calls return in reverse order, matching LIFO; recursion works naturally.</p>
<p>Show a trace like Worked example 2 with SP values (5000, 4996, 4992, 4996, 5000).</p>`},
    {q: 'Explain parameter passing through registers and through the stack. Draw a stack frame and explain the role of the frame pointer.', m: 8, ans: String.raw`<p>Registers: caller loads arguments into agreed registers; fast; limited count; results returned in a register.</p>
<p>Stack: caller pushes parameters, calls; subroutine accesses them via offsets from SP or FP; caller or subroutine removes them after return. Supports any number of parameters and recursion.</p>
<p>Stack frame (top to bottom of memory): saved registers and locals (near SP), old FP (FP points here), return address, parameters. FP stays fixed during the subroutine, so parameters are at fixed positive offsets (e.g. 8(FP), 12(FP)) and locals at negative offsets, even when SP changes. Entry: push FP, FP $\leftarrow$ SP, allocate locals. Exit: SP $\leftarrow$ FP, pop FP, Return.</p>`},
    {q: 'SP = 1000 initially (stack empty). Show the stack contents and SP after: Push 5, Push 8, Pop X, Push 3, Push 6, Pop Y. What are X and Y?', m: 5, ans: String.raw`<ol><li>Push 5: SP 996, [5].</li><li>Push 8: SP 992, [8, 5].</li><li>Pop X: X = 8, SP 996, [5].</li><li>Push 3: SP 992, [3, 5].</li><li>Push 6: SP 988, [6, 3, 5].</li><li>Pop Y: Y = 6, SP 992, [3, 5].</li></ol><p>X = 8, Y = 6, final SP = 992.</p>`},
    {q: 'Write the calling program and subroutine LISTADD that pass the list address and count on the processor stack (registers R0 to R2 saved and restored). Taking SP = 2000 at level 1, NUM1 = 5000 and N = 3, give SP after every stack operation and show the stack at its deepest point with offsets.', m: 10, ans: String.raw`<p>Program as in the lesson (Move #NUM1, -(SP); Move N, -(SP); Call LISTADD; Move 4(SP), SUM; Add #8, SP; LISTADD: MoveMultiple R0-R2, -(SP); Move 16(SP), R1; Move 20(SP), R2; Clear R0; LOOP: Add (R2)+, R0; Decrement R1; Branch&gt;0 LOOP; Move R0, 20(SP); MoveMultiple (SP)+, R0-R2; Return). (4)</p>
<p>SP: 1996 (NUM1 pushed), 1992 (N), 1988 (return address, level 2), 1976 (registers, level 3), 1988 (registers restored), 1992 (Return, level 2), 2000 (Add #8, level 1). (3)</p>
<p>Deepest stack (level 3): 1976 [R2] = 0(SP), 1980 [R1] = 4(SP), 1984 [R0] = 8(SP), 1988 return address = 12(SP), 1992 N = 16(SP), 1996 NUM1 then sum = 20(SP). (3)</p>`},
    {q: 'Explain assembler directives EQU, ORIGIN, DATAWORD, RESERVE and END with an example program. Construct the symbol table for the program that adds 100 numbers (SUM EQU 200; ORIGIN 204; N DATAWORD 100; NUM1 RESERVE 400; ORIGIN 100; START ...). Why is a two-pass assembler used?', m: 8, ans: String.raw`<p>Directives guide the assembler and produce no machine code: EQU names a constant; ORIGIN sets the address for what follows; DATAWORD places an initialised word; RESERVE sets aside a block of bytes; END marks the end of the source and names the start address. (3)</p>
<p>Symbol table: SUM = 200, N = 204 (value 100), NUM1 = 208 (to 607), START = 100, LOOP = 112. (3)</p>
<p>Two passes: a branch can refer to a label defined later (forward reference). Pass 1 assigns addresses to all labels; pass 2 generates machine code using the completed table. (2)</p>`},
    {q: 'Compare stacks and queues. Explain why a queue is implemented as a circular buffer, and trace a 5-byte circular queue (100 to 104, IN and OUT starting at 100) for: add A, B, C; remove one; add D, E.', m: 6, ans: String.raw`<p>Stack: LIFO, one end fixed, one pointer SP; used for subroutine linkage and expression evaluation. Queue: FIFO, items enter at one end and leave at the other, two pointers; used for I/O buffering. (2)</p>
<p>Both ends of a queue move in the same direction, so without wrap-around it would drift through memory; a circular buffer reuses a fixed region by wrapping the pointers back to the start. (1)</p>
<p>Trace: after A, B, C: IN = 103, OUT = 100. Remove A: OUT = 101. Add D (103), E (104): IN wraps to 100. Contents B, C, D, E; one more add would make IN = OUT, which means empty, so the buffer is full at 4 items. (3)</p>`},
    {q: 'Explain subroutine linkage using a link register with a diagram. Why does it fail for nested subroutines, and how does the processor stack solve this?', m: 5, ans: String.raw`<p>Call SUB at 200 (next instruction 204): the processor stores the updated PC, 204, in the link register and loads PC with SUB's address (1000). Return copies the link register into PC, so execution resumes at 204. Draw PC, Link and the two arrows. (2)</p>
<p>If SUB calls SUB2, the new Call overwrites the link register with SUB's return point and the original 204 is lost, unless SUB saves the link register first. (1)</p>
<p>With a stack, Call pushes the return address and Return pops it. Return addresses are produced and consumed in LIFO order, so any depth of nesting (and recursion) works automatically. (2)</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var st = [], sp = 2000, msg = '';
    function draw() {
      var rows = st.slice().reverse().map(function (e, i) { return 'M[' + e.a + '] = ' + e.v + (i === 0 ? '   (top, SP points here)' : ''); });
      q('sout').innerHTML = msg + '<br>SP = ' + sp + '<br>' + (rows.length ? rows.join('<br>') : 'Stack is empty.');
    }
    function reset() {
      var v = parseInt(q('sp').value, 10);
      if (isNaN(v)) { msg = 'Enter a whole-number SP.'; draw(); return; }
      sp = v; st = []; msg = 'Reset: empty stack, SP = ' + v + '. The first item will go at ' + (v - 4) + '.';
      draw();
    }
    q('rst').addEventListener('click', reset);
    q('push').addEventListener('click', function () {
      var v = parseInt(q('val').value, 10);
      if (isNaN(v)) { msg = 'Enter a whole-number value.'; draw(); return; }
      if (st.length >= 6) { msg = 'Overflow: the stack is full (6 words). A safe push would branch to an error routine.'; draw(); return; }
      sp -= 4; st.push({a: sp, v: v}); msg = 'Push ' + v + ': SP = SP - 4 = ' + sp + ', then M[' + sp + '] = ' + v + '.';
      draw();
    });
    q('pop').addEventListener('click', function () {
      if (!st.length) { msg = 'Underflow: the stack is empty. A safe pop would branch to an error routine.'; draw(); return; }
      var e = st.pop(); sp += 4; msg = 'Pop: ITEM = M[' + e.a + '] = ' + e.v + ', then SP = SP + 4 = ' + sp + '. The value stays in memory but is no longer on the stack.';
      draw();
    });
    reset();
  }
});

COURSE.lessons.push({
  id: 'm3-6',
  mod: 3,
  title: 'Other instructions, instruction encoding, and RISC vs CISC',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Beyond Move and Add, instruction sets have logic, shift and rotate instructions. How instructions are packed into words leads to the two design philosophies, RISC and CISC.</p>

<h2>Logic, shift and rotate instructions</h2>
<div class="tw"><table><tr><th class="l">Instruction</th><th class="l">Effect (8-bit example)</th></tr>
<tr><td class="l">LShiftL #n, R</td><td class="l">Shift left n places; zeros enter on the right; last bit out goes to C</td></tr>
<tr><td class="l">LShiftR #n, R</td><td class="l">Shift right; zeros enter on the left</td></tr>
<tr><td class="l">AShiftR #n, R</td><td class="l">Arithmetic right: the sign bit is copied in (divides a signed number by $2^n$)</td></tr>
<tr><td class="l">RotateL / RotateR</td><td class="l">Bits leaving one end re-enter at the other (also copied to C)</td></tr>
<tr><td class="l">RotateLC / RotateRC</td><td class="l">Rotate through the carry flag</td></tr>
<tr><td class="l">And, Or, Not, Xor</td><td class="l">Bitwise logic; And with a mask isolates bits</td></tr></table></div>
<svg viewBox="0 0 460 260" class="fig" role="img" aria-label="Shift and rotate by one place on an 8-bit register with carry flag C: logical shift left, logical shift right, arithmetic shift right copying the sign bit, and rotate left">
<defs><marker id="m36a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<g font-size="12" fill="currentColor">
<text x="10" y="35" class="t-acc">LShiftL</text>
<rect x="40" y="42" width="30" height="24" class="s-amber f-amber"/><text x="55" y="59" text-anchor="middle" class="t-amber">C</text>
<rect x="110" y="42" width="240" height="24" class="s-blue f-blue"/><text x="230" y="59" text-anchor="middle" class="t-blue">R (8 bits)</text>
<line x1="110" y1="54" x2="73" y2="54" stroke="currentColor" stroke-width="1.5" marker-end="url(#m36a)"/>
<line x1="395" y1="54" x2="352" y2="54" stroke="currentColor" stroke-width="1.5" marker-end="url(#m36a)"/><text x="400" y="59" class="t-green">0</text>
<text x="10" y="95" class="t-acc">LShiftR</text>
<rect x="110" y="102" width="240" height="24" class="s-blue f-blue"/><text x="230" y="119" text-anchor="middle" class="t-blue">R</text>
<rect x="390" y="102" width="30" height="24" class="s-amber f-amber"/><text x="405" y="119" text-anchor="middle" class="t-amber">C</text>
<line x1="350" y1="114" x2="387" y2="114" stroke="currentColor" stroke-width="1.5" marker-end="url(#m36a)"/>
<text x="70" y="119" class="t-green">0</text><line x1="82" y1="114" x2="107" y2="114" stroke="currentColor" stroke-width="1.5" marker-end="url(#m36a)"/>
<text x="10" y="155" class="t-acc">AShiftR</text>
<rect x="110" y="162" width="30" height="24" class="s-red f-red"/><text x="125" y="179" text-anchor="middle" class="t-red">s</text>
<rect x="140" y="162" width="210" height="24" class="s-blue f-blue"/><text x="245" y="179" text-anchor="middle" class="t-blue">R</text>
<rect x="390" y="162" width="30" height="24" class="s-amber f-amber"/><text x="405" y="179" text-anchor="middle" class="t-amber">C</text>
<line x1="350" y1="174" x2="387" y2="174" stroke="currentColor" stroke-width="1.5" marker-end="url(#m36a)"/>
<path d="M118 162 C110 145 140 145 132 160" fill="none" class="s-red" stroke-width="1.5" marker-end="url(#m36a)"/><text x="150" y="152" font-size="10" class="t-red">sign bit copied</text>
<text x="10" y="215" class="t-acc">RotateL</text>
<rect x="40" y="222" width="30" height="24" class="s-amber f-amber"/><text x="55" y="239" text-anchor="middle" class="t-amber">C</text>
<rect x="110" y="222" width="240" height="24" class="s-blue f-blue"/><text x="230" y="239" text-anchor="middle" class="t-blue">R</text>
<line x1="110" y1="234" x2="73" y2="234" stroke="currentColor" stroke-width="1.5" marker-end="url(#m36a)"/>
<path d="M115 222 C115 200 345 200 345 220" fill="none" class="s-purple" stroke-width="1.5" marker-end="url(#m36a)"/><text x="230" y="205" font-size="10" text-anchor="middle" class="t-purple">MSB re-enters at the LSB end</text>
</g>
</svg>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">R0 = 01110101. Find R0 and C after LShiftL #2, R0. Separately, R1 = 10011010: find R1 and C after AShiftR #2, R1.</p>
<p class="sol">Solution</p>
<ol><li>LShiftL once: 11101010, bit out 0. Again: 11010100, bit out 1. So R0 = 11010100, C = 1.</li>
<li>AShiftR once: 11001101 (sign 1 copied in), bit out 0. Again: 11100110, bit out 1. So R1 = 11100110, C = 1.</li>
<li>Check the arithmetic shift: 10011010 is $-102$; 11100110 is $-26$; $-102/4 = -25.5$, rounded towards $-\infty$ gives $-26$.</li></ol>
<p class="ans">Answer: R0 = 11010100, C = 1; R1 = 11100110, C = 1.</p></div>

<h2>Encoding machine instructions</h2>
<p>Hamacher's example of a 32-bit <b>one-word</b> instruction: an 8-bit opcode, two 7-bit operand fields (3 bits for the addressing mode, 4 bits for the register), and 10 bits left for other information such as a small offset. <code>Add R1, R2</code> fits easily. <code>Move 24170(R1), R2</code> needs a 16-bit offset, so a <b>second word</b> must follow the instruction. An instruction with two memory addresses, <code>Move LOC1, LOC2</code>, needs three words. Variable-length instructions like these are typical of CISC; fixed one-word instructions are typical of RISC.</p>
<svg viewBox="0 0 460 220" class="fig" role="img" aria-label="Instruction encodings: one word with 8-bit opcode, two 7-bit operand fields and 10 other bits; two words with an index value in the second word; three words with two memory addresses">
<g font-size="11" text-anchor="middle" fill="currentColor">
<text x="10" y="18" text-anchor="start" class="t-acc">(a) one word: Add R1, R2</text>
<rect x="10" y="26" width="96" height="28" class="s-red f-red"/><text x="58" y="44" class="t-red">opcode 8</text>
<rect x="106" y="26" width="36" height="28" class="s-green f-green"/><text x="124" y="44" class="t-green">m 3</text>
<rect x="142" y="26" width="48" height="28" class="s-blue f-blue"/><text x="166" y="44" class="t-blue">reg 4</text>
<rect x="190" y="26" width="36" height="28" class="s-green f-green"/><text x="208" y="44" class="t-green">m 3</text>
<rect x="226" y="26" width="48" height="28" class="s-blue f-blue"/><text x="250" y="44" class="t-blue">reg 4</text>
<rect x="274" y="26" width="120" height="28" class="s-gray f-bg"/><text x="334" y="44" fill="currentColor">other info 10</text>
<text x="420" y="44" class="t-mute">32 bits</text>
<text x="10" y="82" text-anchor="start" class="t-acc">(b) two words: Move 24170(R1), R2</text>
<rect x="10" y="90" width="384" height="26" class="s-gray f-gray"/><text x="202" y="107" fill="currentColor">opcode | source mode + R1 | destination mode + R2 | other</text>
<rect x="10" y="116" width="384" height="26" class="s-amber f-amber"/><text x="202" y="133" class="t-amber">index value 24170</text>
<text x="10" y="164" text-anchor="start" class="t-acc">(c) three words: Move LOC1, LOC2</text>
<rect x="10" y="170" width="128" height="26" class="s-gray f-gray"/><text x="74" y="187" fill="currentColor">opcode word</text>
<rect x="138" y="170" width="128" height="26" class="s-purple f-purple"/><text x="202" y="187" class="t-purple">LOC1 (32 bits)</text>
<rect x="266" y="170" width="128" height="26" class="s-purple f-purple"/><text x="330" y="187" class="t-purple">LOC2 (32 bits)</text>
<text x="230" y="214" class="t-mute">8 + 7 + 7 + 10 = 32 bits: 8 modes, 16 registers</text>
</g>
</svg>

<h2>RISC and CISC</h2>
<div class="box def"><p class="t">Definitions</p>
<p><b>RISC</b> (reduced instruction set computer): a small set of simple instructions, each one word long and executed in about one cycle, with memory reached only through Load and Store. <b>CISC</b> (complex instruction set computer): a large set of instructions of varying length, some doing several steps (memory operand fetch, arithmetic, store) in one instruction.</p></div>
<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">RISC (reduced instruction set)</th><th class="l">CISC (complex instruction set)</th></tr>
<tr><td class="l">Instructions</td><td class="l g">Few, simple, each does one small operation</td><td class="l y">Many, some very powerful (e.g. string copy)</td></tr>
<tr><td class="l">Length</td><td class="l g">Fixed (one word): easy to decode</td><td class="l r">Variable (several words): harder to decode</td></tr>
<tr><td class="l">Memory access</td><td class="l g">Only Load and Store (load/store architecture)</td><td class="l y">Most instructions can access memory</td></tr>
<tr><td class="l">Addressing modes</td><td class="l y">Few</td><td class="l g">Many</td></tr>
<tr><td class="l">Registers</td><td class="l g">Many general-purpose registers</td><td class="l r">Fewer, some special-purpose</td></tr>
<tr><td class="l">Cycles per instruction</td><td class="l g">About 1 (easy to pipeline)</td><td class="l r">Several, varying</td></tr>
<tr><td class="l">Control unit</td><td class="l g">Hardwired (fast)</td><td class="l y">Often microprogrammed</td></tr>
<tr><td class="l">Program size (N)</td><td class="l r">Larger</td><td class="l g">Smaller</td></tr>
<tr><td class="l">Compiler</td><td class="l y">Does more work (scheduling, register allocation)</td><td class="l g">Simpler mapping from high-level code</td></tr>
<tr><td class="l">Examples</td><td class="l">ARM, MIPS, RISC-V</td><td class="l">Intel x86, Motorola 680X0, VAX</td></tr>
</table></div>
<div class="box formula"><p class="t">The trade-off in one line</p>
<p>In $T = N\times S/R$, CISC lowers $N$; RISC lowers $S$ and makes high $R$ easy. Which wins depends on the product.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Write $C = A + B$ for a RISC load/store machine and for a CISC machine with memory-to-memory instructions.</p>
<p class="sol">Solution</p>
<ol><li>RISC: <code>Load R1, A</code>; <code>Load R2, B</code>; <code>Add R1, R2, R3</code>; <code>Store R3, C</code> (4 simple instructions; Hamacher's destination-last order).</li>
<li>CISC: <code>Add A, B, C</code> (1 instruction, three memory addresses, several words long, many cycles).</li></ol>
<p class="ans">Answer: 4 instructions versus 1, but the RISC ones are each one word and about one cycle.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A task compiles to $10^6$ instructions with average CPI 4 on a CISC machine and to $1.5\times10^6$ instructions with CPI 1.2 on a RISC machine. Both run at 1 GHz. Which is faster?</p>
<p class="sol">Solution</p>
<ol><li>$T_{CISC} = 10^6\times4/10^9 = 4$ ms.</li>
<li>$T_{RISC} = 1.5\times10^6\times1.2/10^9 = 1.8$ ms.</li>
<li>Speedup $= 4/1.8 \approx 2.22$.</li></ol>
<p class="ans">Answer: RISC is about 2.22 times faster even though it executes 50% more instructions.</p></div>

<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="Bar chart for worked example 3: CISC executes 1 million instructions taking 4 million cycles; RISC executes 1.5 million instructions taking 1.8 million cycles">
<g font-size="11" fill="currentColor">
<text x="10" y="16" class="t-mute">millions (1 GHz, so cycles in millions = time in ms)</text>
<text x="10" y="48" class="t-amber">CISC N</text><rect x="90" y="36" width="60" height="18" class="s-amber f-amber"/><text x="156" y="50" fill="currentColor">1.0</text>
<text x="10" y="72" class="t-amber">CISC cycles</text><rect x="90" y="60" width="240" height="18" class="d-amber"/><text x="336" y="74" fill="currentColor">4.0 (4 ms)</text>
<text x="10" y="112" class="t-green">RISC N</text><rect x="90" y="100" width="90" height="18" class="s-green f-green"/><text x="186" y="114" fill="currentColor">1.5</text>
<text x="10" y="136" class="t-green">RISC cycles</text><rect x="90" y="124" width="108" height="18" class="d-green"/><text x="204" y="138" fill="currentColor">1.8 (1.8 ms)</text>
<text x="230" y="162" text-anchor="middle" class="t-mute">RISC runs more instructions but far fewer cycles: about 2.22 times faster</text>
</g>
</svg>

<div class="wex"><p class="lab">Worked example 4 (logic instructions: packing BCD digits)</p>
<p class="q">Two ASCII digits '3' (33 hex) and '7' (37 hex) are in bytes LOC and LOC+1. Pack them into one byte PACKED as BCD 37 (0011 0111) using shift and logic instructions.</p>
<p class="sol">Solution</p>
<pre><code>        Move      #LOC, R0       R0 points to the digits
        MoveByte  (R0)+, R1      R1 = 0011 0011 ('3')
        LShiftL   #4, R1         R1 = 0011 0011 0000
        MoveByte  (R0), R2       R2 = 0011 0111 ('7')
        And       #%1111, R2     R2 = 0000 0111 (mask keeps the low 4 bits)
        Or        R2, R1         R1 = 0011 0011 0111
        MoveByte  R1, PACKED     low byte 0011 0111 is stored</code></pre>
<ol><li>The shift moves the first digit into the upper four bits of the byte.</li>
<li>And with 1111 clears the ASCII "3" prefix of the second digit; Or merges the two halves.</li>
<li>MoveByte stores only the low 8 bits, so the leftover 0011 above them is discarded.</li></ol>
<p class="ans">Answer: PACKED = 0011 0111 = BCD 37.</p></div>

<div class="wex"><p class="lab">Worked example 5 (all shifts and rotates on one value)</p>
<p class="q">R0 = 1011 0110 and C = 0. Give R0 and C after each instruction (each starts from the same R0): LShiftL #2, LShiftR #2, AShiftR #2, RotateL #2, RotateR #2, RotateLC #2.</p>
<p class="sol">Solution</p>
<ol><li>LShiftL #2: 0110 1100 (C = 1), then 1101 1000 (C = 0).</li>
<li>LShiftR #2: 0101 1011 (C = 0), then 0010 1101 (C = 1).</li>
<li>AShiftR #2: 1101 1011 (C = 0), then 1110 1101 (C = 1). Check: $-74/4 = -18.5$, rounded down to $-19$ = 1110 1101.</li>
<li>RotateL #2: 0110 1101 (C = 1), then 1101 1010 (C = 0).</li>
<li>RotateR #2: 0101 1011 (C = 0), then 1010 1101 (C = 1).</li>
<li>RotateLC #2: 0110 1100 with C = 1 (old C = 0 entered), then 1101 1001 with C = 0 (old C = 1 entered).</li></ol>
<div class="tw"><table><tr><th>Instruction</th><th>R0</th><th>C</th></tr>
<tr><td>LShiftL #2</td><td>1101 1000</td><td>0</td></tr><tr><td>LShiftR #2</td><td>0010 1101</td><td>1</td></tr>
<tr><td class="y">AShiftR #2</td><td>1110 1101</td><td>1</td></tr><tr><td>RotateL #2</td><td>1101 1010</td><td>0</td></tr>
<tr><td>RotateR #2</td><td>1010 1101</td><td>1</td></tr><tr><td>RotateLC #2</td><td>1101 1001</td><td>0</td></tr></table></div>
<p class="ans">Answer: as in the table.</p></div>

<p>Shifts are also fast multipliers. Click through $R0 \times 10$ with R0 = 13, using $10x = 8x + 2x$:</p>
<div class="steps">
<div class="st"><b>Move R0, R1.</b> R0 = 13, R1 = 13 (keep a copy).</div>
<div class="st"><b>LShiftL #3, R0.</b> Shifting left 3 places multiplies by $2^3$: R0 = 104.</div>
<div class="st"><b>LShiftL #1, R1.</b> R1 = 26.</div>
<div class="st"><b>Add R1, R0.</b> R0 = 104 + 26 = 130 = $13\times10$. Four simple one-cycle instructions replace a slower Multiply: the RISC way of thinking.</div>
</div>

<div class="reveal"><button type="button" class="btn">Try it first: why is the 2-word Move 24170(R1), R2 impossible in a pure RISC machine?</button><div hidden><p>RISC instructions are exactly one word, and memory is touched only by Load and Store. The RISC version would be a Load with a small offset field (or the offset built in a register first), followed by a register move.</p></div></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>The RISC vs CISC 10-mark answer needs eight or more points in a table, two examples of each, and one paragraph tying it to $T = N\times S/R$. A small numerical (like Worked example 3) earns the "apply" marks.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying RISC programs are shorter. They usually have more instructions; each is simpler.</li>
<li>Saying CISC cannot be pipelined. It can (modern x86 translates instructions into simple micro-operations), but it is harder.</li>
<li>Confusing logical and arithmetic right shift: arithmetic copies the sign bit, logical inserts 0.</li>
<li>Rotate versus rotate through carry: RotateL puts the old MSB into the LSB; RotateLC puts the <b>old C</b> into the LSB and the MSB into C.</li>
<li>Forgetting that And with a mask clears bits and Or sets them.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">AShiftR</div><div class="bk">Shift right, copy the sign bit in: divides a signed number by 2 per place (rounding down).</div></div>
<div class="flip"><div class="fr">LShiftL #n</div><div class="bk">Multiply by $2^n$ (if no overflow); zeros enter on the right; last bit out goes to C.</div></div>
<div class="flip"><div class="fr">RotateLC</div><div class="bk">Rotate left through C: old C enters the LSB, MSB goes to C.</div></div>
<div class="flip"><div class="fr">And with a mask</div><div class="bk">Keeps the bits where the mask is 1, clears the rest.</div></div>
<div class="flip"><div class="fr">RISC in one line</div><div class="bk">Few simple fixed-length instructions, load/store, many registers, CPI near 1.</div></div>
<div class="flip"><div class="fr">CISC in one line</div><div class="bk">Many complex variable-length instructions, memory operands, many modes, fewer instructions per program.</div></div>
<div class="flip"><div class="fr">Which term does each attack?</div><div class="bk">CISC lowers N; RISC lowers S and raises R.</div></div>
<div class="flip"><div class="fr">Hamacher one-word format</div><div class="bk">8-bit opcode, two 7-bit operand fields (3 mode + 4 register), 10 spare bits.</div></div>
</div>
`,
  quiz: [
    {q: 'A load/store architecture means', o: ['Every instruction accesses memory', 'Only Load and Store access memory', 'There are no registers', 'Instructions are variable length'], a: 1, w: 'Arithmetic works on registers; only Load/Store touch memory.'},
    {q: 'Which is typical of CISC?', o: ['Fixed-length instructions', 'Hardwired control and CPI near 1', 'Many addressing modes and variable-length instructions', 'Large register file and few instructions'], a: 2, w: 'CISC has rich addressing and variable-length encodings.'},
    {q: 'AShiftR #1 on 1000 0110 gives', o: ['0100 0011', '1100 0011', '0000 1100', '1000 0011'], a: 1, w: 'The sign bit 1 is copied in: 1100 0011.'},
    {q: 'RISC mainly reduces which factor?', o: ['N', 'S (CPI)', 'Memory size', 'Number of registers'], a: 1, w: 'Simple instructions allow CPI near 1 and a fast clock.'},
    {q: 'RotateL #1 on 1011 0001 gives', o: ['0110 0010', '0110 0011', '1101 1000', '0101 1000'], a: 1, w: 'The leftmost 1 re-enters on the right: 0110 0011.'},
    {q: 'LShiftR #1 on 1000 0110 gives', o: ['0100 0011', '1100 0011', '0000 1100', '0000 0011'], a: 0, w: 'A logical shift inserts 0 at the left: 0100 0011. 1100 0011 is the arithmetic shift.'},
    {q: 'R0 = 1011 0110, C = 0. After RotateLC #1, R0 and C are', o: ['0110 1101, C = 1', '0110 1100, C = 1', '0110 1100, C = 0', '1101 1011, C = 0'], a: 1, w: 'Old C (0) enters the LSB and the MSB (1) goes into C. 0110 1101 is plain RotateL.'},
    {q: 'To clear the upper 4 bits of a byte while keeping the lower 4, use', o: ['Or with 0000 1111', 'And with 0000 1111', 'Xor with 1111 0000', 'And with 1111 0000'], a: 1, w: 'And with a mask keeps bits where the mask is 1. Or would set bits; And with 1111 0000 keeps the wrong half.'},
    {q: 'LShiftL #3 on a register holding 6 (no overflow) gives', o: ['9', '18', '48', '24'], a: 2, w: String.raw`Each left shift doubles: $6\times2^3 = 48$.`},
    {q: String.raw`In Hamacher's one-word format, a 4-bit register field allows how many registers?`, o: ['4', '8', '16', '32'], a: 2, w: String.raw`$2^4 = 16$ registers; the 3-bit mode field gives 8 addressing modes.`},
    {q: 'Move LOC1, LOC2 with 32-bit addresses needs how many words?', o: ['1', '2', '3', '4'], a: 2, w: 'The opcode word plus one word for each full 32-bit address.'},
    {q: 'Which is typical of RISC?', o: ['Microprogrammed control and many addressing modes', 'Hardwired control and a large register file', 'Memory-to-memory arithmetic', 'Instructions of 1 to 15 bytes'], a: 1, w: 'Simple instructions decode quickly in hardwired logic; many registers reduce memory traffic. The other options describe CISC.'},
    {q: 'CISC: N = 2 M, CPI 5, 2 GHz. RISC: N = 3.2 M, CPI 1.25, 2.5 GHz. Speedup of RISC?', o: ['1.6', '2.5', '3.125', '5'], a: 2, w: String.raw`$T_{CISC} = 2\times10^6\times5/2\times10^9 = 5$ ms; $T_{RISC} = 3.2\times10^6\times1.25/2.5\times10^9 = 1.6$ ms; $5/1.6 = 3.125$.`},
    {q: 'AShiftR #2 on 1001 1010 (signed -102) gives', o: ['0010 0110 (+38)', '1110 0110 (-26)', '1110 0111 (-25)', '0110 0110 (+102)'], a: 1, w: String.raw`The sign bit is copied in twice: 1110 0110 = -26, i.e. $-102/4 = -25.5$ rounded down.`}
  ],
  exam: [
    {q: 'Compare RISC and CISC architectures in at least eight points. Relate your comparison to the basic performance equation.', m: 10, ans: String.raw`<p>Give the comparison table: number and complexity of instructions, fixed vs variable length, load/store vs memory operands, few vs many addressing modes, many vs few registers, CPI about 1 vs many, hardwired vs microprogrammed control, larger vs smaller programs, more vs less compiler work, examples.</p>
<p>Performance equation $T = N\times S/R$: CISC aims to reduce $N$ with powerful instructions, at the cost of larger $S$ and often lower $R$. RISC accepts larger $N$ but achieves $S \approx 1$ through pipelining and simple decoding, and a high $R$. Overall time depends on the product; with good compilers RISC usually wins.</p>`},
    {q: 'Explain how instructions are encoded in one, two and three words, using Add R1, R2; Move 24170(R1), R2; and Move LOC1, LOC2 as examples.', m: 6, ans: String.raw`<p>One-word 32-bit format: 8-bit opcode, two 7-bit fields (3-bit mode + 4-bit register), 10 bits spare. Add R1, R2 fits in one word.</p>
<p>Move 24170(R1), R2: the 16-bit index value does not fit in the spare bits, so the instruction takes two words; the second word holds 24170.</p>
<p>Move LOC1, LOC2: two full 32-bit addresses are needed, so three words: the opcode word plus one word per address.</p>
<p>RISC avoids multi-word instructions by limiting immediate/offset sizes and using only Load/Store for memory.</p>`},
    {q: 'R0 = 1011 0110 and C = 0. Show R0 and C after each of LShiftL #2, LShiftR #2, AShiftR #2, RotateL #2, RotateR #2 and RotateLC #2 (each applied to the original R0). Explain the difference between rotate and rotate through carry.', m: 6, ans: String.raw`<div class="tw"><table><tr><th>Instruction</th><th>R0</th><th>C</th></tr>
<tr><td>LShiftL #2</td><td>1101 1000</td><td>0</td></tr><tr><td>LShiftR #2</td><td>0010 1101</td><td>1</td></tr>
<tr><td>AShiftR #2</td><td>1110 1101</td><td>1</td></tr><tr><td>RotateL #2</td><td>1101 1010</td><td>0</td></tr>
<tr><td>RotateR #2</td><td>1010 1101</td><td>1</td></tr><tr><td>RotateLC #2</td><td>1101 1001</td><td>0</td></tr></table></div>
<p>Rotate: bits leaving one end re-enter at the other and are also copied into C (an 8-bit circle). Rotate through carry: C is part of the circle (9 bits), so the old C enters the register and the bit leaving goes into C. Marks: 4 for the table, 2 for the explanation.</p>`},
    {q: 'Two ASCII digits are stored in bytes LOC and LOC+1. Write a program using shift and logic instructions that packs them into one byte PACKED as two BCD digits. Trace it for the digits 3 and 7.', m: 6, ans: String.raw`<pre><code>        Move      #LOC, R0
        MoveByte  (R0)+, R1
        LShiftL   #4, R1
        MoveByte  (R0), R2
        And       #%1111, R2
        Or        R2, R1
        MoveByte  R1, PACKED</code></pre>
<p>Trace: R1 = 0011 0011, after the shift 0011 0011 0000; R2 = 0011 0111, after And 0000 0111; Or gives 0011 0011 0111; MoveByte stores 0011 0111 = BCD 37. Marks: program 4, trace 2.</p>`},
    {q: 'A task compiles to 2 million instructions with CPI 5 on a 2 GHz CISC machine, and to 3.2 million instructions with CPI 1.25 on a 2.5 GHz RISC machine. Find both execution times and the speedup. Which RISC features make CPI 1.25 and the higher clock possible?', m: 6, ans: String.raw`<p>$T_{CISC} = 2\times10^6\times5/(2\times10^9) = 5$ ms. $T_{RISC} = 3.2\times10^6\times1.25/(2.5\times10^9) = 1.6$ ms. Speedup $= 5/1.6 = 3.125$. (4)</p>
<p>Features: fixed-length one-word instructions (simple, fast decode), load/store architecture (no memory operands in ALU instructions), few addressing modes, hardwired control, many registers, all of which make pipelining easy (CPI near 1) and allow short clock cycles. (2)</p>`},
    {q: String.raw`Explain with an example how a multiplication by a constant can be done with shifts and additions. Show the instructions to compute $R0 \leftarrow 10 \times [R0]$ and trace them for R0 = 13. When can a left shift give a wrong answer?`, m: 4, ans: String.raw`<p>$10x = 8x + 2x$: Move R0, R1; LShiftL #3, R0; LShiftL #1, R1; Add R1, R0. Trace: 13, 104, 26, 130. (3)</p>
<p>A left shift is wrong when significant bits (or, for signed numbers, a change of the sign bit) are shifted out: overflow. (1)</p>`},
    {q: 'In a 32-bit one-word instruction format with an 8-bit opcode and two operand fields of 3 mode bits and 4 register bits each: (a) how many opcodes, addressing modes and registers are possible? (b) How many bits remain? (c) Which of Add R1, R2; Move 24170(R1), R2; Move LOC1, LOC2 fit in one word, and why?', m: 5, ans: String.raw`<p>(a) $2^8 = 256$ opcodes, $2^3 = 8$ modes, $2^4 = 16$ registers. (b) $32 - 8 - 7 - 7 = 10$ bits. (2)</p>
<p>(c) Add R1, R2 fits (two register fields). Move 24170(R1), R2 does not: 24170 needs 15 bits as an unsigned number (16 as signed), more than the 10 spare bits, so a second word holds it. Move LOC1, LOC2 needs two 32-bit addresses, so three words. (3)</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm3-7',
  mod: 3,
  title: 'Basic input/output operations (program-controlled I/O)',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">The processor is millions of times faster than a keyboard or a display, so it must wait for each device. Program-controlled I/O does this with status flags and wait loops. This is the last topic of Module 3 in your syllabus and leads straight into interrupts and DMA in Module 4.</p>

<h2>The speed problem</h2>
<p>A person types a few characters per second; a display link can take several thousand characters per second; the processor executes millions of instructions per second. Data transfers must therefore be <b>synchronised</b>: on output the processor sends one character and waits until the display signals it has taken it; on input it waits until a key has been struck and its code is ready in a buffer.</p>

<h2>Device interface: buffers and status flags</h2>
<div class="box def"><p class="t">Keyboard and display interface (Hamacher, your slides)</p>
<ul><li><b>DATAIN</b>: 8-bit buffer register holding the code of the key just struck.</li>
<li><b>SIN</b>: status flag set to 1 when a valid character is in DATAIN; cleared to 0 automatically when the processor reads DATAIN.</li>
<li><b>DATAOUT</b>: buffer register that receives a character for the display.</li>
<li><b>SOUT</b>: status flag that is 1 when the display is ready to receive a character; cleared to 0 when a character is written into DATAOUT.</li></ul>
<p>The buffers and flags together are the <b>device interface</b>. Striking a key does not by itself show the character on screen: one block of code reads it, another block sends it to the display.</p></div>
<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="Processor on a bus with two device interfaces: the keyboard interface holds DATAIN and the SIN flag; the display interface holds DATAOUT and the SOUT flag">
<defs><marker id="m37a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="20" y="10" width="100" height="38" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="70" y="34" font-size="12" text-anchor="middle" class="t-amber">Processor</text>
<rect x="20" y="66" width="420" height="10" rx="3" class="s-acc f-acc"/><text x="450" y="62" font-size="10" text-anchor="end" class="t-acc">bus</text>
<line x1="70" y1="48" x2="70" y2="66" stroke="currentColor" stroke-width="2"/>
<rect x="150" y="96" width="130" height="58" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="215" y="116" font-size="12" text-anchor="middle" class="t-blue">DATAIN (8 bits)</text>
<rect x="170" y="124" width="90" height="22" rx="4" class="s-red f-red"/><text x="215" y="140" font-size="11" text-anchor="middle" class="t-red">SIN flag</text>
<rect x="300" y="96" width="140" height="58" rx="6" class="s-green f-green" stroke-width="2"/><text x="370" y="116" font-size="12" text-anchor="middle" class="t-green">DATAOUT</text>
<rect x="325" y="124" width="90" height="22" rx="4" class="s-red f-red"/><text x="370" y="140" font-size="11" text-anchor="middle" class="t-red">SOUT flag</text>
<line x1="215" y1="76" x2="215" y2="96" stroke="currentColor" stroke-width="2"/><line x1="370" y1="76" x2="370" y2="96" stroke="currentColor" stroke-width="2"/>
<rect x="150" y="170" width="130" height="26" rx="5" class="s-gray f-gray"/><text x="215" y="188" font-size="11" text-anchor="middle" fill="currentColor">Keyboard</text>
<rect x="300" y="170" width="140" height="26" rx="5" class="s-gray f-gray"/><text x="370" y="188" font-size="11" text-anchor="middle" fill="currentColor">Display</text>
<line x1="215" y1="170" x2="215" y2="156" stroke="currentColor" stroke-width="1.5" marker-end="url(#m37a)"/>
<line x1="370" y1="156" x2="370" y2="168" stroke="currentColor" stroke-width="1.5" marker-end="url(#m37a)"/>
<text x="20" y="110" font-size="10" class="t-blue">key: code to DATAIN</text><text x="20" y="124" font-size="10" class="t-blue">and SIN = 1; reading</text><text x="20" y="138" font-size="10" class="t-blue">DATAIN clears SIN</text>
<text x="20" y="160" font-size="10" class="t-green">display ready: SOUT = 1</text><text x="20" y="174" font-size="10" class="t-green">writing DATAOUT clears it</text>
</svg>

<div class="box formula"><p class="t">Formula: cost of polling</p>
$$\text{instructions per character} = \frac{\text{processor instructions per second}}{\text{characters per second}}, \qquad \text{passes} = \frac{\text{that}}{\text{instructions per pass}}$$
<p>Wasted fraction $\approx 1 - \dfrac{\text{useful instructions per character}}{\text{instructions per character}}$.</p></div>

<h2>Wait loops</h2>
<p>In pseudo-instructions (your slides):</p>
<pre><code>READWAIT   Branch to READWAIT if SIN = 0
           Input from DATAIN to R1

WRITEWAIT  Branch to WRITEWAIT if SOUT = 0
           Output from R1 to DATAOUT</code></pre>
<p>The processor <b>polls</b> the flag in a tight loop. Reading DATAIN clears SIN; writing DATAOUT clears SOUT.</p>
<svg viewBox="0 0 460 210" class="fig" role="img" aria-label="Flowchart of the read-and-echo loop: test SIN, loop while 0; read DATAIN into memory; test SOUT, loop while 0; write DATAOUT; if the character is not CR go back to the start">
<defs><marker id="m37b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<g font-size="11" text-anchor="middle">
<polygon points="70,20 120,45 70,70 20,45" class="s-blue f-blue" stroke-width="2"/><text x="70" y="49" class="t-blue">SIN = 1?</text>
<rect x="150" y="30" width="110" height="30" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="205" y="49" class="t-blue">read DATAIN</text>
<polygon points="320,20 370,45 320,70 270,45" class="s-green f-green" stroke-width="2"/><text x="320" y="49" class="t-green">SOUT = 1?</text>
<rect x="340" y="110" width="110" height="30" rx="5" class="s-green f-green" stroke-width="2"/><text x="395" y="129" class="t-green">write DATAOUT</text>
<polygon points="205,100 265,125 205,150 145,125" class="s-amber f-amber" stroke-width="2"/><text x="205" y="129" class="t-amber">char = CR?</text>
<rect x="160" y="172" width="90" height="28" rx="5" class="s-gray f-gray"/><text x="205" y="190" fill="currentColor">done</text>
</g>
<path d="M45 32 C10 0 0 60 22 48" fill="none" class="s-red" stroke-width="1.5" marker-end="url(#m37b)"/><text x="8" y="14" font-size="10" class="t-red">0: wait</text>
<line x1="120" y1="45" x2="148" y2="45" stroke="currentColor" stroke-width="1.5" marker-end="url(#m37b)"/>
<line x1="260" y1="45" x2="268" y2="45" stroke="currentColor" stroke-width="1.5" marker-end="url(#m37b)"/>
<path d="M345 32 C380 0 400 30 368 42" fill="none" class="s-red" stroke-width="1.5" marker-end="url(#m37b)"/><text x="392" y="14" font-size="10" class="t-red">0: wait</text>
<line x1="345" y1="58" x2="388" y2="108" stroke="currentColor" stroke-width="1.5" marker-end="url(#m37b)"/>
<line x1="340" y1="125" x2="268" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#m37b)"/>
<line x1="205" y1="150" x2="205" y2="170" stroke="currentColor" stroke-width="1.5" marker-end="url(#m37b)"/><text x="215" y="164" font-size="10" fill="currentColor">yes</text>
<path d="M145 125 L70 125 L70 73" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#m37b)"/><text x="100" y="120" font-size="10" fill="currentColor">no</text>
</svg>
<h3>Memory-mapped I/O</h3>
<p>Most machines give DATAIN, DATAOUT and the status registers ordinary memory addresses, so normal instructions do I/O: <code>MoveByte DATAIN, R1</code> reads a character and <code>MoveByte R1, DATAOUT</code> displays one. If SIN and SOUT are bit 3 of registers INSTATUS and OUTSTATUS:</p>
<pre><code>READWAIT   Testbit   #3, INSTATUS
           Branch=0  READWAIT
           MoveByte  DATAIN, R1

WRITEWAIT  Testbit   #3, OUTSTATUS
           Branch=0  WRITEWAIT
           MoveByte  R1, DATAOUT</code></pre>
<p>The alternative, <b>I/O-mapped (isolated) I/O</b>, uses a separate address space and special In/Out instructions.</p>
<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="Memory-mapped I/O puts device registers inside the one address space next to RAM; isolated I/O has a separate I/O address space reached with In and Out instructions">
<g font-size="11" text-anchor="middle">
<text x="115" y="16" class="t-acc">Memory-mapped I/O</text><text x="345" y="16" class="t-acc">Isolated (I/O-mapped) I/O</text>
<rect x="55" y="26" width="120" height="110" class="s-purple f-purple" stroke-width="2"/><text x="115" y="85" class="t-purple">RAM</text>
<rect x="55" y="136" width="120" height="16" class="s-blue f-blue"/><text x="115" y="148" class="t-blue">DATAIN</text>
<rect x="55" y="152" width="120" height="16" class="s-green f-green"/><text x="115" y="164" class="t-green">DATAOUT</text>
<rect x="55" y="168" width="120" height="16" class="s-red f-red"/><text x="115" y="180" class="t-red">STATUS regs</text>
<text x="115" y="198" class="t-mute">one space: any Move instruction</text>
<rect x="250" y="26" width="90" height="158" class="s-purple f-purple" stroke-width="2"/><text x="295" y="105" class="t-purple">RAM only</text>
<rect x="360" y="110" width="80" height="74" class="s-amber f-amber" stroke-width="2"/><text x="400" y="140" class="t-amber">I/O ports</text><text x="400" y="156" class="t-amber">(own space)</text>
<text x="345" y="198" class="t-mute">needs special In / Out instructions</text>
</g>
</svg>
<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">Memory-mapped I/O</th><th class="l">I/O-mapped (isolated) I/O</th></tr>
<tr><td class="l">Address space</td><td class="l y">Shared with memory (uses some addresses)</td><td class="l g">Separate I/O space</td></tr>
<tr><td class="l">Instructions</td><td class="l g">Ordinary Move, Testbit, Compare</td><td class="l r">Special In and Out only</td></tr>
<tr><td class="l">Addressing modes for I/O</td><td class="l g">All of them</td><td class="l r">Usually few</td></tr>
<tr><td class="l">Decoding</td><td class="l y">Full address decode</td><td class="l g">Simple for a few devices</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">Write a program that reads a line of characters from the keyboard, stores them in memory starting at LOC, and echoes each character to the display. The line ends with a carriage return (CR).</p>
<p class="sol">Solution</p>
<pre><code>        Move      #LOC, R0        R0 points to the first storage location
READ    TestBit   #3, INSTATUS    wait for a character in DATAIN
        Branch=0  READ
        MoveByte  DATAIN, (R0)    store the character (clears SIN)
ECHO    TestBit   #3, OUTSTATUS   wait for the display to be ready
        Branch=0  ECHO
        MoveByte  (R0), DATAOUT   send it to the display (clears SOUT)
        Compare   #CR, (R0)+      was it CR? also advance the pointer
        Branch!=0 READ            if not, read the next character</code></pre>
<ol><li>R0 is a pointer, advanced by autoincrement in the Compare, so successive characters go to successive bytes.</li>
<li>Each character costs one pass through each wait loop; most of the processor's time is spent polling.</li></ol>
<p class="ans">Answer: as above (written as Branch&ne;0 on the slides).</p></div>
<p>Click through the program when the user types H, I and then Enter (CR), with LOC = 1000:</p>
<div class="steps">
<div class="st"><b>Start.</b> R0 = 1000. The processor loops in READ: SIN = 0, so Branch=0 keeps jumping back.</div>
<div class="st"><b>Key H.</b> The keyboard puts the code of H in DATAIN and sets <span class="tag blue">SIN = 1</span>. TestBit sees 1, the branch falls through. <code>MoveByte DATAIN, (R0)</code>: M[1000] = H, and reading DATAIN clears SIN to 0.</div>
<div class="st"><b>Echo H.</b> ECHO waits until <span class="tag green">SOUT = 1</span>, then <code>MoveByte (R0), DATAOUT</code> sends H to the display; SOUT drops to 0 until the display is ready again.</div>
<div class="st"><b>Compare #CR, (R0)+.</b> H is not CR, so Z = 0; R0 becomes 1001. <code>Branch!=0 READ</code> is taken.</div>
<div class="st"><b>Key I.</b> Same cycle: M[1001] = I, echoed, R0 = 1002, back to READ.</div>
<div class="st"><b>Key Enter.</b> M[1002] = CR, echoed. Compare finds CR: <span class="tag amber">Z = 1</span>, R0 = 1003. The branch falls through: the line "HI" plus CR is stored at 1000 to 1002.</div>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A user types 5 characters per second. Each pass of the READ wait loop takes 2 instructions, and the processor executes $10^8$ instructions per second. Roughly how many wait-loop passes are executed per character, and what fraction of processor time is wasted?</p>
<p class="sol">Solution</p>
<ol><li>Time between characters $= 1/5 = 0.2$ s.</li>
<li>Instructions executed in that time $= 0.2\times10^8 = 2\times10^7$, i.e. about $10^7$ loop passes.</li>
<li>Useful work per character is only a few instructions, so nearly 100% of the time is spent polling.</li></ol>
<p class="ans">Answer: about $10^7$ passes per character; practically all processor time is wasted. Interrupts (Module 4) let the processor do other work while waiting.</p></div>

<div class="wex"><p class="lab">Worked example 3 (output speed)</p>
<p class="q">A display accepts 2000 characters per second. The processor executes $5\times10^8$ instructions per second, each pass of the WRITEWAIT loop is 2 instructions, and about 5 instructions of useful work are done per character. Estimate the loop passes per character and the fraction of processor time wasted.</p>
<p class="sol">Solution</p>
<ol><li>Time per character $= 1/2000 = 0.5$ ms.</li>
<li>Instructions in 0.5 ms $= 0.5\times10^{-3}\times5\times10^8 = 2.5\times10^5$, so about $1.25\times10^5$ wait-loop passes.</li>
<li>Useful fraction $= 5/(2.5\times10^5) = 0.002\%$; wasted $\approx 99.998\%$.</li></ol>
<p class="ans">Answer: about 125,000 passes per character; nearly all processor time is spent polling, even for a fast display.</p></div>

<div class="wex"><p class="lab">Worked example 4 (testing a flag without Testbit)</p>
<p class="q">SIN is bit 3 of INSTATUS. Rewrite the READWAIT loop for a processor that has no Testbit instruction.</p>
<p class="sol">Solution</p>
<pre><code>READWAIT  MoveByte  INSTATUS, R2
          And       #%00001000, R2     keep only bit 3
          Branch=0  READWAIT           Z = 1 means SIN = 0
          MoveByte  DATAIN, R1</code></pre>
<ol><li>And with the mask 0000 1000 clears every bit except bit 3, so the result is zero exactly when SIN = 0.</li>
<li>The And sets Z, which Branch=0 tests. The status register itself is not changed, because the masking is done on a copy in R2.</li></ol>
<p class="ans">Answer: as above: three instructions per pass instead of two.</p></div>

<div class="wex"><p class="lab">Worked example 5 (printing a stored message)</p>
<p class="q">Write a program that sends N characters stored from address MSG to the display using program-controlled I/O. How many instructions run outside the wait loops for N = 20?</p>
<p class="sol">Solution</p>
<pre><code>          Move      #MSG, R0
          Move      N, R1
WRITE     TestBit   #3, OUTSTATUS
          Branch=0  WRITE
          MoveByte  (R0)+, DATAOUT
          Decrement R1
          Branch&gt;0  WRITE</code></pre>
<ol><li>Each character needs one successful TestBit and Branch=0 (when SOUT = 1) plus MoveByte, Decrement and Branch&gt;0: 5 instructions.</li>
<li>Total outside extra waiting $= 2 + 5N = 2 + 100 = 102$ for N = 20. Every pass that finds SOUT = 0 adds 2 more.</li></ol>
<p class="ans">Answer: the program above; 102 instructions plus the waiting passes.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: the program reads a key but forgets to read DATAIN, and loops back to READWAIT. What happens?</button><div hidden><p>SIN stays 1 (only reading DATAIN clears it), so the loop falls through immediately again and again: the program would treat the same character as many new ones. The flag-clearing rule is what keeps each character counted once.</p></div></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>For the 10-mark I/O question, draw the bus with both interfaces, state when each flag is set and cleared, write both wait loops, then the full read-and-echo program with comments. End with one line on wasted time and that interrupts and DMA (Module 4) fix it.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying the program must clear SIN. Reading DATAIN clears it automatically; writing DATAOUT clears SOUT.</li>
<li>Mixing up the flags: SIN = 1 means a character is <b>available</b>; SOUT = 1 means the display is <b>ready</b> to accept one.</li>
<li>Forgetting to advance the pointer, so every character overwrites the same location.</li>
<li>Testing the wrong bit: if the flag is bit 3, the mask is 0000 1000 (8), not 3.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">SIN = 1 means</div><div class="bk">A character code is waiting in DATAIN.</div></div>
<div class="flip"><div class="fr">SOUT = 1 means</div><div class="bk">The display is ready to accept a character in DATAOUT.</div></div>
<div class="flip"><div class="fr">What clears SIN?</div><div class="bk">The processor reading DATAIN.</div></div>
<div class="flip"><div class="fr">What clears SOUT?</div><div class="bk">The processor writing a character into DATAOUT.</div></div>
<div class="flip"><div class="fr">Memory-mapped I/O</div><div class="bk">Device registers have memory addresses; ordinary instructions do I/O.</div></div>
<div class="flip"><div class="fr">Isolated I/O</div><div class="bk">Separate I/O address space with special In/Out instructions.</div></div>
<div class="flip"><div class="fr">Why program-controlled I/O is slow</div><div class="bk">The processor spends almost all its time in wait loops polling flags.</div></div>
<div class="flip"><div class="fr">The fix (Module 4)</div><div class="bk">Interrupts (device signals when ready) and DMA (block transfers without the processor).</div></div>
</div>
`,
  quiz: [
    {q: 'SIN = 1 means', o: ['The display is ready', 'A character is available in DATAIN', 'An interrupt is pending', 'The keyboard is switched off'], a: 1, w: 'SIN is set when a key has been struck and its code is in DATAIN.'},
    {q: 'Which action clears SOUT to 0?', o: ['Reading DATAIN', 'Writing a character into DATAOUT', 'Executing Testbit', 'Pressing a key'], a: 1, w: 'Transferring a character to DATAOUT clears SOUT until the display is ready again.'},
    {q: 'In memory-mapped I/O, device registers are accessed using', o: ['Special In/Out instructions only', 'Ordinary memory-access instructions', 'DMA only', 'The stack'], a: 1, w: 'They have memory addresses, so Move instructions work.'},
    {q: 'The main drawback of program-controlled I/O is that', o: ['It needs a DMA controller', 'The processor wastes time in wait loops', 'It cannot read the keyboard', 'It needs a cache'], a: 1, w: 'The processor polls the status flag repeatedly.'},
    {q: 'In the read-a-line program, Compare #CR, (R0)+ both tests the character and', o: ['Clears SIN', 'Advances the pointer R0', 'Writes to DATAOUT', 'Returns from a subroutine'], a: 1, w: 'Autoincrement moves R0 to the next byte.'},
    {q: 'SIN is bit 3 of INSTATUS. Which mask isolates it with an And instruction?', o: ['0000 0011', '0000 1000', '0000 0100', '1111 0111'], a: 1, w: String.raw`Bit 3 has weight $2^3 = 8$ = 0000 1000. 0000 0011 is the number 3, a common slip; 1111 0111 clears bit 3 instead.`},
    {q: 'A user types 4 characters per second and a processor runs $10^8$ instructions per second. Instructions executed between keystrokes?', o: [String.raw`$4\times10^8$`, String.raw`$2.5\times10^7$`, String.raw`$10^8$`, '25'], a: 1, w: String.raw`Gap $= 0.25$ s; $0.25\times10^8 = 2.5\times10^7$ instructions, almost all of them wait-loop passes.`},
    {q: 'In isolated (I/O-mapped) I/O, device registers are accessed with', o: ['Ordinary Move instructions', 'Special In and Out instructions', 'The stack', 'Relative addressing only'], a: 1, w: 'The I/O space is separate from memory, so special instructions select it. Ordinary Move works for memory-mapped I/O.'},
    {q: 'Which is an advantage of memory-mapped I/O?', o: ['It uses no addresses', 'All memory instructions and addressing modes can be used on device registers', 'It needs no status flags', 'It makes polling unnecessary'], a: 1, w: 'Device registers look like memory locations, so Move, Compare, Testbit and every mode work. It does use up part of the address space and still needs flags.'},
    {q: 'In the read-a-line program, the loop ends when', o: ['SIN becomes 0', 'The Compare with CR sets Z = 1', 'R0 reaches LOC', 'SOUT becomes 1'], a: 1, w: 'Branch!=0 READ falls through only when the character just stored equals CR.'},
    {q: 'Striking a key on the keyboard', o: ['Displays the character automatically', 'Places its code in DATAIN and sets SIN; a program must send it to the display', 'Clears SOUT', 'Writes the code into memory directly'], a: 1, w: 'Your slides stress that input and display are separate: one block of code reads the key, another echoes it.'},
    {q: 'The processor writes to DATAOUT while SOUT = 0. The most likely result is', o: ['Nothing; the hardware queues it', 'The previous character may be overwritten before the display took it', 'SIN is set', 'An interrupt occurs'], a: 1, w: 'SOUT = 0 means the display has not yet accepted the last character; writing now can lose it, which is why the wait loop exists.'},
    {q: 'Program-controlled I/O is also called', o: ['DMA', 'Polling (programmed I/O)', 'Interrupt-driven I/O', 'Cycle stealing'], a: 1, w: 'The processor polls the status flags under program control. DMA and cycle stealing are Module 4 methods.'},
    {q: 'Echoing each character needs which two wait loops?', o: ['Two SIN loops', 'A SIN loop before reading and a SOUT loop before writing', 'A SOUT loop only', 'No loops with memory-mapped I/O'], a: 1, w: 'Input waits for SIN = 1; output waits for SOUT = 1. Memory-mapped addressing does not remove the need to wait.'}
  ],
  exam: [
    {q: 'Explain program-controlled I/O with reference to the keyboard and display interfaces (DATAIN, SIN, DATAOUT, SOUT). Write a program that reads a line of characters ending in CR, stores it in memory and echoes it to the display.', m: 10, ans: String.raw`<p>Speed mismatch: processor much faster than devices, so transfers are synchronised with status flags.</p>
<p>Interface: DATAIN + SIN (set when a key code is ready, cleared on reading DATAIN); DATAOUT + SOUT (set when the display is ready, cleared on writing DATAOUT). Draw the bus with the two interfaces.</p>
<p>Wait loops: READWAIT Branch to READWAIT if SIN = 0; Input from DATAIN to R1. WRITEWAIT Branch to WRITEWAIT if SOUT = 0; Output from R1 to DATAOUT. Memory-mapped version with Testbit #3, INSTATUS / Branch=0.</p>
<p>Program: Move #LOC, R0; READ: TestBit #3, INSTATUS; Branch=0 READ; MoveByte DATAIN, (R0); ECHO: TestBit #3, OUTSTATUS; Branch=0 ECHO; MoveByte (R0), DATAOUT; Compare #CR, (R0)+; Branch&ne;0 READ.</p>
<p>Marks: interface and flags 3, wait loops 2, program 4, comment on wasted time 1.</p>`},
    {q: 'Distinguish memory-mapped I/O from I/O-mapped I/O. Why is program-controlled I/O inefficient, and what alternatives exist?', m: 5, ans: String.raw`<p>Memory-mapped: device registers share the memory address space; any memory instruction can access them; no special instructions, but part of the address space is used up. I/O-mapped: separate I/O address space and special In/Out instructions; simpler address decoding for few devices.</p>
<p>Program-controlled I/O keeps the processor in wait loops (millions of passes per keystroke). Alternatives: interrupt-driven I/O (device signals when ready) and DMA (device interface moves whole blocks to memory).</p>`},
    {q: 'Write a program that displays a message of N characters stored from address MSG using program-controlled I/O with memory-mapped registers (SOUT is bit 3 of OUTSTATUS). Count the instructions executed for N = 20, excluding extra wait-loop passes.', m: 6, ans: String.raw`<pre><code>          Move      #MSG, R0
          Move      N, R1
WRITE     TestBit   #3, OUTSTATUS
          Branch=0  WRITE
          MoveByte  (R0)+, DATAOUT
          Decrement R1
          Branch&gt;0  WRITE</code></pre>
<p>Per character: TestBit, Branch=0 (falls through), MoveByte, Decrement, Branch&gt;0 = 5. Total $2 + 5\times20 = 102$, plus 2 instructions for every pass that finds SOUT = 0. Marks: program 4, count 2.</p>`},
    {q: String.raw`A display accepts 2000 characters per second; the processor executes $5\times10^8$ instructions per second; the wait loop is 2 instructions per pass and about 5 useful instructions are executed per character. Estimate the wait-loop passes per character and the percentage of processor time wasted. Suggest a remedy.`, m: 5, ans: String.raw`<p>Time per character $= 0.5$ ms; instructions in that time $= 2.5\times10^5$; passes $\approx 1.25\times10^5$. Useful fraction $= 5/2.5\times10^5 = 0.002\%$, so about 99.998% is wasted. (4)</p>
<p>Remedy: interrupt-driven I/O, where the display interrupts when SOUT becomes 1, or DMA for block transfers. (1)</p>`},
    {q: 'SIN is bit 3 of the status register INSTATUS. Explain how a single status bit is tested, and rewrite the READWAIT loop for a processor that has no Testbit instruction.', m: 4, ans: String.raw`<p>A mask with a 1 only in bit 3 (0000 1000) is ANDed with a copy of the status register; the result is zero exactly when the bit is 0, and the And sets Z. (2)</p>
<pre><code>READWAIT  MoveByte  INSTATUS, R2
          And       #%00001000, R2
          Branch=0  READWAIT
          MoveByte  DATAIN, R1</code></pre><p>(2)</p>`},
    {q: 'Trace the read-a-line-and-echo program (LOC = 1000) when the user types O, K and then Enter. Give R0, the memory contents and the states of SIN, SOUT and Z at the key points.', m: 5, ans: String.raw`<ol><li>R0 = 1000; READ loops while SIN = 0.</li>
<li>O typed: SIN = 1; MoveByte DATAIN, (R0): M[1000] = O, SIN = 0. ECHO waits for SOUT = 1, writes O to DATAOUT (SOUT = 0). Compare #CR, (R0)+: Z = 0, R0 = 1001; branch to READ.</li>
<li>K: M[1001] = K, echoed, Z = 0, R0 = 1002.</li>
<li>Enter: M[1002] = CR, echoed, Z = 1, R0 = 1003; the loop ends.</li></ol>
<p>Memory 1000 to 1002: O, K, CR.</p>`},
    {q: 'Compare program-controlled I/O, interrupt-driven I/O and direct memory access in terms of who controls the transfer, processor time used and suitable devices.', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Method</th><th class="l">Control</th><th class="l">Processor time</th><th class="l">Suitable for</th></tr>
<tr><td class="l">Program-controlled</td><td class="l">Processor polls status flags</td><td class="l r">Very high: busy waiting</td><td class="l">Simple, slow devices when nothing else runs</td></tr>
<tr><td class="l">Interrupt-driven</td><td class="l">Device requests service; processor runs an ISR</td><td class="l y">Only per-character service time</td><td class="l">Keyboards, printers</td></tr>
<tr><td class="l">DMA</td><td class="l">DMA controller moves blocks to memory</td><td class="l g">Only set-up and completion</td><td class="l">Disks, network, fast block devices</td></tr></table></div>
<p>Marks: 2 per method. Interrupts and DMA are covered in detail in Module 4.</p>`}
  ]
});
