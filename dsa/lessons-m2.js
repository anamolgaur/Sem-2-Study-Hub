COURSE.lessons.push({
  id: 'm2-1',
  mod: 2,
  title: 'Linked lists: nodes, memory representation and the AVAIL list',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A linked list stores items in nodes scattered anywhere in memory; each node carries the address of the next one, so the list can grow and shrink while the program runs and an insertion never shifts other items.</p>

<h2>1. Why not just use an array?</h2>
<p>In Module 1 the stack and queue were built on arrays. Arrays have two weaknesses that show up as soon as the data keeps changing:</p>
<ul>
<li><b>Fixed size.</b> <code>int a[100];</code> can never hold 101 items, and if you only store 5 the other 95 slots are wasted. The size is decided at compile time (static).</li>
<li><b>Costly insertion and deletion.</b> To insert at position 1 of an array of $n$ items you shift all $n$ items one place right; deleting the first item shifts $n-1$ items left. That is $O(n)$ data movement.</li>
</ul>
<p>A <b>linked list</b> removes both problems. Each item lives in its own block of memory called a <b>node</b>, and each node remembers where the next node is. To insert, you only change a couple of addresses; nothing moves.</p>

<div class="box def"><p class="t">Key idea: definitions (in the notation of your slides)</p>
<ul>
<li><b>Linked list:</b> a linear collection of data elements called <b>nodes</b>, where the linear order is given by <b>pointers</b> (links), not by physical position in memory.</li>
<li>Each node has two parts: <b>DATA</b> (the data) and <b>NEXT</b> (the address of the next node; also called the next-pointer field).</li>
<li><b>START</b> (also called HEAD) holds the address of the first node. <b>START = NULL</b> means the list is empty.</li>
<li>The NEXT of the last node is <b>NULL</b> (address 0, "points nowhere"). In diagrams a diagonal line drawn in the link field means NULL.</li>
<li>In C a node is a <b>self-referential structure</b>: a struct with a member that is a pointer to the same struct type.</li>
</ul></div>

<svg viewBox="0 0 370 46" class="fig" role="img" aria-label="START points to node 25, which points to 12, then 40, then 7 whose link is NULL" style="max-width:370px"><text x="6" y="25" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="21" x2="58.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,21 54.5,24.5 54.5,17.5"/><rect x="61.5" y="6" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="25" fill="currentColor" font-size="12" text-anchor="middle">25</text><line x1="88.5" y1="6" x2="88.5" y2="36" stroke="currentColor"/><circle cx="98.5" cy="21" r="2.5" fill="currentColor"/><line x1="98.5" y1="21" x2="139.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,21 135.5,24.5 135.5,17.5"/><rect x="142.5" y="6" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="25" fill="currentColor" font-size="12" text-anchor="middle">12</text><line x1="169.5" y1="6" x2="169.5" y2="36" stroke="currentColor"/><circle cx="179.5" cy="21" r="2.5" fill="currentColor"/><line x1="179.5" y1="21" x2="220.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,21 216.5,24.5 216.5,17.5"/><rect x="223.5" y="6" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="25" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="250.5" y1="6" x2="250.5" y2="36" stroke="currentColor"/><circle cx="260.5" cy="21" r="2.5" fill="currentColor"/><line x1="260.5" y1="21" x2="301.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="304.5,21 297.5,24.5 297.5,17.5"/><rect x="304.5" y="6" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="317.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="330.5" y1="6" x2="330.5" y2="36" stroke="currentColor"/><line x1="333.5" y1="33" x2="347.5" y2="9" stroke="currentColor"/></svg>
<p>The picture is read left to right: START holds the address of the node containing 25; that node's NEXT holds the address of 12; and so on until 7, whose NEXT is NULL. The arrows are just stored addresses.</p>

<div class="box"><p class="t">Notation used in this module</p>
<p>Your slides draw a node as <b>data | address of next node</b> and call the pointer to the first node <b>head</b> (and START, TOP, FRONT, REAR in the stack and queue slides). This course uses the same names. The Lipschutz textbook uses older names for the same fields; you may meet them in reference books:</p>
<div class="tw"><table>
<tr><th class="l">Your slides</th><th>Pseudo-code here</th><th>C code here</th><th>Lipschutz textbook</th></tr>
<tr><td class="l">data part</td><td>DATA[PTR]</td><td>ptr-&gt;data</td><td>INFO[PTR]</td></tr>
<tr><td class="l">address (next) part</td><td>NEXT[PTR]</td><td>ptr-&gt;next</td><td>LINK[PTR]</td></tr>
<tr><td class="l">previous pointer (doubly list)</td><td>PREV[PTR]</td><td>ptr-&gt;prev</td><td>BACK[PTR]</td></tr>
<tr><td class="l">next pointer (doubly list)</td><td>NEXT[PTR]</td><td>ptr-&gt;next</td><td>FORW[PTR]</td></tr>
<tr><td class="l">head / START</td><td>START</td><td>start (or head)</td><td>START</td></tr>
<tr><td class="l">free memory (AVAIL = NULL means overflow)</td><td>AVAIL</td><td>malloc returns NULL</td><td>AVAIL</td></tr>
</table></div>
<p>In an exam any of these names is accepted as long as you use one set consistently and draw the node fields.</p></div>

<div class="box tip"><p class="t">Exam tip: INFO and LINK are the same fields</p>
<p>Lipschutz and many VIT answer keys write a node as <b>INFO | LINK</b>; your slides write <b>data | next</b>. In an answer, say once "INFO (data) and LINK (next)" and then stick to one pair. START, AVAIL, NULL, OVERFLOW and UNDERFLOW mean the same thing in both books.</p></div>

<div class="cards">
<div class="card2 blue"><b>INFO / DATA</b>the item stored in the node (a number, a name, a record)</div>
<div class="card2 green"><b>LINK / NEXT</b>address (row number, or pointer) of the following node</div>
<div class="card2 amber"><b>START</b>address of the first node; NULL = empty list</div>
<div class="card2 purple"><b>AVAIL</b>first node of the free-storage list; NULL = no memory left</div>
</div>
<h2>2. Representation in memory: parallel arrays DATA and NEXT</h2>
<p>Textbooks (Lipschutz) first show a linked list stored in two arrays of the same size: <code>DATA[K]</code> and <code>NEXT[K]</code>. Node number K means "row K of both arrays". START is a variable holding a row number, and 0 plays the part of NULL. The rows of a list need not be next to each other or in order.</p>

<div class="tw"><table>
<tr><th>K</th><th>DATA[K]</th><th>NEXT[K]</th><th class="l">Comment</th></tr>
<tr><td>1</td><td></td><td>3</td><td class="l">free (on AVAIL)</td></tr>
<tr><td>2</td><td>40</td><td>9</td><td class="l">3rd node of the list</td></tr>
<tr><td>3</td><td></td><td>5</td><td class="l">free</td></tr>
<tr><td>4</td><td>25</td><td>7</td><td class="l">1st node (START = 4)</td></tr>
<tr><td>5</td><td></td><td>6</td><td class="l">free</td></tr>
<tr><td>6</td><td></td><td>8</td><td class="l">free</td></tr>
<tr><td>7</td><td>12</td><td>2</td><td class="l">2nd node</td></tr>
<tr><td>8</td><td></td><td>10</td><td class="l">free</td></tr>
<tr><td>9</td><td>7</td><td>0</td><td class="l">last node (NEXT = NULL)</td></tr>
<tr><td>10</td><td></td><td>0</td><td class="l">last free node</td></tr>
</table></div>
<p>START = 4 and AVAIL = 1. Following the links from START: 4 → 7 → 2 → 9 → 0 gives the list 25, 12, 40, 7. The same memory holds a second list, the <b>free-storage list</b>, starting at AVAIL: 1 → 3 → 5 → 6 → 8 → 10 → 0.</p>
<svg viewBox="0 0 527 128" class="fig" role="img" aria-label="The list at rows 4, 7, 2, 9 and the AVAIL list at rows 1, 3, 5, 6, 8, 10" style="max-width:527px"><text x="6" y="25" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="21" x2="58.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,21 54.5,24.5 54.5,17.5"/><rect x="61.5" y="6" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="25" fill="currentColor" font-size="12" text-anchor="middle">25</text><line x1="88.5" y1="6" x2="88.5" y2="36" stroke="currentColor"/><circle cx="98.5" cy="21" r="2.5" fill="currentColor"/><line x1="98.5" y1="21" x2="139.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,21 135.5,24.5 135.5,17.5"/><text x="85" y="50" fill="currentColor" font-size="11" text-anchor="middle">row 4</text><rect x="142.5" y="6" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="25" fill="currentColor" font-size="12" text-anchor="middle">12</text><line x1="169.5" y1="6" x2="169.5" y2="36" stroke="currentColor"/><circle cx="179.5" cy="21" r="2.5" fill="currentColor"/><line x1="179.5" y1="21" x2="220.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,21 216.5,24.5 216.5,17.5"/><text x="166" y="50" fill="currentColor" font-size="11" text-anchor="middle">row 7</text><rect x="223.5" y="6" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="25" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="250.5" y1="6" x2="250.5" y2="36" stroke="currentColor"/><circle cx="260.5" cy="21" r="2.5" fill="currentColor"/><line x1="260.5" y1="21" x2="301.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="304.5,21 297.5,24.5 297.5,17.5"/><text x="247" y="50" fill="currentColor" font-size="11" text-anchor="middle">row 2</text><rect x="304.5" y="6" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="317.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="330.5" y1="6" x2="330.5" y2="36" stroke="currentColor"/><line x1="333.5" y1="33" x2="347.5" y2="9" stroke="currentColor"/><text x="327.5" y="50" fill="currentColor" font-size="11" text-anchor="middle">row 9</text><text x="6" y="91" class="t-amber" font-weight="bold" font-size="12">AVAIL</text><line x1="46" y1="87" x2="58.5" y2="87" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,87 54.5,90.5 54.5,83.5"/><rect x="61.5" y="72" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="74.5" y="91" fill="currentColor" font-size="12" text-anchor="middle"></text><line x1="87.5" y1="72" x2="87.5" y2="102" stroke="currentColor"/><circle cx="97.5" cy="87" r="2.5" fill="currentColor"/><line x1="97.5" y1="87" x2="138.5" y2="87" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="141.5,87 134.5,90.5 134.5,83.5"/><text x="84.5" y="116" fill="currentColor" font-size="11" text-anchor="middle">row 1</text><rect x="141.5" y="72" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="154.5" y="91" fill="currentColor" font-size="12" text-anchor="middle"></text><line x1="167.5" y1="72" x2="167.5" y2="102" stroke="currentColor"/><circle cx="177.5" cy="87" r="2.5" fill="currentColor"/><line x1="177.5" y1="87" x2="218.5" y2="87" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="221.5,87 214.5,90.5 214.5,83.5"/><text x="164.5" y="116" fill="currentColor" font-size="11" text-anchor="middle">row 3</text><rect x="221.5" y="72" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="234.5" y="91" fill="currentColor" font-size="12" text-anchor="middle"></text><line x1="247.5" y1="72" x2="247.5" y2="102" stroke="currentColor"/><circle cx="257.5" cy="87" r="2.5" fill="currentColor"/><line x1="257.5" y1="87" x2="298.5" y2="87" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="301.5,87 294.5,90.5 294.5,83.5"/><text x="244.5" y="116" fill="currentColor" font-size="11" text-anchor="middle">row 5</text><rect x="301.5" y="72" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="314.5" y="91" fill="currentColor" font-size="12" text-anchor="middle"></text><line x1="327.5" y1="72" x2="327.5" y2="102" stroke="currentColor"/><circle cx="337.5" cy="87" r="2.5" fill="currentColor"/><line x1="337.5" y1="87" x2="378.5" y2="87" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="381.5,87 374.5,90.5 374.5,83.5"/><text x="324.5" y="116" fill="currentColor" font-size="11" text-anchor="middle">row 6</text><rect x="381.5" y="72" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="394.5" y="91" fill="currentColor" font-size="12" text-anchor="middle"></text><line x1="407.5" y1="72" x2="407.5" y2="102" stroke="currentColor"/><circle cx="417.5" cy="87" r="2.5" fill="currentColor"/><line x1="417.5" y1="87" x2="458.5" y2="87" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="461.5,87 454.5,90.5 454.5,83.5"/><text x="404.5" y="116" fill="currentColor" font-size="11" text-anchor="middle">row 8</text><rect x="461.5" y="72" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="474.5" y="91" fill="currentColor" font-size="12" text-anchor="middle"></text><line x1="487.5" y1="72" x2="487.5" y2="102" stroke="currentColor"/><line x1="490.5" y1="99" x2="504.5" y2="75" stroke="currentColor"/><text x="484.5" y="116" fill="currentColor" font-size="11" text-anchor="middle">row 10</text></svg>

<h2>3. The AVAIL list (free-storage list)</h2>
<p>Memory for new nodes must come from somewhere. The system keeps every unused node in its own linked list, called the <b>list of available space</b>, the <b>free-storage list</b> or the <b>free pool</b>, whose first node is pointed to by <b>AVAIL</b>.</p>
<ul>
<li><b>Getting a node</b> (needed for every insertion): take the first node off AVAIL.</li>
<li><b>Returning a node</b> (after every deletion): put the node back at the front of AVAIL.</li>
</ul>
<div class="box formula"><p class="t">Key idea: getnode and freenode in textbook form</p>
<pre><code>GETNODE (take a node NEW from free storage)
1. If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. Set NEW := AVAIL and AVAIL := NEXT[AVAIL].
3. Exit.

FREENODE(LOC) (give node LOC back to free storage)
1. Set NEXT[LOC] := AVAIL and AVAIL := LOC.
2. Exit.</code></pre>
<p><b>Overflow:</b> trying to insert when AVAIL = NULL (no free memory). <b>Underflow:</b> trying to delete when START = NULL (empty list).</p></div>
<p>Both operations touch only the front of AVAIL, so both are $O(1)$. In fact AVAIL is used exactly like a <b>linked stack</b>: the node freed last is the node handed out next.</p>

<h3>Watch AVAIL behave like a stack</h3>
<p>Click through the memory of section 2 while worked examples 2 and 3 run. Blue nodes belong to the list, grey ones to AVAIL, green is the node that just moved, red is the node being removed.</p>
<div class="steps">
<div class="st"><p><b>Step 1: the starting memory.</b> START = 4, AVAIL = 1. The list is 25, 12, 40, 7; the free list is rows 1, 3, 5, 6, 8, 10.</p>
<svg viewBox="0 0 616 120" class="fig" role="img" aria-label="START list 25, 12, 40, 7 and AVAIL list of rows 1, 3, 5, 6, 8, 10" style="max-width:616px"><text x="6" y="49" font-size="12" font-weight="bold" class="t-amber">START</text><line x1="48" y1="45" x2="58" y2="45" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="64,45 57,41.5 57,48.5"/><rect x="64" y="30" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="82" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">25</text><line x1="100" y1="30" x2="100" y2="60" class="s-blue" stroke-width="1"/><circle cx="111" cy="45" r="2.6" class="d-gray"/><line x1="111" y1="45" x2="154" y2="45" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="160,45 153,41.5 153,48.5"/><rect x="160" y="30" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="178" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">12</text><line x1="196" y1="30" x2="196" y2="60" class="s-blue" stroke-width="1"/><circle cx="207" cy="45" r="2.6" class="d-gray"/><line x1="207" y1="45" x2="250" y2="45" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="256,45 249,41.5 249,48.5"/><rect x="256" y="30" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="274" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">40</text><line x1="292" y1="30" x2="292" y2="60" class="s-blue" stroke-width="1"/><circle cx="303" cy="45" r="2.6" class="d-gray"/><line x1="303" y1="45" x2="346" y2="45" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="352,45 345,41.5 345,48.5"/><rect x="352" y="30" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="370" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">7</text><line x1="388" y1="30" x2="388" y2="60" class="s-blue" stroke-width="1"/><line x1="391" y1="57" x2="407" y2="33" class="s-red" stroke-width="1.6"/><text x="80" y="14" font-size="11" font-weight="bold" text-anchor="middle" class="t-mute">row 4</text><line x1="80" y1="17" x2="80" y2="23" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="80,29 76.5,22 83.5,22"/><text x="176" y="14" font-size="11" font-weight="bold" text-anchor="middle" class="t-mute">row 7</text><line x1="176" y1="17" x2="176" y2="23" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="176,29 172.5,22 179.5,22"/><text x="272" y="14" font-size="11" font-weight="bold" text-anchor="middle" class="t-mute">row 2</text><line x1="272" y1="17" x2="272" y2="23" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="272,29 268.5,22 275.5,22"/><text x="368" y="14" font-size="11" font-weight="bold" text-anchor="middle" class="t-mute">row 9</text><line x1="368" y1="17" x2="368" y2="23" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="368,29 364.5,22 371.5,22"/><text x="6" y="93" font-size="12" font-weight="bold" class="t-amber">AVAIL</text><line x1="48" y1="89" x2="58" y2="89" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="64,89 57,85.5 57,92.5"/><rect x="64" y="74" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="82" y="93" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r1</text><line x1="100" y1="74" x2="100" y2="104" class="s-gray" stroke-width="1"/><circle cx="111" cy="89" r="2.6" class="d-gray"/><line x1="111" y1="89" x2="154" y2="89" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="160,89 153,85.5 153,92.5"/><rect x="160" y="74" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="178" y="93" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r3</text><line x1="196" y1="74" x2="196" y2="104" class="s-gray" stroke-width="1"/><circle cx="207" cy="89" r="2.6" class="d-gray"/><line x1="207" y1="89" x2="250" y2="89" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="256,89 249,85.5 249,92.5"/><rect x="256" y="74" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="274" y="93" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r5</text><line x1="292" y1="74" x2="292" y2="104" class="s-gray" stroke-width="1"/><circle cx="303" cy="89" r="2.6" class="d-gray"/><line x1="303" y1="89" x2="346" y2="89" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="352,89 345,85.5 345,92.5"/><rect x="352" y="74" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="370" y="93" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r6</text><line x1="388" y1="74" x2="388" y2="104" class="s-gray" stroke-width="1"/><circle cx="399" cy="89" r="2.6" class="d-gray"/><line x1="399" y1="89" x2="442" y2="89" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="448,89 441,85.5 441,92.5"/><rect x="448" y="74" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="466" y="93" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r8</text><line x1="484" y1="74" x2="484" y2="104" class="s-gray" stroke-width="1"/><circle cx="495" cy="89" r="2.6" class="d-gray"/><line x1="495" y1="89" x2="538" y2="89" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="544,89 537,85.5 537,92.5"/><rect x="544" y="74" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="562" y="93" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r10</text><line x1="580" y1="74" x2="580" y2="104" class="s-gray" stroke-width="1"/><line x1="583" y1="101" x2="599" y2="77" class="s-red" stroke-width="1.6"/></svg>
</div>
<div class="st"><p><b>Step 2: GETNODE for ITEM = 99.</b> AVAIL ≠ NULL, so NEW := AVAIL = 1 and AVAIL := NEXT[1] = 3. Row 1 has left the free list (a pop).</p>
<svg viewBox="0 0 520 94" class="fig" role="img" aria-label="NEW is row 1, removed from the front of AVAIL; AVAIL now starts at row 3" style="max-width:520px"><text x="6" y="23" font-size="12" font-weight="bold" class="t-amber">NEW</text><line x1="44" y1="19" x2="54" y2="19" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="60,19 53,15.5 53,22.5"/><rect x="60" y="4" width="58" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="78" y="23" font-size="12" text-anchor="middle" class="t-green" font-weight="bold">r1</text><line x1="96" y1="4" x2="96" y2="34" class="s-green" stroke-width="1"/><line x1="99" y1="31" x2="115" y2="7" class="s-red" stroke-width="1.6"/><text x="6" y="67" font-size="12" font-weight="bold" class="t-amber">AVAIL</text><line x1="48" y1="63" x2="58" y2="63" class="s-amber" stroke-width="1.6" stroke-dasharray="4 3"/><polygon class="d-amber" points="64,63 57,59.5 57,66.5"/><rect x="64" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="82" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r3</text><line x1="100" y1="48" x2="100" y2="78" class="s-gray" stroke-width="1"/><circle cx="111" cy="63" r="2.6" class="d-gray"/><line x1="111" y1="63" x2="154" y2="63" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="160,63 153,59.5 153,66.5"/><rect x="160" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="178" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r5</text><line x1="196" y1="48" x2="196" y2="78" class="s-gray" stroke-width="1"/><circle cx="207" cy="63" r="2.6" class="d-gray"/><line x1="207" y1="63" x2="250" y2="63" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="256,63 249,59.5 249,66.5"/><rect x="256" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="274" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r6</text><line x1="292" y1="48" x2="292" y2="78" class="s-gray" stroke-width="1"/><circle cx="303" cy="63" r="2.6" class="d-gray"/><line x1="303" y1="63" x2="346" y2="63" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="352,63 345,59.5 345,66.5"/><rect x="352" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="370" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r8</text><line x1="388" y1="48" x2="388" y2="78" class="s-gray" stroke-width="1"/><circle cx="399" cy="63" r="2.6" class="d-gray"/><line x1="399" y1="63" x2="442" y2="63" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="448,63 441,59.5 441,66.5"/><rect x="448" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="466" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r10</text><line x1="484" y1="48" x2="484" y2="78" class="s-gray" stroke-width="1"/><line x1="487" y1="75" x2="503" y2="51" class="s-red" stroke-width="1.6"/></svg>
</div>
<div class="st"><p><b>Step 3: fill and link the new node.</b> DATA[1] := 99, NEXT[1] := START = 4, START := 1. Two link changes, nothing else moves.</p>
<svg viewBox="0 0 520 50" class="fig" role="img" aria-label="START now points to new node 99 which points to 25, 12, 40, 7" style="max-width:520px"><text x="6" y="23" font-size="12" font-weight="bold" class="t-amber">START</text><line x1="48" y1="19" x2="58" y2="19" class="s-amber" stroke-width="1.6" stroke-dasharray="4 3"/><polygon class="d-amber" points="64,19 57,15.5 57,22.5"/><rect x="64" y="4" width="58" height="30" rx="4" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="82" y="23" font-size="12" text-anchor="middle" class="t-green" font-weight="bold">99</text><line x1="100" y1="4" x2="100" y2="34" class="s-green" stroke-width="1"/><circle cx="111" cy="19" r="2.6" class="d-green"/><line x1="111" y1="19" x2="154" y2="19" class="s-green" stroke-width="1.6" stroke-dasharray="4 3"/><polygon class="d-green" points="160,19 153,15.5 153,22.5"/><rect x="160" y="4" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="178" y="23" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">25</text><line x1="196" y1="4" x2="196" y2="34" class="s-blue" stroke-width="1"/><circle cx="207" cy="19" r="2.6" class="d-gray"/><line x1="207" y1="19" x2="250" y2="19" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="256,19 249,15.5 249,22.5"/><rect x="256" y="4" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="274" y="23" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">12</text><line x1="292" y1="4" x2="292" y2="34" class="s-blue" stroke-width="1"/><circle cx="303" cy="19" r="2.6" class="d-gray"/><line x1="303" y1="19" x2="346" y2="19" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="352,19 345,15.5 345,22.5"/><rect x="352" y="4" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="370" y="23" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">40</text><line x1="388" y1="4" x2="388" y2="34" class="s-blue" stroke-width="1"/><circle cx="399" cy="19" r="2.6" class="d-gray"/><line x1="399" y1="19" x2="442" y2="19" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="448,19 441,15.5 441,22.5"/><rect x="448" y="4" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="466" y="23" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">7</text><line x1="484" y1="4" x2="484" y2="34" class="s-blue" stroke-width="1"/><line x1="487" y1="31" x2="503" y2="7" class="s-red" stroke-width="1.6"/></svg>
</div>
<div class="st"><p><b>Step 4: delete 40.</b> The search stops with LOC = 2 (40) and LOCP = 7 (12). NEXT[7] := NEXT[2] = 9, so 12 now links straight to 7.</p>
<svg viewBox="0 0 424 120" class="fig" role="img" aria-label="Node 12 bypasses node 40, which is crossed out, and links to 7" style="max-width:424px"><text x="6" y="49" font-size="12" font-weight="bold" class="t-amber">START</text><line x1="48" y1="45" x2="58" y2="45" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="64,45 57,41.5 57,48.5"/><rect x="64" y="30" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="82" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">99</text><line x1="100" y1="30" x2="100" y2="60" class="s-blue" stroke-width="1"/><circle cx="111" cy="45" r="2.6" class="d-gray"/><line x1="111" y1="45" x2="154" y2="45" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="160,45 153,41.5 153,48.5"/><rect x="160" y="30" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="178" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">25</text><line x1="196" y1="30" x2="196" y2="60" class="s-blue" stroke-width="1"/><circle cx="207" cy="45" r="2.6" class="d-gray"/><line x1="207" y1="45" x2="250" y2="45" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="256,45 249,41.5 249,48.5"/><rect x="256" y="30" width="58" height="30" rx="4" class="s-amber f-amber" stroke-width="2" stroke-dasharray="4 3"/><text x="274" y="49" font-size="12" text-anchor="middle" class="t-amber" font-weight="bold">12</text><line x1="292" y1="30" x2="292" y2="60" class="s-amber" stroke-width="1"/><circle cx="303" cy="45" r="2.6" class="d-green"/><line x1="303" y1="45" x2="346" y2="45" class="s-green" stroke-width="1.6" stroke-dasharray="4 3"/><polygon class="d-green" points="352,45 345,41.5 345,48.5"/><rect x="352" y="30" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="370" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">7</text><line x1="388" y1="30" x2="388" y2="60" class="s-blue" stroke-width="1"/><line x1="391" y1="57" x2="407" y2="33" class="s-red" stroke-width="1.6"/><text x="272" y="14" font-size="11" font-weight="bold" text-anchor="middle" class="t-amber">LOCP</text><line x1="272" y1="17" x2="272" y2="23" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="272,29 268.5,22 275.5,22"/><text x="6" y="93" font-size="12" font-weight="bold" class="t-amber">LOC</text><line x1="44" y1="89" x2="54" y2="89" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="60,89 53,85.5 53,92.5"/><rect x="60" y="74" width="58" height="30" rx="4" class="s-red f-red" stroke-width="2"/><text x="78" y="93" font-size="12" text-anchor="middle" class="t-red" font-weight="bold">40</text><line x1="96" y1="74" x2="96" y2="104" class="s-red" stroke-width="1"/><line x1="57" y1="71" x2="121" y2="107" class="s-red" stroke-width="2"/><line x1="57" y1="107" x2="121" y2="71" class="s-red" stroke-width="2"/><line x1="99" y1="101" x2="115" y2="77" class="s-red" stroke-width="1.6"/></svg>
</div>
<div class="st"><p><b>Step 5: FREENODE(2).</b> NEXT[2] := AVAIL = 3 and AVAIL := 2. Row 2 is pushed on top of the free list, so it is the next row GETNODE will hand out.</p>
<svg viewBox="0 0 616 94" class="fig" role="img" aria-label="AVAIL now starts at row 2 then rows 3, 5, 6, 8, 10" style="max-width:616px"><text x="6" y="23" font-size="12" font-weight="bold" class="t-amber">START</text><line x1="48" y1="19" x2="58" y2="19" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="64,19 57,15.5 57,22.5"/><rect x="64" y="4" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="82" y="23" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">99</text><line x1="100" y1="4" x2="100" y2="34" class="s-blue" stroke-width="1"/><circle cx="111" cy="19" r="2.6" class="d-gray"/><line x1="111" y1="19" x2="154" y2="19" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="160,19 153,15.5 153,22.5"/><rect x="160" y="4" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="178" y="23" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">25</text><line x1="196" y1="4" x2="196" y2="34" class="s-blue" stroke-width="1"/><circle cx="207" cy="19" r="2.6" class="d-gray"/><line x1="207" y1="19" x2="250" y2="19" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="256,19 249,15.5 249,22.5"/><rect x="256" y="4" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="274" y="23" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">12</text><line x1="292" y1="4" x2="292" y2="34" class="s-blue" stroke-width="1"/><circle cx="303" cy="19" r="2.6" class="d-gray"/><line x1="303" y1="19" x2="346" y2="19" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="352,19 345,15.5 345,22.5"/><rect x="352" y="4" width="58" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="370" y="23" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">7</text><line x1="388" y1="4" x2="388" y2="34" class="s-blue" stroke-width="1"/><line x1="391" y1="31" x2="407" y2="7" class="s-red" stroke-width="1.6"/><text x="6" y="67" font-size="12" font-weight="bold" class="t-amber">AVAIL</text><line x1="48" y1="63" x2="58" y2="63" class="s-amber" stroke-width="1.6" stroke-dasharray="4 3"/><polygon class="d-amber" points="64,63 57,59.5 57,66.5"/><rect x="64" y="48" width="58" height="30" rx="4" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="82" y="67" font-size="12" text-anchor="middle" class="t-green" font-weight="bold">r2</text><line x1="100" y1="48" x2="100" y2="78" class="s-green" stroke-width="1"/><circle cx="111" cy="63" r="2.6" class="d-green"/><line x1="111" y1="63" x2="154" y2="63" class="s-green" stroke-width="1.6" stroke-dasharray="4 3"/><polygon class="d-green" points="160,63 153,59.5 153,66.5"/><rect x="160" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="178" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r3</text><line x1="196" y1="48" x2="196" y2="78" class="s-gray" stroke-width="1"/><circle cx="207" cy="63" r="2.6" class="d-gray"/><line x1="207" y1="63" x2="250" y2="63" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="256,63 249,59.5 249,66.5"/><rect x="256" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="274" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r5</text><line x1="292" y1="48" x2="292" y2="78" class="s-gray" stroke-width="1"/><circle cx="303" cy="63" r="2.6" class="d-gray"/><line x1="303" y1="63" x2="346" y2="63" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="352,63 345,59.5 345,66.5"/><rect x="352" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="370" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r6</text><line x1="388" y1="48" x2="388" y2="78" class="s-gray" stroke-width="1"/><circle cx="399" cy="63" r="2.6" class="d-gray"/><line x1="399" y1="63" x2="442" y2="63" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="448,63 441,59.5 441,66.5"/><rect x="448" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="466" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r8</text><line x1="484" y1="48" x2="484" y2="78" class="s-gray" stroke-width="1"/><circle cx="495" cy="63" r="2.6" class="d-gray"/><line x1="495" y1="63" x2="538" y2="63" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="544,63 537,59.5 537,66.5"/><rect x="544" y="48" width="58" height="30" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="562" y="67" font-size="12" text-anchor="middle" class="t-mute" font-weight="bold">r10</text><line x1="580" y1="48" x2="580" y2="78" class="s-gray" stroke-width="1"/><line x1="583" y1="75" x2="599" y2="51" class="s-red" stroke-width="1.6"/></svg>
</div>
</div>

<div class="reveal"><button type="button" class="btn">Try it first: which row does the next GETNODE return?</button><div hidden><p>Row <b>2</b>. FREENODE pushed row 2 on the front of AVAIL, and GETNODE always pops the front. AVAIL is a linked stack: last freed, first reused. After that GETNODE, AVAIL = 3.</p></div></div>

<div class="tw"><table>
<tr><th class="l">Situation</th><th>Test</th><th class="l">What the algorithm does</th></tr>
<tr><td class="l">Insert, free memory exists</td><td class="g">AVAIL ≠ NULL</td><td class="l">NEW := AVAIL; AVAIL := NEXT[AVAIL]</td></tr>
<tr><td class="l">Insert, no memory left</td><td class="r">AVAIL = NULL</td><td class="l"><b>OVERFLOW</b>: print a message and exit</td></tr>
<tr><td class="l">Delete, list has nodes</td><td class="g">START ≠ NULL</td><td class="l">unlink node LOC, then NEXT[LOC] := AVAIL; AVAIL := LOC</td></tr>
<tr><td class="l">Delete, list empty</td><td class="r">START = NULL</td><td class="l"><b>UNDERFLOW</b>: print a message and exit</td></tr>
</table></div>
<h2>4. Garbage collection</h2>
<p>When a node is deleted, its memory should go back to AVAIL so that it can be reused. There are two ways this happens:</p>
<ol>
<li><b>Immediate return:</b> the program returns the node at once (FREENODE above, or <code>free()</code> in C). This is what all our algorithms do.</li>
<li><b>Garbage collection:</b> the operating system lets deleted nodes pile up and, from time to time, collects all unused space into the free-storage list. It runs in two phases:
<ul><li><b>Mark phase:</b> start from every pointer the program can still use and tag (mark) every cell that is reachable, i.e. still in use.</li>
<li><b>Collect (sweep) phase:</b> run through all of memory and put every untagged cell onto the free-storage list.</li></ul>
It is usually triggered when there is little or no space left (AVAIL is nearly NULL) or when the CPU is idle. It is invisible to the programmer. C does no garbage collection, which is why a C programmer must call <code>free()</code>; Java and Python do.</li>
</ol>
<p><b>Compaction</b> (sometimes asked with it): moving the cells in use together so that the free memory forms one large block.</p>

<h2>5. Linked lists in C: malloc and free</h2>
<p>In C we do not manage DATA and NEXT arrays ourselves. The heap is the free pool, <code>malloc()</code> is GETNODE and <code>free()</code> is FREENODE. A node pointer holds a real memory address.</p>
<pre><code>struct node {
    int data;              /* DATA field: the data            */
    struct node *next;     /* NEXT field: address of next node */
};

struct node *getnode(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) {            /* heap exhausted: AVAIL = NULL */
        printf("OVERFLOW\n");
        exit(1);
    }
    newp-&gt;data = item;
    newp-&gt;next = NULL;
    return newp;
}</code></pre>
<p><code>malloc</code> returns NULL when the heap is exhausted; that is the C version of OVERFLOW. On a 64-bit machine <code>sizeof(struct node)</code> is 16 bytes: 4 for the int, 4 bytes of padding, 8 for the pointer. Every list function in this module uses this struct, and <code>start</code> is a <code>struct node *</code> that is NULL for an empty list.</p>
<p>If your lab asks for the textbook array version, this is it (0 means NULL):</p>
<pre><code>#define SIZE 11            /* use indices 1..10; 0 plays the part of NULL */
int DATA[SIZE], NEXT[SIZE];
int START = 0, AVAIL = 0;

int getnode_arr(void) {            /* take the first node off AVAIL */
    int newp;
    if (AVAIL == 0) { printf("OVERFLOW\n"); return 0; }
    newp = AVAIL;
    AVAIL = NEXT[AVAIL];
    return newp;
}

void freenode_arr(int loc) {       /* give a node back to AVAIL */
    NEXT[loc] = AVAIL;
    AVAIL = loc;
}

void traverse_arr(void) {
    int ptr = START;
    while (ptr != 0) {
        printf("%d ", DATA[ptr]);
        ptr = NEXT[ptr];
    }
    printf("\n");
}</code></pre>

<h3>The same list in real C memory</h3>
<p>With <code>malloc</code> the nodes land wherever the heap has room. The grey labels are example addresses (printed with <code>%p</code> they look like 0x55d0c2a1c2a0). Each NEXT field simply stores the address written above the following node.</p>
<svg viewBox="0 0 544 92" class="fig" role="img" aria-label="Nodes 25, 12, 40 and 7 at heap addresses 0x2a0, 0x6c0, 0x2e0 and 0x900, not in address order" style="max-width:544px"><text x="6" y="49" font-size="12" font-weight="bold" class="t-amber">start</text><line x1="48" y1="45" x2="58" y2="45" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="64,45 57,41.5 57,48.5"/><rect x="64" y="30" width="88" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="82" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">25</text><line x1="100" y1="30" x2="100" y2="60" class="s-blue" stroke-width="1"/><text x="126" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">0x6c0</text><line x1="152" y1="45" x2="184" y2="45" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="190,45 183,41.5 183,48.5"/><rect x="190" y="30" width="88" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="208" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">12</text><line x1="226" y1="30" x2="226" y2="60" class="s-blue" stroke-width="1"/><text x="252" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">0x2e0</text><line x1="278" y1="45" x2="310" y2="45" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="316,45 309,41.5 309,48.5"/><rect x="316" y="30" width="88" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="334" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">40</text><line x1="352" y1="30" x2="352" y2="60" class="s-blue" stroke-width="1"/><text x="378" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">0x900</text><line x1="404" y1="45" x2="436" y2="45" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="442,45 435,41.5 435,48.5"/><rect x="442" y="30" width="88" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="460" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">7</text><line x1="478" y1="30" x2="478" y2="60" class="s-blue" stroke-width="1"/><text x="504" y="49" font-size="12" text-anchor="middle" class="t-blue" font-weight="bold">NULL</text><text x="80" y="14" font-size="11" font-weight="bold" text-anchor="middle" class="t-mute">@0x2a0</text><line x1="80" y1="17" x2="80" y2="23" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="80,29 76.5,22 83.5,22"/><text x="206" y="14" font-size="11" font-weight="bold" text-anchor="middle" class="t-mute">@0x6c0</text><line x1="206" y1="17" x2="206" y2="23" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="206,29 202.5,22 209.5,22"/><text x="332" y="14" font-size="11" font-weight="bold" text-anchor="middle" class="t-mute">@0x2e0</text><line x1="332" y1="17" x2="332" y2="23" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="332,29 328.5,22 335.5,22"/><text x="458" y="14" font-size="11" font-weight="bold" text-anchor="middle" class="t-mute">@0x900</text><line x1="458" y1="17" x2="458" y2="23" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="458,29 454.5,22 461.5,22"/><text x="4" y="84" font-size="11" class="t-mute">Second field = the address held in next; the arrows only draw those addresses.</text></svg>

<h3>A complete program: build, display and release a list</h3>
<p>Building in input order needs a tail pointer <code>last</code>; releasing a list must move START on <b>before</b> freeing the old first node.</p>
<pre><code>struct node {
    int data;
    struct node *next;
};

/* build a list from a[0..n-1], keeping the input order (tail pointer) */
struct node *build(const int a[], int n) {
    struct node *start = NULL, *last = NULL, *newp;
    int i;
    for (i = 0; i &lt; n; i++) {
        newp = (struct node *) malloc(sizeof(struct node));
        if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
        newp-&gt;data = a[i];
        newp-&gt;next = NULL;
        if (start == NULL) start = newp;   /* first node   */
        else last-&gt;next = newp;            /* link at end  */
        last = newp;                        /* new tail     */
    }
    return start;
}

void display(struct node *start) {
    struct node *ptr;
    printf("START");
    for (ptr = start; ptr != NULL; ptr = ptr-&gt;next)
        printf(" -&gt; %d", ptr-&gt;data);
    printf(" -&gt; NULL\n");
}

/* give every node back to the heap (FREENODE for each node) */
struct node *free_list(struct node *start) {
    struct node *ptr;
    int k = 0;
    while (start != NULL) {
        ptr = start;            /* remember the node            */
        start = start-&gt;next;    /* move START on FIRST          */
        free(ptr);              /* then free the old node       */
        k++;
    }
    printf("%d nodes freed\n", k);
    return NULL;                /* the list is now empty        */
}</code></pre>
<p>Called with the values 25, 12, 40, 7 (compiled with gcc and run; the last line prints <code>sizeof</code> for several node layouts on a 64-bit machine):</p>
<pre><code>START -&gt; 25 -&gt; 12 -&gt; 40 -&gt; 7 -&gt; NULL
4 nodes freed
START -&gt; NULL
sizeof: node=16 char-node=16 double-node=16 int,int-node=16 poly-node=16 doubly-node=24</code></pre>
<div class="box formula"><p class="t">Formula: memory of a singly linked list</p>
<p>$$\text{memory} = n \times \text{sizeof(node)} + \text{sizeof(START)}$$ where sizeof(node) = size of the data fields + size of the link field, rounded up to the alignment of the largest member (8 bytes when a pointer is present on a 64-bit machine).</p></div>
<h2>6. Kinds of linked list (the map of this module)</h2>
<div class="tw"><table>
<tr><th>Type</th><th class="l">Structure</th><th class="l">Main advantage</th><th>Lesson</th></tr>
<tr><td>Singly linked</td><td class="l">DATA + NEXT; last NEXT = NULL</td><td class="l">simplest, least memory</td><td>m2-2 to m2-4</td></tr>
<tr><td>Header list</td><td class="l">extra dummy node before the first node</td><td class="l">no special case for the first node</td><td>m2-5</td></tr>
<tr><td>Circular</td><td class="l">last NEXT points back to the first node</td><td class="l">every node reachable from any node</td><td>m2-5</td></tr>
<tr><td>Doubly (two-way)</td><td class="l">PREV + DATA + NEXT</td><td class="l">move both ways; delete a node given only its address</td><td>m2-6</td></tr>
<tr><td>Circular doubly</td><td class="l">two-way and circular, usually with a header</td><td class="l">O(1) access to both ends</td><td>m2-6</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Using the DATA/NEXT table in section 2 (START = 4), write the list in order and count its nodes.</p>
<p class="sol">Solution</p>
<ol><li>PTR := START = 4. DATA[4] = 25. Next: NEXT[4] = 7.</li>
<li>PTR = 7: DATA[7] = 12. NEXT[7] = 2.</li>
<li>PTR = 2: DATA[2] = 40. NEXT[2] = 9.</li>
<li>PTR = 9: DATA[9] = 7. NEXT[9] = 0 = NULL, so stop.</li></ol>
<p class="ans">Answer: 25, 12, 40, 7 (4 nodes). The physical order of the rows (2, 4, 7, 9) has nothing to do with the list order.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">In the same memory insert ITEM = 99 at the beginning of the list. Show every change to START, AVAIL, DATA and NEXT.</p>
<p class="sol">Solution</p>
<ol><li>AVAIL = 1 ≠ NULL, so no overflow. NEW := AVAIL = 1.</li>
<li>AVAIL := NEXT[1] = 3 (row 1 leaves the free list).</li>
<li>DATA[1] := 99.</li>
<li>NEXT[1] := START = 4 (new node points to the old first node).</li>
<li>START := NEW = 1.</li></ol>
<p class="ans">Answer: START = 1, AVAIL = 3, DATA[1] = 99, NEXT[1] = 4. List: 99, 25, 12, 40, 7. Free list: 3 → 5 → 6 → 8 → 10.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Continuing, delete the node containing 40 and return it to the free-storage list.</p>
<p class="sol">Solution</p>
<ol><li>Search with a trailing pointer: 40 is in row LOC = 2, and the node before it is row LOCP = 7 (DATA[7] = 12).</li>
<li>Bypass it: NEXT[LOCP] := NEXT[LOC], so NEXT[7] := NEXT[2] = 9.</li>
<li>Return row 2: NEXT[2] := AVAIL = 3, then AVAIL := 2.</li></ol>
<p class="ans">Answer: START = 1, AVAIL = 2. List: 99 → 25 → 12 → 7. Free list: 2 → 3 → 5 → 6 → 8 → 10. DATA[2] still says 40, but no list reaches it, so it is simply free space that will be overwritten later.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A program keeps 1000 integers. Compare the memory used by an int array and by a singly linked list of struct node on a 64-bit machine (int = 4 bytes, pointer = 8 bytes).</p>
<p class="sol">Solution</p>
<ol><li>Array: $1000 \times 4 = 4000$ bytes (plus nothing else).</li>
<li>List: each node is <code>sizeof(struct node)</code> = 16 bytes (4 + 4 padding + 8), so $1000 \times 16 = 16000$ bytes, plus 8 bytes for START.</li>
<li>The list uses about 4 times the memory here; the price of flexibility is the link field in every node.</li></ol>
<p class="ans">Answer: array 4000 bytes; linked list about 16000 bytes. Linked lists trade memory for cheap insertion and deletion and an unlimited size.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">Your slides list the disadvantages of arrays and the advantages of linked lists. Using the list of values 10, 20, 30, 40, show what happens in each structure when 5 must be inserted at the front and then 20 must be removed.</p>
<p class="sol">Solution</p>
<ol><li>Array a[5] = {10, 20, 30, 40, _}: to insert 5 at a[0], shift 40, 30, 20, 10 one place right (4 moves), then a[0] = 5. Array: 5 10 20 30 40. If a[] had size 4 the insertion would be impossible (fixed size).</li>
<li>Array, remove 20 (a[2]): shift 30 and 40 one place left (2 moves). Array: 5 10 30 40 _ (one slot now wasted).</li>
<li>Linked list head → 10 → 20 → 30 → 40 → NULL: insert 5 at the beginning with 2 pointer changes (new-&gt;next = head; head = new). Nothing moves.</li>
<li>Linked list, remove 20: find its previous node (10), set 10's next to 30, free the node of 20. One pointer change; the freed memory goes back to the system.</li>
<li>The price (slide "disadvantages"): every node carries an extra pointer, and finding 20 needs a walk from head, since there is no index.</li></ol>
<p class="ans">Answer: array: 4 shifts, then 2 shifts, fixed size; linked list: 2 pointer changes, then 1 pointer change, grows as needed, but uses extra memory and only sequential access.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides)</p>
<p class="q">Your slides name four types of linked list. Store 10, 20, 30 in each and state what the link fields of the last node hold.</p>
<p class="sol">Solution</p>
<ol><li>Single (linear) linked list: head → [10|•] → [20|•] → [30|NULL]. Last node's next = NULL.</li>
<li>Double linked list: NULL ← [•|10|•] ⇄ [•|20|•] ⇄ [•|30|•] → NULL. First node's prev = NULL, last node's next = NULL.</li>
<li>Circular (singly) linked list: head → [10|•] → [20|•] → [30|•] → back to 10. Last node's next = address of the first node; there is no NULL.</li>
<li>Circular double linked list: last node's next = first node, first node's prev = last node.</li></ol>
<p class="ans">Answer: only the two linear types contain NULL links; in the circular types the last node points back to the first.</p></div>

<div class="box danger"><p class="t">Slide check</p>
<p>The "Disadvantages of arrays" slide says that deleting an element from an array is not possible. Deletion is possible; it is only costly, because the elements after it must be shifted left ($O(n)$ moves) and the freed slot stays allocated. Write it that way in an exam.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Thinking the nodes of a list are stored next to each other. They can be anywhere; only the links give the order.</li>
<li>Mixing up overflow and underflow: <b>overflow</b> = insertion with AVAIL = NULL; <b>underflow</b> = deletion with START = NULL.</li>
<li>Forgetting to return a deleted node to AVAIL (in C: forgetting <code>free</code>), which leaks memory.</li>
<li>Writing that garbage collection is done by the programmer. It is done by the operating system / run-time system, in mark and collect phases.</li>
<li>Forgetting the <code>struct</code> keyword or the pointer: <code>struct node next;</code> inside struct node is illegal (infinite size); it must be <code>struct node *next;</code>.</li>
</ul></div>
<div class="box exam"><p class="t">Where this shows up in your papers</p>
<p>The CAT-1 E1+TE1 2025-26 paper (Q4 (i)) asked you to describe a singly linked list and its internal structure with a neat labelled diagram (2 marks), and Q4 (iii) asked for two advantages of linked lists over arrays for dynamic memory management. Sections 1, 2 and 5 of this lesson are exactly that answer.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">What are the two fields of a singly linked list node?</div><div class="bk">INFO (data) and LINK (next): the item, and the address of the next node.</div></div>
<div class="flip"><div class="fr">START = NULL means?</div><div class="bk">The list is empty (no first node).</div></div>
<div class="flip"><div class="fr">Overflow vs underflow</div><div class="bk">Overflow: insert when AVAIL = NULL. Underflow: delete when START = NULL.</div></div>
<div class="flip"><div class="fr">GETNODE in two assignments</div><div class="bk">NEW := AVAIL; AVAIL := LINK[AVAIL] (after checking AVAIL ≠ NULL).</div></div>
<div class="flip"><div class="fr">FREENODE(LOC) in two assignments</div><div class="bk">LINK[LOC] := AVAIL; AVAIL := LOC.</div></div>
<div class="flip"><div class="fr">AVAIL behaves like which structure?</div><div class="bk">A linked stack: the node freed last is handed out first.</div></div>
<div class="flip"><div class="fr">Two phases of garbage collection</div><div class="bk">Mark (tag every reachable cell), then collect or sweep (link every untagged cell into AVAIL).</div></div>
<div class="flip"><div class="fr">sizeof(struct node) with int + pointer on 64-bit?</div><div class="bk">16 bytes: 4 (int) + 4 padding + 8 (pointer).</div></div>
</div>
`,
  quiz: [
    {q: 'In a linked list, what gives the linear order of the elements?', o: ['Their physical position in memory', 'The pointers stored in the NEXT fields', 'The order of their DATA values', 'The index of an array'], a: 1, w: 'A linked list is a linear collection of nodes whose order is given by pointers, not by where the nodes sit in memory.'},
    {q: 'START = NULL means:', o: ['The list has one node', 'The list is full', 'The list is empty', 'The last node has been reached'], a: 2, w: 'START holds the address of the first node; NULL means there is no first node, so the list is empty.'},
    {q: 'Overflow in a linked list occurs when:', o: ['START = NULL and we delete', 'AVAIL = NULL and we insert', 'NEXT of the last node is NULL', 'The list has more than 100 nodes'], a: 1, w: 'A new node is taken from AVAIL; if the free-storage list is empty, insertion is impossible: overflow.'},
    {q: 'The two phases of garbage collection are:', o: ['Push and pop', 'Mark (tag cells in use) and collect (gather untagged cells into AVAIL)', 'Allocate and compact', 'Search and delete'], a: 1, w: 'The run-time system first marks every reachable cell, then sweeps memory and puts unmarked cells on the free-storage list.'},
    {q: 'GETNODE takes a node from AVAIL by doing:', o: ['NEW := AVAIL; AVAIL := NEXT[AVAIL]', 'AVAIL := NEW; NEXT[NEW] := AVAIL', 'NEW := START; START := NEXT[START]', 'NEXT[AVAIL] := NEW'], a: 0, w: 'The first free node becomes NEW and AVAIL moves to the second free node, exactly like a pop.'},
    {q: 'Which C declaration of a node is correct?', o: ['struct node { int data; struct node next; };', 'struct node { int data; node *next; };  (in C)', 'struct node { int data; struct node *next; };', 'struct node { int data; int *link; };'], a: 2, w: 'The link must be a pointer to the same struct type: a self-referential structure. In C (not C++) the keyword struct is needed.'},
    {q: 'In C, which function plays the role of returning a node to AVAIL?', o: ['malloc', 'calloc', 'free', 'sizeof'], a: 2, w: 'free() hands the memory back to the heap, which acts as the free pool; malloc() is GETNODE.'},
    {q: "The free-storage list AVAIL is used in which order?", o: ["FIFO, like a queue", "LIFO, like a stack", "In increasing order of row number", "Randomly"], a: 1, w: "GETNODE removes the first node of AVAIL and FREENODE puts a node back at the front, so the last node freed is the first reused: LIFO. A queue would add at one end and remove at the other; row numbers play no part."},
    {q: "Memory: START = 3, DATA[3] = A, NEXT[3] = 7, DATA[7] = B, NEXT[7] = 5, DATA[5] = C, NEXT[5] = 0. What is the second element of the list?", o: ["A", "B", "C", "The element in row 2"], a: 1, w: "Follow links, not rows: 3 (A) → 7 (B) → 5 (C) → 0. Row 2 is irrelevant; C is the third element and A the first."},
    {q: "In the mark phase of garbage collection the system:", o: ["Frees every cell immediately", "Tags every cell that can still be reached from the program's pointers", "Moves all used cells to one end of memory", "Deletes the AVAIL list"], a: 1, w: "Marking only tags reachable (in-use) cells. Freeing untagged cells is the collect phase; moving cells together is compaction; AVAIL is rebuilt, not deleted."},
    {q: "Lipschutz writes INFO[PTR] and LINK[PTR]. In your slides' notation these are:", o: ["DATA and PREV", "data and next", "START and AVAIL", "TOP and FRONT"], a: 1, w: "INFO is the data part and LINK the next-pointer part. PREV is the back pointer of a doubly list; START and AVAIL are list pointers, not fields."},
    {q: "What is printed? struct node *p = start; start = start->next; free(p); printf(\"%d\", p->data);", o: ["The old first value, always", "The new first value", "Undefined behaviour: p is a dangling pointer", "A compile error"], a: 2, w: "After free(p) the memory no longer belongs to the program; reading p->data is undefined (it may seem to work or may crash). It compiles fine, so it is not a compile error."},
    {q: "On a 64-bit machine, how many bytes does a list of 100 nodes of struct { double d; struct node *next; } take (ignore START)?", o: ["1200", "1600", "800", "2400"], a: 1, w: "8 (double) + 8 (pointer) = 16 bytes per node with no padding, so 100 × 16 = 1600. 1200 would wrongly use 12 bytes per node; 800 forgets the pointer."},
    {q: "Compaction, done after garbage collection, means:", o: ["Sorting the list", "Moving the cells in use together so the free memory is one big block", "Removing duplicate values", "Reducing sizeof(node)"], a: 1, w: "Compaction relocates used cells so that free space is contiguous. It has nothing to do with sorting values or changing the node layout."}
  ],
  exam: [
    {q: 'Explain how a linked list is represented in memory using the arrays DATA and NEXT. Illustrate with a list of four elements stored in a 10-element memory, and show the free-storage list. (10 marks)', m: 10, ans: String.raw`<p><b>Representation.</b> Two parallel arrays DATA[1..N] and NEXT[1..N] are used. Row K is one node: DATA[K] holds the data and NEXT[K] holds the row number of the next node. A variable START holds the row of the first node; 0 stands for NULL. The last node has NEXT = 0. Unused rows form a second linked list, the free-storage list, whose first row is held in AVAIL.</p>
<p><b>Example</b> (list 25, 12, 40, 7; START = 4, AVAIL = 1):</p>
<div class="tw"><table><tr><th>K</th><th>DATA</th><th>NEXT</th></tr><tr><td>1</td><td></td><td>3</td></tr><tr><td>2</td><td>40</td><td>9</td></tr><tr><td>3</td><td></td><td>5</td></tr><tr><td>4</td><td>25</td><td>7</td></tr><tr><td>5</td><td></td><td>6</td></tr><tr><td>6</td><td></td><td>8</td></tr><tr><td>7</td><td>12</td><td>2</td></tr><tr><td>8</td><td></td><td>10</td></tr><tr><td>9</td><td>7</td><td>0</td></tr><tr><td>10</td><td></td><td>0</td></tr></table></div>
<p>Traversal: 4 → 7 → 2 → 9 → 0 gives 25, 12, 40, 7. Free list: 1 → 3 → 5 → 6 → 8 → 10 → 0.</p>
<p><b>Points to write:</b> nodes need not be contiguous; insertion takes the first node of AVAIL (NEW := AVAIL, AVAIL := NEXT[AVAIL]); deletion returns the node to the front of AVAIL (NEXT[LOC] := AVAIL, AVAIL := LOC); overflow when AVAIL = NULL on insertion; underflow when START = NULL on deletion. Draw the box-and-arrow diagram of the list and of AVAIL.</p>`},
    {q: 'What is garbage collection? Describe its phases and state when it is performed. How does it differ from what a C program does with free()? (6 marks)', m: 6, ans: String.raw`<p><b>Garbage collection</b> is the technique by which the operating system (run-time system) periodically collects the memory of deleted nodes and adds it to the free-storage list AVAIL, so the space can be reused.</p>
<ol><li><b>Mark phase:</b> every cell that can still be reached from the program's pointers is tagged as in use.</li>
<li><b>Collect phase:</b> the whole memory is scanned; every untagged cell is linked into the free-storage list. (Compaction may also move used cells together.)</li></ol>
<p><b>When:</b> when there is little or no space left (AVAIL is nearly NULL), or when the CPU is idle. It is transparent to the programmer.</p>
<p><b>C:</b> C has no garbage collector. The programmer returns each node immediately with <code>free(ptr)</code> (FREENODE: NEXT[LOC] := AVAIL, AVAIL := LOC). Forgetting it causes a memory leak; freeing too early leaves a dangling pointer.</p>`},
    {q: 'Define a self-referential structure. Write a C structure for a node of a singly linked list of integers and a function getnode(item) that allocates a node, handles overflow and initialises both fields. (5 marks)', m: 5, ans: String.raw`<p>A <b>self-referential structure</b> is a structure that contains a pointer to a structure of its own type. It is the building block of linked lists, trees and graphs.</p>
<pre><code>struct node {
    int data;              /* DATA field: the data            */
    struct node *next;     /* NEXT field: address of next node */
};

struct node *getnode(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) {            /* heap exhausted: AVAIL = NULL */
        printf("OVERFLOW\n");
        exit(1);
    }
    newp-&gt;data = item;
    newp-&gt;next = NULL;
    return newp;
}</code></pre>
<p>If <code>malloc</code> returns NULL there is no free memory (AVAIL = NULL), which is overflow. The new node's link is set to NULL so it is a valid one-node list.</p>`},
    {q: "The memory below holds one linked list and the free-storage list. START = 6, AVAIL = 2. Rows K = 1..8: DATA = [M, -, T, -, X, P, -, Q], NEXT = [3, 4, 0, 7, 1, 8, 0, 5]. (a) List the elements in order and the rows of the free list. (b) Insert R at the beginning and then delete X. Give START, AVAIL and the changed NEXT entries after each operation. (6 marks)", m: 6, ans: String.raw`<p><b>(a) Traversal (2 marks).</b> START = 6: P, NEXT[6] = 8: Q, NEXT[8] = 5: X, NEXT[5] = 1: M, NEXT[1] = 3: T, NEXT[3] = 0, stop. <b>List: P, Q, X, M, T.</b> Free list from AVAIL = 2: 2 → 4 → 7 → 0, so rows 2, 4, 7.</p>
<p><b>(b) Insert R at the beginning (2 marks).</b> AVAIL = 2 ≠ NULL. NEW := 2, AVAIL := NEXT[2] = 4. DATA[2] := R, NEXT[2] := START = 6, START := 2. <b>START = 2, AVAIL = 4</b>; list R, P, Q, X, M, T.</p>
<p><b>Delete X (2 marks).</b> Search with a trailing pointer: X is in LOC = 5, its predecessor is LOCP = 8 (Q). NEXT[8] := NEXT[5] = 1. Return row 5: NEXT[5] := AVAIL = 4, AVAIL := 5. <b>START = 2, AVAIL = 5</b>; list R, P, Q, M, T; free list 5 → 4 → 7.</p>`},
    {q: "Write the procedures GETNODE and FREENODE for the free-storage list. Explain overflow and underflow, and show what happens to AVAIL when three nodes are freed in the order 9, 4, 6 and then two nodes are requested. (5 marks)", m: 5, ans: String.raw`<pre><code>GETNODE(NEW)
1. If AVAIL = NULL, then: Write OVERFLOW, and Exit.
2. Set NEW := AVAIL and AVAIL := LINK[AVAIL].
3. Return.

FREENODE(LOC)
1. Set LINK[LOC] := AVAIL and AVAIL := LOC.
2. Return.</code></pre>
<p><b>Overflow</b>: a new node is needed but AVAIL = NULL (no free memory). <b>Underflow</b>: a deletion is requested but START = NULL (empty list). (2 marks)</p>
<p><b>Trace</b> (assume AVAIL = NULL at first): free 9 → AVAIL = 9; free 4 → AVAIL = 4 → 9; free 6 → AVAIL = 6 → 4 → 9. Request 1 returns <b>6</b> (AVAIL = 4 → 9); request 2 returns <b>4</b> (AVAIL = 9). The free list is used last in, first out. (3 marks)</p>`},
    {q: "Write a C program that builds a singly linked list from the values 25, 12, 40, 7 in the same order (use a tail pointer), displays it, and then releases every node. Show the output. Why must START be moved before free() is called? (10 marks)", m: 10, ans: String.raw`<p><b>Structure and functions (6 marks):</b></p>
<pre><code>struct node {
    int data;
    struct node *next;
};

/* build a list from a[0..n-1], keeping the input order (tail pointer) */
struct node *build(const int a[], int n) {
    struct node *start = NULL, *last = NULL, *newp;
    int i;
    for (i = 0; i &lt; n; i++) {
        newp = (struct node *) malloc(sizeof(struct node));
        if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
        newp-&gt;data = a[i];
        newp-&gt;next = NULL;
        if (start == NULL) start = newp;   /* first node   */
        else last-&gt;next = newp;            /* link at end  */
        last = newp;                        /* new tail     */
    }
    return start;
}

void display(struct node *start) {
    struct node *ptr;
    printf("START");
    for (ptr = start; ptr != NULL; ptr = ptr-&gt;next)
        printf(" -&gt; %d", ptr-&gt;data);
    printf(" -&gt; NULL\n");
}

/* give every node back to the heap (FREENODE for each node) */
struct node *free_list(struct node *start) {
    struct node *ptr;
    int k = 0;
    while (start != NULL) {
        ptr = start;            /* remember the node            */
        start = start-&gt;next;    /* move START on FIRST          */
        free(ptr);              /* then free the old node       */
        k++;
    }
    printf("%d nodes freed\n", k);
    return NULL;                /* the list is now empty        */
}</code></pre>
<p><b>main (1 mark):</b> <code>int a[] = {25, 12, 40, 7}; start = build(a, 4); display(start); start = free_list(start); display(start);</code></p>
<p><b>Output (gcc, 1 mark):</b></p>
<pre><code>START -&gt; 25 -&gt; 12 -&gt; 40 -&gt; 7 -&gt; NULL
4 nodes freed
START -&gt; NULL</code></pre>
<p><b>Why move START first (2 marks):</b> once a node is freed its memory may be reused, so <code>start-&gt;next</code> must be read before <code>free</code>. Writing <code>free(start); start = start-&gt;next;</code> reads freed memory (a dangling pointer): undefined behaviour. The tail pointer makes each insertion $O(1)$, so building takes $O(n)$ instead of $O(n^2)$.</p>`},
    {q: "On a 64-bit machine (char 1, int 4, double 8, pointer 8 bytes, structures aligned to 8 when they contain a pointer), find sizeof for nodes holding (a) a char, (b) a double, (c) two ints (a polynomial term), (d) a doubly linked int node. How much memory do 1000 doubly linked int nodes need compared with an int array? (4 marks)", m: 4, ans: String.raw`<p>Checked with gcc (<code>sizeof</code> printed by the program in section 5):</p>
<div class="tw"><table><tr><th class="l">Node</th><th>Fields</th><th>sizeof</th></tr>
<tr><td class="l">(a) char</td><td>1 + 7 padding + 8</td><td>16</td></tr>
<tr><td class="l">(b) double</td><td>8 + 8</td><td>16</td></tr>
<tr><td class="l">(c) coef, exp</td><td>4 + 4 + 8</td><td>16</td></tr>
<tr><td class="l">(d) prev, int, next</td><td>8 + 4 + 4 padding + 8</td><td>24</td></tr></table></div>
<p>1000 doubly linked nodes: $1000 \times 24 = 24000$ bytes; an int array: $1000 \times 4 = 4000$ bytes, i.e. <b>6 times</b> as much memory for the list. The links are the price of cheap insertion and deletion.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm2-2',
  mod: 2,
  title: 'Singly linked list: traversal, counting and searching',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Every list operation starts with a walk: a pointer PTR begins at START and hops from node to node along the NEXT fields until it reaches NULL. Master this loop and insertion, deletion and searching become small variations of it.</p>

<h2>1. Traversing a linked list</h2>
<p>To <b>traverse</b> is to visit every node exactly once and do something with it (print it, add it, compare it). We cannot jump to node 3 directly as in an array; the only way in is START, and the only way forward is NEXT.</p>
<svg viewBox="0 0 450 88" class="fig" role="img" aria-label="List 18, 7, 42, 7, 30 with PTR pointing at the third node" style="max-width:450px"><text x="6" y="67" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="63" x2="58.5" y2="63" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,63 54.5,66.5 54.5,59.5"/><rect x="61.5" y="48" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="67" fill="currentColor" font-size="12" text-anchor="middle">18</text><line x1="88.5" y1="48" x2="88.5" y2="78" stroke="currentColor"/><circle cx="98.5" cy="63" r="2.5" fill="currentColor"/><line x1="98.5" y1="63" x2="139.5" y2="63" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,63 135.5,66.5 135.5,59.5"/><rect x="142.5" y="48" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="155.5" y="67" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="168.5" y1="48" x2="168.5" y2="78" stroke="currentColor"/><circle cx="178.5" cy="63" r="2.5" fill="currentColor"/><line x1="178.5" y1="63" x2="219.5" y2="63" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="222.5,63 215.5,66.5 215.5,59.5"/><rect x="222.5" y="48" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="236" y="67" fill="currentColor" font-size="12" text-anchor="middle">42</text><line x1="249.5" y1="48" x2="249.5" y2="78" stroke="currentColor"/><circle cx="259.5" cy="63" r="2.5" fill="currentColor"/><line x1="259.5" y1="63" x2="300.5" y2="63" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="303.5,63 296.5,66.5 296.5,59.5"/><text x="246" y="14" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="246" y1="18" x2="246" y2="44" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="246,47 242.5,40 249.5,40"/><rect x="303.5" y="48" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="316.5" y="67" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="329.5" y1="48" x2="329.5" y2="78" stroke="currentColor"/><circle cx="339.5" cy="63" r="2.5" fill="currentColor"/><line x1="339.5" y1="63" x2="380.5" y2="63" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="383.5,63 376.5,66.5 376.5,59.5"/><rect x="383.5" y="48" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="397" y="67" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="410.5" y1="48" x2="410.5" y2="78" stroke="currentColor"/><line x1="413.5" y1="75" x2="427.5" y2="51" stroke="currentColor"/></svg>
<div class="box formula"><p class="t">Algorithm TRAVERSE(DATA, NEXT, START) (Lipschutz 5.1)</p>
<pre><code>This algorithm applies PROCESS to each node. PTR points to the node being processed.
1. Set PTR := START.                    [Initialise pointer PTR]
2. Repeat Steps 3 and 4 while PTR ≠ NULL.
3.     Apply PROCESS to DATA[PTR].
4.     Set PTR := NEXT[PTR].            [PTR now points to the next node]
   [End of Step 2 loop]
5. Exit.</code></pre>
<p>Time $O(n)$ for $n$ nodes; extra space $O(1)$ (one pointer).</p></div>
<pre><code>void display(struct node *start) {
    struct node *ptr = start;          /* Step 1: PTR := START          */
    if (start == NULL) { printf("List is empty\n"); return; }
    while (ptr != NULL) {              /* Step 2: while PTR != NULL     */
        printf("%d ", ptr-&gt;data);      /* Step 3: PROCESS DATA[PTR]     */
        ptr = ptr-&gt;next;               /* Step 4: PTR := NEXT[PTR]      */
    }
    printf("\n");
}</code></pre>
<p>The line <code>ptr = ptr-&gt;next;</code> is the C form of PTR := NEXT[PTR]. Never move <code>start</code> itself: if you write <code>start = start-&gt;next</code> in a display function the caller still has its own copy, but in a function that changes the list you would lose the first nodes forever.</p>

<h3>Dry run: display on 18 → 7 → 42 → 7 → 30</h3>
<div class="tw"><table>
<tr><th>Iteration</th><th>PTR at</th><th>Printed</th><th>PTR := NEXT[PTR]</th></tr>
<tr><td>1</td><td>18</td><td>18</td><td>node 7</td></tr>
<tr><td>2</td><td>7</td><td>7</td><td>node 42</td></tr>
<tr><td>3</td><td>42</td><td>42</td><td>node 7</td></tr>
<tr><td>4</td><td>7</td><td>7</td><td>node 30</td></tr>
<tr><td>5</td><td>30</td><td>30</td><td>NULL: loop stops</td></tr>
</table></div>

<h2>2. Counting nodes and other one-pass jobs</h2>
<p>Replace PROCESS by "NUM := NUM + 1" and traversal becomes counting:</p>
<pre><code>Procedure COUNT(DATA, NEXT, START, NUM)
1. Set NUM := 0.                        [Initialise counter]
2. Set PTR := START.
3. Repeat Steps 4 and 5 while PTR ≠ NULL.
4.     Set NUM := NUM + 1.
5.     Set PTR := NEXT[PTR].
   [End of Step 3 loop]
6. Return.</code></pre>
<pre><code>int count(struct node *start) {
    int num = 0;
    struct node *ptr = start;
    while (ptr != NULL) {
        num++;
        ptr = ptr-&gt;next;
    }
    return num;
}

int count_rec(struct node *ptr) {      /* recursive version */
    if (ptr == NULL) return 0;
    return 1 + count_rec(ptr-&gt;next);
}</code></pre>
<p>The recursive version says: the length of an empty list is 0; otherwise it is 1 plus the length of the rest. It uses $O(n)$ stack space for the recursion (Module 1), the iterative one $O(1)$.</p>
<p>Exactly the same loop gives the sum, the largest value, the number of times a value occurs, or its position:</p>
<pre><code>int sum_list(struct node *start) {
    int s = 0;
    struct node *ptr;
    for (ptr = start; ptr != NULL; ptr = ptr-&gt;next)
        s += ptr-&gt;data;
    return s;
}

int max_list(struct node *start) {     /* assumes list not empty */
    int big = start-&gt;data;
    struct node *ptr;
    for (ptr = start-&gt;next; ptr != NULL; ptr = ptr-&gt;next)
        if (ptr-&gt;data &gt; big) big = ptr-&gt;data;
    return big;
}

int occurrences(struct node *start, int item) {
    int c = 0;
    struct node *ptr;
    for (ptr = start; ptr != NULL; ptr = ptr-&gt;next)
        if (ptr-&gt;data == item) c++;
    return c;
}

int position(struct node *start, int item) {  /* 1-based; 0 if absent */
    int pos = 1;
    struct node *ptr = start;
    while (ptr != NULL) {
        if (ptr-&gt;data == item) return pos;
        pos++;
        ptr = ptr-&gt;next;
    }
    return 0;
}</code></pre>
<p>A favourite small question is "print the list in reverse without changing it". Recursion does it because the printf comes after the recursive call, so the last node is printed first (the run-time stack does the reversing):</p>
<pre><code>void print_reverse(struct node *ptr) {  /* list itself is not changed */
    if (ptr == NULL) return;             /* base case: past the last node */
    print_reverse(ptr-&gt;next);            /* first print the rest ...      */
    printf("%d ", ptr-&gt;data);            /* ... then this node            */
}</code></pre>

<h2>3. Searching an unsorted list</h2>
<p>Given ITEM, find LOC, the address of the node containing it (LOC = NULL if absent). With no order in the data we must compare with every node until found: <b>linear search</b>.</p>
<div class="box formula"><p class="t">Algorithm SEARCH(DATA, NEXT, START, ITEM, LOC) (Lipschutz 5.2)</p>
<pre><code>1. Set PTR := START.
2. Repeat Step 3 while PTR ≠ NULL:
3.     If ITEM = DATA[PTR], then:
           Set LOC := PTR, and Exit.
       Else:
           Set PTR := NEXT[PTR].        [PTR now points to the next node]
       [End of If structure]
   [End of Step 2 loop]
4. Set LOC := NULL.                     [Search is unsuccessful]
5. Exit.</code></pre></div>
<pre><code>struct node *search(struct node *start, int item) {   /* unsorted list */
    struct node *ptr = start;
    while (ptr != NULL) {
        if (ptr-&gt;data == item)
            return ptr;                /* LOC := PTR, found  */
        ptr = ptr-&gt;next;
    }
    return NULL;                       /* LOC := NULL        */
}</code></pre>
<p><b>Complexity:</b> worst case $n$ comparisons (item last or absent), average about $\frac{n+1}{2}$ for a successful search: $O(n)$.</p>

<h2>4. Searching a sorted list</h2>
<p>If the list is in ascending order we can stop as soon as DATA[PTR] becomes larger than ITEM: everything after it is even larger.</p>
<div class="box formula"><p class="t">Algorithm SRCHSL(DATA, NEXT, START, ITEM, LOC) (Lipschutz 5.3)</p>
<pre><code>1. Set PTR := START.
2. Repeat Step 3 while PTR ≠ NULL:
3.     If ITEM &gt; DATA[PTR], then:
           Set PTR := NEXT[PTR].        [PTR now points to the next node]
       Else if ITEM = DATA[PTR], then:
           Set LOC := PTR, and Exit.    [Search is successful]
       Else:
           Set LOC := NULL, and Exit.   [DATA[PTR] now exceeds ITEM: it cannot be further on]
       [End of If structure]
   [End of Step 2 loop]
4. Set LOC := NULL.
5. Exit.</code></pre></div>
<pre><code>struct node *search_sorted(struct node *start, int item) { /* ascending list */
    struct node *ptr = start;
    while (ptr != NULL) {
        if (item &gt; ptr-&gt;data)
            ptr = ptr-&gt;next;           /* not there yet: move on       */
        else if (item == ptr-&gt;data)
            return ptr;                /* found                        */
        else
            return NULL;               /* passed the place: not present */
    }
    return NULL;
}</code></pre>
<p>Unsuccessful searches now end early, but the worst case is still $O(n)$. <b>Binary search cannot be used on a linked list</b>: it needs to jump to the middle element in $O(1)$, and a list only offers sequential access. This is one of the standard disadvantages of linked lists.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Trace SEARCH on the list 18 → 7 → 42 → 7 → 30 for ITEM = 42 and for ITEM = 9. How many comparisons does each need?</p>
<p class="sol">Solution</p>
<ol><li>ITEM = 42: PTR at 18 (18 ≠ 42), at 7 (7 ≠ 42), at 42: equal, LOC := address of the third node. 3 comparisons.</li>
<li>ITEM = 9: compare with 18, 7, 42, 7, 30; all differ; PTR becomes NULL; LOC := NULL. 5 comparisons (all n).</li></ol>
<p class="ans">Answer: 42 is found in node 3 after 3 comparisons; 9 is not found after 5 comparisons. Note the search stops at the first 7 if asked for 7: it returns the first occurrence.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">The sorted list is 5 → 12 → 19 → 27 → 33. Trace SRCHSL for ITEM = 20 and compare with SEARCH.</p>
<p class="sol">Solution</p>
<ol><li>PTR at 5: 20 &gt; 5, move on. PTR at 12: 20 &gt; 12, move on. PTR at 19: 20 &gt; 19, move on.</li>
<li>PTR at 27: 20 is not &gt; 27 and not = 27, so 20 &lt; 27: LOC := NULL, exit.</li>
<li>Comparisons with nodes: 4. SEARCH (unsorted version) would have checked all 5 nodes.</li></ol>
<p class="ans">Answer: unsuccessful after 4 node comparisons instead of 5. For ITEM = 3 SRCHSL stops after 1 comparison; for ITEM = 40 it still needs all 5.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">For the list 18 → 7 → 42 → 7 → 30 give the values returned by count, sum_list, max_list, occurrences(7), position(42) and position(9), and the output of print_reverse.</p>
<p class="sol">Solution</p>
<ol><li>count: 5 nodes.</li>
<li>sum: $18 + 7 + 42 + 7 + 30 = 104$; max: 42.</li>
<li>occurrences(7) = 2; position(42) = 3 (1-based); position(9) = 0 (absent).</li>
<li>print_reverse calls itself down to NULL, then prints on the way back: 30 7 42 7 18.</li></ol>
<p class="ans">Answer: 5, 104, 42, 2, 3, 0 and "30 7 42 7 18" (these are the outputs of the compiled program).</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Your slides say creating a singly linked list "starts with creating a node: sufficient memory is allocated and the information is stored in it", and traversing means "visiting each node at least once to perform some operation like searching, display". Create the list 15 → 25 → 35 in C, then trace a traversal that displays it and counts the nodes.</p>
<p class="sol">Solution</p>
<ol><li>Create node 1: <code>head = malloc(sizeof(struct node)); head-&gt;data = 15; head-&gt;next = NULL;</code></li>
<li>Create node 2 and link it: <code>t = malloc(...); t-&gt;data = 25; t-&gt;next = NULL; head-&gt;next = t;</code></li>
<li>Create node 3: <code>u = malloc(...); u-&gt;data = 35; u-&gt;next = NULL; t-&gt;next = u;</code> The list is head → 15 → 25 → 35 → NULL.</li>
<li>Traverse: ptr = head (15): print 15, count = 1, ptr = ptr-&gt;next; ptr at 25: print 25, count = 2; ptr at 35: print 35, count = 3; ptr = NULL: loop stops.</li></ol>
<p class="ans">Answer: output 15 25 35, count = 3; the loop test is ptr != NULL, so the last node is also visited.</p></div>

<h2>5. Searching with a trailing pointer (FINDB)</h2>
<div class="box def"><p class="t">Definition: LOC and LOCP</p>
<p>LOC is the address of the node that contains ITEM; LOCP is the address of the node <b>before</b> it (LOCP = NULL when LOC is the first node). Deletion and "insert before" need LOCP, because in a singly linked list you cannot step backwards from LOC.</p></div>
<p>The trick is a second pointer SAVE that is always one node behind PTR. Before PTR moves, SAVE takes its old value.</p>
<svg viewBox="0 0 480 120" class="fig" role="img" aria-label="FINDB: SAVE trails one node behind PTR; when PTR reaches the first 7, SAVE is on 18" style="max-width:480px"><text x="22" y="69" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">START</text><line x1="40" y1="65" x2="45.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="50.0,65.0 43.0,68.5 43.0,61.5"/><rect x="50" y="50" width="58" height="30" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="88" y1="50" x2="88" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="69.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">18</text><circle cx="98" cy="65.0" r="2.5" fill="currentColor"/><rect x="134" y="50" width="58" height="30" rx="3" class="s-amber f-amber" stroke-width="1.5"/><line x1="172" y1="50" x2="172" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="153.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">7</text><circle cx="182" cy="65.0" r="2.5" fill="currentColor"/><rect x="218" y="50" width="58" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="256" y1="50" x2="256" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="237.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">42</text><circle cx="266" cy="65.0" r="2.5" fill="currentColor"/><rect x="302" y="50" width="58" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="340" y1="50" x2="340" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="321.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">7</text><circle cx="350" cy="65.0" r="2.5" fill="currentColor"/><rect x="386" y="50" width="58" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="424" y1="50" x2="424" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="405.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="427" y1="77" x2="441" y2="53" stroke="currentColor" stroke-width="1.2"/><line x1="98" y1="65.0" x2="129.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="134.0,65.0 127.0,68.5 127.0,61.5"/><line x1="182" y1="65.0" x2="213.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="218.0,65.0 211.0,68.5 211.0,61.5"/><line x1="266" y1="65.0" x2="297.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="302.0,65.0 295.0,68.5 295.0,61.5"/><line x1="350" y1="65.0" x2="381.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="386.0,65.0 379.0,68.5 379.0,61.5"/><text x="85.0" y="16" class="t-purple" font-size="11" text-anchor="middle" font-weight="bold">SAVE = LOCP</text><line x1="85.0" y1="20" x2="85.0" y2="43.0" class="s-purple" stroke-width="1.2"/><polygon class="d-purple" stroke="none" points="85.0,48.0 81.5,41.0 88.5,41.0"/><text x="177.0" y="16" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">PTR = LOC</text><line x1="177.0" y1="20" x2="177.0" y2="43.0" class="s-amber" stroke-width="1.2"/><polygon class="d-amber" stroke="none" points="177.0,48.0 173.5,41.0 180.5,41.0"/><text x="240" y="106" fill="currentColor" font-size="11" text-anchor="middle">ITEM = 7 found at the second node; its predecessor is the node holding 18</text></svg>
<pre><code>Procedure FINDB(DATA, NEXT, START, ITEM, LOC, LOCP)
1. If START = NULL, then: Set LOC := NULL, LOCP := NULL, and Return.   [empty list]
2. If DATA[START] = ITEM, then: Set LOC := START, LOCP := NULL, and Return.
3. Set SAVE := START and PTR := NEXT[START].
4. Repeat Steps 5 and 6 while PTR ≠ NULL:
5.     If DATA[PTR] = ITEM, then: Set LOC := PTR, LOCP := SAVE, and Return.
6.     Set SAVE := PTR and PTR := NEXT[PTR].
   [End of Step 4 loop]
7. Set LOC := NULL.                     [search unsuccessful]
8. Return.</code></pre>
<pre><code>/* FINDB: LOC = node with ITEM, LOCP = its predecessor (NULL if LOC is first) */
struct node *find_with_prev(struct node *start, int item, struct node **locp) {
    struct node *save = NULL, *ptr = start;
    while (ptr != NULL) {
        if (ptr-&gt;data == item) { *locp = save; return ptr; }
        save = ptr;                     /* SAVE := PTR       */
        ptr = ptr-&gt;next;                /* PTR := NEXT[PTR]  */
    }
    *locp = NULL;
    return NULL;
}</code></pre>
<p>Run on 18 → 7 → 42 → 7 → 30 (compiled and checked): ITEM = 7 gives LOC = second node, LOCP = node 18; ITEM = 18 gives LOCP = NULL (first node); ITEM = 9 gives LOC = NULL.</p>

<h2>6. Two-pointer walks: middle node, k-th from the end, loop detection</h2>
<p>Many short exam questions ask you to find something in <b>one pass</b> without first counting the nodes. Two pointers moving at different speeds or with a fixed gap do it.</p>
<svg viewBox="0 0 480 120" class="fig" role="img" aria-label="Slow and fast pointers on 10, 20, 30, 40, 50: after two rounds slow is on 30 and fast on 50" style="max-width:480px"><text x="22" y="69" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">START</text><line x1="40" y1="65" x2="45.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="50.0,65.0 43.0,68.5 43.0,61.5"/><rect x="50" y="50" width="58" height="30" rx="3" class="s-gray f-gray" stroke-width="1.5"/><line x1="88" y1="50" x2="88" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="69.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">10</text><circle cx="98" cy="65.0" r="2.5" fill="currentColor"/><rect x="134" y="50" width="58" height="30" rx="3" class="s-gray f-gray" stroke-width="1.5"/><line x1="172" y1="50" x2="172" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="153.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">20</text><circle cx="182" cy="65.0" r="2.5" fill="currentColor"/><rect x="218" y="50" width="58" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="256" y1="50" x2="256" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="237.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">30</text><circle cx="266" cy="65.0" r="2.5" fill="currentColor"/><rect x="302" y="50" width="58" height="30" rx="3" class="s-gray f-gray" stroke-width="1.5"/><line x1="340" y1="50" x2="340" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="321.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">40</text><circle cx="350" cy="65.0" r="2.5" fill="currentColor"/><rect x="386" y="50" width="58" height="30" rx="3" class="s-red f-red" stroke-width="1.5"/><line x1="424" y1="50" x2="424" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="405.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">50</text><line x1="427" y1="77" x2="441" y2="53" stroke="currentColor" stroke-width="1.2"/><line x1="98" y1="65.0" x2="129.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="134.0,65.0 127.0,68.5 127.0,61.5"/><line x1="182" y1="65.0" x2="213.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="218.0,65.0 211.0,68.5 211.0,61.5"/><line x1="266" y1="65.0" x2="297.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="302.0,65.0 295.0,68.5 295.0,61.5"/><line x1="350" y1="65.0" x2="381.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="386.0,65.0 379.0,68.5 379.0,61.5"/><text x="247.0" y="16" class="t-green" font-size="11" text-anchor="middle" font-weight="bold">slow</text><line x1="247.0" y1="20" x2="247.0" y2="43.0" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="247.0,48.0 243.5,41.0 250.5,41.0"/><text x="415.0" y="16" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">fast</text><line x1="415.0" y1="20" x2="415.0" y2="43.0" class="s-red" stroke-width="1.2"/><polygon class="d-red" stroke="none" points="415.0,48.0 411.5,41.0 418.5,41.0"/><text x="240" y="106" fill="currentColor" font-size="11" text-anchor="middle">each round: slow moves 1 node, fast moves 2; stop when fast or fast→next is NULL</text></svg>
<div class="cards"><div class="card2 green"><b>Middle node</b>slow moves 1, fast moves 2. When fast cannot move any more, slow is at the middle. 5 nodes: the 3rd; 6 nodes: the 4th (the second of the two middles).</div><div class="card2 blue"><b>k-th node from the end</b>move lead k nodes first, then move lead and trail together; when lead becomes NULL, trail is the answer.</div><div class="card2 red"><b>Loop (cycle) detection</b>if the last node points back into the list, the plain traversal never ends. Floyd: if slow and fast ever meet, there is a cycle; if fast reaches NULL, there is none.</div></div>
<pre><code>struct node *middle(struct node *start) {   /* slow/fast pointers */
    struct node *slow = start, *fast = start;
    while (fast != NULL &amp;&amp; fast-&gt;next != NULL) {
        slow = slow-&gt;next;          /* 1 hop  */
        fast = fast-&gt;next-&gt;next;    /* 2 hops */
    }
    return slow;     /* 5 nodes: 3rd; 6 nodes: 4th (second middle) */
}</code></pre><pre><code>struct node *kth_from_end(struct node *start, int k) {
    struct node *lead = start, *trail = start;
    int i;
    for (i = 0; i &lt; k; i++) {           /* give lead a k-node start */
        if (lead == NULL) return NULL;  /* fewer than k nodes       */
        lead = lead-&gt;next;
    }
    while (lead != NULL) {              /* move both until lead falls off */
        lead = lead-&gt;next;
        trail = trail-&gt;next;
    }
    return trail;
}</code></pre><pre><code>int has_loop(struct node *start) {      /* Floyd's tortoise and hare */
    struct node *slow = start, *fast = start;
    while (fast != NULL &amp;&amp; fast-&gt;next != NULL) {
        slow = slow-&gt;next;
        fast = fast-&gt;next-&gt;next;
        if (slow == fast) return 1;     /* they met inside a cycle */
    }
    return 0;                           /* fast reached NULL: no cycle */
}</code></pre>
<h3>Click through: finding the middle of 10 → 20 → 30 → 40 → 50 → 60</h3>
<div class="steps">
<div class="st">Start: slow = 10, fast = 10. Test: fast ≠ NULL and fast→next (20) ≠ NULL, so enter the loop.</div>
<div class="st">Round 1: slow = 20, fast = 30 (two hops). fast→next = 40 ≠ NULL: continue.</div>
<div class="st">Round 2: slow = 30, fast = 50. fast→next = 60 ≠ NULL: continue.</div>
<div class="st">Round 3: slow = 40, fast→next→next = NULL, so fast = NULL.</div>
<div class="st">Test: fast = NULL, loop stops. Return slow = <b>40</b>, the 4th of 6 nodes (the second middle). With 5 nodes 10…50 the same code returns 30.</div>
</div>

<div class="box tip"><p class="t">Exam tip</p><p>When the question says "without counting the nodes" or "in a single traversal", it wants the two-pointer idea. Write the loop condition <code>fast != NULL &amp;&amp; fast-&gt;next != NULL</code> in that order: if fast is NULL the second test is never evaluated (short-circuit), so there is no crash.</p></div>

<h2>7. More one-pass jobs: equal lists, is the list sorted?</h2>
<pre><code>int equal_lists(struct node *a, struct node *b) {
    while (a != NULL &amp;&amp; b != NULL) {
        if (a-&gt;data != b-&gt;data) return 0;
        a = a-&gt;next;
        b = b-&gt;next;
    }
    return a == NULL &amp;&amp; b == NULL;      /* both must end together */
}</code></pre><pre><code>int is_sorted(struct node *start) {     /* ascending? empty or 1 node: yes */
    struct node *ptr = start;
    while (ptr != NULL &amp;&amp; ptr-&gt;next != NULL) {
        if (ptr-&gt;data &gt; ptr-&gt;next-&gt;data) return 0;
        ptr = ptr-&gt;next;
    }
    return 1;
}</code></pre>
<p>Both compare neighbours or partners and stop at the first failure. Note the ending of <code>equal_lists</code>: 10 → 20 → 30 → 40 → 50 and 10 → … → 60 agree for five nodes, but only one list ends, so they are not equal (the program prints 0).</p>

<h2>8. Traversing the array (DATA/NEXT) representation</h2>
<p>Lipschutz-style questions give you the two arrays and START and ask for the list. Follow the links, never the row order.</p>
<div class="tw"><table><tr><th>K</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td class="l">DATA[K]</td><td class="b">33</td><td></td><td class="b">61</td><td></td><td class="b">12</td><td></td><td class="b">47</td><td></td><td class="b">25</td><td></td></tr>
<tr><td class="l">NEXT[K]</td><td>3</td><td class="g">6</td><td>0</td><td class="g">8</td><td>9</td><td class="g">10</td><td>5</td><td class="g">0</td><td>1</td><td class="g">4</td></tr></table></div>
<p>START = 7, AVAIL = 2. Blue cells hold data; green NEXT cells belong to free rows.</p>
<svg viewBox="0 0 480 150" class="fig" role="img" aria-label="Array representation: START = 7; links 7 to 5 to 9 to 1 to 3 give 47, 12, 25, 33, 61" style="max-width:480px"><text x="30" y="30" class="t-amber" font-size="12" text-anchor="start" font-weight="bold">START = 7</text><rect x="16" y="50" width="64" height="40" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="48" y="66" class="t-blue" font-size="11" text-anchor="middle">row 7</text><text x="48" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">47</text><line x1="80" y1="70" x2="101.0" y2="70.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="106.0,70.0 99.0,73.5 99.0,66.5"/><rect x="106" y="50" width="64" height="40" rx="3" class="s-teal f-teal" stroke-width="1.5"/><text x="138" y="66" class="t-teal" font-size="11" text-anchor="middle">row 5</text><text x="138" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">12</text><line x1="170" y1="70" x2="191.0" y2="70.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="196.0,70.0 189.0,73.5 189.0,66.5"/><rect x="196" y="50" width="64" height="40" rx="3" class="s-green f-green" stroke-width="1.5"/><text x="228" y="66" class="t-green" font-size="11" text-anchor="middle">row 9</text><text x="228" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">25</text><line x1="260" y1="70" x2="281.0" y2="70.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="286.0,70.0 279.0,73.5 279.0,66.5"/><rect x="286" y="50" width="64" height="40" rx="3" class="s-purple f-purple" stroke-width="1.5"/><text x="318" y="66" class="t-purple" font-size="11" text-anchor="middle">row 1</text><text x="318" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">33</text><line x1="350" y1="70" x2="371.0" y2="70.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="376.0,70.0 369.0,73.5 369.0,66.5"/><rect x="376" y="50" width="64" height="40" rx="3" class="s-pink f-pink" stroke-width="1.5"/><text x="408" y="66" class="t-pink" font-size="11" text-anchor="middle">row 3</text><text x="408" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">61</text><line x1="440" y1="70" x2="451.0" y2="70.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="456.0,70.0 449.0,73.5 449.0,66.5"/><text x="466" y="74" fill="currentColor" font-size="12" text-anchor="middle">0</text><text x="240" y="120" fill="currentColor" font-size="11" text-anchor="middle">follow NEXT[ ] from START; the row numbers are not in order, the links are</text><text x="240" y="138" fill="currentColor" font-size="11" text-anchor="middle">the rows not reached (2, 6, 10, 4, 8) form the AVAIL list</text></svg>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">For the table above, list the elements in order, count them, find their sum, and list the free rows.</p>
<p class="sol">Solution</p>
<ol><li>PTR = START = 7: DATA = 47, PTR := NEXT[7] = 5.</li>
<li>PTR = 5: 12, PTR := 9. PTR = 9: 25, PTR := 1. PTR = 1: 33, PTR := 3. PTR = 3: 61, PTR := NEXT[3] = 0 = NULL: stop.</li>
<li>Count = 5; sum = 47 + 12 + 25 + 33 + 61 = 178.</li>
<li>AVAIL = 2 → NEXT[2] = 6 → 10 → 4 → 8 → 0.</li></ol>
<p class="ans">Answer: 47, 12, 25, 33, 61 (5 nodes, sum 178); free rows 2, 6, 10, 4, 8. (Checked by a program that walks the same arrays.)</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Find the 2nd node from the end of 10 → 20 → 30 → 40 → 50 in one pass, and say what happens for k = 6.</p>
<p class="sol">Solution</p>
<ol><li>Give lead a 2-node start: lead moves 10 → 20 → 30. trail stays on 10.</li>
<li>Move both: (lead 40, trail 20), (lead 50, trail 30), (lead NULL, trail 40). Stop.</li>
<li>k = 6: while giving lead its start, lead becomes NULL after 5 moves and the function returns NULL: the list has fewer than 6 nodes.</li></ol>
<p class="ans">Answer: 40. For k = 1 it returns 50 (the last node), for k = 5 it returns 10, for k = 6 NULL.</p></div>

<h3>Compare: the same jobs on an array and on a linked list</h3>
<div class="tw"><table><tr><th class="l">Job</th><th>Array of n</th><th>Singly linked list of n</th></tr>
<tr><td class="l">Visit all elements</td><td class="g">O(n)</td><td class="g">O(n)</td></tr>
<tr><td class="l">Access the i-th element</td><td class="g">O(1): A[i]</td><td class="r">O(i): walk i − 1 links</td></tr>
<tr><td class="l">Search unsorted</td><td class="y">O(n) linear</td><td class="y">O(n) linear</td></tr>
<tr><td class="l">Search sorted</td><td class="g">O(log n) binary search</td><td class="r">O(n): no binary search</td></tr>
<tr><td class="l">Find the length</td><td class="g">O(1) if stored</td><td class="y">O(n) unless a count is kept</td></tr>
<tr><td class="l">Print in reverse</td><td class="g">loop from n − 1 down</td><td class="y">recursion or an explicit stack, O(n) extra space</td></tr></table></div>

<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Show answer: what does this print for 1 → 2 → 3?</button><div hidden><p>Code: <code>for (p = start; p-&gt;next != NULL; p = p-&gt;next) printf("%d ", p-&gt;data);</code></p><p>It prints <b>1 2</b>: the loop stops when p is on the last node, which is never printed. And if start is NULL it crashes, because <code>p-&gt;next</code> is read through a NULL pointer.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: is <code>while (fast-&gt;next != NULL &amp;&amp; fast != NULL)</code> safe?</button><div hidden><p>No. The tests are evaluated left to right; when fast is NULL the first test already dereferences NULL. Put <code>fast != NULL</code> first.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: how many comparisons does SRCHSL need for ITEM = 33 on 5 → 12 → 19 → 27 → 33?</button><div hidden><p>5: it moves past 5, 12, 19, 27 (4 comparisons with "&gt;") and finds 33 on the fifth node. Successful searches for the last item get no saving from sorting.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>In FINDB, forgetting to move SAVE before PTR: if you write <code>ptr = ptr-&gt;next; save = ptr;</code> both point to the same node and LOCP is wrong.</li>
<li>Following row numbers 1, 2, 3 … in the array representation instead of the NEXT links.</li>
<li>Loop condition <code>while (ptr-&gt;next != NULL)</code> when you need every node: it stops <i>at</i> the last node without processing it. Use <code>while (ptr != NULL)</code> to visit all nodes; use <code>ptr-&gt;next != NULL</code> only when you want to stop on the last node (as in insert-at-end).</li>
<li>Forgetting the empty list: <code>max_list</code> reads <code>start-&gt;data</code>, so it must not be called with START = NULL.</li>
<li>Writing the sorted search with only the "&gt;" and "=" cases and forgetting to exit when ITEM &lt; DATA[PTR]; then it is just a linear search.</li>
<li>Claiming binary search works on a sorted linked list in $O(\log n)$. It does not, because finding the middle takes $O(n)$.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Loop test that visits every node</div><div class="bk">while (ptr != NULL)</div></div>
<div class="flip"><div class="fr">Loop test that stops ON the last node</div><div class="bk">while (ptr->next != NULL) (used to append at the end)</div></div>
<div class="flip"><div class="fr">Worst-case comparisons, linear search, n nodes</div><div class="bk">n (item last or absent); about (n+1)/2 on average if present</div></div>
<div class="flip"><div class="fr">Why no binary search on a linked list?</div><div class="bk">No random access: reaching the middle costs O(n) link hops.</div></div>
<div class="flip"><div class="fr">SRCHSL stops unsuccessfully when…</div><div class="bk">ITEM &lt; DATA[PTR]: every later node is even larger.</div></div>
<div class="flip"><div class="fr">LOCP</div><div class="bk">The node before LOC (NULL if LOC is first), found with a trailing pointer SAVE.</div></div>
<div class="flip"><div class="fr">Middle node in one pass</div><div class="bk">slow moves 1, fast moves 2; when fast stops, slow is the middle.</div></div>
<div class="flip"><div class="fr">Detect a cycle</div><div class="bk">Floyd: slow and fast meet ⇒ cycle; fast reaches NULL ⇒ no cycle.</div></div>
</div>

`,
  quiz: [
    {q: 'Which loop visits every node of a singly linked list, including the last?', o: ['while (ptr->next != NULL)', 'while (ptr != NULL)', 'while (ptr->data != 0)', 'while (start != NULL) start = start->next'], a: 1, w: 'The loop must run while PTR still points to a node. Testing ptr->next stops on the last node without processing it.'},
    {q: 'The worst-case number of comparisons to search an unsorted linked list of n nodes is:', o: ['1', 'log2 n', '(n+1)/2', 'n'], a: 3, w: 'If ITEM is last or absent, every node is compared once.'},
    {q: 'Why can binary search not be applied efficiently to a sorted linked list?', o: ['The data is not sorted', 'There is no direct (random) access to the middle node', 'Linked lists cannot store integers', 'Binary search needs a stack'], a: 1, w: 'Reaching the middle node means walking n/2 links, which destroys the O(log n) advantage.'},
    {q: 'In SRCHSL (sorted list), the search stops unsuccessfully as soon as:', o: ['ITEM > DATA[PTR]', 'ITEM < DATA[PTR]', 'DATA[PTR] = 0', 'NEXT[PTR] = START'], a: 1, w: 'Once DATA[PTR] exceeds ITEM, every later node is even larger, so ITEM cannot be in the list.'},
    {q: 'What does print_reverse(start) print for 1 -> 2 -> 3, if it calls itself on ptr->next before printing ptr->data?', o: ['1 2 3', '3 2 1', '1 3 2', 'Only 3'], a: 1, w: 'All recursive calls happen first; printing happens as the calls return, from the last node back to the first.'},
    {q: 'Extra space used by the iterative count function is:', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], a: 0, w: 'It needs only a counter and one pointer. The recursive version uses O(n) stack space.'},
    {q: "In FINDB, SAVE is used to:", o: ["Store the item being searched", "Remember the node just before PTR", "Count the nodes", "Point to the last node"], a: 1, w: "SAVE trails PTR by one node, so when PTR reaches ITEM, SAVE is its predecessor LOCP. It does not hold ITEM, count, or track the last node."},
    {q: "FINDB finds ITEM in the first node. What is LOCP?", o: ["START", "NULL", "The second node", "Undefined"], a: 1, w: "The first node has no predecessor, so LOCP = NULL; deletion then changes START itself."},
    {q: "With slow (1 hop) and fast (2 hops) pointers, which node does the middle() function return for 10 → 20 → 30 → 40 → 50 → 60?", o: ["30", "40", "50", "35"], a: 1, w: "Rounds: (20,30), (30,50), (40,NULL). Loop stops with slow on 40, the second middle. 30 would be the first middle; 35 is not a node."},
    {q: "To find the 3rd node from the end of a 7-node list in one pass, lead is first moved how many nodes ahead of trail?", o: ["2", "3", "4", "7"], a: 1, w: "Give lead a k = 3 node start; when lead becomes NULL, trail is 3 from the end (node 5 of 7). A gap of 2 would give the 2nd from the end."},
    {q: "Floyd's algorithm reports a cycle when:", o: ["fast becomes NULL", "slow and fast point to the same node", "slow reaches START again", "the count exceeds 1000"], a: 1, w: "In a cycle the faster pointer gains one node per round and must land on slow. If fast reaches NULL the list ends, so there is no cycle. Counting to a limit is not a proof."},
    {q: "START = 4; DATA[4] = P, NEXT[4] = 2; DATA[2] = Q, NEXT[2] = 6; DATA[6] = R, NEXT[6] = 0. The list is:", o: ["P Q R", "Q P R", "R Q P", "P R Q"], a: 0, w: "Follow the links: 4 (P) → 2 (Q) → 6 (R) → 0. The row numbers 2 < 4 < 6 do not decide the order."},
    {q: "Spot the error: int count(struct node *p){ int c = 0; while (p->next != NULL){ c++; p = p->next; } return c; }", o: ["It counts one node too many", "It counts one node too few and crashes on an empty list", "It never stops", "It is correct"], a: 1, w: "The loop stops on the last node without counting it (gives n − 1), and p->next with p = NULL is a crash. The fix is while (p != NULL)."},
    {q: "Which job is O(1) on an array but O(n) in the worst case on a singly linked list?", o: ["Visiting every element", "Accessing the k-th element", "Linear search", "Printing all elements"], a: 1, w: "An array reaches A[k] by address arithmetic; a list walks k − 1 links. Visiting, printing and linear search are O(n) for both."}
  ],
  exam: [
    {q: 'Write an algorithm and a C function to search for an element ITEM in a singly linked list. Modify it for a list sorted in ascending order and explain the improvement. Trace both for ITEM = 20 on the list 5, 12, 19, 27, 33. (10 marks)', m: 10, ans: String.raw`<p><b>Unsorted search (SEARCH):</b></p>
<pre><code>1. Set PTR := START.
2. Repeat Step 3 while PTR ≠ NULL:
3.     If ITEM = DATA[PTR], then: Set LOC := PTR, and Exit.
       Else: Set PTR := NEXT[PTR].
4. Set LOC := NULL.  [unsuccessful]
5. Exit.</code></pre>
<pre><code>struct node *search(struct node *start, int item) {   /* unsorted list */
    struct node *ptr = start;
    while (ptr != NULL) {
        if (ptr-&gt;data == item)
            return ptr;                /* LOC := PTR, found  */
        ptr = ptr-&gt;next;
    }
    return NULL;                       /* LOC := NULL        */
}</code></pre>
<p><b>Sorted list (SRCHSL):</b> add the case ITEM &lt; DATA[PTR] ⇒ LOC := NULL and exit, because all later values are larger.</p>
<pre><code>struct node *search_sorted(struct node *start, int item) { /* ascending list */
    struct node *ptr = start;
    while (ptr != NULL) {
        if (item &gt; ptr-&gt;data)
            ptr = ptr-&gt;next;           /* not there yet: move on       */
        else if (item == ptr-&gt;data)
            return ptr;                /* found                        */
        else
            return NULL;               /* passed the place: not present */
    }
    return NULL;
}</code></pre>
<p><b>Trace, ITEM = 20:</b> unsorted version compares with 5, 12, 19, 27, 33 and ends with PTR = NULL (5 comparisons). Sorted version: 20 &gt; 5, 20 &gt; 12, 20 &gt; 19, then 20 &lt; 27 ⇒ stop, LOC = NULL (4 comparisons).</p>
<p><b>Complexity:</b> both $O(n)$ in the worst case; the sorted version only saves time on unsuccessful searches. Binary search is not possible because there is no random access.</p>`},
    {q: 'Write C functions to (a) count the nodes of a singly linked list iteratively and recursively, (b) find the sum and maximum of the elements, (c) print the list in reverse order without modifying it. (8 marks)', m: 8, ans: String.raw`<pre><code>int count(struct node *start) {
    int num = 0;
    struct node *ptr = start;
    while (ptr != NULL) {
        num++;
        ptr = ptr-&gt;next;
    }
    return num;
}

int count_rec(struct node *ptr) {      /* recursive version */
    if (ptr == NULL) return 0;
    return 1 + count_rec(ptr-&gt;next);
}

int sum_list(struct node *start) {
    int s = 0;
    struct node *ptr;
    for (ptr = start; ptr != NULL; ptr = ptr-&gt;next)
        s += ptr-&gt;data;
    return s;
}

int max_list(struct node *start) {     /* assumes list not empty */
    int big = start-&gt;data;
    struct node *ptr;
    for (ptr = start-&gt;next; ptr != NULL; ptr = ptr-&gt;next)
        if (ptr-&gt;data &gt; big) big = ptr-&gt;data;
    return big;
}

void print_reverse(struct node *ptr) {  /* list itself is not changed */
    if (ptr == NULL) return;             /* base case: past the last node */
    print_reverse(ptr-&gt;next);            /* first print the rest ...      */
    printf("%d ", ptr-&gt;data);            /* ... then this node            */
}</code></pre>
<p>All are single traversals: $O(n)$ time. The iterative functions use $O(1)$ extra space; count_rec and print_reverse use $O(n)$ stack space because of recursion. For 18 → 7 → 42 → 7 → 30: count 5, sum 104, max 42, reverse print 30 7 42 7 18.</p>`},
    {q: 'Write the algorithm for traversing a linked list and use it to write a procedure that counts the number of times ITEM occurs in the list. (5 marks)', m: 5, ans: String.raw`<pre><code>Procedure OCCUR(DATA, NEXT, START, ITEM, C)
1. Set C := 0 and PTR := START.
2. Repeat Steps 3 and 4 while PTR ≠ NULL.
3.     If DATA[PTR] = ITEM, then: Set C := C + 1.
4.     Set PTR := NEXT[PTR].
   [End of Step 2 loop]
5. Return.</code></pre>
<pre><code>int occurrences(struct node *start, int item) {
    int c = 0;
    struct node *ptr;
    for (ptr = start; ptr != NULL; ptr = ptr-&gt;next)
        if (ptr-&gt;data == item) c++;
    return c;
}</code></pre>
<p>It is the traversal algorithm with PROCESS = "if DATA[PTR] = ITEM, add 1". Time $O(n)$. For 18, 7, 42, 7, 30 and ITEM = 7 the answer is 2.</p>`},
    {q: "Write the procedure FINDB that returns LOC, the location of the first node containing ITEM, and LOCP, the location of the node before it. Explain why LOCP is needed, and trace it for ITEM = 7 and ITEM = 18 on the list 18 → 7 → 42 → 7 → 30. (6 marks)", m: 6, ans: "<pre><code>Procedure FINDB(DATA, NEXT, START, ITEM, LOC, LOCP)\n1. If START = NULL: Set LOC := NULL, LOCP := NULL; Return.\n2. If DATA[START] = ITEM: Set LOC := START, LOCP := NULL; Return.\n3. Set SAVE := START, PTR := NEXT[START].\n4. Repeat while PTR ≠ NULL:\n       If DATA[PTR] = ITEM: Set LOC := PTR, LOCP := SAVE; Return.\n       Set SAVE := PTR, PTR := NEXT[PTR].\n5. Set LOC := NULL; Return.</code></pre>\n<p><b>Why LOCP (1 mark):</b> to delete LOC we must set NEXT[LOCP] := NEXT[LOC]; a singly linked list has no backward link, so the predecessor must be remembered during the walk.</p>\n<p><b>Trace (2 marks):</b> ITEM = 7: DATA[START] = 18 ≠ 7; SAVE = 18, PTR = 7: equal, so LOC = node 2, LOCP = node 18 (the second 7 is never reached). ITEM = 18: found at Step 2, LOC = START, LOCP = NULL.</p>\n<p>Marks: algorithm 3, reason 1, trace 2.</p>"},
    {q: "Without counting the nodes first, write C functions to (a) return the middle node of a singly linked list, (b) return the k-th node from the end. Trace (a) on 10, 20, 30, 40, 50 and (b) with k = 2 on the same list. State the time and space complexity. (8 marks)", m: 8, ans: "<pre><code>struct node *middle(struct node *start) {   /* slow/fast pointers */\n    struct node *slow = start, *fast = start;\n    while (fast != NULL &amp;&amp; fast-&gt;next != NULL) {\n        slow = slow-&gt;next;          /* 1 hop  */\n        fast = fast-&gt;next-&gt;next;    /* 2 hops */\n    }\n    return slow;     /* 5 nodes: 3rd; 6 nodes: 4th (second middle) */\n}</code></pre><pre><code>struct node *kth_from_end(struct node *start, int k) {\n    struct node *lead = start, *trail = start;\n    int i;\n    for (i = 0; i &lt; k; i++) {           /* give lead a k-node start */\n        if (lead == NULL) return NULL;  /* fewer than k nodes       */\n        lead = lead-&gt;next;\n    }\n    while (lead != NULL) {              /* move both until lead falls off */\n        lead = lead-&gt;next;\n        trail = trail-&gt;next;\n    }\n    return trail;\n}</code></pre><p><b>Trace (a):</b> (slow, fast) = (10, 10) → (20, 30) → (30, 50); now fast→next = NULL, stop: middle = 30.</p>\n<p><b>Trace (b), k = 2:</b> lead moves 10 → 20 → 30; then (lead, trail) = (40, 20), (50, 30), (NULL, 40): answer 40.</p>\n<p><b>Complexity:</b> each is a single pass, $O(n)$ time and $O(1)$ extra space (two pointers). Edge cases: an empty list returns NULL from both; k larger than the length returns NULL.</p>\n<p>Marks: (a) code 3, (b) code 3, traces and complexity 2.</p>"},
    {q: "A linked list is stored in arrays DATA and NEXT with START = 7 and AVAIL = 2: DATA = [33, –, 61, –, 12, –, 47, –, 25, –] and NEXT = [3, 6, 0, 8, 9, 10, 5, 0, 1, 4] for rows 1 to 10. (a) Write the list in order. (b) Write the traversal algorithm and use it to find the number of nodes and the sum. (c) Write the free-storage list. (d) Show the arrays after inserting 90 at the beginning of the list. (10 marks)", m: 10, ans: "<p><b>(a)</b> 7 → 5 → 9 → 1 → 3 → 0: <b>47, 12, 25, 33, 61</b>.</p>\n<p><b>(b)</b> TRAVERSE: PTR := START; while PTR ≠ NULL: PROCESS DATA[PTR]; PTR := NEXT[PTR]. With PROCESS = \"NUM := NUM + 1; SUM := SUM + DATA[PTR]\": NUM = 5, SUM = 47 + 12 + 25 + 33 + 61 = <b>178</b>.</p>\n<p><b>(c)</b> AVAIL: 2 → 6 → 10 → 4 → 8 → 0.</p>\n<p><b>(d)</b> Insert at beginning: NEW := AVAIL = 2; AVAIL := NEXT[2] = 6; DATA[2] := 90; NEXT[2] := START = 7; START := 2.</p>\n<div class=\"tw\"><table><tr><th>K</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>\n<tr><td class=\"l\">DATA</td><td>33</td><td class=\"g\">90</td><td>61</td><td></td><td>12</td><td></td><td>47</td><td></td><td>25</td><td></td></tr>\n<tr><td class=\"l\">NEXT</td><td>3</td><td class=\"g\">7</td><td>0</td><td>8</td><td>9</td><td>10</td><td>5</td><td>0</td><td>1</td><td>4</td></tr></table></div>\n<p>START = 2, AVAIL = 6. List: 90, 47, 12, 25, 33, 61.</p>\n<p>Marks: (a) 2, (b) 4, (c) 1, (d) 3.</p>"}
  ]
});

COURSE.lessons.push({
  id: 'm2-3',
  mod: 2,
  title: 'Singly linked list: insertion (beginning, end, after a node, at a position, sorted)',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Every insertion does the same three things: get a free node (checking overflow), put ITEM in it, and change two links in the right order. Only the place where the node goes differs.</p>

<h2>1. The common pattern</h2>
<div class="box formula"><p class="t">Key idea: three steps of every insertion</p>
<ol>
<li><b>Overflow check and new node:</b> if AVAIL = NULL, overflow; else NEW := AVAIL, AVAIL := NEXT[AVAIL]. In C: <code>newp = getnode(item)</code> (malloc + NULL check).</li>
<li><b>Copy the data:</b> DATA[NEW] := ITEM.</li>
<li><b>Link it in:</b> first make the new node point to its successor, <i>then</i> make its predecessor (or START) point to it.</li>
</ol>
<p>Golden rule: <b>set NEXT[NEW] before you overwrite the link that currently holds the successor's address</b>, or the rest of the list is lost.</p></div>
<p>The functions below use <code>struct node</code> and <code>getnode()</code> from lesson m2-1. Functions that may change the first node return the (possibly new) START, and are called as <code>start = insert_beg(start, 5);</code>.</p>

<h2>2. Insertion at the beginning</h2>
<svg viewBox="0 0 370 174" class="fig" role="img" aria-label="Before: 10, 20, 30. After: new node 5 at the front, START now points to it" style="max-width:370px"><text x="4" y="13" class="t-mute" font-size="12">Before</text><text x="6" y="43" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="39" x2="58.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,39 54.5,42.5 54.5,35.5"/><rect x="61.5" y="24" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="43" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="24" x2="88.5" y2="54" stroke="currentColor"/><circle cx="98.5" cy="39" r="2.5" fill="currentColor"/><line x1="98.5" y1="39" x2="139.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,39 135.5,42.5 135.5,35.5"/><rect x="142.5" y="24" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="43" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="24" x2="169.5" y2="54" stroke="currentColor"/><circle cx="179.5" cy="39" r="2.5" fill="currentColor"/><line x1="179.5" y1="39" x2="220.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,39 216.5,42.5 216.5,35.5"/><rect x="223.5" y="24" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="43" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="24" x2="250.5" y2="54" stroke="currentColor"/><line x1="253.5" y1="51" x2="267.5" y2="27" stroke="currentColor"/><text x="4" y="81" class="t-mute" font-size="12">After inserting 5 (dashed green = new or changed)</text><text x="6" y="153" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="149" x2="58.5" y2="149" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="61.5,149 54.5,152.5 54.5,145.5"/><rect x="61.5" y="134" width="46" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="74.5" y="153" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="87.5" y1="134" x2="87.5" y2="164" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><circle cx="97.5" cy="149" r="2.5" fill="currentColor"/><line x1="97.5" y1="149" x2="138.5" y2="149" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="141.5,149 134.5,152.5 134.5,145.5"/><text x="84.5" y="100" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NEW</text><line x1="84.5" y1="104" x2="84.5" y2="130" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="84.5,133 81,126 88,126"/><rect x="141.5" y="134" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="155" y="153" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="168.5" y1="134" x2="168.5" y2="164" stroke="currentColor"/><circle cx="178.5" cy="149" r="2.5" fill="currentColor"/><line x1="178.5" y1="149" x2="219.5" y2="149" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="222.5,149 215.5,152.5 215.5,145.5"/><rect x="222.5" y="134" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="236" y="153" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="249.5" y1="134" x2="249.5" y2="164" stroke="currentColor"/><circle cx="259.5" cy="149" r="2.5" fill="currentColor"/><line x1="259.5" y1="149" x2="300.5" y2="149" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="303.5,149 296.5,152.5 296.5,145.5"/><rect x="303.5" y="134" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="317" y="153" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="330.5" y1="134" x2="330.5" y2="164" stroke="currentColor"/><line x1="333.5" y1="161" x2="347.5" y2="137" stroke="currentColor"/></svg>
<pre><code>Algorithm INSFIRST(DATA, NEXT, START, AVAIL, ITEM) (Lipschutz 5.4)
1. [OVERFLOW?] If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. [Remove first node from AVAIL list]
   Set NEW := AVAIL and AVAIL := NEXT[AVAIL].
3. Set DATA[NEW] := ITEM.               [Copies new data into new node]
4. Set NEXT[NEW] := START.              [New node now points to original first node]
5. Set START := NEW.                    [Changes START so it points to the new node]
6. Exit.</code></pre>
<pre><code>struct node *insert_beg(struct node *start, int item) {
    struct node *newp = getnode(item);   /* NEW := AVAIL, DATA[NEW] := ITEM */
    newp-&gt;next = start;                  /* NEXT[NEW] := START              */
    start = newp;                        /* START := NEW                    */
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(1)$, no traversal. It also works for an empty list: NEXT[NEW] := START = NULL.</p>
<p><b>Dry run</b> (START → 10 → 20 → 30, ITEM = 5): NEW gets 5; NEXT[NEW] := address of 10; START := NEW. List: 5 → 10 → 20 → 30.</p>

<h2>3. Insertion at the end</h2>
<svg viewBox="0 0 371 216" class="fig" role="img" aria-label="Before: PTR walks to the last node 30. After: 30 links to the new node 35 whose link is NULL" style="max-width:371px"><text x="4" y="13" class="t-mute" font-size="12">Before: PTR stops at the last node</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><line x1="253.5" y1="93" x2="267.5" y2="69" stroke="currentColor"/><text x="247" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="247" y1="36" x2="247" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,65 243.5,58 250.5,58"/><text x="4" y="123" class="t-mute" font-size="12">After inserting 35</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="195" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="176" x2="88.5" y2="206" stroke="currentColor"/><circle cx="98.5" cy="191" r="2.5" fill="currentColor"/><line x1="98.5" y1="191" x2="139.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,191 135.5,194.5 135.5,187.5"/><rect x="142.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="176" x2="169.5" y2="206" stroke="currentColor"/><circle cx="179.5" cy="191" r="2.5" fill="currentColor"/><line x1="179.5" y1="191" x2="220.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,191 216.5,194.5 216.5,187.5"/><rect x="223.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="176" x2="250.5" y2="206" stroke="currentColor"/><circle cx="260.5" cy="191" r="2.5" fill="currentColor"/><line x1="260.5" y1="191" x2="301.5" y2="191" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="304.5,191 297.5,194.5 297.5,187.5"/><text x="247" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="247" y1="146" x2="247" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,175 243.5,168 250.5,168"/><rect x="304.5" y="176" width="47" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="318" y="195" fill="currentColor" font-size="12" text-anchor="middle">35</text><line x1="331.5" y1="176" x2="331.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="334.5" y1="203" x2="348.5" y2="179" stroke="currentColor"/><text x="328" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NEW</text><line x1="328" y1="146" x2="328" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="328,175 324.5,168 331.5,168"/></svg>
<pre><code>Algorithm INSEND(DATA, NEXT, START, AVAIL, ITEM)
1. If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. Set NEW := AVAIL and AVAIL := NEXT[AVAIL].
3. Set DATA[NEW] := ITEM and NEXT[NEW] := NULL.   [new node will be the last]
4. If START = NULL, then: Set START := NEW, and Exit.  [empty list]
5. Set PTR := START.
6. Repeat while NEXT[PTR] ≠ NULL:      [find the last node]
       Set PTR := NEXT[PTR].
   [End of loop]
7. Set NEXT[PTR] := NEW.
8. Exit.</code></pre>
<pre><code>struct node *insert_end(struct node *start, int item) {
    struct node *newp = getnode(item), *ptr;  /* NEXT[NEW] := NULL already */
    if (start == NULL)                   /* empty list: new node is START */
        return newp;
    ptr = start;
    while (ptr-&gt;next != NULL)            /* walk to the LAST node */
        ptr = ptr-&gt;next;
    ptr-&gt;next = newp;                    /* NEXT[LAST] := NEW */
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(n)$ because of the walk to the last node. If the program also keeps a pointer LAST (tail) to the last node, insertion at the end becomes $O(1)$: <code>last-&gt;next = newp; last = newp;</code>. The linked queue (m2-7) uses exactly this idea with REAR.</p>
<p><b>Dry run</b> (10 → 20 → 30, ITEM = 35): PTR at 10 (NEXT ≠ NULL), PTR at 20, PTR at 30 (NEXT = NULL, stop). NEXT[30-node] := NEW. List: 10 → 20 → 30 → 35.</p>

<h2>4. Insertion after a given node LOC</h2>
<p>Here we already have LOC, the address of the node after which ITEM must go (perhaps found by SEARCH). If LOC = NULL, Lipschutz inserts at the front.</p>
<svg viewBox="0 0 371 216" class="fig" role="img" aria-label="Before: LOC points to 20. After: 20 links to new node 25, which links to 30" style="max-width:371px"><text x="4" y="13" class="t-mute" font-size="12">Before</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><text x="166" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOC</text><line x1="166" y1="36" x2="166" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="166,65 162.5,58 169.5,58"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><line x1="253.5" y1="93" x2="267.5" y2="69" stroke="currentColor"/><text x="4" y="123" class="t-mute" font-size="12">After inserting 25 after LOC</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="195" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="176" x2="88.5" y2="206" stroke="currentColor"/><circle cx="98.5" cy="191" r="2.5" fill="currentColor"/><line x1="98.5" y1="191" x2="139.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,191 135.5,194.5 135.5,187.5"/><rect x="142.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="176" x2="169.5" y2="206" stroke="currentColor"/><circle cx="179.5" cy="191" r="2.5" fill="currentColor"/><line x1="179.5" y1="191" x2="220.5" y2="191" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="223.5,191 216.5,194.5 216.5,187.5"/><text x="166" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOC</text><line x1="166" y1="146" x2="166" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="166,175 162.5,168 169.5,168"/><rect x="223.5" y="176" width="47" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="237" y="195" fill="currentColor" font-size="12" text-anchor="middle">25</text><line x1="250.5" y1="176" x2="250.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><circle cx="260.5" cy="191" r="2.5" fill="currentColor"/><line x1="260.5" y1="191" x2="301.5" y2="191" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="304.5,191 297.5,194.5 297.5,187.5"/><text x="247" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NEW</text><line x1="247" y1="146" x2="247" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,175 243.5,168 250.5,168"/><rect x="304.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="318" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="331.5" y1="176" x2="331.5" y2="206" stroke="currentColor"/><line x1="334.5" y1="203" x2="348.5" y2="179" stroke="currentColor"/></svg>
<pre><code>Algorithm INSLOC(DATA, NEXT, START, AVAIL, LOC, ITEM) (Lipschutz 5.5)
1. [OVERFLOW?] If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. [Remove first node from AVAIL list]
   Set NEW := AVAIL and AVAIL := NEXT[AVAIL].
3. Set DATA[NEW] := ITEM.               [Copies new data into new node]
4. If LOC = NULL, then:                 [Insert as first node]
       Set NEXT[NEW] := START and START := NEW.
   Else:                                [Insert after node with location LOC]
       Set NEXT[NEW] := NEXT[LOC] and NEXT[LOC] := NEW.
   [End of If structure]
5. Exit.</code></pre>
<pre><code>void insert_after(struct node *loc, int item) {   /* loc != NULL */
    struct node *newp = getnode(item);
    newp-&gt;next = loc-&gt;next;              /* NEXT[NEW] := NEXT[LOC]  (first!) */
    loc-&gt;next = newp;                    /* NEXT[LOC] := NEW                 */
}</code></pre>
<p><b>Complexity:</b> $O(1)$ once LOC is known. "Insert after the node containing value X" = SEARCH for X ($O(n)$) + INSLOC ($O(1)$).</p>
<p><b>Dry run</b> (10 → 20 → 30, LOC = node 20, ITEM = 25): NEXT[NEW] := NEXT[LOC] = address of 30; NEXT[LOC] := NEW. List: 10 → 20 → 25 → 30.</p>

<h2>5. Insertion at a given position</h2>
<p>Position 1 is the front. For position $p &gt; 1$ walk PTR to node $p-1$ and insert after it (INSLOC). Valid positions are 1 to $n+1$; $p = n+1$ appends at the end.</p>
<pre><code>Algorithm INSPOS(DATA, NEXT, START, AVAIL, POS, ITEM)
1. If POS = 1, then: Call INSFIRST(DATA, NEXT, START, AVAIL, ITEM), and Exit.
2. Set PTR := START and I := 1.
3. Repeat while I &lt; POS − 1 and PTR ≠ NULL:   [reach node POS − 1]
       Set PTR := NEXT[PTR] and I := I + 1.
4. If PTR = NULL, then: Write: INVALID POSITION, and Exit.
5. If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
6. Set NEW := AVAIL, AVAIL := NEXT[AVAIL] and DATA[NEW] := ITEM.
7. Set NEXT[NEW] := NEXT[PTR] and NEXT[PTR] := NEW.
8. Exit.</code></pre>
<pre><code>struct node *insert_pos(struct node *start, int pos, int item) {
    struct node *newp, *ptr = start;
    int i;
    if (pos &lt; 1) { printf("Invalid position\n"); return start; }
    if (pos == 1)                        /* new first node */
        return insert_beg(start, item);
    for (i = 1; i &lt; pos - 1 &amp;&amp; ptr != NULL; i++)
        ptr = ptr-&gt;next;                 /* stop at node pos-1 */
    if (ptr == NULL) {
        printf("Invalid position\n");
        return start;
    }
    newp = getnode(item);
    newp-&gt;next = ptr-&gt;next;
    ptr-&gt;next = newp;
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(p)$, i.e. $O(n)$ in the worst case.</p>
<div class="tw"><table>
<tr><th>Dry run: list 5 → 10 → 20 → 30, insert 15 at pos = 3</th><th>i</th><th>PTR at</th></tr>
<tr><td class="l">start</td><td>1</td><td>5</td></tr>
<tr><td class="l">i &lt; pos − 1 = 2, move</td><td>2</td><td>10</td></tr>
<tr><td class="l">i = 2, stop: link 15 after 10</td><td>2</td><td>10</td></tr>
</table></div>
<p>Result: 5 → 10 → 15 → 20 → 30. With 4 nodes, pos = 6 makes PTR NULL after the loop, so "Invalid position" (the compiled program prints exactly this).</p>

<h2>6. Insertion into a sorted list</h2>
<p>To keep an ascending list sorted, find LOC = the last node whose DATA is less than (or equal to) ITEM, then call INSLOC. Lipschutz finds LOC with procedure FINDA, which walks two pointers: PTR and SAVE, where SAVE is always one node behind.</p>
<svg viewBox="0 0 371 216" class="fig" role="img" aria-label="Before: SAVE at 25 and PTR at 40 when searching for the place of 30. After: 25 links to 30 which links to 40" style="max-width:371px"><text x="4" y="13" fill="currentColor" font-size="12">FINDA stops: DATA[PTR] = 40 &gt; 30</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">12</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">25</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><text x="166" y="32" fill="currentColor" font-size="11" text-anchor="middle">SAVE (LOC)</text><line x1="166" y1="36" x2="166" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="166,65 162.5,58 169.5,58"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><line x1="253.5" y1="93" x2="267.5" y2="69" stroke="currentColor"/><text x="247" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="247" y1="36" x2="247" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,65 243.5,58 250.5,58"/><text x="4" y="123" class="t-mute" font-size="12">After INSLOC(LOC, 30)</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="195" fill="currentColor" font-size="12" text-anchor="middle">12</text><line x1="88.5" y1="176" x2="88.5" y2="206" stroke="currentColor"/><circle cx="98.5" cy="191" r="2.5" fill="currentColor"/><line x1="98.5" y1="191" x2="139.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,191 135.5,194.5 135.5,187.5"/><rect x="142.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="195" fill="currentColor" font-size="12" text-anchor="middle">25</text><line x1="169.5" y1="176" x2="169.5" y2="206" stroke="currentColor"/><circle cx="179.5" cy="191" r="2.5" fill="currentColor"/><line x1="179.5" y1="191" x2="220.5" y2="191" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="223.5,191 216.5,194.5 216.5,187.5"/><text x="166" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOC</text><line x1="166" y1="146" x2="166" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="166,175 162.5,168 169.5,168"/><rect x="223.5" y="176" width="47" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="237" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="176" x2="250.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><circle cx="260.5" cy="191" r="2.5" fill="currentColor"/><line x1="260.5" y1="191" x2="301.5" y2="191" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="304.5,191 297.5,194.5 297.5,187.5"/><text x="247" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NEW</text><line x1="247" y1="146" x2="247" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,175 243.5,168 250.5,168"/><rect x="304.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="318" y="195" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="331.5" y1="176" x2="331.5" y2="206" stroke="currentColor"/><line x1="334.5" y1="203" x2="348.5" y2="179" stroke="currentColor"/></svg>
<pre><code>Procedure FINDA(DATA, NEXT, START, ITEM, LOC) (Lipschutz 5.6)
[Finds LOC of the last node with DATA[LOC] &lt; ITEM, or sets LOC := NULL]
1. [List empty?] If START = NULL, then: Set LOC := NULL, and Return.
2. [Special case?] If ITEM &lt; DATA[START], then: Set LOC := NULL, and Return.
3. Set SAVE := START and PTR := NEXT[START].   [Initialise pointers]
4. Repeat Steps 5 and 6 while PTR ≠ NULL.
5.     If ITEM &lt; DATA[PTR], then: Set LOC := SAVE, and Return.
6.     Set SAVE := PTR and PTR := NEXT[PTR].   [Update pointers]
   [End of Step 4 loop]
7. Set LOC := SAVE.
8. Return.

Algorithm INSSRT(DATA, NEXT, START, AVAIL, ITEM) (Lipschutz 5.7)
1. [Use Procedure FINDA to find the location of the node preceding ITEM]
   Call FINDA(DATA, NEXT, START, ITEM, LOC).
2. [Use Algorithm INSLOC to insert ITEM after the node with location LOC]
   Call INSLOC(DATA, NEXT, START, AVAIL, LOC, ITEM).
3. Exit.</code></pre>
<pre><code>struct node *insert_sorted(struct node *start, int item) {
    struct node *newp = getnode(item), *save, *ptr;
    if (start == NULL || item &lt; start-&gt;data) {   /* goes in front */
        newp-&gt;next = start;
        return newp;
    }
    save = start;                        /* FINDA: SAVE trails PTR */
    ptr = start-&gt;next;
    while (ptr != NULL &amp;&amp; ptr-&gt;data &lt;= item) {
        save = ptr;
        ptr = ptr-&gt;next;
    }
    newp-&gt;next = save-&gt;next;             /* INSLOC after SAVE */
    save-&gt;next = newp;
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(n)$ (the search). Equal values go after the existing ones, so equal keys keep their arrival order.</p>

<div class="tool"><p class="tt">Singly linked list visualiser <span>type a value (and a position), choose an operation, then press Next step; dashed = created or changed in that step</span></p>
<div class="row"><label>Value <input data-x="val" type="number" value="30" style="width:80px"></label> <label>Position <input data-x="pos" type="number" value="2" min="1" style="width:70px"></label></div>
<div class="row"><button class="btn" data-x="if">Insert front</button><button class="btn" data-x="ie">Insert end</button><button class="btn" data-x="ip">Insert at position</button><button class="btn" data-x="is">Insert sorted</button></div>
<div class="row"><button class="btn" data-x="dv">Delete value</button><button class="btn" data-x="dp">Delete position</button><button class="btn" data-x="sr">Search value</button><button class="btn" data-x="rv">Reverse</button><button class="btn" data-x="rs">Reset</button></div>
<div class="out" data-x="pic"></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Show all steps</button> <span data-x="cnt"></span></div>
<div class="out" data-x="log"></div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Starting from an empty list, show the list after each operation: insert_end(10), insert_end(20), insert_end(30), insert_beg(5), insert_pos(3, 15), insert_after(node 20, 25).</p>
<p class="sol">Solution</p>
<ol><li>insert_end(10) on START = NULL: START := NEW. List: 10.</li>
<li>insert_end(20): walk to 10, link it. 10 → 20. insert_end(30): 10 → 20 → 30.</li>
<li>insert_beg(5): NEXT[NEW] := START, START := NEW. 5 → 10 → 20 → 30.</li>
<li>insert_pos(3, 15): PTR stops at node 2 (10); 15 goes after it. 5 → 10 → 15 → 20 → 30.</li>
<li>insert_after(node 20, 25): NEXT[NEW] := address of 30, NEXT[20-node] := NEW. 5 → 10 → 15 → 20 → 25 → 30.</li></ol>
<p class="ans">Answer: 5 → 10 → 15 → 20 → 25 → 30 → NULL (the same output as the compiled menu program in m2-4).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Insert 30, 10, 20, 5, 40, 20 one by one with INSSRT into an empty list. Show FINDA's result each time.</p>
<p class="sol">Solution</p>
<ol><li>30: list empty, LOC = NULL, insert at front. List: 30.</li>
<li>10: 10 &lt; DATA[START] = 30, LOC = NULL, front. List: 10 → 30.</li>
<li>20: SAVE = 10, PTR = 30; 20 &lt; 30 so LOC = SAVE = node 10. List: 10 → 20 → 30.</li>
<li>5: 5 &lt; 10, front. List: 5 → 10 → 20 → 30.</li>
<li>40: PTR runs off the end; LOC = SAVE = last node 30. List: 5 → 10 → 20 → 30 → 40.</li>
<li>20 again: SAVE moves past the first 20 (since 20 is not &lt; 20) and stops with PTR at 30. LOC = old 20. List: 5 → 10 → 20 → 20 → 30 → 40.</li></ol>
<p class="ans">Answer: 5 → 10 → 20 → 20 → 30 → 40. Inserting into a sorted list repeatedly is "insertion sort on a linked list": $O(n^2)$ for $n$ items.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A student writes the two link statements of INSLOC in the opposite order: <code>loc-&gt;next = newp; newp-&gt;next = loc-&gt;next;</code>. What happens on 10 → 20 → 30 with LOC = 20 and ITEM = 25?</p>
<p class="sol">Solution</p>
<ol><li>First statement: NEXT[20-node] := NEW. The only stored address of node 30 has just been overwritten.</li>
<li>Second statement: NEXT[NEW] := NEXT[LOC], which is now NEW itself. The new node points to itself.</li>
<li>Traversal now prints 10 20 25 25 25 ... forever (a cycle), and nodes 30 onwards are lost (a memory leak).</li></ol>
<p class="ans">Answer: the list is corrupted. Always copy the successor's address into the new node first: <code>newp-&gt;next = loc-&gt;next; loc-&gt;next = newp;</code>.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Your slides give three cases of insertion in a singly linked list. Starting from head → 10 → 20 → 30 → NULL, apply Case 1 to insert 5, Case 2 to insert 40, and Case 3 to insert 25 at position 4, following the slide steps exactly.</p>
<p class="sol">Solution</p>
<ol><li>Before any case: allocate the new node. If no memory is free (AVAIL = NULL) print OVERFLOW and stop. Store the value; set its next to NULL.</li>
<li>Case 1 (beginning), value 5: set new-&gt;next = head (node 10); update head = new; return head. List: 5 → 10 → 20 → 30.</li>
<li>Case 2 (end), value 40: the list is not empty, so temp = head and move temp until temp-&gt;next = NULL (temp stops at 30 after 3 moves); set temp-&gt;next = new. List: 5 → 10 → 20 → 30 → 40.</li>
<li>Case 3 (intermediate), value 25 at position 4: traverse curr to node position − 1 = 3: curr = 5 (node 1) → 10 (node 2) → 20 (node 3). Store new-&gt;next = curr-&gt;next (node 30), then curr-&gt;next = new.</li>
<li>The order matters: if curr-&gt;next = new is done first, the address of 30 is lost and the rest of the list is cut off.</li></ol>
<p class="ans">Answer: 5 → 10 → 20 → 25 → 30 → 40 → NULL. Costs: Case 1 $O(1)$, Case 2 $O(n)$ (walk to the end), Case 3 $O(\text{pos})$.</p></div>

<h2>7. Insertion before a given node</h2>
<div class="box def"><p class="t">Definition: insert before KEY</p><p>Put ITEM immediately in front of the first node whose data is KEY. In a singly linked list you can only change the <b>predecessor's</b> link, so the walk must remember the node before KEY (the SAVE/PTR pair of FINDB, m2-2).</p></div>
<svg viewBox="0 0 470 148" class="fig" role="img" aria-label="Insert 25 before 30: SAVE stops on 20 and PTR on 30; NEW points to 30 and 20 points to NEW" style="max-width:470px"><text x="22" y="49" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">START</text><line x1="40" y1="45" x2="47.0" y2="45.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="52.0,45.0 45.0,48.5 45.0,41.5"/><rect x="52" y="30" width="58" height="30" rx="3" class="s-gray f-gray" stroke-width="1.5"/><line x1="90" y1="30" x2="90" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="71.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">10</text><circle cx="100" cy="45.0" r="2.5" fill="currentColor"/><rect x="136" y="30" width="58" height="30" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="174" y1="30" x2="174" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="155.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">20</text><circle cx="184" cy="45.0" r="2.5" fill="currentColor"/><rect x="260" y="30" width="58" height="30" rx="3" class="s-amber f-amber" stroke-width="1.5"/><line x1="298" y1="30" x2="298" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="279.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">30</text><circle cx="308" cy="45.0" r="2.5" fill="currentColor"/><rect x="344" y="30" width="58" height="30" rx="3" class="s-gray f-gray" stroke-width="1.5"/><line x1="382" y1="30" x2="382" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="363.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="385" y1="57" x2="399" y2="33" stroke="currentColor" stroke-width="1.2"/><line x1="100" y1="45.0" x2="131.0" y2="45.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="136.0,45.0 129.0,48.5 129.0,41.5"/><line x1="308" y1="45.0" x2="339.0" y2="45.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="344.0,45.0 337.0,48.5 337.0,41.5"/><rect x="198" y="92" width="58" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="236" y1="92" x2="236" y2="122" stroke="currentColor" stroke-width="1.2"/><text x="217.0" y="111.0" fill="currentColor" font-size="12" text-anchor="middle">25</text><circle cx="246" cy="107.0" r="2.5" fill="currentColor"/><path d="M 184 45.0 C 190 45, 180 100, 198 107" fill="none" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="198.0,107.0 190.4,109.1 191.8,102.2"/><path d="M 246 107.0 C 268 107, 248 60, 260 45" fill="none" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="260.0,45.0 260.6,52.8 254.2,50.2"/><text x="165.0" y="22" class="t-purple" font-size="11" text-anchor="middle" font-weight="bold">SAVE</text><text x="289.0" y="22" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">PTR</text><text x="120" y="128" fill="currentColor" font-size="11" text-anchor="middle" font-weight="bold">NEW</text><line x1="140" y1="124" x2="191.1" y2="111.2" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="196.0,110.0 190.1,115.1 188.4,108.3"/><text x="330" y="141" class="t-mute" font-size="11" text-anchor="middle">old link 20 → 30 is replaced (green links are new)</text></svg><pre><code>/* insert ITEM before the first node that holds KEY (at the end if KEY is absent) */
struct node *insert_before(struct node *start, int key, int item) {
    struct node *newp = getnode(item), *save = NULL, *ptr = start;
    while (ptr != NULL &amp;&amp; ptr-&gt;data != key) {   /* FINDB-style walk */
        save = ptr;
        ptr = ptr-&gt;next;
    }
    newp-&gt;next = ptr;              /* new node points to KEY's node (or NULL) */
    if (save == NULL)              /* KEY is the first node (or list empty)   */
        return newp;               /* new node becomes START                  */
    save-&gt;next = newp;             /* predecessor now points to the new node  */
    return start;
}</code></pre>
<p>Compiled and checked on 10 → 20 → 30 → 40: inserting 25 before 30 gives 10 20 25 30 40; 5 before 10 makes 5 the new START; KEY = 99 (absent) appends 50 at the end; on an empty list the new node becomes the whole list.</p>
<h3>Click through: insert 25 before 30 in 10 → 20 → 30 → 40</h3>
<div class="steps">
<div class="st">NEW := getnode(25). save = NULL, ptr = node 10.</div>
<div class="st">ptr→data = 10 ≠ 30: save = node 10, ptr = node 20.</div>
<div class="st">ptr→data = 20 ≠ 30: save = node 20, ptr = node 30.</div>
<div class="st">ptr→data = 30 = KEY: loop stops. <b>NEXT[NEW] := ptr</b> (25 → 30).</div>
<div class="st">save ≠ NULL, so <b>NEXT[save] := NEW</b> (20 → 25). Return START unchanged. List: 10 → 20 → 25 → 30 → 40.</div>
</div>

<div class="box note"><p class="t">Beyond the syllabus: the O(1) "swap" trick</p><p>If you are handed only LOC (no START, no predecessor), you can still put ITEM before it in $O(1)$: insert a copy of LOC's data <i>after</i> LOC, then overwrite LOC's data with ITEM. The values end up in the right order although the nodes did not move. It fails if other pointers expect a node to keep its value, so use it only when asked.</p>
<pre><code>/* O(1) trick: insert a value before node LOC without knowing its predecessor */
void insert_before_loc(struct node *loc, int item) {     /* loc != NULL */
    struct node *newp = getnode(loc-&gt;data);   /* copy LOC's data into new node */
    newp-&gt;next = loc-&gt;next;                   /* new node goes AFTER loc ...  */
    loc-&gt;next = newp;
    loc-&gt;data = item;                         /* ... and LOC now holds ITEM   */
}</code></pre></div>

<h2>8. Building a list: front insertion vs end insertion</h2>
<svg viewBox="0 0 470 150" class="fig" role="img" aria-label="Building from input 10, 20, 30, 40: inserting at the front gives 40, 30, 20, 10; inserting at the end with a LAST pointer keeps 10, 20, 30, 40" style="max-width:470px"><text x="6" y="16" class="t-red" font-size="12" text-anchor="start" font-weight="bold">insert_beg each value: order reversed</text><text x="22" y="49" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">START</text><line x1="40" y1="45" x2="47.0" y2="45.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="52.0,45.0 45.0,48.5 45.0,41.5"/><rect x="52" y="30" width="58" height="30" rx="3" class="s-red f-red" stroke-width="1.5"/><line x1="90" y1="30" x2="90" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="71.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">40</text><circle cx="100" cy="45.0" r="2.5" fill="currentColor"/><rect x="136" y="30" width="58" height="30" rx="3" class="s-red f-red" stroke-width="1.5"/><line x1="174" y1="30" x2="174" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="155.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">30</text><circle cx="184" cy="45.0" r="2.5" fill="currentColor"/><rect x="220" y="30" width="58" height="30" rx="3" class="s-red f-red" stroke-width="1.5"/><line x1="258" y1="30" x2="258" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="239.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">20</text><circle cx="268" cy="45.0" r="2.5" fill="currentColor"/><rect x="304" y="30" width="58" height="30" rx="3" class="s-red f-red" stroke-width="1.5"/><line x1="342" y1="30" x2="342" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="323.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="345" y1="57" x2="359" y2="33" stroke="currentColor" stroke-width="1.2"/><line x1="100" y1="45.0" x2="131.0" y2="45.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="136.0,45.0 129.0,48.5 129.0,41.5"/><line x1="184" y1="45.0" x2="215.0" y2="45.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="220.0,45.0 213.0,48.5 213.0,41.5"/><line x1="268" y1="45.0" x2="299.0" y2="45.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="304.0,45.0 297.0,48.5 297.0,41.5"/><text x="6" y="92" class="t-green" font-size="12" text-anchor="start" font-weight="bold">insert at end with LAST: order kept, O(1) per insert</text><text x="22" y="125" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">START</text><line x1="40" y1="121" x2="47.0" y2="121.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="52.0,121.0 45.0,124.5 45.0,117.5"/><rect x="52" y="106" width="58" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="90" y1="106" x2="90" y2="136" stroke="currentColor" stroke-width="1.2"/><text x="71.0" y="125.0" fill="currentColor" font-size="12" text-anchor="middle">10</text><circle cx="100" cy="121.0" r="2.5" fill="currentColor"/><rect x="136" y="106" width="58" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="174" y1="106" x2="174" y2="136" stroke="currentColor" stroke-width="1.2"/><text x="155.0" y="125.0" fill="currentColor" font-size="12" text-anchor="middle">20</text><circle cx="184" cy="121.0" r="2.5" fill="currentColor"/><rect x="220" y="106" width="58" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="258" y1="106" x2="258" y2="136" stroke="currentColor" stroke-width="1.2"/><text x="239.0" y="125.0" fill="currentColor" font-size="12" text-anchor="middle">30</text><circle cx="268" cy="121.0" r="2.5" fill="currentColor"/><rect x="304" y="106" width="58" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="342" y1="106" x2="342" y2="136" stroke="currentColor" stroke-width="1.2"/><text x="323.0" y="125.0" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="345" y1="133" x2="359" y2="109" stroke="currentColor" stroke-width="1.2"/><line x1="100" y1="121.0" x2="131.0" y2="121.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="136.0,121.0 129.0,124.5 129.0,117.5"/><line x1="184" y1="121.0" x2="215.0" y2="121.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="220.0,121.0 213.0,124.5 213.0,117.5"/><line x1="268" y1="121.0" x2="299.0" y2="121.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="304.0,121.0 297.0,124.5 297.0,117.5"/><text x="404" y="125" class="t-purple" font-size="11" text-anchor="middle" font-weight="bold">LAST</text><line x1="388" y1="121" x2="369.0" y2="121.0" class="s-purple" stroke-width="1.2"/><polygon class="d-purple" stroke="none" points="364.0,121.0 371.0,117.5 371.0,124.5"/></svg>
<div class="tw"><table><tr><th class="l">Build from n inputs</th><th>Final order</th><th>Cost per insert</th><th>Total</th></tr>
<tr><td class="l">insert_beg each time</td><td class="r">reversed</td><td class="g">O(1)</td><td class="g">O(n)</td></tr>
<tr><td class="l">insert_end, START only</td><td class="g">same as input</td><td class="r">O(length) walk</td><td class="r">O(n²): 0 + 1 + … + (n − 1) hops</td></tr>
<tr><td class="l">insert_end with a LAST pointer</td><td class="g">same as input</td><td class="g">O(1)</td><td class="g">O(n)</td></tr>
<tr><td class="l">insert_sorted each time</td><td class="b">ascending</td><td class="y">O(length)</td><td class="y">O(n²) (insertion sort)</td></tr></table></div>
<pre><code>struct node *build_with_tail(int a[], int n) {   /* keeps input order, O(n) */
    struct node *start = NULL, *last = NULL, *newp;
    int i;
    for (i = 0; i &lt; n; i++) {
        newp = getnode(a[i]);
        if (start == NULL) start = newp;    /* first node            */
        else last-&gt;next = newp;             /* link after old last   */
        last = newp;                        /* LAST := NEW           */
    }
    return start;
}</code></pre>
<div class="box tip"><p class="t">Exam tip</p><p>For "create a linked list of n elements" write the LAST-pointer version: it keeps the input order and is $O(n)$. State the special case (first node: START := NEW) in one line; examiners look for it.</p></div>

<h2>9. Insertion in the array (DATA/NEXT/AVAIL) representation</h2>
<p>START = 4, AVAIL = 2. The list is 10 (row 4) → 20 (row 1) → 30 (row 6) → 40 (row 3); free rows 2 → 5 → 7 → 8.</p>
<div class="tw"><table><tr><th>K</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr>
<tr><td class="l">DATA</td><td>20</td><td></td><td>40</td><td>10</td><td></td><td>30</td><td></td><td></td></tr>
<tr><td class="l">NEXT</td><td>6</td><td class="g">5</td><td>0</td><td>1</td><td class="g">7</td><td>3</td><td class="g">8</td><td class="g">0</td></tr></table></div>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Using INSLOC and then INSFIRST, insert 25 after 20 and then 5 at the front. Give START, AVAIL and the changed cells.</p>
<p class="sol">Solution</p>
<ol><li>INSLOC, LOC = 1 (row of 20): NEW := AVAIL = 2; AVAIL := NEXT[2] = 5; DATA[2] := 25.</li>
<li>NEXT[NEW] := NEXT[LOC]: NEXT[2] := NEXT[1] = 6; then NEXT[LOC] := NEW: NEXT[1] := 2.</li>
<li>INSFIRST: NEW := AVAIL = 5; AVAIL := NEXT[5] = 7; DATA[5] := 5; NEXT[5] := START = 4; START := 5.</li>
<li>Traverse: 5 (row 5) → 10 (4) → 20 (1) → 25 (2) → 30 (6) → 40 (3) → 0.</li></ol>
<p class="ans">Answer: START = 5, AVAIL = 7; changed cells DATA[2] = 25, NEXT[2] = 6, NEXT[1] = 2, DATA[5] = 5, NEXT[5] = 4. (Checked with a program that runs the same assignments on the arrays.)</p></div>

<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Show answer: which special cases must every insertion handle?</button><div hidden><ul><li>Overflow (no free node: AVAIL = NULL or malloc returns NULL).</li><li>Empty list (START = NULL): the new node becomes START.</li><li>Insertion in front of the first node: START itself changes, so the function must return the new START (or take a pointer to START).</li><li>Insertion after the last node: NEXT[NEW] must be NULL.</li></ul></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: why must insert_beg return the new start (or take struct node **)?</button><div hidden><p>C passes the pointer <i>by value</i>. If the function only does <code>start = newp;</code> on its parameter, the caller's START is unchanged and the new node is lost. Return it (<code>start = insert_beg(start, x);</code>) or pass <code>&amp;start</code> and write <code>*pstart = newp;</code>.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: you insert 1, 2, 3, 4, 5 with insert_end and only a START pointer. How many link hops are made in total?</button><div hidden><p>The k-th insertion walks past k − 2 links to reach the last node for k ≥ 2 (0 for the first two): 0 + 0 + 1 + 2 + 3 = 6 hops; in general $\frac{(n-1)(n-2)}{2}$, which is $O(n^2)$. With a LAST pointer: 0 hops.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Inserting before KEY by walking with one pointer until <code>ptr-&gt;data == key</code>: at that moment the predecessor is already behind you and cannot be reached.</li>
<li>Building a list with insert_beg and then printing it as if it were in input order: it is reversed.</li>
<li>Changing the predecessor's link before saving the successor (worked example 3).</li>
<li>Not returning or updating START: <code>insert_beg(start, 5);</code> without <code>start =</code> leaves the caller's START at the old first node, so the new node is lost. (Alternative: pass <code>struct node **</code>.)</li>
<li>Forgetting the empty-list case in insert-at-end: <code>while (ptr-&gt;next != NULL)</code> with <code>ptr = NULL</code> crashes.</li>
<li>Forgetting NEXT[NEW] := NULL for a node that becomes the last one (malloc does not clear memory).</li>
<li>Off-by-one in insert-at-position: you need to stop at node $p-1$, not node $p$.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Golden rule of insertion</div><div class="bk">Set NEXT[NEW] first, then change the predecessor (or START).</div></div>
<div class="flip"><div class="fr">Insert at beginning: two link statements</div><div class="bk">NEXT[NEW] := START; START := NEW. O(1).</div></div>
<div class="flip"><div class="fr">Insert at end without a tail pointer</div><div class="bk">Walk to the node with NEXT = NULL: O(n).</div></div>
<div class="flip"><div class="fr">Insert at position p: stop where?</div><div class="bk">At node p − 1 (valid p: 1 to n + 1).</div></div>
<div class="flip"><div class="fr">Insert before KEY needs…</div><div class="bk">The predecessor of KEY: walk with SAVE and PTR.</div></div>
<div class="flip"><div class="fr">Overflow in insertion</div><div class="bk">AVAIL = NULL (in C: malloc returns NULL).</div></div>
<div class="flip"><div class="fr">Repeated insert_beg of 1, 2, 3 gives</div><div class="bk">3 → 2 → 1 (reversed).</div></div>
<div class="flip"><div class="fr">INSSRT is built from</div><div class="bk">FINDA (find node before the place) + INSLOC (insert after it).</div></div>
</div>

`,
  quiz: [
    {q: 'In insertion at the beginning, which order of statements is correct?', o: ['START := NEW; NEXT[NEW] := START', 'NEXT[NEW] := START; START := NEW', 'NEXT[START] := NEW; START := NEW', 'START := NEXT[NEW]'], a: 1, w: 'The new node must first point to the old first node; only then is START moved to the new node.'},
    {q: 'Time complexity of inserting at the end of a singly linked list with only a START pointer:', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], a: 2, w: 'You must walk to the last node. With a tail pointer it would be O(1).'},
    {q: 'In INSLOC, if LOC = NULL the new node is inserted:', o: ['At the end', 'As the first node', 'Nowhere: error', 'After the second node'], a: 1, w: 'Lipschutz treats LOC = NULL as "no predecessor", so the node becomes the first node.'},
    {q: 'To insert at position p (1-based) in a singly linked list, the pointer must stop at node:', o: ['p', 'p - 1', 'p + 1', 'the last node'], a: 1, w: 'You can only insert after a node you are standing on, so you need the predecessor, node p - 1.'},
    {q: 'FINDA returns LOC = NULL when:', o: ['ITEM is larger than every element', 'The list is empty or ITEM < DATA[START]', 'ITEM is already in the list', 'The list has one node'], a: 1, w: 'In both cases the new node has no predecessor and must become the first node.'},
    {q: 'With 4 nodes in the list, which positions are valid for insert_pos?', o: ['0 to 4', '1 to 4', '1 to 5', '0 to 5'], a: 2, w: 'Position 1 is the front and position n + 1 = 5 appends after the last node.'},
    {q: 'What is missing in this end-insertion? newp->data = x; ptr = start; while (ptr->next != NULL) ptr = ptr->next; ptr->next = newp;', o: ['Nothing', 'newp->next = NULL and a check for start == NULL', 'free(ptr)', 'start = newp at the end'], a: 1, w: 'The new last node must have a NULL link, and an empty list would make ptr NULL and crash the loop.'},
    {q: "To insert ITEM before the node containing KEY in a singly linked list, the walk must stop with a pointer on:", o: ["The node containing KEY", "The node before the KEY node", "The last node", "START"], a: 1, w: "Only the predecessor's NEXT can be changed to point to the new node. Stopping on KEY itself is too late in a one-way list; the last node and START are irrelevant unless KEY is first."},
    {q: "Values 10, 20, 30 are inserted one by one using insert_beg into an empty list. The list is:", o: ["10 → 20 → 30", "30 → 20 → 10", "10 → 30 → 20", "20 → 10 → 30"], a: 1, w: "Each new value goes in front of the previous ones, so the last inserted is first: the order is reversed."},
    {q: "With both START and LAST pointers, inserting at the end costs:", o: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 0, w: "LAST gives the last node directly: last->next = new; last = new. No walk is needed."},
    {q: "Array representation: AVAIL = 2 and NEXT[2] = 5. After one insertion AVAIL becomes:", o: ["2", "5", "0", "The row of the new node"], a: 1, w: "GETNODE takes row 2 (NEW := AVAIL) and sets AVAIL := NEXT[2] = 5. Row 2 now holds the new data."},
    {q: "What does this function do wrong? void ins(struct node *s, int x){ struct node *n = getnode(x); n->next = s; s = n; }", o: ["Nothing", "The caller's START never changes, so the new node is lost", "It inserts at the end", "It frees the list"], a: 1, w: "s is a local copy of START; assigning s = n has no effect on the caller. Return the new start or pass &start."},
    {q: "Inserting n items one by one at the end of a list that has only START costs in total:", o: ["O(n)", "O(n log n)", "O(n²)", "O(1)"], a: 2, w: "The k-th insert walks about k links, and 1 + 2 + … + n is about n²/2. With a LAST pointer it would be O(n)."}
  ],
  exam: [
    {q: 'Asked in a past CAT (CAT-1 E1+TE1 2025-26, Q4). (i) Describe the concept of a singly linked list and explain its internal structure with a neat labelled diagram. (2 marks) (ii) Develop step-by-step algorithms for: insertion of a node at the beginning; insertion of a node in the middle (after a specified position); deletion of a node from the beginning. Illustrate each with a diagram showing how the links change. (6 marks) (iii) Give two advantages of a singly linked list over an array in dynamic memory management. (2 marks)', m: 10, ans: String.raw`<p><b>(i) Concept (2 marks).</b> A singly linked list is a linear collection of nodes in which the order is given by links, not by memory position. Each node has two fields: <b>data</b> and <b>next</b> (address of the next node). <b>head</b> (START) holds the address of the first node; the last node's next is NULL; head = NULL means an empty list. Diagram: head → [10|•] → [20|•] → [30|NULL]. In C: <code>struct node { int data; struct node *next; };</code></p>
<p><b>(ii) Algorithms (2 marks each).</b></p>
<pre><code>INSERT_BEG(head, item)
1. new := getnode()        [if no memory: write OVERFLOW, exit]
2. DATA[new] := item
3. NEXT[new] := head       [new node points to old first node]
4. head := new
5. Exit

INSERT_AFTER_POS(head, item, pos)      [new node goes after node number pos]
1. ptr := head, i := 1
2. Repeat while i &lt; pos and ptr ≠ NULL: ptr := NEXT[ptr], i := i + 1
3. If ptr = NULL: write INVALID POSITION, exit
4. new := getnode(); DATA[new] := item
5. NEXT[new] := NEXT[ptr]  [first: new node takes over the rest of the list]
6. NEXT[ptr] := new        [then: node pos points to new node]
7. Exit

DELETE_BEG(head)
1. If head = NULL: write UNDERFLOW, exit
2. temp := head
3. head := NEXT[head]      [second node becomes first]
4. free(temp)
5. Exit</code></pre>
<p>Diagrams on head → 10 → 20 → 30: insert 5 at the beginning gives head → 5 → 10 → 20 → 30 (the new arrow from 5 to 10 is drawn first, then head is moved). Insert 15 after position 1 gives 10 → 15 → 20 → 30 (15's arrow to 20 drawn first, then 10's arrow redirected to 15). Delete from the beginning removes 10: head now points to 20 and node 10 is freed.</p>
<p><b>(iii) Advantages (2 marks).</b> (1) Dynamic size: nodes are allocated with malloc when needed and freed when deleted, so no memory is reserved in advance and none is wasted. (2) Insertion and deletion need only pointer changes, $O(1)$ once the position is known, while an array must shift elements, $O(n)$.</p>`},
    {q: 'Write algorithms and C functions to insert a node (a) at the beginning, (b) at the end and (c) after a given node of a singly linked list. Give the time complexity of each and draw diagrams. (10 marks)', m: 10, ans: String.raw`<p><b>(a) Beginning</b> (INSFIRST): 1. If AVAIL = NULL: OVERFLOW, exit. 2. NEW := AVAIL, AVAIL := NEXT[AVAIL]. 3. DATA[NEW] := ITEM. 4. NEXT[NEW] := START. 5. START := NEW. 6. Exit.</p>
<pre><code>struct node *insert_beg(struct node *start, int item) {
    struct node *newp = getnode(item);   /* NEW := AVAIL, DATA[NEW] := ITEM */
    newp-&gt;next = start;                  /* NEXT[NEW] := START              */
    start = newp;                        /* START := NEW                    */
    return start;
}</code></pre>
<p><b>(b) End:</b> get NEW, DATA[NEW] := ITEM, NEXT[NEW] := NULL; if START = NULL then START := NEW; else PTR := START, repeat PTR := NEXT[PTR] while NEXT[PTR] ≠ NULL; NEXT[PTR] := NEW.</p>
<pre><code>struct node *insert_end(struct node *start, int item) {
    struct node *newp = getnode(item), *ptr;  /* NEXT[NEW] := NULL already */
    if (start == NULL)                   /* empty list: new node is START */
        return newp;
    ptr = start;
    while (ptr-&gt;next != NULL)            /* walk to the LAST node */
        ptr = ptr-&gt;next;
    ptr-&gt;next = newp;                    /* NEXT[LAST] := NEW */
    return start;
}</code></pre>
<p><b>(c) After node LOC</b> (INSLOC): get NEW, DATA[NEW] := ITEM; if LOC = NULL then NEXT[NEW] := START, START := NEW; else NEXT[NEW] := NEXT[LOC], NEXT[LOC] := NEW.</p>
<pre><code>void insert_after(struct node *loc, int item) {   /* loc != NULL */
    struct node *newp = getnode(item);
    newp-&gt;next = loc-&gt;next;              /* NEXT[NEW] := NEXT[LOC]  (first!) */
    loc-&gt;next = newp;                    /* NEXT[LOC] := NEW                 */
}</code></pre>
<p><b>Complexities:</b> beginning $O(1)$; end $O(n)$ ($O(1)$ with a tail pointer); after LOC $O(1)$ once LOC is known. Diagrams: draw before/after pictures as in sections 2 to 4, marking the two changed links.</p>`},
    {q: 'Write an algorithm (using FINDA and INSLOC) and a C function to insert an element into a sorted singly linked list so that it remains sorted. Trace it for inserting 30 into 12 → 25 → 40. (8 marks)', m: 8, ans: String.raw`<p><b>FINDA:</b> if START = NULL or ITEM &lt; DATA[START], LOC := NULL. Else SAVE := START, PTR := NEXT[START]; while PTR ≠ NULL: if ITEM &lt; DATA[PTR] then LOC := SAVE, return; else SAVE := PTR, PTR := NEXT[PTR]. After the loop LOC := SAVE.</p>
<p><b>INSSRT:</b> Call FINDA(DATA, NEXT, START, ITEM, LOC); Call INSLOC(DATA, NEXT, START, AVAIL, LOC, ITEM).</p>
<pre><code>struct node *insert_sorted(struct node *start, int item) {
    struct node *newp = getnode(item), *save, *ptr;
    if (start == NULL || item &lt; start-&gt;data) {   /* goes in front */
        newp-&gt;next = start;
        return newp;
    }
    save = start;                        /* FINDA: SAVE trails PTR */
    ptr = start-&gt;next;
    while (ptr != NULL &amp;&amp; ptr-&gt;data &lt;= item) {
        save = ptr;
        ptr = ptr-&gt;next;
    }
    newp-&gt;next = save-&gt;next;             /* INSLOC after SAVE */
    save-&gt;next = newp;
    return start;
}</code></pre>
<p><b>Trace, ITEM = 30:</b> 30 is not &lt; 12. SAVE = 12, PTR = 25: 30 is not &lt; 25, so SAVE = 25, PTR = 40. 30 &lt; 40 ⇒ LOC = SAVE = node 25. INSLOC: NEXT[NEW] := NEXT[25-node] = node 40; NEXT[25-node] := NEW. Result 12 → 25 → 30 → 40. Time $O(n)$.</p>`},
    {q: 'Write a C function struct node *insert_pos(struct node *start, int pos, int item) that inserts item at position pos, handling invalid positions. Show the list after inserting 15 at position 3 in 5 → 10 → 20 → 30. (6 marks)', m: 6, ans: String.raw`<pre><code>struct node *insert_pos(struct node *start, int pos, int item) {
    struct node *newp, *ptr = start;
    int i;
    if (pos &lt; 1) { printf("Invalid position\n"); return start; }
    if (pos == 1)                        /* new first node */
        return insert_beg(start, item);
    for (i = 1; i &lt; pos - 1 &amp;&amp; ptr != NULL; i++)
        ptr = ptr-&gt;next;                 /* stop at node pos-1 */
    if (ptr == NULL) {
        printf("Invalid position\n");
        return start;
    }
    newp = getnode(item);
    newp-&gt;next = ptr-&gt;next;
    ptr-&gt;next = newp;
    return start;
}</code></pre>
<p>Positions 1 to $n+1$ are valid. For pos = 3, PTR starts at node 1 (5), moves once to node 2 (10) and stops (i = 2 = pos − 1). NEXT[NEW] := address of 20; NEXT[10-node] := NEW. Result: 5 → 10 → 15 → 20 → 30. Time $O(\text{pos})$, worst case $O(n)$.</p>`},
    {q: 'Trace the following on an initially empty singly linked list and draw the final list: insert_beg(40), insert_beg(30), insert_end(50), insert_pos(2, 35), insert_end(60), insert_beg(10). (4 marks)', m: 4, ans: String.raw`<ol><li>insert_beg(40): 40</li><li>insert_beg(30): 30 → 40</li><li>insert_end(50): 30 → 40 → 50</li><li>insert_pos(2, 35): 30 → 35 → 40 → 50</li><li>insert_end(60): 30 → 35 → 40 → 50 → 60</li><li>insert_beg(10): 10 → 30 → 35 → 40 → 50 → 60</li></ol>
<p>Final: START → 10 → 30 → 35 → 40 → 50 → 60 → NULL (6 nodes).</p>`},
    {q: "Write a C function to insert ITEM before the first node containing KEY in a singly linked list (insert at the end if KEY is absent). Handle the empty list and the case where KEY is in the first node. Trace it on 10 → 20 → 30 → 40 for KEY = 30, ITEM = 25 and for KEY = 10, ITEM = 5, drawing the links that change. (8 marks)", m: 8, ans: "<pre><code>/* insert ITEM before the first node that holds KEY (at the end if KEY is absent) */\nstruct node *insert_before(struct node *start, int key, int item) {\n    struct node *newp = getnode(item), *save = NULL, *ptr = start;\n    while (ptr != NULL &amp;&amp; ptr-&gt;data != key) {   /* FINDB-style walk */\n        save = ptr;\n        ptr = ptr-&gt;next;\n    }\n    newp-&gt;next = ptr;              /* new node points to KEY's node (or NULL) */\n    if (save == NULL)              /* KEY is the first node (or list empty)   */\n        return newp;               /* new node becomes START                  */\n    save-&gt;next = newp;             /* predecessor now points to the new node  */\n    return start;\n}</code></pre><p><b>Trace 1 (KEY = 30, ITEM = 25):</b> (save, ptr) = (NULL, 10) → (10, 20) → (20, 30): stop. NEXT[NEW] := node 30; NEXT[20-node] := NEW. Result 10 → 20 → 25 → 30 → 40.</p>\n<p><b>Trace 2 (KEY = 10, ITEM = 5):</b> ptr is on KEY at once, save = NULL. NEXT[NEW] := node 10 and NEW is returned as START: 5 → 10 → 20 → 25 → 30 → 40.</p>\n<p><b>Special cases:</b> empty list: loop does not run, save = NULL, NEW (with NEXT = NULL) becomes START. KEY absent: ptr = NULL at the end, so NEW is linked after the last node with NEXT = NULL.</p>\n<p>Marks: code 4, two traces with diagrams 3, special cases 1. Complexity $O(n)$.</p>"},
    {q: "A list is stored in arrays with START = 4 and AVAIL = 2; rows 1 to 8: DATA = [20, –, 40, 10, –, 30, –, –], NEXT = [6, 5, 0, 1, 7, 3, 8, 0]. (a) Write the list and the free-storage list. (b) Insert 25 after 20 using INSLOC and then 5 at the beginning using INSFIRST, showing every assignment. (c) Give the final arrays, START and AVAIL. (6 marks)", m: 6, ans: "<p><b>(a)</b> List: 4 → 1 → 6 → 3: 10, 20, 30, 40. Free: 2 → 5 → 7 → 8 → 0.</p>\n<p><b>(b)</b> INSLOC (LOC = 1): NEW := 2, AVAIL := NEXT[2] = 5, DATA[2] := 25, NEXT[2] := NEXT[1] = 6, NEXT[1] := 2. INSFIRST: NEW := 5, AVAIL := NEXT[5] = 7, DATA[5] := 5, NEXT[5] := START = 4, START := 5.</p>\n<p><b>(c)</b></p><div class=\"tw\"><table><tr><th>K</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr>\n<tr><td class=\"l\">DATA</td><td>20</td><td class=\"g\">25</td><td>40</td><td>10</td><td class=\"g\">5</td><td>30</td><td></td><td></td></tr>\n<tr><td class=\"l\">NEXT</td><td class=\"g\">2</td><td class=\"g\">6</td><td>0</td><td>1</td><td class=\"g\">4</td><td>3</td><td>8</td><td>0</td></tr></table></div>\n<p>START = 5, AVAIL = 7. List: 5, 10, 20, 25, 30, 40.</p>\n<p>Marks: (a) 1, (b) 3, (c) 2.</p>"}
  ],
  init: function (root) { (function (root, dbl) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var MAXN = 8, cur, frames = [], fi = 0;
  var pic = q('pic'), log = q('log'), cnt = q('cnt');
  function straight(vals) {
    var st = {h: vals.length ? 0 : -1, n: []}, i;
    for (i = 0; i < vals.length; i++) st.n.push({v: vals[i], nx: i + 1 < vals.length ? i + 1 : -1, pv: i - 1});
    return st;
  }
  function clone(st) { return {h: st.h, n: st.n.map(function (o) { return {v: o.v, nx: o.nx, pv: o.pv}; })}; }
  function order(st) { var out = [], p = st.h, g = 0; while (p !== -1 && g++ < 40) { out.push(st.n[p].v); p = st.n[p].nx; } return out; }
  function sh(x, k) { return x >= k ? x + 1 : x; }
  function insertAt(st, k, v) {
    st.h = sh(st.h, k);
    st.n.forEach(function (o) { o.nx = sh(o.nx, k); o.pv = sh(o.pv, k); });
    st.n.splice(k, 0, {v: v, nx: -1, pv: -1});
  }
  function L() { var o = {}, i; for (i = 0; i < arguments.length; i += 2) { if (arguments[i] < 0) continue; (o[arguments[i]] = o[arguments[i]] || []).push(arguments[i + 1]); } return o; }
  function F(st, lab, opt, msg) { return {st: clone(st), lab: lab || {}, o: opt || {}, msg: msg}; }
  function listText(vals) { return 'START → ' + (vals.length ? vals.join(' → ') + ' → NULL' : 'NULL'); }
  function finish(st, fr, msg) {
    var vals = order(st);
    cur = straight(vals);
    fr.push(F(cur, {}, {}, msg + ' List now: ' + listText(vals)));
    return fr;
  }
  function svg(fr) {
    var st = fr.st, n = st.n.length, o = fr.o, lab = fr.lab;
    var FW = dbl ? 18 : 0, IW = 40, NW = dbl ? 18 : 20, W = FW + IW + NW, GAP = 36, X0 = 74, YT = 62, H = 30;
    var width = Math.max(340, X0 + n * (W + GAP) + 50), s = [];
    function x0(i) { return X0 + i * (W + GAP); }
    function has(a, i) { return a && a.indexOf(i) !== -1; }
    function D(d) { return d ? ' stroke-dasharray="4 3"' : ''; }
    function head(x1, y1, x2, y2) {
      var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / l, uy = dy / l, bx = x2 - ux * 7, by = y2 - uy * 7;
      return '<polygon fill="currentColor" stroke="none" points="' + x2 + ',' + y2 + ' ' + (bx - uy * 3.5) + ',' + (by + ux * 3.5) + ' ' + (bx + uy * 3.5) + ',' + (by - ux * 3.5) + '"/>';
    }
    function arrow(x1, y1, x2, y2, d) { var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy) || 1; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - 3 * dx / l) + '" y2="' + (y2 - 3 * dy / l) + '" stroke="currentColor" fill="none"' + D(d) + '/>' + head(x1, y1, x2, y2); }
    function arc(x1, y1, x2, y2, dy, d) { return '<path d="M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + (y1 + dy) + ' ' + x2 + ' ' + (y2 + dy) + ' ' + x2 + ' ' + (y2 + (dy > 0 ? 4 : -4)) + '" stroke="currentColor" fill="none"' + D(d) + '/>' + head(x2, y2 + dy, x2, y2); }
    function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="2.5" fill="currentColor" stroke="none"/>'; }
    function slash(x, y) { return '<line x1="' + (x + 3) + '" y1="' + (y + H - 3) + '" x2="' + (x + NW - 3) + '" y2="' + (y + 3) + '" stroke="currentColor"/>'; }
    s.push('<text x="4" y="' + (YT + 19) + '" fill="currentColor" font-size="12">START</text>');
    if (st.h === -1) s.push('<text x="' + X0 + '" y="' + (YT + 19) + '" fill="currentColor" font-size="12">NULL</text>');
    if (st.h === 0) s.push(arrow(46, YT + 15, X0, YT + 15, o.hd));
    else if (st.h > 0) s.push(arc(30, YT + 4, x0(st.h) + FW + 8, YT, -46, o.hd));
    st.n.forEach(function (nd, i) {
      var x = x0(i), d = (o.nw === i || o.gone === i), cx, ly, j = nd.nx, k;
      s.push('<rect x="' + x + '" y="' + YT + '" width="' + W + '" height="' + H + '" fill="none" stroke="currentColor"' + D(d) + '/>');
      if (dbl) s.push('<line x1="' + (x + FW) + '" y1="' + YT + '" x2="' + (x + FW) + '" y2="' + (YT + H) + '" stroke="currentColor"' + D(d) + '/>');
      s.push('<line x1="' + (x + FW + IW) + '" y1="' + YT + '" x2="' + (x + FW + IW) + '" y2="' + (YT + H) + '" stroke="currentColor"' + D(d) + '/>');
      s.push('<text x="' + (x + FW + IW / 2) + '" y="' + (YT + 19) + '" text-anchor="middle" fill="currentColor" font-size="13">' + nd.v + '</text>');
      if (o.gone === i) s.push('<line x1="' + x + '" y1="' + (YT + H + 4) + '" x2="' + (x + W) + '" y2="' + (YT - 4) + '" stroke="currentColor"/>');
      cx = x + FW + IW + NW / 2; ly = dbl ? YT + 10 : YT + 15;
      if (j === -1) s.push(slash(x + FW + IW, YT));
      else {
        s.push(dot(cx, ly));
        k = Math.min(Math.abs(j - i), 4);
        if (j === i + 1) s.push(arrow(cx, ly, x0(j), ly, has(o.dn, i)));
        else if (j > i) s.push(arc(cx, YT, x0(j) + FW + 10, YT, -(14 + 6 * k), has(o.dn, i)));
        else s.push(arc(cx, YT + H, x0(j) + FW + IW / 2, YT + H, 16 + 6 * k, has(o.dn, i)));
      }
      if (dbl) {
        j = nd.pv;
        if (j === -1) s.push('<line x1="' + (x + 3) + '" y1="' + (YT + H - 3) + '" x2="' + (x + FW - 3) + '" y2="' + (YT + 3) + '" stroke="currentColor"/>');
        else {
          s.push(dot(x + FW / 2, YT + 20));
          k = Math.min(Math.abs(j - i), 4);
          if (j === i - 1) s.push(arrow(x + FW / 2, YT + 20, x0(j) + W, YT + 20, has(o.dp, i)));
          else if (j < i) s.push(arc(x + FW / 2, YT + H, x0(j) + W - 8, YT + H, 24 + 6 * k, has(o.dp, i)));
          else s.push(arc(x + FW / 2, YT, x0(j) + W - 8, YT, -(20 + 6 * k), has(o.dp, i)));
        }
      }
      if (lab[i]) {
        s.push('<text x="' + (x + W / 2) + '" y="12" text-anchor="middle" fill="currentColor" font-size="11">' + lab[i].join(', ') + '</text>');
        s.push(arrow(x + W / 2, 16, x + W / 2, YT - 1, false));
      }
    });
    return '<svg viewBox="0 0 ' + width + ' 150" class="fig" role="img" aria-label="' + (dbl ? 'doubly' : 'singly') + ' linked list diagram" style="max-width:' + width + 'px">' + s.join('') + '</svg>';
  }
  function show() {
    var fr = frames[fi], li, i;
    pic.innerHTML = svg(fr);
    log.innerHTML = '';
    var ol = document.createElement('ol');
    for (i = 0; i <= fi; i++) { li = document.createElement('li'); li.textContent = frames[i].msg; ol.appendChild(li); }
    log.appendChild(ol);
    cnt.textContent = 'Step ' + (fi + 1) + ' of ' + frames.length;
  }
  function run(fr) { frames = fr; fi = 0; show(); }
  function num(k) { var v = parseInt(q(k).value, 10); return isNaN(v) ? null : v; }
  function err(m) { return [F(cur, {}, {}, m)]; }
  function walk(st, fr, upto, nm) {   /* PTR from node 0 to node upto */
    var p = 0;
    fr.push(F(st, L(0, nm), {}, nm + ' := START (at ' + st.n[0].v + ')'));
    while (p < upto) { p = st.n[p].nx; fr.push(F(st, L(p, nm), {}, nm + ' := ' + (dbl ? 'NEXT' : 'NEXT') + '[' + nm + '] (now at ' + st.n[p].v + ')')); }
  }
  var LK = dbl ? 'NEXT' : 'NEXT';
  function insFront(v) {
    var st = clone(cur), fr = [];
    insertAt(st, 0, v);
    fr.push(F(st, L(0, 'NEW'), {nw: 0}, 'AVAIL ≠ NULL, so NEW := AVAIL, AVAIL := NEXT[AVAIL], DATA[NEW] := ' + v + '. In C: newp = getnode(' + v + ').'));
    if (st.h !== -1) {
      st.n[0].nx = st.h;
      fr.push(F(st, L(0, 'NEW'), {nw: 0, dn: [0]}, LK + '[NEW] := START: the new node points to the old first node ' + st.n[1].v + '.'));
      if (dbl) { st.n[1].pv = 0; fr.push(F(st, L(0, 'NEW'), {nw: 0, dp: [1]}, 'PREV[START] := NEW: the old first node points back to the new node.')); }
    } else fr.push(F(st, L(0, 'NEW'), {nw: 0}, 'The list was empty (START = NULL), so the new node’s links stay NULL.'));
    st.h = 0;
    fr.push(F(st, L(0, 'NEW'), {nw: 0, hd: true}, 'START := NEW.'));
    return finish(st, fr, 'Inserted ' + v + ' at the front in O(1).');
  }
  function insEnd(v) {
    var st = clone(cur), fr = [], n = st.n.length;
    if (n === 0) return insFront(v);
    walk(st, fr, n - 1, 'PTR');
    fr.push(F(st, L(n - 1, 'PTR'), {}, LK + '[PTR] = NULL, so PTR is at the last node.'));
    insertAt(st, n, v);
    fr.push(F(st, L(n - 1, 'PTR', n, 'NEW'), {nw: n}, 'NEW := getnode, DATA[NEW] := ' + v + ', ' + LK + '[NEW] := NULL.'));
    st.n[n - 1].nx = n;
    fr.push(F(st, L(n - 1, 'PTR', n, 'NEW'), {nw: n, dn: [n - 1]}, LK + '[PTR] := NEW.'));
    if (dbl) { st.n[n].pv = n - 1; fr.push(F(st, L(n - 1, 'PTR', n, 'NEW'), {nw: n, dp: [n]}, 'PREV[NEW] := PTR.')); }
    return finish(st, fr, 'Inserted ' + v + ' at the end: O(n), because we had to walk to the last node.');
  }
  function insPos(v, pos) {
    var st = clone(cur), fr = [], n = st.n.length, a, b;
    if (pos === null || pos < 1 || pos > n + 1) return err('Invalid position ' + pos + ': with ' + n + ' nodes, the position must be 1 to ' + (n + 1) + '.');
    if (pos === 1) return insFront(v);
    a = pos - 2;
    walk(st, fr, a, 'PTR');
    fr.push(F(st, L(a, 'PTR'), {}, 'PTR is at node ' + (pos - 1) + ' (position pos − 1), the node after which the new one goes.'));
    insertAt(st, a + 1, v);
    b = st.n[a].nx;
    fr.push(F(st, L(a, 'PTR', a + 1, 'NEW'), {nw: a + 1}, 'NEW := getnode, DATA[NEW] := ' + v + '.'));
    if (dbl) { st.n[a + 1].pv = a; fr.push(F(st, L(a, 'LOCA', a + 1, 'NEW', b, 'LOCB'), {nw: a + 1, dp: [a + 1]}, 'LOCA := PTR, LOCB := NEXT[PTR]' + (b === -1 ? ' = NULL' : '') + '. PREV[NEW] := LOCA.')); }
    st.n[a + 1].nx = b;
    fr.push(F(st, L(a, dbl ? 'LOCA' : 'PTR', a + 1, 'NEW', b, dbl ? 'LOCB' : 'next'), {nw: a + 1, dn: [a + 1]}, LK + '[NEW] := ' + (dbl ? 'LOCB' : 'NEXT[PTR]') + (b === -1 ? ' (NULL: inserting at the end)' : '') + '. Do this BEFORE changing ' + LK + '[PTR], or the rest of the list is lost.'));
    st.n[a].nx = a + 1;
    fr.push(F(st, L(a, dbl ? 'LOCA' : 'PTR', a + 1, 'NEW', b, dbl ? 'LOCB' : 'next'), {nw: a + 1, dn: [a]}, LK + '[' + (dbl ? 'LOCA' : 'PTR') + '] := NEW.'));
    if (dbl && b !== -1) { st.n[b].pv = a + 1; fr.push(F(st, L(a, 'LOCA', a + 1, 'NEW', b, 'LOCB'), {nw: a + 1, dp: [b]}, 'PREV[LOCB] := NEW.')); }
    return finish(st, fr, 'Inserted ' + v + ' at position ' + pos + '.');
  }
  function insSorted(v) {
    var st = clone(cur), fr = [], n = st.n.length, sv, p, i, ok = true;
    for (i = 1; i < n; i++) if (st.n[i].v < st.n[i - 1].v) ok = false;
    if (!ok) return err('Insert sorted needs an ascending list. Reset, or build one with Insert sorted only.');
    if (n === 0 || v < st.n[0].v) { var r = insFront(v); r[0].msg = (n === 0 ? 'List empty' : 'ITEM < DATA[START]') + ', so FINDA gives LOC = NULL: insert at the front. ' + r[0].msg; return r; }
    sv = 0; p = st.n[0].nx;
    fr.push(F(st, L(sv, 'SAVE', p, 'PTR'), {}, 'SAVE := START, PTR := NEXT[START].'));
    while (p !== -1 && st.n[p].v <= v) {
      fr.push(F(st, L(sv, 'SAVE', p, 'PTR'), {}, 'DATA[PTR] = ' + st.n[p].v + ' ≤ ' + v + ': SAVE := PTR, PTR := NEXT[PTR].'));
      sv = p; p = st.n[p].nx;
    }
    fr.push(F(st, L(sv, 'SAVE', p, 'PTR'), {}, (p === -1 ? 'PTR = NULL' : 'DATA[PTR] = ' + st.n[p].v + ' > ' + v) + ': stop. LOC := SAVE (node ' + st.n[sv].v + '). Insert after it.'));
    insertAt(st, sv + 1, v);
    p = st.n[sv].nx;
    st.n[sv + 1].nx = p;
    fr.push(F(st, L(sv, 'LOC', sv + 1, 'NEW'), {nw: sv + 1, dn: [sv + 1]}, 'NEW := getnode(' + v + '); NEXT[NEW] := NEXT[LOC].'));
    st.n[sv].nx = sv + 1;
    fr.push(F(st, L(sv, 'LOC', sv + 1, 'NEW'), {nw: sv + 1, dn: [sv]}, 'NEXT[LOC] := NEW.'));
    return finish(st, fr, 'Inserted ' + v + ' in sorted order.');
  }
  function unlink(st, fr, k, lab) {   /* node k is LOC; k-1 is LOCP */
    var nx = st.n[k].nx;
    if (k === 0) {
      st.h = nx;
      fr.push(F(st, lab, {gone: 0, hd: true}, 'LOC is the first node: START := ' + LK + '[START]' + (nx === -1 ? ' = NULL (list becomes empty).' : '.')));
      if (dbl && nx !== -1) { st.n[nx].pv = -1; fr.push(F(st, lab, {gone: 0, dp: [nx]}, 'PREV[START] := NULL.')); }
    } else {
      st.n[k - 1].nx = nx;
      fr.push(F(st, lab, {gone: k, dn: [k - 1]}, dbl ? 'NEXT[PREV[LOC]] := NEXT[LOC]' + (nx === -1 ? ' (NULL: LOC was the last node).' : '.') : 'NEXT[LOCP] := NEXT[LOC]' + (nx === -1 ? ' (NULL: LOC was the last node).' : ': the arrow now jumps over LOC.')));
      if (dbl) {
        if (nx !== -1) { st.n[nx].pv = k - 1; fr.push(F(st, lab, {gone: k, dp: [nx]}, 'PREV[NEXT[LOC]] := PREV[LOC].')); }
        else fr.push(F(st, lab, {gone: k}, 'NEXT[LOC] is NULL, so there is no next node whose PREV needs fixing.'));
      }
    }
    fr.push(F(st, lab, {gone: k}, 'free(LOC): ' + LK + '[LOC] := AVAIL, AVAIL := LOC. The node goes back to free storage.'));
    st.n[k].nx = -1; st.n[k].pv = -1;
  }
  function delVal(v) {
    var st = clone(cur), fr = [], n = st.n.length, i, lab;
    if (n === 0) return err('START = NULL: UNDERFLOW, nothing to delete.');
    for (i = 0; i < n; i++) {
      lab = dbl || i === 0 ? L(i, 'PTR') : L(i - 1, 'SAVE', i, 'PTR');
      if (st.n[i].v === v) break;
      fr.push(F(st, lab, {}, (i === 0 ? (dbl ? 'PTR := START. ' : 'Check START first. ') : '') + 'DATA[PTR] = ' + st.n[i].v + ' ≠ ' + v + (i + 1 < n ? ': move on.' : ' and NEXT[PTR] = NULL.')));
    }
    if (i === n) { fr.push(F(st, {}, {}, 'PTR = NULL: ' + v + ' is not in the list (LOC = NULL). Nothing deleted.')); return finish(st, fr, 'No change.'); }
    lab = dbl ? L(i, 'LOC') : L(i - 1, 'LOCP', i, 'LOC');
    fr.push(F(st, lab, {}, 'Found ' + v + ': LOC := PTR' + (dbl ? '.' : (i === 0 ? ', LOCP := NULL.' : ', LOCP := SAVE.'))));
    unlink(st, fr, i, lab);
    return finish(st, fr, 'Deleted ' + v + '.');
  }
  function delPos(pos) {
    var st = clone(cur), fr = [], n = st.n.length, k, lab;
    if (n === 0) return err('START = NULL: UNDERFLOW, nothing to delete.');
    if (pos === null || pos < 1 || pos > n) return err('Invalid position ' + pos + ': must be 1 to ' + n + '.');
    k = pos - 1;
    for (var i = 0; i <= k; i++) fr.push(F(st, dbl || i === 0 ? L(i, 'PTR') : L(i - 1, 'PREPTR', i, 'PTR'), {}, 'i = ' + (i + 1) + ': PTR at ' + st.n[i].v + (i < k ? ', move on.' : ' = the node to delete.')));
    lab = dbl ? L(k, 'LOC') : L(k - 1, 'LOCP', k, 'LOC');
    unlink(st, fr, k, lab);
    return finish(st, fr, 'Deleted node ' + pos + '.');
  }
  function search(v) {
    var st = clone(cur), fr = [], i;
    if (!st.n.length) return err('Empty list: LOC := NULL.');
    for (i = 0; i < st.n.length; i++) {
      if (st.n[i].v === v) { fr.push(F(st, L(i, 'PTR'), {}, 'DATA[PTR] = ' + v + ': found. LOC := PTR (position ' + (i + 1) + ', after ' + (i + 1) + ' comparison' + (i ? 's' : '') + ').')); return finish(st, fr, 'Search done.'); }
      fr.push(F(st, L(i, 'PTR'), {}, 'DATA[PTR] = ' + st.n[i].v + ' ≠ ' + v + ': PTR := NEXT[PTR].'));
    }
    fr.push(F(st, {}, {}, 'PTR = NULL: unsuccessful, LOC := NULL after ' + st.n.length + ' comparisons.'));
    return finish(st, fr, 'Search done.');
  }
  function back() {
    var st = clone(cur), fr = [], n = st.n.length, i, seen = [];
    if (!n) return err('Empty list.');
    walk(st, fr, n - 1, 'PTR');
    for (i = n - 1; i >= 0; i--) { seen.push(st.n[i].v); fr.push(F(st, L(i, 'PTR'), {}, 'Print ' + st.n[i].v + ', then PTR := PREV[PTR]' + (i === 0 ? ' = NULL: stop.' : '.') + ' Printed so far: ' + seen.join(' '))); }
    return finish(st, fr, 'Backward traversal used the PREV links; a singly list cannot do this without reversing or a stack.');
  }
  function rev() {
    var st = clone(cur), fr = [], pv = -1, c = st.h, nx, t;
    if (st.n.length < 2) return err('Fewer than two nodes: reversing changes nothing.');
    if (!dbl) {
      fr.push(F(st, L(c, 'CURR'), {}, 'PREV := NULL, CURR := START.'));
      while (c !== -1) {
        nx = st.n[c].nx;
        fr.push(F(st, L(pv, 'PREV', c, 'CURR', nx, 'NXT'), {}, 'NXT := NEXT[CURR]' + (nx === -1 ? ' = NULL' : '') + ' (save the rest of the list).'));
        st.n[c].nx = pv;
        fr.push(F(st, L(pv, 'PREV', c, 'CURR', nx, 'NXT'), {dn: [c]}, 'NEXT[CURR] := PREV' + (pv === -1 ? ' = NULL (old first node becomes last).' : ': arrow turned around.')));
        pv = c; c = nx;
        fr.push(F(st, L(pv, 'PREV', c, 'CURR'), {}, 'PREV := CURR, CURR := NXT' + (c === -1 ? ' = NULL: loop ends.' : '.')));
      }
      st.h = pv;
      fr.push(F(st, L(pv, 'PREV'), {hd: true}, 'START := PREV.'));
    } else {
      fr.push(F(st, L(c, 'PTR'), {}, 'PTR := START. In every node swap NEXT and PREV.'));
      while (c !== -1) {
        t = st.n[c].pv; st.n[c].pv = st.n[c].nx; st.n[c].nx = t;
        fr.push(F(st, L(c, 'PTR'), {dn: [c], dp: [c]}, 'Swap NEXT[PTR] and PREV[PTR] of node ' + st.n[c].v + '.'));
        if (st.n[c].pv === -1) { pv = c; break; }
        c = st.n[c].pv;
        fr.push(F(st, L(c, 'PTR'), {}, 'PTR := PREV[PTR] (the old NEXT).'));
      }
      st.h = pv;
      fr.push(F(st, L(pv, 'PTR'), {hd: true}, 'The old NEXT is NULL, so PTR was the old last node: START := PTR.'));
    }
    return finish(st, fr, 'Reversed in O(n) with O(1) extra space (redrawn in the new order).');
  }
  function go(fn) { return function () { var v = num('val'); if (v === null) return run(err('Type a whole number in the Value box first.')); if (cur.n.length >= MAXN && fn.ins) return run(err('This visualiser holds at most ' + MAXN + ' nodes. Delete one or Reset.')); run(fn(v)); }; }
  function bind(k, f) { var b = q(k); if (b) b.addEventListener('click', f); }
  var fIF = function (v) { return insFront(v); }; fIF.ins = 1;
  var fIE = function (v) { return insEnd(v); }; fIE.ins = 1;
  var fIP = function (v) { return insPos(v, num('pos')); }; fIP.ins = 1;
  var fIS = function (v) { return insSorted(v); }; fIS.ins = 1;
  bind('if', go(fIF)); bind('ie', go(fIE)); bind('ip', go(fIP)); bind('is', go(fIS));
  bind('dv', go(function (v) { return delVal(v); }));
  bind('sr', go(function (v) { return search(v); }));
  bind('dp', function () { run(delPos(num('pos'))); });
  bind('rv', function () { run(rev()); });
  bind('bk', function () { run(back()); });
  bind('rs', function () { cur = straight([12, 25, 40]); run([F(cur, {}, {}, 'Reset: ' + listText([12, 25, 40]))]); });
  bind('nx', function () { if (fi < frames.length - 1) { fi++; show(); } });
  bind('all', function () { fi = frames.length - 1; show(); });
  cur = straight([12, 25, 40]);
  run([F(cur, {}, {}, 'Start: ' + listText([12, 25, 40]) + '. Pick an operation, then press Next step.')]);
})(root, false); }
});

COURSE.lessons.push({
  id: 'm2-4',
  mod: 2,
  title: 'Singly linked list: deletion, reversal and concatenation',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">To delete a node you need the node before it: its link is made to jump over the victim, and the victim goes back to AVAIL. Reversal turns every arrow around with three pointers; concatenation joins the last node of one list to the first node of another.</p>

<h2>1. The common pattern of deletion</h2>
<div class="box formula"><p class="t">Key idea: deleting node LOC whose predecessor is LOCP (Lipschutz DEL, 5.8)</p>
<pre><code>DEL(DATA, NEXT, START, AVAIL, LOC, LOCP)
1. If LOCP = NULL, then:
       Set START := NEXT[START].        [Deletes first node]
   Else:
       Set NEXT[LOCP] := NEXT[LOC].     [Deletes node N]
   [End of If structure]
2. [Return deleted node to the AVAIL list]
   Set NEXT[LOC] := AVAIL and AVAIL := LOC.
3. Exit.</code></pre>
<p>Underflow: deletion with START = NULL. In C, step 2 is <code>free(loc)</code>. Because a singly linked node does not know its predecessor, the search must carry a <b>trailing pointer</b> (SAVE, PREPTR or LOCP) one node behind.</p></div>

<h2>2. Deleting the first node</h2>
<svg viewBox="0 0 335 216" class="fig" role="img" aria-label="START moves from node 10 to node 20; node 10 is freed" style="max-width:335px"><text x="4" y="13" class="t-mute" font-size="12">Before</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><text x="85" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="85" y1="36" x2="85" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="85,65 81.5,58 88.5,58"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><line x1="253.5" y1="93" x2="267.5" y2="69" stroke="currentColor"/><text x="4" y="123" class="t-mute" font-size="12">After: START := NEXT[START]; old first node freed</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><path d="M24 180 C24 136 152.5 132 152.5 172" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="152.5,176 149,169 156,169"/><rect x="61.5" y="176" width="47" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="75" y="195" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="176" x2="88.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="61.5" y1="210" x2="108.5" y2="172" stroke="currentColor"/><circle cx="98.5" cy="191" r="2.5" fill="currentColor"/><line x1="98.5" y1="191" x2="139.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,191 135.5,194.5 135.5,187.5"/><text x="85" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="85" y1="146" x2="85" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="85,175 81.5,168 88.5,168"/><rect x="142.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="176" x2="169.5" y2="206" stroke="currentColor"/><circle cx="179.5" cy="191" r="2.5" fill="currentColor"/><line x1="179.5" y1="191" x2="220.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,191 216.5,194.5 216.5,187.5"/><rect x="223.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="176" x2="250.5" y2="206" stroke="currentColor"/><line x1="253.5" y1="203" x2="267.5" y2="179" stroke="currentColor"/></svg>
<pre><code>Algorithm DELFIRST(DATA, NEXT, START, AVAIL, ITEM)
1. If START = NULL, then: Write: UNDERFLOW, and Exit.
2. Set PTR := START and ITEM := DATA[PTR].   [remember the node and its data]
3. Set START := NEXT[START].                 [second node becomes first]
4. Set NEXT[PTR] := AVAIL and AVAIL := PTR.  [return node to AVAIL]
5. Exit.</code></pre>
<pre><code>struct node *delete_beg(struct node *start) {
    struct node *ptr;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    ptr = start;                         /* remember the first node */
    start = start-&gt;next;                 /* START := NEXT[START]    */
    printf("Deleted %d\n", ptr-&gt;data);
    free(ptr);                           /* return node to AVAIL    */
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(1)$. A one-node list correctly becomes empty: START := NEXT[START] = NULL.</p>

<h2>3. Deleting the last node</h2>
<svg viewBox="0 0 322 216" class="fig" role="img" aria-label="PREPTR at 20 and PTR at last node 30; after, 20 has a NULL link and 30 is freed" style="max-width:322px"><text x="4" y="13" fill="currentColor" font-size="12">PTR reaches the last node, PREPTR is one behind</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><text x="166" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PREPTR</text><line x1="166" y1="36" x2="166" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="166,65 162.5,58 169.5,58"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><line x1="253.5" y1="93" x2="267.5" y2="69" stroke="currentColor"/><text x="247" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="247" y1="36" x2="247" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,65 243.5,58 250.5,58"/><text x="4" y="123" class="t-mute" font-size="12">After: NEXT[PREPTR] := NULL; free(PTR)</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="195" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="176" x2="88.5" y2="206" stroke="currentColor"/><circle cx="98.5" cy="191" r="2.5" fill="currentColor"/><line x1="98.5" y1="191" x2="139.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,191 135.5,194.5 135.5,187.5"/><rect x="142.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="176" x2="169.5" y2="206" stroke="currentColor"/><line x1="172.5" y1="203" x2="186.5" y2="179" stroke="currentColor"/><text x="166" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PREPTR</text><line x1="166" y1="146" x2="166" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="166,175 162.5,168 169.5,168"/><rect x="223.5" y="176" width="47" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="237" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="176" x2="250.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="223.5" y1="210" x2="270.5" y2="172" stroke="currentColor"/><line x1="253.5" y1="203" x2="267.5" y2="179" stroke="currentColor"/><text x="247" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="247" y1="146" x2="247" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,175 243.5,168 250.5,168"/></svg>
<pre><code>Algorithm DELLAST(DATA, NEXT, START, AVAIL, ITEM)
1. If START = NULL, then: Write: UNDERFLOW, and Exit.
2. If NEXT[START] = NULL, then:              [only one node]
       Set PTR := START and START := NULL, and go to Step 6.
3. Set PREPTR := START and PTR := NEXT[START].
4. Repeat while NEXT[PTR] ≠ NULL:            [PTR to last, PREPTR to second last]
       Set PREPTR := PTR and PTR := NEXT[PTR].
5. Set NEXT[PREPTR] := NULL.                 [second last node becomes last]
6. Set ITEM := DATA[PTR], NEXT[PTR] := AVAIL and AVAIL := PTR.
7. Exit.</code></pre>
<pre><code>struct node *delete_end(struct node *start) {
    struct node *ptr, *preptr;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (start-&gt;next == NULL) {           /* only one node */
        printf("Deleted %d\n", start-&gt;data);
        free(start);
        return NULL;
    }
    preptr = start;
    ptr = start-&gt;next;
    while (ptr-&gt;next != NULL) {          /* PTR reaches last, PREPTR second-last */
        preptr = ptr;
        ptr = ptr-&gt;next;
    }
    preptr-&gt;next = NULL;                 /* second-last becomes last */
    printf("Deleted %d\n", ptr-&gt;data);
    free(ptr);
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(n)$, and unlike insert-at-end a tail pointer does <i>not</i> help, because after deleting the last node we need the second-last one, which a singly list cannot reach backwards. (A doubly linked list can: m2-6.)</p>

<h2>4. Deleting the node that contains ITEM</h2>
<p>Lipschutz first finds LOC (the node with ITEM) and LOCP (its predecessor) with FINDB, then calls the deletion steps.</p>
<svg viewBox="0 0 371 216" class="fig" role="img" aria-label="LOCP at 20, LOC at 30; after, 20 links directly to 40 and 30 is freed" style="max-width:371px"><text x="4" y="13" fill="currentColor" font-size="12">FINDB finds ITEM = 30</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><text x="166" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOCP</text><line x1="166" y1="36" x2="166" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="166,65 162.5,58 169.5,58"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><circle cx="260.5" cy="81" r="2.5" fill="currentColor"/><line x1="260.5" y1="81" x2="301.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="304.5,81 297.5,84.5 297.5,77.5"/><text x="247" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOC</text><line x1="247" y1="36" x2="247" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,65 243.5,58 250.5,58"/><rect x="304.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="318" y="85" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="331.5" y1="66" x2="331.5" y2="96" stroke="currentColor"/><line x1="334.5" y1="93" x2="348.5" y2="69" stroke="currentColor"/><text x="4" y="123" class="t-mute" font-size="12">After: NEXT[LOCP] := NEXT[LOC]; free(LOC)</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="195" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="176" x2="88.5" y2="206" stroke="currentColor"/><circle cx="98.5" cy="191" r="2.5" fill="currentColor"/><line x1="98.5" y1="191" x2="139.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,191 135.5,194.5 135.5,187.5"/><rect x="142.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="176" x2="169.5" y2="206" stroke="currentColor"/><circle cx="179.5" cy="191" r="2.5" fill="currentColor"/><path d="M179.5 176 C179.5 150 314.5 150 314.5 172" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="314.5,176 311,169 318,169"/><text x="166" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOCP</text><line x1="166" y1="146" x2="166" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="166,175 162.5,168 169.5,168"/><rect x="223.5" y="176" width="47" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="237" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="176" x2="250.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="223.5" y1="210" x2="270.5" y2="172" stroke="currentColor"/><circle cx="260.5" cy="191" r="2.5" fill="currentColor"/><line x1="260.5" y1="191" x2="301.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="304.5,191 297.5,194.5 297.5,187.5"/><text x="247" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOC</text><line x1="247" y1="146" x2="247" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,175 243.5,168 250.5,168"/><rect x="304.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="318" y="195" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="331.5" y1="176" x2="331.5" y2="206" stroke="currentColor"/><line x1="334.5" y1="203" x2="348.5" y2="179" stroke="currentColor"/></svg>
<pre><code>Procedure FINDB(DATA, NEXT, START, ITEM, LOC, LOCP) (Lipschutz 5.9)
1. [List empty?] If START = NULL, then:
       Set LOC := NULL and LOCP := NULL, and Return.
2. [ITEM in first node?] If DATA[START] = ITEM, then:
       Set LOC := START and LOCP := NULL, and Return.
3. Set SAVE := START and PTR := NEXT[START].   [Initialise pointers]
4. Repeat Steps 5 and 6 while PTR ≠ NULL.
5.     If DATA[PTR] = ITEM, then:
           Set LOC := PTR and LOCP := SAVE, and Return.
6.     Set SAVE := PTR and PTR := NEXT[PTR].   [Update pointers]
   [End of Step 4 loop]
7. Set LOC := NULL.                             [Search unsuccessful]
8. Return.

Algorithm DELETE(DATA, NEXT, START, AVAIL, ITEM) (Lipschutz 5.10)
1. [Use Procedure FINDB to find LOC and LOCP]
   Call FINDB(DATA, NEXT, START, ITEM, LOC, LOCP).
2. If LOC = NULL, then: Write: ITEM not in list, and Exit.
3. [Delete node]
   If LOCP = NULL, then:
       Set START := NEXT[START].        [Deletes first node]
   Else:
       Set NEXT[LOCP] := NEXT[LOC].
   [End of If structure]
4. [Return deleted node to the AVAIL list]
   Set NEXT[LOC] := AVAIL and AVAIL := LOC.
5. Exit.</code></pre>
<pre><code>struct node *delete_item(struct node *start, int item) {
    struct node *loc, *locp;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (start-&gt;data == item) {           /* FINDB step 2: item in first node */
        loc = start;
        start = start-&gt;next;
        free(loc);
        return start;
    }
    locp = start;                        /* SAVE */
    loc = start-&gt;next;                   /* PTR  */
    while (loc != NULL &amp;&amp; loc-&gt;data != item) {
        locp = loc;
        loc = loc-&gt;next;
    }
    if (loc == NULL) {
        printf("%d not in list\n", item);
        return start;
    }
    locp-&gt;next = loc-&gt;next;              /* NEXT[LOCP] := NEXT[LOC] */
    free(loc);                           /* return node to AVAIL    */
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(n)$ for the search, $O(1)$ for the unlinking.</p>

<h2>5. Deleting the node at a given position</h2>
<pre><code>Algorithm DELPOS(DATA, NEXT, START, AVAIL, POS)
1. If START = NULL, then: Write: UNDERFLOW, and Exit.
2. Set PTR := START, PREPTR := NULL and I := 1.
3. Repeat while I &lt; POS and PTR ≠ NULL:
       Set PREPTR := PTR, PTR := NEXT[PTR] and I := I + 1.
4. If PTR = NULL or POS &lt; 1, then: Write: INVALID POSITION, and Exit.
5. If PREPTR = NULL, then: Set START := NEXT[START].   [POS = 1]
   Else: Set NEXT[PREPTR] := NEXT[PTR].
6. Set NEXT[PTR] := AVAIL and AVAIL := PTR.
7. Exit.</code></pre>
<pre><code>struct node *delete_pos(struct node *start, int pos) {
    struct node *ptr = start, *preptr = NULL;
    int i;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    for (i = 1; i &lt; pos &amp;&amp; ptr != NULL; i++) {
        preptr = ptr;
        ptr = ptr-&gt;next;
    }
    if (ptr == NULL || pos &lt; 1) {
        printf("Invalid position\n");
        return start;
    }
    if (preptr == NULL)                  /* pos == 1 */
        start = ptr-&gt;next;
    else
        preptr-&gt;next = ptr-&gt;next;
    free(ptr);
    return start;
}</code></pre>

<h2>6. Reversing a singly linked list</h2>
<p>Reversing in place means no new nodes: we walk once and turn each NEXT to point to the previous node. Three pointers are needed: PREV (already reversed part), CURR (node being fixed) and NXT (the rest, saved before we break the link).</p>
<svg viewBox="0 0 371 402" class="fig" role="img" aria-label="Middle of reversal: node 10 points to NULL, node 20 points back to 10, CURR at 30" style="max-width:371px"><text x="4" y="13" fill="currentColor" font-size="12">Start: PREV = NULL, CURR = START</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><text x="85" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">CURR</text><line x1="85" y1="36" x2="85" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="85,65 81.5,58 88.5,58"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><circle cx="260.5" cy="81" r="2.5" fill="currentColor"/><line x1="260.5" y1="81" x2="301.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="304.5,81 297.5,84.5 297.5,77.5"/><rect x="304.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="318" y="85" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="331.5" y1="66" x2="331.5" y2="96" stroke="currentColor"/><line x1="334.5" y1="93" x2="348.5" y2="69" stroke="currentColor"/><text x="4" y="123" class="t-mute" font-size="12">After two passes: 10 and 20 already point backwards</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="195" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="176" x2="88.5" y2="206" stroke="currentColor"/><line x1="91.5" y1="203" x2="105.5" y2="179" stroke="currentColor"/><rect x="142.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="176" x2="169.5" y2="206" stroke="currentColor"/><circle cx="179.5" cy="191" r="2.5" fill="currentColor"/><path d="M179.5 206 C179.5 228 75 228 75 210" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="75,206 78.5,213 71.5,213"/><text x="166" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PREV</text><line x1="166" y1="146" x2="166" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="166,175 162.5,168 169.5,168"/><rect x="223.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="176" x2="250.5" y2="206" stroke="currentColor"/><circle cx="260.5" cy="191" r="2.5" fill="currentColor"/><line x1="260.5" y1="191" x2="301.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="304.5,191 297.5,194.5 297.5,187.5"/><text x="247" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">CURR</text><line x1="247" y1="146" x2="247" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,175 243.5,168 250.5,168"/><rect x="304.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="318" y="195" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="331.5" y1="176" x2="331.5" y2="206" stroke="currentColor"/><line x1="334.5" y1="203" x2="348.5" y2="179" stroke="currentColor"/><text x="328" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NXT</text><line x1="328" y1="146" x2="328" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="328,175 324.5,168 331.5,168"/><text x="4" y="271" fill="currentColor" font-size="12">End: START := PREV</text><text x="6" y="343" class="t-amber" font-weight="bold" font-size="12">START</text><path d="M24 328 C24 284 314.5 280 314.5 320" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="314.5,324 311,317 318,317"/><rect x="61.5" y="324" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="343" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="324" x2="88.5" y2="354" stroke="currentColor"/><line x1="91.5" y1="351" x2="105.5" y2="327" stroke="currentColor"/><rect x="142.5" y="324" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="343" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="324" x2="169.5" y2="354" stroke="currentColor"/><circle cx="179.5" cy="339" r="2.5" fill="currentColor"/><path d="M179.5 354 C179.5 376 75 376 75 358" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="75,354 78.5,361 71.5,361"/><rect x="223.5" y="324" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="343" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="324" x2="250.5" y2="354" stroke="currentColor"/><circle cx="260.5" cy="339" r="2.5" fill="currentColor"/><path d="M260.5 354 C260.5 376 156 376 156 358" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="156,354 159.5,361 152.5,361"/><rect x="304.5" y="324" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="318" y="343" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="331.5" y1="324" x2="331.5" y2="354" stroke="currentColor"/><circle cx="341.5" cy="339" r="2.5" fill="currentColor"/><path d="M341.5 354 C341.5 376 237 376 237 358" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="237,354 240.5,361 233.5,361"/><text x="328" y="290" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PREV</text><line x1="328" y1="294" x2="328" y2="320" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="328,323 324.5,316 331.5,316"/></svg>
<pre><code>Algorithm REVERSE(DATA, NEXT, START)
1. Set PREV := NULL and CURR := START.
2. Repeat Steps 3 to 6 while CURR ≠ NULL.
3.     Set NXT := NEXT[CURR].          [save the rest of the list]
4.     Set NEXT[CURR] := PREV.          [turn the arrow around]
5.     Set PREV := CURR.                [advance PREV]
6.     Set CURR := NXT.                [advance CURR]
   [End of Step 2 loop]
7. Set START := PREV.                   [the old last node is the new first]
8. Exit.</code></pre>
<pre><code>struct node *reverse(struct node *start) {
    struct node *prev = NULL, *curr = start, *nxt;
    while (curr != NULL) {
        nxt = curr-&gt;next;               /* 1. save the rest of the list */
        curr-&gt;next = prev;               /* 2. turn this arrow around    */
        prev = curr;                     /* 3. move PREV forward         */
        curr = nxt;                     /* 4. move CURR forward         */
    }
    return prev;                         /* PREV is the new START */
}</code></pre>
<div class="tw"><table>
<tr><th>Dry run on 10 → 20 → 30</th><th>NXT</th><th>NEXT[CURR] set to</th><th>PREV</th><th>CURR</th></tr>
<tr><td class="l">initial</td><td>–</td><td>–</td><td>NULL</td><td>10</td></tr>
<tr><td class="l">pass 1</td><td>20</td><td>NULL</td><td>10</td><td>20</td></tr>
<tr><td class="l">pass 2</td><td>30</td><td>10</td><td>20</td><td>30</td></tr>
<tr><td class="l">pass 3</td><td>NULL</td><td>20</td><td>30</td><td>NULL</td></tr>
<tr><td class="l">START := PREV</td><td colspan="4">30 → 20 → 10 → NULL</td></tr>
</table></div>
<p><b>Complexity:</b> $O(n)$ time, $O(1)$ extra space. (Copying the values into an array or pushing them on a stack also works, but uses $O(n)$ extra space and is not "in place".)</p>

<h2>7. Concatenating two lists</h2>
<svg viewBox="0 0 375 266" class="fig" role="img" aria-label="List 1: 1, 2. List 2: 7, 8. After joining, 2 links to 7" style="max-width:375px"><text x="4" y="13" fill="currentColor" font-size="12">Two lists</text><text x="6" y="85" fill="currentColor" font-size="12">START1</text><line x1="53.2" y1="81" x2="66" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="69,81 62,84.5 62,77.5"/><rect x="69" y="66" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="82" y="85" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="95" y1="66" x2="95" y2="96" stroke="currentColor"/><circle cx="105" cy="81" r="2.5" fill="currentColor"/><line x1="105" y1="81" x2="146" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="149,81 142,84.5 142,77.5"/><rect x="149" y="66" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="162" y="85" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="175" y1="66" x2="175" y2="96" stroke="currentColor"/><line x1="178" y1="93" x2="192" y2="69" stroke="currentColor"/><text x="172" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="172" y1="36" x2="172" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="172,65 168.5,58 175.5,58"/><text x="6" y="135" fill="currentColor" font-size="12">START2</text><line x1="53.2" y1="131" x2="66" y2="131" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="69,131 62,134.5 62,127.5"/><rect x="69" y="116" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="82" y="135" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="95" y1="116" x2="95" y2="146" stroke="currentColor"/><circle cx="105" cy="131" r="2.5" fill="currentColor"/><line x1="105" y1="131" x2="146" y2="131" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="149,131 142,134.5 142,127.5"/><rect x="149" y="116" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="162" y="135" fill="currentColor" font-size="12" text-anchor="middle">8</text><line x1="175" y1="116" x2="175" y2="146" stroke="currentColor"/><line x1="178" y1="143" x2="192" y2="119" stroke="currentColor"/><text x="4" y="173" class="t-mute" font-size="12">After NEXT[PTR] := START2</text><text x="6" y="245" fill="currentColor" font-size="12">START1</text><line x1="53.2" y1="241" x2="66" y2="241" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="69,241 62,244.5 62,237.5"/><rect x="69" y="226" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="82" y="245" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="95" y1="226" x2="95" y2="256" stroke="currentColor"/><circle cx="105" cy="241" r="2.5" fill="currentColor"/><line x1="105" y1="241" x2="146" y2="241" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="149,241 142,244.5 142,237.5"/><rect x="149" y="226" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="162" y="245" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="175" y1="226" x2="175" y2="256" stroke="currentColor"/><circle cx="185" cy="241" r="2.5" fill="currentColor"/><line x1="185" y1="241" x2="226" y2="241" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="229,241 222,244.5 222,237.5"/><text x="172" y="192" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="172" y1="196" x2="172" y2="222" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="172,225 168.5,218 175.5,218"/><rect x="229" y="226" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="242" y="245" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="255" y1="226" x2="255" y2="256" stroke="currentColor"/><circle cx="265" cy="241" r="2.5" fill="currentColor"/><line x1="265" y1="241" x2="306" y2="241" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="309,241 302,244.5 302,237.5"/><rect x="309" y="226" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="322" y="245" fill="currentColor" font-size="12" text-anchor="middle">8</text><line x1="335" y1="226" x2="335" y2="256" stroke="currentColor"/><line x1="338" y1="253" x2="352" y2="229" stroke="currentColor"/></svg>
<pre><code>Algorithm CONCAT(DATA, NEXT, START1, START2)
1. If START1 = NULL, then: Set START1 := START2, and Exit.
2. If START2 = NULL, then: Exit.
3. Set PTR := START1.
4. Repeat while NEXT[PTR] ≠ NULL:      [last node of list 1]
       Set PTR := NEXT[PTR].
5. Set NEXT[PTR] := START2.             [join]
6. Exit.</code></pre>
<pre><code>struct node *concat(struct node *start1, struct node *start2) {
    struct node *ptr;
    if (start1 == NULL) return start2;
    if (start2 == NULL) return start1;
    ptr = start1;
    while (ptr-&gt;next != NULL)            /* last node of list 1 */
        ptr = ptr-&gt;next;
    ptr-&gt;next = start2;                  /* join */
    return start1;
}</code></pre>
<p><b>Complexity:</b> $O(n_1)$, the length of the first list ($O(1)$ if a tail pointer of list 1 is kept, or with circular lists: m2-5). No nodes are copied; after the call the second list's nodes belong to the joined list.</p>

<h2>8. The complete menu-driven program (lab style)</h2>
<details class="ans"><summary>Show the full C program (compiles with gcc -Wall)</summary>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int data;
    struct node *next;
};

struct node *getnode(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
    newp-&gt;data = item;
    newp-&gt;next = NULL;
    return newp;
}

void display(struct node *start) {
    struct node *ptr;
    if (start == NULL) { printf("List is empty\n"); return; }
    for (ptr = start; ptr != NULL; ptr = ptr-&gt;next)
        printf("%d -&gt; ", ptr-&gt;data);
    printf("NULL\n");
}

struct node *insert_beg(struct node *start, int item) {
    struct node *newp = getnode(item);   /* NEW := AVAIL, DATA[NEW] := ITEM */
    newp-&gt;next = start;                  /* NEXT[NEW] := START              */
    start = newp;                        /* START := NEW                    */
    return start;
}
struct node *insert_end(struct node *start, int item) {
    struct node *newp = getnode(item), *ptr;  /* NEXT[NEW] := NULL already */
    if (start == NULL)                   /* empty list: new node is START */
        return newp;
    ptr = start;
    while (ptr-&gt;next != NULL)            /* walk to the LAST node */
        ptr = ptr-&gt;next;
    ptr-&gt;next = newp;                    /* NEXT[LAST] := NEW */
    return start;
}
void insert_after(struct node *loc, int item) {   /* loc != NULL */
    struct node *newp = getnode(item);
    newp-&gt;next = loc-&gt;next;              /* NEXT[NEW] := NEXT[LOC]  (first!) */
    loc-&gt;next = newp;                    /* NEXT[LOC] := NEW                 */
}
struct node *insert_pos(struct node *start, int pos, int item) {
    struct node *newp, *ptr = start;
    int i;
    if (pos &lt; 1) { printf("Invalid position\n"); return start; }
    if (pos == 1)                        /* new first node */
        return insert_beg(start, item);
    for (i = 1; i &lt; pos - 1 &amp;&amp; ptr != NULL; i++)
        ptr = ptr-&gt;next;                 /* stop at node pos-1 */
    if (ptr == NULL) {
        printf("Invalid position\n");
        return start;
    }
    newp = getnode(item);
    newp-&gt;next = ptr-&gt;next;
    ptr-&gt;next = newp;
    return start;
}
struct node *insert_sorted(struct node *start, int item) {
    struct node *newp = getnode(item), *save, *ptr;
    if (start == NULL || item &lt; start-&gt;data) {   /* goes in front */
        newp-&gt;next = start;
        return newp;
    }
    save = start;                        /* FINDA: SAVE trails PTR */
    ptr = start-&gt;next;
    while (ptr != NULL &amp;&amp; ptr-&gt;data &lt;= item) {
        save = ptr;
        ptr = ptr-&gt;next;
    }
    newp-&gt;next = save-&gt;next;             /* INSLOC after SAVE */
    save-&gt;next = newp;
    return start;
}
struct node *delete_beg(struct node *start) {
    struct node *ptr;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    ptr = start;                         /* remember the first node */
    start = start-&gt;next;                 /* START := NEXT[START]    */
    printf("Deleted %d\n", ptr-&gt;data);
    free(ptr);                           /* return node to AVAIL    */
    return start;
}
struct node *delete_end(struct node *start) {
    struct node *ptr, *preptr;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (start-&gt;next == NULL) {           /* only one node */
        printf("Deleted %d\n", start-&gt;data);
        free(start);
        return NULL;
    }
    preptr = start;
    ptr = start-&gt;next;
    while (ptr-&gt;next != NULL) {          /* PTR reaches last, PREPTR second-last */
        preptr = ptr;
        ptr = ptr-&gt;next;
    }
    preptr-&gt;next = NULL;                 /* second-last becomes last */
    printf("Deleted %d\n", ptr-&gt;data);
    free(ptr);
    return start;
}
struct node *delete_item(struct node *start, int item) {
    struct node *loc, *locp;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (start-&gt;data == item) {           /* FINDB step 2: item in first node */
        loc = start;
        start = start-&gt;next;
        free(loc);
        return start;
    }
    locp = start;                        /* SAVE */
    loc = start-&gt;next;                   /* PTR  */
    while (loc != NULL &amp;&amp; loc-&gt;data != item) {
        locp = loc;
        loc = loc-&gt;next;
    }
    if (loc == NULL) {
        printf("%d not in list\n", item);
        return start;
    }
    locp-&gt;next = loc-&gt;next;              /* NEXT[LOCP] := NEXT[LOC] */
    free(loc);                           /* return node to AVAIL    */
    return start;
}
struct node *delete_pos(struct node *start, int pos) {
    struct node *ptr = start, *preptr = NULL;
    int i;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    for (i = 1; i &lt; pos &amp;&amp; ptr != NULL; i++) {
        preptr = ptr;
        ptr = ptr-&gt;next;
    }
    if (ptr == NULL || pos &lt; 1) {
        printf("Invalid position\n");
        return start;
    }
    if (preptr == NULL)                  /* pos == 1 */
        start = ptr-&gt;next;
    else
        preptr-&gt;next = ptr-&gt;next;
    free(ptr);
    return start;
}
struct node *reverse(struct node *start) {
    struct node *prev = NULL, *curr = start, *nxt;
    while (curr != NULL) {
        nxt = curr-&gt;next;               /* 1. save the rest of the list */
        curr-&gt;next = prev;               /* 2. turn this arrow around    */
        prev = curr;                     /* 3. move PREV forward         */
        curr = nxt;                     /* 4. move CURR forward         */
    }
    return prev;                         /* PREV is the new START */
}
struct node *concat(struct node *start1, struct node *start2) {
    struct node *ptr;
    if (start1 == NULL) return start2;
    if (start2 == NULL) return start1;
    ptr = start1;
    while (ptr-&gt;next != NULL)            /* last node of list 1 */
        ptr = ptr-&gt;next;
    ptr-&gt;next = start2;                  /* join */
    return start1;
}

int main(void) {
    struct node *start = NULL, *other = NULL, *loc;
    int ch, item, pos;
    for (;;) {
        printf("\n1 Ins beg 2 Ins end 3 Ins pos 4 Ins sorted 5 Del beg 6 Del end\n"
               "7 Del item 8 Del pos 9 Reverse 10 Concat demo 11 Ins after item 0 Exit\nChoice: ");
        if (scanf("%d", &amp;ch) != 1 || ch == 0) break;
        switch (ch) {
        case 1: printf("Item: "); scanf("%d", &amp;item); start = insert_beg(start, item); break;
        case 2: printf("Item: "); scanf("%d", &amp;item); start = insert_end(start, item); break;
        case 3: printf("Pos and item: "); scanf("%d %d", &amp;pos, &amp;item);
                start = insert_pos(start, pos, item); break;
        case 4: printf("Item: "); scanf("%d", &amp;item); start = insert_sorted(start, item); break;
        case 5: start = delete_beg(start); break;
        case 6: start = delete_end(start); break;
        case 7: printf("Item: "); scanf("%d", &amp;item); start = delete_item(start, item); break;
        case 8: printf("Pos: "); scanf("%d", &amp;pos); start = delete_pos(start, pos); break;
        case 9: start = reverse(start); break;
        case 10: other = insert_end(insert_end(NULL, 100), 200);
                 start = concat(start, other); break;
        case 11: printf("After which item, new item: "); scanf("%d %d", &amp;pos, &amp;item);
                 for (loc = start; loc != NULL &amp;&amp; loc-&gt;data != pos; loc = loc-&gt;next) ;
                 if (loc == NULL) printf("Not found\n"); else insert_after(loc, item);
                 break;
        default: printf("Wrong choice\n");
        }
        display(start);
    }
    return 0;
}</code></pre></details>
<p>The visualiser in lesson m2-3 also does delete-by-value, delete-by-position and reverse step by step; use it to check your dry runs.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">The list is 5 → 10 → 15 → 20 → 25 → 30. Show it after each call: reverse, delete_beg, delete_end, delete_item(15), delete_item(77), delete_pos(2), delete_pos(5).</p>
<p class="sol">Solution</p>
<ol><li>reverse: 30 → 25 → 20 → 15 → 10 → 5.</li>
<li>delete_beg: removes 30. 25 → 20 → 15 → 10 → 5.</li>
<li>delete_end: PREPTR stops at 10, removes 5. 25 → 20 → 15 → 10.</li>
<li>delete_item(15): LOCP = 20, LOC = 15; NEXT[20-node] := 10-node. 25 → 20 → 10.</li>
<li>delete_item(77): LOC = NULL, "77 not in list", no change.</li>
<li>delete_pos(2): PREPTR = 25, PTR = 20. 25 → 10.</li>
<li>delete_pos(5): PTR becomes NULL first: "Invalid position", no change.</li></ol>
<p class="ans">Answer: 25 → 10 → NULL. (These are exactly the outputs of the compiled menu program for that input sequence.)</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Using memory arrays, START = 3 and the list is 3 → 6 → 1 → 0 with DATA[3] = A, DATA[6] = B, DATA[1] = C; AVAIL = 5. Delete B and give START, AVAIL and the changed NEXT values.</p>
<p class="sol">Solution</p>
<ol><li>FINDB: DATA[START] = A ≠ B. SAVE = 3, PTR = 6: DATA[6] = B, so LOC = 6, LOCP = 3.</li>
<li>NEXT[LOCP] := NEXT[LOC]: NEXT[3] := NEXT[6] = 1.</li>
<li>Return node 6: NEXT[6] := AVAIL = 5; AVAIL := 6.</li></ol>
<p class="ans">Answer: START = 3 (unchanged), AVAIL = 6, NEXT[3] = 1, NEXT[6] = 5. List: A → C.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Lists L1 = 25 → 10 and L2 = 100 → 200. Give the result of L1 = concat(L1, L2) followed by L1 = reverse(L1). How many links change in total?</p>
<p class="sol">Solution</p>
<ol><li>concat walks L1 to node 10 and sets its link to 100: 25 → 10 → 100 → 200. One link changed.</li>
<li>reverse turns all 4 links: 200 → 100 → 10 → 25, and START now points to 200. Four links changed plus START.</li></ol>
<p class="ans">Answer: 200 → 100 → 10 → 25; 5 link fields changed in total (1 + 4), plus START (matches the compiled program).</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Your slides give three cases of deletion. Starting from head → 5 → 10 → 20 → 25 → 30 → 40 → NULL, apply Case 1 (delete the first node), Case 2 (delete the last node), then Case 3 to delete the node holding 20, and finally Case 3 for the value 99.</p>
<p class="sol">Solution</p>
<ol><li>Case 1: the list is not empty, so temp = head (node 5); head = head-&gt;next (node 10); free(temp). List: 10 → 20 → 25 → 30 → 40.</li>
<li>Case 2: there is more than one node, so find the second-last node: walk until ptr-&gt;next-&gt;next = NULL, stopping at 30. Free the last node (40) and set 30's next = NULL. List: 10 → 20 → 25 → 30.</li>
<li>Case 3 (20): not empty; 20 is not the first node; traverse temp from head until temp-&gt;next holds 20: temp stops at 10. Set temp-&gt;next = (node 20)-&gt;next, which is node 25; free node 20. List: 10 → 25 → 30.</li>
<li>Case 3 (99): traverse to the end without finding 99, so "return the head as no changes are required".</li></ol>
<p class="ans">Answer: 10 → 25 → 30 → NULL. Case 1 is $O(1)$; Cases 2 and 3 are $O(n)$ because the previous node must be found by walking from head.</p></div>

<h2>9. More deletion jobs asked in exams</h2>
<div class="box def"><p class="t">Definitions</p><ul><li><b>Underflow:</b> a deletion is requested but START = NULL (nothing to delete).</li><li><b>Dangling pointer:</b> a pointer that still holds the address of a node that has been freed; using it is undefined behaviour.</li><li><b>Memory leak:</b> a node that is no longer linked from anywhere but was never freed.</li></ul></div>
<h3>(a) Delete every node that contains ITEM</h3>
<svg viewBox="0 0 470 130" class="fig" role="img" aria-label="Deleting every 7: SAVE stays on 12 while PTR moves; the 7 after 12 is bypassed and freed" style="max-width:470px"><text x="22" y="59" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">START</text><line x1="40" y1="55" x2="47.0" y2="55.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="52.0,55.0 45.0,58.5 45.0,51.5"/><rect x="52" y="40" width="58" height="30" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="90" y1="40" x2="90" y2="70" stroke="currentColor" stroke-width="1.2"/><text x="71.0" y="59.0" fill="currentColor" font-size="12" text-anchor="middle">12</text><circle cx="100" cy="55.0" r="2.5" fill="currentColor"/><rect x="150" y="40" width="58" height="30" rx="3" class="s-red f-red" stroke-width="1.5"/><line x1="188" y1="40" x2="188" y2="70" stroke="currentColor" stroke-width="1.2"/><text x="169.0" y="59.0" fill="currentColor" font-size="12" text-anchor="middle">7</text><circle cx="198" cy="55.0" r="2.5" fill="currentColor"/><rect x="248" y="40" width="58" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="286" y1="40" x2="286" y2="70" stroke="currentColor" stroke-width="1.2"/><text x="267.0" y="59.0" fill="currentColor" font-size="12" text-anchor="middle">33</text><circle cx="296" cy="55.0" r="2.5" fill="currentColor"/><rect x="346" y="40" width="58" height="30" rx="3" class="s-red f-red" stroke-width="1.5"/><line x1="384" y1="40" x2="384" y2="70" stroke="currentColor" stroke-width="1.2"/><text x="365.0" y="59.0" fill="currentColor" font-size="12" text-anchor="middle">7</text><circle cx="394" cy="55.0" r="2.5" fill="currentColor"/><line x1="198" y1="55.0" x2="243.0" y2="55.0" class="s-red" stroke-width="1.2" stroke-dasharray="4 3"/><polygon class="d-red" stroke="none" points="248.0,55.0 241.0,58.5 241.0,51.5"/><line x1="296" y1="55.0" x2="341.0" y2="55.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="346.0,55.0 339.0,58.5 339.0,51.5"/><rect x="146" y="36" width="66" height="38" rx="3" class="s-red" fill="none" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M 100 55.0 C 140 100, 240 100, 252 70" fill="none" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="252.0,70.0 253.3,77.7 246.6,75.7"/><text x="81.0" y="22" class="t-purple" font-size="11" text-anchor="middle" font-weight="bold">SAVE</text><text x="179.0" y="22" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">PTR (freed)</text><text x="200" y="120" class="t-green" font-size="11" text-anchor="middle">NEXT[SAVE] := NEXT[PTR]; free(PTR); PTR := NEXT[SAVE]</text></svg><pre><code>struct node *delete_all(struct node *start, int item) {  /* every node == item */
    struct node *ptr, *save, *temp;
    while (start != NULL &amp;&amp; start-&gt;data == item) {   /* leading matches */
        temp = start;
        start = start-&gt;next;
        free(temp);
    }
    save = start;                    /* save is never a match from here on */
    ptr = (start != NULL) ? start-&gt;next : NULL;
    while (ptr != NULL) {
        if (ptr-&gt;data == item) {
            save-&gt;next = ptr-&gt;next;  /* bypass ptr; save does NOT move */
            free(ptr);
            ptr = save-&gt;next;
        } else {
            save = ptr;
            ptr = ptr-&gt;next;
        }
    }
    return start;
}</code></pre>
<p>Key detail: after a deletion SAVE <b>does not move</b>, because the new NEXT[SAVE] has not been checked yet. On 7 → 7 → 12 → 7 → 33 → 7 → 50 → 7 the compiled function leaves 12 → 33 → 50; on 7 → 7 it leaves the empty list.</p>
<h3>(b) Remove duplicates from a sorted list</h3>
<pre><code>void remove_dups_sorted(struct node *start) {   /* list in ascending order */
    struct node *ptr = start, *temp;
    while (ptr != NULL &amp;&amp; ptr-&gt;next != NULL) {
        if (ptr-&gt;data == ptr-&gt;next-&gt;data) {      /* neighbour is a copy */
            temp = ptr-&gt;next;
            ptr-&gt;next = temp-&gt;next;
            free(temp);                          /* stay on ptr: maybe more copies */
        } else
            ptr = ptr-&gt;next;
    }
}</code></pre>
<p>In a sorted list equal values are neighbours, so one pass suffices: 10 → 10 → 20 → 30 → 30 → 30 → 40 becomes 10 → 20 → 30 → 40 ($O(n)$). An unsorted list needs a nested loop ($O(n^2)$).</p>
<h3>(c) Delete the whole list</h3>
<pre><code>struct node *delete_list(struct node *start) {
    struct node *temp;
    while (start != NULL) {
        temp = start;              /* remember the node            */
        start = start-&gt;next;       /* move on BEFORE freeing it    */
        free(temp);
    }
    return NULL;                   /* caller: start = delete_list(start); */
}</code></pre>
<div class="box warn"><p class="t">Common mistake: free, then move</p><p><code>while (p) { free(p); p = p-&gt;next; }</code> reads <code>p-&gt;next</code> from freed memory. Always save the next address (or move START) first.</p></div>

<h2>10. Reversal: watch the pointers</h2>
<svg viewBox="0 0 470 135" class="fig" role="img" aria-label="Reversal of 10, 20, 30, 40 after two iterations: 20 points to 10 which points to NULL (reversed part, green); CURR is on 30 (amber); 30 and 40 still point forward (blue)" style="max-width:470px"><rect x="40" y="50" width="58" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="78" y1="50" x2="78" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="59.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="81" y1="77" x2="95" y2="53" stroke="currentColor" stroke-width="1.2"/><rect x="124" y="50" width="58" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="162" y1="50" x2="162" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="143.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">20</text><circle cx="172" cy="65.0" r="2.5" fill="currentColor"/><rect x="250" y="50" width="58" height="30" rx="3" class="s-amber f-amber" stroke-width="1.5"/><line x1="288" y1="50" x2="288" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="269.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">30</text><circle cx="298" cy="65.0" r="2.5" fill="currentColor"/><rect x="334" y="50" width="58" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="372" y1="50" x2="372" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="353.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="375" y1="77" x2="389" y2="53" stroke="currentColor" stroke-width="1.2"/><path d="M 172 65.0 C 175 95, 60 100, 69 80" fill="none" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="69.0,80.0 73.8,86.2 66.9,87.6"/><line x1="298" y1="65.0" x2="329.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="334.0,65.0 327.0,68.5 327.0,61.5"/><text x="153.0" y="18" class="t-green" font-size="11" text-anchor="middle" font-weight="bold">PREV</text><line x1="153.0" y1="22" x2="153.0" y2="43.0" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="153.0,48.0 149.5,41.0 156.5,41.0"/><text x="279.0" y="18" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">CURR</text><line x1="279.0" y1="22" x2="279.0" y2="43.0" class="s-amber" stroke-width="1.2"/><polygon class="d-amber" stroke="none" points="279.0,48.0 275.5,41.0 282.5,41.0"/><text x="124" y="122" class="t-green" font-size="11" text-anchor="middle">reversed part: PREV is its first node</text><text x="330" y="122" class="t-blue" font-size="11" text-anchor="middle">not yet visited</text></svg>
<h3>Click through: in-place reversal of 10 → 20 → 30 → 40</h3>
<div class="steps">
<div class="st">Start: PREV = NULL, CURR = 10. Loop while CURR ≠ NULL.</div>
<div class="st">Iteration 1: NXT = 20; NEXT[10] := NULL; PREV = 10; CURR = 20. Reversed part: 10.</div>
<div class="st">Iteration 2: NXT = 30; NEXT[20] := 10; PREV = 20; CURR = 30. Reversed part: 20 → 10.</div>
<div class="st">Iteration 3: NXT = 40; NEXT[30] := 20; PREV = 30; CURR = 40. Reversed part: 30 → 20 → 10.</div>
<div class="st">Iteration 4: NXT = NULL; NEXT[40] := 30; PREV = 40; CURR = NULL: loop ends.</div>
<div class="st">START := PREV = 40. List: 40 → 30 → 20 → 10 → NULL (4 iterations, one per node; output of the compiled trace).</div>
</div>

<h3>Recursive reversal</h3>
<pre><code>struct node *reverse_rec(struct node *head) {
    struct node *rest;
    if (head == NULL || head-&gt;next == NULL)
        return head;                  /* 0 or 1 node: already reversed */
    rest = reverse_rec(head-&gt;next);   /* reverse everything after head  */
    head-&gt;next-&gt;next = head;          /* old second node points back    */
    head-&gt;next = NULL;                /* head becomes the last node     */
    return rest;                      /* new START = old last node      */
}</code></pre>
<p>reverse_rec(10) first reverses 20 → 30 → 40 into 40 → 30 → 20 (rest = 40). Node 10 still points to 20, which is now the last node, so <code>head-&gt;next-&gt;next = head</code> makes 20 point to 10, and <code>head-&gt;next = NULL</code> ends the list. Time $O(n)$, but $O(n)$ stack space, versus $O(1)$ for the iterative version.</p>

<h2>11. Deletion in the array (DATA/NEXT/AVAIL) representation</h2>
<p>Use the m2-3 table: START = 4, AVAIL = 2, list 10 (4) → 20 (1) → 30 (6) → 40 (3), free 2 → 5 → 7 → 8.</p>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Delete 30 and then the first node. Show the changed links, START and the free-storage list.</p>
<p class="sol">Solution</p>
<ol><li>Delete 30: FINDB gives LOC = 6, LOCP = 1. NEXT[LOCP] := NEXT[LOC]: NEXT[1] := 3.</li>
<li>Return row 6 to AVAIL: NEXT[6] := AVAIL = 2; AVAIL := 6. Free list 6 → 2 → 5 → 7 → 8.</li>
<li>Delete first: LOC = START = 4; START := NEXT[4] = 1; NEXT[4] := AVAIL = 6; AVAIL := 4.</li></ol>
<p class="ans">Answer: list 20 (row 1) → 40 (row 3); START = 1; AVAIL = 4 → 6 → 2 → 5 → 7 → 8. A freed row goes to the <b>front</b> of AVAIL (LIFO). (Checked by a program running the same assignments.)</p></div>

<div class="tw"><table><tr><th class="l">Deletion</th><th>Node needed</th><th>Time (START only)</th><th>Special case</th></tr>
<tr><td class="l">First node</td><td>START</td><td class="g">O(1)</td><td class="y">list becomes empty if it had 1 node</td></tr>
<tr><td class="l">Last node</td><td>second-last</td><td class="r">O(n)</td><td class="y">1 node: START := NULL</td></tr>
<tr><td class="l">Node with ITEM</td><td>predecessor (LOCP)</td><td class="y">O(n) search</td><td class="y">ITEM in first node; ITEM absent</td></tr>
<tr><td class="l">Position p</td><td>node p − 1</td><td class="y">O(p)</td><td class="y">p = 1; p &gt; n</td></tr>
<tr><td class="l">All copies of ITEM</td><td>SAVE trails PTR</td><td class="y">O(n)</td><td class="y">leading copies change START</td></tr></table></div>

<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Show answer: why does deleting the last node cost O(n) even with a LAST pointer?</button><div hidden><p>After deleting it, LAST must point to the second-last node, and in a singly linked list the only way to find it is to walk from START. A doubly linked list (m2-6) does it in $O(1)$ using PREV.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: in delete_all, what goes wrong if SAVE moves after every deletion?</button><div hidden><p>Two adjacent copies: on 12 → 7 → 7 → 33, after removing the first 7 SAVE would jump onto the second 7, which is then never tested, and it stays in the list.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: what does reverse() return for an empty list and for one node?</button><div hidden><p>Empty: the loop never runs, PREV = NULL is returned. One node: one iteration sets its NEXT to NULL (already NULL) and returns it. Both are correct without special code.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting that deleting the first node changes START: a function that deletes must return the new START (or take struct node **).</li>
<li>Returning a freed node to the end of AVAIL; FREENODE puts it at the front: NEXT[LOC] := AVAIL, AVAIL := LOC.</li>
<li>Calling <code>free(ptr)</code> and then reading <code>ptr-&gt;next</code> or <code>ptr-&gt;data</code>: use (save) what you need first, free last.</li>
<li>Forgetting the one-node case in delete-last: with a single node there is no PREPTR, and START must become NULL.</li>
<li>Deleting the first node without changing START (the list still "starts" at freed memory).</li>
<li>In reverse, writing <code>curr-&gt;next = prev</code> before saving <code>next = curr-&gt;next</code>: the rest of the list is lost.</li>
<li>Returning <code>start</code> instead of <code>prev</code> from reverse: <code>start</code> is now the last node.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For a 10-mark deletion question: write the algorithm, the C function, one before/after diagram per case, and one line for each special case (empty list, single node, item absent). The special cases usually carry 1 to 2 marks.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Underflow</div><div class="bk">Deleting when START = NULL.</div></div>
<div class="flip"><div class="fr">Delete node LOC with predecessor LOCP</div><div class="bk">NEXT[LOCP] := NEXT[LOC]; then free LOC (NEXT[LOC] := AVAIL; AVAIL := LOC).</div></div>
<div class="flip"><div class="fr">Delete first node</div><div class="bk">LOC := START; START := NEXT[START]; free LOC. O(1).</div></div>
<div class="flip"><div class="fr">Delete last node costs</div><div class="bk">O(n): you need the second-last node.</div></div>
<div class="flip"><div class="fr">Three pointers of in-place reversal</div><div class="bk">PREV, CURR, NXT; at the end START := PREV.</div></div>
<div class="flip"><div class="fr">Body of the reversal loop</div><div class="bk">nxt = curr->next; curr->next = prev; prev = curr; curr = nxt;</div></div>
<div class="flip"><div class="fr">Free a whole list safely</div><div class="bk">Save next (or move START) before free(temp).</div></div>
<div class="flip"><div class="fr">Remove duplicates from a sorted list</div><div class="bk">Compare each node with its neighbour; unlink the neighbour if equal; O(n).</div></div>
</div>

`,
  quiz: [
    {q: 'To delete a node from a singly linked list we need the address of:', o: ['Only the node itself', 'Its predecessor (or START if it is the first node)', 'Its successor only', 'The last node'], a: 1, w: 'The predecessor\'s NEXT must be changed to bypass the node, so a trailing pointer is needed.'},
    {q: 'Which statement deletes the node LOC whose predecessor is LOCP?', o: ['NEXT[LOC] := NEXT[LOCP]', 'NEXT[LOCP] := NEXT[LOC]', 'LOCP := LOC', 'START := LOC'], a: 1, w: 'The predecessor now points to the node after LOC, so LOC is skipped.'},
    {q: 'Time to delete the last node of a singly linked list that has both START and a tail pointer LAST:', o: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], a: 1, w: 'After deletion the new last node is the second-last, which can only be found by walking from START: O(n).'},
    {q: 'In in-place reversal, how many pointer variables (besides START) does the standard algorithm use?', o: ['1', '2', '3', '4'], a: 2, w: 'PREV, CURR and NXT: NXT saves the rest of the list before CURR\'s link is turned around.'},
    {q: 'After reversing 10 -> 20 -> 30, which node does START point to?', o: ['10', '20', '30', 'NULL'], a: 2, w: 'The loop ends with PREV at the old last node, and START := PREV.'},
    {q: 'Concatenation of lists of lengths n1 and n2 (START pointers only) takes:', o: ['O(1)', 'O(n1)', 'O(n2)', 'O(n1 + n2)'], a: 1, w: 'Only the first list is walked to find its last node; the second list is attached as it is.'},
    {q: 'Which is wrong in: ptr = start; start = start->next; free(ptr); printf("%d", ptr->data);', o: ['Nothing', 'ptr is used after free (dangling pointer)', 'start should not change', 'free should be malloc'], a: 1, w: 'The deleted value must be read before free(ptr); after free the memory may be reused.'},
    {q: "In delete_all (remove every node equal to ITEM), after unlinking PTR, SAVE should:", o: ["Move to the freed node", "Stay where it is", "Move two nodes ahead", "Go back to START"], a: 1, w: "The new NEXT[SAVE] has not been checked yet and might also equal ITEM. Moving SAVE would skip it; the freed node must never be used again."},
    {q: "Iterative reversal of 10 → 20 → 30 → 40: after the second iteration, PREV and CURR are:", o: ["PREV = 10, CURR = 20", "PREV = 20, CURR = 30", "PREV = 30, CURR = 40", "PREV = 20, CURR = 10"], a: 1, w: "Iteration 1 ends with (10, 20) and iteration 2 with (20, 30); the reversed part is 20 → 10."},
    {q: "What is wrong with: while (p != NULL) { free(p); p = p->next; }", o: ["Nothing", "p->next is read after p is freed", "It frees only the first node", "It never terminates"], a: 1, w: "After free(p) the node's memory is no longer valid, so reading p->next is undefined behaviour. Save the next address first."},
    {q: "Array representation: AVAIL = 2, and row 6 is deleted from the list. After FREENODE, AVAIL and NEXT[6] are:", o: ["AVAIL = 6, NEXT[6] = 2", "AVAIL = 2, NEXT[6] = 6", "AVAIL = 6, NEXT[6] = 0", "AVAIL = 2, NEXT[2] = 6"], a: 0, w: "FREENODE puts the row at the front of the free list: NEXT[6] := AVAIL (2), AVAIL := 6."},
    {q: "Removing duplicates from a SORTED singly linked list of n nodes takes:", o: ["O(1)", "O(n)", "O(n log n)", "O(n²)"], a: 1, w: "Equal values are adjacent, so one pass comparing each node with its successor is enough. O(n²) is the unsorted case."},
    {q: "The recursive reversal reverse_rec uses extra space:", o: ["O(1)", "O(log n)", "O(n) for the call stack", "O(n²)"], a: 2, w: "One recursive call is active for each node until the base case, so the stack holds n frames. The iterative version needs only three pointers."}
  ],
  exam: [
    {q: 'Write algorithms and C functions to delete (a) the first node, (b) the last node and (c) the node containing a given ITEM from a singly linked list. Draw diagrams and state complexities. (10 marks)', m: 10, ans: String.raw`<p><b>(a) First node:</b> if START = NULL underflow; PTR := START; START := NEXT[START]; NEXT[PTR] := AVAIL; AVAIL := PTR.</p>
<pre><code>struct node *delete_beg(struct node *start) {
    struct node *ptr;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    ptr = start;                         /* remember the first node */
    start = start-&gt;next;                 /* START := NEXT[START]    */
    printf("Deleted %d\n", ptr-&gt;data);
    free(ptr);                           /* return node to AVAIL    */
    return start;
}</code></pre>
<p><b>(b) Last node:</b> if one node, START := NULL. Else PREPTR := START, PTR := NEXT[START]; while NEXT[PTR] ≠ NULL: PREPTR := PTR, PTR := NEXT[PTR]; NEXT[PREPTR] := NULL; return PTR to AVAIL.</p>
<pre><code>struct node *delete_end(struct node *start) {
    struct node *ptr, *preptr;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (start-&gt;next == NULL) {           /* only one node */
        printf("Deleted %d\n", start-&gt;data);
        free(start);
        return NULL;
    }
    preptr = start;
    ptr = start-&gt;next;
    while (ptr-&gt;next != NULL) {          /* PTR reaches last, PREPTR second-last */
        preptr = ptr;
        ptr = ptr-&gt;next;
    }
    preptr-&gt;next = NULL;                 /* second-last becomes last */
    printf("Deleted %d\n", ptr-&gt;data);
    free(ptr);
    return start;
}</code></pre>
<p><b>(c) Given ITEM:</b> FINDB gives LOC and LOCP; if LOC = NULL "not found"; if LOCP = NULL then START := NEXT[START] else NEXT[LOCP] := NEXT[LOC]; return LOC to AVAIL.</p>
<pre><code>struct node *delete_item(struct node *start, int item) {
    struct node *loc, *locp;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (start-&gt;data == item) {           /* FINDB step 2: item in first node */
        loc = start;
        start = start-&gt;next;
        free(loc);
        return start;
    }
    locp = start;                        /* SAVE */
    loc = start-&gt;next;                   /* PTR  */
    while (loc != NULL &amp;&amp; loc-&gt;data != item) {
        locp = loc;
        loc = loc-&gt;next;
    }
    if (loc == NULL) {
        printf("%d not in list\n", item);
        return start;
    }
    locp-&gt;next = loc-&gt;next;              /* NEXT[LOCP] := NEXT[LOC] */
    free(loc);                           /* return node to AVAIL    */
    return start;
}</code></pre>
<p><b>Complexities:</b> first $O(1)$; last $O(n)$; given item $O(n)$. Diagrams: show the bypass arrow from LOCP to the node after LOC and the freed node.</p>`},
    {q: 'Write an algorithm and a C function to reverse a singly linked list in place. Trace it on 10 → 20 → 30 → 40 showing PREV, CURR and NXT after each iteration. (8 marks)', m: 8, ans: String.raw`<pre><code>1. PREV := NULL, CURR := START.
2. Repeat while CURR ≠ NULL:
       NXT := NEXT[CURR]; NEXT[CURR] := PREV; PREV := CURR; CURR := NXT.
3. START := PREV.  4. Exit.</code></pre>
<pre><code>struct node *reverse(struct node *start) {
    struct node *prev = NULL, *curr = start, *nxt;
    while (curr != NULL) {
        nxt = curr-&gt;next;               /* 1. save the rest of the list */
        curr-&gt;next = prev;               /* 2. turn this arrow around    */
        prev = curr;                     /* 3. move PREV forward         */
        curr = nxt;                     /* 4. move CURR forward         */
    }
    return prev;                         /* PREV is the new START */
}</code></pre>
<div class="tw"><table><tr><th>Iteration</th><th>NXT</th><th>link of CURR becomes</th><th>PREV</th><th>CURR</th></tr>
<tr><td>0</td><td>–</td><td>–</td><td>NULL</td><td>10</td></tr>
<tr><td>1</td><td>20</td><td>NULL</td><td>10</td><td>20</td></tr>
<tr><td>2</td><td>30</td><td>10</td><td>20</td><td>30</td></tr>
<tr><td>3</td><td>40</td><td>20</td><td>30</td><td>40</td></tr>
<tr><td>4</td><td>NULL</td><td>30</td><td>40</td><td>NULL</td></tr></table></div>
<p>START := PREV = 40. Result 40 → 30 → 20 → 10 → NULL. $O(n)$ time, $O(1)$ space.</p>`},
    {q: 'Write a C function to concatenate two singly linked lists. What is its complexity, and how can it be made O(1)? (5 marks)', m: 5, ans: String.raw`<pre><code>struct node *concat(struct node *start1, struct node *start2) {
    struct node *ptr;
    if (start1 == NULL) return start2;
    if (start2 == NULL) return start1;
    ptr = start1;
    while (ptr-&gt;next != NULL)            /* last node of list 1 */
        ptr = ptr-&gt;next;
    ptr-&gt;next = start2;                  /* join */
    return start1;
}</code></pre>
<p>It walks the first list to its last node and stores START2 in that node's link: $O(n_1)$. It is $O(1)$ if a tail pointer for list 1 is kept (NEXT[LAST1] := START2), or if both lists are circular and accessed through their last nodes: swap the two last nodes' links.</p>`},
    {q: 'A singly linked list holds 12 → 7 → 33 → 7 → 50. Show the list after: delete_item(7), delete_end, insert_beg(4), delete_pos(3), reverse. (5 marks)', m: 5, ans: String.raw`<ol><li>delete_item(7): only the first 7 is removed: 12 → 33 → 7 → 50.</li><li>delete_end: 12 → 33 → 7.</li><li>insert_beg(4): 4 → 12 → 33 → 7.</li><li>delete_pos(3): removes 33: 4 → 12 → 7.</li><li>reverse: 7 → 12 → 4.</li></ol><p>Final list: START → 7 → 12 → 4 → NULL.</p>`},
    {q: "Write a C function that deletes every occurrence of ITEM from a singly linked list and returns the new START. Explain why the trailing pointer does not advance after a deletion. Trace it for ITEM = 7 on 7 → 7 → 12 → 7 → 33 → 7 → 50 → 7. (8 marks)", m: 8, ans: "<pre><code>struct node *delete_all(struct node *start, int item) {  /* every node == item */\n    struct node *ptr, *save, *temp;\n    while (start != NULL &amp;&amp; start-&gt;data == item) {   /* leading matches */\n        temp = start;\n        start = start-&gt;next;\n        free(temp);\n    }\n    save = start;                    /* save is never a match from here on */\n    ptr = (start != NULL) ? start-&gt;next : NULL;\n    while (ptr != NULL) {\n        if (ptr-&gt;data == item) {\n            save-&gt;next = ptr-&gt;next;  /* bypass ptr; save does NOT move */\n            free(ptr);\n            ptr = save-&gt;next;\n        } else {\n            save = ptr;\n            ptr = ptr-&gt;next;\n        }\n    }\n    return start;\n}</code></pre><p><b>Why SAVE stays:</b> after NEXT[SAVE] := NEXT[PTR], the node now following SAVE has not been examined; if SAVE moved, two adjacent copies would leave the second one in the list.</p>\n<p><b>Trace:</b> leading loop frees the two 7s, START = 12. SAVE = 12, PTR = 7: match, 12 → 33, free. PTR = 33: SAVE = 33. PTR = 7: match, 33 → 50, free. PTR = 50: SAVE = 50. PTR = 7: match, 50 → NULL, free. PTR = NULL: stop. Result <b>12 → 33 → 50</b> (output of the compiled program).</p>\n<p>Marks: leading-copies loop 2, main loop 3, explanation 1, trace 2. Time $O(n)$.</p>"},
    {q: "Write (a) an iterative and (b) a recursive C function to reverse a singly linked list. Trace (a) on 10 → 20 → 30 → 40, giving PREV, CURR and NXT after each iteration, and compare the two versions. (10 marks)", m: 10, ans: "<pre><code>struct node *reverse(struct node *start) {\n    struct node *prev = NULL, *curr = start, *nxt;\n    while (curr != NULL) {\n        nxt = curr-&gt;next;     /* save the rest      */\n        curr-&gt;next = prev;    /* turn the link back */\n        prev = curr;\n        curr = nxt;\n    }\n    return prev;              /* new START          */\n}</code></pre><pre><code>struct node *reverse_rec(struct node *head) {\n    struct node *rest;\n    if (head == NULL || head-&gt;next == NULL)\n        return head;                  /* 0 or 1 node: already reversed */\n    rest = reverse_rec(head-&gt;next);   /* reverse everything after head  */\n    head-&gt;next-&gt;next = head;          /* old second node points back    */\n    head-&gt;next = NULL;                /* head becomes the last node     */\n    return rest;                      /* new START = old last node      */\n}</code></pre><div class=\"tw\"><table><tr><th>Iteration</th><th>NXT</th><th>link changed</th><th>PREV</th><th>CURR</th></tr>\n<tr><td>1</td><td>20</td><td>10 → NULL</td><td>10</td><td>20</td></tr>\n<tr><td>2</td><td>30</td><td>20 → 10</td><td>20</td><td>30</td></tr>\n<tr><td>3</td><td>40</td><td>30 → 20</td><td>30</td><td>40</td></tr>\n<tr><td>4</td><td>NULL</td><td>40 → 30</td><td>40</td><td>NULL</td></tr></table></div>\n<p>Result: START = 40: 40 → 30 → 20 → 10.</p>\n<p><b>Comparison:</b> both $O(n)$ time; iterative uses $O(1)$ extra space, recursive $O(n)$ stack space and can overflow the stack on a very long list; the recursive version is shorter to write.</p>\n<p>Marks: (a) 3, (b) 3, trace table 3, comparison 1.</p>"},
    {q: "A list is stored in arrays: rows 1 to 8, DATA = [20, –, 40, 10, –, 30, –, –], NEXT = [6, 5, 0, 1, 7, 3, 8, 0], START = 4, AVAIL = 2. Delete 30, then delete the first node. Show the assignments, the final START, the list and the free-storage list. (5 marks)", m: 5, ans: "<p><b>Delete 30:</b> LOC = 6, LOCP = 1 (node 20). NEXT[1] := NEXT[6] = 3. FREENODE: NEXT[6] := AVAIL = 2; AVAIL := 6.</p>\n<p><b>Delete first:</b> LOC := START = 4; START := NEXT[4] = 1. NEXT[4] := AVAIL = 6; AVAIL := 4.</p>\n<p><b>Final:</b> START = 1: 20 (row 1) → 40 (row 3) → 0. AVAIL = 4 → 6 → 2 → 5 → 7 → 8 → 0.</p>\n<p>Marks: each deletion 2, final state 1.</p>"}
  ]
});

COURSE.lessons.push({
  id: 'm2-5',
  mod: 2,
  title: 'Header linked lists and circular linked lists',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Two small changes to the plain list remove many special cases: a dummy header node in front (so every real node has a predecessor), and a last node that points back to the start (so there is no NULL and every node can reach every other).</p>

<h2>1. Header linked lists</h2>
<div class="box def"><p class="t">Key idea: header list</p>
<p>A <b>header linked list</b> always contains a special node, the <b>header node</b>, at the beginning. START points to the header, not to the first data node; the first real node is NEXT[START]. The header's DATA field is unused or holds summary information (the number of nodes, the largest value, a list name).</p>
<ul>
<li><b>Grounded header list:</b> the last node's NEXT is NULL. Empty when NEXT[START] = NULL.</li>
<li><b>Circular header list:</b> the last node's NEXT points back to the header. Empty when NEXT[START] = START.</li>
</ul></div>
<svg viewBox="0 0 298 170" class="fig" role="img" aria-label="Grounded header list: header, 10, 20, last link NULL. Circular header list: last node 20 links back to the header" style="max-width:298px"><text x="4" y="13" fill="currentColor" font-size="12">Grounded header list</text><text x="6" y="43" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="39" x2="58.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,39 54.5,42.5 54.5,35.5"/><rect x="61.5" y="24" width="34.5" height="30" fill="currentColor" fill-opacity="0.12" stroke="none"/><rect x="61.5" y="24" width="54.5" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="78.8" y="43" fill="currentColor" font-size="12" text-anchor="middle">hdr</text><line x1="96" y1="24" x2="96" y2="54" stroke="currentColor"/><circle cx="106" cy="39" r="2.5" fill="currentColor"/><line x1="106" y1="39" x2="147" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="150,39 143,42.5 143,35.5"/><rect x="150" y="24" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="163.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="177" y1="24" x2="177" y2="54" stroke="currentColor"/><circle cx="187" cy="39" r="2.5" fill="currentColor"/><line x1="187" y1="39" x2="228" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="231,39 224,42.5 224,35.5"/><rect x="231" y="24" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="244.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="258" y1="24" x2="258" y2="54" stroke="currentColor"/><line x1="261" y1="51" x2="275" y2="27" stroke="currentColor"/><text x="4" y="81" fill="currentColor" font-size="12">Circular header list (most used)</text><text x="6" y="111" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="107" x2="58.5" y2="107" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,107 54.5,110.5 54.5,103.5"/><rect x="61.5" y="92" width="34.5" height="30" fill="currentColor" fill-opacity="0.12" stroke="none"/><rect x="61.5" y="92" width="54.5" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="78.8" y="111" fill="currentColor" font-size="12" text-anchor="middle">hdr</text><line x1="96" y1="92" x2="96" y2="122" stroke="currentColor"/><circle cx="106" cy="107" r="2.5" fill="currentColor"/><line x1="106" y1="107" x2="147" y2="107" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="150,107 143,110.5 143,103.5"/><rect x="150" y="92" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="163.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="177" y1="92" x2="177" y2="122" stroke="currentColor"/><circle cx="187" cy="107" r="2.5" fill="currentColor"/><line x1="187" y1="107" x2="228" y2="107" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="231,107 224,110.5 224,103.5"/><rect x="231" y="92" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="244.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="258" y1="92" x2="258" y2="122" stroke="currentColor"/><circle cx="268" cy="107" r="2.5" fill="currentColor"/><path d="M268 122 C268 150 78.8 150 78.8 126" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="78.8,122 82.2,129 75.2,129"/></svg>
<p>The circular header list is used more often because (1) the NULL pointer is never used, so every NEXT holds a valid address, and (2) every ordinary node has a predecessor (the first node's predecessor is the header), so inserting or deleting at the front needs no "if START" special case. The header is never deleted.</p>

<h3>Traversing and searching a circular header list</h3>
<pre><code>Algorithm 5.11 (Traversing a circular header list) (Lipschutz)
1. Set PTR := NEXT[START].              [Initialises the pointer PTR]
2. Repeat Steps 3 and 4 while PTR ≠ START:
3.     Apply PROCESS to DATA[PTR].
4.     Set PTR := NEXT[PTR].            [PTR now points to the next node]
   [End of Step 2 loop]
5. Exit.

SRCHHL(DATA, NEXT, START, ITEM, LOC)
1. Set PTR := NEXT[START].
2. Repeat while PTR ≠ START and DATA[PTR] ≠ ITEM:
       Set PTR := NEXT[PTR].
3. If PTR ≠ START, then: Set LOC := PTR.
   Else: Set LOC := NULL.               [back at the header: not found]
4. Exit.</code></pre>
<p>Compare with the plain list: the stopping test is "PTR ≠ START" instead of "PTR ≠ NULL", and PTR starts at NEXT[START]. A neat trick: store ITEM in DATA[START] before searching (a <b>sentinel</b>); then the loop needs only the test DATA[PTR] ≠ ITEM, because it is sure to stop at the header at the latest.</p>
<pre><code>/* Header list: HEAD is a dummy node that is never deleted.
   The first real node is HEAD-&gt;next. */
struct node *create_header(void) {
    struct node *head = getnode(0);      /* data of header can hold a count */
    head-&gt;next = head;                   /* empty circular header list */
    return head;
}

void hdisplay(struct node *head) {      /* Lipschutz Algorithm 5.11 */
    struct node *ptr = head-&gt;next;       /* PTR := NEXT[START]           */
    while (ptr != head) {                /* while PTR != START           */
        printf("%d ", ptr-&gt;data);
        ptr = ptr-&gt;next;
    }
    printf("\n");
}

void hinsert_beg(struct node *head, int item) {  /* no special case! */
    struct node *newp = getnode(item);
    newp-&gt;next = head-&gt;next;
    head-&gt;next = newp;
    head-&gt;data++;                        /* header keeps the node count */
}</code></pre>
<p>hinsert_beg has no "empty list" branch: with an empty list head-&gt;next is head itself, and the same two statements build a one-node circle. The header's data field is used as a node counter, a common exam variant.</p>

<h2>2. Circular singly linked lists</h2>
<p>In a <b>circular linked list</b> the NEXT of the last node holds the address of the first node instead of NULL. There is no "end"; you know you have gone round once when you are back where you started.</p>
<svg viewBox="0 0 290 84" class="fig" role="img" aria-label="Circular list 10, 20, 30; the last node links back to 10" style="max-width:290px"><text x="6" y="25" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="21" x2="58.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,21 54.5,24.5 54.5,17.5"/><rect x="61.5" y="6" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="25" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="6" x2="88.5" y2="36" stroke="currentColor"/><circle cx="98.5" cy="21" r="2.5" fill="currentColor"/><line x1="98.5" y1="21" x2="139.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,21 135.5,24.5 135.5,17.5"/><rect x="142.5" y="6" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="25" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="6" x2="169.5" y2="36" stroke="currentColor"/><circle cx="179.5" cy="21" r="2.5" fill="currentColor"/><line x1="179.5" y1="21" x2="220.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,21 216.5,24.5 216.5,17.5"/><rect x="223.5" y="6" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="25" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="6" x2="250.5" y2="36" stroke="currentColor"/><circle cx="260.5" cy="21" r="2.5" fill="currentColor"/><path d="M260.5 36 C260.5 64 75 64 75 40" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="75,36 78.5,43 71.5,43"/></svg>
<div class="box formula"><p class="t">Key idea: tests in a circular list (with START, no header)</p>
<ul>
<li>Empty: START = NULL. One node: NEXT[START] = START.</li>
<li>PTR is the last node when NEXT[PTR] = START.</li>
<li>Traversal must visit START once and stop when it comes back: use a do-while (test at the bottom).</li>
<li>If a pointer LAST to the last node is kept instead of START, the first node is NEXT[LAST], so both ends are reachable in $O(1)$.</li>
</ul></div>

<h3>Traversal</h3>
<pre><code>Algorithm CTRAVERSE(DATA, NEXT, START)
1. If START = NULL, then: Write: EMPTY, and Exit.
2. Set PTR := START.
3. Repeat
       Apply PROCESS to DATA[PTR] and set PTR := NEXT[PTR]
   until PTR = START.
4. Exit.</code></pre>
<pre><code>void cdisplay(struct node *start) {
    struct node *ptr = start;
    if (start == NULL) { printf("List is empty\n"); return; }
    do {                                 /* visit START at least once */
        printf("%d ", ptr-&gt;data);
        ptr = ptr-&gt;next;
    } while (ptr != start);              /* stop when we are back at START */
    printf("\n");
}</code></pre>
<p>A plain <code>while (ptr != start)</code> loop would not run at all, because PTR starts equal to START.</p>

<h3>Insertion at the beginning</h3>
<svg viewBox="0 0 370 292" class="fig" role="img" aria-label="Before: circle 10, 20, 30. After: new node 5 at front, START points to it and 30 now links to 5" style="max-width:370px"><text x="4" y="13" class="t-mute" font-size="12">Before: PTR walks to the last node</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><circle cx="260.5" cy="81" r="2.5" fill="currentColor"/><path d="M260.5 96 C260.5 124 75 124 75 100" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="75,96 78.5,103 71.5,103"/><text x="247" y="32" fill="currentColor" font-size="11" text-anchor="middle">PTR (last)</text><line x1="247" y1="36" x2="247" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,65 243.5,58 250.5,58"/><text x="4" y="161" class="t-mute" font-size="12">After inserting 5</text><text x="6" y="233" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="229" x2="58.5" y2="229" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="61.5,229 54.5,232.5 54.5,225.5"/><rect x="61.5" y="214" width="46" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="74.5" y="233" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="87.5" y1="214" x2="87.5" y2="244" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><circle cx="97.5" cy="229" r="2.5" fill="currentColor"/><line x1="97.5" y1="229" x2="138.5" y2="229" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="141.5,229 134.5,232.5 134.5,225.5"/><text x="84.5" y="180" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NEW</text><line x1="84.5" y1="184" x2="84.5" y2="210" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="84.5,213 81,206 88,206"/><rect x="141.5" y="214" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="155" y="233" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="168.5" y1="214" x2="168.5" y2="244" stroke="currentColor"/><circle cx="178.5" cy="229" r="2.5" fill="currentColor"/><line x1="178.5" y1="229" x2="219.5" y2="229" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="222.5,229 215.5,232.5 215.5,225.5"/><rect x="222.5" y="214" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="236" y="233" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="249.5" y1="214" x2="249.5" y2="244" stroke="currentColor"/><circle cx="259.5" cy="229" r="2.5" fill="currentColor"/><line x1="259.5" y1="229" x2="300.5" y2="229" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="303.5,229 296.5,232.5 296.5,225.5"/><rect x="303.5" y="214" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="317" y="233" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="330.5" y1="214" x2="330.5" y2="244" stroke="currentColor"/><circle cx="340.5" cy="229" r="2.5" fill="currentColor"/><path d="M340.5 244 C340.5 278 74.5 278 74.5 248" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="74.5,244 78,251 71,251"/><text x="327" y="180" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="327" y1="184" x2="327" y2="210" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="327,213 323.5,206 330.5,206"/></svg>
<pre><code>Algorithm CINSFIRST(DATA, NEXT, START, AVAIL, ITEM)
1. If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. Set NEW := AVAIL, AVAIL := NEXT[AVAIL] and DATA[NEW] := ITEM.
3. If START = NULL, then:               [first node points to itself]
       Set NEXT[NEW] := NEW and START := NEW, and Exit.
4. Set PTR := START.
5. Repeat while NEXT[PTR] ≠ START:     [find the last node]
       Set PTR := NEXT[PTR].
6. Set NEXT[NEW] := START.
7. Set NEXT[PTR] := NEW.                [last node points to the new first node]
8. Set START := NEW.
9. Exit.</code></pre>
<pre><code>struct node *cinsert_beg(struct node *start, int item) {
    struct node *newp = getnode(item), *last;
    if (start == NULL) {                 /* first node points to itself */
        newp-&gt;next = newp;
        return newp;
    }
    last = start;
    while (last-&gt;next != start)          /* find the LAST node */
        last = last-&gt;next;
    newp-&gt;next = start;
    last-&gt;next = newp;                   /* last now points to new first */
    return newp;                         /* START := NEW */
}</code></pre>
<p><b>Complexity:</b> $O(n)$ with only START, because the last node's link must change. With a LAST pointer it is $O(1)$: <code>newp-&gt;next = last-&gt;next; last-&gt;next = newp;</code>.</p>

<h3>Insertion at the end</h3>
<p>Identical walk; the only difference is that START does not move. The new node becomes the last one and points back to START.</p>
<pre><code>Algorithm CINSEND(DATA, NEXT, START, AVAIL, ITEM)
1-3. As in CINSFIRST (overflow check, new node, empty-list case).
4. Set PTR := START; Repeat while NEXT[PTR] ≠ START: Set PTR := NEXT[PTR].
5. Set NEXT[PTR] := NEW and NEXT[NEW] := START.
6. Exit.</code></pre>
<pre><code>struct node *cinsert_end(struct node *start, int item) {
    struct node *newp = getnode(item), *last;
    if (start == NULL) {
        newp-&gt;next = newp;
        return newp;
    }
    last = start;
    while (last-&gt;next != start)
        last = last-&gt;next;
    last-&gt;next = newp;
    newp-&gt;next = start;                  /* new last points back to START */
    return start;                        /* START unchanged */
}</code></pre>
<p>Interesting fact: with a LAST pointer, insert-at-end = insert-at-front followed by <code>last = newp</code>, since in a circle "after the last node" and "before the first node" are the same place.</p>

<h3>Deletion at the beginning</h3>
<svg viewBox="0 0 434 292" class="fig" role="img" aria-label="Delete first node 10 of circle 10, 20, 30: START moves to 20 and 30 links to 20" style="max-width:434px"><text x="4" y="13" class="t-mute" font-size="12">Before</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><text x="85" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="85" y1="36" x2="85" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="85,65 81.5,58 88.5,58"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><circle cx="260.5" cy="81" r="2.5" fill="currentColor"/><path d="M260.5 96 C260.5 124 75 124 75 100" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="75,96 78.5,103 71.5,103"/><text x="247" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LAST</text><line x1="247" y1="36" x2="247" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,65 243.5,58 250.5,58"/><text x="4" y="161" class="t-mute" font-size="12">After: START := NEXT[START]; NEXT[LAST] := START; free old first</text><text x="6" y="233" class="t-amber" font-weight="bold" font-size="12">START</text><path d="M24 218 C24 174 152.5 170 152.5 210" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="152.5,214 149,207 156,207"/><rect x="61.5" y="214" width="47" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="75" y="233" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="88.5" y1="214" x2="88.5" y2="244" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="61.5" y1="248" x2="108.5" y2="210" stroke="currentColor"/><line x1="91.5" y1="241" x2="105.5" y2="217" stroke="currentColor"/><text x="85" y="180" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="85" y1="184" x2="85" y2="210" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="85,213 81.5,206 88.5,206"/><rect x="142.5" y="214" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="233" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="169.5" y1="214" x2="169.5" y2="244" stroke="currentColor"/><circle cx="179.5" cy="229" r="2.5" fill="currentColor"/><line x1="179.5" y1="229" x2="220.5" y2="229" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,229 216.5,232.5 216.5,225.5"/><rect x="223.5" y="214" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="233" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="250.5" y1="214" x2="250.5" y2="244" stroke="currentColor"/><circle cx="260.5" cy="229" r="2.5" fill="currentColor"/><path d="M260.5 244 C260.5 266 156 266 156 248" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="156,244 159.5,251 152.5,251"/><text x="247" y="180" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LAST</text><line x1="247" y1="184" x2="247" y2="210" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,213 243.5,206 250.5,206"/></svg>
<pre><code>Algorithm CDELFIRST(DATA, NEXT, START, AVAIL)
1. If START = NULL, then: Write: UNDERFLOW, and Exit.
2. If NEXT[START] = START, then:        [only one node]
       Set PTR := START, START := NULL, and go to Step 6.
3. Set LAST := START; Repeat while NEXT[LAST] ≠ START: Set LAST := NEXT[LAST].
4. Set PTR := START and START := NEXT[START].
5. Set NEXT[LAST] := START.             [close the circle again]
6. Set NEXT[PTR] := AVAIL and AVAIL := PTR.
7. Exit.</code></pre>
<pre><code>struct node *cdelete_beg(struct node *start) {
    struct node *last, *ptr;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (start-&gt;next == start) {          /* only one node */
        free(start);
        return NULL;
    }
    last = start;
    while (last-&gt;next != start)
        last = last-&gt;next;
    ptr = start;
    start = start-&gt;next;                 /* second node becomes START */
    last-&gt;next = start;                  /* keep the circle closed    */
    free(ptr);
    return start;
}</code></pre>

<h3>Deletion at the end</h3>
<pre><code>Algorithm CDELLAST(DATA, NEXT, START, AVAIL)
1. If START = NULL, then: Write: UNDERFLOW, and Exit.
2. If NEXT[START] = START, then: Set PTR := START, START := NULL, go to Step 5.
3. Set PREPTR := START and PTR := NEXT[START].
   Repeat while NEXT[PTR] ≠ START: Set PREPTR := PTR and PTR := NEXT[PTR].
4. Set NEXT[PREPTR] := START.           [second-last now points to the first]
5. Set NEXT[PTR] := AVAIL and AVAIL := PTR.
6. Exit.</code></pre>
<pre><code>struct node *cdelete_end(struct node *start) {
    struct node *ptr, *preptr;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (start-&gt;next == start) {
        free(start);
        return NULL;
    }
    preptr = start;
    ptr = start-&gt;next;
    while (ptr-&gt;next != start) {         /* PTR -&gt; last, PREPTR -&gt; second-last */
        preptr = ptr;
        ptr = ptr-&gt;next;
    }
    preptr-&gt;next = start;
    free(ptr);
    return start;
}</code></pre>
<p>All four operations are $O(n)$ with START only. The walk to the last node is the price of the circle when you keep the wrong pointer; keep LAST and insertion at both ends and deletion at the front become $O(1)$ (deleting the last node still needs the second-last: $O(n)$).</p>

<h3>Insertion after a given position and deletion of a given node (START version)</h3>
<p>The slides show the two end cases; an exam may also ask for the middle cases. They are the singly-list algorithms with one change: the walk stops when it comes back to START instead of at NULL.</p>
<pre><code>Algorithm CINSPOS(START, ITEM, POS)      [new node becomes node number POS]
1. If POS = 1 or START = NULL, then: use CINSFIRST and Exit.
2. Set PTR := START and I := 1.
3. Repeat while I &lt; POS - 1:            [stop at node POS-1]
       Set PTR := NEXT[PTR] and I := I + 1.
       If PTR = START, then: Write: INVALID POSITION, and Exit.
4. NEW := getnode(); DATA[NEW] := ITEM.
5. Set NEXT[NEW] := NEXT[PTR] and NEXT[PTR] := NEW.
6. Exit.                                 [if PTR was the last node, NEW is now last
                                          and already points to START]

Algorithm CDELITEM(START, ITEM)
1. If START = NULL, then: Write: UNDERFLOW, and Exit.
2. If DATA[START] = ITEM, then: use CDELFIRST and Exit.
3. Set PREPTR := START and PTR := NEXT[START].
4. Repeat while PTR ≠ START and DATA[PTR] ≠ ITEM:
       Set PREPTR := PTR and PTR := NEXT[PTR].
5. If PTR = START, then: Write: NOT FOUND, and Exit.
6. Set NEXT[PREPTR] := NEXT[PTR] and free PTR.
7. Exit.</code></pre>

<h3>Counting and searching</h3>
<p>Both are a do-while traversal: count every node visited, or stop when DATA[PTR] = ITEM. If the walk arrives back at START the item is absent. Both are $O(n)$.</p>

<h3>The same list kept with a LAST pointer (complete program)</h3>
<p>Keeping a pointer to the <b>last</b> node is the usual textbook improvement: the first node is <code>last-&gt;next</code>, so insertion at both ends and deletion at the front need no walk. This complete program was compiled with gcc and its output is shown below it.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int data;
    struct node *next;
};

struct node *getnode(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
    newp-&gt;data = item;
    newp-&gt;next = NULL;
    return newp;
}

/* first node = last-&gt;next; empty list: last == NULL */
void cl_display(struct node *last) {
    struct node *ptr;
    if (last == NULL) { printf("List is empty\n"); return; }
    ptr = last-&gt;next;                     /* start at the first node */
    do {
        printf("%d -&gt; ", ptr-&gt;data);
        ptr = ptr-&gt;next;
    } while (ptr != last-&gt;next);
    printf("(back to %d)\n", last-&gt;next-&gt;data);
}

struct node *cl_insert_beg(struct node *last, int item) {
    struct node *newp = getnode(item);
    if (last == NULL) { newp-&gt;next = newp; return newp; }
    newp-&gt;next = last-&gt;next;              /* new node points to old first */
    last-&gt;next = newp;                    /* last points to new first     */
    return last;                          /* LAST unchanged               */
}

struct node *cl_insert_end(struct node *last, int item) {
    struct node *newp = getnode(item);
    if (last == NULL) { newp-&gt;next = newp; return newp; }
    newp-&gt;next = last-&gt;next;
    last-&gt;next = newp;
    return newp;                          /* the new node is the new LAST */
}

/* insert so that the new node becomes position pos (1 = first) */
struct node *cl_insert_pos(struct node *last, int item, int pos) {
    struct node *ptr, *newp;
    int i;
    if (pos == 1 || last == NULL) return cl_insert_beg(last, item);
    ptr = last-&gt;next;                     /* node 1 */
    for (i = 1; i &lt; pos - 1; i++) {       /* stop at node pos-1 */
        ptr = ptr-&gt;next;
        if (ptr == last-&gt;next) { printf("Invalid position\n"); return last; }
    }
    newp = getnode(item);
    newp-&gt;next = ptr-&gt;next;
    ptr-&gt;next = newp;
    if (ptr == last) last = newp;         /* inserted after the last node */
    return last;
}

struct node *cl_delete_beg(struct node *last) {
    struct node *first;
    if (last == NULL) { printf("UNDERFLOW\n"); return NULL; }
    first = last-&gt;next;
    if (first == last) { free(first); return NULL; }   /* only node */
    last-&gt;next = first-&gt;next;
    free(first);
    return last;
}

struct node *cl_delete_end(struct node *last) {
    struct node *ptr;
    if (last == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (last-&gt;next == last) { free(last); return NULL; }
    ptr = last-&gt;next;
    while (ptr-&gt;next != last)             /* find second-last */
        ptr = ptr-&gt;next;
    ptr-&gt;next = last-&gt;next;               /* second-last points to first */
    free(last);
    return ptr;                           /* second-last is the new LAST */
}

/* delete the first node holding item */
struct node *cl_delete_item(struct node *last, int item) {
    struct node *prev, *ptr;
    if (last == NULL) { printf("UNDERFLOW\n"); return NULL; }
    prev = last;
    ptr = last-&gt;next;
    do {
        if (ptr-&gt;data == item) {
            if (ptr == prev) { free(ptr); return NULL; }  /* only node */
            prev-&gt;next = ptr-&gt;next;
            if (ptr == last) last = prev;
            free(ptr);
            return last;
        }
        prev = ptr;
        ptr = ptr-&gt;next;
    } while (ptr != last-&gt;next);
    printf("%d not found\n", item);
    return last;
}

int cl_count(struct node *last) {
    struct node *ptr;
    int c = 0;
    if (last == NULL) return 0;
    ptr = last-&gt;next;
    do { c++; ptr = ptr-&gt;next; } while (ptr != last-&gt;next);
    return c;
}

int cl_search(struct node *last, int item) {   /* position or 0 */
    struct node *ptr;
    int pos = 1;
    if (last == NULL) return 0;
    ptr = last-&gt;next;
    do {
        if (ptr-&gt;data == item) return pos;
        pos++;
        ptr = ptr-&gt;next;
    } while (ptr != last-&gt;next);
    return 0;
}

int main(void) {
    struct node *last = NULL;
    last = cl_insert_end(last, 20);
    last = cl_insert_end(last, 40);
    last = cl_insert_beg(last, 10);
    cl_display(last);
    last = cl_insert_pos(last, 30, 3);
    cl_display(last);
    last = cl_insert_pos(last, 50, 5);
    cl_display(last);
    printf("count = %d, search 40 -&gt; %d, search 99 -&gt; %d\n",
           cl_count(last), cl_search(last, 40), cl_search(last, 99));
    last = cl_delete_beg(last);   cl_display(last);
    last = cl_delete_end(last);   cl_display(last);
    last = cl_delete_item(last, 30); cl_display(last);
    last = cl_delete_item(last, 40); cl_display(last);
    last = cl_delete_item(last, 20); cl_display(last);
    last = cl_delete_beg(last);
    return 0;
}</code></pre>
<pre><code>Output:
10 -&gt; 20 -&gt; 40 -&gt; (back to 10)
10 -&gt; 20 -&gt; 30 -&gt; 40 -&gt; (back to 10)
10 -&gt; 20 -&gt; 30 -&gt; 40 -&gt; 50 -&gt; (back to 10)
count = 5, search 40 -&gt; 4, search 99 -&gt; 0
20 -&gt; 30 -&gt; 40 -&gt; 50 -&gt; (back to 20)
20 -&gt; 30 -&gt; 40 -&gt; (back to 20)
20 -&gt; 40 -&gt; (back to 20)
20 -&gt; (back to 20)
List is empty
UNDERFLOW</code></pre>
<div class="tw"><table>
<tr><th class="l">Operation (circular singly list)</th><th>START only</th><th>LAST pointer</th></tr>
<tr><td class="l">Insert at beginning</td><td>$O(n)$</td><td>$O(1)$</td></tr>
<tr><td class="l">Insert at end</td><td>$O(n)$</td><td>$O(1)$</td></tr>
<tr><td class="l">Delete first node</td><td>$O(n)$</td><td>$O(1)$</td></tr>
<tr><td class="l">Delete last node</td><td>$O(n)$</td><td>$O(n)$ (needs the second-last)</td></tr>
<tr><td class="l">Insert at position / delete a given value / search / count</td><td>$O(n)$</td><td>$O(n)$</td></tr>
</table></div>

<h2>3. Applications of circular lists</h2>
<ul>
<li><b>Round-robin CPU scheduling:</b> processes sit in a circle and the scheduler moves round giving each a time slice.</li>
<li><b>Circular (linked) queue</b> with only a REAR pointer (front = NEXT[REAR]): m2-7.</li>
<li><b>Fast concatenation:</b> with LAST pointers of two circular lists, swap their links: $O(1)$.</li>
<li>Multiplayer turns, music playlists on repeat, buffers.</li>
<li><b>Polynomials</b> are often stored as circular header lists (Lipschutz): the header has exponent −1 and acts as a sentinel (m2-8).</li>
<li><b>Josephus problem:</b> $n$ people in a circle, every $k$-th is removed; who survives?</li>
</ul>
<pre><code>int josephus(int n, int k) {             /* n people in a circle, every k-th leaves */
    struct node *start = NULL, *ptr, *prev;
    int i;
    for (i = 1; i &lt;= n; i++) start = cinsert_end(start, i);
    prev = start;
    while (prev-&gt;next != start) prev = prev-&gt;next;   /* node before START */
    ptr = start;
    while (ptr-&gt;next != ptr) {           /* more than one left */
        for (i = 1; i &lt; k; i++) { prev = ptr; ptr = ptr-&gt;next; }
        prev-&gt;next = ptr-&gt;next;          /* remove k-th */
        printf("out %d\n", ptr-&gt;data);
        free(ptr);
        ptr = prev-&gt;next;
    }
    i = ptr-&gt;data;
    free(ptr);
    return i;
}</code></pre>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Starting with an empty circular list (START only), perform cinsert_end(10), cinsert_end(20), cinsert_end(30), cinsert_beg(5), cdelete_beg, cdelete_end. Give the list and the node the last node points to after each step.</p>
<p class="sol">Solution</p>
<ol><li>cinsert_end(10): one node pointing to itself. 10 (10 → 10).</li>
<li>cinsert_end(20), cinsert_end(30): 10 20 30; NEXT[30] = 10.</li>
<li>cinsert_beg(5): walk to 30, NEXT[NEW] := 10, NEXT[30] := NEW, START := NEW. 5 10 20 30; NEXT[30] = 5.</li>
<li>cdelete_beg: LAST = 30, START := 10, NEXT[30] := 10, free 5. 10 20 30.</li>
<li>cdelete_end: PREPTR = 20, PTR = 30; NEXT[20] := START = 10, free 30. 10 20; NEXT[20] = 10.</li></ol>
<p class="ans">Answer: final circle 10 → 20 → (back to 10). These match the compiled program: "10 20 30 / 5 10 20 30 / 10 20 30 / 10 20".</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Josephus problem with $n = 7$ people (1 to 7) and $k = 3$: give the order of removal and the survivor.</p>
<p class="sol">Solution</p>
<ol><li>Count 1, 2, 3 from person 1: remove 3. Circle: 1 2 4 5 6 7.</li>
<li>Count from 4: 4, 5, 6 → remove 6. Circle: 1 2 4 5 7.</li>
<li>Count from 7: 7, 1, 2 → remove 2. Then from 4: 4, 5, 7 → remove 7.</li>
<li>From 1: 1, 4, 5 → remove 5. From 1: 1, 4, 1 → remove 1.</li></ol>
<p class="ans">Answer: removal order 3, 6, 2, 7, 5, 1; survivor 4 (the compiled josephus(7, 3) prints the same).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A circular header list uses memory rows: START = 1 (header), NEXT[1] = 4, NEXT[4] = 2, NEXT[2] = 1, with DATA[4] = 50, DATA[2] = 80. (a) List the data. (b) Insert 65 between 50 and 80 using free row 3. (c) What is the test for an empty list?</p>
<p class="sol">Solution</p>
<ol><li>(a) PTR := NEXT[1] = 4: 50; PTR := 2: 80; PTR := NEXT[2] = 1 = START: stop. Data 50, 80.</li>
<li>(b) DATA[3] := 65; NEXT[3] := NEXT[4] = 2; NEXT[4] := 3. Now 1 → 4 → 3 → 2 → 1: 50, 65, 80.</li>
<li>(c) Empty when NEXT[START] = START, here NEXT[1] = 1.</li></ol>
<p class="ans">Answer: 50, 80; after insertion 50, 65, 80; empty test NEXT[START] = START.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Your slides show four cases for a circular (singly) linked list: insert at the beginning, insert at the end, delete the first node, delete the last node. The list START → 10 → 20 → 30 → (back to 10) has nodes at addresses 1000, 2000, 3000. A new node is at address 4000. Show every link field after each case, applied one after another: insert 5 at the beginning, insert 40 (address 5000) at the end, delete the first node, delete the last node.</p>
<p class="sol">Solution</p>
<ol><li>Start: START = 1000; NEXT[1000] = 2000, NEXT[2000] = 3000, NEXT[3000] = 1000.</li>
<li>Insert 5 at the beginning (node 4000): walk PTR to the last node (NEXT[PTR] = START, so PTR = 3000). NEXT[4000] := 1000; NEXT[3000] := 4000; START := 4000. List 5 10 20 30.</li>
<li>Insert 40 at the end (node 5000): walk PTR to the last node 3000. NEXT[3000] := 5000; NEXT[5000] := START = 4000. START unchanged. List 5 10 20 30 40.</li>
<li>Delete the first node: LAST = 5000 (found by walking); PTR := 4000; START := NEXT[4000] = 1000; NEXT[5000] := 1000; free 4000. List 10 20 30 40.</li>
<li>Delete the last node: PREPTR stops at 3000 and PTR at 5000 (NEXT[5000] = START); NEXT[3000] := START = 1000; free 5000. List 10 20 30.</li></ol>
<p class="ans">Answer: after all four cases START = 1000 and NEXT[1000] = 2000, NEXT[2000] = 3000, NEXT[3000] = 1000, the same circle as at the start. Each case needed a walk to the last node, so each is $O(n)$ with START only.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">With the LAST-pointer program above, start from an empty list and perform: insert_end 20, insert_end 40, insert_beg 10, insert_pos(30, 3), delete_item 40. Give LAST and the list after each operation.</p>
<p class="sol">Solution</p>
<ol><li>insert_end 20: one node pointing to itself; LAST = 20. List 20.</li>
<li>insert_end 40: NEXT[40] := NEXT[20] (= 20), NEXT[20] := 40, LAST := 40. List 20 40.</li>
<li>insert_beg 10: NEXT[10] := NEXT[LAST] (= 20), NEXT[40] := 10; LAST stays 40. List 10 20 40.</li>
<li>insert_pos(30, 3): PTR starts at node 1 (10), moves once to node 2 (20); NEXT[30] := 40, NEXT[20] := 30. PTR was not LAST, so LAST stays 40. List 10 20 30 40.</li>
<li>delete_item 40: PREV starts at LAST (40), PTR at 10; walk to PTR = 40 with PREV = 30. NEXT[30] := NEXT[40] = 10; PTR was LAST, so LAST := 30. List 10 20 30.</li></ol>
<p class="ans">Answer: LAST = 30, list 10 → 20 → 30 → (back to 10).</p></div>

<div class="box danger"><p class="t">Slide check</p>
<p>The circular-list slide says you can start at any node and traverse "in any direction, forward or backward". That is true only for a <b>circular doubly</b> linked list. In a circular <b>singly</b> linked list each node has only a next pointer, so you can go round only forwards (you can still reach every node from any node).</p></div>

<h2>4. More circular-list operations</h2>
<h3>(a) Concatenate two circular lists in O(1)</h3>
<svg viewBox="0 0 470 150" class="fig" role="img" aria-label="Concatenating two circular lists with LAST pointers: last of list 1 (30) now points to 40, and last of list 2 (50) points back to 10" style="max-width:470px"><rect x="30" y="50" width="58" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="68" y1="50" x2="68" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="49.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">10</text><circle cx="78" cy="65.0" r="2.5" fill="currentColor"/><rect x="110" y="50" width="58" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="148" y1="50" x2="148" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="129.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">20</text><circle cx="158" cy="65.0" r="2.5" fill="currentColor"/><rect x="190" y="50" width="58" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="228" y1="50" x2="228" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="209.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">30</text><circle cx="238" cy="65.0" r="2.5" fill="currentColor"/><rect x="290" y="50" width="58" height="30" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="328" y1="50" x2="328" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="309.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">40</text><circle cx="338" cy="65.0" r="2.5" fill="currentColor"/><rect x="370" y="50" width="58" height="30" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="408" y1="50" x2="408" y2="80" stroke="currentColor" stroke-width="1.2"/><text x="389.0" y="69.0" fill="currentColor" font-size="12" text-anchor="middle">50</text><circle cx="418" cy="65.0" r="2.5" fill="currentColor"/><line x1="78" y1="65.0" x2="105.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="110.0,65.0 103.0,68.5 103.0,61.5"/><line x1="158" y1="65.0" x2="185.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="190.0,65.0 183.0,68.5 183.0,61.5"/><line x1="338" y1="65.0" x2="365.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="370.0,65.0 363.0,68.5 363.0,61.5"/><line x1="238" y1="65.0" x2="285.0" y2="65.0" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="290.0,65.0 283.0,68.5 283.0,61.5"/><path d="M 418 65.0 C 450 65, 450 125, 240 125 C 40 125, 20 100, 59.0 80" fill="none" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="59.0,80.0 60.3,87.7 53.6,85.7"/><text x="219.0" y="20" class="t-blue" font-size="11" text-anchor="middle" font-weight="bold">LAST1</text><line x1="219.0" y1="24" x2="219.0" y2="43.0" class="s-blue" stroke-width="1.2"/><polygon class="d-blue" stroke="none" points="219.0,48.0 215.5,41.0 222.5,41.0"/><text x="399.0" y="20" class="t-purple" font-size="11" text-anchor="middle" font-weight="bold">LAST2 = new LAST</text><line x1="399.0" y1="24" x2="399.0" y2="43.0" class="s-purple" stroke-width="1.2"/><polygon class="d-purple" stroke="none" points="399.0,48.0 395.5,41.0 402.5,41.0"/><text x="240" y="143" class="t-green" font-size="11" text-anchor="middle">green: the two links changed; no traversal, O(1)</text></svg><pre><code>/* join two circular lists given by their LAST pointers: O(1) */
struct node *cl_concat(struct node *last1, struct node *last2) {
    struct node *first1;
    if (last1 == NULL) return last2;
    if (last2 == NULL) return last1;
    first1 = last1-&gt;next;          /* remember list 1's first node   */
    last1-&gt;next = last2-&gt;next;     /* last of 1 -&gt; first of 2        */
    last2-&gt;next = first1;          /* last of 2 -&gt; first of 1        */
    return last2;                  /* new LAST is list 2's last node */
}</code></pre>
<p>Two link changes and no walk: this is the main reason circular lists are kept with a LAST pointer. Compiled check: (10, 20, 30) + (40, 50) gives 10 20 30 40 50 with LAST = 50. With linear lists the same job needs a walk to the end of list 1: $O(n_1)$.</p>
<h3>(b) Split a circular list into two halves</h3>
<pre><code>/* split a circular list (LAST pointer, n &gt;= 2) into two circular halves;
   the first half gets the extra node when n is odd */
void cl_split(struct node *last, struct node **last1, struct node **last2) {
    struct node *first = last-&gt;next, *slow = first, *fast = first;
    while (fast-&gt;next != first &amp;&amp; fast-&gt;next-&gt;next != first) {
        slow = slow-&gt;next;         /* 1 hop  */
        fast = fast-&gt;next-&gt;next;   /* 2 hops */
    }
    /* slow = last node of half 1 */
    *last1 = slow;
    *last2 = last;
    last-&gt;next = slow-&gt;next;       /* half 2 closes on its own first node */
    slow-&gt;next = first;            /* half 1 closes on the old first node */
}</code></pre>
<p>The slow/fast walk of m2-2 finds the end of the first half; two link changes close both halves. Compiled check: 10…70 (7 nodes) → (10, 20, 30, 40) and (50, 60, 70); 1…6 → (1, 2, 3) and (4, 5, 6).</p>
<h3>(c) Is a given list circular?</h3>
<pre><code>int is_circular(struct node *start) {   /* 1 if the links return to START */
    struct node *ptr;
    if (start == NULL) return 1;        /* empty list: count as circular   */
    ptr = start-&gt;next;
    while (ptr != NULL &amp;&amp; ptr != start)
        ptr = ptr-&gt;next;
    return ptr == start;                /* NULL reached =&gt; linear          */
}</code></pre>
<p>Walk from START: reaching NULL means linear, coming back to START means circular. (If the list may loop back to a <i>middle</i> node, use Floyd's method from m2-2 instead.)</p>

<h2>5. Josephus problem, step by step</h2>
<svg viewBox="0 0 470 245" class="fig" role="img" aria-label="Josephus n = 7, k = 3 on a circular list: people leave in the order 3, 6, 2, 7, 5, 1; person 4 survives" style="max-width:470px"><line x1="187.1" y1="51.3" x2="212.5" y2="63.4" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="217.0,65.6 209.2,65.7 212.2,59.4"/><line x1="238.3" y1="92.4" x2="244.6" y2="119.8" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="245.7,124.7 240.7,118.7 247.5,117.1"/><line x1="238.1" y1="158.1" x2="220.5" y2="180.1" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="217.4,184.0 219.0,176.3 224.5,180.7"/><line x1="186.6" y1="198.9" x2="158.4" y2="198.9" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="153.4,198.9 160.4,195.4 160.4,202.4"/><line x1="122.6" y1="184.0" x2="105.0" y2="162.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="101.9,158.1 109.0,161.4 103.5,165.8"/><line x1="94.3" y1="124.7" x2="100.6" y2="97.3" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="101.7,92.4 103.5,100.0 96.7,98.4"/><line x1="123.0" y1="65.6" x2="148.4" y2="53.5" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="152.9,51.3 148.1,57.5 145.1,51.2"/><circle cx="170.0" cy="43.0" r="17" class="s-red f-red" stroke-width="1.8"/><text x="170.0" y="48.0" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">1</text><text x="170.0" y="15.0" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">#6</text><circle cx="234.1" cy="73.9" r="17" class="s-red f-red" stroke-width="1.8"/><text x="234.1" y="78.9" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">2</text><text x="259.1" y="58.0" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">#3</text><circle cx="249.9" cy="143.2" r="17" class="s-red f-red" stroke-width="1.8"/><text x="249.9" y="148.2" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">3</text><text x="281.1" y="154.3" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">#1</text><circle cx="205.6" cy="198.9" r="17" class="s-green f-green" stroke-width="1.8"/><text x="205.6" y="203.9" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">4</text><circle cx="134.4" cy="198.9" r="17" class="s-red f-red" stroke-width="1.8"/><text x="134.4" y="203.9" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">5</text><text x="120.5" y="231.7" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">#5</text><circle cx="90.1" cy="143.2" r="17" class="s-red f-red" stroke-width="1.8"/><text x="90.1" y="148.2" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">6</text><text x="58.9" y="154.3" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">#2</text><circle cx="105.9" cy="73.9" r="17" class="s-red f-red" stroke-width="1.8"/><text x="105.9" y="78.9" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">7</text><text x="80.9" y="58.0" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">#4</text><text x="170" y="121" class="t-mute" font-size="11" text-anchor="middle">LAST→next</text><text x="170" y="137" class="t-mute" font-size="11" text-anchor="middle">= person 1</text><text x="300" y="60" class="t-red" font-size="12" text-anchor="start" font-weight="bold">elimination order</text><text x="300" y="80" class="t-red" font-size="12" text-anchor="start">3, 6, 2, 7, 5, 1</text><text x="300" y="120" class="t-green" font-size="12" text-anchor="start" font-weight="bold">survivor</text><text x="300" y="140" class="t-green" font-size="12" text-anchor="start">person 4</text><text x="300" y="180" class="t-mute" font-size="11" text-anchor="start">#k = k-th to leave</text></svg><pre><code>int josephus(int n, int k) {            /* people 1..n, every k-th leaves */
    struct node *last = NULL, *prev, *cur;
    int i;
    for (i = 1; i &lt;= n; i++) last = cl_insert_end(last, i);
    prev = last;                        /* node before the first person  */
    while (prev-&gt;next != prev) {        /* more than one person left     */
        for (i = 1; i &lt; k; i++) prev = prev-&gt;next;   /* k-1 steps        */
        cur = prev-&gt;next;               /* the k-th person               */
        printf("%d ", cur-&gt;data);       /* eliminated                    */
        prev-&gt;next = cur-&gt;next;
        free(cur);
    }
    return prev-&gt;data;                  /* the survivor                  */
}</code></pre>
<h3>Click through: n = 7, k = 3</h3>
<div class="steps">
<div class="st">Build 1 → 2 → … → 7 → back to 1. PREV = LAST = node 7.</div>
<div class="st">Count 2 steps from 7: 1, 2. The next node is <b>3</b>: unlink and free it. Circle: 1 2 4 5 6 7. PREV = 2.</div>
<div class="st">From 2: 4, 5; next is <b>6</b>: out. Circle: 1 2 4 5 7. PREV = 5.</div>
<div class="st">From 5: 7, 1; next is <b>2</b>: out. Circle: 1 4 5 7. PREV = 1.</div>
<div class="st">From 1: 4, 5; next is <b>7</b>: out. Circle: 1 4 5. PREV = 5.</div>
<div class="st">From 5: 1, 4; next is <b>5</b>: out. Circle: 1 4. PREV = 4.</div>
<div class="st">From 4: 1, 4; next is <b>1</b>: out. Only node 4 remains (PREV→next = PREV): the survivor is <b>4</b> (compiled output: 3 6 2 7 5 1, survivor 4).</div>
</div>

<div class="tw"><table><tr><th class="l">Operation</th><th>Linear, START</th><th>Circular, LAST</th><th>Header list</th></tr>
<tr><td class="l">Insert at front</td><td class="g">O(1)</td><td class="g">O(1)</td><td class="g">O(1), no special case</td></tr>
<tr><td class="l">Insert at end</td><td class="r">O(n)</td><td class="g">O(1)</td><td class="r">O(n) (O(1) with a tail)</td></tr>
<tr><td class="l">Delete first</td><td class="g">O(1)</td><td class="g">O(1)</td><td class="g">O(1)</td></tr>
<tr><td class="l">Delete last</td><td class="r">O(n)</td><td class="r">O(n)</td><td class="r">O(n)</td></tr>
<tr><td class="l">Concatenate</td><td class="r">O(n₁)</td><td class="g">O(1)</td><td class="y">O(n₁)</td></tr>
<tr><td class="l">End-of-list test</td><td class="b">PTR = NULL</td><td class="b">PTR = LAST→next again</td><td class="b">PTR = HEAD (circular header)</td></tr></table></div>
<div class="box tip"><p class="t">Exam tip</p><p>For any circular-list algorithm, write the three cases explicitly: empty list, one node (its NEXT points to itself), and the general case. A one-node circular list is the case most answers get wrong.</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Show answer: a circular list has one node X. What are X→next and LAST after deleting X?</button><div hidden><p>Before: X→next = X and LAST = X. Deleting the only node must set LAST (or START) to NULL; the test is <code>last-&gt;next == last</code>.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: why can a plain while (ptr != start) loop not print a circular list?</button><div hidden><p>It starts with ptr = start, so the condition is false at once and nothing is printed. Use do-while, or print START first and loop from START→next.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: Josephus with n = 5, k = 2?</button><div hidden><p>Order 2, 4, 1, 5; survivor 3 (checked by the program above).</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using <code>while (ptr != NULL)</code> on a circular list: it never ends (infinite loop), since no link is NULL.</li>
<li>Using <code>while (ptr != start)</code> with ptr = start: the loop body never runs. Use do-while, or start from start-&gt;next.</li>
<li>Inserting or deleting at the front of a circular list without updating the last node's link: the circle then passes through a freed or missing node.</li>
<li>Forgetting the one-node case (NEXT[START] = START) in deletion.</li>
<li>Counting the header as a data node, or deleting it.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Circular list: end-of-walk test</div><div class="bk">You are back at the first node (PTR = START, or PTR = LAST→next).</div></div>
<div class="flip"><div class="fr">Why keep LAST instead of START?</div><div class="bk">LAST→next is the first node, so both ends are reachable in O(1).</div></div>
<div class="flip"><div class="fr">Header node</div><div class="bk">An extra node before the first data node; empty list = header only, no special case for the front.</div></div>
<div class="flip"><div class="fr">Grounded vs circular header list</div><div class="bk">Grounded: last node → NULL. Circular: last node → header.</div></div>
<div class="flip"><div class="fr">Empty circular header list</div><div class="bk">NEXT[HEAD] = HEAD.</div></div>
<div class="flip"><div class="fr">One-node circular list</div><div class="bk">The node points to itself.</div></div>
<div class="flip"><div class="fr">Concatenate two circular lists</div><div class="bk">first1 = L1→next; L1→next = L2→next; L2→next = first1; LAST = L2. O(1).</div></div>
<div class="flip"><div class="fr">Josephus n = 7, k = 3</div><div class="bk">Out: 3, 6, 2, 7, 5, 1. Survivor 4.</div></div>
</div>

`,
  quiz: [
    {q: 'In a circular singly linked list kept with a pointer LAST to the last node, which expression gives the first node?', o: ['LAST', 'LAST->next', 'LAST->next->next', 'NULL'], a: 1, w: 'The last node links back to the first, so the first node is NEXT[LAST], i.e. last->next.'},
    {q: 'Which operation is still O(n) on a circular singly linked list even with a LAST pointer?', o: ['Insert at beginning', 'Insert at end', 'Delete first node', 'Delete last node'], a: 3, w: 'Deleting the last node needs its predecessor (the second-last node), which can be found only by walking round the list.'},
    {q: 'In a circular header list, the list is empty when:', o: ['START = NULL', 'NEXT[START] = NULL', 'NEXT[START] = START', 'DATA[START] = 0'], a: 2, w: 'The header always exists; with no data nodes it points to itself.'},
    {q: 'In a grounded header list, the last node\'s NEXT is:', o: ['The header', 'NULL', 'START', 'The first data node'], a: 1, w: 'Grounded means the list ends with NULL ("ground"); circular means it points back to the header.'},
    {q: 'Main advantage of a header node:', o: ['Uses less memory', 'Every data node has a predecessor, so the first node needs no special case', 'Allows binary search', 'Makes the list doubly linked'], a: 1, w: 'Insertion and deletion at the front become ordinary "insert after / delete after the header" operations.'},
    {q: 'In a circular singly linked list (START only), node PTR is the last node if:', o: ['NEXT[PTR] = NULL', 'NEXT[PTR] = START', 'PTR = START', 'DATA[PTR] = 0'], a: 1, w: 'The last node points back to the first node.'},
    {q: 'Why is a do-while loop used to display a circular list (no header)?', o: ['It is faster', 'PTR starts at START, so a test at the top would stop immediately', 'C has no while loop for pointers', 'To skip the first node'], a: 1, w: 'The loop body must run once before the "back at START" test.'},
    {q: 'With only START, inserting at the beginning of a circular singly linked list takes:', o: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], a: 1, w: 'The last node\'s link must be changed to the new node, and finding the last node takes a walk. Keeping LAST instead makes it O(1).'},
    {q: 'Josephus problem with n = 7, k = 3: the survivor is', o: ['1', '4', '5', '7'], a: 1, w: 'Removal order 3, 6, 2, 7, 5, 1 leaves 4.'},
    {q: "Two circular lists are kept with pointers LAST1 and LAST2. Concatenating them takes:", o: ["O(1)", "O(n1)", "O(n2)", "O(n1 + n2)"], a: 0, w: "Only two links change (LAST1->next and LAST2->next), using first1 saved from LAST1->next. No traversal is needed, unlike linear lists."},
    {q: "After concatenating circular lists (10, 20, 30) and (40, 50), the new LAST is:", o: ["30", "10", "50", "40"], a: 2, w: "The last node of the joined list is list 2's last node, 50, and its next points to 10. 30 now points to 40."},
    {q: "In a circular singly linked list with one node X:", o: ["X->next = NULL", "X->next = X", "LAST = NULL", "X->next = START->next->next"], a: 1, w: "A circular list never contains NULL links; the single node is both first and last, so it points to itself."},
    {q: "A list is circular if, walking from START,", o: ["you reach NULL", "you come back to START", "the data repeats", "the count is even"], a: 1, w: "Returning to START means the last node links to the first. Reaching NULL means the list is linear; repeated data proves nothing."},
    {q: "Josephus with n = 5, k = 2 (count starts at person 1). Who survives?", o: ["1", "3", "5", "2"], a: 1, w: "Order of elimination 2, 4, 1, 5, so person 3 survives (verified by running the circular-list program)."}
  ],
  exam: [
    {q: 'CAT-style. Write algorithms to (a) insert a node so that it becomes the k-th node and (b) delete the node containing a given ITEM in a circular singly linked list (START pointer). Trace both on START → 12 → 24 → 36 → 48 (circular): insert 30 as the 3rd node, then delete 48 and then 12. (10 marks)', m: 10, ans: String.raw`<p><b>(a) Insert at position k (4 marks).</b></p>
<pre><code>CINSPOS(START, ITEM, K)
1. NEW := getnode(); if no memory: OVERFLOW, exit. DATA[NEW] := ITEM
2. If START = NULL: NEXT[NEW] := NEW, START := NEW, exit
3. If K = 1: PTR := START; repeat while NEXT[PTR] ≠ START: PTR := NEXT[PTR]
             NEXT[NEW] := START; NEXT[PTR] := NEW; START := NEW; exit
4. PTR := START, I := 1
5. Repeat while I &lt; K-1: PTR := NEXT[PTR], I := I+1
       (if PTR returns to START: INVALID POSITION, exit)
6. NEXT[NEW] := NEXT[PTR]; NEXT[PTR] := NEW
7. Exit</code></pre>
<p><b>(b) Delete ITEM (4 marks).</b></p>
<pre><code>CDELITEM(START, ITEM)
1. If START = NULL: UNDERFLOW, exit
2. If DATA[START] = ITEM:
     If NEXT[START] = START: free START; START := NULL; exit   [only node]
     LAST := START; repeat while NEXT[LAST] ≠ START: LAST := NEXT[LAST]
     PTR := START; START := NEXT[START]; NEXT[LAST] := START; free PTR; exit
3. PREPTR := START; PTR := NEXT[START]
4. Repeat while PTR ≠ START and DATA[PTR] ≠ ITEM: PREPTR := PTR; PTR := NEXT[PTR]
5. If PTR = START: NOT FOUND, exit
6. NEXT[PREPTR] := NEXT[PTR]; free PTR
7. Exit</code></pre>
<p><b>Trace (2 marks).</b> Insert 30 as 3rd node: PTR moves from 12 (I = 1) to 24 (I = 2 = K − 1); NEXT[30] := 36, NEXT[24] := 30. List 12 24 30 36 48 (48 → 12). Delete 48: PREPTR/PTR walk 12/24, 24/30, 30/36, 36/48; DATA = 48, so NEXT[36] := NEXT[48] = 12. List 12 24 30 36 (36 → 12). Delete 12 (first node): LAST found = 36; START := 24; NEXT[36] := 24. Final list 24 → 30 → 36 → (back to 24).</p>`},
    {q: 'What is a header linked list? Distinguish between grounded and circular header lists with diagrams. Write an algorithm to traverse a circular header list and state its advantages. (8 marks)', m: 8, ans: String.raw`<p>A header linked list has a special header node at the beginning; START points to it and the first data node is NEXT[START]. The header's DATA may hold a count or other summary.</p>
<ul><li><b>Grounded header list:</b> last node's NEXT = NULL; empty when NEXT[START] = NULL.</li>
<li><b>Circular header list:</b> last node's NEXT = START (the header); empty when NEXT[START] = START.</li></ul>
<p>(Draw: [hdr] → [10] → [20] → NULL, and [hdr] → [10] → [20] → back to [hdr].)</p>
<pre><code>1. Set PTR := NEXT[START].
2. Repeat Steps 3 and 4 while PTR ≠ START:
3.     Apply PROCESS to DATA[PTR].
4.     Set PTR := NEXT[PTR].
5. Exit.</code></pre>
<p><b>Advantages:</b> NULL is never used (every link is a valid address); every data node has a predecessor, so insertion and deletion at the front need no special case; the header can store the count; with ITEM placed in the header, search needs only one test per node (sentinel).</p>`},
    {q: 'Write C functions to insert a node at the beginning and to delete a node from the end of a circular singly linked list. Illustrate each with a diagram and give complexities. (10 marks)', m: 10, ans: String.raw`<pre><code>struct node *cinsert_beg(struct node *start, int item) {
    struct node *newp = getnode(item), *last;
    if (start == NULL) {                 /* first node points to itself */
        newp-&gt;next = newp;
        return newp;
    }
    last = start;
    while (last-&gt;next != start)          /* find the LAST node */
        last = last-&gt;next;
    newp-&gt;next = start;
    last-&gt;next = newp;                   /* last now points to new first */
    return newp;                         /* START := NEW */
}

struct node *cdelete_end(struct node *start) {
    struct node *ptr, *preptr;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    if (start-&gt;next == start) {
        free(start);
        return NULL;
    }
    preptr = start;
    ptr = start-&gt;next;
    while (ptr-&gt;next != start) {         /* PTR -&gt; last, PREPTR -&gt; second-last */
        preptr = ptr;
        ptr = ptr-&gt;next;
    }
    preptr-&gt;next = start;
    free(ptr);
    return start;
}</code></pre>
<p><b>Insert at beginning:</b> empty list → node points to itself. Otherwise walk to the last node (NEXT[LAST] = START), set NEXT[NEW] := START, NEXT[LAST] := NEW, START := NEW. Diagram: show 30's link moving from 10 to the new node 5.</p>
<p><b>Delete at end:</b> one node → START := NULL. Otherwise PREPTR/PTR walk until NEXT[PTR] = START; NEXT[PREPTR] := START; free PTR.</p>
<p>Both are $O(n)$ with only START. With a LAST pointer, insertion at the beginning is $O(1)$; deletion at the end stays $O(n)$ because the second-last node must be found.</p>`},
    {q: 'Give three applications of circular linked lists. Explain how the Josephus problem is solved with a circular list and find the survivor for n = 7, k = 3. (6 marks)', m: 6, ans: String.raw`<p><b>Applications:</b> round-robin CPU scheduling; circular queue with only a REAR pointer; O(1) concatenation of lists with last pointers; polynomial storage in circular header lists; repeating playlists or turn-taking games.</p>
<p><b>Josephus:</b> build a circular list 1..n. Keep PREV and PTR; move k − 1 steps, unlink PTR (NEXT[PREV] := NEXT[PTR]), free it, continue from the next node until a node points to itself.</p>
<pre><code>int josephus(int n, int k) {             /* n people in a circle, every k-th leaves */
    struct node *start = NULL, *ptr, *prev;
    int i;
    for (i = 1; i &lt;= n; i++) start = cinsert_end(start, i);
    prev = start;
    while (prev-&gt;next != start) prev = prev-&gt;next;   /* node before START */
    ptr = start;
    while (ptr-&gt;next != ptr) {           /* more than one left */
        for (i = 1; i &lt; k; i++) { prev = ptr; ptr = ptr-&gt;next; }
        prev-&gt;next = ptr-&gt;next;          /* remove k-th */
        printf("out %d\n", ptr-&gt;data);
        free(ptr);
        ptr = prev-&gt;next;
    }
    i = ptr-&gt;data;
    free(ptr);
    return i;
}</code></pre>
<p>n = 7, k = 3: removed 3, 6, 2, 7, 5, 1; survivor <b>4</b>.</p>`},
    {q: "Write C functions to (a) concatenate two circular singly linked lists given their LAST pointers in O(1), and (b) check whether a given singly linked list is circular. Explain with a diagram why (a) needs no traversal. (6 marks)", m: 6, ans: "<pre><code>/* join two circular lists given by their LAST pointers: O(1) */\nstruct node *cl_concat(struct node *last1, struct node *last2) {\n    struct node *first1;\n    if (last1 == NULL) return last2;\n    if (last2 == NULL) return last1;\n    first1 = last1-&gt;next;          /* remember list 1's first node   */\n    last1-&gt;next = last2-&gt;next;     /* last of 1 -&gt; first of 2        */\n    last2-&gt;next = first1;          /* last of 2 -&gt; first of 1        */\n    return last2;                  /* new LAST is list 2's last node */\n}</code></pre><pre><code>int is_circular(struct node *start) {   /* 1 if the links return to START */\n    struct node *ptr;\n    if (start == NULL) return 1;        /* empty list: count as circular   */\n    ptr = start-&gt;next;\n    while (ptr != NULL &amp;&amp; ptr != start)\n        ptr = ptr-&gt;next;\n    return ptr == start;                /* NULL reached =&gt; linear          */\n}</code></pre><p><b>Why O(1):</b> in a circular list LAST→next is the first node, so both the first and the last node of each list are available directly. Joining needs only: last of list 1 → first of list 2, and last of list 2 → first of list 1. Example: (10, 20, 30) and (40, 50): 30 → 40 and 50 → 10, new LAST = 50.</p>\n<p>Marks: (a) code 2, diagram and reason 2; (b) code 2.</p>"},
    {q: "Write a C function to split a circular singly linked list (n ≥ 2) into two circular lists of nearly equal size. Trace it on 10, 20, 30, 40, 50, 60, 70. (6 marks)", m: 6, ans: "<pre><code>/* split a circular list (LAST pointer, n &gt;= 2) into two circular halves;\n   the first half gets the extra node when n is odd */\nvoid cl_split(struct node *last, struct node **last1, struct node **last2) {\n    struct node *first = last-&gt;next, *slow = first, *fast = first;\n    while (fast-&gt;next != first &amp;&amp; fast-&gt;next-&gt;next != first) {\n        slow = slow-&gt;next;         /* 1 hop  */\n        fast = fast-&gt;next-&gt;next;   /* 2 hops */\n    }\n    /* slow = last node of half 1 */\n    *last1 = slow;\n    *last2 = last;\n    last-&gt;next = slow-&gt;next;       /* half 2 closes on its own first node */\n    slow-&gt;next = first;            /* half 1 closes on the old first node */\n}</code></pre><p><b>Trace:</b> first = 10. (slow, fast) = (10, 10) → (20, 30) → (30, 50) → (40, 70). Now fast→next = 10 = first: stop. slow = 40 ends half 1.</p>\n<p>LAST→next (70→next) := 50; 40→next := 10. Halves: 10 → 20 → 30 → 40 → back to 10 (LAST1 = 40) and 50 → 60 → 70 → back to 50 (LAST2 = 70).</p>\n<p>Marks: code 3, trace 2, diagram 1. Time $O(n)$.</p>"},
    {q: "Solve the Josephus problem for n = 7, k = 3 using a circular linked list: write the function, show the circle after each elimination and state the survivor. (8 marks)", m: 8, ans: "<pre><code>int josephus(int n, int k) {            /* people 1..n, every k-th leaves */\n    struct node *last = NULL, *prev, *cur;\n    int i;\n    for (i = 1; i &lt;= n; i++) last = cl_insert_end(last, i);\n    prev = last;                        /* node before the first person  */\n    while (prev-&gt;next != prev) {        /* more than one person left     */\n        for (i = 1; i &lt; k; i++) prev = prev-&gt;next;   /* k-1 steps        */\n        cur = prev-&gt;next;               /* the k-th person               */\n        printf(\"%d \", cur-&gt;data);       /* eliminated                    */\n        prev-&gt;next = cur-&gt;next;\n        free(cur);\n    }\n    return prev-&gt;data;                  /* the survivor                  */\n}</code></pre><div class=\"tw\"><table><tr><th>Round</th><th>Counted from</th><th>Eliminated</th><th>Circle after</th></tr>\n<tr><td>1</td><td>7 (PREV)</td><td>3</td><td>1 2 4 5 6 7</td></tr>\n<tr><td>2</td><td>2</td><td>6</td><td>1 2 4 5 7</td></tr>\n<tr><td>3</td><td>5</td><td>2</td><td>1 4 5 7</td></tr>\n<tr><td>4</td><td>1</td><td>7</td><td>1 4 5</td></tr>\n<tr><td>5</td><td>5</td><td>5</td><td>1 4</td></tr>\n<tr><td>6</td><td>4</td><td>1</td><td>4</td></tr></table></div>\n<p><b>Survivor: 4</b> (matches the compiled program). Each elimination is an $O(k)$ walk plus an $O(1)$ unlink, total $O(nk)$.</p>\n<p>Marks: code 4, table 3, answer 1.</p>"}
  ]
});
