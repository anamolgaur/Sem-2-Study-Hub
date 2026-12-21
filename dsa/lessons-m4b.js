COURSE.lessons.push({
  id: 'm4-12',
  mod: 4,
  title: 'Graphs: definitions and terminology',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A graph is a set of points (vertices) joined by lines (edges). Road maps, computer networks, friendships and course prerequisites are all graphs, and almost every question in this module starts with the words of this lesson: degree, path, cycle, connected.</p>

<h2>1. What is a graph?</h2>
<div class="box def"><p class="t">Definition: graph</p>
<p>A <b>graph</b> $G = (V, E)$ consists of</p>
<ul>
<li>a finite non-empty set $V$ of <b>vertices</b> (also called <b>nodes</b> or points), and</li>
<li>a set $E$ of <b>edges</b> (also called <b>arcs</b> or lines); each edge joins a pair of vertices.</li>
</ul>
<p>We write $n = |V|$ (number of vertices) and $e = |E|$ (number of edges). An edge between $u$ and $v$ is written $(u, v)$ or $\{u, v\}$.</p></div>
<p>A tree (earlier in this module) is a special graph: connected, with no cycles, and with one vertex picked out as the root. A graph is more general: any vertex may be joined to any other, cycles are allowed, and there is no root.</p>

<p>The graph below has $V = \{A, B, C, D, E\}$ and $E = \{(A,B), (A,C), (B,C), (B,D), (C,D), (D,E)\}$, so $n = 5$ and $e = 6$. We use it again in the next lesson.</p>
<svg viewBox="0 0 330 150" class="fig" role="img" aria-label="Undirected graph with vertices A to E and edges AB, AC, BC, BD, CD, DE; degree written beside each vertex; E is a pendant vertex" style="max-width:330px"><line x1="43.2" y1="66.9" x2="106.8" y2="33.1" class="s-gray" stroke-width="1.6"/><line x1="43.2" y1="81.1" x2="106.8" y2="114.9" class="s-gray" stroke-width="1.6"/><line x1="120" y1="41" x2="120" y2="107" class="s-gray" stroke-width="1.6"/><line x1="133.2" y1="33.1" x2="196.8" y2="66.9" class="s-gray" stroke-width="1.6"/><line x1="133.2" y1="114.9" x2="196.8" y2="81.1" class="s-gray" stroke-width="1.6"/><line x1="225" y1="74" x2="285" y2="74" class="s-gray" stroke-width="1.6"/><circle cx="30" cy="74" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">A</text><circle cx="120" cy="26" r="15" class="s-blue f-blue" stroke-width="2"/><text x="120" y="30.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">B</text><circle cx="120" cy="122" r="15" class="s-blue f-blue" stroke-width="2"/><text x="120" y="126.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">C</text><circle cx="210" cy="74" r="15" class="s-blue f-blue" stroke-width="2"/><text x="210" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">D</text><circle cx="300" cy="74" r="15" class="s-amber f-amber" stroke-width="2"/><text x="300" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">E</text><text x="30" y="53" font-size="11" text-anchor="middle" class="t-mute">deg 2</text><text x="150" y="26" font-size="11" text-anchor="middle" class="t-mute">deg 3</text><text x="150" y="126" font-size="11" text-anchor="middle" class="t-mute">deg 3</text><text x="210" y="53" font-size="11" text-anchor="middle" class="t-mute">deg 3</text><text x="282" y="53" font-size="11" text-anchor="middle" class="t-amber">deg 1, pendant</text></svg>

<div class="wex"><p class="lab">Worked example 0 (from your class slides)</p>
<p class="q">The Module 6 slides define $G = (V, E)$ with $V(G) = \{A, B, C, D, E\}$ and $E(G) = \{(A,B), (B,C), (A,D), (B,D), (D,E), (C,E)\}$. Draw it and give $n$, $e$ and every degree.</p>
<svg viewBox="0 0 300 160" class="fig" role="img" aria-label="Class-slide graph: V = A, B, C, D, E and E = AB, BC, AD, BD, DE, CE: five vertices and six edges" style="max-width:300px"><line x1="53.4" y1="73.3" x2="126.6" y2="36.7" class="s-teal" stroke-width="1.6"/><line x1="155" y1="30" x2="245" y2="30" class="s-teal" stroke-width="1.6"/><line x1="53.4" y1="86.7" x2="126.6" y2="123.3" class="s-teal" stroke-width="1.6"/><line x1="140" y1="45" x2="140" y2="115" class="s-teal" stroke-width="1.6"/><line x1="155" y1="130" x2="245" y2="130" class="s-teal" stroke-width="1.6"/><line x1="260" y1="45" x2="260" y2="115" class="s-teal" stroke-width="1.6"/><circle cx="40" cy="80" r="15" class="s-teal f-teal" stroke-width="2"/><text x="40" y="84.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">A</text><circle cx="140" cy="30" r="15" class="s-teal f-teal" stroke-width="2"/><text x="140" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">B</text><circle cx="260" cy="30" r="15" class="s-teal f-teal" stroke-width="2"/><text x="260" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">C</text><circle cx="140" cy="130" r="15" class="s-teal f-teal" stroke-width="2"/><text x="140" y="134.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">D</text><circle cx="260" cy="130" r="15" class="s-teal f-teal" stroke-width="2"/><text x="260" y="134.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">E</text></svg>
<p class="sol">Solution</p>
<ol><li>Count the pairs in $E$: six edges, so $e = 6$; five vertices, so $n = 5$ (the slide's "five vertices and six edges" is right).</li>
<li>Degrees: A 2 (B, D); B 3 (A, C, D); C 2 (B, E); D 3 (A, B, E); E 2 (C, D).</li>
<li>Check with the handshaking lemma: $2 + 3 + 2 + 3 + 2 = 12 = 2 \times 6$.</li></ol>
<p class="ans">Answer: $n = 5$, $e = 6$, degrees 2, 3, 2, 3, 2.</p></div>

<div class="box danger"><p class="t">Slide check: count the edges yourself</p>
<p>The other graph slide gives $E = \{(A,B), (A,C), (A,D), (B,D), (C,D), (B,E), (E,D)\}$ and says "a graph with 5 vertices and 6 edges". That list has <b>7</b> pairs, so $e = 7$ (degrees A 3, B 3, C 2, D 4, E 2, sum $14 = 2 \times 7$). Always count the pairs in $E$; never trust a stated total.</p></div>

<h2>2. Directed, undirected and weighted graphs</h2>
<ul>
<li><b>Undirected graph:</b> an edge has no direction. $(u, v)$ and $(v, u)$ are the same edge. Example: a two-way road.</li>
<li><b>Directed graph (digraph):</b> every edge has a direction, written as an ordered pair $\langle u, v \rangle$ or $u \to v$. $u$ is the <b>tail</b> (initial vertex), $v$ is the <b>head</b> (terminal vertex). $u \to v$ and $v \to u$ are different edges. Example: a one-way street, "course P is a prerequisite of Q".</li>
<li><b>Weighted graph (network):</b> every edge carries a number, its <b>weight</b> or <b>cost</b>: a distance, time, price or capacity. Either kind of graph can be weighted.</li>
</ul>
<svg viewBox="0 0 300 150" class="fig" role="img" aria-label="Directed graph: P to Q, P to R, Q to R, R to S, S to Q. P is a source; Q, R, S form a directed cycle" style="max-width:300px"><line x1="43.5" y1="67.5" x2="110.2" y2="35.5" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="116.5,32.5 109.4,40.9 105.5,32.8"/><line x1="43.5" y1="80.5" x2="110.2" y2="112.5" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="116.5,115.5 105.5,115.2 109.4,107.1"/><line x1="130" y1="41" x2="130" y2="100" class="s-purple" stroke-width="3.5"/><polygon class="d-purple" points="130,107 125.5,97 134.5,97"/><line x1="143.5" y1="115.5" x2="210.2" y2="83.5" class="s-purple" stroke-width="3.5"/><polygon class="d-purple" points="216.5,80.5 209.4,88.9 205.5,80.8"/><line x1="216.5" y1="67.5" x2="149.8" y2="35.5" class="s-purple" stroke-width="3.5"/><polygon class="d-purple" points="143.5,32.5 154.5,32.8 150.6,40.9"/><circle cx="30" cy="74" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">P</text><circle cx="130" cy="26" r="15" class="s-purple f-purple" stroke-width="2"/><text x="130" y="30.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">Q</text><circle cx="130" cy="122" r="15" class="s-purple f-purple" stroke-width="2"/><text x="130" y="126.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">R</text><circle cx="230" cy="74" r="15" class="s-purple f-purple" stroke-width="2"/><text x="230" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">S</text><text x="30" y="53" font-size="11" text-anchor="middle" class="t-green">source</text><text x="240" y="53" font-size="11" text-anchor="middle" class="t-purple">cycle Q→R→S→Q</text></svg>
<p>In the digraph above, $E = \{P \to Q,\ P \to R,\ Q \to R,\ R \to S,\ S \to Q\}$. There is an arc from P to Q but none from Q to P.</p>

<h3>Connectivity of a digraph: three levels</h3>
<svg viewBox="0 0 430 150" class="fig" role="img" aria-label="Three digraphs: strongly connected cycle (green), unilaterally connected (amber), weakly connected only (red)" style="max-width:430px"><line x1="45" y1="40" x2="78" y2="40" class="s-green" stroke-width="1.6"/><polygon class="d-green" points="85,40 75,44.5 75,35.5"/><line x1="92.4" y1="53" x2="76.1" y2="81" class="s-green" stroke-width="1.6"/><polygon class="d-green" points="72.6,87 73.7,76.1 81.5,80.7"/><line x1="57.4" y1="87" x2="41.1" y2="59" class="s-green" stroke-width="1.6"/><polygon class="d-green" points="37.6,53 46.5,59.3 38.7,63.9"/><line x1="195" y1="40" x2="228" y2="40" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="235,40 225,44.5 225,35.5"/><line x1="242.4" y1="53" x2="226.1" y2="81" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="222.6,87 223.7,76.1 231.5,80.7"/><line x1="187.6" y1="53" x2="203.9" y2="81" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="207.4,87 198.5,80.7 206.3,76.1"/><line x1="345" y1="40" x2="378" y2="40" class="s-red" stroke-width="1.6"/><polygon class="d-red" points="385,40 375,44.5 375,35.5"/><line x1="372.6" y1="87" x2="388.9" y2="59" class="s-red" stroke-width="1.6"/><polygon class="d-red" points="392.4,53 391.3,63.9 383.5,59.3"/><circle cx="30" cy="40" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">1</text><circle cx="100" cy="40" r="15" class="s-green f-green" stroke-width="2"/><text x="100" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">2</text><circle cx="65" cy="100" r="15" class="s-green f-green" stroke-width="2"/><text x="65" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">3</text><circle cx="180" cy="40" r="15" class="s-amber f-amber" stroke-width="2"/><text x="180" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">1</text><circle cx="250" cy="40" r="15" class="s-amber f-amber" stroke-width="2"/><text x="250" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">2</text><circle cx="215" cy="100" r="15" class="s-amber f-amber" stroke-width="2"/><text x="215" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">3</text><circle cx="330" cy="40" r="15" class="s-red f-red" stroke-width="2"/><text x="330" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-red">1</text><circle cx="400" cy="40" r="15" class="s-red f-red" stroke-width="2"/><text x="400" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-red">2</text><circle cx="365" cy="100" r="15" class="s-red f-red" stroke-width="2"/><text x="365" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-red">3</text><text x="65" y="138" font-size="12" text-anchor="middle" class="t-green">strongly</text><text x="215" y="138" font-size="12" text-anchor="middle" class="t-amber">unilaterally</text><text x="365" y="138" font-size="12" text-anchor="middle" class="t-red">weakly only</text></svg>
<div class="cards"><div class="card2 green"><b>Strongly connected</b>for every pair $u, v$ there is a directed path $u \to v$ <i>and</i> one $v \to u$. Example: the cycle 1→2→3→1.</div>
<div class="card2 amber"><b>Unilaterally connected</b>for every pair, a directed path exists in <i>at least one</i> direction. Example: 1→2, 2→3, 1→3 (nothing returns to 1, but every pair is linked one way).</div>
<div class="card2 red"><b>Weakly connected</b>connected only when the arrows are ignored. Example: 1→2 and 3→2: there is no directed path between 1 and 3 either way.</div></div>
<p>Each level includes the next: strongly ⇒ unilaterally ⇒ weakly connected.</p>
<div class="box danger"><p class="t">Slide check: "but not both"</p>
<p>The slides define a unilaterally connected digraph as one with a path from $u$ to $v$ or from $v$ to $u$, "but not both". Drop "but not both": the standard definition is "in at least one direction", so every strongly connected digraph is also unilaterally connected. If an exam asks for a graph that is unilaterally but <b>not</b> strongly connected, give one like 1→2, 2→3, 1→3.</p></div>

<h2>3. Terminology you must know</h2>
<svg viewBox="0 0 500 165" class="fig" role="img" aria-label="Four kinds of graph: complete graph K4, multigraph with a parallel edge and a loop, a tree, and a disconnected graph" style="max-width:500px"><line x1="45" y1="40" x2="75" y2="40" class="s-blue" stroke-width="1.6"/><line x1="90" y1="55" x2="90" y2="85" class="s-blue" stroke-width="1.6"/><line x1="75" y1="100" x2="45" y2="100" class="s-blue" stroke-width="1.6"/><line x1="30" y1="85" x2="30" y2="55" class="s-blue" stroke-width="1.6"/><line x1="40.6" y1="50.6" x2="79.4" y2="89.4" class="s-blue" stroke-width="1.6"/><line x1="79.4" y1="50.6" x2="40.6" y2="89.4" class="s-blue" stroke-width="1.6"/><line x1="175" y1="40" x2="205" y2="40" class="s-amber" stroke-width="1.6"/><line x1="213.3" y1="53.4" x2="196.7" y2="86.6" class="s-amber" stroke-width="1.6"/><line x1="166.7" y1="53.4" x2="183.3" y2="86.6" class="s-amber" stroke-width="1.6"/><line x1="291.7" y1="42.5" x2="278.3" y2="62.5" class="s-green" stroke-width="1.6"/><line x1="308.3" y1="42.5" x2="321.7" y2="62.5" class="s-green" stroke-width="1.6"/><line x1="263.3" y1="88.4" x2="256.7" y2="101.6" class="s-green" stroke-width="1.6"/><line x1="276.7" y1="88.4" x2="283.3" y2="101.6" class="s-green" stroke-width="1.6"/><line x1="415" y1="40" x2="445" y2="40" class="s-purple" stroke-width="1.6"/><line x1="460" y1="55" x2="460" y2="85" class="s-purple" stroke-width="1.6"/><line x1="445" y1="100" x2="415" y2="100" class="s-purple" stroke-width="1.6"/><path d="M175 36 Q190 16 205 36" fill="none" class="s-amber" stroke-width="1.6"/><circle cx="190" cy="116" r="11" fill="none" class="s-amber" stroke-width="2"/><circle cx="30" cy="40" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">1</text><circle cx="90" cy="40" r="15" class="s-blue f-blue" stroke-width="2"/><text x="90" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">2</text><circle cx="90" cy="100" r="15" class="s-blue f-blue" stroke-width="2"/><text x="90" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">3</text><circle cx="30" cy="100" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">4</text><circle cx="160" cy="40" r="15" class="s-amber f-amber" stroke-width="2"/><text x="160" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">1</text><circle cx="220" cy="40" r="15" class="s-amber f-amber" stroke-width="2"/><text x="220" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">2</text><circle cx="190" cy="100" r="15" class="s-amber f-amber" stroke-width="2"/><text x="190" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">3</text><circle cx="300" cy="30" r="15" class="s-green f-green" stroke-width="2"/><text x="300" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">1</text><circle cx="270" cy="75" r="15" class="s-green f-green" stroke-width="2"/><text x="270" y="79.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">2</text><circle cx="330" cy="75" r="15" class="s-green f-green" stroke-width="2"/><text x="330" y="79.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">3</text><circle cx="250" cy="115" r="15" class="s-green f-green" stroke-width="2"/><text x="250" y="119.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">4</text><circle cx="290" cy="115" r="15" class="s-green f-green" stroke-width="2"/><text x="290" y="119.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">5</text><circle cx="400" cy="40" r="15" class="s-purple f-purple" stroke-width="2"/><text x="400" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">1</text><circle cx="460" cy="40" r="15" class="s-purple f-purple" stroke-width="2"/><text x="460" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">2</text><circle cx="460" cy="100" r="15" class="s-purple f-purple" stroke-width="2"/><text x="460" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">3</text><circle cx="400" cy="100" r="15" class="s-purple f-purple" stroke-width="2"/><text x="400" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">4</text><text x="60" y="150" font-size="12" text-anchor="middle" class="t-blue">K4: 6 edges</text><text x="190" y="150" font-size="12" text-anchor="middle" class="t-amber">multigraph</text><text x="290" y="150" font-size="12" text-anchor="middle" class="t-green">tree: n−1 edges</text><text x="430" y="150" font-size="12" text-anchor="middle" class="t-purple">2 components</text></svg>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">Correct definition</th><th class="l">Edges / degrees</th></tr>
<tr><td class="l b">Complete graph $K_n$</td><td class="l">an edge between <b>every</b> pair of distinct vertices</td><td class="l">$n(n-1)/2$ edges, every degree $n-1$</td></tr>
<tr><td class="l g">$k$-regular graph</td><td class="l">every vertex has the <b>same degree</b> $k$</td><td class="l">$nk/2$ edges</td></tr>
<tr><td class="l y">Multigraph</td><td class="l">parallel edges and/or loops allowed</td><td class="l">a loop adds 2 to the degree</td></tr>
<tr><td class="l p">Cycle graph $C_n$</td><td class="l">$n$ vertices joined in one closed ring ($n \ge 3$)</td><td class="l">$n$ edges, 2-regular</td></tr>
<tr><td class="l g">Tree</td><td class="l">connected and acyclic</td><td class="l">$n - 1$ edges</td></tr>
<tr><td class="l r">Null graph</td><td class="l">$n$ vertices and no edges</td><td class="l">every vertex isolated</td></tr>
</table></div>
<div class="box danger"><p class="t">Slide check: regular, complete and cycle graph</p>
<ul><li>One slide says a regular graph is one where "each node is accessible from any other node". That describes a <b>connected</b> graph. Regular means every vertex has the same degree (the other slide has this right: "a $k$-regular graph").</li>
<li>One slide says a complete graph is one where "there is a path from one node to every other node". That is again connectedness. Complete needs a direct <b>edge</b> between every pair, which is why it has $n(n-1)/2$ edges.</li>
<li>"A graph having a cycle is called a cycle graph" is loose: a graph that merely <i>contains</i> a cycle is called <b>cyclic</b>; the cycle graph $C_n$ is a graph that <i>is</i> one cycle.</li></ul></div>
<div class="tw"><table>
<tr><th class="l">Term</th><th class="l">Meaning</th><th class="l">Example (graphs above)</th></tr>
<tr><td class="l">Adjacent vertices</td><td class="l">$u$ and $v$ are adjacent (neighbours) if an edge joins them</td><td class="l">A and B are adjacent; A and D are not</td></tr>
<tr><td class="l">Incident</td><td class="l">an edge is incident on the two vertices it joins</td><td class="l">edge (D, E) is incident on D and E</td></tr>
<tr><td class="l">Degree $\deg(v)$</td><td class="l">number of edges incident on $v$ (undirected)</td><td class="l">$\deg(B) = 3$, $\deg(E) = 1$</td></tr>
<tr><td class="l">In-degree, out-degree</td><td class="l">digraph: number of arcs coming in / going out</td><td class="l">P: in 0, out 2. Q: in 2, out 1</td></tr>
<tr><td class="l">Source, sink</td><td class="l">digraph vertex with in-degree 0 / out-degree 0</td><td class="l">P is a source</td></tr>
<tr><td class="l">Isolated vertex</td><td class="l">degree 0</td><td class="l">none here</td></tr>
<tr><td class="l">Pendant (leaf) vertex</td><td class="l">degree 1</td><td class="l">E</td></tr>
<tr><td class="l">Loop (self-loop)</td><td class="l">an edge from a vertex to itself</td><td class="l">none (a loop adds 2 to the degree)</td></tr>
<tr><td class="l">Parallel (multiple) edges</td><td class="l">two or more edges joining the same pair</td><td class="l">none</td></tr>
<tr><td class="l">Simple graph</td><td class="l">no loops and no parallel edges; otherwise a <b>multigraph</b></td><td class="l">both graphs above are simple</td></tr>
<tr><td class="l">Path</td><td class="l">sequence of vertices $v_0, v_1, \dots, v_k$, each consecutive pair joined by an edge (arc in the right direction for a digraph)</td><td class="l">A, B, D, E</td></tr>
<tr><td class="l">Length of a path</td><td class="l">number of edges on it ($k$), or the sum of weights in a weighted graph</td><td class="l">A, B, D, E has length 3</td></tr>
<tr><td class="l">Simple path</td><td class="l">a path with no repeated vertex</td><td class="l">A, B, D, E is simple; A, B, C, A, B is not</td></tr>
<tr><td class="l">Cycle (circuit)</td><td class="l">a path of length at least 1 (at least 3 in a simple undirected graph) that starts and ends at the same vertex, with no other repeated vertex</td><td class="l">A, B, C, A and B, C, D, B. Digraph: Q, R, S, Q</td></tr>
<tr><td class="l">Acyclic</td><td class="l">has no cycle. A directed acyclic graph is a <b>DAG</b></td><td class="l">a tree is acyclic</td></tr>
<tr><td class="l">Connected (undirected)</td><td class="l">there is a path between every pair of vertices</td><td class="l">the graph A to E is connected</td></tr>
<tr><td class="l">Connected component</td><td class="l">a maximal connected piece of an undirected graph</td><td class="l">a connected graph has exactly 1</td></tr>
<tr><td class="l">Strongly connected (digraph)</td><td class="l">a directed path from every vertex to every other vertex</td><td class="l">the digraph is not (nothing reaches P); {Q, R, S} is strongly connected</td></tr>
<tr><td class="l">Weakly connected (digraph)</td><td class="l">connected when the arrows are ignored</td><td class="l">the digraph P to S is weakly connected</td></tr>
<tr><td class="l">Complete graph $K_n$</td><td class="l">every pair of distinct vertices joined by an edge</td><td class="l">$K_4$ has 6 edges</td></tr>
<tr><td class="l">Subgraph</td><td class="l">$G' = (V', E')$ with $V' \subseteq V$, $E' \subseteq E$</td><td class="l">triangle A, B, C</td></tr>
<tr><td class="l">Spanning subgraph</td><td class="l">a subgraph that contains <b>all</b> the vertices</td><td class="l">a spanning tree (lesson 4.17)</td></tr>
<tr><td class="l">Tree, forest</td><td class="l">tree: connected and acyclic. Forest: acyclic (a set of trees)</td><td class="l">a tree on $n$ vertices has $n-1$ edges</td></tr>
<tr><td class="l">Dense, sparse</td><td class="l">dense: $e$ close to $n^2$. Sparse: $e$ much less than $n^2$</td><td class="l">road maps are sparse</td></tr>
</table></div>

<h2>4. Formulas to memorise</h2>
<div class="box formula"><p class="t">Formulas to memorise</p>
<ul>
<li><b>Handshaking lemma</b> (undirected): $$\sum_{v \in V} \deg(v) = 2e$$ because every edge adds 1 to the degree of each of its two ends.</li>
<li>So the number of vertices of <b>odd degree is always even</b>.</li>
<li>Digraph: $$\sum_{v} \text{indeg}(v) = \sum_{v} \text{outdeg}(v) = e$$</li>
<li>Maximum number of edges in a simple graph on $n$ vertices: undirected $\dfrac{n(n-1)}{2}$ (this is $K_n$); directed $n(n-1)$.</li>
<li>In a simple graph, $0 \le \deg(v) \le n - 1$.</li>
<li>A tree on $n$ vertices has exactly $n - 1$ edges. A connected graph on $n$ vertices has at least $n - 1$ edges. A forest with $k$ trees has $n - k$ edges.</li>
</ul></div>

<h2>5. Degrees in C</h2>
<p>When the graph is stored as an adjacency matrix (lesson 4.13), the degree of vertex $i$ is the sum of row $i$. This lab-style program checks the handshaking lemma for the graph A to E.</p>
<pre><code>#include &lt;stdio.h&gt;
#define N 5

int main(void) {
    /* undirected graph A-B, A-C, B-C, B-D, C-D, D-E */
    int adj[N][N] = {
        {0, 1, 1, 0, 0},
        {1, 0, 1, 1, 0},
        {1, 1, 0, 1, 0},
        {0, 1, 1, 0, 1},
        {0, 0, 0, 1, 0}
    };
    int i, j, deg, sum = 0;
    for (i = 0; i &lt; N; i++) {
        deg = 0;
        for (j = 0; j &lt; N; j++)
            deg += adj[i][j];          /* row sum = degree */
        printf("deg(%c) = %d\n", 'A' + i, deg);
        sum += deg;
    }
    printf("sum of degrees = %d, edges = %d\n", sum, sum / 2);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>deg(A) = 2
deg(B) = 3
deg(C) = 3
deg(D) = 3
deg(E) = 1
sum of degrees = 12, edges = 6</code></pre>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">For the undirected graph A to E above, find the degree of every vertex, verify the handshaking lemma, and list all cycles.</p>
<p class="sol">Solution</p>
<ol><li>A: edges AB, AC, so $\deg(A) = 2$. B: BA, BC, BD, so 3. C: CA, CB, CD, so 3. D: DB, DC, DE, so 3. E: ED, so 1.</li>
<li>Sum $= 2 + 3 + 3 + 3 + 1 = 12 = 2 \times 6 = 2e$. Verified.</li>
<li>Odd-degree vertices: B, C, D, E: four of them, an even number, as the lemma predicts.</li>
<li>Cycles: A-B-C-A, B-C-D-B and the 4-cycle A-B-D-C-A. E lies on no cycle (degree 1).</li></ol>
<p class="ans">Answer: degrees 2, 3, 3, 3, 1; sum 12 = 2e; three cycles: ABCA, BCDB, ABDCA.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">For the digraph P, Q, R, S above, give in-degree and out-degree of each vertex, a simple directed path from P to S, a directed cycle, and say whether the graph is strongly connected.</p>
<p class="sol">Solution</p>
<ol><li>Arcs: P→Q, P→R, Q→R, R→S, S→Q (e = 5).</li>
<li>P: in 0, out 2. Q: in 2 (from P, S), out 1. R: in 2 (from P, Q), out 1. S: in 1, out 1.</li>
<li>Check: in-degrees $0+2+2+1 = 5$, out-degrees $2+1+1+1 = 5$, both equal $e$.</li>
<li>Path P to S: P→R→S (length 2) or P→Q→R→S (length 3).</li>
<li>Directed cycle: Q→R→S→Q.</li>
<li>Strongly connected? No arc enters P, so no vertex can reach P. Not strongly connected. Ignoring directions it is connected, so it is <b>weakly connected</b>.</li></ol>
<p class="ans">Answer: P (0, 2), Q (2, 1), R (2, 1), S (1, 1); path P→R→S; cycle Q→R→S→Q; weakly but not strongly connected.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">(a) How many edges does $K_6$ have? (b) Can a simple graph on 4 vertices have degrees 3, 3, 3, 1? (c) Can a graph have degrees 3, 3, 3, 3, 3?</p>
<p class="sol">Solution</p>
<ol><li>(a) $\dfrac{n(n-1)}{2} = \dfrac{6 \times 5}{2} = 15$ edges.</li>
<li>(b) The sum is 10, which is even, so the lemma allows it. But each degree-3 vertex in a simple 4-vertex graph is joined to all three others, so the fourth vertex is joined to all three degree-3 vertices and has degree 3, not 1. Impossible.</li>
<li>(c) Sum $= 15$, which is odd. By the handshaking lemma the sum must be $2e$, which is even. Impossible for any graph.</li></ol>
<p class="ans">Answer: (a) 15; (b) no; (c) no (odd degree sum).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">The graph below has 9 vertices and 7 edges. How many connected components does it have, and how many edges must be added (at least) to make it connected?</p>
<svg viewBox="0 0 350 130" class="fig" role="img" aria-label="Graph with three components: triangle 0-1-2 (blue), edge 3-4 (green), path 5-6-7-8 (purple)" style="max-width:350px"><line x1="45" y1="30" x2="95" y2="30" class="s-blue" stroke-width="3.5"/><line x1="102.6" y1="43" x2="77.4" y2="87" class="s-blue" stroke-width="3.5"/><line x1="37.4" y1="43" x2="62.6" y2="87" class="s-blue" stroke-width="3.5"/><line x1="170" y1="45" x2="170" y2="85" class="s-green" stroke-width="3.5"/><line x1="255" y1="30" x2="305" y2="30" class="s-purple" stroke-width="3.5"/><line x1="320" y1="45" x2="320" y2="85" class="s-purple" stroke-width="3.5"/><line x1="305" y1="100" x2="255" y2="100" class="s-purple" stroke-width="3.5"/><circle cx="30" cy="30" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">0</text><circle cx="110" cy="30" r="15" class="s-blue f-blue" stroke-width="2"/><text x="110" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">1</text><circle cx="70" cy="100" r="15" class="s-blue f-blue" stroke-width="2"/><text x="70" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">2</text><circle cx="170" cy="30" r="15" class="s-green f-green" stroke-width="2"/><text x="170" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">3</text><circle cx="170" cy="100" r="15" class="s-green f-green" stroke-width="2"/><text x="170" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">4</text><circle cx="240" cy="30" r="15" class="s-purple f-purple" stroke-width="2"/><text x="240" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">5</text><circle cx="320" cy="30" r="15" class="s-purple f-purple" stroke-width="2"/><text x="320" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">6</text><circle cx="320" cy="100" r="15" class="s-purple f-purple" stroke-width="2"/><text x="320" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">7</text><circle cx="240" cy="100" r="15" class="s-purple f-purple" stroke-width="2"/><text x="240" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">8</text></svg>
<p class="sol">Solution</p>
<ol><li>Start at 0: reach 1, 2. Component 1 = {0, 1, 2}.</li>
<li>Next unreached vertex 3: reach 4. Component 2 = {3, 4}.</li>
<li>Next unreached vertex 5: reach 6, 7, 8. Component 3 = {5, 6, 7, 8}.</li>
<li>$k$ components need at least $k - 1$ new edges to join them (each new edge can merge only two components).</li></ol>
<p class="ans">Answer: 3 components; at least 2 more edges. (Lesson 4.15 counts components in C with DFS.)</p></div>

<h2>6. Click through: classifying a graph completely</h2>
<p>A typical 5-mark part says "for the given graph find the degrees, a path, a cycle, and state whether it is simple, connected, complete, regular". Click through the full routine on the slide graph with seven edges, $E = \{AB, AC, AD, BD, CD, BE, ED\}$.</p>
<div class="steps">
<div class="st"><b>Step 1: count.</b> $n = 5$ vertices, $e = 7$ edges (count the pairs, do not trust the slide's "6").</div>
<div class="st"><b>Step 2: degrees.</b> A: B, C, D → 3. B: A, D, E → 3. C: A, D → 2. D: A, B, C, E → 4. E: B, D → 2.</div>
<div class="st"><b>Step 3: handshaking check.</b> $3 + 3 + 2 + 4 + 2 = 14 = 2 \times 7$. Odd-degree vertices: A and B, two of them (even, as required).</div>
<div class="st"><b>Step 4: simple?</b> No pair is repeated and no $(v, v)$ appears, so it is simple.</div>
<div class="st"><b>Step 5: connected?</b> From A we reach B, C, D directly and E through B. Every vertex is reachable, so it is connected (one component).</div>
<div class="st"><b>Step 6: complete?</b> $K_5$ needs $5 \times 4 / 2 = 10$ edges; we have 7. Missing pairs: BC, CE, AE. Not complete.</div>
<div class="st"><b>Step 7: regular?</b> Degrees 3, 3, 2, 4, 2 are not all equal. Not regular.</div>
<div class="st"><b>Step 8: a simple path and cycles.</b> Path C, A, B, E (length 3, no repeated vertex). Cycles: A-B-D-A, A-C-D-A, B-D-E-B, and longer ones such as A-C-D-E-B-A.</div>
<div class="st"><b>Step 9: tree?</b> A tree on 5 vertices has 4 edges; 7 &gt; 4 and there are cycles. To get a spanning tree you would delete $e - n + 1 = 7 - 5 + 1 = 3$ edges.</div>
</div>

<h2>7. Try it first</h2>
<p>A simple graph has 6 vertices, each of degree 3. How many edges does it have, and could it instead have 7 vertices of degree 3?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden>
<p>Sum of degrees $= 6 \times 3 = 18 = 2e$, so $e = 9$. With 7 vertices of degree 3 the sum would be 21, which is odd: impossible by the handshaking lemma. (Odd-regular graphs need an even number of vertices.)</p></div></div>
<p>A digraph has arcs 1→2, 2→3, 3→1, 3→4. Is it strongly, unilaterally or only weakly connected?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden>
<p>From 4 nothing leaves, so 4 cannot reach 1: not strongly connected. Every pair is joined in at least one direction (1, 2, 3 reach each other and all reach 4), so it is <b>unilaterally connected</b> (and therefore also weakly connected). Strongly connected components: {1, 2, 3} and {4}.</p></div></div>

<div class="box tip"><p class="t">Exam tip: how definition questions are marked</p>
<p>For "define with an example" questions, each term usually earns 1 mark: half for a precise sentence, half for a small labelled figure. Draw <b>one</b> graph and one digraph at the start and point at them for every term (as in exam question 1 below). It saves time and the examiner sees you understand the term, not just the words.</p></div>
<div class="box exam"><p class="t">Past papers</p>
<p>Both supplied BACSE105 papers are CAT-1 papers (Modules 1 and 2), so neither has a graph question. Graphs come in CAT-2 and the FAT. Expect a definitions part (2 to 5 marks) attached to a traversal or shortest-path question; the questions below follow that pattern.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing $\sum \deg(v) = e$. It is $2e$ for an undirected graph; only for digraphs is each of $\sum$ in-degree and $\sum$ out-degree equal to $e$.</li>
<li>Calling a path with repeated vertices "simple". Simple means no vertex repeats.</li>
<li>Saying a digraph is strongly connected because it "looks connected". Check that every vertex can reach every other along the arrows.</li>
<li>Forgetting that a loop adds 2 to the degree of its vertex.</li>
<li>Mixing up a tree's $n - 1$ edges with $K_n$'s $n(n-1)/2$ edges.</li>
<li>Calling a graph "complete" because it is connected. Connected needs a path between every pair; complete needs an edge.</li>
<li>Calling a graph "regular" because it is connected or symmetric-looking. Check that all degrees are equal.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Handshaking lemma</div><div class="bk">$\sum \deg(v) = 2e$; so the number of odd-degree vertices is even.</div></div>
<div class="flip"><div class="fr">Max edges, simple graph on $n$ vertices</div><div class="bk">Undirected $n(n-1)/2$ (that is $K_n$); directed $n(n-1)$.</div></div>
<div class="flip"><div class="fr">Pendant vs isolated vertex</div><div class="bk">Pendant (leaf): degree 1. Isolated: degree 0.</div></div>
<div class="flip"><div class="fr">Source and sink (digraph)</div><div class="bk">Source: in-degree 0, out-degree &gt; 0. Sink: out-degree 0, in-degree &gt; 0.</div></div>
<div class="flip"><div class="fr">Simple path vs cycle</div><div class="bk">Simple path: no repeated vertex. Cycle: closed path, first = last vertex, nothing else repeated.</div></div>
<div class="flip"><div class="fr">Strong / unilateral / weak</div><div class="bk">Paths both ways for every pair / at least one way / only if arrows are ignored.</div></div>
<div class="flip"><div class="fr">$k$-regular graph on $n$ vertices</div><div class="bk">Every degree is $k$; it has $nk/2$ edges.</div></div>
<div class="flip"><div class="fr">Tree, forest</div><div class="bk">Tree: connected, acyclic, $n - 1$ edges. Forest of $k$ trees: $n - k$ edges.</div></div>
</div>
`,
  quiz: [
    {q: 'A simple undirected graph has degrees 4, 3, 3, 2, 2. How many edges does it have?', o: ['14', '7', '5', '28'], a: 1, w: 'Sum of degrees = 14 = 2e, so e = 7 (handshaking lemma).'},
    {q: 'The maximum number of edges in a simple undirected graph with 8 vertices is:', o: ['56', '64', '28', '8'], a: 2, w: 'n(n-1)/2 = 8 x 7 / 2 = 28. 56 is the maximum for a simple digraph.'},
    {q: 'In a digraph, the sum of all in-degrees equals:', o: ['twice the number of edges', 'the number of edges', 'the number of vertices', 'the sum of degrees minus e'], a: 1, w: 'Every arc enters exactly one vertex, so it adds exactly 1 to the total in-degree.'},
    {q: 'A vertex of degree 1 is called:', o: ['isolated', 'a source', 'pendant', 'a loop'], a: 2, w: 'A pendant (leaf) vertex has exactly one edge; an isolated vertex has none.'},
    {q: 'A directed graph in which every vertex can reach every other vertex by a directed path is:', o: ['weakly connected', 'strongly connected', 'complete', 'acyclic'], a: 1, w: 'That is the definition of strongly connected.'},
    {q: 'Which degree sequence is impossible for any undirected graph?', o: ['2, 2, 2', '1, 1', '3, 2, 2, 1', '3, 3, 1'], a: 3, w: 'The sum 3 + 3 + 1 = 7 is odd, but the degree sum must be 2e (even). (3, 2, 2, 1 sums to 8 and is realisable.)'},
    {q: 'A tree with 12 vertices has how many edges?', o: ['12', '11', '66', '13'], a: 1, w: 'A tree on n vertices always has n - 1 edges.'},
    {q: 'The class slide lists E = {(A,B),(A,C),(A,D),(B,D),(C,D),(B,E),(E,D)} for V = {A,...,E}. How many edges is that?', o: ['5', '6', '7', '10'], a: 2, w: 'Count the pairs: there are 7. The slide text says 6, which is a miscount; 10 would be K5 and 5 is the number of vertices.'},
    {q: 'A k-regular graph is one in which:', o: ['every vertex can reach every other vertex', 'every vertex has the same degree k', 'there is an edge between every pair of vertices', 'there are k connected components'], a: 1, w: 'Regular means equal degrees. Reachability is connectedness, an edge for every pair is completeness, and components have nothing to do with regularity.'},
    {q: 'How many edges does a 4-regular graph on 10 vertices have?', o: ['40', '20', '14', '45'], a: 1, w: 'Sum of degrees = 10 x 4 = 40 = 2e, so e = 20. 40 forgets to halve; 45 is K10.'},
    {q: 'Digraph with arcs 1→2, 2→3, 1→3. It is:', o: ['strongly connected', 'unilaterally but not strongly connected', 'only weakly connected', 'disconnected'], a: 1, w: 'Every pair is joined in at least one direction (1 reaches 2 and 3, 2 reaches 3), but nothing reaches 1, so it is not strong. Weakly-only would need a pair with no directed path either way.'},
    {q: 'A loop at vertex v adds how much to deg(v)?', o: ['0', '1', '2', 'depends on the direction'], a: 2, w: 'Both ends of the loop are at v, so it is counted twice. That keeps the handshaking lemma sum = 2e true for multigraphs.'},
    {q: 'A forest has 20 vertices and 3 trees. How many edges does it have?', o: ['19', '17', '23', '20'], a: 1, w: 'Each tree with n_i vertices has n_i - 1 edges; summing gives n - k = 20 - 3 = 17. 19 would be a single tree.'},
    {q: 'In a digraph, a vertex with positive in-degree and zero out-degree is a:', o: ['source', 'sink', 'pendant vertex', 'cut vertex'], a: 1, w: 'A sink only receives arcs. A source only sends, a pendant vertex has total degree 1, and a cut vertex disconnects the graph when removed.'}
  ],
  exam: [
    {q: 'Define the following with an example for each: (i) directed and undirected graph (ii) weighted graph (iii) degree, in-degree and out-degree (iv) path and simple path (v) cycle (vi) connected graph and connected component (vii) strongly connected digraph (viii) complete graph. (10 marks)', m: 10, ans: String.raw`<p>Draw one small undirected graph (for example A, B, C, D, E with edges AB, AC, BC, BD, CD, DE) and one small digraph (P→Q, P→R, Q→R, R→S, S→Q) and use them for every part.</p>
<ol>
<li><b>Graph</b> $G = (V, E)$: a set of vertices and a set of edges joining pairs of them. <b>Undirected</b>: an edge $(u, v)$ has no direction, $(u, v) = (v, u)$. <b>Directed</b>: every edge is an ordered pair $u \to v$ with tail $u$ and head $v$.</li>
<li><b>Weighted graph</b>: each edge has a number (cost, distance) attached, e.g. a road map with distances in km.</li>
<li><b>Degree</b> of $v$ = number of edges incident on $v$ ($\deg(B) = 3$). In a digraph, <b>in-degree</b> = arcs entering $v$, <b>out-degree</b> = arcs leaving $v$ (Q: in 2, out 1). Handshaking lemma: $\sum \deg(v) = 2e$.</li>
<li><b>Path</b>: a sequence of vertices with consecutive vertices adjacent (A, B, D, E). <b>Length</b> = number of edges. <b>Simple path</b>: no vertex repeated.</li>
<li><b>Cycle</b>: a path that starts and ends at the same vertex with no other repetition (A, B, C, A). A graph without cycles is <b>acyclic</b>.</li>
<li><b>Connected</b>: a path exists between every pair of vertices. <b>Connected component</b>: a maximal connected subgraph; e.g. a graph with pieces {0, 1, 2}, {3, 4}, {5, 6, 7, 8} has 3 components.</li>
<li><b>Strongly connected</b>: in a digraph, a directed path from every vertex to every other. The digraph above is not (no arc enters P) but {Q, R, S} is a strongly connected component. If it is connected only after ignoring directions it is <b>weakly connected</b>.</li>
<li><b>Complete graph</b> $K_n$: every pair of distinct vertices is adjacent; it has $n(n-1)/2$ edges ($K_4$: 6 edges).</li>
</ol>`},
    {q: 'State and prove the handshaking lemma. Hence show that every undirected graph has an even number of vertices of odd degree. A graph has 10 edges; 4 vertices have degree 3 and the rest have degree 2. How many vertices does it have? (6 marks)', m: 6, ans: String.raw`<p><b>Lemma:</b> in any undirected graph, $\sum_{v} \deg(v) = 2e$.</p>
<p><b>Proof:</b> each edge $(u, v)$ is counted once in $\deg(u)$ and once in $\deg(v)$ (a loop is counted twice at its vertex). So every edge contributes exactly 2 to the sum, and the total is $2e$.</p>
<p><b>Corollary:</b> split the sum into even-degree and odd-degree vertices: $\sum_{\text{odd}} \deg(v) = 2e - \sum_{\text{even}} \deg(v)$, which is even. A sum of odd numbers is even only when there is an even number of them. So the number of odd-degree vertices is even.</p>
<p><b>Numerical:</b> let there be $n$ vertices. $4 \times 3 + (n - 4) \times 2 = 2 \times 10 = 20$, so $12 + 2n - 8 = 20$, $2n = 16$, $n = 8$.</p>
<p class="ans">Answer: 8 vertices.</p>`},
    {q: 'For the digraph with arcs 1→2, 1→3, 2→3, 3→4, 4→2, 4→5, find (a) in-degree and out-degree of every vertex and verify that their sums are equal (b) all simple directed paths from 1 to 5 (c) all directed cycles (d) whether the graph is strongly connected, giving a reason. (8 marks)', m: 8, ans: String.raw`<p>(a) Out-degrees: 1: 2, 2: 1, 3: 1, 4: 2, 5: 0. In-degrees: 1: 0, 2: 2 (from 1, 4), 3: 2 (from 1, 2), 4: 1, 5: 1. Sum of out-degrees = 6 = sum of in-degrees = number of arcs.</p>
<p>(b) Every path to 5 must end 4→5, and 4 is entered only from 3. Paths: 1→3→4→5 and 1→2→3→4→5.</p>
<p>(c) The only directed cycle is 2→3→4→2.</p>
<p>(d) Not strongly connected: vertex 1 has in-degree 0, so no vertex can reach 1; also 5 has out-degree 0 (a sink), so 5 reaches nothing. It is weakly connected. Its strongly connected components are {1}, {2, 3, 4}, {5}.</p>`},
    {q: 'Differentiate between (i) a complete graph and a connected graph (ii) a regular graph and a complete graph (iii) a simple graph and a multigraph (iv) a path and a cycle. Give a small example of each. (8 marks)', m: 8, ans: String.raw`<p>(2 marks each: 1 for the difference, 1 for examples.)</p>
<div class="tw"><table><tr><th class="l"></th><th class="l">First term</th><th class="l">Second term</th></tr>
<tr><td class="l">(i)</td><td class="l b"><b>Complete</b> $K_n$: a direct edge between every pair; $n(n-1)/2$ edges. $K_4$: 4 vertices, 6 edges.</td><td class="l g"><b>Connected</b>: a path (possibly through other vertices) between every pair. Path A-B-C-D is connected with only 3 edges.</td></tr>
<tr><td class="l">(ii)</td><td class="l b"><b>Regular</b>: all degrees equal. The cycle $C_4$ is 2-regular but not complete (opposite corners are not adjacent).</td><td class="l g"><b>Complete</b>: every pair adjacent. Every $K_n$ is $(n-1)$-regular, but not every regular graph is complete.</td></tr>
<tr><td class="l">(iii)</td><td class="l b"><b>Simple</b>: no loops, no parallel edges. A triangle.</td><td class="l g"><b>Multigraph</b>: loops and/or parallel edges allowed, e.g. two edges between A and B and a loop at C.</td></tr>
<tr><td class="l">(iv)</td><td class="l b"><b>Path</b>: sequence of adjacent vertices $v_0, \dots, v_k$; simple if no vertex repeats. A-B-D-E.</td><td class="l g"><b>Cycle</b>: a closed path, $v_0 = v_k$, no other repeat; at least 3 edges in a simple graph. A-B-C-A.</td></tr></table></div>
<p>Key relations: complete ⇒ connected and regular; tree ⇒ connected but acyclic.</p>`},
    {q: 'For the digraph with arcs A→B, B→C, C→A, C→D, D→E, E→D: (a) give the in-degree and out-degree of each vertex (b) identify any source and sink (c) find the strongly connected components (d) state whether the digraph is strongly, unilaterally or weakly connected. (6 marks)', m: 6, ans: String.raw`<p>(a) A: in 1 (C), out 1. B: in 1, out 1. C: in 1, out 2 (A, D). D: in 2 (C, E), out 1. E: in 1, out 1. Totals: in 6 = out 6 = number of arcs.</p>
<p>(b) No vertex has in-degree 0 and none has out-degree 0, so there is no source and no sink.</p>
<p>(c) A→B→C→A is a cycle, so {A, B, C} is strongly connected. D→E→D is a cycle, so {D, E} is strongly connected. There is an arc C→D but no way back from {D, E} to {A, B, C}. SCCs: {A, B, C} and {D, E}.</p>
<p>(d) Not strongly connected (D cannot reach A). Every pair is joined in at least one direction (anything in {A, B, C} reaches D and E), so it is <b>unilaterally connected</b>, and hence also weakly connected.</p>`},
    {q: 'A connected simple graph has 10 vertices and 14 edges. (a) What is the sum of its degrees? (b) How many edges must be deleted to obtain a spanning tree? (c) What is the largest number of edges it could have? (d) Can every vertex have degree 3? (5 marks)', m: 5, ans: String.raw`<p>(a) $\sum \deg(v) = 2e = 28$.</p>
<p>(b) A spanning tree has $n - 1 = 9$ edges, so delete $e - n + 1 = 14 - 9 = 5$ edges (each deletion breaks one independent cycle).</p>
<p>(c) $n(n-1)/2 = 10 \times 9 / 2 = 45$.</p>
<p>(d) All degrees 3 would give a sum of 30, but the sum must be 28. So no; the degrees must average $2.8$.</p>`},
    {q: 'Write a C program that reads the adjacency matrix of a directed graph with n vertices and prints the in-degree and out-degree of every vertex, and lists all sources and sinks. (6 marks)', m: 6, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#define MAX 20

int main(void) {
    int adj[MAX][MAX], n, i, j, in, out;
    scanf("%d", &amp;n);
    for (i = 0; i &lt; n; i++)
        for (j = 0; j &lt; n; j++)
            scanf("%d", &amp;adj[i][j]);
    for (i = 0; i &lt; n; i++) {
        in = out = 0;
        for (j = 0; j &lt; n; j++) {
            out += adj[i][j];          /* row i: arcs leaving i    */
            in  += adj[j][i];          /* column i: arcs entering i */
        }
        printf("vertex %d: in %d, out %d", i, in, out);
        if (in == 0 &amp;&amp; out &gt; 0) printf("  source");
        if (out == 0 &amp;&amp; in &gt; 0) printf("  sink");
        printf("\n");
    }
    return 0;
}</code></pre>
<p>For input <code>4</code> and rows <code>0 1 1 0 / 0 0 1 0 / 0 0 0 1 / 0 0 0 0</code> (arcs 0→1, 0→2, 1→2, 2→3) it prints: vertex 0: in 0, out 2 source; vertex 1: in 1, out 1; vertex 2: in 2, out 1; vertex 3: in 1, out 0 sink. Time $O(n^2)$. (2 marks reading, 3 marks degree loops, 1 mark source/sink test.)</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-13',
  mod: 4,
  title: 'Representing graphs: adjacency matrix, adjacency list, incidence matrix',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Before a program can traverse a graph it must store it. Your slides list three ways: a 2-D array of 0s and 1s (adjacency matrix, the "sequential" representation), an array of linked lists (adjacency list, the "linked" representation) and the adjacency multi-list (one shared node per edge). Textbooks add the vertex-by-edge incidence matrix. Exams ask you to draw them for a given graph and to compare them.</p>
<div class="cards"><div class="card2 blue"><b>Adjacency matrix</b>$n \times n$ array; $O(1)$ edge test; $O(n^2)$ memory.</div>
<div class="card2 green"><b>Adjacency list</b>array of linked lists; $O(n + e)$ memory; best for sparse graphs.</div>
<div class="card2 purple"><b>Adjacency multi-list</b>one node per edge, shared by the lists of both ends.</div>
<div class="card2 amber"><b>Incidence matrix</b>$n \times e$ array, one column per edge.</div></div>

<h2>1. Adjacency matrix</h2>
<div class="box def"><p class="t">Definition: adjacency matrix (bit matrix, Boolean matrix)</p>
<p>Number the vertices $0, 1, \dots, n-1$ (or A, B, ...). The adjacency matrix is the $n \times n$ array</p>
$$A[i][j] = \begin{cases} 1 & \text{if there is an edge from } i \text{ to } j \\ 0 & \text{otherwise} \end{cases}$$
<ul>
<li>Undirected graph: $A$ is <b>symmetric</b> ($A[i][j] = A[j][i]$); row sum = column sum = degree.</li>
<li>Digraph: row $i$ sum = out-degree of $i$; column $j$ sum = in-degree of $j$. Not symmetric in general.</li>
<li>Weighted graph: store the weight, $A[i][j] = w(i, j)$, and 0 or $\infty$ where there is no edge. This is the <b>cost matrix</b> used by Prim and Dijkstra.</li>
<li>Space: $n^2$ entries, whatever the number of edges. Test "is $(i, j)$ an edge?" in $O(1)$; list the neighbours of $i$ in $O(n)$.</li>
</ul></div>

<svg viewBox="0 0 330 150" class="fig" role="img" aria-label="Undirected graph A to E: AB, AC, BC, BD, CD, DE" style="max-width:330px"><line x1="43.2" y1="66.9" x2="106.8" y2="33.1" class="s-teal" stroke-width="1.6"/><line x1="43.2" y1="81.1" x2="106.8" y2="114.9" class="s-teal" stroke-width="1.6"/><line x1="120" y1="41" x2="120" y2="107" class="s-teal" stroke-width="1.6"/><line x1="133.2" y1="33.1" x2="196.8" y2="66.9" class="s-teal" stroke-width="1.6"/><line x1="133.2" y1="114.9" x2="196.8" y2="81.1" class="s-teal" stroke-width="1.6"/><line x1="225" y1="74" x2="285" y2="74" class="s-teal" stroke-width="1.6"/><circle cx="30" cy="74" r="15" class="s-teal f-teal" stroke-width="2"/><text x="30" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">A</text><circle cx="120" cy="26" r="15" class="s-teal f-teal" stroke-width="2"/><text x="120" y="30.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">B</text><circle cx="120" cy="122" r="15" class="s-teal f-teal" stroke-width="2"/><text x="120" y="126.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">C</text><circle cx="210" cy="74" r="15" class="s-teal f-teal" stroke-width="2"/><text x="210" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">D</text><circle cx="300" cy="74" r="15" class="s-teal f-teal" stroke-width="2"/><text x="300" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-teal">E</text></svg>
<div class="tw"><table>
<tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr>
<tr><th>A</th><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><th>B</th><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><th>C</th><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td></tr>
<tr><th>D</th><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><th>E</th><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
</table></div>
<p>The diagonal is all 0 (no loops) and the matrix is symmetric. The number of 1s is $12 = 2e$.</p>
<div class="box danger"><p class="t">Slide check: "number of 1s = number of edges"</p>
<p>The slides say the number of 1s in an adjacency matrix equals the number of edges. That is true for a <b>directed</b> graph only. In an undirected graph each edge sets two entries, $A[i][j]$ and $A[j][i]$, so the number of 1s is $2e$ (here $12 = 2 \times 6$). The same slide is right that the matrix depends on the order of the vertices: reorder them and you get a different (but equivalent) matrix.</p></div>

<h2>2. Adjacency list</h2>
<div class="box def"><p class="t">Definition: adjacency list (linked representation)</p>
<p>Keep an array <code>head[0..n-1]</code> of pointers. <code>head[i]</code> is the start of a singly linked list (Module 2) holding one node for every neighbour of $i$.</p>
<ul>
<li>Undirected graph: each edge $(u, v)$ appears twice (v in u's list, u in v's list), so there are $2e$ list nodes.</li>
<li>Digraph: arc $u \to v$ appears once, in u's list; there are $e$ list nodes. Length of list $i$ = out-degree of $i$.</li>
<li>Weighted graph: add a <code>weight</code> field to each node.</li>
<li>Space: $O(n + e)$. Listing the neighbours of $i$ costs $O(\deg(i))$, but testing one particular edge $(i, j)$ means walking list $i$: $O(\deg(i))$.</li>
</ul></div>
<div class="tw"><table>
<tr><th>head[ ]</th><th class="l">list</th></tr>
<tr><td>A</td><td class="l">→ B → C → NULL</td></tr>
<tr><td>B</td><td class="l">→ A → C → D → NULL</td></tr>
<tr><td>C</td><td class="l">→ A → B → D → NULL</td></tr>
<tr><td>D</td><td class="l">→ B → C → E → NULL</td></tr>
<tr><td>E</td><td class="l">→ D → NULL</td></tr>
</table></div>
<svg viewBox="0 0 432 214" class="fig" role="img" aria-label="Adjacency lists of the graph A to E: an array of head pointers, each pointing to a linked list of neighbour nodes ending in NULL" style="max-width:432px"><text x="40" y="16" font-size="11" text-anchor="middle" class="t-mute">head[ ]</text><rect x="22" y="24" width="36" height="26" class="s-purple f-purple" stroke-width="1.5"/><text x="40" y="42" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">A</text><line x1="52" y1="37" x2="89" y2="37" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="96,37 88,33 88,41"/><rect x="96" y="24" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="130" y="24" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="113" y="42" font-size="13" text-anchor="middle" class="t-blue">B</text><circle cx="140" cy="37" r="2.5" class="d-blue"/><line x1="140" y1="37" x2="173" y2="37" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="180,37 172,33 172,41"/><rect x="180" y="24" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="214" y="24" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="197" y="42" font-size="13" text-anchor="middle" class="t-blue">C</text><circle cx="224" cy="37" r="2.5" class="d-blue"/><line x1="224" y1="37" x2="238" y2="37" class="s-red" stroke-width="1.5"/><text x="241" y="41" font-size="11" class="t-red">NULL</text><rect x="22" y="60" width="36" height="26" class="s-purple f-purple" stroke-width="1.5"/><text x="40" y="78" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">B</text><line x1="52" y1="73" x2="89" y2="73" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="96,73 88,69 88,77"/><rect x="96" y="60" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="130" y="60" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="113" y="78" font-size="13" text-anchor="middle" class="t-blue">A</text><circle cx="140" cy="73" r="2.5" class="d-blue"/><line x1="140" y1="73" x2="173" y2="73" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="180,73 172,69 172,77"/><rect x="180" y="60" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="214" y="60" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="197" y="78" font-size="13" text-anchor="middle" class="t-blue">C</text><circle cx="224" cy="73" r="2.5" class="d-blue"/><line x1="224" y1="73" x2="257" y2="73" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="264,73 256,69 256,77"/><rect x="264" y="60" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="298" y="60" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="281" y="78" font-size="13" text-anchor="middle" class="t-blue">D</text><circle cx="308" cy="73" r="2.5" class="d-blue"/><line x1="308" y1="73" x2="322" y2="73" class="s-red" stroke-width="1.5"/><text x="325" y="77" font-size="11" class="t-red">NULL</text><rect x="22" y="96" width="36" height="26" class="s-purple f-purple" stroke-width="1.5"/><text x="40" y="114" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">C</text><line x1="52" y1="109" x2="89" y2="109" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="96,109 88,105 88,113"/><rect x="96" y="96" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="130" y="96" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="113" y="114" font-size="13" text-anchor="middle" class="t-blue">A</text><circle cx="140" cy="109" r="2.5" class="d-blue"/><line x1="140" y1="109" x2="173" y2="109" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="180,109 172,105 172,113"/><rect x="180" y="96" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="214" y="96" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="197" y="114" font-size="13" text-anchor="middle" class="t-blue">B</text><circle cx="224" cy="109" r="2.5" class="d-blue"/><line x1="224" y1="109" x2="257" y2="109" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="264,109 256,105 256,113"/><rect x="264" y="96" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="298" y="96" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="281" y="114" font-size="13" text-anchor="middle" class="t-blue">D</text><circle cx="308" cy="109" r="2.5" class="d-blue"/><line x1="308" y1="109" x2="322" y2="109" class="s-red" stroke-width="1.5"/><text x="325" y="113" font-size="11" class="t-red">NULL</text><rect x="22" y="132" width="36" height="26" class="s-purple f-purple" stroke-width="1.5"/><text x="40" y="150" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">D</text><line x1="52" y1="145" x2="89" y2="145" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="96,145 88,141 88,149"/><rect x="96" y="132" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="130" y="132" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="113" y="150" font-size="13" text-anchor="middle" class="t-blue">B</text><circle cx="140" cy="145" r="2.5" class="d-blue"/><line x1="140" y1="145" x2="173" y2="145" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="180,145 172,141 172,149"/><rect x="180" y="132" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="214" y="132" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="197" y="150" font-size="13" text-anchor="middle" class="t-blue">C</text><circle cx="224" cy="145" r="2.5" class="d-blue"/><line x1="224" y1="145" x2="257" y2="145" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="264,145 256,141 256,149"/><rect x="264" y="132" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="298" y="132" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="281" y="150" font-size="13" text-anchor="middle" class="t-blue">E</text><circle cx="308" cy="145" r="2.5" class="d-blue"/><line x1="308" y1="145" x2="322" y2="145" class="s-red" stroke-width="1.5"/><text x="325" y="149" font-size="11" class="t-red">NULL</text><rect x="22" y="168" width="36" height="26" class="s-purple f-purple" stroke-width="1.5"/><text x="40" y="186" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">E</text><line x1="52" y1="181" x2="89" y2="181" class="s-gray" stroke-width="1.5"/><polygon class="d-gray" points="96,181 88,177 88,185"/><rect x="96" y="168" width="34" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><rect x="130" y="168" width="20" height="26" rx="3" class="s-blue f-bg" stroke-width="1.5"/><text x="113" y="186" font-size="13" text-anchor="middle" class="t-blue">D</text><circle cx="140" cy="181" r="2.5" class="d-blue"/><line x1="140" y1="181" x2="154" y2="181" class="s-red" stroke-width="1.5"/><text x="157" y="185" font-size="11" class="t-red">NULL</text></svg>
<p>The order of nodes inside a list depends on the order the edges were inserted. In this course we keep each list in increasing order, so that traversal answers (BFS/DFS) are unique; say so in an exam answer.</p>

<h2>3. Incidence matrix</h2>
<div class="box def"><p class="t">Definition: incidence matrix</p>
<p>An $n \times e$ array: one row per vertex, one column per edge. Number the edges $e_1, e_2, \dots$</p>
<ul>
<li>Undirected: $M[i][k] = 1$ if edge $e_k$ is incident on vertex $i$, else 0. Every column has exactly two 1s; row sum = degree.</li>
<li>Digraph (common convention): $M[i][k] = +1$ if $e_k$ <b>leaves</b> $i$, $-1$ if it <b>enters</b> $i$, 0 otherwise. Every column has one $+1$ and one $-1$. (Some books use the opposite signs; state your convention.)</li>
<li>Space $n \times e$; rarely used in programs, but asked in theory questions.</li>
</ul></div>
<p>With $e_1 = AB, e_2 = AC, e_3 = BC, e_4 = BD, e_5 = CD, e_6 = DE$:</p>
<div class="tw"><table>
<tr><th></th><th>e1 AB</th><th>e2 AC</th><th>e3 BC</th><th>e4 BD</th><th>e5 CD</th><th>e6 DE</th></tr>
<tr><th>A</th><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>B</th><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><th>C</th><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td></tr>
<tr><th>D</th><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td></tr>
<tr><th>E</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
</table></div>
<p>A fourth, very simple form is the <b>edge list</b>: an array of structures <code>{u, v, w}</code>, one per edge. Kruskal's algorithm (lesson 4.18) uses it because it sorts the edges.</p>

<h2>3a. Adjacency multi-list (in your slides)</h2>
<div class="box def"><p class="t">Definition: adjacency multi-list</p>
<p>An <b>edge-based</b> version of the adjacency list for undirected graphs. Each edge $(v_i, v_j)$ is stored in <b>one</b> node, and that node is shared by the lists of both its end vertices. A node has five fields:</p>
<ul><li><b>M</b>: one bit, set when the edge has been examined (useful in traversals);</li>
<li><b>$v_i$, $v_j$</b>: the two end vertices;</li>
<li><b>link i</b>: pointer to the next edge node that is incident on $v_i$;</li>
<li><b>link j</b>: pointer to the next edge node that is incident on $v_j$.</li></ul>
<p>A <b>directory</b> (array) has one entry per vertex, pointing to the first edge node that contains it. Space: $n$ directory entries + $e$ edge nodes (versus $2e$ nodes in plain adjacency lists).</p></div>
<svg viewBox="0 0 520 150" class="fig" role="img" aria-label="Adjacency multi-list edge node with fields M, vi, vj, link i, link j, and the six edge nodes of K4 with their links" style="max-width:520px"><text x="20" y="18" font-size="12" class="t-mute">one edge node (vi, vj)</text><rect x="20" y="26" width="34" height="28" class="s-amber f-amber" stroke-width="1.5"/><text x="37" y="45" font-size="12" text-anchor="middle" class="t-amber">M</text><rect x="54" y="26" width="34" height="28" class="s-blue f-blue" stroke-width="1.5"/><text x="71" y="45" font-size="12" text-anchor="middle" class="t-blue">vi</text><rect x="88" y="26" width="34" height="28" class="s-blue f-blue" stroke-width="1.5"/><text x="105" y="45" font-size="12" text-anchor="middle" class="t-blue">vj</text><rect x="122" y="26" width="58" height="28" class="s-green f-green" stroke-width="1.5"/><text x="151" y="45" font-size="12" text-anchor="middle" class="t-green">link i</text><rect x="180" y="26" width="58" height="28" class="s-purple f-purple" stroke-width="1.5"/><text x="209" y="45" font-size="12" text-anchor="middle" class="t-purple">link j</text><text x="20" y="74" font-size="11" class="t-amber">M: visited mark (1 bit)</text><text x="20" y="90" font-size="11" class="t-green">link i: next edge on vi</text><text x="20" y="106" font-size="11" class="t-purple">link j: next edge on vj</text><text x="300" y="18" font-size="12" class="t-mute">edge nodes of K4 (vertices 0 to 3)</text><text x="300" y="39" font-size="11" font-weight="600" class="t-acc">N1</text><rect x="326" y="26" width="22" height="18" class="s-amber f-amber" stroke-width="1"/><text x="337" y="39" font-size="10" text-anchor="middle" class="t-amber">0</text><rect x="348" y="26" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="359" y="39" font-size="10" text-anchor="middle" class="t-blue">0</text><rect x="370" y="26" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="381" y="39" font-size="10" text-anchor="middle" class="t-blue">1</text><rect x="392" y="26" width="40" height="18" class="s-green f-green" stroke-width="1"/><text x="412" y="39" font-size="10" text-anchor="middle" class="t-green">N2</text><rect x="432" y="26" width="40" height="18" class="s-purple f-purple" stroke-width="1"/><text x="452" y="39" font-size="10" text-anchor="middle" class="t-purple">N4</text><text x="300" y="59" font-size="11" font-weight="600" class="t-acc">N2</text><rect x="326" y="46" width="22" height="18" class="s-amber f-amber" stroke-width="1"/><text x="337" y="59" font-size="10" text-anchor="middle" class="t-amber">0</text><rect x="348" y="46" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="359" y="59" font-size="10" text-anchor="middle" class="t-blue">0</text><rect x="370" y="46" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="381" y="59" font-size="10" text-anchor="middle" class="t-blue">2</text><rect x="392" y="46" width="40" height="18" class="s-green f-green" stroke-width="1"/><text x="412" y="59" font-size="10" text-anchor="middle" class="t-green">N3</text><rect x="432" y="46" width="40" height="18" class="s-purple f-purple" stroke-width="1"/><text x="452" y="59" font-size="10" text-anchor="middle" class="t-purple">N4</text><text x="300" y="79" font-size="11" font-weight="600" class="t-acc">N3</text><rect x="326" y="66" width="22" height="18" class="s-amber f-amber" stroke-width="1"/><text x="337" y="79" font-size="10" text-anchor="middle" class="t-amber">0</text><rect x="348" y="66" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="359" y="79" font-size="10" text-anchor="middle" class="t-blue">0</text><rect x="370" y="66" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="381" y="79" font-size="10" text-anchor="middle" class="t-blue">3</text><rect x="392" y="66" width="40" height="18" class="s-green f-green" stroke-width="1"/><text x="412" y="79" font-size="10" text-anchor="middle" class="t-green">NULL</text><rect x="432" y="66" width="40" height="18" class="s-purple f-purple" stroke-width="1"/><text x="452" y="79" font-size="10" text-anchor="middle" class="t-purple">N5</text><text x="300" y="99" font-size="11" font-weight="600" class="t-acc">N4</text><rect x="326" y="86" width="22" height="18" class="s-amber f-amber" stroke-width="1"/><text x="337" y="99" font-size="10" text-anchor="middle" class="t-amber">0</text><rect x="348" y="86" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="359" y="99" font-size="10" text-anchor="middle" class="t-blue">1</text><rect x="370" y="86" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="381" y="99" font-size="10" text-anchor="middle" class="t-blue">2</text><rect x="392" y="86" width="40" height="18" class="s-green f-green" stroke-width="1"/><text x="412" y="99" font-size="10" text-anchor="middle" class="t-green">N5</text><rect x="432" y="86" width="40" height="18" class="s-purple f-purple" stroke-width="1"/><text x="452" y="99" font-size="10" text-anchor="middle" class="t-purple">N6</text><text x="300" y="119" font-size="11" font-weight="600" class="t-acc">N5</text><rect x="326" y="106" width="22" height="18" class="s-amber f-amber" stroke-width="1"/><text x="337" y="119" font-size="10" text-anchor="middle" class="t-amber">0</text><rect x="348" y="106" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="359" y="119" font-size="10" text-anchor="middle" class="t-blue">1</text><rect x="370" y="106" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="381" y="119" font-size="10" text-anchor="middle" class="t-blue">3</text><rect x="392" y="106" width="40" height="18" class="s-green f-green" stroke-width="1"/><text x="412" y="119" font-size="10" text-anchor="middle" class="t-green">NULL</text><rect x="432" y="106" width="40" height="18" class="s-purple f-purple" stroke-width="1"/><text x="452" y="119" font-size="10" text-anchor="middle" class="t-purple">N6</text><text x="300" y="139" font-size="11" font-weight="600" class="t-acc">N6</text><rect x="326" y="126" width="22" height="18" class="s-amber f-amber" stroke-width="1"/><text x="337" y="139" font-size="10" text-anchor="middle" class="t-amber">0</text><rect x="348" y="126" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="359" y="139" font-size="10" text-anchor="middle" class="t-blue">2</text><rect x="370" y="126" width="22" height="18" class="s-blue f-blue" stroke-width="1"/><text x="381" y="139" font-size="10" text-anchor="middle" class="t-blue">3</text><rect x="392" y="126" width="40" height="18" class="s-green f-green" stroke-width="1"/><text x="412" y="139" font-size="10" text-anchor="middle" class="t-green">NULL</text><rect x="432" y="126" width="40" height="18" class="s-purple f-purple" stroke-width="1"/><text x="452" y="139" font-size="10" text-anchor="middle" class="t-purple">NULL</text></svg>
<div class="wex"><p class="lab">Worked example 0 (multi-list)</p>
<p class="q">Build the adjacency multi-list of $K_4$ on vertices 0 to 3 with edges numbered N1 = (0,1), N2 = (0,2), N3 = (0,3), N4 = (1,2), N5 = (1,3), N6 = (2,3). Then read off the list of vertex 2.</p>
<p class="sol">Solution</p>
<ol><li>For each node, link i = the next node (later in the numbering) containing $v_i$; link j = the next node containing $v_j$; NULL if none.</li>
<li>N1 (0,1): next with 0 is N2, next with 1 is N4. N2 (0,2): N3, N4. N3 (0,3): NULL, N5.</li>
<li>N4 (1,2): N5, N6. N5 (1,3): NULL, N6. N6 (2,3): NULL, NULL.</li>
<li>Directory: 0 → N1, 1 → N1, 2 → N2, 3 → N3.</li>
<li>Vertex 2: start at N2 (2 is $v_j$ there, so follow link j) → N4 (2 is $v_j$, follow link j) → N6 (2 is $v_i$, follow link i) → NULL.</li></ol>
<p class="ans">Answer: lists 0: N1, N2, N3; 1: N1, N4, N5; 2: N2, N4, N6; 3: N3, N5, N6. Six edge nodes in total, each appearing in two lists.</p></div>

<h2>4. C structures and a program that builds all three</h2>
<div class="box formula"><p class="t">C declarations to write in an exam</p>
<pre><code>#define MAX 10
int adj[MAX][MAX];                 /* adjacency matrix (0/1 or weights) */

struct mnode {                     /* adjacency multi-list edge node */
    int mark;                      /* M: examined or not */
    int vi, vj;
    struct mnode *linki, *linkj;
};
struct mnode *dir[MAX];            /* directory: first edge on each vertex */

struct node {                      /* adjacency-list node */
    int vertex;                    /* the neighbour */
    int weight;                    /* only for weighted graphs */
    struct node *next;
};
struct node *head[MAX];            /* head[i] = first neighbour of i */

struct edge { int u, v, w; };      /* edge list (Kruskal) */
struct edge elist[MAX * MAX];</code></pre></div>
<p>The program below reads the six edges of the graph A to E and fills an adjacency matrix, adjacency lists (appending at the end of each list) and an incidence matrix.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#define MAX 10

struct node {                 /* one entry of an adjacency list */
    int vertex;
    struct node *next;
};

int adj[MAX][MAX];            /* adjacency matrix   */
struct node *head[MAX];       /* adjacency lists    */
int inc[MAX][MAX];            /* incidence matrix: vertex x edge */
int n, e;

void add_list(int u, int v) {          /* append v at the end of u's list */
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    struct node *p;
    newp-&gt;vertex = v;
    newp-&gt;next = NULL;
    if (head[u] == NULL) { head[u] = newp; return; }
    p = head[u];
    while (p-&gt;next != NULL) p = p-&gt;next;
    p-&gt;next = newp;
}

int main(void) {
    int eu[] = {0, 0, 1, 1, 2, 3};     /* edges A-B A-C B-C B-D C-D D-E */
    int ev[] = {1, 2, 2, 3, 3, 4};
    int i, j, k;
    struct node *p;
    n = 5; e = 6;
    for (k = 0; k &lt; e; k++) {
        adj[eu[k]][ev[k]] = adj[ev[k]][eu[k]] = 1;   /* undirected: both */
        add_list(eu[k], ev[k]);
        add_list(ev[k], eu[k]);
        inc[eu[k]][k] = inc[ev[k]][k] = 1;
    }
    printf("Adjacency matrix\n   ");
    for (j = 0; j &lt; n; j++) printf(" %c", 'A' + j);
    printf("\n");
    for (i = 0; i &lt; n; i++) {
        printf("%c: ", 'A' + i);
        for (j = 0; j &lt; n; j++) printf(" %d", adj[i][j]);
        printf("\n");
    }
    printf("Adjacency lists\n");
    for (i = 0; i &lt; n; i++) {
        printf("%c:", 'A' + i);
        for (p = head[i]; p != NULL; p = p-&gt;next) printf(" -&gt; %c", 'A' + p-&gt;vertex);
        printf(" -&gt; NULL\n");
    }
    printf("Incidence matrix\n   ");
    for (k = 0; k &lt; e; k++) printf(" e%d", k + 1);
    printf("\n");
    for (i = 0; i &lt; n; i++) {
        printf("%c: ", 'A' + i);
        for (k = 0; k &lt; e; k++) printf("  %d", inc[i][k]);
        printf("\n");
    }
    return 0;
}</code></pre>
<p>Output (compiled with gcc):</p>
<pre><code>Adjacency matrix
    A B C D E
A:  0 1 1 0 0
B:  1 0 1 1 0
C:  1 1 0 1 0
D:  0 1 1 0 1
E:  0 0 0 1 0
Adjacency lists
A: -&gt; B -&gt; C -&gt; NULL
B: -&gt; A -&gt; C -&gt; D -&gt; NULL
C: -&gt; A -&gt; B -&gt; D -&gt; NULL
D: -&gt; B -&gt; C -&gt; E -&gt; NULL
E: -&gt; D -&gt; NULL
Incidence matrix
    e1 e2 e3 e4 e5 e6
A:   1  1  0  0  0  0
B:   1  0  1  1  0  0
C:   0  1  1  0  1  0
D:   0  0  0  1  1  1
E:   0  0  0  0  0  1</code></pre>

<h2>5. Which one to use?</h2>
<div class="tw"><table>
<tr><th class="l">Operation / property</th><th>Adjacency matrix</th><th>Adjacency list</th><th>Incidence matrix</th></tr>
<tr><td class="l">Memory</td><td class="r">$O(n^2)$</td><td class="g">$O(n + e)$</td><td class="r">$O(n \cdot e)$</td></tr>
<tr><td class="l">Is $(u, v)$ an edge?</td><td class="g">$O(1)$</td><td class="y">$O(\deg u)$</td><td class="r">$O(e)$</td></tr>
<tr><td class="l">List all neighbours of $u$</td><td class="y">$O(n)$</td><td class="g">$O(\deg u)$</td><td class="r">$O(e)$</td></tr>
<tr><td class="l">Visit every edge (BFS, DFS)</td><td class="y">$O(n^2)$</td><td class="g">$O(n + e)$</td><td class="r">$O(n \cdot e)$</td></tr>
<tr><td class="l">Add an edge</td><td class="g">$O(1)$</td><td class="g">$O(1)$ at front</td><td class="r">add a column</td></tr>
<tr><td class="l">Add a vertex</td><td class="r">resize the whole matrix</td><td class="g">add one head pointer</td><td class="r">add a row</td></tr>
<tr><td class="l">Best for</td><td class="b">dense graphs, quick edge tests</td><td class="b">sparse graphs (most real graphs)</td><td class="b">theory, edge-centred problems</td></tr>
</table></div>

<h2>6. Powers of the adjacency matrix and the path matrix (in your slides)</h2>
<div class="box formula"><p class="t">Formulas: walks and the path matrix</p>
<p>For an unweighted graph, $$(A^2)_{ij} = \sum_{k} a_{ik}\, a_{kj}$$ counts the walks of length exactly 2 from $v_i$ to $v_j$ (a term is 1 only when $v_i \to v_k \to v_j$). In general $(A^r)_{ij}$ = number of walks of length $r$.</p>
<p>$$B_r = A + A^2 + \dots + A^r$$ counts walks of length at most $r$. With $r = n$ (the number of vertices), the <b>path matrix</b> is $$P_{ij} = \begin{cases}1 & \text{if } (B_n)_{ij} \ne 0 \\ 0 & \text{otherwise}\end{cases}$$ so $P_{ij} = 1$ exactly when $v_j$ is reachable from $v_i$. A digraph is strongly connected iff $P$ has no 0 entry.</p></div>
<p>(The slides call these "paths of length $n$"; strictly they are <b>walks</b>, since vertices may repeat. The path matrix is still correct, because a walk from $v_i$ to $v_j$ contains a path.)</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Draw the adjacency matrix, adjacency list and incidence matrix of the digraph P→Q, P→R, Q→R, R→S, S→Q. Use the +1 (leaves) / −1 (enters) convention.</p>
<svg viewBox="0 0 300 150" class="fig" role="img" aria-label="Directed graph P to Q, P to R, Q to R, R to S, S to Q" style="max-width:300px"><line x1="43.5" y1="67.5" x2="110.2" y2="35.5" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="116.5,32.5 109.4,40.9 105.5,32.8"/><line x1="43.5" y1="80.5" x2="110.2" y2="112.5" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="116.5,115.5 105.5,115.2 109.4,107.1"/><line x1="130" y1="41" x2="130" y2="100" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="130,107 125.5,97 134.5,97"/><line x1="143.5" y1="115.5" x2="210.2" y2="83.5" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="216.5,80.5 209.4,88.9 205.5,80.8"/><line x1="216.5" y1="67.5" x2="149.8" y2="35.5" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="143.5,32.5 154.5,32.8 150.6,40.9"/><circle cx="30" cy="74" r="15" class="s-purple f-purple" stroke-width="2"/><text x="30" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">P</text><circle cx="130" cy="26" r="15" class="s-purple f-purple" stroke-width="2"/><text x="130" y="30.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">Q</text><circle cx="130" cy="122" r="15" class="s-purple f-purple" stroke-width="2"/><text x="130" y="126.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">R</text><circle cx="230" cy="74" r="15" class="s-purple f-purple" stroke-width="2"/><text x="230" y="78.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">S</text></svg>
<p class="sol">Solution</p>
<ol><li>Adjacency matrix (row = from, column = to): P: 0 1 1 0; Q: 0 0 1 0; R: 0 0 0 1; S: 0 1 0 0. Five 1s = five arcs. Row sums 2, 1, 1, 1 are out-degrees; column sums 0, 2, 2, 1 are in-degrees.</li>
<li>Adjacency list: P → Q → R; Q → R; R → S; S → Q. Five list nodes in total (one per arc).</li>
<li>Incidence matrix with $e_1 = P\!\to\!Q,\ e_2 = P\!\to\!R,\ e_3 = Q\!\to\!R,\ e_4 = R\!\to\!S,\ e_5 = S\!\to\!Q$: P: +1 +1 0 0 0; Q: −1 0 +1 0 −1; R: 0 −1 −1 +1 0; S: 0 0 0 −1 +1.</li>
<li>Check: every column has exactly one +1 and one −1.</li></ol>
<p class="ans">Answer: as above. The matrix is not symmetric because the graph is directed.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<svg viewBox="0 0 420 165" class="fig" role="img" aria-label="Weighted digraph used for the cost matrix: A to B 10, A to C 3, C to B 4, B to D 2, C to D 8, C to E 2, E to D 5, D to F 3, E to F 9" style="max-width:420px"><line x1="53.4" y1="73.3" x2="130.3" y2="34.8" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="136.6,31.7 129.7,40.2 125.6,32.2"/><rect x="79.5" y="47.2" width="20" height="15" rx="3" class="f-bg"/><text x="89.5" y="59.2" font-size="12" text-anchor="middle" class="t-mute">10</text><line x1="53.4" y1="86.7" x2="130.3" y2="125.2" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="136.6,128.3 125.6,127.8 129.7,119.8"/><rect x="83" y="96.8" width="13" height="15" rx="3" class="f-bg"/><text x="89.5" y="108.8" font-size="12" text-anchor="middle" class="t-mute">3</text><line x1="150" y1="120" x2="150" y2="47" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="150,40 154.5,50 145.5,50"/><rect x="143.5" y="77.5" width="13" height="15" rx="3" class="f-bg"/><text x="150" y="89.5" font-size="12" text-anchor="middle" class="t-mute">4</text><line x1="165" y1="25" x2="258" y2="25" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="265,25 255,29.5 255,20.5"/><rect x="202" y="17" width="13" height="15" rx="3" class="f-bg"/><text x="208.5" y="29" font-size="12" text-anchor="middle" class="t-mute">2</text><line x1="161.5" y1="125.3" x2="263.2" y2="39.2" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="268.5,34.7 263.8,44.6 258,37.7"/><rect x="202" y="77.5" width="13" height="15" rx="3" class="f-bg"/><text x="208.5" y="89.5" font-size="12" text-anchor="middle" class="t-mute">8</text><line x1="165" y1="135" x2="258" y2="135" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="265,135 255,139.5 255,130.5"/><rect x="202" y="127" width="13" height="15" rx="3" class="f-bg"/><text x="208.5" y="139" font-size="12" text-anchor="middle" class="t-mute">2</text><line x1="280" y1="120" x2="280" y2="47" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="280,40 284.5,50 275.5,50"/><rect x="273.5" y="77.5" width="13" height="15" rx="3" class="f-bg"/><text x="280" y="89.5" font-size="12" text-anchor="middle" class="t-mute">5</text><line x1="293.1" y1="32.2" x2="360.7" y2="69.4" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="366.9,72.8 355.9,71.9 360.3,64"/><rect x="318.5" y="41.8" width="13" height="15" rx="3" class="f-bg"/><text x="325" y="53.8" font-size="12" text-anchor="middle" class="t-mute">3</text><line x1="293.1" y1="127.8" x2="360.7" y2="90.6" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="366.9,87.2 360.3,96 355.9,88.1"/><rect x="318.5" y="102.2" width="13" height="15" rx="3" class="f-bg"/><text x="325" y="114.2" font-size="12" text-anchor="middle" class="t-mute">9</text><circle cx="40" cy="80" r="15" class="s-green f-green" stroke-width="2"/><text x="40" y="84.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="150" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="150" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">B</text><circle cx="150" cy="135" r="15" class="s-blue f-blue" stroke-width="2"/><text x="150" y="139.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">C</text><circle cx="280" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="280" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">D</text><circle cx="280" cy="135" r="15" class="s-blue f-blue" stroke-width="2"/><text x="280" y="139.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">E</text><circle cx="380" cy="80" r="15" class="s-red f-red" stroke-width="2"/><text x="380" y="84.5" font-size="13" font-weight="600" text-anchor="middle" class="t-red">F</text></svg>
<p class="q">Write the cost matrix of the weighted digraph A→B 10, A→C 3, C→B 4, B→D 2, C→D 8, C→E 2, E→D 5, D→F 3, E→F 9 (this graph is used for Dijkstra in lesson 4.19). Use ∞ for "no edge".</p>
<p class="sol">Solution</p>
<ol><li>Row A: to B 10, to C 3, others ∞ (and 0 on the diagonal).</li>
<li>Row B: to D 2. Row C: to B 4, to D 8, to E 2. Row D: to F 3. Row E: to D 5, to F 9. Row F: nothing (a sink).</li></ol>
<div class="tw"><table>
<tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><th>A</th><td>0</td><td>10</td><td>3</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><th>B</th><td>∞</td><td>0</td><td>∞</td><td>2</td><td>∞</td><td>∞</td></tr>
<tr><th>C</th><td>∞</td><td>4</td><td>0</td><td>8</td><td>2</td><td>∞</td></tr>
<tr><th>D</th><td>∞</td><td>∞</td><td>∞</td><td>0</td><td>∞</td><td>3</td></tr>
<tr><th>E</th><td>∞</td><td>∞</td><td>∞</td><td>5</td><td>0</td><td>9</td></tr>
<tr><th>F</th><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>0</td></tr>
</table></div>
<p class="ans">Answer: as in the table. In C, use a large constant such as <code>#define INF 9999</code> for ∞, or 0 when 0 can never be a real weight (as in the lab programs of this module).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">For the graph A to E, compute $A^2$ and interpret entries $(A, D)$, $(B, B)$ and $(A, E)$.</p>
<p class="sol">Solution</p>
<ol><li>Multiply row by column. Row A = (0 1 1 0 0), column D = (0 1 1 0 1): $0 + 1 + 1 + 0 + 0 = 2$.</li>
<li>Full result: A: 2 1 1 2 0; B: 1 3 2 1 1; C: 1 2 3 1 1; D: 2 1 1 3 0; E: 0 1 1 0 1.</li>
<li>$(A, D) = 2$: two paths of length 2 from A to D, namely A-B-D and A-C-D.</li>
<li>$(B, B) = 3 = \deg(B)$: walk out along any of B's 3 edges and straight back. The diagonal of $A^2$ is always the degree list.</li>
<li>$(A, E) = 0$: no length-2 path from A to E (the shortest is A-B-D-E, length 3).</li></ol>
<p class="ans">Answer: $(A,D) = 2$, $(B,B) = 3$, $(A,E) = 0$.</p></div>

<div class="wex"><p class="lab">Worked example 3b (slide method: $B_4$ and the path matrix)</p>
<p class="q">For the digraph below (order W, X, Y, Z), compute $A^2, A^3, A^4$, $B_4$ and the path matrix $P$. Is the digraph strongly connected?</p>
<svg viewBox="0 0 280 155" class="fig" role="img" aria-label="Digraph X to Y, Y to Z, Z to X, Z to W: X, Y, Z lie on a cycle and W is a sink" style="max-width:280px"><line x1="55" y1="40" x2="148" y2="40" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="155,40 145,44.5 145,35.5"/><line x1="160.5" y1="51.6" x2="118.9" y2="102.9" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="114.5,108.4 117.3,97.8 124.3,103.4"/><line x1="95.5" y1="108.4" x2="53.9" y2="57.1" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="49.5,51.6 59.3,56.6 52.3,62.2"/><line x1="120" y1="120" x2="218" y2="120" class="s-red" stroke-width="1.6"/><polygon class="d-red" points="225,120 215,124.5 215,115.5"/><circle cx="40" cy="40" r="15" class="s-blue f-blue" stroke-width="2"/><text x="40" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">X</text><circle cx="170" cy="40" r="15" class="s-blue f-blue" stroke-width="2"/><text x="170" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">Y</text><circle cx="105" cy="120" r="15" class="s-blue f-blue" stroke-width="2"/><text x="105" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">Z</text><circle cx="240" cy="120" r="15" class="s-red f-red" stroke-width="2"/><text x="240" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-red">W</text><text x="240" y="99" font-size="11" text-anchor="middle" class="t-red">sink</text></svg>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st"><b>$A$</b> (rows W, X, Y, Z): W 0 0 0 0; X 0 0 1 0; Y 0 0 0 1; Z 1 1 0 0. Four 1s = four arcs.</div>
<div class="st"><b>$A^2$</b>: W 0 0 0 0; X 0 0 0 1; Y 1 1 0 0; Z 0 0 1 0. E.g. $(X, Z) = 1$: the walk X→Y→Z.</div>
<div class="st"><b>$A^3$</b>: W 0 0 0 0; X 1 1 0 0; Y 0 0 1 0; Z 0 0 0 1. $(X, X) = 1$: X→Y→Z→X, the 3-cycle.</div>
<div class="st"><b>$A^4$</b>: W 0 0 0 0; X 0 0 1 0; Y 0 0 0 1; Z 1 1 0 0. It equals $A$, because going round the 3-cycle once returns to the same pattern.</div>
<div class="st"><b>$B_4 = A + A^2 + A^3 + A^4$</b>: W 0 0 0 0; X 1 1 2 1; Y 1 1 1 2; Z 2 2 1 1.</div>
<div class="st"><b>$P$</b> (replace every non-zero by 1): W 0 0 0 0; X 1 1 1 1; Y 1 1 1 1; Z 1 1 1 1.</div>
<div class="st"><b>Conclusion.</b> Row W is all 0: W reaches nothing (it is a sink), so the digraph is <b>not strongly connected</b>. X, Y, Z reach every vertex, and the 1s on their diagonal show each lies on a cycle.</div>
</div>
<p class="ans">Answer: $P$ has a zero row (W), so not strongly connected; {X, Y, Z} is a strongly connected component.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A road network has $n = 1000$ junctions and $e = 3000$ two-way roads. Compare the storage of an adjacency matrix of <code>int</code> (4 bytes) with adjacency lists whose nodes take 16 bytes (int + padding + pointer) plus 8-byte head pointers.</p>
<p class="sol">Solution</p>
<ol><li>Matrix: $n^2 = 10^6$ entries $\times 4 = 4\,000\,000$ bytes (about 4 MB), of which only $2e = 6000$ entries are 1.</li>
<li>Lists: undirected, so $2e = 6000$ nodes $\times 16 = 96\,000$ bytes, plus $1000 \times 8 = 8000$ bytes of heads: $104\,000$ bytes.</li>
<li>Ratio: $4\,000\,000 / 104\,000 \approx 38$.</li></ol>
<p class="ans">Answer: about 4 MB versus about 104 KB; the list is roughly 38 times smaller because the graph is sparse.</p></div>

<h2>7. Try it first</h2>
<p>An undirected graph is stored as adjacency lists with 22 list nodes in total. How many edges has it? If it were a digraph with 22 list nodes?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>Undirected: each edge gives two list nodes, so $e = 22/2 = 11$. Digraph: one node per arc, so $e = 22$.</p></div></div>
<p>Write row C of the adjacency matrix and C's adjacency list for the undirected graph with edges A-C, B-C, C-D, D-E (vertex order A to E).</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>Row C: A 1, B 1, C 0, D 1, E 0, i.e. <code>1 1 0 1 0</code>. List: C → A → B → D → NULL. Degree of C = 3 = row sum = list length.</p></div></div>

<div class="box tip"><p class="t">Exam tip: drawing representations for full marks</p>
<ul><li>Label rows and columns of every matrix with vertex names, and say "row = from, column = to" for a digraph.</li>
<li>Draw adjacency lists as boxes with arrows and end every list with NULL (or a slash); write the head array on the left.</li>
<li>State your neighbour order (e.g. increasing) because BFS/DFS answers depend on it.</li>
<li>Finish with one line of checks: matrix symmetric? number of 1s = $2e$ (undirected) or $e$ (directed); list nodes = $2e$ or $e$.</li></ul></div>
<div class="box exam"><p class="t">Past papers</p>
<p>No supplied paper has a graph question (both are CAT-1). In CAT-2/FAT, a representation part (3 to 5 marks: "write the adjacency matrix and adjacency list") is usually attached to a Dijkstra or traversal question, as in the mock papers of Module 6.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Filling only $A[u][v]$ for an undirected edge. You must also set $A[v][u]$; otherwise the program treats the graph as directed.</li>
<li>Reading a digraph's matrix by columns when the question means rows. Convention: row = from (tail), column = to (head).</li>
<li>Saying an adjacency list of an undirected graph has $e$ nodes. It has $2e$.</li>
<li>Using 0 for "no edge" in a cost matrix where 0 could be a real weight. Use ∞ (a large constant) instead.</li>
<li>Putting both 1s of a digraph incidence column as +1. One end is +1 (leaves) and the other −1 (enters).</li>
<li>In a multi-list, following link i when the vertex you are tracing is $v_j$ of that node. Check which end it is at every node.</li>
<li>Reading $A^2$ entries as "edges". They count walks of length 2.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Adjacency matrix space and edge test</div><div class="bk">$n^2$ entries; edge test $O(1)$; neighbours of $u$ in $O(n)$.</div></div>
<div class="flip"><div class="fr">Adjacency list space</div><div class="bk">$O(n + e)$: $n$ heads + $2e$ nodes (undirected) or $e$ nodes (directed).</div></div>
<div class="flip"><div class="fr">Undirected matrix: symmetric?</div><div class="bk">Yes. Row sum = column sum = degree; number of 1s = $2e$.</div></div>
<div class="flip"><div class="fr">Digraph matrix: row sum, column sum</div><div class="bk">Row $i$ sum = out-degree of $i$; column $j$ sum = in-degree of $j$.</div></div>
<div class="flip"><div class="fr">Multi-list node fields</div><div class="bk">M (mark), $v_i$, $v_j$, link i (next edge on $v_i$), link j (next edge on $v_j$).</div></div>
<div class="flip"><div class="fr">$(A^r)_{ij}$</div><div class="bk">Number of walks of length $r$ from $v_i$ to $v_j$.</div></div>
<div class="flip"><div class="fr">Path matrix $P$</div><div class="bk">$P_{ij} = 1$ iff $(A + A^2 + \dots + A^n)_{ij} \ne 0$, i.e. $v_j$ reachable from $v_i$.</div></div>
<div class="flip"><div class="fr">Directed incidence column</div><div class="bk">One $+1$ (tail, edge leaves) and one $-1$ (head, edge enters).</div></div>
</div>
`,
  quiz: [
    {q: 'The adjacency matrix of an undirected graph is always:', o: ['upper triangular', 'symmetric', 'the identity matrix', 'singular'], a: 1, w: 'Edge (i, j) is the same as (j, i), so A[i][j] = A[j][i].'},
    {q: 'In the adjacency matrix of a digraph, the sum of column j gives:', o: ['the out-degree of j', 'the in-degree of j', 'the number of edges', 'the degree of j times 2'], a: 1, w: 'Column j collects all arcs i→j, i.e. the arcs entering j.'},
    {q: 'An undirected graph with n vertices and e edges is stored as adjacency lists. How many list nodes are there?', o: ['n', 'e', '2e', 'n + e'], a: 2, w: 'Each edge (u, v) appears in u\'s list and in v\'s list.'},
    {q: 'Which representation is best for a sparse graph with 100 000 vertices?', o: ['Adjacency matrix', 'Adjacency list', 'Incidence matrix', 'Path matrix'], a: 1, w: 'Lists use O(n + e) memory; a matrix would need 10^10 entries.'},
    {q: 'Checking whether a particular edge (u, v) exists is O(1) with:', o: ['an adjacency list', 'an edge list', 'an adjacency matrix', 'an incidence matrix'], a: 2, w: 'Just read A[u][v].'},
    {q: 'In the undirected incidence matrix, every column contains:', o: ['exactly one 1', 'exactly two 1s (one if the edge is a loop)', 'n ones', 'degree-many ones'], a: 1, w: 'A column is an edge, and an ordinary edge touches exactly two vertices.'},
    {q: String.raw`Entry $(i, j)$ of $A^2$ (unweighted graph) equals:`, o: ['the weight of edge (i, j)', 'the number of walks of length 2 from i to j', 'whether i and j are adjacent', 'the degree of i'], a: 1, w: 'A[i][k] * A[k][j] is 1 exactly when i-k-j is a walk; summing over k counts them.'},
    {q: 'An undirected simple graph has 6 vertices and 9 edges. How many 1s are in its adjacency matrix?', o: ['9', '18', '36', '15'], a: 1, w: 'Each undirected edge sets A[i][j] and A[j][i]: 2e = 18. 9 would be right for a digraph with 9 arcs; 36 is the matrix size; 15 is the edge count of K6.'},
    {q: 'In an adjacency multi-list, how many edge nodes are used for an undirected graph with e edges?', o: ['e', '2e', 'n', 'n + e'], a: 0, w: 'Each edge has exactly one node, shared by the lists of its two ends. Plain adjacency lists use 2e nodes; n is the size of the directory.'},
    {q: 'In a multi-list edge node (M, vi, vj, link i, link j), link j points to:', o: ['the next vertex in the directory', 'the next edge node incident on vj', 'the previous edge node', 'the node for edge (vj, vi)'], a: 1, w: 'link i continues the list of vi and link j continues the list of vj. There is no separate (vj, vi) node because the one node is shared.'},
    {q: String.raw`Entry $(i, j)$ of $B_n = A + A^2 + \dots + A^n$ is non-zero exactly when:`, o: ['i and j are adjacent', 'j is reachable from i by some walk of length at most n', 'there is a cycle through i', 'i and j have the same degree'], a: 1, w: 'B_n adds up walks of length 1 to n, and any reachable vertex is reachable by a path of length at most n - 1. Adjacency is only the A term; cycles show up only on the diagonal.'},
    {q: 'Adding a new vertex is easiest in which representation?', o: ['Adjacency matrix', 'Adjacency list', 'Incidence matrix', 'All are equally easy'], a: 1, w: 'A list needs only one more head pointer. A matrix must grow by a row and a column (often a full re-allocation), and an incidence matrix needs a new row.'},
    {q: 'For a digraph stored as adjacency lists, the out-degree of u is found in:', o: ['O(1) always', 'O(out-degree of u), by walking u\'s list', 'O(n + e), by scanning every list', 'O(n^2)'], a: 1, w: 'The arcs leaving u are exactly u\'s list. In-degree is the expensive one: it needs every list scanned, O(n + e).'},
    {q: 'In a cost (weight) matrix for Dijkstra, "no edge" should be stored as:', o: ['0, always', 'a very large value (infinity), unless 0 can never be a real weight', '-1', '1'], a: 1, w: 'Using 0 would look like a free edge if 0-weight edges can exist; -1 would be treated as a negative weight. A large INF never wins a minimum.'}
  ],
  exam: [
    {q: 'Explain the adjacency matrix and adjacency list representations of a graph with C declarations. For the undirected graph with edges (1,2), (1,3), (2,4), (3,4), (3,5), (4,5) draw both, and compare the two representations. (10 marks)', m: 10, ans: String.raw`<p><b>Adjacency matrix:</b> an $n \times n$ array, <code>int adj[MAX][MAX];</code>, with <code>adj[i][j] = 1</code> if $(i, j)$ is an edge. Symmetric for an undirected graph.</p>
<div class="tw"><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><th>1</th><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><th>2</th><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
<tr><th>3</th><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
<tr><th>4</th><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><th>5</th><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr></table></div>
<p><b>Adjacency list:</b> an array of list heads, one linked list of neighbours per vertex.</p>
<pre><code>struct node { int vertex; struct node *next; };
struct node *head[MAX];</code></pre>
<p>1 → 2 → 3; 2 → 1 → 4; 3 → 1 → 4 → 5; 4 → 2 → 3 → 5; 5 → 3 → 4 (each ending in NULL). 12 nodes = $2e$.</p>
<p><b>Comparison:</b> matrix needs $O(n^2)$ space, list $O(n + e)$; edge test $O(1)$ vs $O(\deg)$; listing neighbours $O(n)$ vs $O(\deg)$; BFS/DFS $O(n^2)$ vs $O(n + e)$. Matrix suits dense graphs; list suits sparse graphs. Degrees: matrix row sums (2, 2, 3, 3, 2), list lengths (same).</p>`},
    {q: 'Define the incidence matrix of (a) an undirected graph (b) a directed graph. Draw the incidence matrix of the digraph with arcs e1: 1→2, e2: 2→3, e3: 3→1, e4: 1→3, e5: 3→4. What do the row sums of absolute values tell you? (6 marks)', m: 6, ans: String.raw`<p>(a) Undirected: $n \times e$ matrix, $M[i][k] = 1$ if edge $e_k$ is incident on vertex $i$, else 0. (b) Directed: $M[i][k] = +1$ if $e_k$ leaves $i$, $-1$ if $e_k$ enters $i$, else 0.</p>
<div class="tw"><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th><th>e5</th></tr>
<tr><th>1</th><td>+1</td><td>0</td><td>−1</td><td>+1</td><td>0</td></tr>
<tr><th>2</th><td>−1</td><td>+1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>3</th><td>0</td><td>−1</td><td>+1</td><td>−1</td><td>+1</td></tr>
<tr><th>4</th><td>0</td><td>0</td><td>0</td><td>0</td><td>−1</td></tr></table></div>
<p>Each column has one +1 and one −1. Row sum of absolute values = total degree (in + out) of that vertex: 3, 2, 4, 1 (total 10 = 2e). Number of +1 entries in a row = out-degree, number of −1 entries = in-degree.</p>`},
    {q: 'Write a C function that builds the adjacency-list representation of an undirected graph from an edge list (arrays eu[], ev[] of size e) and prints each list. State its time complexity. (6 marks)', m: 6, ans: String.raw`<pre><code>struct node { int vertex; struct node *next; };
struct node *head[MAX];

void add_front(int u, int v) {             /* O(1) insertion */
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    newp-&gt;vertex = v;
    newp-&gt;next = head[u];
    head[u] = newp;
}

void build_and_print(int n, int e, int eu[], int ev[]) {
    int i, k;
    struct node *p;
    for (i = 0; i &lt; n; i++) head[i] = NULL;
    for (k = 0; k &lt; e; k++) {
        add_front(eu[k], ev[k]);           /* undirected: both directions */
        add_front(ev[k], eu[k]);
    }
    for (i = 0; i &lt; n; i++) {
        printf("%d:", i);
        for (p = head[i]; p != NULL; p = p-&gt;next) printf(" -&gt; %d", p-&gt;vertex);
        printf(" -&gt; NULL\n");
    }
}</code></pre>
<p>Building: $2e$ insertions at the front, each $O(1)$, so $O(n + e)$ including initialising the heads. Printing visits every list node once: $O(n + e)$. (Insertion at the front stores neighbours in reverse order of input; append at the end, as in the lesson program, if sorted order is required.)</p>`},
    {q: 'What is an adjacency multi-list? Draw the node structure and construct the adjacency multi-list for the undirected graph with edges N1 = (A,B), N2 = (A,C), N3 = (B,C), N4 = (B,D), N5 = (C,D). Write the list of edges of every vertex. (8 marks)', m: 8, ans: String.raw`<p><b>Definition (2 marks):</b> an edge-based linked representation of an undirected graph. Each edge is one node with fields M (mark bit), $v_i$, $v_j$, link i (next edge incident on $v_i$), link j (next edge incident on $v_j$). A directory holds, for each vertex, a pointer to its first edge node. Every node lies on two lists.</p>
<p><b>Nodes (4 marks):</b> link = the next node in numbering order that contains that vertex.</p>
<div class="tw"><table><tr><th>Node</th><th>vi</th><th>vj</th><th>link i</th><th>link j</th></tr>
<tr><td>N1</td><td>A</td><td>B</td><td>N2</td><td>N3</td></tr>
<tr><td>N2</td><td>A</td><td>C</td><td>NULL</td><td>N3</td></tr>
<tr><td>N3</td><td>B</td><td>C</td><td>N4</td><td>N5</td></tr>
<tr><td>N4</td><td>B</td><td>D</td><td>NULL</td><td>N5</td></tr>
<tr><td>N5</td><td>C</td><td>D</td><td>NULL</td><td>NULL</td></tr></table></div>
<p>Directory: A → N1, B → N1, C → N2, D → N4.</p>
<p><b>Lists (2 marks):</b> A: N1, N2. B: N1, N3, N4. C: N2, N3, N5. D: N4, N5. List lengths 2, 3, 3, 2 = degrees; 5 nodes for 5 edges.</p>`},
    {q: 'For the digraph with arcs 1→2, 2→3, 3→1, 3→4 compute A, A², A³ and the path matrix P (use B₄ = A + A² + A³ + A⁴). Is the graph strongly connected? (8 marks)', m: 8, ans: String.raw`<p>Order 1, 2, 3, 4. (Rows listed left to right.)</p>
<p>$A$: 1: 0 1 0 0; 2: 0 0 1 0; 3: 1 0 0 1; 4: 0 0 0 0.</p>
<p>$A^2$: 1: 0 0 1 0; 2: 1 0 0 1; 3: 0 1 0 0; 4: 0 0 0 0.</p>
<p>$A^3$: 1: 1 0 0 1; 2: 0 1 0 0; 3: 0 0 1 0; 4: 0 0 0 0.</p>
<p>$A^4$: 1: 0 1 0 0; 2: 0 0 1 0; 3: 1 0 0 1; 4: 0 0 0 0 (equal to $A$: the 3-cycle repeats).</p>
<p>$B_4$: 1: 1 2 1 1; 2: 1 1 2 1; 3: 2 1 1 2; 4: 0 0 0 0.</p>
<p>$P$: rows 1, 2, 3 all 1s; row 4 all 0s.</p>
<p>Row 4 is zero: vertex 4 reaches nothing, so the digraph is <b>not</b> strongly connected. {1, 2, 3} is a strongly connected component (each has $P_{ii} = 1$: it lies on the cycle 1→2→3→1).</p>`},
    {q: 'Compare the adjacency matrix, adjacency list and adjacency multi-list representations under: memory, time to test an edge, time to list neighbours, time to add a vertex, suitability. For a graph with n = 500 vertices and e = 1000 edges, which would you choose? (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l"></th><th class="l">Matrix</th><th class="l">List</th><th class="l">Multi-list</th></tr>
<tr><td class="l">Memory</td><td class="l r">$n^2$</td><td class="l g">$n + 2e$ nodes</td><td class="l g">$n + e$ nodes (bigger nodes)</td></tr>
<tr><td class="l">Edge test</td><td class="l g">$O(1)$</td><td class="l y">$O(\deg u)$</td><td class="l y">$O(\deg u)$</td></tr>
<tr><td class="l">Neighbours of u</td><td class="l y">$O(n)$</td><td class="l g">$O(\deg u)$</td><td class="l g">$O(\deg u)$</td></tr>
<tr><td class="l">Add a vertex</td><td class="l r">resize matrix</td><td class="l g">one more head</td><td class="l g">one more directory entry</td></tr>
<tr><td class="l">Suits</td><td class="l">dense graphs</td><td class="l">sparse graphs, traversals</td><td class="l">sparse undirected graphs where each edge must be marked once (e.g. edge traversal)</td></tr></table></div>
<p>For $n = 500$, $e = 1000$: matrix = 250 000 entries, of which only 2000 are 1 (0.8%). The graph is sparse, so use adjacency lists (500 heads + 2000 nodes). BFS/DFS then cost $O(n + e) = 1500$ steps instead of $O(n^2) = 250\,000$.</p>`},
    {q: 'Write a C function that converts an adjacency matrix of an undirected graph into adjacency lists (inserting each neighbour at the end of its list, so lists are in increasing order), and a function that prints the degree of every vertex from the lists. (6 marks)', m: 6, ans: String.raw`<pre><code>struct node { int vertex; struct node *next; };
struct node *head[MAX];

void matrix_to_lists(int adj[][MAX], int n) {
    int i, j;
    struct node *newp, *tail;
    for (i = 0; i &lt; n; i++) {
        head[i] = NULL; tail = NULL;
        for (j = 0; j &lt; n; j++)
            if (adj[i][j]) {
                newp = (struct node *) malloc(sizeof(struct node));
                newp-&gt;vertex = j; newp-&gt;next = NULL;
                if (tail == NULL) head[i] = newp;   /* first node */
                else tail-&gt;next = newp;             /* append    */
                tail = newp;
            }
    }
}

void print_degrees(int n) {
    int i, d;
    struct node *p;
    for (i = 0; i &lt; n; i++) {
        d = 0;
        for (p = head[i]; p != NULL; p = p-&gt;next) d++;
        printf("deg(%d) = %d\n", i, d);
    }
}</code></pre>
<p>Keeping a <code>tail</code> pointer makes each append $O(1)$, so the conversion is $O(n^2)$ (it must read the whole matrix) and printing degrees is $O(n + e)$. Scanning row $i$ in increasing $j$ keeps every list sorted.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-14',
  mod: 4,
  title: 'Breadth-first search (BFS) with a queue',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Breadth-first search visits a graph in rings: first the start vertex, then all its neighbours, then all their unvisited neighbours, and so on. A queue keeps the vertices in exactly that order, and the result also gives the fewest-edge path from the start to every vertex.</p>

<h2>1. The idea</h2>
<div class="box def"><p class="t">Definition: graph traversal</p><p>To <b>traverse</b> a graph from a start vertex $s$ is to visit every vertex reachable from $s$ exactly once. The two standard orders are breadth-first (this lesson, a queue) and depth-first (next lesson, a stack).</p></div>
<p>To <b>traverse</b> a graph means to visit every vertex reachable from a start vertex exactly once. Unlike a tree, a graph can have cycles, so we must remember which vertices we have already seen; otherwise we would go round a cycle for ever. We keep an array <code>visited[ ]</code> (Lipschutz calls it STATUS).</p>
<p>BFS explores <b>level by level</b>: level 0 is the start vertex $s$, level 1 is every vertex adjacent to $s$, level 2 is every new vertex adjacent to a level-1 vertex, and so on. A <b>FIFO queue</b> gives this order automatically: vertices found earlier are processed earlier.</p>

<div class="box formula"><p class="t">Algorithm: BFS (textbook STATUS form)</p>
<pre><code>BFS(G, S)    STATUS: 1 = ready, 2 = waiting (in queue), 3 = processed
1. Set STATUS = 1 for every vertex.
2. Insert S into QUEUE and set STATUS[S] = 2.
3. Repeat steps 4 and 5 while QUEUE is not empty:
4.     Remove the front vertex N of QUEUE. Process N; set STATUS[N] = 3.
5.     For each neighbour J of N with STATUS[J] = 1:
           insert J at the rear of QUEUE and set STATUS[J] = 2.
6. Exit.</code></pre>
<p>A vertex is marked when it <b>enters</b> the queue (status 2), so it can never be queued twice. Every vertex is enqueued and dequeued once.</p>
<p><b>Time:</b> $O(n + e)$ with adjacency lists, $O(n^2)$ with an adjacency matrix. <b>Space:</b> $O(n)$ for the queue and visited array.</p></div>
<svg viewBox="0 0 520 110" class="fig" role="img" aria-label="The three STATUS values of a vertex in BFS: 1 ready, 2 waiting in the queue, 3 processed; enqueue moves 1 to 2, dequeue moves 2 to 3" style="max-width:520px"><rect x="20" y="30" width="130" height="50" rx="10" class="s-gray f-gray" stroke-width="2"/><text x="85" y="51" font-size="13" font-weight="600" text-anchor="middle" class="t-gray">STATUS 1</text><text x="85" y="69" font-size="11" text-anchor="middle" class="t-gray">ready (not seen)</text><rect x="195" y="30" width="130" height="50" rx="10" class="s-amber f-amber" stroke-width="2"/><text x="260" y="51" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">STATUS 2</text><text x="260" y="69" font-size="11" text-anchor="middle" class="t-amber">waiting (in queue)</text><rect x="370" y="30" width="130" height="50" rx="10" class="s-green f-green" stroke-width="2"/><text x="435" y="51" font-size="13" font-weight="600" text-anchor="middle" class="t-green">STATUS 3</text><text x="435" y="69" font-size="11" text-anchor="middle" class="t-green">processed</text><line x1="152" y1="55" x2="187" y2="55" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="194,55 185,50 185,60"/><text x="172" y="22" font-size="11" text-anchor="middle" class="t-acc">enqueue</text><line x1="327" y1="55" x2="362" y2="55" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="369,55 360,50 360,60"/><text x="347" y="22" font-size="11" text-anchor="middle" class="t-acc">dequeue</text><text x="260" y="100" font-size="11" text-anchor="middle" class="t-mute">a vertex moves left to right exactly once, so it is queued at most once</text></svg>

<h2>2. The running example: the ladder graph</h2>
<svg viewBox="0 0 330 150" class="fig" role="img" aria-label="Ladder graph: top row A B C D, bottom row E F G H, rungs A-E, B-F, C-G, D-H" style="max-width:330px"><line x1="45" y1="30" x2="105" y2="30" class="s-gray" stroke-width="1.6"/><line x1="135" y1="30" x2="195" y2="30" class="s-gray" stroke-width="1.6"/><line x1="225" y1="30" x2="285" y2="30" class="s-gray" stroke-width="1.6"/><line x1="45" y1="120" x2="105" y2="120" class="s-gray" stroke-width="1.6"/><line x1="135" y1="120" x2="195" y2="120" class="s-gray" stroke-width="1.6"/><line x1="225" y1="120" x2="285" y2="120" class="s-gray" stroke-width="1.6"/><line x1="30" y1="45" x2="30" y2="105" class="s-gray" stroke-width="1.6"/><line x1="120" y1="45" x2="120" y2="105" class="s-gray" stroke-width="1.6"/><line x1="210" y1="45" x2="210" y2="105" class="s-gray" stroke-width="1.6"/><line x1="300" y1="45" x2="300" y2="105" class="s-gray" stroke-width="1.6"/><circle cx="30" cy="30" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">A</text><circle cx="120" cy="30" r="15" class="s-blue f-blue" stroke-width="2"/><text x="120" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">B</text><circle cx="210" cy="30" r="15" class="s-blue f-blue" stroke-width="2"/><text x="210" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">C</text><circle cx="300" cy="30" r="15" class="s-blue f-blue" stroke-width="2"/><text x="300" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">D</text><circle cx="30" cy="120" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">E</text><circle cx="120" cy="120" r="15" class="s-blue f-blue" stroke-width="2"/><text x="120" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">F</text><circle cx="210" cy="120" r="15" class="s-blue f-blue" stroke-width="2"/><text x="210" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">G</text><circle cx="300" cy="120" r="15" class="s-blue f-blue" stroke-width="2"/><text x="300" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">H</text></svg>
<p>Neighbours in alphabetical order: A: B, E. B: A, C, F. C: B, D, G. D: C, H. E: A, F. F: B, E, G. G: C, F, H. H: D, G.</p>
<p><b>Click through the trace</b> (queue front on the left). This is exactly the table an examiner wants to see.</p>
<div class="steps">
<div class="st">Start: enqueue A and mark it. Queue [A]. Visited: none yet.</div>
<div class="st">Dequeue <b>A</b>. Unmarked neighbours B, E: enqueue and mark. Queue [B, E]. Order: A.</div>
<div class="st">Dequeue <b>B</b>. Neighbours A (marked), C, F: enqueue C, F. Queue [E, C, F]. Order: A, B.</div>
<div class="st">Dequeue <b>E</b>. Neighbours A, F already marked (F is waiting in the queue). Queue [C, F]. Order: A, B, E.</div>
<div class="st">Dequeue <b>C</b>. Neighbours B (marked), D, G: enqueue D, G. Queue [F, D, G]. Order: A, B, E, C.</div>
<div class="st">Dequeue <b>F</b>. Neighbours B, E, G all marked. Queue [D, G]. Order: A, B, E, C, F.</div>
<div class="st">Dequeue <b>D</b>. Neighbour H is new: enqueue. Queue [G, H]. Order: A, B, E, C, F, D.</div>
<div class="st">Dequeue <b>G</b> (C, F, H marked), then <b>H</b>. Queue empty. Final order: <b>A, B, E, C, F, D, G, H</b>.</div>
</div>
<svg viewBox="0 0 330 185" class="fig" role="img" aria-label="BFS from A on the ladder graph: vertices coloured by level (A level 0; B, E level 1; C, F level 2; D, G level 3; H level 4); tree edges thick, non-tree edges dashed" style="max-width:330px"><line x1="45" y1="38" x2="105" y2="38" class="s-green" stroke-width="3.5"/><line x1="135" y1="38" x2="195" y2="38" class="s-green" stroke-width="3.5"/><line x1="225" y1="38" x2="285" y2="38" class="s-green" stroke-width="3.5"/><line x1="45" y1="128" x2="105" y2="128" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><line x1="135" y1="128" x2="195" y2="128" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><line x1="225" y1="128" x2="285" y2="128" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><line x1="30" y1="53" x2="30" y2="113" class="s-green" stroke-width="3.5"/><line x1="120" y1="53" x2="120" y2="113" class="s-green" stroke-width="3.5"/><line x1="210" y1="53" x2="210" y2="113" class="s-green" stroke-width="3.5"/><line x1="300" y1="53" x2="300" y2="113" class="s-green" stroke-width="3.5"/><circle cx="30" cy="38" r="15" class="s-amber f-amber" stroke-width="2"/><text x="30" y="42.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">A</text><circle cx="120" cy="38" r="15" class="s-blue f-blue" stroke-width="2"/><text x="120" y="42.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">B</text><circle cx="210" cy="38" r="15" class="s-green f-green" stroke-width="2"/><text x="210" y="42.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="300" cy="38" r="15" class="s-purple f-purple" stroke-width="2"/><text x="300" y="42.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">D</text><circle cx="30" cy="128" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="132.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">E</text><circle cx="120" cy="128" r="15" class="s-green f-green" stroke-width="2"/><text x="120" y="132.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">F</text><circle cx="210" cy="128" r="15" class="s-purple f-purple" stroke-width="2"/><text x="210" y="132.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">G</text><circle cx="300" cy="128" r="15" class="s-pink f-pink" stroke-width="2"/><text x="300" y="132.5" font-size="13" font-weight="600" text-anchor="middle" class="t-pink">H</text><text x="30" y="18" font-size="11" text-anchor="middle" class="t-amber">L0</text><text x="120" y="18" font-size="11" text-anchor="middle" class="t-blue">L1</text><text x="30" y="158" font-size="11" text-anchor="middle" class="t-blue">L1</text><text x="210" y="18" font-size="11" text-anchor="middle" class="t-green">L2</text><text x="120" y="158" font-size="11" text-anchor="middle" class="t-green">L2</text><text x="300" y="18" font-size="11" text-anchor="middle" class="t-purple">L3</text><text x="210" y="158" font-size="11" text-anchor="middle" class="t-purple">L3</text><text x="300" y="158" font-size="11" text-anchor="middle" class="t-pink">L4</text></svg>
<p>Colours show the levels: amber = level 0, blue = 1, green = 2, purple = 3, pink = 4. Green thick edges are tree edges; dashed edges join vertices already discovered.</p>
<p><b>Tie rule:</b> when a vertex has several unvisited neighbours, take them in alphabetical (or increasing number) order. Exams expect this unless the adjacency lists are given in some other order, in which case follow the lists.</p>

<h2>3. BFS in C</h2>
<p>An adjacency matrix and an array queue (Module 1). The program prints the queue after each vertex is processed.</p>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 20

int adj[MAX][MAX], visited[MAX], n;
int queue[MAX], front = 0, rear = -1;

void enqueue(int v) { queue[++rear] = v; }
int  dequeue(void)  { return queue[front++]; }
int  is_empty(void) { return front &gt; rear; }

void show_queue(void) {
    int i;
    printf("   queue: [");
    for (i = front; i &lt;= rear; i++) printf(" %c", 'A' + queue[i]);
    printf(" ]\n");
}

void bfs(int s) {
    int u, v;
    visited[s] = 1;               /* mark when it ENTERS the queue */
    enqueue(s);
    while (!is_empty()) {
        u = dequeue();
        printf("visit %c", 'A' + u);
        for (v = 0; v &lt; n; v++)
            if (adj[u][v] == 1 &amp;&amp; !visited[v]) {
                visited[v] = 1;
                enqueue(v);
            }
        show_queue();
    }
}

void add_edge(int u, int v) { adj[u][v] = adj[v][u] = 1; }

int main(void) {
    n = 8;                         /* A..H : the ladder graph */
    add_edge(0, 1); add_edge(1, 2); add_edge(2, 3);   /* A-B B-C C-D */
    add_edge(4, 5); add_edge(5, 6); add_edge(6, 7);   /* E-F F-G G-H */
    add_edge(0, 4); add_edge(1, 5); add_edge(2, 6); add_edge(3, 7); /* rungs */
    bfs(0);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>visit A   queue: [ B E ]
visit B   queue: [ E C F ]
visit E   queue: [ C F ]
visit C   queue: [ F D G ]
visit F   queue: [ D G ]
visit D   queue: [ G H ]
visit G   queue: [ H ]
visit H   queue: [ ]</code></pre>
<p>BFS order from A: <b>A, B, E, C, F, D, G, H</b>.</p>

<div class="tool"><p class="tt">BFS / DFS tracer <span>choose a start vertex and a method, then press Next step; green = visited, amber ring = being processed, blue = waiting in the container, thick green edge = tree edge</span></p>
<div class="row"><label>Start <select data-x="st"><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option><option>H</option></select></label> <label>Method <select data-x="md"><option value="bfs">BFS (queue)</option><option value="dfs">DFS (stack, same order as recursion)</option><option value="dfs2">DFS (stack, mark when pushed)</option></select></label></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Run to end</button><button class="btn" data-x="rs">Reset</button></div>
<div class="out" data-x="pic"></div>
<div class="out" data-x="log"></div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Trace BFS on the ladder graph from A. Show the queue after each step, the BFS order, the level (distance in edges) of each vertex and the BFS spanning tree.</p>
<p class="sol">Solution</p>
<ol><li>Enqueue A, mark it. Queue: [A].</li>
<li>Dequeue A (visit). Unvisited neighbours B, E: enqueue both. Queue: [B, E]. Tree edges A-B, A-E.</li>
<li>Dequeue B. Neighbours A (seen), C, F: enqueue C, F. Queue: [E, C, F]. Tree edges B-C, B-F.</li>
<li>Dequeue E. Neighbours A, F both already marked. Queue: [C, F].</li>
<li>Dequeue C. Neighbours B (seen), D, G: enqueue D, G. Queue: [F, D, G]. Tree edges C-D, C-G.</li>
<li>Dequeue F. Neighbours B, E, G all marked. Queue: [D, G].</li>
<li>Dequeue D. Neighbour H new: enqueue. Queue: [G, H]. Tree edge D-H.</li>
<li>Dequeue G (C, F, H marked). Queue: [H]. Dequeue H. Queue empty: stop.</li></ol>
<div class="tw"><table><tr><th>Vertex</th><th>A</th><th>B</th><th>E</th><th>C</th><th>F</th><th>D</th><th>G</th><th>H</th></tr>
<tr><th>Level</th><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td><td>4</td></tr>
<tr><th>Parent</th><td>-</td><td>A</td><td>A</td><td>B</td><td>B</td><td>C</td><td>C</td><td>D</td></tr></table></div>
<p class="ans">Answer: A, B, E, C, F, D, G, H. Tree edges: AB, AE, BC, BF, CD, CG, DH (7 = n − 1 edges). The 3 other edges (EF, FG, GH) are non-tree edges.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Repeat BFS on the same graph starting from D.</p>
<p class="sol">Solution</p>
<ol><li>[D]. Dequeue D: enqueue C, H. Queue [C, H].</li>
<li>Dequeue C: B and G are new. Queue [H, B, G].</li>
<li>Dequeue H: D and G already marked. Queue [B, G].</li>
<li>Dequeue B: A and F new. Queue [G, A, F].</li>
<li>Dequeue G: C, F, H marked. Queue [A, F]. Dequeue A: E new. Queue [F, E].</li>
<li>Dequeue F: nothing new. Dequeue E. Empty.</li></ol>
<p class="ans">Answer: D, C, H, B, G, A, F, E. Levels: D 0; C, H 1; B, G 2; A, F 3; E 4. A different start gives a different order and a different tree.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A digraph is given by adjacency lists: 1: 2, 4. 2: 3, 5. 3: 6. 4: 5. 5: 6, 7. 6: 3. 7: (none). Find the BFS order from 1 and the length of the shortest path (in arcs) from 1 to 7.</p>
<p class="sol">Solution</p>
<ol><li>Queue [1]. Dequeue 1: enqueue 2, 4. Queue [2, 4].</li>
<li>Dequeue 2: enqueue 3, 5. Queue [4, 3, 5].</li>
<li>Dequeue 4: 5 already marked. Queue [3, 5].</li>
<li>Dequeue 3: enqueue 6. Queue [5, 6]. Dequeue 5: 6 marked, enqueue 7. Queue [6, 7].</li>
<li>Dequeue 6: 3 marked. Dequeue 7. Empty.</li>
<li>Parents: 7 ← 5 ← 2 ← 1, so the path 1→2→5→7 has 3 arcs; level of 7 is 3.</li></ol>
<p class="ans">Answer: 1, 2, 4, 3, 5, 6, 7; shortest path 1→2→5→7 of length 3. For a digraph, follow arcs only in their direction.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your textbook, Weiss Figure 9.10)</p>
<p class="q">The unweighted digraph has arcs v1→v2, v1→v4, v2→v4, v2→v5, v3→v1, v3→v6, v4→v3, v4→v5, v4→v6, v4→v7, v5→v7, v7→v6. Find the shortest number of arcs from $s = v3$ to every vertex with BFS, keeping the textbook's table of $d_v$ (distance) and $p_v$ (previous vertex).</p>
<svg viewBox="0 0 350 216" class="fig" role="img" aria-label="Textbook digraph (Weiss Figure 9.10) with BFS distances from v3: v3 0; v1, v6 1; v2, v4 2; v5, v7 3; BFS tree arcs in green" style="max-width:350px"><line x1="125" y1="32" x2="218" y2="32" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="225,32 215,36.5 215,27.5"/><line x1="120" y1="43.2" x2="160.4" y2="88.6" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="165,93.8 155,89.3 161.7,83.3"/><line x1="230" y1="43.2" x2="189.6" y2="88.6" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="185,93.8 188.3,83.3 195,89.3"/><line x1="250" y1="43.2" x2="290.4" y2="88.6" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="295,93.8 285,89.3 291.7,83.3"/><line x1="55" y1="93.8" x2="95.4" y2="48.4" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="100,43.2 96.7,53.7 90,47.7"/><line x1="55" y1="116.2" x2="95.4" y2="161.6" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="100,166.8 90,162.3 96.7,156.3"/><line x1="160" y1="105" x2="67" y2="105" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="60,105 70,100.5 70,109.5"/><line x1="190" y1="105" x2="283" y2="105" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="290,105 280,109.5 280,100.5"/><line x1="165" y1="116.2" x2="124.6" y2="161.6" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="120,166.8 123.3,156.3 130,162.3"/><line x1="185" y1="116.2" x2="225.4" y2="161.6" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="230,166.8 220,162.3 226.7,156.3"/><line x1="295" y1="116.2" x2="254.6" y2="161.6" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="250,166.8 253.3,156.3 260,162.3"/><line x1="225" y1="178" x2="132" y2="178" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="125,178 135,173.5 135,182.5"/><circle cx="110" cy="32" r="15" class="s-blue f-blue" stroke-width="2"/><text x="110" y="36.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">v1</text><circle cx="240" cy="32" r="15" class="s-green f-green" stroke-width="2"/><text x="240" y="36.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">v2</text><circle cx="45" cy="105" r="15" class="s-amber f-amber" stroke-width="2"/><text x="45" y="109.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">v3</text><circle cx="175" cy="105" r="15" class="s-green f-green" stroke-width="2"/><text x="175" y="109.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">v4</text><circle cx="305" cy="105" r="15" class="s-purple f-purple" stroke-width="2"/><text x="305" y="109.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">v5</text><circle cx="110" cy="178" r="15" class="s-blue f-blue" stroke-width="2"/><text x="110" y="182.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">v6</text><circle cx="240" cy="178" r="15" class="s-purple f-purple" stroke-width="2"/><text x="240" y="182.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">v7</text><text x="45" y="85" font-size="11" text-anchor="middle" class="t-amber">d=0</text><text x="110" y="12" font-size="11" text-anchor="middle" class="t-blue">d=1</text><text x="110" y="208" font-size="11" text-anchor="middle" class="t-blue">d=1</text><text x="240" y="12" font-size="11" text-anchor="middle" class="t-green">d=2</text><text x="205" y="97" font-size="11" text-anchor="middle" class="t-green">d=2</text><text x="305" y="85" font-size="11" text-anchor="middle" class="t-purple">d=3</text><text x="240" y="208" font-size="11" text-anchor="middle" class="t-purple">d=3</text></svg>
<p class="sol">Solution</p>
<ol><li>$d_{v3} = 0$, all others ∞. Queue [v3].</li>
<li>Dequeue v3: arcs to v1, v6, so $d = 1$, $p = $ v3 for both. Queue [v1, v6].</li>
<li>Dequeue v1: arcs to v2, v4 (new): $d = 2$, $p = $ v1. Queue [v6, v2, v4]. Dequeue v6: no out-arcs.</li>
<li>Dequeue v2: v4 already has $d = 2$; v5 new: $d = 3$, $p = $ v2. Queue [v4, v5].</li>
<li>Dequeue v4: v3, v5, v6 already reached; v7 new: $d = 3$, $p = $ v4. Queue [v5, v7].</li>
<li>Dequeue v5 (v7 reached), dequeue v7 (v6 reached). Queue empty.</li></ol>
<div class="tw"><table><tr><th>$v$</th><th>v1</th><th>v2</th><th>v3</th><th>v4</th><th>v5</th><th>v6</th><th>v7</th></tr>
<tr><th>$d_v$</th><td class="b">1</td><td class="g">2</td><td class="y">0</td><td class="g">2</td><td class="p">3</td><td class="b">1</td><td class="p">3</td></tr>
<tr><th>$p_v$</th><td>v3</td><td>v1</td><td>-</td><td>v1</td><td>v2</td><td>v3</td><td>v4</td></tr></table></div>
<p class="ans">Answer: BFS order v3, v1, v6, v2, v4, v5, v7. Shortest path to v7: v3 → v1 → v4 → v7 (3 arcs), read backwards from $p_v$. These are exactly the textbook's Figure 9.14 distances.</p></div>

<h2>4. Why BFS finds shortest paths (unweighted)</h2>
<p>All level-$k$ vertices enter the queue before any level-$(k+1)$ vertex. So the first time BFS reaches a vertex it has used the fewest possible edges. Record <code>dist[v] = dist[u] + 1</code> and <code>parent[v] = u</code> when $v$ is enqueued from $u$; following <code>parent</code> back from $v$ gives a shortest path. This works only when every edge counts the same; with weights you need Dijkstra (lesson 4.19).</p>
<div class="box note"><p class="t">Applications of BFS (traversals and applications are in your syllabus)</p>
<ul><li>Shortest path (fewest edges) in an unweighted graph; e.g. fewest hops in a network, "degrees of separation".</li>
<li>Testing connectivity and finding connected components (one BFS per component).</li>
<li>Testing whether a graph is bipartite (2-colour by level parity).</li>
<li>Level-order traversal of a tree is BFS on a tree.</li>
<li>Web crawlers and peer-to-peer search spread outward in BFS order.</li></ul></div>

<h3>Bipartite test by BFS</h3>
<p>Colour the start vertex red; colour every vertex discovered from a red vertex blue and vice versa (i.e. by level parity). If some edge joins two vertices of the same colour, the graph has an odd cycle and is <b>not bipartite</b>. The ladder graph is bipartite: levels 0, 2, 4 = {A, C, F, H} and levels 1, 3 = {B, E, D, G}; every edge joins the two groups.</p>

<h2>5. Try it first</h2>
<p>Run BFS on the ladder graph from F (alphabetical ties). What is the order, and which vertex is farthest from F?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>Queue: [F] → dequeue F, add B, E, G → dequeue B, add A, C → dequeue E (nothing new) → dequeue G, add H → dequeue A → dequeue C, add D → dequeue H → dequeue D. Order <b>F, B, E, G, A, C, H, D</b>. Levels: F 0; B, E, G 1; A, C, H 2; D 3. D is farthest (3 edges, e.g. F-G-H-D).</p></div></div>
<p>A triangle A-B-C has BFS levels A 0, B 1, C 1. Is it bipartite?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>No. B and C are both level 1 (same colour) and the edge B-C joins them: an odd cycle (length 3). A graph is bipartite iff it has no odd cycle.</p></div></div>

<div class="box tip"><p class="t">Exam tip: the BFS table that scores full marks</p>
<p>Use three columns: <b>dequeued vertex</b>, <b>vertices enqueued (tree edges)</b>, <b>queue after the step</b>. Then write the order, the levels and the tree. State "neighbours taken in alphabetical order" at the top. A wrong order with a correct, consistent table still earns method marks; a bare order line earns very little.</p></div>
<div class="box exam"><p class="t">Past papers</p>
<p>The two supplied papers are CAT-1 (no graphs). The faculty lab list includes "Graph: depth-first and breadth-first search", so expect a BFS/DFS program or trace in the lab exam, CAT-2 and FAT. The exam questions below follow the CAT-1 style: draw, trace every step, then state complexity.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Marking a vertex as visited only when it is dequeued. Then a vertex can be enqueued twice (E would be queued from A and again from F). Mark it when you enqueue it.</li>
<li>Using a stack instead of a queue: that gives a DFS-like order, not BFS.</li>
<li>Ignoring arc directions in a digraph.</li>
<li>Not stating the tie rule. Write "neighbours taken in alphabetical order" in your answer.</li>
<li>Expecting one BFS to reach every vertex of a disconnected graph. It reaches only the start vertex's component; loop over all vertices to cover the rest.</li>
<li>Writing the BFS order as the order vertices are <b>enqueued</b> and then forgetting the start vertex. In BFS the enqueue and dequeue orders are the same; just make sure the start is first.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">BFS container</div><div class="bk">FIFO queue: vertices are processed in the order they are discovered, level by level.</div></div>
<div class="flip"><div class="fr">When to mark a vertex in BFS</div><div class="bk">When it is enqueued (STATUS 1 → 2), so it is never queued twice.</div></div>
<div class="flip"><div class="fr">BFS time</div><div class="bk">$O(n + e)$ with adjacency lists; $O(n^2)$ with an adjacency matrix.</div></div>
<div class="flip"><div class="fr">BFS gives shortest paths when...</div><div class="bk">...every edge counts the same (unweighted). Record dist[v] = dist[u] + 1 and parent[v] = u.</div></div>
<div class="flip"><div class="fr">BFS tree edges</div><div class="bk">$n - 1$ for a connected graph: each vertex except the start gets one parent.</div></div>
<div class="flip"><div class="fr">Disconnected graph</div><div class="bk">Loop over all vertices; start a new BFS from each unvisited one. Count = number of components.</div></div>
<div class="flip"><div class="fr">Bipartite test</div><div class="bk">2-colour by BFS level parity; an edge inside one colour means an odd cycle, so not bipartite.</div></div>
<div class="flip"><div class="fr">BFS on a tree</div><div class="bk">Level-order traversal.</div></div>
</div>
`,
  quiz: [
    {q: 'BFS uses which data structure to hold vertices waiting to be processed?', o: ['Stack', 'Queue', 'Priority queue', 'Binary search tree'], a: 1, w: 'A FIFO queue processes vertices in the order they were discovered: level by level.'},
    {q: 'On the ladder graph (A-B-C-D, E-F-G-H, rungs AE, BF, CG, DH), BFS from A with alphabetical ties visits:', o: ['A B C D H G F E', 'A B E C F D G H', 'A E F G H D C B', 'A B C D E F G H'], a: 1, w: 'Level 0: A; level 1: B, E; level 2: C, F; level 3: D, G; level 4: H.'},
    {q: 'The time complexity of BFS using adjacency lists is:', o: ['O(n)', 'O(e)', 'O(n + e)', 'O(n^2)'], a: 2, w: 'Each vertex is enqueued once and each list is scanned once.'},
    {q: 'With an adjacency matrix, BFS takes:', o: ['O(n + e)', 'O(n^2)', 'O(e log n)', 'O(n log n)'], a: 1, w: 'Finding the neighbours of each of the n vertices means scanning a whole row of n entries.'},
    {q: 'BFS finds shortest paths correctly when:', o: ['all edges have the same weight (or no weights)', 'weights are positive', 'the graph is a DAG', 'always'], a: 0, w: 'BFS counts edges. With unequal weights a path with more edges may be cheaper; use Dijkstra.'},
    {q: 'The BFS spanning tree of a connected graph with 10 vertices has how many edges?', o: ['9', '10', '11', 'depends on the start vertex'], a: 0, w: 'Every vertex except the start gets exactly one parent edge: n - 1 = 9.'},
    {q: 'In BFS a vertex should be marked visited (STATUS = waiting) when it is:', o: ['dequeued', 'enqueued', 'printed', 'first seen as a neighbour of a visited vertex, but only if it has degree 1'], a: 1, w: 'Marking at enqueue time stops it entering the queue twice. Marking only at dequeue lets E be queued from A and again from F on the ladder graph.'},
    {q: 'BFS from F on the ladder graph (alphabetical ties) gives:', o: ['F B E G A C H D', 'F B A E G C D H', 'F E B G A C D H', 'F G H D C B A E'], a: 0, w: 'Level 1 is B, E, G (in that order); from B come A, C; from G comes H; last D. The second option visits A before E, which is DFS-like.'},
    {q: 'In the textbook digraph (Weiss Fig 9.10), BFS from v3 gives d(v7) =', o: ['2', '3', '4', '1'], a: 1, w: 'v3 → v1 → v4 → v7 uses 3 arcs; no 2-arc route exists because v3 reaches only v1 and v6 in one arc and neither has an arc to v7.'},
    {q: 'The maximum number of vertices that can be in the BFS queue at one time, for a star graph with centre c and 99 leaves, starting at c, is:', o: ['1', '2', '99', '100'], a: 2, w: 'Dequeuing c enqueues all 99 leaves at once. BFS memory grows with the width of a level; a DFS would hold far fewer.'},
    {q: 'BFS is run on a disconnected graph from vertex 0 only. Which statement is true?', o: ['It visits every vertex', 'It visits exactly the component containing 0', 'It loops for ever', 'It visits vertices in decreasing order'], a: 1, w: 'BFS reaches only what is reachable from the start. To cover all components, restart BFS from every unvisited vertex.'},
    {q: 'A graph is bipartite if and only if:', o: ['it has an even number of vertices', 'it has no cycle of odd length', 'it is a tree', 'every vertex has even degree'], a: 1, w: 'BFS 2-colouring fails exactly when an edge joins two vertices of the same level parity, which closes an odd cycle. Trees are bipartite but so are many graphs with (even) cycles; vertex count and even degrees are irrelevant.'},
    {q: 'BFS of the ladder graph from A: which edges are NOT in the BFS tree?', o: ['A-E, B-F, C-G', 'E-F, F-G, G-H', 'C-D, D-H, G-H', 'A-B, B-C, C-D'], a: 1, w: 'Tree edges are A-B, A-E, B-C, B-F, C-D, C-G, D-H. The bottom-row edges E-F, F-G, G-H join vertices already discovered.'},
    {q: 'Replacing the queue in BFS by a stack (marking when pushed) gives:', o: ['the same BFS order', 'a depth-first order', 'a topological order', 'an error'], a: 1, w: 'LIFO makes the most recently discovered vertex go next: that is the Lipschutz DFS (version 2 in the next lesson). The BFS order needs FIFO.'}
  ],
  exam: [
    {q: 'Explain breadth-first search with an algorithm. For the undirected graph with edges A-B, A-C, B-D, B-E, C-F, C-G, E-H, F-H, G-H, perform BFS from A (alphabetical order of neighbours), showing the queue contents at every step, the order of traversal and the BFS spanning tree. State the time complexity. (10 marks)', m: 10, ans: String.raw`<p><b>Algorithm:</b> mark all vertices unvisited; enqueue $s$ and mark it; while the queue is not empty, dequeue $u$, visit it, and enqueue (and mark) every unmarked neighbour of $u$.</p>
<p>Neighbours: A: B, C. B: A, D, E. C: A, F, G. D: B. E: B, H. F: C, H. G: C, H. H: E, F, G.</p>
<div class="tw"><table><tr><th>Dequeued</th><th class="l">Enqueued (tree edges)</th><th class="l">Queue after step</th></tr>
<tr><td>-</td><td class="l">A</td><td class="l">A</td></tr>
<tr><td>A</td><td class="l">B, C (AB, AC)</td><td class="l">B, C</td></tr>
<tr><td>B</td><td class="l">D, E (BD, BE)</td><td class="l">C, D, E</td></tr>
<tr><td>C</td><td class="l">F, G (CF, CG)</td><td class="l">D, E, F, G</td></tr>
<tr><td>D</td><td class="l">-</td><td class="l">E, F, G</td></tr>
<tr><td>E</td><td class="l">H (EH)</td><td class="l">F, G, H</td></tr>
<tr><td>F</td><td class="l">- (H already marked)</td><td class="l">G, H</td></tr>
<tr><td>G</td><td class="l">-</td><td class="l">H</td></tr>
<tr><td>H</td><td class="l">-</td><td class="l">empty</td></tr></table></div>
<p><b>BFS order:</b> A, B, C, D, E, F, G, H. <b>Tree:</b> AB, AC, BD, BE, CF, CG, EH (7 edges for 8 vertices). Levels: A 0; B, C 1; D, E, F, G 2; H 3.</p>
<p><b>Complexity:</b> $O(n + e)$ with adjacency lists, $O(n^2)$ with an adjacency matrix; space $O(n)$.</p>`},
    {q: 'Write a C function bfs(int s) for a graph stored as an adjacency matrix that also fills dist[] (number of edges from s) and parent[], and a function to print the shortest path from s to a vertex t. (8 marks)', m: 8, ans: String.raw`<pre><code>int adj[MAX][MAX], n, dist[MAX], parent[MAX];

void bfs(int s) {
    int queue[MAX], front = 0, rear = -1, u, v;
    for (v = 0; v &lt; n; v++) { dist[v] = -1; parent[v] = -1; }   /* -1 = unvisited */
    dist[s] = 0;
    queue[++rear] = s;
    while (front &lt;= rear) {
        u = queue[front++];
        for (v = 0; v &lt; n; v++)
            if (adj[u][v] &amp;&amp; dist[v] == -1) {
                dist[v] = dist[u] + 1;
                parent[v] = u;
                queue[++rear] = v;
            }
    }
}

void print_path(int s, int t) {
    if (t == s) { printf("%d", s); return; }
    if (parent[t] == -1) { printf("no path"); return; }
    print_path(s, parent[t]);
    printf(" -&gt; %d", t);
}</code></pre>
<p>dist[] doubles as the visited array (−1 = not yet reached). Each vertex is enqueued once; the matrix scan makes it $O(n^2)$. print_path follows parent[] back recursively so the path prints from s to t.</p>`},
    {q: 'Using BFS, explain how to decide whether an undirected graph is connected and how to count its connected components. Apply it to the graph with vertices 0 to 8 and edges 0-1, 1-2, 0-2, 3-4, 5-6, 6-7, 7-8. (5 marks)', m: 5, ans: String.raw`<p>Run BFS from vertex 0. If every vertex is marked at the end, the graph is connected. Otherwise, loop over the vertices in order; every time an unmarked vertex is found, increment a counter and run BFS from it (marking a new component). The counter is the number of components. Total time is still $O(n + e)$ because every vertex and edge is handled once.</p>
<p>Application: BFS(0) marks {0, 1, 2}. Vertex 3 unmarked: BFS(3) marks {3, 4}. Vertex 5 unmarked: BFS(5) marks {5, 6, 7, 8}. Count = 3, so the graph is not connected; it has 3 components.</p>`},
    {q: 'The textbook digraph has arcs v1→v2, v1→v4, v2→v4, v2→v5, v3→v1, v3→v6, v4→v3, v4→v5, v4→v6, v4→v7, v5→v7, v7→v6. Using BFS from v3, find the shortest number of arcs to every vertex, showing the table of known, d_v and p_v, and print the path to v5. (10 marks)', m: 10, ans: String.raw`<p>(2 marks setup, 6 marks trace, 2 marks paths.) Neighbours in increasing index order. Initially $d_{v3} = 0$, all others ∞; queue [v3].</p>
<div class="tw"><table><tr><th>Dequeued</th><th class="l">New vertices (d, p)</th><th class="l">Queue after</th></tr>
<tr><td>v3</td><td class="l">v1 (1, v3), v6 (1, v3)</td><td class="l">v1, v6</td></tr>
<tr><td>v1</td><td class="l">v2 (2, v1), v4 (2, v1)</td><td class="l">v6, v2, v4</td></tr>
<tr><td>v6</td><td class="l">none (no out-arcs)</td><td class="l">v2, v4</td></tr>
<tr><td>v2</td><td class="l">v5 (3, v2); v4 already known</td><td class="l">v4, v5</td></tr>
<tr><td>v4</td><td class="l">v7 (3, v4); v3, v5, v6 already known</td><td class="l">v5, v7</td></tr>
<tr><td>v5</td><td class="l">none (v7 known)</td><td class="l">v7</td></tr>
<tr><td>v7</td><td class="l">none (v6 known)</td><td class="l">empty</td></tr></table></div>
<p>Final: v1 1, v2 2, v3 0, v4 2, v5 3, v6 1, v7 3. Path to v5: $p_{v5} = $ v2, $p_{v2} = $ v1, $p_{v1} = $ v3, so v3 → v1 → v2 → v5 (3 arcs). Every vertex is known once, so the work is $O(n + e)$.</p>`},
    {q: 'Write a C program for BFS on a graph stored as adjacency lists (struct node lists), using a circular queue of size MAX. Print the traversal order. (8 marks)', m: 8, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#define MAX 20

struct node { int vertex; struct node *next; };
struct node *head[MAX];
int visited[MAX], n;
int q[MAX], front = 0, rear = 0, count = 0;      /* circular queue */

void enqueue(int v) { q[rear] = v; rear = (rear + 1) % MAX; count++; }
int dequeue(void)   { int v = q[front]; front = (front + 1) % MAX; count--; return v; }

void add_edge(int u, int v) {                    /* append v to u's list */
    struct node *newp = malloc(sizeof(struct node)), *p;
    newp-&gt;vertex = v; newp-&gt;next = NULL;
    if (head[u] == NULL) { head[u] = newp; return; }
    for (p = head[u]; p-&gt;next != NULL; p = p-&gt;next) ;
    p-&gt;next = newp;
}

void bfs(int s) {
    struct node *p;
    int u;
    visited[s] = 1; enqueue(s);
    while (count &gt; 0) {
        u = dequeue();
        printf("%d ", u);
        for (p = head[u]; p != NULL; p = p-&gt;next)
            if (!visited[p-&gt;vertex]) {
                visited[p-&gt;vertex] = 1;
                enqueue(p-&gt;vertex);
            }
    }
    printf("\n");
}

int main(void) {
    n = 6;                          /* undirected: 0-1 0-2 1-3 2-4 3-5 4-5 */
    add_edge(0, 1); add_edge(1, 0); add_edge(0, 2); add_edge(2, 0);
    add_edge(1, 3); add_edge(3, 1); add_edge(2, 4); add_edge(4, 2);
    add_edge(3, 5); add_edge(5, 3); add_edge(4, 5); add_edge(5, 4);
    bfs(0);
    return 0;
}</code></pre>
<p>Output: <code>0 1 2 3 4 5</code>. Each vertex is enqueued once and each list node examined once: $O(n + e)$. The queue never holds more than $n$ vertices, so a circular array of size MAX ≥ n is enough.</p>`},
    {q: 'Explain how BFS can test whether an undirected graph is bipartite. Apply it to (a) the cycle 1-2-3-4-5-6-1 and (b) the cycle 1-2-3-4-5-1, starting at 1. (6 marks)', m: 6, ans: String.raw`<p><b>Method:</b> run BFS; give the start colour 0 and every newly discovered vertex the opposite colour of the vertex it was discovered from (colour = level mod 2). Whenever an edge $(u, v)$ is examined with both ends already coloured the same, stop: the graph has an odd cycle and is not bipartite. If BFS finishes with no conflict, the two colour classes are the bipartition.</p>
<p>(a) 6-cycle: levels 1: 0; 2, 6: 1; 3, 5: 2; 4: 3. Colours: {1, 3, 5} = 0, {2, 4, 6} = 1. Edges 3-4 and 5-4 join different colours; no conflict. <b>Bipartite</b>, parts {1, 3, 5} and {2, 4, 6}.</p>
<p>(b) 5-cycle: levels 1: 0; 2, 5: 1; 3, 4: 2. Colours 1 → 0; 2, 5 → 1; 3, 4 → 0. Edge 3-4 joins two colour-0 vertices: conflict. <b>Not bipartite</b> (odd cycle of length 5).</p>`},
    {q: 'Differentiate between the adjacency-matrix and adjacency-list implementations of BFS. For a graph with 2000 vertices and 6000 edges estimate the number of basic steps for each. (5 marks)', m: 5, ans: String.raw`<p><b>Matrix:</b> to find the neighbours of a dequeued vertex $u$, scan the whole row $u$ ($n$ entries), even if $u$ has few neighbours. Total $n \times n = O(n^2)$.</p>
<p><b>List:</b> walk only $u$'s list ($\deg u$ nodes). Summed over all vertices that is $\sum \deg u = 2e$ (undirected), plus $O(n)$ for the queue: $O(n + e)$.</p>
<p>For $n = 2000$, $e = 6000$: matrix ≈ $2000^2 = 4\,000\,000$ row-entry checks; lists ≈ $2000 + 2 \times 6000 = 14\,000$ steps, about 285 times fewer. The output order is the same if the lists are kept in increasing order.</p>`}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var NM = 'ABCDEFGH';
  var P = [[30, 25], [120, 25], [210, 25], [300, 25], [30, 115], [120, 115], [210, 115], [300, 115]];
  var ED = [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  var adj = [], i, frames = [], fi = 0;
  for (i = 0; i < 8; i++) adj.push([]);
  ED.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
  adj.forEach(function (a) { a.sort(function (x, y) { return x - y; }); });
  function names(arr) { return arr.length ? arr.map(function (v) { return NM[v]; }).join(', ') : 'empty'; }
  function build() {
    var s = NM.indexOf(q('st').value), md = q('md').value;
    var vis = [], seen = [], order = [], tree = [], box = [], fr = [];
    var kind = md === 'bfs' ? 'Queue (front first)' : 'Stack (top last)';
    function snap(cur, msg) { fr.push({vis: vis.slice(), cur: cur, tree: tree.slice(), box: names(box.map(function (b) { return b[0]; })), inbox: box.map(function (b) { return b[0]; }), order: order.slice(), msg: msg, kind: kind}); }
    for (i = 0; i < 8; i++) { vis.push(false); seen.push(false); }
    if (md === 'bfs') {
      box.push([s, -1]); seen[s] = true;
      snap(-1, 'Enqueue ' + NM[s] + ' and mark it.');
      while (box.length) {
        var it = box.shift(), u = it[0], added = [];
        vis[u] = true; order.push(u);
        adj[u].forEach(function (v) { if (!seen[v]) { seen[v] = true; box.push([v, u]); tree.push([u, v]); added.push(v); } });
        snap(u, 'Dequeue ' + NM[u] + ' and visit it. ' + (added.length ? 'Enqueue ' + names(added) + '.' : 'No unmarked neighbours.'));
      }
    } else if (md === 'dfs') {
      box.push([s, -1]);
      snap(-1, 'Push ' + NM[s] + '.');
      while (box.length) {
        var it2 = box.pop(), u2 = it2[0], pushed = [];
        if (vis[u2]) { snap(u2, 'Pop ' + NM[u2] + ': already visited, skip it.'); continue; }
        vis[u2] = true; order.push(u2);
        if (it2[1] >= 0) tree.push([it2[1], u2]);
        for (var k = adj[u2].length - 1; k >= 0; k--) { var v2 = adj[u2][k]; if (!vis[v2]) { box.push([v2, u2]); pushed.push(v2); } }
        snap(u2, 'Pop ' + NM[u2] + ' and visit it. ' + (pushed.length ? 'Push unvisited neighbours in reverse order: ' + names(pushed) + ' (so ' + NM[pushed[pushed.length - 1]] + ' is on top).' : 'Nothing to push.'));
      }
    } else {
      box.push([s, -1]); seen[s] = true;
      snap(-1, 'Push ' + NM[s] + ' and mark it.');
      while (box.length) {
        var it3 = box.pop(), u3 = it3[0], p3 = [];
        vis[u3] = true; order.push(u3);
        adj[u3].forEach(function (v) { if (!seen[v]) { seen[v] = true; box.push([v, u3]); tree.push([u3, v]); p3.push(v); } });
        snap(u3, 'Pop ' + NM[u3] + ' and visit it. ' + (p3.length ? 'Push and mark ' + names(p3) + '.' : 'No unmarked neighbours.'));
      }
    }
    snap(-1, 'Container empty: traversal finished. Order: ' + names(order) + '.');
    frames = fr; fi = 0; draw();
  }
  function isTree(t, a, b) { for (var j = 0; j < t.length; j++) if ((t[j][0] === a && t[j][1] === b) || (t[j][0] === b && t[j][1] === a)) return true; return false; }
  function draw() {
    var f = frames[fi], s = ['<svg viewBox="0 0 330 145" class="fig" role="img" aria-label="ladder graph state" style="max-width:330px">'];
    ED.forEach(function (e) {
      var a = P[e[0]], b = P[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      var tr = isTree(f.tree, e[0], e[1]);
      s.push('<line x1="' + (a[0] + ux * 14) + '" y1="' + (a[1] + uy * 14) + '" x2="' + (b[0] - ux * 14) + '" y2="' + (b[1] - uy * 14) + '"' + (tr ? ' class="s-green" stroke-width="3.5"' : ' class="s-gray" stroke-width="1.5" stroke-dasharray="3 3"') + '/>');
    });
    P.forEach(function (p, k) {
      var c = f.cur === k ? 'amber' : (f.vis[k] ? 'green' : (f.inbox.indexOf(k) !== -1 ? 'blue' : 'gray'));
      s.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" class="s-' + c + ' f-' + c + '" stroke-width="2"/>');
      if (f.cur === k) s.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="19" fill="none" class="s-amber" stroke-width="2" stroke-dasharray="3 2"/>');
      s.push('<text x="' + p[0] + '" y="' + (p[1] + 4.5) + '" font-size="13" font-weight="600" text-anchor="middle" class="t-' + c + '">' + NM[k] + '</text>');
    });
    s.push('</svg>');
    q('pic').innerHTML = s.join('');
    q('log').innerHTML = '<p><b>Step ' + fi + ' of ' + (frames.length - 1) + ':</b> ' + f.msg + '</p><p>' + f.kind + ': ' + f.box + '</p><p>Visited so far: ' + names(f.order) + '</p>';
  }
  q('nx').addEventListener('click', function () { if (fi < frames.length - 1) { fi++; draw(); } });
  q('all').addEventListener('click', function () { fi = frames.length - 1; draw(); });
  q('rs').addEventListener('click', build);
  q('st').addEventListener('change', build);
  q('md').addEventListener('change', build);
  build();
  })(root); }
});

COURSE.lessons.push({
  id: 'm4-15',
  mod: 4,
  title: 'Depth-first search (DFS): recursion and the stack',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Depth-first search goes as deep as it can along one path, and only when it is stuck does it back up to the most recent vertex that still has an unvisited neighbour. The "back up to the most recent" is exactly what a stack does, so DFS is written either recursively (the call stack) or with an explicit stack.</p>

<h2>1. The idea</h2>
<div class="box def"><p class="t">Definition: depth-first search</p><p>A traversal that always continues from the <b>most recently discovered</b> vertex that still has an unvisited neighbour. It uses a stack (LIFO), either the program's call stack (recursion) or an explicit one.</p></div>
<p>From the current vertex, move to its first unvisited neighbour and continue from there. If the current vertex has no unvisited neighbour, <b>backtrack</b> to the vertex you came from. DFS on a tree is preorder traversal.</p>
<div class="box formula"><p class="t">Algorithm: recursive DFS</p>
<pre><code>DFS(u):
    mark u visited; process u
    for each neighbour v of u (in order):
        if v is not visited: DFS(v)</code></pre>
<p><b>Time:</b> $O(n + e)$ with adjacency lists, $O(n^2)$ with a matrix (same as BFS). <b>Space:</b> $O(n)$ for the visited array and the stack (the stack can hold a whole path of length $n$).</p></div>

<h2>2. DFS in C</h2>
<p>Same ladder graph as lesson 4.14. The program runs the recursive version and an explicit-stack version that gives the same order.</p>
<svg viewBox="0 0 330 150" class="fig" role="img" aria-label="Ladder graph: A B C D on top, E F G H below, rungs AE, BF, CG, DH" style="max-width:330px"><line x1="45" y1="30" x2="105" y2="30" class="s-purple" stroke-width="1.6"/><line x1="135" y1="30" x2="195" y2="30" class="s-purple" stroke-width="1.6"/><line x1="225" y1="30" x2="285" y2="30" class="s-purple" stroke-width="1.6"/><line x1="45" y1="120" x2="105" y2="120" class="s-purple" stroke-width="1.6"/><line x1="135" y1="120" x2="195" y2="120" class="s-purple" stroke-width="1.6"/><line x1="225" y1="120" x2="285" y2="120" class="s-purple" stroke-width="1.6"/><line x1="30" y1="45" x2="30" y2="105" class="s-purple" stroke-width="1.6"/><line x1="120" y1="45" x2="120" y2="105" class="s-purple" stroke-width="1.6"/><line x1="210" y1="45" x2="210" y2="105" class="s-purple" stroke-width="1.6"/><line x1="300" y1="45" x2="300" y2="105" class="s-purple" stroke-width="1.6"/><circle cx="30" cy="30" r="15" class="s-purple f-purple" stroke-width="2"/><text x="30" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">A</text><circle cx="120" cy="30" r="15" class="s-purple f-purple" stroke-width="2"/><text x="120" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">B</text><circle cx="210" cy="30" r="15" class="s-purple f-purple" stroke-width="2"/><text x="210" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">C</text><circle cx="300" cy="30" r="15" class="s-purple f-purple" stroke-width="2"/><text x="300" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">D</text><circle cx="30" cy="120" r="15" class="s-purple f-purple" stroke-width="2"/><text x="30" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">E</text><circle cx="120" cy="120" r="15" class="s-purple f-purple" stroke-width="2"/><text x="120" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">F</text><circle cx="210" cy="120" r="15" class="s-purple f-purple" stroke-width="2"/><text x="210" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">G</text><circle cx="300" cy="120" r="15" class="s-purple f-purple" stroke-width="2"/><text x="300" y="124.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">H</text></svg>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 20

int adj[MAX][MAX], visited[MAX], n;

void dfs(int u) {                      /* recursive DFS */
    int v;
    visited[u] = 1;
    printf("%c ", 'A' + u);
    for (v = 0; v &lt; n; v++)
        if (adj[u][v] == 1 &amp;&amp; !visited[v])
            dfs(v);                    /* go deeper first */
}

void dfs_stack(int s) {                /* same order with an explicit stack */
    int stack[MAX * MAX], top = -1, u, v;
    stack[++top] = s;
    while (top != -1) {
        u = stack[top--];              /* pop */
        if (visited[u]) continue;      /* already seen: skip */
        visited[u] = 1;
        printf("%c ", 'A' + u);
        for (v = n - 1; v &gt;= 0; v--)   /* push in reverse so the smallest */
            if (adj[u][v] == 1 &amp;&amp; !visited[v])   /* neighbour is popped first */
                stack[++top] = v;
    }
}

void add_edge(int u, int v) { adj[u][v] = adj[v][u] = 1; }

int main(void) {
    int i;
    n = 8;
    add_edge(0, 1); add_edge(1, 2); add_edge(2, 3);
    add_edge(4, 5); add_edge(5, 6); add_edge(6, 7);
    add_edge(0, 4); add_edge(1, 5); add_edge(2, 6); add_edge(3, 7);
    printf("recursive DFS from A: ");
    dfs(0);
    for (i = 0; i &lt; n; i++) visited[i] = 0;
    printf("\nstack DFS from A:     ");
    dfs_stack(0);
    printf("\n");
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>recursive DFS from A: A B C D H G F E 
stack DFS from A:     A B C D H G F E </code></pre>
<svg viewBox="0 0 330 185" class="fig" role="img" aria-label="DFS from A on the ladder graph: tree edges A-B, B-C, C-D, D-H, H-G, G-F, F-E in green form one long path; back edges A-E, B-F, C-G dashed red; numbers give the visiting order" style="max-width:330px"><line x1="45" y1="38" x2="105" y2="38" class="s-green" stroke-width="3.5"/><line x1="135" y1="38" x2="195" y2="38" class="s-green" stroke-width="3.5"/><line x1="225" y1="38" x2="285" y2="38" class="s-green" stroke-width="3.5"/><line x1="45" y1="128" x2="105" y2="128" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="135" y1="128" x2="195" y2="128" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="225" y1="128" x2="285" y2="128" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="30" y1="53" x2="30" y2="113" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="120" y1="53" x2="120" y2="113" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="210" y1="53" x2="210" y2="113" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="300" y1="53" x2="300" y2="113" class="s-green" stroke-width="3.5"/><circle cx="30" cy="38" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="42.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="120" cy="38" r="15" class="s-green f-green" stroke-width="2"/><text x="120" y="42.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="210" cy="38" r="15" class="s-green f-green" stroke-width="2"/><text x="210" y="42.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="300" cy="38" r="15" class="s-green f-green" stroke-width="2"/><text x="300" y="42.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">D</text><circle cx="30" cy="128" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="132.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><circle cx="120" cy="128" r="15" class="s-green f-green" stroke-width="2"/><text x="120" y="132.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">F</text><circle cx="210" cy="128" r="15" class="s-green f-green" stroke-width="2"/><text x="210" y="132.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">G</text><circle cx="300" cy="128" r="15" class="s-green f-green" stroke-width="2"/><text x="300" y="132.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">H</text><text x="30" y="18" font-size="11" text-anchor="middle" class="t-green">#1</text><text x="120" y="18" font-size="11" text-anchor="middle" class="t-green">#2</text><text x="210" y="18" font-size="11" text-anchor="middle" class="t-green">#3</text><text x="300" y="18" font-size="11" text-anchor="middle" class="t-green">#4</text><text x="300" y="158" font-size="11" text-anchor="middle" class="t-green">#5</text><text x="210" y="158" font-size="11" text-anchor="middle" class="t-green">#6</text><text x="120" y="158" font-size="11" text-anchor="middle" class="t-green">#7</text><text x="30" y="158" font-size="11" text-anchor="middle" class="t-green">#8</text></svg>
<p>DFS order from A: <b>A, B, C, D, H, G, F, E</b>. Compare BFS: A, B, E, C, F, D, G, H. DFS runs along the top row first, BFS fans out.</p>

<h3>Click through the recursion</h3>
<div class="steps">
<div class="st">Call DFS(A): visit A (#1). Neighbours B, E: B is unvisited, so call DFS(B). Stack: A.</div>
<div class="st">DFS(B): visit B (#2). A visited; C unvisited: call DFS(C). Stack: A B.</div>
<div class="st">DFS(C): visit C (#3). B visited; D unvisited: call DFS(D). Stack: A B C.</div>
<div class="st">DFS(D): visit D (#4). C visited; H unvisited: call DFS(H). Stack: A B C D.</div>
<div class="st">DFS(H): visit H (#5). D visited; G unvisited: call DFS(G). Stack: A B C D H.</div>
<div class="st">DFS(G): visit G (#6). C visited (back edge G-C); F unvisited: call DFS(F). Stack: … H G.</div>
<div class="st">DFS(F): visit F (#7). B visited (back edge F-B); E unvisited: call DFS(E). Stack: … G F.</div>
<div class="st">DFS(E): visit E (#8). A and F visited (A-E is a back edge). Nothing left: <b>return</b>. Stack pops E.</div>
<div class="st">Backtrack: F has G done, returns; G has H done, returns; H, D, C, B return in turn, each finding no unvisited neighbour. Finally A returns (E already visited). Order: <b>A B C D H G F E</b>.</div>
</div>

<h2>3. Two stack versions (know which one you are using)</h2>
<div class="tw"><table>
<tr><th class="l"></th><th class="l">Version 1: mark when popped</th><th class="l">Version 2: mark when pushed (Lipschutz STATUS)</th></tr>
<tr><td class="l">Push</td><td class="l">all unvisited neighbours, in reverse order</td><td class="l">all ready (unmarked) neighbours, marking them "waiting"</td></tr>
<tr><td class="l">Pop</td><td class="l">skip if already visited, else visit</td><td class="l">always visit (a vertex is never pushed twice)</td></tr>
<tr><td class="l">Order from A (ladder)</td><td class="l">A B C D H G F E (same as recursion)</td><td class="l">A E F G H D C B</td></tr>
<tr><td class="l">Stack size</td><td class="l">up to $e$ entries (duplicates possible)</td><td class="l">at most $n$ entries</td></tr>
</table></div>
<p>Both are valid depth-first traversals (each always continues from the most recently discovered vertex), but they produce different orders. In an exam, say which rule you follow and apply it consistently; if the question shows Lipschutz's STATUS method, use version 2. The tracer in lesson 4.14 can run both.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Trace recursive DFS from A on the ladder graph, showing the recursion (call) stack and the backtracking.</p>
<p class="sol">Solution</p>
<ol><li>DFS(A): visit A. First unvisited neighbour B. Call stack: A.</li>
<li>DFS(B): visit B. Neighbours A (visited), C: go to C. Stack: A, B.</li>
<li>DFS(C): visit C. B visited, D new. Stack: A, B, C. DFS(D): visit D. C visited, H new. Stack: A, B, C, D.</li>
<li>DFS(H): visit H. D visited, G new. DFS(G): visit G. C visited, F new. DFS(F): visit F. B visited, E new.</li>
<li>DFS(E): visit E. A and F visited: return. Back in F: G done: return. Back in G: H visited: return. H returns, D returns.</li>
<li>Back in C: G already visited: return. Back in B: F already visited: return. Back in A: E already visited: return. Done.</li></ol>
<svg viewBox="0 0 470 230" class="fig" role="img" aria-label="Recursion stack of DFS from A on the ladder graph at its deepest point: DFS(A) at the bottom, then B, C, D, H, G, F, and DFS(E) on top; returning pops frames, which is backtracking" style="max-width:470px"><rect x="30" y="200" width="120" height="22" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="90" y="215" font-size="12" text-anchor="middle" class="t-blue">DFS(A)</text><rect x="30" y="176" width="120" height="22" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="90" y="191" font-size="12" text-anchor="middle" class="t-blue">DFS(B)</text><rect x="30" y="152" width="120" height="22" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="90" y="167" font-size="12" text-anchor="middle" class="t-blue">DFS(C)</text><rect x="30" y="128" width="120" height="22" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="90" y="143" font-size="12" text-anchor="middle" class="t-blue">DFS(D)</text><rect x="30" y="104" width="120" height="22" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="90" y="119" font-size="12" text-anchor="middle" class="t-blue">DFS(H)</text><rect x="30" y="80" width="120" height="22" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="90" y="95" font-size="12" text-anchor="middle" class="t-blue">DFS(G)</text><rect x="30" y="56" width="120" height="22" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="90" y="71" font-size="12" text-anchor="middle" class="t-blue">DFS(F)</text><rect x="30" y="32" width="120" height="22" rx="4" class="s-amber f-amber" stroke-width="1.5"/><text x="90" y="47" font-size="12" text-anchor="middle" class="t-amber">DFS(E)</text><text x="90" y="16" font-size="12" text-anchor="middle" class="t-mute">call stack (top = current)</text><text x="160" y="47" font-size="11" class="t-amber">top: E has no unvisited neighbour</text><line x1="180" y1="70" x2="180" y2="200" class="s-green" stroke-width="2"/><polygon class="d-green" points="180,206 175,196 185,196"/><text x="190" y="110" font-size="11" class="t-green">returns pop E, F, G, H, D,</text><text x="190" y="126" font-size="11" class="t-green">then C, B, A: backtracking</text><text x="190" y="150" font-size="11" class="t-mute">each frame checks its remaining</text><text x="190" y="166" font-size="11" class="t-mute">neighbours before it returns</text><text x="190" y="190" font-size="11" class="t-mute">maximum depth here = 8 = n</text></svg>
<p class="ans">Answer: A, B, C, D, H, G, F, E. Tree edges: AB, BC, CD, DH, HG, GF, FE (a single long path). The other edges (AE, BF, CG) are <b>back edges</b>: each joins a vertex to an ancestor and closes a cycle.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Trace the explicit-stack version 1 (mark when popped, push neighbours in reverse) from A. Show the stack after every pop.</p>
<p class="sol">Solution</p>
<ol><li>Stack [A] (top at the right). Pop A, visit. Push E, B. Stack [E, B].</li>
<li>Pop B, visit. Unvisited neighbours C, F: push F, C. Stack [E, F, C].</li>
<li>Pop C, visit. Push G, D. Stack [E, F, G, D]. Pop D, visit. Push H. Stack [E, F, G, H].</li>
<li>Pop H, visit. Unvisited neighbour G: push G. Stack [E, F, G, G].</li>
<li>Pop G, visit. Unvisited neighbour F: push. [E, F, G, F]. Pop F, visit. Push E. [E, F, G, E]. Pop E, visit. [E, F, G].</li>
<li>Pop G: visited, skip. Pop F: skip. Pop E: skip. Empty.</li></ol>
<p class="ans">Answer: A, B, C, D, H, G, F, E, identical to the recursion. The duplicates (G, F, E pushed twice) are why this version needs the "skip if visited" test.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Trace version 2 (Lipschutz: mark when pushed, push neighbours in alphabetical order) from A.</p>
<p class="sol">Solution</p>
<ol><li>Push A (mark). Pop A, visit; push B, E. Stack [B, E].</li>
<li>Pop E (top), visit; F is ready: push F. Stack [B, F].</li>
<li>Pop F, visit; B is already waiting, G ready: push G. Stack [B, G].</li>
<li>Pop G, visit; push C, H. Stack [B, C, H]. Pop H, visit; push D. Stack [B, C, D].</li>
<li>Pop D, visit (C already waiting). Pop C, visit. Pop B, visit. Empty.</li></ol>
<p class="ans">Answer: A, E, F, G, H, D, C, B. Different from version 1 but still depth-first.</p></div>

<h2>4. Connected components with DFS</h2>
<p>Call DFS from every vertex that is still unvisited; each call explores exactly one component.</p>
<svg viewBox="0 0 350 130" class="fig" role="img" aria-label="Graph with components 0-1-2, 3-4 and 5-6-7-8, each found by one DFS call" style="max-width:350px"><line x1="45" y1="30" x2="95" y2="30" class="s-blue" stroke-width="3.5"/><line x1="102.6" y1="43" x2="77.4" y2="87" class="s-blue" stroke-width="3.5"/><line x1="37.4" y1="43" x2="62.6" y2="87" class="s-blue" stroke-width="3.5"/><line x1="170" y1="45" x2="170" y2="85" class="s-green" stroke-width="3.5"/><line x1="255" y1="30" x2="305" y2="30" class="s-purple" stroke-width="3.5"/><line x1="320" y1="45" x2="320" y2="85" class="s-purple" stroke-width="3.5"/><line x1="305" y1="100" x2="255" y2="100" class="s-purple" stroke-width="3.5"/><circle cx="30" cy="30" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">0</text><circle cx="110" cy="30" r="15" class="s-blue f-blue" stroke-width="2"/><text x="110" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">1</text><circle cx="70" cy="100" r="15" class="s-blue f-blue" stroke-width="2"/><text x="70" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">2</text><circle cx="170" cy="30" r="15" class="s-green f-green" stroke-width="2"/><text x="170" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">3</text><circle cx="170" cy="100" r="15" class="s-green f-green" stroke-width="2"/><text x="170" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">4</text><circle cx="240" cy="30" r="15" class="s-purple f-purple" stroke-width="2"/><text x="240" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">5</text><circle cx="320" cy="30" r="15" class="s-purple f-purple" stroke-width="2"/><text x="320" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">6</text><circle cx="320" cy="100" r="15" class="s-purple f-purple" stroke-width="2"/><text x="320" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">7</text><circle cx="240" cy="100" r="15" class="s-purple f-purple" stroke-width="2"/><text x="240" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">8</text></svg>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 20

int adj[MAX][MAX], visited[MAX], n;

void dfs(int u) {
    int v;
    visited[u] = 1;
    printf(" %d", u);
    for (v = 0; v &lt; n; v++)
        if (adj[u][v] &amp;&amp; !visited[v]) dfs(v);
}

void add_edge(int u, int v) { adj[u][v] = adj[v][u] = 1; }

int main(void) {
    int i, count = 0;
    n = 9;                              /* vertices 0..8 */
    add_edge(0, 1); add_edge(1, 2); add_edge(0, 2);
    add_edge(3, 4);
    add_edge(5, 6); add_edge(6, 7); add_edge(7, 8);
    for (i = 0; i &lt; n; i++)
        if (!visited[i]) {              /* new, unreached vertex: new component */
            count++;
            printf("component %d:", count);
            dfs(i);
            printf("\n");
        }
    printf("number of connected components = %d\n", count);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>component 1: 0 1 2
component 2: 3 4
component 3: 5 6 7 8
number of connected components = 3</code></pre>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Use DFS to decide whether the undirected graph with edges 1-2, 2-3, 3-4, 4-2, 4-5 has a cycle. Start at 1.</p>
<p class="sol">Solution</p>
<ol><li>DFS(1) → 2 (parent 1) → 3 (parent 2) → 4 (parent 3).</li>
<li>At 4, neighbour 2 is already visited and is not 4's parent (3). That edge 4-2 is a back edge, so there is a cycle 2-3-4-2.</li>
<li>Continue: 4 → 5. Done.</li></ol>
<p class="ans">Answer: yes, the cycle 2-3-4-2. Rule: in an undirected graph, meeting a visited vertex that is not your parent means a cycle.</p></div>

<div class="wex"><p class="lab">Worked example 5 (textbook digraph, Weiss Figure 9.10)</p>
<p class="q">Run recursive DFS from v3 on the digraph with arcs v1→v2, v1→v4, v2→v4, v2→v5, v3→v1, v3→v6, v4→v3, v4→v5, v4→v6, v4→v7, v5→v7, v7→v6 (out-neighbours in increasing index order). Give the order, the tree arcs and classify the other arcs.</p>
<p class="sol">Solution</p>
<ol><li>DFS(v3) → v1 → v2 → v4. At v4: v3 is visited and still on the stack (an ancestor), so v4→v3 is a <b>back arc</b>: a directed cycle v3→v1→v2→v4→v3.</li>
<li>v4 → v5 → v7 → v6. v6 has no out-arcs: return. v7 done, v5 done.</li>
<li>Back in v4: v6, v7 already visited (they are descendants), so v4→v6 and v4→v7 are <b>forward arcs</b>. Return to v2: v5 visited (forward arc v2→v5). Return to v1: v4 visited (forward arc v1→v4). Return to v3: v6 visited (forward arc v3→v6).</li></ol>
<p class="ans">Answer: order v3, v1, v2, v4, v5, v7, v6. Tree arcs v3→v1, v1→v2, v2→v4, v4→v5, v5→v7, v7→v6. One back arc (v4→v3), so the digraph has a cycle and cannot be topologically sorted. Compare BFS from v3: v3, v1, v6, v2, v4, v5, v7.</p></div>
<div class="box note"><p class="t">Beyond the syllabus: edge types in a directed DFS</p>
<p><b>Tree</b> arc: leads to a new vertex. <b>Back</b> arc: to an ancestor still on the stack (means a cycle). <b>Forward</b> arc: to a descendant already finished. <b>Cross</b> arc: to a vertex in another, finished branch. In an undirected graph only tree and back edges occur.</p></div>

<h2>5. BFS versus DFS</h2>
<svg viewBox="0 0 400 200" class="fig" role="img" aria-label="Exam graph with DFS tree from A: tree edges AB, BE, EC, CF, FD, FG in green; back edges AC, AD, EG dashed red" style="max-width:400px"><line x1="52.3" y1="91.4" x2="127.7" y2="38.6" class="s-green" stroke-width="3.5"/><line x1="55" y1="100" x2="125" y2="100" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="52.3" y1="108.6" x2="127.7" y2="161.4" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="155" y1="30" x2="245" y2="30" class="s-green" stroke-width="3.5"/><line x1="153" y1="92.4" x2="247" y2="37.6" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="153" y1="107.6" x2="247" y2="162.4" class="s-green" stroke-width="3.5"/><line x1="155" y1="170" x2="245" y2="170" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="272.3" y1="38.6" x2="347.7" y2="91.4" class="s-red" stroke-width="2" stroke-dasharray="6 4"/><line x1="272.3" y1="161.4" x2="347.7" y2="108.6" class="s-green" stroke-width="3.5"/><circle cx="40" cy="100" r="15" class="s-green f-green" stroke-width="2"/><text x="40" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="140" cy="30" r="15" class="s-green f-green" stroke-width="2"/><text x="140" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="140" cy="100" r="15" class="s-green f-green" stroke-width="2"/><text x="140" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="140" cy="170" r="15" class="s-green f-green" stroke-width="2"/><text x="140" y="174.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">D</text><circle cx="260" cy="30" r="15" class="s-green f-green" stroke-width="2"/><text x="260" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><circle cx="260" cy="170" r="15" class="s-green f-green" stroke-width="2"/><text x="260" y="174.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">F</text><circle cx="360" cy="100" r="15" class="s-green f-green" stroke-width="2"/><text x="360" y="104.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">G</text></svg>
<p>The DFS tree of exam question 1 below (green): one long path with a branch at F. Dashed red edges are back edges.</p>
<div class="tw"><table>
<tr><th class="l"></th><th class="l">BFS</th><th class="l">DFS</th></tr>
<tr><td class="l">Data structure</td><td class="l b">queue (FIFO)</td><td class="l p">stack (LIFO) or recursion</td></tr>
<tr><td class="l">Order</td><td class="l b">level by level</td><td class="l p">deep along a path, then backtrack</td></tr>
<tr><td class="l">Time</td><td class="l">$O(n + e)$ list, $O(n^2)$ matrix</td><td class="l">same</td></tr>
<tr><td class="l">Shortest path (unweighted)</td><td class="l g">yes</td><td class="l r">no</td></tr>
<tr><td class="l">Spanning tree shape</td><td class="l">short and wide</td><td class="l">long and thin</td></tr>
<tr><td class="l">Typical uses</td><td class="l">fewest hops, bipartite test, level order</td><td class="l">cycle detection, topological sort, components, maze solving, backtracking</td></tr>
<tr><td class="l">Memory</td><td class="l">can hold a whole level (wide graphs)</td><td class="l">holds one path (deep graphs)</td></tr>
</table></div>

<h2>6. Try it first</h2>
<p>Recursive DFS from D on the ladder graph (alphabetical ties). What order do you get?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>D → C (first neighbour) → B → A → E → F → G → H. At F, B is visited, so go to G; at G, C and F are visited, so go to H. Order <b>D, C, B, A, E, F, G, H</b>: again a single path, with back edges B-F, C-G, D-H.</p></div></div>
<p>Undirected graph 1-2, 2-3, 3-1, 3-4. During DFS from 1 (increasing order), which edge is found to close a cycle, and when?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>DFS(1) → 2 → 3. At 3 the neighbours are 1, 2, 4: 1 is visited and is <b>not</b> 3's parent (the parent is 2), so edge 3-1 is a back edge: cycle 1-2-3-1. Then 3 → 4.</p></div></div>

<div class="box tip"><p class="t">Exam tip: show the stack, not just the order</p>
<p>A DFS answer scores well when it has a table with the action at each step and the stack contents (as in exam question 1), the final order, the DFS tree drawn with tree edges thick and back edges dotted, and one line of complexity. Say which version (recursive / stack, mark when pushed or popped) you are following.</p></div>
<div class="box exam"><p class="t">Past papers</p>
<p>No supplied paper covers graphs (both are CAT-1). The lab list includes DFS and BFS programs; CAT-2/FAT questions in the CAT-1 style would ask for the algorithm, a full trace on a given graph and a comparison with BFS, which is how the exam questions below are set.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Pushing neighbours in alphabetical order in version 1 and still claiming the recursive order. To match recursion, push in reverse so the smallest neighbour is on top.</li>
<li>Forgetting the visited check: DFS then loops for ever around a cycle.</li>
<li>Treating every visited neighbour as a cycle in an undirected graph. The parent of the current vertex is always visited; it does not count.</li>
<li>Writing the order in which vertices are pushed instead of the order in which they are visited (popped).</li>
<li>Saying DFS gives shortest paths. It does not (DFS reaches E from A along A-B-C-D-H-G-F-E, length 7, although AE is a direct edge).</li>
<li>In a digraph, calling every arc to a visited vertex a cycle. Only an arc to a vertex still on the recursion stack (a back arc) closes a directed cycle.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">DFS container</div><div class="bk">Stack (LIFO): the call stack in recursion, or an explicit stack.</div></div>
<div class="flip"><div class="fr">DFS time and space</div><div class="bk">$O(n + e)$ lists, $O(n^2)$ matrix; stack depth up to $n$.</div></div>
<div class="flip"><div class="fr">DFS on a tree</div><div class="bk">Preorder traversal.</div></div>
<div class="flip"><div class="fr">Stack version that matches recursion</div><div class="bk">Mark when popped; push neighbours in reverse order; skip already-visited pops.</div></div>
<div class="flip"><div class="fr">Lipschutz STATUS version</div><div class="bk">Mark when pushed (status 2); never pushes a vertex twice; order may differ from recursion.</div></div>
<div class="flip"><div class="fr">Cycle test, undirected</div><div class="bk">A visited neighbour that is not your parent means a cycle (back edge).</div></div>
<div class="flip"><div class="fr">Counting components</div><div class="bk">For each vertex: if unvisited, count++ and DFS from it.</div></div>
<div class="flip"><div class="fr">DFS uses</div><div class="bk">Cycle detection, components, topological sort, path finding in mazes, backtracking.</div></div>
</div>
`,
  quiz: [
    {q: 'Recursive DFS implicitly uses which data structure?', o: ['Queue', 'Stack (the call stack)', 'Heap', 'Hash table'], a: 1, w: 'Each recursive call is pushed on the call stack; returning pops it, which is backtracking.'},
    {q: 'DFS from A on the ladder graph (alphabetical ties, recursive) gives:', o: ['A B E C F D G H', 'A B C D H G F E', 'A E F G H D C B', 'A B F E G C D H'], a: 1, w: 'Go A→B→C→D→H, then H→G→F→E, backtracking at the end.'},
    {q: 'Which problem is solved by BFS but NOT in general by DFS?', o: ['Counting connected components', 'Detecting a cycle', 'Shortest path by number of edges', 'Topological sort'], a: 2, w: 'BFS reaches vertices in order of distance; DFS can reach a near vertex by a long route.'},
    {q: 'In an undirected graph, during DFS from u you find a neighbour v that is already visited and is not u\'s parent. This means:', o: ['the graph is disconnected', 'there is a cycle', 'the graph is a tree', 'v is a leaf'], a: 1, w: 'Edge u-v plus the tree path from v down to u forms a cycle (a back edge).'},
    {q: 'The time complexity of DFS with adjacency lists is:', o: ['O(n)', 'O(n log n)', 'O(n + e)', 'O(n e)'], a: 2, w: 'Each vertex is visited once and each adjacency list is scanned once.'},
    {q: 'A DFS spanning tree of a connected graph on 8 vertices has:', o: ['8 edges', '7 edges', 'as many edges as the graph', 'depends on the start'], a: 1, w: 'Any spanning tree has n - 1 edges.'},
    {q: 'Recursive DFS from D on the ladder graph (alphabetical ties) gives:', o: ['D C B A E F G H', 'D C H B G A F E', 'D H G F E A B C', 'D C B F E A G H'], a: 0, w: 'D → C → B → A → E → F → G → H, going deep each time. The second option is BFS from D; the others break the alphabetical tie rule.'},
    {q: 'The Lipschutz STATUS form of DFS (mark when pushed, push neighbours in alphabetical order) from A on the ladder graph gives:', o: ['A B C D H G F E', 'A E F G H D C B', 'A B E C F D G H', 'A E B F C G D H'], a: 1, w: 'After popping A the stack holds B, E with E on top, so E is visited next, then F, G, H, D, C, B. The first option is the recursive order; the third is BFS.'},
    {q: 'In the textbook digraph, DFS from v3 finds the arc v4→v3 to an ancestor still on the stack. This arc is a:', o: ['tree arc', 'forward arc', 'back arc, so there is a directed cycle', 'cross arc'], a: 2, w: 'An arc to an ancestor on the recursion stack closes the cycle v3→v1→v2→v4→v3. Forward arcs go to finished descendants and cross arcs to other finished branches; neither implies a cycle.'},
    {q: 'The maximum depth of the recursion stack in DFS on a path graph with n vertices, starting at one end, is:', o: ['1', 'log n', 'n', 'n^2'], a: 2, w: 'Each call goes one step further along the path before any return, so all n frames are on the stack at once. This is why very deep graphs can overflow a recursive DFS.'},
    {q: 'Which traversal would you use to find whether a path exists from s to t in a maze, using the least memory on a long narrow maze?', o: ['BFS', 'DFS', 'Dijkstra', 'Kruskal'], a: 1, w: 'Both BFS and DFS can answer reachability; DFS holds only the current path, which is small for narrow mazes, while BFS stores a whole frontier. Dijkstra and Kruskal solve other problems.'},
    {q: 'In an undirected graph, DFS produces which kinds of edges?', o: ['tree and back edges only', 'tree, back, forward and cross edges', 'tree and cross edges only', 'only tree edges'], a: 0, w: 'In an undirected DFS every non-tree edge joins a vertex to an ancestor (a back edge). Forward and cross edges appear only in directed graphs.'},
    {q: 'The explicit-stack DFS version 1 (mark when popped) may push the same vertex several times. Its stack can hold up to:', o: ['n entries', 'e entries (about one per edge examined)', 'log n entries', '1 entry'], a: 1, w: 'Every edge to a not-yet-visited vertex can cause a push, even if that vertex is pushed again later; hence the skip-if-visited test. Version 2 (mark when pushed) holds at most n.'},
    {q: 'DFS-based component counting on a graph with vertices 0 to 6 and edges 0-3, 1-2, 3-5, 4-6 gives how many components?', o: ['2', '3', '4', '7'], a: 1, w: '{0, 3, 5}, {1, 2}, {4, 6}: three DFS calls start at 0, 1 and 4.'}
  ],
  exam: [
    {q: 'Explain depth-first search with an algorithm and a C function. For the graph with adjacency lists A: B, C, D; B: A, E; C: A, E, F; D: A, F; E: B, C, G; F: C, D, G; G: E, F, perform DFS from A, showing the stack, and give the DFS order and DFS spanning tree. (10 marks)', m: 10, ans: String.raw`<p><b>Algorithm (recursive):</b> DFS(u): mark u; for each neighbour v in list order, if v unmarked, DFS(v). <b>C function:</b></p>
<pre><code>void dfs(int u) {
    int v;
    visited[u] = 1;
    printf("%c ", 'A' + u);
    for (v = 0; v &lt; n; v++)
        if (adj[u][v] == 1 &amp;&amp; !visited[v])
            dfs(v);
}</code></pre>
<p><b>Trace</b> (call stack shown bottom to top):</p>
<div class="tw"><table><tr><th>Step</th><th class="l">Action</th><th class="l">Stack</th></tr>
<tr><td>1</td><td class="l">visit A, go to B</td><td class="l">A</td></tr>
<tr><td>2</td><td class="l">visit B (A visited), go to E</td><td class="l">A B</td></tr>
<tr><td>3</td><td class="l">visit E (B visited), go to C</td><td class="l">A B E</td></tr>
<tr><td>4</td><td class="l">visit C (A, E visited), go to F</td><td class="l">A B E C</td></tr>
<tr><td>5</td><td class="l">visit F (C visited), go to D</td><td class="l">A B E C F</td></tr>
<tr><td>6</td><td class="l">visit D (A, F visited): backtrack</td><td class="l">A B E C F D</td></tr>
<tr><td>7</td><td class="l">back at F, go to G</td><td class="l">A B E C F</td></tr>
<tr><td>8</td><td class="l">visit G (E, F visited): backtrack all the way</td><td class="l">A B E C F G → empty</td></tr></table></div>
<p><b>DFS order:</b> A, B, E, C, F, D, G. <b>Tree edges:</b> AB, BE, EC, CF, FD, FG (6 edges for 7 vertices). Back edges: AC, AD, EG.</p>
<p>Complexity $O(n + e)$ with lists, $O(n^2)$ with a matrix.</p>`},
    {q: 'Compare BFS and DFS under the headings: data structure, order of visiting, time and space complexity, applications. For the ladder graph (A-B-C-D, E-F-G-H, rungs A-E, B-F, C-G, D-H) give both traversal orders from A. (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l"></th><th class="l">BFS</th><th class="l">DFS</th></tr>
<tr><td class="l">Structure</td><td class="l">queue</td><td class="l">stack / recursion</td></tr>
<tr><td class="l">Order</td><td class="l">level by level</td><td class="l">deepest first, then backtrack</td></tr>
<tr><td class="l">Time</td><td class="l">$O(n + e)$ (lists), $O(n^2)$ (matrix)</td><td class="l">same</td></tr>
<tr><td class="l">Space</td><td class="l">$O(n)$, holds a level</td><td class="l">$O(n)$, holds a path</td></tr>
<tr><td class="l">Uses</td><td class="l">shortest unweighted path, bipartite test, level order</td><td class="l">cycle detection, topological sort, components, backtracking</td></tr></table></div>
<p>Ladder graph from A (alphabetical ties): <b>BFS</b> A, B, E, C, F, D, G, H. <b>DFS</b> A, B, C, D, H, G, F, E.</p>`},
    {q: 'Write a C program that counts the connected components of an undirected graph using DFS and prints the vertices of each component. Trace it on vertices 0 to 6 with edges 0-3, 1-2, 3-5, 4-6. (6 marks)', m: 6, ans: String.raw`<pre><code>int adj[MAX][MAX], visited[MAX], n;

void dfs(int u) {
    int v;
    visited[u] = 1;
    printf(" %d", u);
    for (v = 0; v &lt; n; v++)
        if (adj[u][v] &amp;&amp; !visited[v]) dfs(v);
}

int count_components(void) {
    int i, count = 0;
    for (i = 0; i &lt; n; i++)
        if (!visited[i]) {
            count++;
            printf("component %d:", count);
            dfs(i);
            printf("\n");
        }
    return count;
}</code></pre>
<p><b>Trace:</b> i = 0 unvisited: DFS(0) visits 0, 3, 5 (component 1). i = 1: DFS(1) visits 1, 2 (component 2). i = 2, 3: visited. i = 4: DFS(4) visits 4, 6 (component 3). i = 5, 6: visited. Result: 3 components {0, 3, 5}, {1, 2}, {4, 6}. Time $O(n^2)$ with the matrix.</p>`},
    {q: 'Write a C function using DFS to detect whether an undirected graph (adjacency matrix) contains a cycle. Trace it on the graph with edges 0-1, 1-2, 2-3, 3-1, 3-4 starting at 0. (8 marks)', m: 8, ans: String.raw`<pre><code>int adj[MAX][MAX], visited[MAX], n;

int has_cycle(int u, int parent) {          /* 1 if a cycle is reachable */
    int v;
    visited[u] = 1;
    for (v = 0; v &lt; n; v++)
        if (adj[u][v]) {
            if (!visited[v]) {
                if (has_cycle(v, u)) return 1;
            } else if (v != parent)
                return 1;                     /* back edge u-v */
        }
    return 0;
}

int graph_has_cycle(void) {                  /* covers every component */
    int i;
    for (i = 0; i &lt; n; i++) visited[i] = 0;
    for (i = 0; i &lt; n; i++)
        if (!visited[i] &amp;&amp; has_cycle(i, -1)) return 1;
    return 0;
}</code></pre>
<p><b>Trace:</b> has_cycle(0, −1) visits 0, calls (1, 0). At 1: neighbour 0 is the parent (ignore); 2 unvisited, call (2, 1). At 2: 1 is the parent; 3 unvisited, call (3, 2). At 3: neighbour 1 is visited and is not the parent (2): return 1. The cycle is 1-2-3-1. (3 marks code, 3 marks trace, 2 marks the parent rule and $O(n^2)$ with a matrix.)</p>`},
    {q: 'Perform DFS on the digraph with arcs v1→v2, v1→v4, v2→v4, v2→v5, v3→v1, v3→v6, v4→v3, v4→v5, v4→v6, v4→v7, v5→v7, v7→v6 starting at v3 (out-neighbours in increasing order). Show the recursion stack, give the DFS order and tree, and use the result to decide whether the digraph has a directed cycle. (8 marks)', m: 8, ans: String.raw`<div class="tw"><table><tr><th>Step</th><th class="l">Action</th><th class="l">Stack (bottom → top)</th></tr>
<tr><td>1</td><td class="l">visit v3, go to v1</td><td class="l">v3</td></tr>
<tr><td>2</td><td class="l">visit v1, go to v2</td><td class="l">v3 v1</td></tr>
<tr><td>3</td><td class="l">visit v2, go to v4</td><td class="l">v3 v1 v2</td></tr>
<tr><td>4</td><td class="l">visit v4; v3 is on the stack: <b>back arc</b>; go to v5</td><td class="l">v3 v1 v2 v4</td></tr>
<tr><td>5</td><td class="l">visit v5, go to v7</td><td class="l">v3 v1 v2 v4 v5</td></tr>
<tr><td>6</td><td class="l">visit v7, go to v6</td><td class="l">… v5 v7</td></tr>
<tr><td>7</td><td class="l">visit v6 (no out-arcs); return v6, v7, v5</td><td class="l">v3 v1 v2 v4</td></tr>
<tr><td>8</td><td class="l">v4: v6, v7 done; return v4, v2, v1, v3</td><td class="l">empty</td></tr></table></div>
<p>Order: v3, v1, v2, v4, v5, v7, v6. Tree arcs: v3→v1, v1→v2, v2→v4, v4→v5, v5→v7, v7→v6. The back arc v4→v3 shows the directed cycle v3→v1→v2→v4→v3 (also v3→v1→v4→v3), so the digraph is not a DAG.</p>`},
    {q: 'Write the iterative (explicit stack) version of DFS that produces the same order as the recursive version, for a graph stored as an adjacency matrix. Explain why the neighbours are pushed in reverse order. (6 marks)', m: 6, ans: String.raw`<pre><code>void dfs_stack(int s) {
    int stack[MAX * MAX], top = -1, u, v;
    stack[++top] = s;
    while (top != -1) {
        u = stack[top--];                 /* pop */
        if (visited[u]) continue;         /* pushed twice: skip */
        visited[u] = 1;
        printf("%d ", u);
        for (v = n - 1; v &gt;= 0; v--)     /* reverse order */
            if (adj[u][v] &amp;&amp; !visited[v])
                stack[++top] = v;
    }
}</code></pre>
<p>The recursion explores the <b>smallest</b> unvisited neighbour first. A stack returns the last item pushed, so pushing from largest to smallest leaves the smallest on top, and it is popped first. Because a vertex can be pushed by several neighbours before it is visited, the stack needs room for up to about $e$ entries and the "skip if visited" test. Time $O(n^2)$ with a matrix.</p>`},
    {q: 'Explain any four applications of depth-first search with a one-line method for each. (4 marks)', m: 4, ans: String.raw`<ol><li><b>Connected components</b>: start a DFS from every unvisited vertex; each start is a new component.</li>
<li><b>Cycle detection</b>: undirected, a visited neighbour that is not the parent; directed, an arc to a vertex still on the recursion stack.</li>
<li><b>Topological sort</b> of a DAG: output vertices in reverse order of DFS finishing time.</li>
<li><b>Path finding / maze solving</b>: DFS from s, keep parent[ ], stop when t is visited; the parent chain is a path (not necessarily shortest).</li></ol>
<p>(Others: testing reachability, finding articulation points and strongly connected components, backtracking search such as N-Queens.)</p>`}
  ]
});
