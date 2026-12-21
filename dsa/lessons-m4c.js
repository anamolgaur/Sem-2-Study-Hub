COURSE.lessons.push({
  id: 'm4-16',
  mod: 4,
  title: 'Topological sort of a DAG',
  min: 25,
  html: String.raw`
<p class="lead">A topological order lists the vertices of a directed acyclic graph so that every arc points forward: if $u \to v$ then $u$ comes before $v$. It is how a build system orders compilation, how prerequisites order courses, and it is a short, scoring question when it comes.</p>

<h2>1. Definition</h2>
<div class="box def"><p class="t">Definition: topological sort</p>
<p>A <b>topological sort</b> of a digraph $G$ is a linear ordering of all its vertices such that for every arc $u \to v$, $u$ appears before $v$.</p>
<ul>
<li>It exists <b>if and only if</b> $G$ has no directed cycle (is a <b>DAG</b>). With a cycle $a \to b \to \dots \to a$, $a$ would have to come before itself.</li>
<li>It is usually <b>not unique</b>: any order that respects all arcs is correct.</li>
<li>Every DAG has at least one vertex of in-degree 0 (a source) to start with.</li>
</ul></div>
<svg viewBox="0 0 400 130" class="fig" role="img" aria-label="The same DAG drawn in the topological order 4, 5, 0, 2, 3, 1: every arc points from left to right" style="max-width:400px"><path d="M112.4 85.3 Q167 39 216.2 80.8" fill="none" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="221.6,85.3 211,82.3 216.8,75.4"/><line x1="116" y1="95" x2="145" y2="95" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="152,95 142,99.5 142,90.5"/><path d="M46.4 85.3 Q101 39 150.2 80.8" fill="none" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="155.6,85.3 145,82.3 150.8,75.4"/><path d="M46.4 85.3 Q200 -45 348.2 80.8" fill="none" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="353.6,85.3 343,82.3 348.8,75.4"/><line x1="248" y1="95" x2="277" y2="95" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="284,95 274,99.5 274,90.5"/><line x1="314" y1="95" x2="343" y2="95" class="s-purple" stroke-width="1.6"/><polygon class="d-purple" points="350,95 340,99.5 340,90.5"/><circle cx="35" cy="95" r="15" class="s-green f-green" stroke-width="2"/><text x="35" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">4</text><circle cx="101" cy="95" r="15" class="s-green f-green" stroke-width="2"/><text x="101" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">5</text><circle cx="167" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="167" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">0</text><circle cx="233" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="233" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">2</text><circle cx="299" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="299" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">3</text><circle cx="365" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="365" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">1</text><text x="200" y="125" font-size="11" text-anchor="middle" class="t-purple">all arcs point forward</text></svg>
<p>Drawing the vertices in a topological order puts every arc pointing to the right. If you can't do that for some digraph, it has a cycle.</p>
<div class="box formula"><p class="t">Facts to quote</p>
<ul><li>Every DAG has at least one <b>source</b> (in-degree 0) and at least one <b>sink</b> (out-degree 0).</li>
<li>A DAG on $n$ vertices has at most $\frac{n(n-1)}{2}$ arcs (all pointing forward in a topological order).</li>
<li>The order is unique exactly when consecutive vertices in it are joined by arcs (a Hamiltonian path), so Kahn's queue never holds two vertices at once.</li>
<li>Both methods run in $O(n + e)$ with adjacency lists, $O(n^2)$ with a matrix.</li></ul></div>

<h2>2. Kahn's algorithm (remove sources, uses a queue)</h2>
<div class="box formula"><p class="t">Algorithm: Kahn (1962)</p>
<pre><code>1. Compute indeg[v] for every vertex.
2. Put every vertex with indeg 0 in a QUEUE.
3. While QUEUE is not empty:
       remove u from the front; output u
       for each arc u -&gt; v:  indeg[v] = indeg[v] - 1
                             if indeg[v] == 0: insert v in QUEUE
4. If fewer than n vertices were output, the graph has a cycle.</code></pre>
<p>Time $O(n + e)$ with adjacency lists ($O(n^2)$ with a matrix).</p></div>
<svg viewBox="0 0 300 160" class="fig" role="img" aria-label="DAG with arcs 5 to 2, 5 to 0, 4 to 0, 4 to 1, 2 to 3, 3 to 1; the sources 4 and 5 (in-degree 0) in green" style="max-width:300px"><line x1="45" y1="25" x2="128" y2="25" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="135,25 125,29.5 125,20.5"/><line x1="43.4" y1="31.7" x2="130.3" y2="75.2" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="136.6,78.3 125.6,77.8 129.7,69.8"/><line x1="43.8" y1="129.2" x2="129.7" y2="93.5" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="136.2,90.8 128.7,98.8 125.2,90.5"/><line x1="45" y1="135" x2="248" y2="135" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="255,135 245,139.5 245,130.5"/><line x1="165" y1="25" x2="248" y2="25" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="255,25 245,29.5 245,20.5"/><line x1="270" y1="40" x2="270" y2="113" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="270,120 265.5,110 274.5,110"/><circle cx="30" cy="25" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">5</text><circle cx="150" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="150" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">2</text><circle cx="270" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="270" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">3</text><circle cx="30" cy="135" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="139.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">4</text><circle cx="150" cy="85" r="15" class="s-blue f-blue" stroke-width="2"/><text x="150" y="89.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">0</text><circle cx="270" cy="135" r="15" class="s-blue f-blue" stroke-width="2"/><text x="270" y="139.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">1</text><text x="30" y="114" font-size="11" text-anchor="middle" class="t-green">in 0</text><text x="30" y="57" font-size="11" text-anchor="middle" class="t-green">in 0</text><text x="150" y="64" font-size="11" text-anchor="middle" class="t-mute">in 2</text><text x="270" y="114" font-size="11" text-anchor="middle" class="t-mute">in 2</text><text x="150" y="57" font-size="11" text-anchor="middle" class="t-mute">in 1</text><text x="270" y="57" font-size="11" text-anchor="middle" class="t-mute">in 1</text></svg>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 20

int adj[MAX][MAX], indeg[MAX], n;

void topo_sort(void) {                 /* Kahn's algorithm */
    int queue[MAX], front = 0, rear = -1, u, v, count = 0;
    for (v = 0; v &lt; n; v++)            /* in-degree = column sum */
        for (u = 0; u &lt; n; u++)
            indeg[v] += adj[u][v];
    for (v = 0; v &lt; n; v++)
        if (indeg[v] == 0) queue[++rear] = v;
    printf("order:");
    while (front &lt;= rear) {
        u = queue[front++];
        printf(" %d", u);
        count++;
        for (v = 0; v &lt; n; v++)
            if (adj[u][v] &amp;&amp; --indeg[v] == 0)   /* remove edge u-&gt;v */
                queue[++rear] = v;
    }
    printf("\n");
    if (count &lt; n) printf("graph has a cycle: no topological order\n");
}

int main(void) {
    n = 6;
    adj[5][2] = adj[5][0] = 1;
    adj[4][0] = adj[4][1] = 1;
    adj[2][3] = 1;
    adj[3][1] = 1;
    topo_sort();
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>order: 4 5 0 2 3 1</code></pre>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Find a topological order of the DAG above (arcs 5→2, 5→0, 4→0, 4→1, 2→3, 3→1) by Kahn's algorithm, taking vertices in increasing order whenever there is a choice. Show the in-degree table.</p>
<p class="sol">Solution</p>
<ol><li>In-degrees: 0: 2 (from 4, 5); 1: 2 (from 3, 4); 2: 1; 3: 1; 4: 0; 5: 0. Queue: [4, 5].</li>
<li>Remove 4, output. Arcs 4→0, 4→1: indeg[0] = 1, indeg[1] = 1. Queue [5].</li>
<li>Remove 5, output. Arcs 5→0 (indeg 0, enqueue 0), 5→2 (indeg 0, enqueue 2). Queue [0, 2].</li>
<li>Remove 0, output (no out-arcs). Remove 2, output: 2→3 makes indeg[3] = 0, enqueue 3.</li>
<li>Remove 3, output: 3→1 makes indeg[1] = 0, enqueue 1. Remove 1, output.</li></ol>
<div class="tw"><table><tr><th>After removing</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th class="l">Queue</th></tr>
<tr><td>start</td><td>2</td><td>2</td><td>1</td><td>1</td><td>0</td><td>0</td><td class="l">4, 5</td></tr>
<tr><td>4</td><td>1</td><td>1</td><td>1</td><td>1</td><td>-</td><td>0</td><td class="l">5</td></tr>
<tr><td>5</td><td>0</td><td>1</td><td>0</td><td>1</td><td>-</td><td>-</td><td class="l">0, 2</td></tr>
<tr><td>0</td><td>-</td><td>1</td><td>0</td><td>1</td><td>-</td><td>-</td><td class="l">2</td></tr>
<tr><td>2</td><td>-</td><td>1</td><td>-</td><td>0</td><td>-</td><td>-</td><td class="l">3</td></tr>
<tr><td>3</td><td>-</td><td>0</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="l">1</td></tr>
<tr><td>1</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="l">empty</td></tr></table></div>
<p class="ans">Answer: 4, 5, 0, 2, 3, 1 (matches the program). Check every arc points forward: 5 before 2 and 0, 4 before 0 and 1, 2 before 3, 3 before 1.</p></div>

<h3>Click through Kahn's algorithm</h3>
<p>Project tasks with arcs A→B, A→C, B→D, C→D, C→E, D→F, E→F, F→G. Ties are broken alphabetically (the queue is filled in that order).</p>
<div class="steps">
<div class="st">In-degrees: A 0, B 1, C 1, D 2, E 1, F 2, G 1. Only A is a source. Queue: [A].</div>
<div class="st">Remove A, output <b>A</b>. Arcs A→B, A→C: B 0, C 0, both enqueued. Queue: [B, C].</div>
<div class="st">Remove B, output <b>B</b>. Arc B→D: D becomes 1. Queue: [C].</div>
<div class="st">Remove C, output <b>C</b>. C→D: D 0 (enqueue); C→E: E 0 (enqueue). Queue: [D, E].</div>
<div class="st">Remove D, output <b>D</b>. D→F: F becomes 1. Queue: [E].</div>
<div class="st">Remove E, output <b>E</b>. E→F: F 0, enqueue. Queue: [F].</div>
<div class="st">Remove F, output <b>F</b>. F→G: G 0, enqueue. Remove G, output <b>G</b>. Queue empty.</div>
<div class="st">7 of 7 vertices output, so no cycle. Order <b>A, B, C, D, E, F, G</b>. (The DFS method gives A, C, E, B, D, F, G; this DAG has 5 valid orders in all.)</div>
</div>

<h2>3. DFS method (reverse finishing order)</h2>
<p>Run DFS over all vertices. When a vertex <b>finishes</b> (all its descendants are done), push it on a stack. Popping the stack (i.e. reversing the finishing order) gives a topological order, because a vertex always finishes after everything reachable from it.</p>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Find a topological order of the same DAG by the DFS method, starting DFS at vertices in increasing order and visiting out-neighbours in increasing order.</p>
<p class="sol">Solution</p>
<ol><li>DFS(0): 0 has no out-arcs, finishes. Finish list: 0.</li>
<li>DFS(1): finishes. List: 0, 1.</li>
<li>DFS(2) → 3 → 1 (already done). 3 finishes, then 2. List: 0, 1, 3, 2.</li>
<li>DFS(4): 0, 1 done. 4 finishes. List: 0, 1, 3, 2, 4.</li>
<li>DFS(5): 0, 2 done. 5 finishes. List: 0, 1, 3, 2, 4, 5.</li>
<li>Reverse the finishing order.</li></ol>
<p class="ans">Answer: 5, 4, 2, 3, 1, 0. Different from Kahn's answer, and also correct: both respect every arc.</p></div>
<p>The same method in C. A third state ("on the stack") lets the program also notice a back arc, which means there is a cycle:</p>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 20

int adj[MAX][MAX], state[MAX], n;     /* 0 new, 1 on stack, 2 finished */
int stack[MAX], top = -1, cyclic = 0;

void dfs(int u) {
    int v;
    state[u] = 1;
    for (v = 0; v &lt; n; v++)
        if (adj[u][v]) {
            if (state[v] == 0) dfs(v);
            else if (state[v] == 1) cyclic = 1;   /* back arc */
        }
    state[u] = 2;
    stack[++top] = u;                 /* push when u finishes */
}

int main(void) {
    int v;
    n = 6;
    adj[5][2] = adj[5][0] = 1;
    adj[4][0] = adj[4][1] = 1;
    adj[2][3] = 1;
    adj[3][1] = 1;
    for (v = 0; v &lt; n; v++)
        if (state[v] == 0) dfs(v);
    if (cyclic) { printf("cycle: no topological order\n"); return 0; }
    printf("order:");
    while (top &gt;= 0) printf(" %d", stack[top--]);
    printf("\n");
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>order: 5 4 2 3 1 0</code></pre>
<p>Adding the arc 1→5 creates the cycle 5→2→3→1→5, and the program prints <code>cycle: no topological order</code>.</p>
<div class="tw"><table><tr><th class="l"></th><th class="l">Kahn (BFS-like)</th><th class="l">DFS method</th></tr>
<tr><td class="l">Container</td><td class="l b">queue of sources</td><td class="l p">recursion + stack of finished vertices</td></tr>
<tr><td class="l">Needs</td><td class="l">in-degree array</td><td class="l">visited / state array</td></tr>
<tr><td class="l">Output built</td><td class="l">front to back</td><td class="l">back to front (reverse finish)</td></tr>
<tr><td class="l">Cycle test</td><td class="l y">fewer than $n$ output</td><td class="l y">arc to a vertex still on the stack</td></tr>
<tr><td class="l">Time</td><td class="l g">$O(n + e)$</td><td class="l g">$O(n + e)$</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Courses with prerequisites: C1 → C3, C2 → C3, C2 → C4, C3 → C5, C4 → C5, C5 → C6. Give a valid semester order using Kahn's algorithm (smaller number first on ties). What is the minimum number of semesters if any number of courses can be taken per semester?</p>
<p class="sol">Solution</p>
<ol><li>In-degrees: C1 0, C2 0, C3 2, C4 1, C5 2, C6 1. Queue [C1, C2].</li>
<li>Remove C1: indeg C3 = 1. Remove C2: C3 = 0 (enqueue), C4 = 0 (enqueue). Queue [C3, C4].</li>
<li>Remove C3: C5 = 1. Remove C4: C5 = 0, enqueue. Remove C5: C6 = 0, enqueue. Remove C6.</li>
<li>Semesters = number of "layers" of sources: {C1, C2}, {C3, C4}, {C5}, {C6}.</li></ol>
<svg viewBox="0 0 410 180" class="fig" role="img" aria-label="Course prerequisites drawn in layers: semester 1 C1, C2 (green); semester 2 C3, C4 (blue); semester 3 C5 (amber); semester 4 C6 (purple); the longest chain C2, C3, C5, C6 is thick" style="max-width:410px"><line x1="57" y1="40" x2="126" y2="40" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="133,40 123,44.5 123,35.5"/><line x1="53.2" y1="119.2" x2="131.4" y2="55.2" class="s-red" stroke-width="3.5"/><polygon class="d-red" points="136.8,50.8 132,60.6 126.3,53.6"/><line x1="57" y1="130" x2="126" y2="130" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="133,130 123,134.5 123,125.5"/><line x1="165.7" y1="46.4" x2="237.8" y2="75.9" class="s-red" stroke-width="3.5"/><polygon class="d-red" points="244.3,78.6 233.3,78.9 236.7,70.6"/><line x1="165.7" y1="123.6" x2="237.8" y2="94.1" class="s-gray" stroke-width="1.6"/><polygon class="d-gray" points="244.3,91.4 236.7,99.4 233.3,91.1"/><line x1="277" y1="85" x2="346" y2="85" class="s-red" stroke-width="3.5"/><polygon class="d-red" points="353,85 343,89.5 343,80.5"/><circle cx="40" cy="40" r="17" class="s-green f-green" stroke-width="2"/><text x="40" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C1</text><circle cx="40" cy="130" r="17" class="s-green f-green" stroke-width="2"/><text x="40" y="134.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C2</text><circle cx="150" cy="40" r="17" class="s-blue f-blue" stroke-width="2"/><text x="150" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">C3</text><circle cx="150" cy="130" r="17" class="s-blue f-blue" stroke-width="2"/><text x="150" y="134.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">C4</text><circle cx="260" cy="85" r="17" class="s-amber f-amber" stroke-width="2"/><text x="260" y="89.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">C5</text><circle cx="370" cy="85" r="17" class="s-purple f-purple" stroke-width="2"/><text x="370" y="89.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">C6</text><text x="40" y="172" font-size="11" text-anchor="middle" class="t-green">sem 1</text><text x="150" y="172" font-size="11" text-anchor="middle" class="t-blue">sem 2</text><text x="260" y="172" font-size="11" text-anchor="middle" class="t-amber">sem 3</text><text x="370" y="172" font-size="11" text-anchor="middle" class="t-purple">sem 4</text></svg>
<p class="ans">Answer: C1, C2, C3, C4, C5, C6; at least 4 semesters (the longest chain C2→C3→C5→C6 has 4 courses).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Apply Kahn's algorithm to arcs A→B, B→C, C→D, D→B, A→E. What happens?</p>
<p class="sol">Solution</p>
<ol><li>In-degrees: A 0, B 2 (A, D), C 1, D 1, E 1. Queue [A].</li>
<li>Remove A: B becomes 1, E becomes 0 (enqueue). Remove E. Queue empty.</li>
<li>Only 2 of 5 vertices were output; B, C, D all still have in-degree 1.</li></ol>
<svg viewBox="0 0 310 190" class="fig" role="img" aria-label="Kahn on a digraph with a cycle: A and E are output (green); B, C, D keep in-degree 1 because of the cycle B to C to D to B (red)" style="max-width:310px"><line x1="53.7" y1="84" x2="129.8" y2="50.8" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="136.3,48 128.9,56.1 125.3,47.9"/><line x1="165" y1="42" x2="248" y2="42" class="s-red" stroke-width="3.5"/><polygon class="d-red" points="255,42 245,46.5 245,37.5"/><line x1="262.2" y1="54.8" x2="221.5" y2="121.2" class="s-red" stroke-width="3.5"/><polygon class="d-red" points="217.8,127.2 219.2,116.3 226.9,121"/><line x1="202.2" y1="127.2" x2="161.5" y2="60.8" class="s-red" stroke-width="3.5"/><polygon class="d-red" points="157.8,54.8 166.9,61 159.2,65.7"/><line x1="52.7" y1="98.1" x2="131.4" y2="148.2" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="137.3,151.9 126.5,150.4 131.3,142.8"/><circle cx="40" cy="90" r="15" class="s-green f-green" stroke-width="2"/><text x="40" y="94.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="150" cy="42" r="15" class="s-red f-red" stroke-width="2"/><text x="150" y="46.5" font-size="13" font-weight="600" text-anchor="middle" class="t-red">B</text><circle cx="270" cy="42" r="15" class="s-red f-red" stroke-width="2"/><text x="270" y="46.5" font-size="13" font-weight="600" text-anchor="middle" class="t-red">C</text><circle cx="210" cy="140" r="15" class="s-red f-red" stroke-width="2"/><text x="210" y="144.5" font-size="13" font-weight="600" text-anchor="middle" class="t-red">D</text><circle cx="150" cy="160" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="164.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><text x="40" y="69" font-size="11" text-anchor="middle" class="t-green">out #1</text><text x="186" y="165" font-size="11" text-anchor="middle" class="t-green">out #2</text><text x="150" y="21" font-size="11" text-anchor="middle" class="t-red">in 1</text><text x="270" y="21" font-size="11" text-anchor="middle" class="t-red">in 1</text><text x="240" y="145" font-size="11" text-anchor="middle" class="t-red">in 1</text></svg>
<p class="ans">Answer: no topological order exists. The leftover vertices B, C, D lie on the cycle B→C→D→B. Kahn's algorithm doubles as a cycle detector.</p></div>

<h2>4. Try it first</h2>
<p>How many different topological orders does the DAG a→b, a→c, b→d, c→d have?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>Two: a, b, c, d and a, c, b, d. a must be first (only source) and d last (only sink); b and c are not joined, so either can come first.</p></div></div>
<p>Getting dressed (textbook example): undershorts→pants, undershorts→shoes, pants→shoes, pants→belt, shirt→belt, shirt→tie, tie→jacket, belt→jacket, socks→shoes; watch has no arcs. Give Kahn's order, breaking ties alphabetically.</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>Sources: shirt, socks, undershorts, watch. Output shirt (tie becomes 0), socks, undershorts (pants 0), watch, tie, pants (belt 0, shoes 0), belt (jacket 0), shoes, jacket.</p><p>Order: <b>shirt, socks, undershorts, watch, tie, pants, belt, shoes, jacket</b>. Check: shoes come after undershorts, pants and socks; jacket after tie and belt.</p></div></div>

<div class="box note"><p class="t">Where topological sorting is used</p>
<p>Build tools (compile a file after the files it includes), course and project scheduling, spreadsheet recalculation (a cell after the cells it uses), package installation order, and as the first step of shortest and longest paths in a DAG in $O(n + e)$.</p></div>
<div class="box tip"><p class="t">Exam tip: show in-degrees and verify</p>
<p>Write the in-degree table, update it after every removal (as in worked example 1), state your tie rule, and finish with one line checking that each arc points forward. If the queue empties early, say "cycle detected" and name the leftover vertices.</p></div>
<div class="box exam"><p class="t">Past papers</p>
<p>No supplied paper covers graphs (both are CAT-1). The syllabus lists applications of directed graphs; topological sorting is the standard one, asked as "define, give the algorithm and apply it to this DAG".</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Trying to topologically sort an undirected graph or a digraph with a cycle. It is defined only for DAGs.</li>
<li>Decrementing in-degrees of the wrong end: removing $u$ lowers the in-degree of the heads $v$ of arcs $u \to v$.</li>
<li>Using the DFS <b>discovery</b> order instead of the reversed <b>finishing</b> order.</li>
<li>Thinking the answer is unique. State your tie rule; any order consistent with all arcs earns the marks.</li>
<li>Computing in-degree as a row sum of the adjacency matrix. A row sum is the out-degree; in-degree is the <b>column</b> sum.</li>
<li>Enqueuing every vertex whose in-degree is 0 after each step again, so vertices get output twice. Enqueue a vertex only at the moment its count drops to 0.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Topological order</div><div class="bk">Linear order with $u$ before $v$ for every arc $u \to v$.</div></div>
<div class="flip"><div class="fr">When does one exist?</div><div class="bk">Exactly when the digraph is acyclic (a DAG).</div></div>
<div class="flip"><div class="fr">Kahn's start set</div><div class="bk">All vertices of in-degree 0 (sources), in a queue.</div></div>
<div class="flip"><div class="fr">Kahn's cycle test</div><div class="bk">Fewer than $n$ vertices output: the rest lie on or after a cycle.</div></div>
<div class="flip"><div class="fr">DFS method</div><div class="bk">Push each vertex when it finishes; pop the stack = reverse finishing order.</div></div>
<div class="flip"><div class="fr">Time</div><div class="bk">$O(n + e)$ lists, $O(n^2)$ matrix, for both methods.</div></div>
<div class="flip"><div class="fr">Unique order?</div><div class="bk">Only if consecutive vertices are joined by arcs (the queue never holds 2).</div></div>
<div class="flip"><div class="fr">Minimum semesters</div><div class="bk">Number of vertices on the longest path (number of Kahn layers).</div></div>
</div>
`,
  quiz: [
    {q: 'A topological sort exists for a directed graph if and only if:', o: ['it is strongly connected', 'it has no directed cycle', 'every vertex has in-degree 1', 'it is a complete graph'], a: 1, w: 'A directed cycle would force a vertex to come before itself.'},
    {q: 'Kahn\'s algorithm starts with the vertices that have:', o: ['out-degree 0', 'in-degree 0', 'maximum degree', 'odd degree'], a: 1, w: 'Sources (in-degree 0) have no prerequisites, so they can go first.'},
    {q: 'Which is a valid topological order of arcs a→b, a→c, b→d, c→d?', o: ['a, d, b, c', 'b, a, c, d', 'a, c, b, d', 'd, c, b, a'], a: 2, w: 'a must be first, d last; b and c can be in either order.'},
    {q: 'In the DFS method, the topological order is:', o: ['the DFS visiting order', 'the reverse of the finishing order', 'the BFS order', 'the finishing order'], a: 1, w: 'A vertex finishes after all vertices reachable from it, so reversing finishing times puts it before them.'},
    {q: 'Kahn\'s algorithm outputs only 4 of 7 vertices. This means:', o: ['the graph is disconnected', 'the graph contains a directed cycle', 'the queue overflowed', 'there are 3 sources'], a: 1, w: 'The remaining vertices never reach in-degree 0 because they lie on (or after) a cycle.'},
    {q: 'How many topological orders does the DAG a→b, a→c, b→d, c→d have?', o: ['1', '2', '4', '24'], a: 1, w: 'a is forced first and d last; only b and c can swap. 24 counts all permutations of 4 vertices, ignoring the arcs.'},
    {q: 'With an adjacency matrix adj[u][v] = 1 for arc u→v, the in-degree of v is:', o: ['the sum of row v', 'the sum of column v', 'adj[v][v]', 'the number of 0s in row v'], a: 1, w: 'Arcs into v are the entries adj[u][v] over all u, a column. The row sum is the out-degree.'},
    {q: 'Kahn\'s algorithm on arcs A→B, A→C, B→D, C→D, C→E, D→F, E→F, F→G (alphabetical ties) outputs:', o: ['A B C D E F G', 'A C E B D F G', 'A B D C E F G', 'A C B E D F G'], a: 0, w: 'After A the queue is [B, C]; B leaves D at 1; C frees D and E; then D, E, F, G. The second option is the DFS-method order; the third outputs D before its prerequisite C.'},
    {q: 'The maximum number of arcs in a DAG with 6 vertices is:', o: ['30', '15', '36', '5'], a: 1, w: 'In a topological order every arc points forward, so at most one arc per pair: 6·5/2 = 15. 30 counts both directions of each pair, which would create 2-cycles.'},
    {q: 'Which arc, if added to the DAG 5→2, 5→0, 4→0, 4→1, 2→3, 3→1, creates a cycle?', o: ['4→5', '0→1', '1→5', '5→3'], a: 2, w: '1→5 closes 5→2→3→1→5. The others point forward in the order 4, 5, 0, 2, 3, 1 (4→5, 0→1 and 5→3 all go left to right), so they keep the graph acyclic.'},
    {q: 'In the DFS method a vertex is pushed on the output stack:', o: ['when it is first discovered', 'when all its descendants have finished', 'when its in-degree becomes 0', 'before its neighbours are examined'], a: 1, w: 'Pushing at finish time puts everything reachable from u under u on the stack, so u pops first. Discovery order (options 1 and 4) can place a vertex after its prerequisite; in-degree belongs to Kahn.'},
    {q: 'Six courses form the chain C1→C2→C3 plus C4→C5→C6 with no other arcs. The minimum number of semesters (no limit per semester) is:', o: ['2', '3', '6', '1'], a: 1, w: 'The longest path has 3 vertices, so 3 semesters: {C1, C4}, {C2, C5}, {C3, C6}. 6 would be taking one course at a time.'},
    {q: 'Kahn\'s algorithm is given an undirected graph stored as a symmetric matrix with at least one edge. It will:', o: ['give a valid order', 'output no vertex that has an edge, because every edge looks like a 2-cycle', 'run forever', 'output the vertices in BFS order'], a: 1, w: 'Each undirected edge appears as u→v and v→u, a directed 2-cycle, so its ends never reach in-degree 0. Topological sort is defined only for directed acyclic graphs.'}
  ],
  exam: [
    {q: 'What is topological sorting? Write Kahn\'s algorithm. Find a topological order of the DAG with arcs 1→2, 1→3, 2→4, 3→4, 3→5, 4→6, 5→6, showing the in-degree of every vertex after each removal. (8 marks)', m: 8, ans: String.raw`<p>A topological sort of a DAG is a linear order of its vertices in which every arc $u \to v$ has $u$ before $v$. It exists only for acyclic digraphs.</p>
<p><b>Kahn's algorithm:</b> compute in-degrees; enqueue all in-degree-0 vertices; repeatedly dequeue $u$, output it, and decrement the in-degree of each $v$ with $u \to v$, enqueuing $v$ when it reaches 0. If fewer than $n$ vertices are output, there is a cycle. $O(n + e)$.</p>
<div class="tw"><table><tr><th>Removed</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th class="l">Queue</th></tr>
<tr><td>start</td><td>0</td><td>1</td><td>1</td><td>2</td><td>1</td><td>2</td><td class="l">1</td></tr>
<tr><td>1</td><td>-</td><td>0</td><td>0</td><td>2</td><td>1</td><td>2</td><td class="l">2, 3</td></tr>
<tr><td>2</td><td>-</td><td>-</td><td>0</td><td>1</td><td>1</td><td>2</td><td class="l">3</td></tr>
<tr><td>3</td><td>-</td><td>-</td><td>-</td><td>0</td><td>0</td><td>2</td><td class="l">4, 5</td></tr>
<tr><td>4</td><td>-</td><td>-</td><td>-</td><td>-</td><td>0</td><td>1</td><td class="l">5</td></tr>
<tr><td>5</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>0</td><td class="l">6</td></tr>
<tr><td>6</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="l">empty</td></tr></table></div>
<p class="ans">Topological order: 1, 2, 3, 4, 5, 6 (another valid one: 1, 3, 5, 2, 4, 6).</p>`},
    {q: 'Explain how DFS can be used for topological sorting, and apply it to the DAG with arcs A→C, B→C, B→D, C→E, D→F, E→F (start DFS at vertices in alphabetical order). (6 marks)', m: 6, ans: String.raw`<p>Run DFS from every unvisited vertex. When DFS(u) has finished all its neighbours, push u on a stack. At the end, pop the stack (reverse finishing order). Since every vertex reachable from u finishes before u, u is placed before all of them.</p>
<p>DFS(A) → C → E → F. F finishes, then E, then C, then A. Finish list: F, E, C, A.</p>
<p>DFS(B): C done, → D; F done, so D finishes, then B. Finish list: F, E, C, A, D, B.</p>
<p class="ans">Reverse: B, D, A, C, E, F. Check: A before C, B before C and D, C before E, D before F, E before F.</p>`},
    {q: 'Write a C program that performs topological sorting by depth-first search on a digraph stored as an adjacency matrix and reports a cycle if one exists. Show its output for the DAG with arcs 5→2, 5→0, 4→0, 4→1, 2→3, 3→1. (8 marks)', m: 8, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#define MAX 20

int adj[MAX][MAX], state[MAX], n;     /* 0 new, 1 on stack, 2 finished */
int stack[MAX], top = -1, cyclic = 0;

void dfs(int u) {
    int v;
    state[u] = 1;
    for (v = 0; v &lt; n; v++)
        if (adj[u][v]) {
            if (state[v] == 0) dfs(v);
            else if (state[v] == 1) cyclic = 1;   /* back arc */
        }
    state[u] = 2;
    stack[++top] = u;                 /* push when u finishes */
}

int main(void) {
    int v;
    n = 6;
    adj[5][2] = adj[5][0] = 1;
    adj[4][0] = adj[4][1] = 1;
    adj[2][3] = 1;
    adj[3][1] = 1;
    for (v = 0; v &lt; n; v++)
        if (state[v] == 0) dfs(v);
    if (cyclic) { printf("cycle: no topological order\n"); return 0; }
    printf("order:");
    while (top &gt;= 0) printf(" %d", stack[top--]);
    printf("\n");
    return 0;
}</code></pre>
<p><b>Output:</b> <code>order: 5 4 2 3 1 0</code>.</p>
<p>Explanation: DFS(0) and DFS(1) finish at once (stack 0, 1); DFS(2) → 3 finishes 3 then 2; DFS(4) and DFS(5) finish next. The stack holds 0 1 3 2 4 5 bottom to top, so popping prints 5 4 2 3 1 0. state 1 means "on the recursion stack": an arc into such a vertex is a back arc, hence a cycle. Time $O(n^2)$ with the matrix. (4 marks program, 2 marks trace, 2 marks cycle test and complexity.)</p>`},
    {q: 'Apply Kahn\'s algorithm to the digraph with arcs 1→2, 2→3, 3→4, 4→2, 1→5, 5→6. Show the in-degree table and state your conclusion. (5 marks)', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Removed</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th class="l">Queue</th></tr>
<tr><td>start</td><td>0</td><td>2</td><td>1</td><td>1</td><td>1</td><td>1</td><td class="l">1</td></tr>
<tr><td>1</td><td>-</td><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td><td class="l">5</td></tr>
<tr><td>5</td><td>-</td><td>1</td><td>1</td><td>1</td><td>-</td><td>0</td><td class="l">6</td></tr>
<tr><td>6</td><td>-</td><td>1</td><td>1</td><td>1</td><td>-</td><td>-</td><td class="l">empty</td></tr></table></div>
<p>Only 1, 5, 6 are output (3 of 6). Vertices 2, 3, 4 keep in-degree 1 for ever because each is entered by an arc from inside the cycle 2→3→4→2.</p>
<p class="ans">Conclusion: the digraph has a directed cycle (2, 3, 4) and no topological order exists.</p>`},
    {q: 'List all the topological orders of the DAG with arcs A→B, A→C, B→D, C→D, D→E. Prove that a digraph with a directed cycle has no topological order. (5 marks)', m: 5, ans: String.raw`<p>A is the only source and must be first; D needs both B and C; E needs D. Only B and C are free to swap.</p>
<p class="ans">Orders: A, B, C, D, E and A, C, B, D, E (exactly two).</p>
<p><b>Proof:</b> suppose $v_1 \to v_2 \to \dots \to v_k \to v_1$ is a cycle and a topological order exists. Each arc forces $pos(v_i) &lt; pos(v_{i+1})$, so $pos(v_1) &lt; pos(v_2) &lt; \dots &lt; pos(v_k) &lt; pos(v_1)$, which is impossible. Hence an order exists only for acyclic digraphs.</p>`},
    {q: 'A software build has modules M1 to M7. M1 and M2 need nothing; M3 needs M1; M4 needs M1 and M2; M5 needs M3 and M4; M6 needs M4; M7 needs M5 and M6. Draw the DAG, give a build order using Kahn\'s algorithm (smaller index first), and find the minimum number of build rounds if any number of modules can be built in parallel. (6 marks)', m: 6, ans: String.raw`<p>Arcs (prerequisite → module): M1→M3, M1→M4, M2→M4, M3→M5, M4→M5, M4→M6, M5→M7, M6→M7.</p>
<p>In-degrees: M1 0, M2 0, M3 1, M4 2, M5 2, M6 1, M7 2. Queue [M1, M2].</p>
<ol><li>Remove M1: M3 0 (enqueue), M4 1. Queue [M2, M3].</li>
<li>Remove M2: M4 0 (enqueue). Queue [M3, M4].</li>
<li>Remove M3: M5 1. Remove M4: M5 0, M6 0 (enqueue both). Queue [M5, M6].</li>
<li>Remove M5: M7 1. Remove M6: M7 0, enqueue. Remove M7.</li></ol>
<p class="ans">Build order: M1, M2, M3, M4, M5, M6, M7. Rounds: {M1, M2}, {M3, M4}, {M5, M6}, {M7}: minimum 4, equal to the number of modules on the longest chain M1→M3→M5→M7.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-17',
  mod: 4,
  title: 'Spanning trees and Prim\'s algorithm',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A minimum spanning tree (MST) connects all the vertices of a weighted graph with the least total edge weight, like laying the cheapest network of cables that still reaches every town. Prim's algorithm grows the MST one vertex at a time, always taking the cheapest edge that leaves the tree.</p>

<h2>1. Spanning trees</h2>
<div class="box def"><p class="t">Definitions: spanning tree and MST</p>
<ul>
<li>A <b>spanning tree</b> of a connected undirected graph $G$ is a subgraph that contains <b>all</b> $n$ vertices of $G$ and is a tree (connected, no cycle). It always has exactly $n - 1$ edges.</li>
<li>Adding any other edge of $G$ to a spanning tree creates exactly one cycle; removing any tree edge disconnects it.</li>
<li>A graph usually has many spanning trees. The complete graph $K_n$ has $n^{\,n-2}$ of them (Cayley's formula); a single cycle on $n$ vertices has $n$.</li>
<li>For a weighted graph, a <b>minimum spanning tree</b> is a spanning tree whose total edge weight is the smallest possible. If all weights are distinct, the MST is <b>unique</b>.</li>
<li>BFS and DFS each produce a spanning tree (lessons 4.14, 4.15) but ignore weights.</li>
</ul></div>
<svg viewBox="0 0 420 130" class="fig" role="img" aria-label="The triangle K3 and its three spanning trees, each obtained by deleting one edge: 3 to the power 1 equals 3, as Cayley formula predicts" style="max-width:420px"><line x1="55" y1="25" x2="25" y2="85" class="s-gray" stroke-width="1.6"/><line x1="25" y1="85" x2="85" y2="85" class="s-gray" stroke-width="1.6"/><line x1="55" y1="25" x2="85" y2="85" class="s-gray" stroke-width="1.6"/><circle cx="55" cy="25" r="9" class="s-gray f-gray" stroke-width="2"/><circle cx="25" cy="85" r="9" class="s-gray f-gray" stroke-width="2"/><circle cx="85" cy="85" r="9" class="s-gray f-gray" stroke-width="2"/><text x="55" y="118" font-size="11" text-anchor="middle" class="t-mute">K3</text><line x1="160" y1="25" x2="130" y2="85" class="s-gray" stroke-width="1.4" stroke-dasharray="3 4"/><line x1="130" y1="85" x2="190" y2="85" class="s-green" stroke-width="3"/><line x1="160" y1="25" x2="190" y2="85" class="s-green" stroke-width="3"/><circle cx="160" cy="25" r="9" class="s-green f-green" stroke-width="2"/><circle cx="130" cy="85" r="9" class="s-green f-green" stroke-width="2"/><circle cx="190" cy="85" r="9" class="s-green f-green" stroke-width="2"/><text x="160" y="118" font-size="11" text-anchor="middle" class="t-green">tree</text><line x1="265" y1="25" x2="235" y2="85" class="s-amber" stroke-width="3"/><line x1="235" y1="85" x2="295" y2="85" class="s-gray" stroke-width="1.4" stroke-dasharray="3 4"/><line x1="265" y1="25" x2="295" y2="85" class="s-amber" stroke-width="3"/><circle cx="265" cy="25" r="9" class="s-amber f-amber" stroke-width="2"/><circle cx="235" cy="85" r="9" class="s-amber f-amber" stroke-width="2"/><circle cx="295" cy="85" r="9" class="s-amber f-amber" stroke-width="2"/><text x="265" y="118" font-size="11" text-anchor="middle" class="t-amber">tree</text><line x1="370" y1="25" x2="340" y2="85" class="s-purple" stroke-width="3"/><line x1="340" y1="85" x2="400" y2="85" class="s-purple" stroke-width="3"/><line x1="370" y1="25" x2="400" y2="85" class="s-gray" stroke-width="1.4" stroke-dasharray="3 4"/><circle cx="370" cy="25" r="9" class="s-purple f-purple" stroke-width="2"/><circle cx="340" cy="85" r="9" class="s-purple f-purple" stroke-width="2"/><circle cx="400" cy="85" r="9" class="s-purple f-purple" stroke-width="2"/><text x="370" y="118" font-size="11" text-anchor="middle" class="t-purple">tree</text><text x="68" y="104" font-size="11" text-anchor="middle" class="t-mute">3 edges</text></svg>
<div class="box danger"><p class="t">Slide check: the number of spanning trees</p>
<p>The class slide writes the count for a complete graph as "n(n-2)". It is $n^{\,n-2}$, a power (Cayley's formula). For $K_4$: $4^2 = 16$, not $4 \times 2 = 8$. For $K_3$ (figure above): $3^1 = 3$.</p></div>
<div class="box formula"><p class="t">Why the greedy choice is safe</p>
<ul>
<li><b>Cut property:</b> split the vertices into two groups. The lightest edge crossing between the groups belongs to some MST. (Prim uses the cut "tree vertices / the rest".)</li>
<li><b>Cycle property:</b> the heaviest edge on any cycle is not in the MST (if weights are distinct). (Kruskal rejects exactly such edges.)</li>
</ul></div>

<h2>2. The running example</h2>
<svg viewBox="0 0 490 190" class="fig" role="img" aria-label="Weighted graph: A-B 4, A-C 3, B-C 6, B-D 5, C-D 7, C-E 8, D-E 2, D-F 9, E-F 10, E-G 11, F-G 1" style="max-width:490px"><line x1="42.3" y1="86.4" x2="117.7" y2="33.6" class="s-blue" stroke-width="1.6"/><rect x="73.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="64" font-size="12" text-anchor="middle" class="t-blue">4</text><line x1="42.3" y1="103.6" x2="117.7" y2="156.4" class="s-blue" stroke-width="1.6"/><rect x="73.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="134" font-size="12" text-anchor="middle" class="t-blue">3</text><line x1="130" y1="40" x2="130" y2="150" class="s-blue" stroke-width="1.6"/><rect x="123.5" y="87" width="13" height="15" rx="3" class="f-bg"/><text x="130" y="99" font-size="12" text-anchor="middle" class="t-blue">6</text><line x1="142.7" y1="33.1" x2="227.3" y2="86.9" class="s-blue" stroke-width="1.6"/><rect x="178.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="64" font-size="12" text-anchor="middle" class="t-blue">5</text><line x1="142.7" y1="156.9" x2="227.3" y2="103.1" class="s-blue" stroke-width="1.6"/><rect x="178.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="134" font-size="12" text-anchor="middle" class="t-blue">7</text><line x1="145" y1="165" x2="335" y2="165" class="s-blue" stroke-width="1.6"/><rect x="233.5" y="157" width="13" height="15" rx="3" class="f-bg"/><text x="240" y="169" font-size="12" text-anchor="middle" class="t-blue">8</text><line x1="252.7" y1="103.1" x2="337.3" y2="156.9" class="s-blue" stroke-width="1.6"/><rect x="288.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="134" font-size="12" text-anchor="middle" class="t-blue">2</text><line x1="252.7" y1="86.9" x2="337.3" y2="33.1" class="s-blue" stroke-width="1.6"/><rect x="288.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="64" font-size="12" text-anchor="middle" class="t-blue">9</text><line x1="350" y1="150" x2="350" y2="40" class="s-blue" stroke-width="1.6"/><rect x="340" y="87" width="20" height="15" rx="3" class="f-bg"/><text x="350" y="99" font-size="12" text-anchor="middle" class="t-blue">10</text><line x1="362.7" y1="156.9" x2="447.3" y2="103.1" class="s-blue" stroke-width="1.6"/><rect x="395" y="122" width="20" height="15" rx="3" class="f-bg"/><text x="405" y="134" font-size="12" text-anchor="middle" class="t-blue">11</text><line x1="362.7" y1="33.1" x2="447.3" y2="86.9" class="s-blue" stroke-width="1.6"/><rect x="398.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="405" y="64" font-size="12" text-anchor="middle" class="t-blue">1</text><circle cx="30" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">A</text><circle cx="130" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="130" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">B</text><circle cx="130" cy="165" r="15" class="s-blue f-blue" stroke-width="2"/><text x="130" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">C</text><circle cx="240" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="240" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">D</text><circle cx="350" cy="165" r="15" class="s-blue f-blue" stroke-width="2"/><text x="350" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">E</text><circle cx="350" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="350" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">F</text><circle cx="460" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="460" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">G</text></svg>
<p>Seven vertices, eleven edges, all weights distinct, so the MST is unique and has $7 - 1 = 6$ edges.</p>

<svg viewBox="0 0 490 200" class="fig" role="img" aria-label="Cut property during Prim: tree vertices A, B, C in green; crossing edges B-D 5, C-D 7, C-E 8 in amber; the lightest crossing edge B-D 5 is thick and joins the tree next" style="max-width:490px"><line x1="42.3" y1="86.4" x2="117.7" y2="33.6" class="s-green" stroke-width="3.5"/><rect x="73.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="64" font-size="12" text-anchor="middle" class="t-green">4</text><line x1="42.3" y1="103.6" x2="117.7" y2="156.4" class="s-green" stroke-width="3.5"/><rect x="73.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="134" font-size="12" text-anchor="middle" class="t-green">3</text><line x1="130" y1="40" x2="130" y2="150" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="123.5" y="87" width="13" height="15" rx="3" class="f-bg"/><text x="130" y="99" font-size="12" text-anchor="middle" class="t-mute">6</text><line x1="142.7" y1="33.1" x2="227.3" y2="86.9" class="s-amber" stroke-width="3.5"/><rect x="178.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="64" font-size="12" text-anchor="middle" class="t-amber">5</text><line x1="142.7" y1="156.9" x2="227.3" y2="103.1" class="s-amber" stroke-width="1.6"/><rect x="178.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="134" font-size="12" text-anchor="middle" class="t-amber">7</text><line x1="145" y1="165" x2="335" y2="165" class="s-amber" stroke-width="1.6"/><rect x="233.5" y="157" width="13" height="15" rx="3" class="f-bg"/><text x="240" y="169" font-size="12" text-anchor="middle" class="t-amber">8</text><line x1="252.7" y1="103.1" x2="337.3" y2="156.9" class="s-gray" stroke-width="1.6" stroke-dasharray="2 4"/><rect x="288.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="134" font-size="12" text-anchor="middle" class="t-mute">2</text><line x1="252.7" y1="86.9" x2="337.3" y2="33.1" class="s-gray" stroke-width="1.6" stroke-dasharray="2 4"/><rect x="288.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="64" font-size="12" text-anchor="middle" class="t-mute">9</text><line x1="350" y1="150" x2="350" y2="40" class="s-gray" stroke-width="1.6" stroke-dasharray="2 4"/><rect x="340" y="87" width="20" height="15" rx="3" class="f-bg"/><text x="350" y="99" font-size="12" text-anchor="middle" class="t-mute">10</text><line x1="362.7" y1="156.9" x2="447.3" y2="103.1" class="s-gray" stroke-width="1.6" stroke-dasharray="2 4"/><rect x="395" y="122" width="20" height="15" rx="3" class="f-bg"/><text x="405" y="134" font-size="12" text-anchor="middle" class="t-mute">11</text><line x1="362.7" y1="33.1" x2="447.3" y2="86.9" class="s-gray" stroke-width="1.6" stroke-dasharray="2 4"/><rect x="398.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="405" y="64" font-size="12" text-anchor="middle" class="t-mute">1</text><circle cx="30" cy="95" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="130" cy="25" r="15" class="s-green f-green" stroke-width="2"/><text x="130" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="130" cy="165" r="15" class="s-green f-green" stroke-width="2"/><text x="130" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="240" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="240" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">D</text><circle cx="350" cy="165" r="15" class="s-blue f-blue" stroke-width="2"/><text x="350" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">E</text><circle cx="350" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="350" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">F</text><circle cx="460" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="460" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">G</text><text x="80" y="195" font-size="11" text-anchor="middle" class="t-green">tree side</text><text x="380" y="195" font-size="11" text-anchor="middle" class="t-blue">other side</text><text x="240" y="140" font-size="11" text-anchor="middle" class="t-amber">lightest crossing: B-D 5</text></svg>
<p>Prim's next edge is always the lightest edge across the cut "tree / not tree". In the figure the tree is {A, B, C}; the crossing edges are B-D 5, C-D 7 and C-E 8, so B-D joins next.</p>

<h2>3. Prim's algorithm</h2>
<p>The slides call it the Prim-Jarník (or DJP) algorithm: found by Jarník in 1930, rediscovered by Prim in 1957 and by Dijkstra in 1959.</p>
<div class="box formula"><p class="t">Algorithm: Prim</p>
<pre><code>PRIM(G, s)
1. For every vertex v: key[v] = INF, parent[v] = NIL, inT[v] = false.
   key[s] = 0.
2. Repeat n times:
     u = the vertex NOT in the tree with the smallest key
     inT[u] = true            (edge parent[u]-u joins the MST)
     for every neighbour v of u that is not in the tree:
         if w(u, v) &lt; key[v]:  key[v] = w(u, v);  parent[v] = u
3. MST = { (parent[v], v) : v != s },  total = sum of key[v]</code></pre>
<p><b>key[v]</b> = weight of the cheapest edge joining $v$ to the tree so far. <b>Time:</b> $O(n^2)$ with a cost matrix and a linear search (best for dense graphs); $O(e \log n)$ with adjacency lists and a binary heap (min-priority queue).</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Find the MST of the graph above by Prim's algorithm starting from A. Show key[ ] and parent[ ] after every step.</p>
<p class="sol">Solution</p>
<ol><li>Start: key[A] = 0, all others ∞. Pick A (key 0). Update its neighbours: B = 4 (A), C = 3 (A).</li>
<li>Smallest key outside the tree: C = 3. Add edge A-C. Update from C: D = 7 (C), E = 8 (C); B stays 4 because C-B = 6 &gt; 4.</li>
<li>Smallest: B = 4. Add A-B. From B: D improves 7 → 5 (B).</li>
<li>Smallest: D = 5. Add B-D. From D: E improves 8 → 2 (D), F = 9 (D).</li>
<li>Smallest: E = 2. Add D-E. From E: G = 11 (E); F stays 9 since E-F = 10.</li>
<li>Smallest: F = 9. Add D-F. From F: G improves 11 → 1 (F).</li>
<li>Smallest: G = 1. Add F-G. All 7 vertices are in the tree.</li></ol>
<div class="tw"><table>
<tr><th>Step</th><th>Add</th><th>Edge</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr>
<tr><td>1</td><td>A</td><td>-</td><td>4 (A)</td><td>3 (A)</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>2</td><td>C</td><td>A-C 3</td><td>4 (A)</td><td>✓</td><td>7 (C)</td><td>8 (C)</td><td>∞</td><td>∞</td></tr>
<tr><td>3</td><td>B</td><td>A-B 4</td><td>✓</td><td>✓</td><td>5 (B)</td><td>8 (C)</td><td>∞</td><td>∞</td></tr>
<tr><td>4</td><td>D</td><td>B-D 5</td><td>✓</td><td>✓</td><td>✓</td><td>2 (D)</td><td>9 (D)</td><td>∞</td></tr>
<tr><td>5</td><td>E</td><td>D-E 2</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>9 (D)</td><td>11 (E)</td></tr>
<tr><td>6</td><td>F</td><td>D-F 9</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>1 (F)</td></tr>
<tr><td>7</td><td>G</td><td>F-G 1</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
</table></div>
<p class="ans">Answer: MST edges A-C 3, A-B 4, B-D 5, D-E 2, D-F 9, F-G 1. Total weight $3 + 4 + 5 + 2 + 9 + 1 = 24$.</p></div>
<svg viewBox="0 0 490 190" class="fig" role="img" aria-label="The MST in thick green: A-B, A-C, B-D, D-E, D-F, F-G (total 24); other edges dashed gray" style="max-width:490px"><line x1="42.3" y1="86.4" x2="117.7" y2="33.6" class="s-green" stroke-width="3.5"/><rect x="73.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="64" font-size="12" text-anchor="middle" class="t-green">4</text><line x1="42.3" y1="103.6" x2="117.7" y2="156.4" class="s-green" stroke-width="3.5"/><rect x="73.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="134" font-size="12" text-anchor="middle" class="t-green">3</text><line x1="130" y1="40" x2="130" y2="150" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="123.5" y="87" width="13" height="15" rx="3" class="f-bg"/><text x="130" y="99" font-size="12" text-anchor="middle" class="t-mute">6</text><line x1="142.7" y1="33.1" x2="227.3" y2="86.9" class="s-green" stroke-width="3.5"/><rect x="178.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="64" font-size="12" text-anchor="middle" class="t-green">5</text><line x1="142.7" y1="156.9" x2="227.3" y2="103.1" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="178.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="134" font-size="12" text-anchor="middle" class="t-mute">7</text><line x1="145" y1="165" x2="335" y2="165" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="233.5" y="157" width="13" height="15" rx="3" class="f-bg"/><text x="240" y="169" font-size="12" text-anchor="middle" class="t-mute">8</text><line x1="252.7" y1="103.1" x2="337.3" y2="156.9" class="s-green" stroke-width="3.5"/><rect x="288.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="134" font-size="12" text-anchor="middle" class="t-green">2</text><line x1="252.7" y1="86.9" x2="337.3" y2="33.1" class="s-green" stroke-width="3.5"/><rect x="288.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="64" font-size="12" text-anchor="middle" class="t-green">9</text><line x1="350" y1="150" x2="350" y2="40" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="340" y="87" width="20" height="15" rx="3" class="f-bg"/><text x="350" y="99" font-size="12" text-anchor="middle" class="t-mute">10</text><line x1="362.7" y1="156.9" x2="447.3" y2="103.1" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="395" y="122" width="20" height="15" rx="3" class="f-bg"/><text x="405" y="134" font-size="12" text-anchor="middle" class="t-mute">11</text><line x1="362.7" y1="33.1" x2="447.3" y2="86.9" class="s-green" stroke-width="3.5"/><rect x="398.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="405" y="64" font-size="12" text-anchor="middle" class="t-green">1</text><circle cx="30" cy="95" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="130" cy="25" r="15" class="s-green f-green" stroke-width="2"/><text x="130" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="130" cy="165" r="15" class="s-green f-green" stroke-width="2"/><text x="130" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="240" cy="95" r="15" class="s-green f-green" stroke-width="2"/><text x="240" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">D</text><circle cx="350" cy="165" r="15" class="s-green f-green" stroke-width="2"/><text x="350" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><circle cx="350" cy="25" r="15" class="s-green f-green" stroke-width="2"/><text x="350" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">F</text><circle cx="460" cy="95" r="15" class="s-green f-green" stroke-width="2"/><text x="460" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">G</text></svg>

<h2>4. Prim in C (cost matrix, O(n^2))</h2>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 10
#define INF 9999

int cost[MAX][MAX], n;

void prim(int s) {
    int key[MAX], parent[MAX], inT[MAX];
    int i, k, u, v, total = 0;
    for (i = 0; i &lt; n; i++) { key[i] = INF; parent[i] = -1; inT[i] = 0; }
    key[s] = 0;
    for (k = 0; k &lt; n; k++) {
        u = -1;                              /* cheapest vertex not in tree */
        for (i = 0; i &lt; n; i++)
            if (!inT[i] &amp;&amp; (u == -1 || key[i] &lt; key[u])) u = i;
        inT[u] = 1;
        if (parent[u] != -1) {
            printf("edge %c-%c  weight %d\n", 'A' + parent[u], 'A' + u, key[u]);
            total += key[u];
        }
        for (v = 0; v &lt; n; v++)              /* update keys of neighbours */
            if (cost[u][v] &amp;&amp; !inT[v] &amp;&amp; cost[u][v] &lt; key[v]) {
                key[v] = cost[u][v];
                parent[v] = u;
            }
    }
    printf("MST weight = %d\n", total);
}

void add_edge(char a, char b, int w) { cost[a - 'A'][b - 'A'] = cost[b - 'A'][a - 'A'] = w; }

int main(void) {
    n = 7;
    add_edge('A', 'B', 4);  add_edge('A', 'C', 3);  add_edge('B', 'C', 6);
    add_edge('B', 'D', 5);  add_edge('C', 'D', 7);  add_edge('C', 'E', 8);
    add_edge('D', 'E', 2);  add_edge('D', 'F', 9);  add_edge('E', 'F', 10);
    add_edge('E', 'G', 11); add_edge('F', 'G', 1);
    prim(0);
    return 0;
}</code></pre>
<p>Output (edges in the order Prim adds them):</p>
<pre><code>edge A-C  weight 3
edge A-B  weight 4
edge B-D  weight 5
edge D-E  weight 2
edge D-F  weight 9
edge F-G  weight 1
MST weight = 24</code></pre>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Run Prim on the same graph starting from G. Do you get the same tree?</p>
<p class="sol">Solution</p>
<ol><li>Pick G. Keys: E = 11 (G), F = 1 (G).</li>
<li>Pick F (1), edge G-F. From F: D = 9 (F), E improves 11 → 10 (F).</li>
<li>Pick D (9), edge F-D. From D: B = 5, C = 7, E improves 10 → 2 (all parent D).</li>
<li>Pick E (2), edge D-E. From E: C stays 7 (C-E = 8). Pick B (5), edge D-B. From B: A = 4, C improves 7 → 6 (B).</li>
<li>Pick A (4), edge B-A. From A: C improves 6 → 3 (A). Pick C (3), edge A-C.</li></ol>
<p class="ans">Answer: order G, F, D, E, B, A, C, but the same six edges and the same total 24. With distinct weights the MST is unique; only the order of discovery depends on the start vertex.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">The square A-B-C-D-A has weights AB = 1, BC = 2, CD = 3, DA = 4. (a) How many spanning trees does it have? (b) Which is minimum? (c) How many spanning trees does $K_4$ have?</p>
<p class="sol">Solution</p>
<ol><li>(a) The graph is one 4-cycle. A spanning tree needs $4 - 1 = 3$ edges, i.e. drop exactly one of the 4 edges: 4 spanning trees.</li>
<li>(b) Drop the heaviest edge on the cycle, DA = 4 (cycle property). MST = AB, BC, CD, weight $1 + 2 + 3 = 6$. The other three trees weigh 7, 8, 9.</li>
<li>(c) Cayley: $n^{\,n-2} = 4^2 = 16$.</li></ol>
<p class="ans">Answer: (a) 4; (b) AB + BC + CD = 6; (c) 16.</p></div>

<div class="wex"><p class="lab">Worked example 4 (class slides)</p>
<p class="q">Edges A-C 4, A-F 8, A-E 6, C-F 5, C-B 3, C-D 1, B-D 2, E-D 6, E-G 13. Find the MST by Prim starting at A.</p>
<div class="steps">
<div class="st">Start at A. Keys: C 4 (A), E 6 (A), F 8 (A); B, D, G = ∞.</div>
<div class="st">Smallest key: C 4. Add <b>A-C 4</b>. From C: B 3 (C), D 1 (C), F improves 8 → 5 (C).</div>
<div class="st">Smallest: D 1. Add <b>C-D 1</b>. From D: B improves 3 → 2 (D); E-D is 6, not less than key[E] = 6, so E stays 6 (A).</div>
<div class="st">Smallest: B 2. Add <b>D-B 2</b>. B has no other new neighbours.</div>
<div class="st">Smallest: F 5. Add <b>C-F 5</b>.</div>
<div class="st">Smallest: E 6. Add <b>A-E 6</b> (tie with D-E 6: either edge gives the same total). From E: G 13 (E).</div>
<div class="st">Last: G 13. Add <b>E-G 13</b>. Total $4 + 1 + 2 + 5 + 6 + 13 = 31$.</div>
</div>
<svg viewBox="0 0 440 250" class="fig" role="img" aria-label="Class-slide Prim example from A: MST edges A-C 4, C-D 1, D-B 2, C-F 5, A-E 6, E-G 13 in thick green (total 31); numbers give the order in which vertices join" style="max-width:440px"><line x1="52.7" y1="103.9" x2="137.3" y2="50.1" class="s-green" stroke-width="3.5"/><rect x="88.5" y="69" width="13" height="15" rx="3" class="f-bg"/><text x="95" y="81" font-size="12" text-anchor="middle" class="t-green">4</text><line x1="54.8" y1="114.7" x2="135.2" y2="129.3" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="88.5" y="114" width="13" height="15" rx="3" class="f-bg"/><text x="95" y="126" font-size="12" text-anchor="middle" class="t-mute">8</text><line x1="50.9" y1="122.4" x2="139.1" y2="206.6" class="s-green" stroke-width="3.5"/><rect x="88.5" y="156.5" width="13" height="15" rx="3" class="f-bg"/><text x="95" y="168.5" font-size="12" text-anchor="middle" class="t-green">6</text><line x1="150" y1="57" x2="150" y2="117" class="s-green" stroke-width="3.5"/><rect x="143.5" y="79" width="13" height="15" rx="3" class="f-bg"/><text x="150" y="91" font-size="12" text-anchor="middle" class="t-green">5</text><line x1="165" y1="42" x2="275" y2="42" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="213.5" y="34" width="13" height="15" rx="3" class="f-bg"/><text x="220" y="46" font-size="12" text-anchor="middle" class="t-mute">3</text><line x1="162.6" y1="50.1" x2="277.4" y2="123.9" class="s-green" stroke-width="3.5"/><rect x="213.5" y="79" width="13" height="15" rx="3" class="f-bg"/><text x="220" y="91" font-size="12" text-anchor="middle" class="t-green">1</text><line x1="290" y1="57" x2="290" y2="117" class="s-green" stroke-width="3.5"/><rect x="283.5" y="79" width="13" height="15" rx="3" class="f-bg"/><text x="290" y="91" font-size="12" text-anchor="middle" class="t-green">2</text><line x1="162.8" y1="209.2" x2="277.2" y2="139.8" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="213.5" y="166.5" width="13" height="15" rx="3" class="f-bg"/><text x="220" y="178.5" font-size="12" text-anchor="middle" class="t-mute">6</text><line x1="165" y1="217" x2="385" y2="217" class="s-green" stroke-width="3.5"/><rect x="265" y="209" width="20" height="15" rx="3" class="f-bg"/><text x="275" y="221" font-size="12" text-anchor="middle" class="t-green">13</text><circle cx="40" cy="112" r="15" class="s-green f-green" stroke-width="2"/><text x="40" y="116.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="150" cy="42" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="46.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="290" cy="42" r="15" class="s-green f-green" stroke-width="2"/><text x="290" y="46.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="290" cy="132" r="15" class="s-green f-green" stroke-width="2"/><text x="290" y="136.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">D</text><circle cx="150" cy="132" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="136.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">F</text><circle cx="150" cy="217" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="221.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><circle cx="400" cy="217" r="15" class="s-green f-green" stroke-width="2"/><text x="400" y="221.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">G</text><text x="40" y="91" font-size="11" text-anchor="middle" class="t-green">#1</text><text x="150" y="21" font-size="11" text-anchor="middle" class="t-green">#2</text><text x="316" y="137" font-size="11" text-anchor="middle" class="t-green">#3</text><text x="316" y="47" font-size="11" text-anchor="middle" class="t-green">#4</text><text x="150" y="111" font-size="11" text-anchor="middle" class="t-green">#5</text><text x="150" y="247" font-size="11" text-anchor="middle" class="t-green">#6</text><text x="426" y="222" font-size="11" text-anchor="middle" class="t-green">#7</text></svg>
<p class="ans">Answer: MST A-C, C-D, D-B, C-F, A-E, E-G with weight 31. Because of the tie (A-E and D-E both 6) this graph has two minimum spanning trees, both of weight 31.</p></div>

<h2>5. Try it first</h2>
<p>Class-slide graph: 1-2 28, 1-6 10, 2-3 16, 2-7 14, 3-4 12, 4-5 22, 4-7 18, 5-6 25, 5-7 24. In which order does Prim from 1 add the vertices, and what is the MST weight?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>1, then 6 (edge 10), 5 (25), 4 (22), 3 (12), 2 (16), 7 (14). Note that 2 is added through 3 (16), not through its direct edge 1-2 (28). Weight $10 + 25 + 22 + 12 + 16 + 14 = 99$.</p></div></div>
<svg viewBox="0 0 420 230" class="fig" role="img" aria-label="Class-slide graph on vertices 1 to 7 with its MST in thick green: 1-6 10, 6-5 25, 5-4 22, 4-3 12, 3-2 16, 2-7 14, total 99" style="max-width:420px"><line x1="165" y1="25" x2="275" y2="25" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="210" y="17" width="20" height="15" rx="3" class="f-bg"/><text x="220" y="29" font-size="12" text-anchor="middle" class="t-mute">28</text><line x1="139.1" y1="35.3" x2="70.9" y2="99.7" class="s-green" stroke-width="3.5"/><rect x="95" y="59.5" width="20" height="15" rx="3" class="f-bg"/><text x="105" y="71.5" font-size="12" text-anchor="middle" class="t-green">10</text><line x1="300.9" y1="35.3" x2="369.1" y2="99.7" class="s-green" stroke-width="3.5"/><rect x="325" y="59.5" width="20" height="15" rx="3" class="f-bg"/><text x="335" y="71.5" font-size="12" text-anchor="middle" class="t-green">16</text><line x1="280.5" y1="36.6" x2="229.5" y2="98.4" class="s-green" stroke-width="3.5"/><rect x="245" y="59.5" width="20" height="15" rx="3" class="f-bg"/><text x="255" y="71.5" font-size="12" text-anchor="middle" class="t-green">14</text><line x1="370.8" y1="121.8" x2="319.2" y2="188.2" class="s-green" stroke-width="3.5"/><rect x="335" y="147" width="20" height="15" rx="3" class="f-bg"/><text x="345" y="159" font-size="12" text-anchor="middle" class="t-green">12</text><line x1="295" y1="200" x2="145" y2="200" class="s-green" stroke-width="3.5"/><rect x="210" y="192" width="20" height="15" rx="3" class="f-bg"/><text x="220" y="204" font-size="12" text-anchor="middle" class="t-green">22</text><line x1="299.4" y1="189.4" x2="230.6" y2="120.6" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="255" y="147" width="20" height="15" rx="3" class="f-bg"/><text x="265" y="159" font-size="12" text-anchor="middle" class="t-mute">18</text><line x1="120.8" y1="188.2" x2="69.2" y2="121.8" class="s-green" stroke-width="3.5"/><rect x="85" y="147" width="20" height="15" rx="3" class="f-bg"/><text x="95" y="159" font-size="12" text-anchor="middle" class="t-green">25</text><line x1="140.6" y1="189.4" x2="209.4" y2="120.6" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="165" y="147" width="20" height="15" rx="3" class="f-bg"/><text x="175" y="159" font-size="12" text-anchor="middle" class="t-mute">24</text><circle cx="150" cy="25" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">1</text><circle cx="290" cy="25" r="15" class="s-green f-green" stroke-width="2"/><text x="290" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">2</text><circle cx="60" cy="110" r="15" class="s-green f-green" stroke-width="2"/><text x="60" y="114.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">6</text><circle cx="220" cy="110" r="15" class="s-green f-green" stroke-width="2"/><text x="220" y="114.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">7</text><circle cx="380" cy="110" r="15" class="s-green f-green" stroke-width="2"/><text x="380" y="114.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">3</text><circle cx="130" cy="200" r="15" class="s-green f-green" stroke-width="2"/><text x="130" y="204.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">5</text><circle cx="310" cy="200" r="15" class="s-green f-green" stroke-width="2"/><text x="310" y="204.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">4</text></svg>
<p>Does Prim still work if some edge weights are negative?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>Yes. Prim (and Kruskal) only compare single edge weights, never add them along a path, so negative weights cause no trouble. Only shortest-path algorithms such as Dijkstra are affected.</p></div></div>

<div class="tw"><table><tr><th class="l"></th><th class="l">Cost matrix + linear search</th><th class="l">Adjacency lists + binary heap</th></tr>
<tr><td class="l">Find minimum key</td><td class="l">$O(n)$ each, $n$ times</td><td class="l">$O(\log n)$ each</td></tr>
<tr><td class="l">Lower a key</td><td class="l">$O(1)$</td><td class="l">$O(\log n)$, up to $e$ times</td></tr>
<tr><td class="l">Total</td><td class="l y">$O(n^2)$</td><td class="l y">$O(e \log n)$</td></tr>
<tr><td class="l">Best for</td><td class="l g">dense graphs ($e \approx n^2$)</td><td class="l g">sparse graphs ($e \approx n$)</td></tr></table></div>

<div class="box tip"><p class="t">Exam tip: the key/parent table is the marks</p>
<p>Draw the table with one column per vertex and one row per step, write each key with its parent in brackets, tick vertices as they join, and circle the minimum in each row. End with the list of edges, the total and a drawing of the tree. State $O(n^2)$ with a matrix.</p></div>
<div class="box exam"><p class="t">Past papers</p>
<p>No supplied paper covers graphs (both are CAT-1). The syllabus names Prim's algorithm explicitly; the class slides work the A-G example of worked example 4, so expect a similar graph with a full key table.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Choosing the cheapest edge anywhere in the graph at each step. That is Kruskal. Prim only looks at edges with exactly one end in the tree.</li>
<li>Forgetting to <b>lower</b> a key when a cheaper edge to the same vertex appears (D: 7 → 5 in step 3).</li>
<li>Adding an edge whose both ends are already in the tree (it would make a cycle).</li>
<li>Giving the MST with $n$ edges. It always has $n - 1$.</li>
<li>Applying Prim to a disconnected graph and expecting one tree; you get a tree of one component only (the rest keep key ∞).</li>
<li>Updating keys with path length, key[v] = key[u] + w(u, v). That is Dijkstra's rule; Prim uses only the edge weight w(u, v).</li>
<li>Writing the number of spanning trees of $K_n$ as $n(n-2)$ (as on the slide). It is $n^{\,n-2}$.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Spanning tree edges</div><div class="bk">Exactly $n - 1$; all vertices, no cycle.</div></div>
<div class="flip"><div class="fr">Cayley's formula</div><div class="bk">$K_n$ has $n^{\,n-2}$ spanning trees ($K_4$: 16).</div></div>
<div class="flip"><div class="fr">Prim's rule</div><div class="bk">Add the cheapest edge with exactly one end in the tree.</div></div>
<div class="flip"><div class="fr">Prim's key update</div><div class="bk">if w(u, v) &lt; key[v]: key[v] = w(u, v), parent[v] = u.</div></div>
<div class="flip"><div class="fr">Prim complexity</div><div class="bk">$O(n^2)$ matrix; $O(e \log n)$ heap.</div></div>
<div class="flip"><div class="fr">Cut property</div><div class="bk">The lightest edge across any cut is in some MST.</div></div>
<div class="flip"><div class="fr">Unique MST?</div><div class="bk">Yes if all weights are distinct; ties may give several.</div></div>
<div class="flip"><div class="fr">Negative weights</div><div class="bk">Fine for Prim and Kruskal (no path sums).</div></div>
</div>
`,
  quiz: [
    {q: 'A spanning tree of a connected graph with 9 vertices and 15 edges has how many edges?', o: ['15', '9', '8', '7'], a: 2, w: 'Every spanning tree has n - 1 = 8 edges, whatever the number of edges in the graph.'},
    {q: 'In Prim\'s algorithm, key[v] stores:', o: ['the shortest distance from the start to v', 'the cheapest edge weight joining v to the current tree', 'the degree of v', 'the number of the step in which v was added'], a: 1, w: 'Prim keeps the lightest single edge from v into the tree (not a path length; that is Dijkstra).'},
    {q: 'Time complexity of Prim with a cost matrix and linear search for the minimum:', o: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(e log e)'], a: 2, w: 'n iterations, each scanning n keys and one row of n entries.'},
    {q: 'If all edge weights are distinct, the minimum spanning tree is:', o: ['unique', 'not unique', 'a path', 'the same as the BFS tree'], a: 0, w: 'Distinct weights give a unique MST, so Prim from any start vertex and Kruskal all give the same tree.'},
    {q: 'How many spanning trees does K5 have?', o: ['25', '60', '125', '120'], a: 2, w: 'Cayley: n^(n-2) = 5^3 = 125.'},
    {q: 'The MST of the lesson graph (A-B 4, A-C 3, B-C 6, B-D 5, C-D 7, C-E 8, D-E 2, D-F 9, E-F 10, E-G 11, F-G 1) has weight:', o: ['21', '24', '26', '30'], a: 1, w: '3 + 4 + 5 + 2 + 9 + 1 = 24.'},
    {q: 'Prim from A on the slide graph (A-C 4, A-F 8, A-E 6, C-F 5, C-B 3, C-D 1, B-D 2, E-D 6, E-G 13) gives an MST of weight:', o: ['31', '29', '33', '35'], a: 0, w: 'A-C 4, C-D 1, D-B 2, C-F 5, A-E 6, E-G 13 = 31. 33 uses C-B 3 instead of D-B 2; 35 keeps A-F 8 instead of C-F 5.'},
    {q: 'In that slide example, the vertices join the tree in the order:', o: ['A C D B F E G', 'A C B D F E G', 'A C E F D B G', 'A C D B E F G'], a: 0, w: 'After C the keys are D 1, B 3, F 5, E 6; D (1) is next and lowers B to 2, then F 5 before E 6. The second option misses the update of B; the fourth takes E 6 before F 5.'},
    {q: 'Prim with adjacency lists and a binary heap runs in:', o: ['O(n^2)', 'O(e log n)', 'O(n + e)', 'O(e^2)'], a: 1, w: 'Each of up to e key decreases and n extract-mins costs O(log n). O(n^2) is the matrix version; O(n + e) is BFS/DFS.'},
    {q: 'The cut property says that for any split of the vertices into two groups:', o: ['the heaviest crossing edge is in the MST', 'the lightest crossing edge belongs to some MST', 'every crossing edge is in the MST', 'no crossing edge is in the MST'], a: 1, w: 'Swapping any heavier crossing tree edge for the lightest one cannot increase the total. The heaviest edge on a cycle (not across a cut) is the one excluded.'},
    {q: 'Prim from vertex 1 on the slide graph 1-2 28, 1-6 10, 2-3 16, 2-7 14, 3-4 12, 4-5 22, 4-7 18, 5-6 25, 5-7 24 adds which vertex second?', o: ['2', '6', '7', '5'], a: 1, w: 'From 1 the keys are 6 = 10 and 2 = 28, so 6 joins with edge 1-6. Vertex 2 joins much later, through 3.'},
    {q: 'The update rule that distinguishes Prim from Dijkstra is:', o: ['Prim: key[v] = w(u, v); Dijkstra: d[v] = d[u] + w(u, v)', 'Prim: key[v] = d[u] + w(u, v); Dijkstra: d[v] = w(u, v)', 'both use key[v] = w(u, v)', 'Prim uses a queue, Dijkstra a stack'], a: 0, w: 'Prim measures distance to the tree (one edge); Dijkstra measures distance from the source (a whole path). Neither uses a plain queue or stack; both use a min-priority structure.'},
    {q: 'An edge e is the unique heaviest edge on some cycle of G. Then:', o: ['e is in every MST', 'e is in no MST', 'e is in the MST only if Prim starts at one of its ends', 'e is the first edge Prim chooses'], a: 1, w: 'Cycle property: replacing e by a lighter edge of the same cycle gives a cheaper spanning tree, so no MST contains e. The start vertex does not change which edges an MST uses.'},
    {q: 'To find a maximum-weight spanning tree you can:', o: ['run Prim choosing the largest key each time (or negate all weights)', 'run Dijkstra', 'run BFS', 'it cannot be done greedily'], a: 0, w: 'The cut and cycle properties hold with the inequalities reversed, so the greedy idea still works. Dijkstra finds paths, not trees of minimum or maximum total; BFS ignores weights.'}
  ],
  exam: [
    {q: 'Explain Prim\'s algorithm for finding a minimum spanning tree. Apply it, starting at vertex 1, to the graph with edges (1,2) 4, (1,3) 1, (1,4) 8, (2,3) 5, (2,5) 3, (3,4) 7, (3,5) 9, (3,6) 6, (4,6) 2, (5,6) 10. Show the key and parent of every vertex after each step, draw the MST and give its cost. (10 marks)', m: 10, ans: String.raw`<p><b>Algorithm:</b> keep key[v] = cheapest edge from v to the tree. Start with key[1] = 0, others ∞. Repeatedly add the non-tree vertex with the smallest key (its parent edge joins the MST) and lower the keys of its non-tree neighbours if a cheaper edge is found. Stop after n vertices. $O(n^2)$ with a matrix.</p>
<div class="tw"><table><tr><th>Step</th><th>Add</th><th>Edge</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>1</td><td>1</td><td>-</td><td>4 (1)</td><td>1 (1)</td><td>8 (1)</td><td>∞</td><td>∞</td></tr>
<tr><td>2</td><td>3</td><td>1-3 1</td><td>4 (1)</td><td>✓</td><td>7 (3)</td><td>9 (3)</td><td>6 (3)</td></tr>
<tr><td>3</td><td>2</td><td>1-2 4</td><td>✓</td><td>✓</td><td>7 (3)</td><td>3 (2)</td><td>6 (3)</td></tr>
<tr><td>4</td><td>5</td><td>2-5 3</td><td>✓</td><td>✓</td><td>7 (3)</td><td>✓</td><td>6 (3)</td></tr>
<tr><td>5</td><td>6</td><td>3-6 6</td><td>✓</td><td>✓</td><td>2 (6)</td><td>✓</td><td>✓</td></tr>
<tr><td>6</td><td>4</td><td>6-4 2</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr></table></div>
<p>Notes: in step 2, key[2] stays 4 because edge 3-2 (5) is heavier; key[4] drops 8 → 7. In step 3, key[5] drops 9 → 3. In step 4, edge 5-6 (10) does not beat 6. In step 5, key[4] drops 7 → 2.</p>
<p class="ans">MST edges: 1-3 (1), 1-2 (4), 2-5 (3), 3-6 (6), 6-4 (2). Cost = 1 + 4 + 3 + 6 + 2 = 16.</p>`},
    {q: 'Write a C function for Prim\'s algorithm using a cost matrix (0 = no edge) and state its time complexity. (6 marks)', m: 6, ans: String.raw`<pre><code>#define INF 9999
void prim(int cost[][MAX], int n, int s) {
    int key[MAX], parent[MAX], inT[MAX], i, k, u, v, total = 0;
    for (i = 0; i &lt; n; i++) { key[i] = INF; parent[i] = -1; inT[i] = 0; }
    key[s] = 0;
    for (k = 0; k &lt; n; k++) {
        u = -1;
        for (i = 0; i &lt; n; i++)                 /* cheapest vertex outside */
            if (!inT[i] &amp;&amp; (u == -1 || key[i] &lt; key[u])) u = i;
        inT[u] = 1;
        if (parent[u] != -1) {
            printf("%d-%d (%d)\n", parent[u], u, key[u]);
            total += key[u];
        }
        for (v = 0; v &lt; n; v++)                 /* lower neighbour keys */
            if (cost[u][v] &amp;&amp; !inT[v] &amp;&amp; cost[u][v] &lt; key[v]) {
                key[v] = cost[u][v];
                parent[v] = u;
            }
    }
    printf("cost = %d\n", total);
}</code></pre>
<p>Outer loop n times; each iteration does two scans of n: $O(n^2)$. With adjacency lists and a binary heap it becomes $O(e \log n)$.</p>`},
    {q: 'Apply Prim\'s algorithm starting at vertex A to the graph with edges A-C 4, A-F 8, A-E 6, C-F 5, C-B 3, C-D 1, B-D 2, E-D 6, E-G 13 (class-slide example). Show the key table, draw the MST and give its weight. Is the MST unique? (8 marks)', m: 8, ans: String.raw`<div class="tw"><table><tr><th>Step</th><th>Add</th><th>Edge</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr>
<tr><td>1</td><td>A</td><td>-</td><td>∞</td><td>4 (A)</td><td>∞</td><td>6 (A)</td><td>8 (A)</td><td>∞</td></tr>
<tr><td>2</td><td>C</td><td>A-C 4</td><td>3 (C)</td><td>✓</td><td>1 (C)</td><td>6 (A)</td><td>5 (C)</td><td>∞</td></tr>
<tr><td>3</td><td>D</td><td>C-D 1</td><td>2 (D)</td><td>✓</td><td>✓</td><td>6 (A)</td><td>5 (C)</td><td>∞</td></tr>
<tr><td>4</td><td>B</td><td>D-B 2</td><td>✓</td><td>✓</td><td>✓</td><td>6 (A)</td><td>5 (C)</td><td>∞</td></tr>
<tr><td>5</td><td>F</td><td>C-F 5</td><td>✓</td><td>✓</td><td>✓</td><td>6 (A)</td><td>✓</td><td>∞</td></tr>
<tr><td>6</td><td>E</td><td>A-E 6</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>13 (E)</td></tr>
<tr><td>7</td><td>G</td><td>E-G 13</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr></table></div>
<p class="ans">MST: A-C 4, C-D 1, D-B 2, C-F 5, A-E 6, E-G 13; weight 31.</p>
<p>Not unique: at step 3 edge D-E also weighs 6, equal to key[E]. Using D-E instead of A-E gives a second MST of the same weight 31. (Distinct weights would guarantee uniqueness; here two weights tie.)</p>`},
    {q: 'Find the minimum spanning tree of the graph with edges 1-2 28, 1-6 10, 2-3 16, 2-7 14, 3-4 12, 4-5 22, 4-7 18, 5-6 25, 5-7 24 using Prim\'s algorithm from vertex 1. Show each step. (8 marks)', m: 8, ans: String.raw`<div class="tw"><table><tr><th>Step</th><th>Add</th><th>Edge</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td>1</td><td>1</td><td>-</td><td>28 (1)</td><td>∞</td><td>∞</td><td>∞</td><td>10 (1)</td><td>∞</td></tr>
<tr><td>2</td><td>6</td><td>1-6 10</td><td>28 (1)</td><td>∞</td><td>∞</td><td>25 (6)</td><td>✓</td><td>∞</td></tr>
<tr><td>3</td><td>5</td><td>6-5 25</td><td>28 (1)</td><td>∞</td><td>22 (5)</td><td>✓</td><td>✓</td><td>24 (5)</td></tr>
<tr><td>4</td><td>4</td><td>5-4 22</td><td>28 (1)</td><td>12 (4)</td><td>✓</td><td>✓</td><td>✓</td><td>18 (4)</td></tr>
<tr><td>5</td><td>3</td><td>4-3 12</td><td>16 (3)</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>18 (4)</td></tr>
<tr><td>6</td><td>2</td><td>3-2 16</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>14 (2)</td></tr>
<tr><td>7</td><td>7</td><td>2-7 14</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr></table></div>
<p class="ans">MST edges 1-6, 6-5, 5-4, 4-3, 3-2, 2-7; cost $10 + 25 + 22 + 12 + 16 + 14 = 99$. Kruskal gives the same tree (weights are distinct).</p>`},
    {q: 'Define spanning tree and minimum spanning tree. Prove that every spanning tree of a connected graph with n vertices has n − 1 edges, and find the number of spanning trees of (a) K4 and (b) a cycle with 6 vertices. (6 marks)', m: 6, ans: String.raw`<p>A <b>spanning tree</b> of a connected undirected graph G is a subgraph that contains every vertex of G and is a tree (connected and acyclic). A <b>minimum spanning tree</b> of a weighted G is a spanning tree with the least total edge weight.</p>
<p><b>n − 1 edges:</b> by induction. A tree with 1 vertex has 0 edges. A tree with $n \ge 2$ vertices has a leaf (follow a longest path: its end has degree 1). Removing the leaf and its edge leaves a tree on $n - 1$ vertices, which by induction has $n - 2$ edges; adding back gives $n - 1$.</p>
<p class="ans">(a) Cayley: $4^{4-2} = 16$. (b) Removing any one of the 6 edges of the cycle leaves a path: 6 spanning trees.</p>`},
    {q: 'Compare the two implementations of Prim\'s algorithm (cost matrix with linear search, adjacency lists with a binary heap) and state when each is preferable. How does Prim differ from Dijkstra\'s algorithm? (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l"></th><th class="l">Matrix + linear search</th><th class="l">Lists + binary heap</th></tr>
<tr><td class="l">Select minimum</td><td class="l">scan n keys: $O(n)$, n times</td><td class="l">extract-min $O(\log n)$, n times</td></tr>
<tr><td class="l">Key updates</td><td class="l">scan a row: $O(n)$ per vertex</td><td class="l">decrease-key $O(\log n)$, at most e times</td></tr>
<tr><td class="l">Total</td><td class="l">$O(n^2)$</td><td class="l">$O((n + e)\log n) = O(e \log n)$</td></tr>
<tr><td class="l">Use when</td><td class="l">dense, $e \approx n^2$</td><td class="l">sparse, $e \ll n^2$</td></tr></table></div>
<p><b>Prim vs Dijkstra:</b> the loop is the same (pick the smallest label, fix it, relax neighbours), but Prim's label is the weight of one edge to the tree, key[v] = w(u, v), while Dijkstra's is a path length from the source, d[v] = d[u] + w(u, v). Prim gives a tree of least total weight; Dijkstra gives a tree of shortest paths from one source. Prim works with negative weights; Dijkstra does not.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-18',
  mod: 4,
  title: 'Kruskal\'s algorithm and union-find',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Kruskal's algorithm builds the MST edge by edge: sort all edges by weight, then take each edge in turn unless it would close a cycle. The cycle test is done quickly with a union-find (disjoint-set) structure.</p>

<h2>1. The algorithm</h2>
<div class="box def"><p class="t">Definition: Kruskal's algorithm (1956)</p>
<p>A greedy MST algorithm that considers the edges from lightest to heaviest and accepts an edge exactly when its two ends lie in <b>different</b> trees of the forest built so far. Its input is the graph only: no start vertex.</p></div>
<div class="box formula"><p class="t">Algorithm: Kruskal</p>
<pre><code>KRUSKAL(G)
1. Make each vertex a separate tree (a forest of n single vertices).
2. Sort the edges in increasing order of weight.
3. For each edge (u, v) in that order, until n - 1 edges are accepted:
       if FIND(u) != FIND(v):     (u and v are in different trees)
           accept (u, v);  UNION(u, v)
       else
           reject (u, v)           (it would form a cycle)</code></pre>
<p><b>Time:</b> sorting $O(e \log e)$ dominates; the union-find operations are almost $O(1)$ each. Kruskal suits <b>sparse</b> graphs given as an edge list.</p></div>

<h2>2. Union-find (disjoint sets)</h2>
<p>Each tree of the forest is a set. Store a <code>parent[ ]</code> array: every set has one <b>root</b> with <code>parent[r] = r</code>, and every other vertex points towards its root.</p>
<ul>
<li><b>FIND(x):</b> follow parent pointers until reaching a root; return it. Two vertices are in the same set iff they have the same root.</li>
<li><b>UNION(a, b):</b> make one root the parent of the other: <code>parent[root_b] = root_a</code>.</li>
<li><b>Path compression:</b> during FIND, point every vertex on the path straight at the root, so later FINDs are faster.</li>
<li><b>Union by rank/size:</b> attach the smaller tree under the larger one, keeping trees shallow. With both improvements each operation is practically constant time.</li>
</ul>
<svg viewBox="0 0 470 170" class="fig" role="img" aria-label="Union-find forest: before, the set rooted at A has children B and C and the set rooted at D has child E; FIND(E) follows E to D; UNION of the roots makes D a child of A; after path compression E points directly to A" style="max-width:470px"><text x="110" y="16" font-size="12" text-anchor="middle" class="t-mute">before UNION(B, E)</text><circle cx="60" cy="50" r="14" class="s-green f-green" stroke-width="2"/><text x="60" y="54" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="30" cy="120" r="14" class="s-green f-green" stroke-width="2"/><text x="30" y="124" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="90" cy="120" r="14" class="s-green f-green" stroke-width="2"/><text x="90" y="124" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="170" cy="50" r="14" class="s-amber f-amber" stroke-width="2"/><text x="170" y="54" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">D</text><circle cx="170" cy="120" r="14" class="s-amber f-amber" stroke-width="2"/><text x="170" y="124" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">E</text><line x1="35.5" y1="107.1" x2="51.7" y2="69.3" class="s-green" stroke-width="2"/><polygon class="d-green" points="54.5,62.9 54.7,73.8 46.4,70.3"/><line x1="84.5" y1="107.1" x2="68.3" y2="69.3" class="s-green" stroke-width="2"/><polygon class="d-green" points="65.5,62.9 73.6,70.3 65.3,73.8"/><line x1="170.0" y1="106.0" x2="170.0" y2="71.0" class="s-amber" stroke-width="2"/><polygon class="d-amber" points="170.0,64.0 174.5,74.0 165.5,74.0"/><text x="110" y="160" font-size="11" text-anchor="middle" class="t-mute">roots A and D: different sets</text><text x="360" y="16" font-size="12" text-anchor="middle" class="t-mute">after union, then FIND(E)</text><circle cx="330" cy="50" r="14" class="s-green f-green" stroke-width="2"/><text x="330" y="54" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="270" cy="120" r="14" class="s-green f-green" stroke-width="2"/><text x="270" y="124" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="330" cy="120" r="14" class="s-green f-green" stroke-width="2"/><text x="330" y="124" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="390" cy="120" r="14" class="s-green f-green" stroke-width="2"/><text x="390" y="124" font-size="13" font-weight="600" text-anchor="middle" class="t-green">D</text><circle cx="440" cy="70" r="14" class="s-green f-green" stroke-width="2"/><text x="440" y="74" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><line x1="279.1" y1="109.4" x2="316.3" y2="65.9" class="s-green" stroke-width="2"/><polygon class="d-green" points="320.9,60.6 317.8,71.2 311.0,65.3"/><line x1="330.0" y1="106.0" x2="330.0" y2="71.0" class="s-green" stroke-width="2"/><polygon class="d-green" points="330.0,64.0 334.5,74.0 325.5,74.0"/><line x1="380.9" y1="109.4" x2="343.7" y2="65.9" class="s-blue" stroke-width="2"/><polygon class="d-blue" points="339.1,60.6 349.0,65.3 342.2,71.2"/><line x1="430.1" y1="79.9" x2="404.8" y2="105.2" class="s-gray" stroke-width="2" stroke-dasharray="5 3"/><polygon class="d-gray" points="399.9,110.1 403.8,99.8 410.2,106.2"/><line x1="426.2" y1="67.5" x2="350.7" y2="53.8" class="s-purple" stroke-width="2"/><polygon class="d-purple" points="343.8,52.5 354.4,49.9 352.8,58.7"/><text x="360" y="160" font-size="11" text-anchor="middle" class="t-blue">parent[D] = A (roots linked)</text><text x="410" y="36" font-size="11" text-anchor="middle" class="t-purple">compressed</text></svg>
<div class="box formula"><p class="t">Union-find in a few lines of C</p>
<pre><code>int parent[MAX];
int find(int x) {                       /* with path compression */
    if (parent[x] != x) parent[x] = find(parent[x]);
    return parent[x];
}
int union_sets(int a, int b) {          /* 0 if already joined: a cycle */
    int ra = find(a), rb = find(b);
    if (ra == rb) return 0;
    parent[rb] = ra;                    /* link ROOTS, never a and b */
    return 1;
}</code></pre>
<p>With union by size the height of every tree stays at most $\log_2 n$, so FIND is $O(\log n)$ even without compression.</p></div>
<div class="box danger"><p class="t">Slide check: Kruskal has no source vertex and no visited[ ] test</p>
<p>The class slide lists "a source vertex S" among Kruskal's inputs and tests for a cycle by checking whether both ends of an edge are already visited. Both are wrong. Kruskal starts from the whole edge list, not a vertex. And "both ends visited" is not "both ends in the same tree": with edges A-B 1, C-D 2, B-C 3, after the first two edges all four vertices are visited, yet B-C joins two different trees and must be accepted. The visited test would reject it and leave no spanning tree. Use FIND(u) ≠ FIND(v).</p></div>

<h2>3. Kruskal on the running example</h2>
<svg viewBox="0 0 490 190" class="fig" role="img" aria-label="Running example (same as lesson 4.17): A-B 4, A-C 3, B-C 6, B-D 5, C-D 7, C-E 8, D-E 2, D-F 9, E-F 10, E-G 11, F-G 1" style="max-width:490px"><line x1="42.3" y1="86.4" x2="117.7" y2="33.6" class="s-blue" stroke-width="1.6"/><rect x="73.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="64" font-size="12" text-anchor="middle" class="t-blue">4</text><line x1="42.3" y1="103.6" x2="117.7" y2="156.4" class="s-blue" stroke-width="1.6"/><rect x="73.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="134" font-size="12" text-anchor="middle" class="t-blue">3</text><line x1="130" y1="40" x2="130" y2="150" class="s-blue" stroke-width="1.6"/><rect x="123.5" y="87" width="13" height="15" rx="3" class="f-bg"/><text x="130" y="99" font-size="12" text-anchor="middle" class="t-blue">6</text><line x1="142.7" y1="33.1" x2="227.3" y2="86.9" class="s-blue" stroke-width="1.6"/><rect x="178.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="64" font-size="12" text-anchor="middle" class="t-blue">5</text><line x1="142.7" y1="156.9" x2="227.3" y2="103.1" class="s-blue" stroke-width="1.6"/><rect x="178.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="134" font-size="12" text-anchor="middle" class="t-blue">7</text><line x1="145" y1="165" x2="335" y2="165" class="s-blue" stroke-width="1.6"/><rect x="233.5" y="157" width="13" height="15" rx="3" class="f-bg"/><text x="240" y="169" font-size="12" text-anchor="middle" class="t-blue">8</text><line x1="252.7" y1="103.1" x2="337.3" y2="156.9" class="s-blue" stroke-width="1.6"/><rect x="288.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="134" font-size="12" text-anchor="middle" class="t-blue">2</text><line x1="252.7" y1="86.9" x2="337.3" y2="33.1" class="s-blue" stroke-width="1.6"/><rect x="288.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="64" font-size="12" text-anchor="middle" class="t-blue">9</text><line x1="350" y1="150" x2="350" y2="40" class="s-blue" stroke-width="1.6"/><rect x="340" y="87" width="20" height="15" rx="3" class="f-bg"/><text x="350" y="99" font-size="12" text-anchor="middle" class="t-blue">10</text><line x1="362.7" y1="156.9" x2="447.3" y2="103.1" class="s-blue" stroke-width="1.6"/><rect x="395" y="122" width="20" height="15" rx="3" class="f-bg"/><text x="405" y="134" font-size="12" text-anchor="middle" class="t-blue">11</text><line x1="362.7" y1="33.1" x2="447.3" y2="86.9" class="s-blue" stroke-width="1.6"/><rect x="398.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="405" y="64" font-size="12" text-anchor="middle" class="t-blue">1</text><circle cx="30" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="30" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">A</text><circle cx="130" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="130" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">B</text><circle cx="130" cy="165" r="15" class="s-blue f-blue" stroke-width="2"/><text x="130" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">C</text><circle cx="240" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="240" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">D</text><circle cx="350" cy="165" r="15" class="s-blue f-blue" stroke-width="2"/><text x="350" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">E</text><circle cx="350" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="350" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">F</text><circle cx="460" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="460" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">G</text></svg>
<svg viewBox="0 0 490 205" class="fig" role="img" aria-label="Kruskal after five edges: accepted edges thick and coloured by component ({A, B, C} green, {D, E} amber, {F, G} purple); next B-D 5 joins green and amber; rejected edges none yet; unexamined edges dashed gray" style="max-width:490px"><line x1="42.3" y1="86.4" x2="117.7" y2="33.6" class="s-green" stroke-width="3.5"/><rect x="73.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="64" font-size="12" text-anchor="middle" class="t-green">4</text><line x1="42.3" y1="103.6" x2="117.7" y2="156.4" class="s-green" stroke-width="3.5"/><rect x="73.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="80" y="134" font-size="12" text-anchor="middle" class="t-green">3</text><line x1="130" y1="40" x2="130" y2="150" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="123.5" y="87" width="13" height="15" rx="3" class="f-bg"/><text x="130" y="99" font-size="12" text-anchor="middle" class="t-mute">6</text><line x1="142.7" y1="33.1" x2="227.3" y2="86.9" class="s-blue" stroke-width="1.6" stroke-dasharray="2 4"/><rect x="178.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="64" font-size="12" text-anchor="middle" class="t-blue">5</text><line x1="142.7" y1="156.9" x2="227.3" y2="103.1" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="178.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="185" y="134" font-size="12" text-anchor="middle" class="t-mute">7</text><line x1="145" y1="165" x2="335" y2="165" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="233.5" y="157" width="13" height="15" rx="3" class="f-bg"/><text x="240" y="169" font-size="12" text-anchor="middle" class="t-mute">8</text><line x1="252.7" y1="103.1" x2="337.3" y2="156.9" class="s-amber" stroke-width="3.5"/><rect x="288.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="134" font-size="12" text-anchor="middle" class="t-amber">2</text><line x1="252.7" y1="86.9" x2="337.3" y2="33.1" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="288.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="295" y="64" font-size="12" text-anchor="middle" class="t-mute">9</text><line x1="350" y1="150" x2="350" y2="40" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="340" y="87" width="20" height="15" rx="3" class="f-bg"/><text x="350" y="99" font-size="12" text-anchor="middle" class="t-mute">10</text><line x1="362.7" y1="156.9" x2="447.3" y2="103.1" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="395" y="122" width="20" height="15" rx="3" class="f-bg"/><text x="405" y="134" font-size="12" text-anchor="middle" class="t-mute">11</text><line x1="362.7" y1="33.1" x2="447.3" y2="86.9" class="s-purple" stroke-width="3.5"/><rect x="398.5" y="52" width="13" height="15" rx="3" class="f-bg"/><text x="405" y="64" font-size="12" text-anchor="middle" class="t-purple">1</text><circle cx="30" cy="95" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="130" cy="25" r="15" class="s-green f-green" stroke-width="2"/><text x="130" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="130" cy="165" r="15" class="s-green f-green" stroke-width="2"/><text x="130" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="240" cy="95" r="15" class="s-amber f-amber" stroke-width="2"/><text x="240" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">D</text><circle cx="350" cy="165" r="15" class="s-amber f-amber" stroke-width="2"/><text x="350" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-amber">E</text><circle cx="350" cy="25" r="15" class="s-purple f-purple" stroke-width="2"/><text x="350" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">F</text><circle cx="460" cy="95" r="15" class="s-purple f-purple" stroke-width="2"/><text x="460" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-purple">G</text><text x="245" y="200" font-size="11" text-anchor="middle" class="t-mute">after FG 1, DE 2, AC 3, AB 4: a forest of three trees</text></svg>
<p>Halfway through, the accepted edges form a forest of three trees (coloured by component). The next edge, B-D 5 (blue dotted), joins the green and amber trees, so it is accepted even though both its ends already have edges.</p>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Find the MST of the graph above with Kruskal's algorithm. Show the sorted edge list, the decision for each edge and the sets after each step.</p>
<p class="sol">Solution</p>
<ol><li>Sorted: FG 1, DE 2, AC 3, AB 4, BD 5, BC 6, CD 7, CE 8, DF 9, EF 10, EG 11.</li>
<li>FG: F and G in different sets, accept. DE: accept. AC: accept. AB: B is alone, accept.</li>
<li>BD: B is in {A, B, C}, D in {D, E}: accept; sets merge.</li>
<li>BC, CD, CE: both ends already in {A, B, C, D, E}: reject (each would close a cycle).</li>
<li>DF: {A, ..., E} and {F, G} differ: accept. Now 6 = n − 1 edges: stop. EF and EG are never examined.</li></ol>
<div class="tw"><table>
<tr><th>Edge</th><th>w</th><th>Decision</th><th class="l">Sets after the step</th></tr>
<tr><td>F-G</td><td>1</td><td>accept</td><td class="l">{A} {B} {C} {D} {E} {F, G}</td></tr>
<tr><td>D-E</td><td>2</td><td>accept</td><td class="l">{A} {B} {C} {D, E} {F, G}</td></tr>
<tr><td>A-C</td><td>3</td><td>accept</td><td class="l">{A, C} {B} {D, E} {F, G}</td></tr>
<tr><td>A-B</td><td>4</td><td>accept</td><td class="l">{A, B, C} {D, E} {F, G}</td></tr>
<tr><td>B-D</td><td>5</td><td>accept</td><td class="l">{A, B, C, D, E} {F, G}</td></tr>
<tr><td>B-C</td><td>6</td><td>reject (cycle A-B-C)</td><td class="l">unchanged</td></tr>
<tr><td>C-D</td><td>7</td><td>reject (cycle A-C-D-B)</td><td class="l">unchanged</td></tr>
<tr><td>C-E</td><td>8</td><td>reject</td><td class="l">unchanged</td></tr>
<tr><td>D-F</td><td>9</td><td>accept (6th edge)</td><td class="l">{A, B, C, D, E, F, G}</td></tr>
<tr><td>E-F, E-G</td><td>10, 11</td><td>not needed</td><td class="l">-</td></tr>
</table></div>
<p class="ans">Answer: MST = FG 1, DE 2, AC 3, AB 4, BD 5, DF 9; weight 24. Same tree as Prim (lesson 4.17), as it must be with distinct weights.</p></div>

<h2>4. Kruskal in C</h2>
<pre><code>#include &lt;stdio.h&gt;
#define MAXE 20

struct edge { int u, v, w; };

struct edge e[MAXE];
int parent[10], ne, n;

int find(int x) {                     /* root of x's set (with path compression) */
    if (parent[x] != x)
        parent[x] = find(parent[x]);
    return parent[x];
}

void sort_edges(void) {               /* insertion sort by weight */
    int i, j;
    struct edge t;
    for (i = 1; i &lt; ne; i++) {
        t = e[i];
        for (j = i - 1; j &gt;= 0 &amp;&amp; e[j].w &gt; t.w; j--) e[j + 1] = e[j];
        e[j + 1] = t;
    }
}

void kruskal(void) {
    int i, ru, rv, count = 0, total = 0;
    for (i = 0; i &lt; n; i++) parent[i] = i;     /* n single-vertex trees */
    sort_edges();
    for (i = 0; i &lt; ne &amp;&amp; count &lt; n - 1; i++) {
        ru = find(e[i].u);
        rv = find(e[i].v);
        if (ru != rv) {                        /* different trees: accept */
            parent[rv] = ru;                   /* union */
            count++;
            total += e[i].w;
            printf("accept %c-%c (%d)\n", 'A' + e[i].u, 'A' + e[i].v, e[i].w);
        } else
            printf("reject %c-%c (%d): makes a cycle\n", 'A' + e[i].u, 'A' + e[i].v, e[i].w);
    }
    printf("MST weight = %d\n", total);
}

void add(char a, char b, int w) { e[ne].u = a - 'A'; e[ne].v = b - 'A'; e[ne].w = w; ne++; }

int main(void) {
    n = 7;
    add('A', 'B', 4);  add('A', 'C', 3);  add('B', 'C', 6);  add('B', 'D', 5);
    add('C', 'D', 7);  add('C', 'E', 8);  add('D', 'E', 2);  add('D', 'F', 9);
    add('E', 'F', 10); add('E', 'G', 11); add('F', 'G', 1);
    kruskal();
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>accept F-G (1)
accept D-E (2)
accept A-C (3)
accept A-B (4)
accept B-D (5)
reject B-C (6): makes a cycle
reject C-D (7): makes a cycle
reject C-E (8): makes a cycle
accept D-F (9)
MST weight = 24</code></pre>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Trace the parent[ ] array of the C program (A..G = 0..6, union sets <code>parent[root of v] = root of u</code>, FIND with path compression) through the run above.</p>
<p class="sol">Solution</p>
<ol><li>Start: parent = A B C D E F G (each its own root).</li>
<li>FG: roots F, G; parent[G] = F. Array: A B C D E F F.</li>
<li>DE: parent[E] = D: A B C D D F F. AC: parent[C] = A: A B A D D F F. AB: parent[B] = A: A A A D D F F.</li>
<li>BD: find(B) = A, find(D) = D, so parent[D] = A: A A A A D F F. (E still points to D.)</li>
<li>BC: roots A, A: reject. CD: roots A, A: reject. CE: find(E) goes E → D → A, root A: reject; path compression sets parent[E] = A: A A A A A F F.</li>
<li>DF: roots A and F differ: parent[F] = A. Final: A A A A A A F (G reaches A through F).</li></ol>
<p class="ans">Answer: final parent array A A A A A A F; one set with root A. Rejected edges are exactly those whose two ends had the same root.</p></div>

<div class="tool"><p class="tt">MST stepper <span>pick Prim (with a start vertex) or Kruskal, then press Next step; green = in the MST (dashed = just added; green vertices are in Prim's tree), red dashed = just rejected, red dotted = rejected earlier</span></p>
<div class="row"><label>Algorithm <select data-x="al"><option value="k">Kruskal</option><option value="p">Prim</option></select></label> <label>Prim start <select data-x="st"><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></label></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Run to end</button><button class="btn" data-x="rs">Reset</button></div>
<div class="out" data-x="pic"></div>
<div class="out" data-x="log"></div>
</div>

<div class="wex"><p class="lab">Worked example 4 (class slides, example 1)</p>
<p class="q">Edges A-B 3, B-C 5, A-F 7, A-E 4, B-F 8, C-F 6, C-D 4, F-D 8, F-E 5, E-D 2. Find the MST by Kruskal's algorithm.</p>
<p>Sorted: E-D 2, A-B 3, A-E 4, C-D 4, B-C 5, F-E 5, C-F 6, A-F 7, B-F 8, F-D 8. Six vertices, so stop at 5 edges.</p>
<div class="steps">
<div class="st">E-D 2: different trees, <b>accept</b>. Sets {D, E} {A} {B} {C} {F}.</div>
<div class="st">A-B 3: <b>accept</b>. Sets {A, B} {D, E} {C} {F}.</div>
<div class="st">A-E 4: A in {A, B}, E in {D, E}: <b>accept</b>. Sets {A, B, D, E} {C} {F}.</div>
<div class="st">C-D 4: C alone: <b>accept</b>. Sets {A, B, C, D, E} {F}.</div>
<div class="st">B-C 5: B and C in the same set, <b>reject</b> (cycle B-A-E-D-C-B).</div>
<div class="st">F-E 5: F alone: <b>accept</b>. 5 = n − 1 edges: stop. Total $2 + 3 + 4 + 4 + 5 = 18$.</div>
</div>
<svg viewBox="0 0 350 250" class="fig" role="img" aria-label="Class-slide Kruskal example 1: MST edges E-D 2, A-B 3, A-E 4, C-D 4, F-E 5 in thick green (total 18); B-C 5 rejected (red dotted); other edges dashed gray" style="max-width:350px"><line x1="85" y1="40" x2="215" y2="40" class="s-green" stroke-width="3.5"/><rect x="143.5" y="32" width="13" height="15" rx="3" class="f-bg"/><text x="150" y="44" font-size="12" text-anchor="middle" class="t-green">3</text><line x1="240" y1="51.2" x2="300" y2="118.8" class="s-red" stroke-width="1.6" stroke-dasharray="2 4"/><rect x="263.5" y="77" width="13" height="15" rx="3" class="f-bg"/><text x="270" y="89" font-size="12" text-anchor="middle" class="t-red">5</text><line x1="80" y1="51.2" x2="140" y2="118.8" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="103.5" y="77" width="13" height="15" rx="3" class="f-bg"/><text x="110" y="89" font-size="12" text-anchor="middle" class="t-mute">7</text><line x1="70" y1="55" x2="70" y2="205" class="s-green" stroke-width="3.5"/><rect x="63.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="70" y="134" font-size="12" text-anchor="middle" class="t-green">4</text><line x1="220" y1="51.2" x2="160" y2="118.8" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="183.5" y="77" width="13" height="15" rx="3" class="f-bg"/><text x="190" y="89" font-size="12" text-anchor="middle" class="t-mute">8</text><line x1="295" y1="130" x2="165" y2="130" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="223.5" y="122" width="13" height="15" rx="3" class="f-bg"/><text x="230" y="134" font-size="12" text-anchor="middle" class="t-mute">6</text><line x1="300" y1="141.2" x2="240" y2="208.8" class="s-green" stroke-width="3.5"/><rect x="263.5" y="167" width="13" height="15" rx="3" class="f-bg"/><text x="270" y="179" font-size="12" text-anchor="middle" class="t-green">4</text><line x1="160" y1="141.2" x2="220" y2="208.8" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="183.5" y="167" width="13" height="15" rx="3" class="f-bg"/><text x="190" y="179" font-size="12" text-anchor="middle" class="t-mute">8</text><line x1="140" y1="141.2" x2="80" y2="208.8" class="s-green" stroke-width="3.5"/><rect x="103.5" y="167" width="13" height="15" rx="3" class="f-bg"/><text x="110" y="179" font-size="12" text-anchor="middle" class="t-green">5</text><line x1="85" y1="220" x2="215" y2="220" class="s-green" stroke-width="3.5"/><rect x="143.5" y="212" width="13" height="15" rx="3" class="f-bg"/><text x="150" y="224" font-size="12" text-anchor="middle" class="t-green">2</text><circle cx="70" cy="40" r="15" class="s-green f-green" stroke-width="2"/><text x="70" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="230" cy="40" r="15" class="s-green f-green" stroke-width="2"/><text x="230" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="310" cy="130" r="15" class="s-green f-green" stroke-width="2"/><text x="310" y="134.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="230" cy="220" r="15" class="s-green f-green" stroke-width="2"/><text x="230" y="224.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">D</text><circle cx="70" cy="220" r="15" class="s-green f-green" stroke-width="2"/><text x="70" y="224.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><circle cx="150" cy="130" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="134.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">F</text></svg>
<p class="ans">Answer: MST E-D, A-B, A-E, C-D, F-E with weight 18 (as on the slide). The ties (A-E/C-D at 4, B-C/F-E at 5) do not change the tree here.</p></div>

<div class="wex"><p class="lab">Worked example 5 (class slides, example 2)</p>
<p class="q">Edges 1-2 28, 1-6 10, 2-3 16, 2-7 14, 3-4 12, 4-5 22, 4-7 18, 5-6 25, 5-7 24. Apply Kruskal's algorithm.</p>
<div class="tw"><table><tr><th>Edge</th><th>w</th><th>Decision</th><th class="l">Sets after the step</th></tr>
<tr><td>1-6</td><td>10</td><td class="g">accept</td><td class="l">{1, 6}</td></tr>
<tr><td>3-4</td><td>12</td><td class="g">accept</td><td class="l">{1, 6} {3, 4}</td></tr>
<tr><td>2-7</td><td>14</td><td class="g">accept</td><td class="l">{1, 6} {3, 4} {2, 7}</td></tr>
<tr><td>2-3</td><td>16</td><td class="g">accept</td><td class="l">{1, 6} {2, 3, 4, 7}</td></tr>
<tr><td>4-7</td><td>18</td><td class="r">reject (same set)</td><td class="l">unchanged</td></tr>
<tr><td>4-5</td><td>22</td><td class="g">accept</td><td class="l">{1, 6} {2, 3, 4, 5, 7}</td></tr>
<tr><td>5-7</td><td>24</td><td class="r">reject (same set)</td><td class="l">unchanged</td></tr>
<tr><td>5-6</td><td>25</td><td class="g">accept (6th edge)</td><td class="l">{1, 2, 3, 4, 5, 6, 7}</td></tr>
<tr><td>1-2</td><td>28</td><td class="y">not examined</td><td class="l">-</td></tr></table></div>
<svg viewBox="0 0 420 230" class="fig" role="img" aria-label="Class-slide Kruskal example 2: accepted edges in thick green with acceptance order: 1-6 10 first, 3-4 12, 2-7 14, 2-3 16, 4-5 22, 5-6 25; rejected 4-7 18 and 5-7 24 red dotted; 1-2 28 never examined; total 99" style="max-width:420px"><line x1="165" y1="25" x2="275" y2="25" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><rect x="210" y="17" width="20" height="15" rx="3" class="f-bg"/><text x="220" y="29" font-size="12" text-anchor="middle" class="t-mute">28</text><line x1="139.1" y1="35.3" x2="70.9" y2="99.7" class="s-green" stroke-width="3.5"/><rect x="77.5" y="59.5" width="55" height="15" rx="3" class="f-bg"/><text x="105" y="71.5" font-size="12" text-anchor="middle" class="t-green">10 · #1</text><line x1="300.9" y1="35.3" x2="369.1" y2="99.7" class="s-green" stroke-width="3.5"/><rect x="307.5" y="59.5" width="55" height="15" rx="3" class="f-bg"/><text x="335" y="71.5" font-size="12" text-anchor="middle" class="t-green">16 · #4</text><line x1="280.5" y1="36.6" x2="229.5" y2="98.4" class="s-green" stroke-width="3.5"/><rect x="227.5" y="59.5" width="55" height="15" rx="3" class="f-bg"/><text x="255" y="71.5" font-size="12" text-anchor="middle" class="t-green">14 · #3</text><line x1="370.8" y1="121.8" x2="319.2" y2="188.2" class="s-green" stroke-width="3.5"/><rect x="317.5" y="147" width="55" height="15" rx="3" class="f-bg"/><text x="345" y="159" font-size="12" text-anchor="middle" class="t-green">12 · #2</text><line x1="295" y1="200" x2="145" y2="200" class="s-green" stroke-width="3.5"/><rect x="192.5" y="192" width="55" height="15" rx="3" class="f-bg"/><text x="220" y="204" font-size="12" text-anchor="middle" class="t-green">22 · #5</text><line x1="299.4" y1="189.4" x2="230.6" y2="120.6" class="s-red" stroke-width="1.6" stroke-dasharray="2 4"/><rect x="255" y="147" width="20" height="15" rx="3" class="f-bg"/><text x="265" y="159" font-size="12" text-anchor="middle" class="t-red">18</text><line x1="120.8" y1="188.2" x2="69.2" y2="121.8" class="s-green" stroke-width="3.5"/><rect x="67.5" y="147" width="55" height="15" rx="3" class="f-bg"/><text x="95" y="159" font-size="12" text-anchor="middle" class="t-green">25 · #6</text><line x1="140.6" y1="189.4" x2="209.4" y2="120.6" class="s-red" stroke-width="1.6" stroke-dasharray="2 4"/><rect x="165" y="147" width="20" height="15" rx="3" class="f-bg"/><text x="175" y="159" font-size="12" text-anchor="middle" class="t-red">24</text><circle cx="150" cy="25" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">1</text><circle cx="290" cy="25" r="15" class="s-green f-green" stroke-width="2"/><text x="290" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">2</text><circle cx="60" cy="110" r="15" class="s-green f-green" stroke-width="2"/><text x="60" y="114.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">6</text><circle cx="220" cy="110" r="15" class="s-green f-green" stroke-width="2"/><text x="220" y="114.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">7</text><circle cx="380" cy="110" r="15" class="s-green f-green" stroke-width="2"/><text x="380" y="114.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">3</text><circle cx="130" cy="200" r="15" class="s-green f-green" stroke-width="2"/><text x="130" y="204.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">5</text><circle cx="310" cy="200" r="15" class="s-green f-green" stroke-width="2"/><text x="310" y="204.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">4</text></svg>
<p class="ans">Answer: weight 99, the same tree Prim builds from vertex 1 (lesson 4.17), but in a different order: Kruskal's partial result is a forest ({1, 6} stays apart until the last edge), Prim's is always one tree.</p></div>

<h2>5. Prim versus Kruskal</h2>
<div class="tw"><table>
<tr><th class="l"></th><th class="l">Prim</th><th class="l">Kruskal</th></tr>
<tr><td class="l">Grows</td><td class="l b">one tree, from a start vertex</td><td class="l p">a forest that merges into one tree</td></tr>
<tr><td class="l">Chooses</td><td class="l">cheapest edge leaving the tree</td><td class="l">cheapest remaining edge that makes no cycle</td></tr>
<tr><td class="l">Needs</td><td class="l">key[ ], parent[ ], (priority queue)</td><td class="l">sorted edge list, union-find</td></tr>
<tr><td class="l">Time</td><td class="l">$O(n^2)$ matrix; $O(e \log n)$ heap</td><td class="l">$O(e \log e)$</td></tr>
<tr><td class="l">Best for</td><td class="l g">dense graphs</td><td class="l g">sparse graphs</td></tr>
<tr><td class="l">Partial result is</td><td class="l">always a single tree</td><td class="l">a forest (may be disconnected)</td></tr>
<tr><td class="l">Disconnected graph</td><td class="l">spans one component</td><td class="l">gives a minimum spanning forest</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Edges: P-Q 2, P-R 2, Q-R 2, R-S 1. Find all MSTs (weights are not distinct).</p>
<p class="sol">Solution</p>
<ol><li>R-S (1) is the lightest edge: always accepted.</li>
<li>The three weight-2 edges form the triangle P-Q-R. Any two of them connect P, Q, R; the third would close the cycle.</li>
<li>So there are 3 choices, each of weight $1 + 2 + 2 = 5$.</li></ol>
<p class="ans">Answer: three MSTs, {RS, PQ, PR}, {RS, PQ, QR}, {RS, PR, QR}, all of weight 5. With ties the MST weight is unique but the tree may not be; Kruskal's choice depends on how the sort breaks ties.</p></div>

<h2>6. Try it first</h2>
<p>A graph has 10 vertices in 3 connected components. How many edges does Kruskal accept?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>$n - c = 10 - 3 = 7$. Kruskal never stops early (it never reaches $n - 1 = 9$), so it scans every edge and returns a minimum spanning <b>forest</b>: one tree per component.</p></div></div>
<p>Union by size on 0..7: union(0,1), union(2,3), union(0,2), union(4,5), union(6,7), union(4,6), union(0,4); on a tie the second root goes under the first. Give the final parent array.</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>parent = [0, 0, 0, 2, 0, 4, 4, 6]. Root 0; vertex 7 is deepest (7 → 6 → 4 → 0), height $3 = \log_2 8$.</p></div></div>

<div class="box tip"><p class="t">Exam tip: a four-column table</p>
<p>Edge | weight | accept or reject (with "same set" as the reason) | sets after the step. Write the sorted list first, say "stop at n − 1 edges", then give the edge list, the total and a drawing. A sentence on why Kruskal is correct (cut and cycle properties) earns the explanation mark.</p></div>
<div class="box exam"><p class="t">Past papers</p>
<p>No supplied paper covers graphs (both are CAT-1). The syllabus names Kruskal's algorithm; the class slides work the two examples above (weights 18 and 99), and "Prim versus Kruskal" is a common short question.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Rejecting an edge just because both its ends have already been "touched". Reject only if they are in the <b>same</b> set. (In step BD above, both B and D had edges already, but in different sets.)</li>
<li>Continuing after $n - 1$ edges are accepted (harmless, but wastes time and confuses tables). Write "stop: n − 1 edges".</li>
<li>Doing UNION on the vertices instead of their roots: <code>parent[v] = u</code> can split a tree. Always link roots.</li>
<li>Not sorting first, or sorting in decreasing order.</li>
<li>Saying Kruskal works on directed graphs. Both MST algorithms are for undirected graphs.</li>
<li>Following the slide: giving Kruskal a source vertex, or rejecting an edge because both ends are "visited". Test FIND(u) = FIND(v).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Kruskal's rule</div><div class="bk">Lightest remaining edge whose ends are in different trees.</div></div>
<div class="flip"><div class="fr">Reject when</div><div class="bk">FIND(u) = FIND(v): the edge would close a cycle.</div></div>
<div class="flip"><div class="fr">Kruskal time</div><div class="bk">$O(e \log e)$, dominated by sorting.</div></div>
<div class="flip"><div class="fr">Stop when</div><div class="bk">$n - 1$ edges accepted (or the list ends: a forest).</div></div>
<div class="flip"><div class="fr">FIND</div><div class="bk">Follow parent[ ] to the root; compress the path.</div></div>
<div class="flip"><div class="fr">UNION</div><div class="bk">Link the two ROOTS; smaller tree under larger.</div></div>
<div class="flip"><div class="fr">Slide graphs</div><div class="bk">Example 1: MST 18. Example 2: MST 99.</div></div>
<div class="flip"><div class="fr">Prim or Kruskal?</div><div class="bk">Dense/matrix: Prim $O(n^2)$. Sparse/edge list: Kruskal.</div></div>
</div>
`,
  quiz: [
    {q: 'Kruskal\'s algorithm rejects an edge (u, v) when:', o: ['u or v is already in the tree', 'u and v are already in the same component', 'its weight is larger than the previous edge', 'u has degree 2'], a: 1, w: 'Same component means a path u...v already exists, so the edge would close a cycle.'},
    {q: 'The dominant cost of Kruskal\'s algorithm is:', o: ['union-find, O(n^2)', 'sorting the edges, O(e log e)', 'BFS, O(n + e)', 'building a matrix, O(n^2)'], a: 1, w: 'With path compression and union by rank, the union-find part is nearly linear.'},
    {q: 'In union-find, FIND(x) returns:', o: ['the parent of x', 'the root (representative) of the set containing x', 'the size of the set', 'the number of sets'], a: 1, w: 'Two vertices are in the same set iff FIND gives the same root.'},
    {q: 'Path compression means:', o: ['deleting long edges', 'making every vertex on a FIND path point directly to the root', 'storing the path in a stack', 'merging the two smallest sets'], a: 1, w: 'It flattens the tree so that later FINDs are almost O(1).'},
    {q: 'For a dense graph given as a cost matrix, which MST algorithm is usually preferred?', o: ['Kruskal', 'Prim (O(n^2) version)', 'Dijkstra', 'BFS'], a: 1, w: 'Kruskal would sort about n^2/2 edges; Prim\'s matrix version is O(n^2) without sorting.'},
    {q: 'At an intermediate stage, the edges chosen by Kruskal always form:', o: ['a single tree', 'a forest (no cycles, possibly several trees)', 'a cycle', 'a path'], a: 1, w: 'Kruskal adds the globally cheapest safe edge, which may join two separate small trees.'},
    {q: 'Kruskal on the slide graph A-B 3, B-C 5, A-F 7, A-E 4, B-F 8, C-F 6, C-D 4, F-D 8, F-E 5, E-D 2 gives an MST of weight:', o: ['18', '19', '20', '23'], a: 0, w: 'E-D 2 + A-B 3 + A-E 4 + C-D 4 + F-E 5 = 18. 19 would use B-C 5 in place of C-D 4; 20 uses C-F 6 in place of F-E 5.'},
    {q: 'In that example, the first edge Kruskal rejects is:', o: ['C-D 4', 'B-C 5', 'F-E 5', 'C-F 6'], a: 1, w: 'After E-D, A-B, A-E, C-D, vertices A, B, C, D, E are one set, so B-C closes a cycle. C-D and F-E are accepted; C-F is never examined because 5 edges are reached first.'},
    {q: 'For the slide graph 1-2 28, 1-6 10, 2-3 16, 2-7 14, 3-4 12, 4-5 22, 4-7 18, 5-6 25, 5-7 24, which edges does Kruskal reject?', o: ['4-7 and 5-7', '1-2 only', '4-5 and 5-6', 'none'], a: 0, w: '4-7 (18) and 5-7 (24) both have ends already in {2, 3, 4, 7} or {2, 3, 4, 5, 7}. 1-2 is never examined (stop after 5-6); 4-5 and 5-6 are accepted.'},
    {q: 'The class slide tests "both ends already visited" to reject an edge in Kruskal. On edges A-B 1, C-D 2, B-C 3 this test:', o: ['works correctly', 'wrongly rejects B-C, leaving no spanning tree', 'wrongly accepts a cycle', 'needs a source vertex'], a: 1, w: 'After A-B and C-D every vertex is visited, but B-C joins two different trees. Only the same-set test is correct; Kruskal has no source vertex.'},
    {q: 'Kruskal on a graph with 12 vertices and 4 connected components accepts:', o: ['11 edges', '8 edges', '4 edges', '12 edges'], a: 1, w: 'A spanning forest has n − c = 12 − 4 = 8 edges. 11 would need a connected graph.'},
    {q: 'With union by size, the height of any union-find tree on n elements is at most:', o: ['n − 1', 'log2 n', '1', 'sqrt(n)'], a: 1, w: 'An element moves one level deeper only when its tree at least doubles in size, which can happen at most log2 n times. n − 1 is the worst case without union by size.'},
    {q: 'UNION is implemented as parent[b] = a (linking the vertices, not the roots). The danger is:', o: ['it is slower', 'b\'s old tree can be cut off from its root, corrupting the sets', 'it creates a cycle in the graph', 'nothing'], a: 1, w: 'If b is not a root, re-pointing it detaches b from its own set and may leave b\'s former root as a separate set. Always do parent[FIND(b)] = FIND(a).'},
    {q: 'Kruskal\'s algorithm is correct because of:', o: ['the cut and cycle properties of MSTs', 'the triangle inequality', 'BFS levels', 'topological order'], a: 0, w: 'Each accepted edge is the lightest across the cut between its two trees; each rejected edge is the heaviest on the cycle it would close. The others are unrelated to MSTs.'}
  ],
  exam: [
    {q: 'Find the minimum spanning tree of the graph with edges (1,2) 4, (1,3) 1, (1,4) 8, (2,3) 5, (2,5) 3, (3,4) 7, (3,5) 9, (3,6) 6, (4,6) 2, (5,6) 10 using Kruskal\'s algorithm. Show the sorted edges, the accept/reject decision with reason and the components after each step. Compare the result with Prim\'s algorithm. (10 marks)', m: 10, ans: String.raw`<p>Sorted: 1-3 (1), 4-6 (2), 2-5 (3), 1-2 (4), 2-3 (5), 3-6 (6), 3-4 (7), 1-4 (8), 3-5 (9), 5-6 (10).</p>
<div class="tw"><table><tr><th>Edge</th><th>w</th><th class="l">Decision</th><th class="l">Components</th></tr>
<tr><td>1-3</td><td>1</td><td class="l">accept</td><td class="l">{1,3} {2} {4} {5} {6}</td></tr>
<tr><td>4-6</td><td>2</td><td class="l">accept</td><td class="l">{1,3} {2} {4,6} {5}</td></tr>
<tr><td>2-5</td><td>3</td><td class="l">accept</td><td class="l">{1,3} {2,5} {4,6}</td></tr>
<tr><td>1-2</td><td>4</td><td class="l">accept</td><td class="l">{1,2,3,5} {4,6}</td></tr>
<tr><td>2-3</td><td>5</td><td class="l">reject: 2 and 3 both in {1,2,3,5}, cycle 1-2-3</td><td class="l">unchanged</td></tr>
<tr><td>3-6</td><td>6</td><td class="l">accept (5th edge = n − 1: stop)</td><td class="l">{1,2,3,4,5,6}</td></tr></table></div>
<p class="ans">MST: 1-3, 4-6, 2-5, 1-2, 3-6; cost 1 + 2 + 3 + 4 + 6 = 16.</p>
<p><b>Comparison:</b> Prim from vertex 1 adds 1-3 (1), 1-2 (4), 2-5 (3), 3-6 (6), 6-4 (2): the same 5 edges and cost 16, in a different order. Prim grows one tree; Kruskal merged a forest. Since all weights are distinct, the MST is unique.</p>`},
    {q: 'Explain the union-find data structure with path compression and write C functions find() and union_sets(). Show how it detects a cycle in Kruskal\'s algorithm. (6 marks)', m: 6, ans: String.raw`<p>Disjoint sets are stored as trees in <code>parent[ ]</code>; a root has <code>parent[r] == r</code>. FIND follows parents to the root; UNION links one root under the other. Path compression re-points every node on the FIND path to the root.</p>
<pre><code>int parent[MAX];

void make_sets(int n) { int i; for (i = 0; i &lt; n; i++) parent[i] = i; }

int find(int x) {
    if (parent[x] != x)
        parent[x] = find(parent[x]);      /* path compression */
    return parent[x];
}

int union_sets(int u, int v) {             /* returns 0 if already joined */
    int ru = find(u), rv = find(v);
    if (ru == rv) return 0;                /* same set: edge makes a cycle */
    parent[rv] = ru;
    return 1;
}</code></pre>
<p>In Kruskal, for each edge (u, v) in sorted order: if <code>union_sets(u, v)</code> returns 1 the edge is accepted; if it returns 0, u and v are already connected by tree edges, so adding (u, v) would form a cycle and it is rejected.</p>`},
    {q: 'Differentiate between Prim\'s and Kruskal\'s algorithms (any five points). Which would you use for a graph with 1000 vertices and 2000 edges, and why? (5 marks)', m: 5, ans: String.raw`<ol><li>Prim grows a single tree from a start vertex; Kruskal grows a forest that merges into a tree.</li>
<li>Prim picks the cheapest edge leaving the tree; Kruskal picks the cheapest remaining edge that makes no cycle.</li>
<li>Prim uses key[ ]/parent[ ] (and a priority queue); Kruskal uses a sorted edge list and union-find.</li>
<li>Prim: $O(n^2)$ (matrix) or $O(e \log n)$ (heap); Kruskal: $O(e \log e)$.</li>
<li>Prim's partial result is always connected; Kruskal's may be disconnected. On a disconnected graph Kruskal gives a spanning forest.</li></ol>
<p>With $n = 1000$, $e = 2000$ the graph is sparse ($e \ll n^2/2 \approx 500\,000$). Kruskal sorts only 2000 edges ($e \log e \approx 2000 \times 11$), much cheaper than the $10^6$ steps of matrix Prim. (Prim with a heap, $O(e \log n)$, would be equally good.)</p>`},
    {q: 'Apply Kruskal\'s algorithm to the graph with edges A-B 3, B-C 5, A-F 7, A-E 4, B-F 8, C-F 6, C-D 4, F-D 8, F-E 5, E-D 2 (class-slide example). Show the sorted edges, each decision with its reason and the sets after each step. Give the MST and its cost. (8 marks)', m: 8, ans: String.raw`<p>Sorted: E-D 2, A-B 3, A-E 4, C-D 4, B-C 5, F-E 5, C-F 6, A-F 7, B-F 8, F-D 8. Need $6 - 1 = 5$ edges.</p>
<div class="tw"><table><tr><th>Edge</th><th>w</th><th>Decision</th><th class="l">Sets</th></tr>
<tr><td>E-D</td><td>2</td><td>accept</td><td class="l">{D, E} {A} {B} {C} {F}</td></tr>
<tr><td>A-B</td><td>3</td><td>accept</td><td class="l">{A, B} {D, E} {C} {F}</td></tr>
<tr><td>A-E</td><td>4</td><td>accept (different sets)</td><td class="l">{A, B, D, E} {C} {F}</td></tr>
<tr><td>C-D</td><td>4</td><td>accept</td><td class="l">{A, B, C, D, E} {F}</td></tr>
<tr><td>B-C</td><td>5</td><td>reject: same set (cycle)</td><td class="l">unchanged</td></tr>
<tr><td>F-E</td><td>5</td><td>accept: 5th edge, stop</td><td class="l">{A, B, C, D, E, F}</td></tr></table></div>
<p class="ans">MST: E-D 2, A-B 3, A-E 4, C-D 4, F-E 5. Cost 18.</p>`},
    {q: 'Find the MST of the graph with edges 1-2 28, 1-6 10, 2-3 16, 2-7 14, 3-4 12, 4-5 22, 4-7 18, 5-6 25, 5-7 24 by Kruskal\'s algorithm, and compare the order in which edges are added with the order of Prim\'s algorithm from vertex 1. (8 marks)', m: 8, ans: String.raw`<p>Sorted: 1-6 10, 3-4 12, 2-7 14, 2-3 16, 4-7 18, 4-5 22, 5-7 24, 5-6 25, 1-2 28.</p>
<ol><li>1-6 accept; 3-4 accept; 2-7 accept; 2-3 accept (joins {3, 4} and {2, 7}).</li>
<li>4-7: 4 and 7 are both in {2, 3, 4, 7}: reject.</li>
<li>4-5 accept. 5-7: same set: reject. 5-6 accept: joins {1, 6} with the rest; 6 edges, stop. 1-2 is never examined.</li></ol>
<p class="ans">MST: 1-6, 3-4, 2-7, 2-3, 4-5, 5-6; cost 99.</p>
<p><b>Comparison:</b> Prim from 1 adds 1-6, 6-5, 5-4, 4-3, 3-2, 2-7: the same six edges (weights are distinct, so the MST is unique) but in a different order. Prim's partial result is always one tree containing 1; Kruskal's is a forest until the last edge 5-6 joins {1, 6} to the rest.</p>`},
    {q: 'Using union by size (on a tie the second root goes under the first), perform union(0,1), union(2,3), union(0,2), union(4,5), union(6,7), union(4,6), union(0,4) on elements 0 to 7. Show the parent array after each operation and the final tree. What is its height, and why is it bounded by log n? (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Operation</th><th class="l">parent[0..7]</th></tr>
<tr><td class="l">start</td><td class="l">0 1 2 3 4 5 6 7</td></tr>
<tr><td class="l">union(0,1)</td><td class="l">0 0 2 3 4 5 6 7</td></tr>
<tr><td class="l">union(2,3)</td><td class="l">0 0 2 2 4 5 6 7</td></tr>
<tr><td class="l">union(0,2)</td><td class="l">0 0 0 2 4 5 6 7</td></tr>
<tr><td class="l">union(4,5)</td><td class="l">0 0 0 2 4 4 6 7</td></tr>
<tr><td class="l">union(6,7)</td><td class="l">0 0 0 2 4 4 6 6</td></tr>
<tr><td class="l">union(4,6)</td><td class="l">0 0 0 2 4 4 4 6</td></tr>
<tr><td class="l">union(0,4)</td><td class="l">0 0 0 2 0 4 4 6</td></tr></table></div>
<p>Final tree: root 0 with children 1, 2, 4; 3 under 2; 5 and 6 under 4; 7 under 6. Height 3 (path 7 → 6 → 4 → 0).</p>
<p>Bound: a node gets one level deeper only when its root is attached under a root of a tree at least as large, so the size of its tree at least doubles. Sizes cannot exceed n, so this happens at most $\log_2 n$ times: height $\le \log_2 8 = 3$.</p>`},
    {q: 'A student writes Kruskal\'s algorithm as: "input graph G and source vertex S; mark S visited; for each edge in increasing order, accept it unless both its ends are visited, then mark both ends visited." Identify the errors, give a graph on which it fails, and write the correct cycle test. (5 marks)', m: 5, ans: String.raw`<ol><li>Kruskal needs <b>no source vertex</b>: it works on the sorted edge list of the whole graph (a start vertex belongs to Prim).</li>
<li>"Both ends visited" does not mean "both ends in the same tree". Two separate trees can each contain one end.</li></ol>
<p><b>Counterexample:</b> edges A-B 1, C-D 2, B-C 3. After A-B and C-D all four vertices are visited, so B-C is rejected and the result is two trees, not a spanning tree. The true MST is A-B, C-D, B-C with cost 6.</p>
<p><b>Correct test:</b> keep a union-find structure; accept (u, v) iff <code>find(u) != find(v)</code>, then <code>parent[find(v)] = find(u)</code>.</p>`}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var NM = 'ABCDEFG';
  var P = [[30, 95], [130, 25], [130, 165], [240, 95], [350, 165], [350, 25], [460, 95]];
  var ED = [[0, 1, 4], [0, 2, 3], [1, 2, 6], [1, 3, 5], [2, 3, 7], [2, 4, 8], [3, 4, 2], [3, 5, 9], [4, 5, 10], [4, 6, 11], [5, 6, 1]];
  var frames = [], fi = 0;
  function en(k) { return NM[ED[k][0]] + '-' + NM[ED[k][1]] + ' (' + ED[k][2] + ')'; }
  function build() {
    var fr = [], st = {}, i;
    var tree = [], rej = [], cur = -1, inT = [];
    for (i = 0; i < 7; i++) inT.push(false);
    function snap(msg, extra) { fr.push({tree: tree.slice(), rej: rej.slice(), cur: cur, inT: inT.slice(), msg: msg, extra: extra || ''}); }
    if (q('al').value === 'k') {
      var par = [0, 1, 2, 3, 4, 5, 6];
      var find = function (x) { while (par[x] !== x) x = par[x]; return x; };
      var sets = function () { var g = {}, out = []; for (var v = 0; v < 7; v++) { var r = find(v); (g[r] = g[r] || []).push(NM[v]); } for (var k in g) out.push('{' + g[k].join(', ') + '}'); return 'Sets: ' + out.join(' '); };
      var order = ED.map(function (e, k) { return k; }).sort(function (a, b) { return ED[a][2] - ED[b][2]; });
      snap('Sorted edges: ' + order.map(en).join(', ') + '.', sets());
      var total = 0;
      for (i = 0; i < order.length && tree.length < 6; i++) {
        var k = order[i], a = find(ED[k][0]), b = find(ED[k][1]);
        cur = k;
        if (a !== b) { par[b] = a; tree.push(k); total += ED[k][2]; snap('Edge ' + en(k) + ': ends in different sets, accept. Total so far ' + total + '.', sets()); }
        else { rej.push(k); snap('Edge ' + en(k) + ': both ends already in the same set, reject (cycle).', sets()); }
      }
      cur = -1;
      snap('6 = n - 1 edges accepted: stop. MST weight ' + total + '.', sets());
    } else {
      var s = NM.indexOf(q('st').value), key = [], pa = [], tot = 0;
      for (i = 0; i < 7; i++) { key.push(Infinity); pa.push(-1); }
      key[s] = 0;
      var table = function () { var o = []; for (var v = 0; v < 7; v++) o.push(NM[v] + ': ' + (inT[v] ? 'in tree' : (key[v] === Infinity ? '∞' : key[v] + ' (' + NM[pa[v]] + ')'))); return 'key (parent): ' + o.join(' | '); };
      snap('Start at ' + NM[s] + ': key[' + NM[s] + '] = 0, every other key ∞.', table());
      for (var step = 0; step < 7; step++) {
        var u = -1;
        for (i = 0; i < 7; i++) if (!inT[i] && (u === -1 || key[i] < key[u])) u = i;
        inT[u] = true; cur = -1;
        var msg = 'Smallest key outside the tree: ' + NM[u] + (pa[u] >= 0 ? ' (' + key[u] + '). Add edge ' + NM[pa[u]] + '-' + NM[u] + '.' : '. Put it in the tree.');
        if (pa[u] >= 0) { tot += key[u]; for (var j = 0; j < ED.length; j++) if ((ED[j][0] === u && ED[j][1] === pa[u]) || (ED[j][1] === u && ED[j][0] === pa[u])) { tree.push(j); cur = j; } }
        var ch = [];
        ED.forEach(function (e) {
          var v = e[0] === u ? e[1] : (e[1] === u ? e[0] : -1);
          if (v >= 0 && !inT[v] && e[2] < key[v]) { ch.push(NM[v] + ' ' + (key[v] === Infinity ? '∞' : key[v]) + ' → ' + e[2]); key[v] = e[2]; pa[v] = u; }
        });
        snap(msg + (ch.length ? ' Lower keys: ' + ch.join(', ') + '.' : ' No key changes.'), table());
      }
      cur = -1;
      snap('All 7 vertices are in the tree. MST weight ' + tot + '.', table());
    }
    frames = fr; fi = 0; draw();
  }
  function has(a, k) { return a.indexOf(k) !== -1; }
  function draw() {
    var f = frames[fi], s = ['<svg viewBox="0 0 490 190" class="fig" role="img" aria-label="MST stepper graph" style="max-width:490px">'];
    ED.forEach(function (e, k) {
      var a = P[e[0]], b = P[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      var at = ' class="s-gray" stroke-width="1.6"', tc = 't-mute';
      if (k === f.cur && !has(f.tree, k)) { at = ' class="s-red" stroke-width="3" stroke-dasharray="6 3"'; tc = 't-red'; }
      else if (has(f.tree, k)) { at = ' class="s-green" stroke-width="3.5"' + (k === f.cur ? ' stroke-dasharray="6 3"' : ''); tc = 't-green'; }
      else if (has(f.rej, k)) { at = ' class="s-red" stroke-width="1.6" stroke-dasharray="2 4"'; tc = 't-red'; }
      s.push('<line x1="' + (a[0] + ux * 14) + '" y1="' + (a[1] + uy * 14) + '" x2="' + (b[0] - ux * 14) + '" y2="' + (b[1] - uy * 14) + '"' + at + '/>');
      var nx = -uy, ny = ux; if (ny > 0 || (ny === 0 && nx > 0)) { nx = -nx; ny = -ny; }
      var lx = (a[0] + b[0]) / 2 + nx * 9, ly = (a[1] + b[1]) / 2 + ny * 9;
      s.push('<rect x="' + (lx - 9) + '" y="' + (ly - 8) + '" width="18" height="15" rx="3" class="f-bg"/>');
      s.push('<text x="' + lx + '" y="' + (ly + 4) + '" class="' + tc + '" font-size="12" text-anchor="middle">' + e[2] + '</text>');
    });
    P.forEach(function (p, k) {
      var c = f.inT[k] ? 'green' : 'blue';
      s.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" class="s-' + c + ' f-' + c + '" stroke-width="2"/>');
      s.push('<text x="' + p[0] + '" y="' + (p[1] + 4.5) + '" class="t-' + c + '" font-size="13" font-weight="600" text-anchor="middle">' + NM[k] + '</text>');
    });
    s.push('</svg>');
    q('pic').innerHTML = s.join('');
    q('log').innerHTML = '<p><b>Step ' + fi + ' of ' + (frames.length - 1) + ':</b> ' + f.msg + '</p><p>' + f.extra + '</p>';
  }
  q('nx').addEventListener('click', function () { if (fi < frames.length - 1) { fi++; draw(); } });
  q('all').addEventListener('click', function () { fi = frames.length - 1; draw(); });
  q('rs').addEventListener('click', build);
  q('al').addEventListener('change', build);
  q('st').addEventListener('change', build);
  build();
  })(root); }
});

COURSE.lessons.push({
  id: 'm4-19',
  mod: 4,
  title: 'Single-source shortest paths: Dijkstra\'s algorithm',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Dijkstra's algorithm finds the cheapest path from one source vertex to every other vertex of a weighted graph with non-negative weights. Exams ask for the distance table step by step, so the table format matters as much as the idea.</p>

<h2>1. The problem and the key operation</h2>
<p>Given a weighted graph (directed or undirected) and a source $s$, find for every vertex $v$ the length $d(v)$ of a shortest path from $s$ to $v$, and the path itself. The <b>length</b> of a path is the sum of its edge weights.</p>
<div class="box def"><p class="t">Definition: shortest path</p>
<p>The <b>distance</b> $\delta(s, v)$ is the least total weight of any path from $s$ to $v$ ($\infty$ if none exists). A <b>single-source</b> problem asks for $\delta(s, v)$ for every $v$ from one fixed source $s$.</p></div>
<div class="box formula"><p class="t">Relaxation</p>
<p>Keep a tentative distance <code>dist[v]</code> (initially ∞, and 0 for $s$) and <code>parent[v]</code>. To <b>relax</b> edge $u \to v$ of weight $w$:</p>
$$\text{if } dist[u] + w(u, v) &lt; dist[v] \text{ then } dist[v] = dist[u] + w(u, v),\ \ parent[v] = u$$
<p>i.e. "is going through $u$ a cheaper way to reach $v$?"</p></div>
<svg viewBox="0 0 470 150" class="fig" role="img" aria-label="Relaxation: s reaches v directly with dist 10 (amber, old); s reaches u with dist 6 and edge u to v weighs 3, so the path through u gives 9 and replaces the old value (green)" style="max-width:470px"><path d="M57 84 Q230 150 402 84" fill="none" class="s-amber" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-amber" points="403,84 392,83 397,92"/><text x="230" y="140" font-size="12" text-anchor="middle" class="t-amber">old: dist[v] = 10</text><path d="M57 70 Q140 40 213 33" fill="none" class="s-green" stroke-width="3" stroke-dasharray="2 4"/><text x="125" y="34" font-size="12" text-anchor="middle" class="t-green">dist[u] = 6</text><line x1="246" y1="36" x2="396" y2="68" class="s-green" stroke-width="3"/><polygon class="d-green" points="404,70 392,72 395,62"/><rect x="306" y="36" width="34" height="15" rx="3" class="f-bg"/><text x="323" y="48" font-size="12" text-anchor="middle" class="t-green">w=3</text><text x="230" y="100" font-size="12" text-anchor="middle" class="t-green">6 + 3 = 9 &lt; 10: dist[v] = 9, parent[v] = u</text><circle cx="40" cy="75" r="16" class="s-blue f-blue" stroke-width="2"/><text x="40" y="80" font-size="14" font-weight="600" text-anchor="middle" class="t-blue">s</text><circle cx="230" cy="30" r="16" class="s-green f-green" stroke-width="2"/><text x="230" y="35" font-size="14" font-weight="600" text-anchor="middle" class="t-green">u</text><circle cx="420" cy="75" r="16" class="s-purple f-purple" stroke-width="2"/><text x="420" y="80" font-size="14" font-weight="600" text-anchor="middle" class="t-purple">v</text></svg>

<h2>2. Dijkstra's algorithm</h2>
<div class="box formula"><p class="t">Algorithm: Dijkstra (1959)</p>
<pre><code>DIJKSTRA(G, s)
1. dist[v] = INF, parent[v] = NIL, done[v] = false for all v;  dist[s] = 0
2. Repeat n times:
     u = the vertex with done[u] = false and the smallest dist[u]
     if dist[u] = INF: stop (the rest are unreachable)
     done[u] = true                   (dist[u] is now final)
     for each edge u -&gt; v with done[v] = false:  RELAX(u, v)
3. dist[v] is the shortest distance; follow parent[ ] back from v for the path.</code></pre>
<ul>
<li>Works only if every weight is <b>$\ge 0$</b>. Then the closest unfinished vertex can never be improved later, so finalising it is safe.</li>
<li><b>Time:</b> $O(n^2)$ with a cost matrix and linear search; $O((n + e)\log n)$ with adjacency lists and a binary heap.</li>
<li>The parent edges form the <b>shortest-path tree</b> rooted at $s$.</li>
<li>Very similar to Prim; the only difference is the key: Prim uses $w(u, v)$, Dijkstra uses $dist[u] + w(u, v)$.</li>
</ul></div>

<h2>3. The running example (directed)</h2>
<svg viewBox="0 0 440 190" class="fig" role="img" aria-label="Directed weighted graph: A to B 10, A to C 3, C to B 4, B to D 2, C to D 8, C to E 2, E to D 5, D to F 3, E to F 9; source A in green" style="max-width:440px"><line x1="43" y1="87.4" x2="131" y2="36.1" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="137,32.6 130.7,41.5 126.1,33.7"/><rect x="74" y="55.5" width="20" height="15" rx="3" class="f-bg"/><text x="84" y="67.5" font-size="12" text-anchor="middle" class="t-blue">10</text><line x1="43" y1="102.6" x2="131" y2="153.9" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="137,157.4 126.1,156.3 130.7,148.5"/><rect x="77.5" y="118.5" width="13" height="15" rx="3" class="f-bg"/><text x="84" y="130.5" font-size="12" text-anchor="middle" class="t-blue">3</text><line x1="150" y1="150" x2="150" y2="47" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="150,40 154.5,50 145.5,50"/><rect x="143.5" y="94" width="13" height="15" rx="3" class="f-bg"/><text x="150" y="106" font-size="12" text-anchor="middle" class="t-blue">4</text><line x1="165" y1="25" x2="268" y2="25" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="275,25 265,29.5 265,20.5"/><rect x="206.5" y="17" width="13" height="15" rx="3" class="f-bg"/><text x="213" y="29" font-size="12" text-anchor="middle" class="t-blue">2</text><line x1="160.6" y1="154.4" x2="274.4" y2="40.6" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="279.4,35.6 275.5,45.9 269.1,39.5"/><rect x="206.5" y="94" width="13" height="15" rx="3" class="f-bg"/><text x="213" y="106" font-size="12" text-anchor="middle" class="t-blue">8</text><line x1="165" y1="165" x2="268" y2="165" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="275,165 265,169.5 265,160.5"/><rect x="206.5" y="157" width="13" height="15" rx="3" class="f-bg"/><text x="213" y="169" font-size="12" text-anchor="middle" class="t-blue">2</text><line x1="290" y1="150" x2="290" y2="47" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="290,40 294.5,50 285.5,50"/><rect x="283.5" y="94" width="13" height="15" rx="3" class="f-bg"/><text x="290" y="106" font-size="12" text-anchor="middle" class="t-blue">5</text><line x1="303" y1="32.6" x2="391" y2="83.9" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="397,87.4 386.1,86.3 390.7,78.5"/><rect x="337.5" y="48.5" width="13" height="15" rx="3" class="f-bg"/><text x="344" y="60.5" font-size="12" text-anchor="middle" class="t-blue">3</text><line x1="303" y1="157.4" x2="391" y2="106.1" class="s-blue" stroke-width="1.6"/><polygon class="d-blue" points="397,102.6 390.7,111.5 386.1,103.7"/><rect x="337.5" y="125.5" width="13" height="15" rx="3" class="f-bg"/><text x="344" y="137.5" font-size="12" text-anchor="middle" class="t-blue">9</text><circle cx="30" cy="95" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="150" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="150" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">B</text><circle cx="150" cy="165" r="15" class="s-blue f-blue" stroke-width="2"/><text x="150" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">C</text><circle cx="290" cy="25" r="15" class="s-blue f-blue" stroke-width="2"/><text x="290" y="29.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">D</text><circle cx="290" cy="165" r="15" class="s-blue f-blue" stroke-width="2"/><text x="290" y="169.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">E</text><circle cx="410" cy="95" r="15" class="s-blue f-blue" stroke-width="2"/><text x="410" y="99.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">F</text></svg>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Find the shortest distances and paths from A in the digraph above. Show the distance table after each vertex is selected (✱ = final).</p>
<p class="sol">Solution</p>
<ol><li>Initially dist A = 0, all others ∞. Select A (smallest). Relax A→B: 10, A→C: 3.</li>
<li>Smallest unfinished: C (3). Relax C→B: 3 + 4 = 7 &lt; 10, so B = 7 (C). C→D: 11. C→E: 5.</li>
<li>Smallest: E (5). Relax E→D: 5 + 5 = 10 &lt; 11, D = 10 (E). E→F: 14.</li>
<li>Smallest: B (7). Relax B→D: 7 + 2 = 9 &lt; 10, D = 9 (B).</li>
<li>Smallest: D (9). Relax D→F: 9 + 3 = 12 &lt; 14, F = 12 (D).</li>
<li>Smallest: F (12). No out-edges. All vertices final.</li></ol>
<div class="tw"><table>
<tr><th>Step</th><th>Select</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><td>0</td><td>-</td><td>0</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>1</td><td>A</td><td>0✱</td><td>10 (A)</td><td>3 (A)</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>2</td><td>C</td><td>0✱</td><td>7 (C)</td><td>3✱</td><td>11 (C)</td><td>5 (C)</td><td>∞</td></tr>
<tr><td>3</td><td>E</td><td>0✱</td><td>7 (C)</td><td>3✱</td><td>10 (E)</td><td>5✱</td><td>14 (E)</td></tr>
<tr><td>4</td><td>B</td><td>0✱</td><td>7✱</td><td>3✱</td><td>9 (B)</td><td>5✱</td><td>14 (E)</td></tr>
<tr><td>5</td><td>D</td><td>0✱</td><td>7✱</td><td>3✱</td><td>9✱</td><td>5✱</td><td>12 (D)</td></tr>
<tr><td>6</td><td>F</td><td>0✱</td><td>7✱</td><td>3✱</td><td>9✱</td><td>5✱</td><td>12✱</td></tr>
</table></div>
<p class="ans">Answer: A 0; B 7 (A→C→B); C 3 (A→C); D 9 (A→C→B→D); E 5 (A→C→E); F 12 (A→C→B→D→F). Note how D improved twice (11 → 10 → 9) and the direct edge A→B (10) was beaten by A→C→B (7).</p></div>
<svg viewBox="0 0 440 215" class="fig" role="img" aria-label="Shortest-path tree from A in thick green: A to C, C to B, B to D, C to E, D to F; final distances A 0, B 7, C 3, D 9, E 5, F 12 beside the vertices" style="max-width:440px"><line x1="43" y1="99.4" x2="131" y2="48.1" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="137,44.6 130.7,53.5 126.1,45.7"/><rect x="74" y="67.5" width="20" height="15" rx="3" class="f-bg"/><text x="84" y="79.5" font-size="12" text-anchor="middle" class="t-mute">10</text><line x1="43" y1="114.6" x2="131" y2="165.9" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="137,169.4 126.1,168.3 130.7,160.5"/><rect x="77.5" y="130.5" width="13" height="15" rx="3" class="f-bg"/><text x="84" y="142.5" font-size="12" text-anchor="middle" class="t-green">3</text><line x1="150" y1="162" x2="150" y2="59" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="150,52 154.5,62 145.5,62"/><rect x="143.5" y="106" width="13" height="15" rx="3" class="f-bg"/><text x="150" y="118" font-size="12" text-anchor="middle" class="t-green">4</text><line x1="165" y1="37" x2="268" y2="37" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="275,37 265,41.5 265,32.5"/><rect x="206.5" y="29" width="13" height="15" rx="3" class="f-bg"/><text x="213" y="41" font-size="12" text-anchor="middle" class="t-green">2</text><line x1="160.6" y1="166.4" x2="274.4" y2="52.6" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="279.4,47.6 275.5,57.9 269.1,51.5"/><rect x="206.5" y="106" width="13" height="15" rx="3" class="f-bg"/><text x="213" y="118" font-size="12" text-anchor="middle" class="t-mute">8</text><line x1="165" y1="177" x2="268" y2="177" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="275,177 265,181.5 265,172.5"/><rect x="206.5" y="169" width="13" height="15" rx="3" class="f-bg"/><text x="213" y="181" font-size="12" text-anchor="middle" class="t-green">2</text><line x1="290" y1="162" x2="290" y2="59" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="290,52 294.5,62 285.5,62"/><rect x="283.5" y="106" width="13" height="15" rx="3" class="f-bg"/><text x="290" y="118" font-size="12" text-anchor="middle" class="t-mute">5</text><line x1="303" y1="44.6" x2="391" y2="95.9" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="397,99.4 386.1,98.3 390.7,90.5"/><rect x="337.5" y="60.5" width="13" height="15" rx="3" class="f-bg"/><text x="344" y="72.5" font-size="12" text-anchor="middle" class="t-green">3</text><line x1="303" y1="169.4" x2="391" y2="118.1" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="397,114.6 390.7,123.5 386.1,115.7"/><rect x="337.5" y="137.5" width="13" height="15" rx="3" class="f-bg"/><text x="344" y="149.5" font-size="12" text-anchor="middle" class="t-mute">9</text><circle cx="30" cy="107" r="15" class="s-green f-green" stroke-width="2"/><text x="30" y="111.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="150" cy="37" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="41.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="150" cy="177" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="181.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="290" cy="37" r="15" class="s-green f-green" stroke-width="2"/><text x="290" y="41.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">D</text><circle cx="290" cy="177" r="15" class="s-green f-green" stroke-width="2"/><text x="290" y="181.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><circle cx="410" cy="107" r="15" class="s-green f-green" stroke-width="2"/><text x="410" y="111.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">F</text><text x="30" y="140" font-size="11" text-anchor="middle" class="t-green">d=0</text><text x="150" y="28" font-size="11" text-anchor="middle" class="t-green">d=7</text><text x="150" y="210" font-size="11" text-anchor="middle" class="t-green">d=3</text><text x="290" y="28" font-size="11" text-anchor="middle" class="t-green">d=9</text><text x="290" y="210" font-size="11" text-anchor="middle" class="t-green">d=5</text><text x="410" y="140" font-size="11" text-anchor="middle" class="t-green">d=12</text></svg>

<div class="box note"><p class="t">Why the greedy choice is correct (proof idea from the slides)</p>
<p>Suppose $u$ is the unfinished vertex with the smallest dist, but some path $P$ to $u$ is shorter. $P$ starts inside the finished set and must leave it at some edge $x \to y$ with $y$ unfinished. Then $dist[y] \le \delta(s, x) + w(x, y) \le len(P) &lt; dist[u]$, because the rest of $P$ after $y$ has weight $\ge 0$. So $y$ would have been chosen instead of $u$: a contradiction. The step "the rest of $P$ is $\ge 0$" is exactly where non-negative weights are needed.</p></div>

<h2>4. Dijkstra in C</h2>
<p>Cost matrix with 0 = no edge; the program prints the distance row after each selection (* = final) and then every path, using recursion on parent[ ].</p>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 10
#define INF 9999

int cost[MAX][MAX], n;

void print_path(int parent[], int v) {
    if (parent[v] != -1) print_path(parent, parent[v]);
    printf("%c ", 'A' + v);
}

void dijkstra(int s) {
    int dist[MAX], parent[MAX], done[MAX];
    int i, k, u, v;
    for (i = 0; i &lt; n; i++) { dist[i] = INF; parent[i] = -1; done[i] = 0; }
    dist[s] = 0;
    for (k = 0; k &lt; n; k++) {
        u = -1;                                /* closest vertex not done */
        for (i = 0; i &lt; n; i++)
            if (!done[i] &amp;&amp; (u == -1 || dist[i] &lt; dist[u])) u = i;
        if (dist[u] == INF) break;             /* rest unreachable */
        done[u] = 1;
        for (v = 0; v &lt; n; v++)                /* relax every edge u-&gt;v */
            if (cost[u][v] &amp;&amp; !done[v] &amp;&amp; dist[u] + cost[u][v] &lt; dist[v]) {
                dist[v] = dist[u] + cost[u][v];
                parent[v] = u;
            }
        printf("select %c:", 'A' + u);
        for (i = 0; i &lt; n; i++)
            if (dist[i] == INF) printf("   inf"); else printf(" %4d%c", dist[i], done[i] ? '*' : ' ');
        printf("\n");
    }
    for (i = 0; i &lt; n; i++) {
        printf("%c  dist %2d  path ", 'A' + i, dist[i]);
        print_path(parent, i);
        printf("\n");
    }
}

void arc(char a, char b, int w) { cost[a - 'A'][b - 'A'] = w; }   /* directed */

int main(void) {
    n = 6;
    arc('A', 'B', 10); arc('A', 'C', 3); arc('C', 'B', 4); arc('B', 'D', 2);
    arc('C', 'D', 8);  arc('C', 'E', 2); arc('E', 'D', 5); arc('D', 'F', 3);
    arc('E', 'F', 9);
    dijkstra(0);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>select A:    0*   10     3    inf   inf   inf
select C:    0*    7     3*   11     5    inf
select E:    0*    7     3*   10     5*   14 
select B:    0*    7*    3*    9     5*   14 
select D:    0*    7*    3*    9*    5*   12 
select F:    0*    7*    3*    9*    5*   12*
A  dist  0  path A 
B  dist  7  path A C B 
C  dist  3  path A C 
D  dist  9  path A C B D 
E  dist  5  path A C E 
F  dist 12  path A C B D F </code></pre>

<div class="tool"><p class="tt">Dijkstra step-through <span>pick a graph and a source, then press Next step; green vertex = final, amber ringed = just selected, blue = tentative, thick green = current parent edges</span></p>
<div class="row"><label>Graph <select data-x="gr"><option value="d">Directed graph of this lesson</option><option value="u">Undirected graph of lessons 4.17/4.18</option><option value="s">Class-slide example 1 (directed, A to G)</option></select></label> <label>Source <select data-x="src"><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option></select></label></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Run to end</button><button class="btn" data-x="rs">Reset</button></div>
<div class="out" data-x="pic"></div>
<div class="out" data-x="log"></div>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Run Dijkstra from A on the undirected MST graph of lesson 4.17 (A-B 4, A-C 3, B-C 6, B-D 5, C-D 7, C-E 8, D-E 2, D-F 9, E-F 10, E-G 11, F-G 1). Is the shortest-path tree the same as the MST?</p>
<p class="sol">Solution</p>
<ol><li>Select A: B = 4 (A), C = 3 (A).</li>
<li>Select C (3): D = 3 + 7 = 10 (C), E = 3 + 8 = 11 (C). B stays 4 (3 + 6 = 9 is worse).</li>
<li>Select B (4): D = 4 + 5 = 9 &lt; 10, D = 9 (B).</li>
<li>Select D (9): E: 9 + 2 = 11, not less than 11, so E keeps 11 (C) (a tie: keep the first). F = 18 (D).</li>
<li>Select E (11): G = 22 (E); F: 21 &gt; 18 no change. Select F (18): G = 19 &lt; 22, G = 19 (F). Select G (19).</li></ol>
<div class="tw"><table>
<tr><th>Select</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr>
<tr><td>A</td><td>0✱</td><td>4 (A)</td><td>3 (A)</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>C</td><td>0✱</td><td>4 (A)</td><td>3✱</td><td>10 (C)</td><td>11 (C)</td><td>∞</td><td>∞</td></tr>
<tr><td>B</td><td>0✱</td><td>4✱</td><td>3✱</td><td>9 (B)</td><td>11 (C)</td><td>∞</td><td>∞</td></tr>
<tr><td>D</td><td>0✱</td><td>4✱</td><td>3✱</td><td>9✱</td><td>11 (C)</td><td>18 (D)</td><td>∞</td></tr>
<tr><td>E</td><td>0✱</td><td>4✱</td><td>3✱</td><td>9✱</td><td>11✱</td><td>18 (D)</td><td>22 (E)</td></tr>
<tr><td>F</td><td>0✱</td><td>4✱</td><td>3✱</td><td>9✱</td><td>11✱</td><td>18✱</td><td>19 (F)</td></tr>
<tr><td>G</td><td>0✱</td><td>4✱</td><td>3✱</td><td>9✱</td><td>11✱</td><td>18✱</td><td>19✱</td></tr>
</table></div>
<p class="ans">Answer: distances A 0, B 4, C 3, D 9, E 11, F 18, G 19. Shortest-path tree edges AB, AC, BD, CE, DF, FG (total weight 30) differ from the MST (which uses DE instead of CE, total 24). An MST minimises the total cable; a shortest-path tree minimises each distance from the source. They are different problems.</p></div>

<div class="wex"><p class="lab">Worked example 5 (class slides, example 1)</p>
<p class="q">Arcs A→B 2, A→D 1, B→D 3, B→E 10, C→A 4, C→F 5, D→C 2, D→E 2, D→F 8, D→G 4, E→G 6, G→F 1. Find the shortest distances from A.</p>
<div class="steps">
<div class="st">Select A (0). Relax: B = 2 (A), D = 1 (A). Others ∞.</div>
<div class="st">Select D (1). Relax: C = 1 + 2 = 3 (D), E = 1 + 2 = 3 (D), F = 1 + 8 = 9 (D), G = 1 + 4 = 5 (D).</div>
<div class="st">Select B (2). B→D: D is final. B→E: 2 + 10 = 12, not better than 3. No change.</div>
<div class="st">Select C (3; tie with E, we take alphabetical order, the slide takes E first; both are correct). C→A: final. C→F: 3 + 5 = 8 &lt; 9, so F = 8 (C).</div>
<div class="st">Select E (3). E→G: 3 + 6 = 9, not better than 5.</div>
<div class="st">Select G (5). G→F: 5 + 1 = 6 &lt; 8, so F = 6 (G). F has improved twice: 9 → 8 → 6.</div>
<div class="st">Select F (6). Done: A 0, B 2, C 3, D 1, E 3, F 6, G 5.</div>
</div>
<div class="tw"><table><tr><th>Select</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr>
<tr><td>A</td><td class="g">0✱</td><td>2 (A)</td><td>∞</td><td>1 (A)</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>D</td><td class="g">0✱</td><td>2 (A)</td><td>3 (D)</td><td class="g">1✱</td><td>3 (D)</td><td>9 (D)</td><td>5 (D)</td></tr>
<tr><td>B</td><td class="g">0✱</td><td class="g">2✱</td><td>3 (D)</td><td class="g">1✱</td><td>3 (D)</td><td>9 (D)</td><td>5 (D)</td></tr>
<tr><td>C</td><td class="g">0✱</td><td class="g">2✱</td><td class="g">3✱</td><td class="g">1✱</td><td>3 (D)</td><td class="y">8 (C)</td><td>5 (D)</td></tr>
<tr><td>E</td><td class="g">0✱</td><td class="g">2✱</td><td class="g">3✱</td><td class="g">1✱</td><td class="g">3✱</td><td>8 (C)</td><td>5 (D)</td></tr>
<tr><td>G</td><td class="g">0✱</td><td class="g">2✱</td><td class="g">3✱</td><td class="g">1✱</td><td class="g">3✱</td><td class="y">6 (G)</td><td class="g">5✱</td></tr>
<tr><td>F</td><td class="g">0✱</td><td class="g">2✱</td><td class="g">3✱</td><td class="g">1✱</td><td class="g">3✱</td><td class="g">6✱</td><td class="g">5✱</td></tr></table></div>
<svg viewBox="0 0 370 225" class="fig" role="img" aria-label="Class-slide Dijkstra example 1 from A: shortest-path tree A to B, A to D, D to C, D to E, D to G, G to F in thick green; distances A 0, B 2, C 3, D 1, E 3, F 6, G 5" style="max-width:370px"><line x1="135" y1="40" x2="228" y2="40" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="235,40 225,44.5 225,35.5"/><rect x="172" y="32" width="13" height="15" rx="3" class="f-bg"/><text x="178.5" y="44" font-size="12" text-anchor="middle" class="t-green">2</text><line x1="130" y1="51.2" x2="170.4" y2="96.6" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="175,101.8 165,97.3 171.7,91.3"/><rect x="142.8" y="64.8" width="13" height="15" rx="3" class="f-bg"/><text x="149.2" y="76.8" font-size="12" text-anchor="middle" class="t-green">1</text><line x1="240" y1="51.2" x2="199.6" y2="96.6" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="195,101.8 198.3,91.3 205,97.3"/><rect x="214.2" y="64.8" width="13" height="15" rx="3" class="f-bg"/><text x="220.8" y="76.8" font-size="12" text-anchor="middle" class="t-mute">3</text><line x1="260" y1="51.2" x2="300.4" y2="96.6" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="305,101.8 295,97.3 301.7,91.3"/><rect x="269.2" y="64.8" width="20" height="15" rx="3" class="f-bg"/><text x="279.2" y="76.8" font-size="12" text-anchor="middle" class="t-mute">10</text><line x1="65" y1="101.8" x2="105.4" y2="56.4" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="110,51.2 106.7,61.7 100,55.7"/><rect x="77.8" y="72.2" width="13" height="15" rx="3" class="f-bg"/><text x="84.2" y="84.2" font-size="12" text-anchor="middle" class="t-mute">4</text><line x1="65" y1="124.2" x2="105.4" y2="169.6" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="110,174.8 100,170.3 106.7,164.3"/><rect x="77.8" y="137.8" width="13" height="15" rx="3" class="f-bg"/><text x="84.2" y="149.8" font-size="12" text-anchor="middle" class="t-mute">5</text><line x1="170" y1="113" x2="77" y2="113" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="70,113 80,108.5 80,117.5"/><rect x="120" y="105" width="13" height="15" rx="3" class="f-bg"/><text x="126.5" y="117" font-size="12" text-anchor="middle" class="t-green">2</text><line x1="200" y1="113" x2="293" y2="113" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="300,113 290,117.5 290,108.5"/><rect x="237" y="105" width="13" height="15" rx="3" class="f-bg"/><text x="243.5" y="117" font-size="12" text-anchor="middle" class="t-green">2</text><line x1="175" y1="124.2" x2="134.6" y2="169.6" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="130,174.8 133.3,164.3 140,170.3"/><rect x="149.2" y="137.8" width="13" height="15" rx="3" class="f-bg"/><text x="155.8" y="149.8" font-size="12" text-anchor="middle" class="t-mute">8</text><line x1="195" y1="124.2" x2="235.4" y2="169.6" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="240,174.8 230,170.3 236.7,164.3"/><rect x="207.8" y="137.8" width="13" height="15" rx="3" class="f-bg"/><text x="214.2" y="149.8" font-size="12" text-anchor="middle" class="t-green">4</text><line x1="305" y1="124.2" x2="264.6" y2="169.6" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="260,174.8 263.3,164.3 270,170.3"/><rect x="279.2" y="137.8" width="13" height="15" rx="3" class="f-bg"/><text x="285.8" y="149.8" font-size="12" text-anchor="middle" class="t-mute">6</text><line x1="235" y1="186" x2="142" y2="186" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="135,186 145,181.5 145,190.5"/><rect x="185" y="178" width="13" height="15" rx="3" class="f-bg"/><text x="191.5" y="190" font-size="12" text-anchor="middle" class="t-green">1</text><circle cx="120" cy="40" r="15" class="s-green f-green" stroke-width="2"/><text x="120" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="250" cy="40" r="15" class="s-green f-green" stroke-width="2"/><text x="250" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="55" cy="113" r="15" class="s-green f-green" stroke-width="2"/><text x="55" y="117.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="185" cy="113" r="15" class="s-green f-green" stroke-width="2"/><text x="185" y="117.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">D</text><circle cx="315" cy="113" r="15" class="s-green f-green" stroke-width="2"/><text x="315" y="117.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><circle cx="120" cy="186" r="15" class="s-green f-green" stroke-width="2"/><text x="120" y="190.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">F</text><circle cx="250" cy="186" r="15" class="s-green f-green" stroke-width="2"/><text x="250" y="190.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">G</text><text x="120" y="20" font-size="11" text-anchor="middle" class="t-green">d=0</text><text x="250" y="20" font-size="11" text-anchor="middle" class="t-green">d=2</text><text x="55" y="93" font-size="11" text-anchor="middle" class="t-green">d=3</text><text x="217" y="107" font-size="11" text-anchor="middle" class="t-green">d=1</text><text x="315" y="93" font-size="11" text-anchor="middle" class="t-green">d=3</text><text x="120" y="217" font-size="11" text-anchor="middle" class="t-green">d=6</text><text x="250" y="217" font-size="11" text-anchor="middle" class="t-green">d=5</text></svg>
<p class="ans">Answer: paths A→B (2), A→D (1), A→D→C (3), A→D→E (3), A→D→G (5), A→D→G→F (6). Try it in the step-through above with "Class-slide example 1".</p></div>

<div class="wex"><p class="lab">Worked example 6 (class slides, example 2)</p>
<p class="q">Arcs A→B 10, A→C 3, B→C 1, C→B 4, B→D 2, C→D 8, C→E 2, D→E 7, E→D 9. Source A.</p>
<p class="sol">Solution</p>
<ol><li>Select A: B = 10, C = 3.</li>
<li>Select C (3): B = 3 + 4 = 7 &lt; 10; D = 3 + 8 = 11; E = 3 + 2 = 5.</li>
<li>Select E (5): E→D gives 5 + 9 = 14, not better than 11.</li>
<li>Select B (7): B→C: C final. B→D: 7 + 2 = 9 &lt; 11, D = 9 (B).</li>
<li>Select D (9). D→E: E final. Done.</li></ol>
<svg viewBox="0 0 380 220" class="fig" role="img" aria-label="Class-slide Dijkstra example 2 (textbook graph) from A: shortest-path tree A to C, C to B, B to D, C to E in thick green; distances A 0, B 7, C 3, D 9, E 5; pairs B, C and D, E have arcs both ways" style="max-width:380px"><line x1="53.2" y1="102.9" x2="150.6" y2="50.4" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="156.8,47.1 150.1,55.8 145.9,47.9"/><rect x="88.5" y="70.5" width="20" height="15" rx="3" class="f-bg"/><text x="98.5" y="82.5" font-size="12" text-anchor="middle" class="t-mute">10</text><line x1="53.2" y1="117.1" x2="150.6" y2="169.6" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="156.8,172.9 145.9,172.1 150.1,164.2"/><rect x="92" y="133.5" width="13" height="15" rx="3" class="f-bg"/><text x="98.5" y="145.5" font-size="12" text-anchor="middle" class="t-green">3</text><path d="M165.5 54.3 Q148 110 163.4 159" fill="none" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="165.5,165.7 158.2,157.5 166.8,154.8"/><rect x="152.5" y="102" width="13" height="15" rx="3" class="f-bg"/><text x="159" y="114" font-size="12" text-anchor="middle" class="t-mute">1</text><path d="M174.5 165.7 Q192 110 176.6 61" fill="none" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="174.5,54.3 181.8,62.5 173.2,65.2"/><rect x="174.5" y="102" width="13" height="15" rx="3" class="f-bg"/><text x="181" y="114" font-size="12" text-anchor="middle" class="t-green">4</text><line x1="185" y1="40" x2="308" y2="40" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="315,40 305,44.5 305,35.5"/><rect x="235.5" y="32" width="13" height="15" rx="3" class="f-bg"/><text x="242" y="44" font-size="12" text-anchor="middle" class="t-green">2</text><line x1="181.3" y1="170.1" x2="313.4" y2="54.5" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="318.7,49.9 314.1,59.8 308.2,53.1"/><rect x="235.5" y="109" width="13" height="15" rx="3" class="f-bg"/><text x="242" y="121" font-size="12" text-anchor="middle" class="t-mute">8</text><line x1="185" y1="180" x2="308" y2="180" class="s-green" stroke-width="3.5"/><polygon class="d-green" points="315,180 305,184.5 305,175.5"/><rect x="235.5" y="172" width="13" height="15" rx="3" class="f-bg"/><text x="242" y="184" font-size="12" text-anchor="middle" class="t-green">2</text><path d="M325.5 54.3 Q308 110 323.4 159" fill="none" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="325.5,165.7 318.2,157.5 326.8,154.8"/><rect x="312.5" y="102" width="13" height="15" rx="3" class="f-bg"/><text x="319" y="114" font-size="12" text-anchor="middle" class="t-mute">7</text><path d="M334.5 165.7 Q352 110 336.6 61" fill="none" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><polygon class="d-gray" points="334.5,54.3 341.8,62.5 333.2,65.2"/><rect x="334.5" y="102" width="13" height="15" rx="3" class="f-bg"/><text x="341" y="114" font-size="12" text-anchor="middle" class="t-mute">9</text><circle cx="40" cy="110" r="15" class="s-green f-green" stroke-width="2"/><text x="40" y="114.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="170" cy="40" r="15" class="s-green f-green" stroke-width="2"/><text x="170" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">B</text><circle cx="170" cy="180" r="15" class="s-green f-green" stroke-width="2"/><text x="170" y="184.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">C</text><circle cx="330" cy="40" r="15" class="s-green f-green" stroke-width="2"/><text x="330" y="44.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">D</text><circle cx="330" cy="180" r="15" class="s-green f-green" stroke-width="2"/><text x="330" y="184.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">E</text><text x="40" y="143" font-size="11" text-anchor="middle" class="t-green">d=0</text><text x="170" y="20" font-size="11" text-anchor="middle" class="t-green">d=7</text><text x="170" y="213" font-size="11" text-anchor="middle" class="t-green">d=3</text><text x="330" y="20" font-size="11" text-anchor="middle" class="t-green">d=9</text><text x="330" y="213" font-size="11" text-anchor="middle" class="t-green">d=5</text></svg>
<p class="ans">Answer: order A, C, E, B, D; distances A 0, B 7, C 3, D 9, E 5; paths A→C→B, A→C, A→C→B→D, A→C→E. This textbook graph (used on the slides) shares its A, B, C arcs with worked example 1, but has E→D 9 and the extra arcs B→C and D→E, and gives the same distances to B, C, D, E.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Show that Dijkstra can fail with a negative weight: arcs A→B 2, A→C 3, C→B −2, source A.</p>
<p class="sol">Solution</p>
<ol><li>Select A: B = 2, C = 3.</li>
<li>Select B (2) and mark it final.</li>
<li>Select C (3): relax C→B gives 3 + (−2) = 1 &lt; 2, but B is already final, so the algorithm never updates it.</li></ol>
<svg viewBox="0 0 360 180" class="fig" role="img" aria-label="Negative edge: A to B 2, A to C 3, C to B minus 2. Dijkstra finalises B at 2 (red) before seeing the path A to C to B of length 1 (amber)" style="max-width:360px"><line x1="54.2" y1="85.3" x2="199.1" y2="37" class="s-red" stroke-width="3.5"/><polygon class="d-red" points="205.8,34.7 197.7,42.2 194.9,33.6"/><rect x="114.5" y="55" width="13" height="15" rx="3" class="f-bg"/><text x="121" y="67" font-size="12" text-anchor="middle" class="t-red">2</text><line x1="54.2" y1="94.7" x2="199.1" y2="143" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="205.8,145.3 194.9,146.4 197.7,137.8"/><rect x="114.5" y="109" width="13" height="15" rx="3" class="f-bg"/><text x="121" y="121" font-size="12" text-anchor="middle" class="t-amber">3</text><line x1="220" y1="135" x2="220" y2="52" class="s-amber" stroke-width="1.6"/><polygon class="d-amber" points="220,45 224.5,55 215.5,55"/><rect x="210" y="88" width="20" height="15" rx="3" class="f-bg"/><text x="220" y="100" font-size="12" text-anchor="middle" class="t-amber">-2</text><circle cx="40" cy="90" r="15" class="s-green f-green" stroke-width="2"/><text x="40" y="94.5" font-size="13" font-weight="600" text-anchor="middle" class="t-green">A</text><circle cx="220" cy="30" r="15" class="s-red f-red" stroke-width="2"/><text x="220" y="34.5" font-size="13" font-weight="600" text-anchor="middle" class="t-red">B</text><circle cx="220" cy="150" r="15" class="s-blue f-blue" stroke-width="2"/><text x="220" y="154.5" font-size="13" font-weight="600" text-anchor="middle" class="t-blue">C</text><text x="290" y="35" font-size="11" text-anchor="middle" class="t-red">final 2, true 1</text><text x="242" y="172" font-size="11" text-anchor="middle" class="t-blue">3</text></svg>
<p class="ans">Answer: Dijkstra reports dist(B) = 2, but the true shortest path A→C→B has length 1. With negative weights use the Bellman-Ford algorithm instead.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">After running Dijkstra from A on the digraph, parent = [A: −, B: C, C: A, D: B, E: C, F: D]. Write the path to F and explain how print_path prints it in the right order.</p>
<p class="sol">Solution</p>
<ol><li>Follow parents back from F: F ← D ← B ← C ← A. That lists the path backwards.</li>
<li>print_path(F) first calls print_path(D) (its parent), which calls print_path(B), then print_path(C), then print_path(A).</li>
<li>A has no parent, so it prints "A" and returns; each pending call then prints its own vertex: C, B, D, F.</li></ol>
<p class="ans">Answer: A → C → B → D → F, length 3 + 4 + 2 + 3 = 12. The recursion reverses the backward chain (a stack would do the same).</p></div>

<h2>5. Try it first</h2>
<p>In the lesson digraph, how many times is dist[D] changed, and to what values?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>Three times: ∞ → 11 (via C), 11 → 10 (via E), 10 → 9 (via B). The table of worked example 1 shows each change.</p></div></div>
<p>All edges of a graph have weight 1. What does Dijkstra compute, and which simpler algorithm gives the same result?</p>
<div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>dist[v] is the number of edges on a shortest path. BFS (lesson 4.14) gives the same distances in $O(n + e)$ without any priority queue, because vertices leave a FIFO queue in increasing distance order.</p></div></div>

<div class="tw"><table><tr><th class="l"></th><th class="l">BFS</th><th class="l">Dijkstra</th><th class="l">Prim</th></tr>
<tr><td class="l">Weights</td><td class="l">none (all 1)</td><td class="l">$\ge 0$</td><td class="l">any</td></tr>
<tr><td class="l">Container</td><td class="l b">queue</td><td class="l p">min-priority (dist)</td><td class="l p">min-priority (key)</td></tr>
<tr><td class="l">Label of v</td><td class="l">level</td><td class="l">dist[u] + w(u, v)</td><td class="l">w(u, v)</td></tr>
<tr><td class="l">Result</td><td class="l g">fewest-edge paths</td><td class="l g">shortest-path tree</td><td class="l g">minimum spanning tree</td></tr>
<tr><td class="l">Time</td><td class="l">$O(n + e)$</td><td class="l">$O(n^2)$ or $O(e \log n)$</td><td class="l">$O(n^2)$ or $O(e \log n)$</td></tr></table></div>

<div class="box tip"><p class="t">Exam tip: one row per selection</p>
<p>Columns = vertices, rows = the vertex selected at each step. Write every tentative distance with its parent in brackets, mark final values with ✱, and carry final values down unchanged. Finish with a table of distance and path for each vertex, and mention $O(n^2)$ and the non-negative weight condition.</p></div>
<div class="box exam"><p class="t">Past papers</p>
<p>No supplied paper covers graphs (both are CAT-1). The syllabus names Dijkstra's algorithm, and the class slides work the two examples above with full tables, which is the expected answer format.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Selecting the vertex with the smallest <b>edge weight</b> from the last vertex instead of the smallest <b>total distance</b> from the source.</li>
<li>Updating a vertex that is already final. Once selected, its distance never changes (with non-negative weights it cannot improve).</li>
<li>Forgetting to record the parent when a distance improves; then you cannot write the paths.</li>
<li>Using Dijkstra with negative edge weights.</li>
<li>In an undirected graph, relaxing only one direction of an edge. Each undirected edge works both ways.</li>
<li>Copying only the final row. Exams give marks for every row of the table: show all steps.</li>
<li>Thinking that adding the same constant to every weight keeps the shortest paths. It penalises paths with more edges and can change the answer.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Relax u → v</div><div class="bk">if dist[u] + w &lt; dist[v]: dist[v] = dist[u] + w, parent[v] = u.</div></div>
<div class="flip"><div class="fr">Dijkstra selects</div><div class="bk">The unfinished vertex with the smallest dist; it becomes final.</div></div>
<div class="flip"><div class="fr">Condition</div><div class="bk">All weights $\ge 0$ (else use Bellman-Ford).</div></div>
<div class="flip"><div class="fr">Complexity</div><div class="bk">$O(n^2)$ matrix; $O((n + e) \log n)$ binary heap.</div></div>
<div class="flip"><div class="fr">Printing a path</div><div class="bk">Follow parent[ ] back from v; reverse it (recursion or stack).</div></div>
<div class="flip"><div class="fr">Slide example 1 (from A)</div><div class="bk">A 0, B 2, C 3, D 1, E 3, F 6, G 5.</div></div>
<div class="flip"><div class="fr">Slide example 2 (from A)</div><div class="bk">A 0, B 7, C 3, D 9, E 5; order A C E B D.</div></div>
<div class="flip"><div class="fr">SPT vs MST</div><div class="bk">SPT minimises each distance from s; MST minimises total weight.</div></div>
</div>
`,
  quiz: [
    {q: 'Dijkstra\'s algorithm requires that:', o: ['the graph is a DAG', 'all edge weights are non-negative', 'the graph is undirected', 'all edge weights are distinct'], a: 1, w: 'With a negative edge, a vertex already marked final could later be reached more cheaply.'},
    {q: 'At each step Dijkstra selects:', o: ['the edge of least weight', 'the unfinished vertex with the smallest tentative distance from the source', 'the vertex with the most neighbours', 'the most recently updated vertex'], a: 1, w: 'That greedy choice is what makes its distance final.'},
    {q: String.raw`Relaxing edge $u \to v$ with dist[u] = 6, w = 3, dist[v] = 10 gives:`, o: ['dist[v] = 10', 'dist[v] = 9, parent[v] = u', 'dist[v] = 3', 'dist[v] = 13'], a: 1, w: '6 + 3 = 9 < 10, so v is improved and its parent becomes u.'},
    {q: 'Time complexity of Dijkstra with a cost matrix (no heap):', o: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(n^3)'], a: 2, w: 'n selections, each with an O(n) minimum search and an O(n) row scan.'},
    {q: 'In the lesson digraph, the shortest distance from A to D is:', o: ['8', '9', '10', '11'], a: 1, w: 'A→C→B→D = 3 + 4 + 2 = 9 (the table showed D falling 11 → 10 → 9).'},
    {q: 'The shortest-path tree from a source and the MST of the same graph are:', o: ['always identical', 'always different', 'not necessarily the same', 'the same only for directed graphs'], a: 2, w: 'They optimise different things; in the lesson example the SPT uses C-E while the MST uses D-E.'},
    {q: 'Which algorithm should replace Dijkstra when some edge weights are negative (but there is no negative cycle)?', o: ['Prim', 'Kruskal', 'Bellman-Ford', 'BFS'], a: 2, w: 'Bellman-Ford relaxes every edge n - 1 times and handles negative weights.'},
    {q: 'In class-slide example 1 (A→B 2, A→D 1, B→D 3, B→E 10, C→A 4, C→F 5, D→C 2, D→E 2, D→F 8, D→G 4, E→G 6, G→F 1), the shortest distance from A to F is:', o: ['9', '8', '6', '7'], a: 2, w: 'A→D→G→F = 1 + 4 + 1 = 6. 9 is the first estimate via D→F, 8 the one via C; both are later improved.'},
    {q: 'In that example, which vertex does Dijkstra select second (after A)?', o: ['B', 'D', 'C', 'G'], a: 1, w: 'After A, the tentative distances are B 2 and D 1, so D (1) is the smallest. B is third; C and G are still ∞ at that point.'},
    {q: 'In class-slide example 2 (A→B 10, A→C 3, B→C 1, C→B 4, B→D 2, C→D 8, C→E 2, D→E 7, E→D 9), the vertices are finalised in the order:', o: ['A C E B D', 'A B C D E', 'A C B E D', 'A C B D E'], a: 0, w: 'After C the distances are B 7, D 11, E 5, so E (5) comes before B (7), and D (9 after B) is last. The second option is alphabetical; the others take B before E.'},
    {q: 'With a binary heap and adjacency lists, Dijkstra runs in:', o: ['O(n^2)', 'O((n + e) log n)', 'O(n + e)', 'O(e^2)'], a: 1, w: 'n extract-mins and up to e decrease-keys, each O(log n). O(n^2) is the matrix version; O(n + e) is BFS, which needs no priorities.'},
    {q: 'If every edge has weight 1, Dijkstra gives the same distances as:', o: ['DFS', 'BFS', 'Kruskal', 'topological sort'], a: 1, w: 'With unit weights the distance is the number of edges, which BFS computes level by level. DFS does not give shortest paths; the other two do not compute distances.'},
    {q: 'Adding 5 to every edge weight of a graph:', o: ['never changes the shortest paths', 'can change the shortest paths', 'doubles every distance', 'makes Dijkstra fail'], a: 1, w: 'A path with k edges gains 5k, so paths with fewer edges are favoured. Weights stay non-negative, so Dijkstra still runs; distances do not simply double.'},
    {q: 'In the proof that Dijkstra is correct, non-negative weights are needed because:', o: ['the part of a path after it leaves the finished set cannot reduce its length', 'the heap needs positive keys', 'the graph must be connected', 'otherwise the parent array overflows'], a: 0, w: 'The proof says any other path to u is at least as long as dist[u] because its remaining edges add weight ≥ 0. A negative edge breaks exactly that step; the other options are not conditions of the algorithm.'}
  ],
  exam: [
    {q: 'Apply Dijkstra\'s algorithm to the undirected graph with edges S-A 7, S-B 2, A-B 3, A-C 4, B-C 8, B-D 5, C-D 1, C-T 6, D-T 9 to find the shortest paths from S to all vertices. Show the table of distances (with predecessor) after each step and write the shortest path to T. (10 marks)', m: 10, ans: String.raw`<div class="tw"><table><tr><th>Select</th><th>S</th><th>A</th><th>B</th><th>C</th><th>D</th><th>T</th></tr>
<tr><td>init</td><td>0</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>S</td><td>0✱</td><td>7 (S)</td><td>2 (S)</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>B</td><td>0✱</td><td>5 (B)</td><td>2✱</td><td>10 (B)</td><td>7 (B)</td><td>∞</td></tr>
<tr><td>A</td><td>0✱</td><td>5✱</td><td>2✱</td><td>9 (A)</td><td>7 (B)</td><td>∞</td></tr>
<tr><td>D</td><td>0✱</td><td>5✱</td><td>2✱</td><td>8 (D)</td><td>7✱</td><td>16 (D)</td></tr>
<tr><td>C</td><td>0✱</td><td>5✱</td><td>2✱</td><td>8✱</td><td>7✱</td><td>14 (C)</td></tr>
<tr><td>T</td><td>0✱</td><td>5✱</td><td>2✱</td><td>8✱</td><td>7✱</td><td>14✱</td></tr></table></div>
<p>Reasons: after B (2), A improves 7 → 2 + 3 = 5, C = 2 + 8 = 10, D = 2 + 5 = 7. After A (5), C improves to 5 + 4 = 9. After D (7), C improves to 7 + 1 = 8 and T = 7 + 9 = 16. After C (8), T improves to 8 + 6 = 14.</p>
<p class="ans">Distances: A 5 (S-B-A), B 2 (S-B), C 8 (S-B-D-C), D 7 (S-B-D), T 14 (S-B-D-C-T).</p>`},
    {q: 'Write Dijkstra\'s single-source shortest path algorithm in C for a graph stored as a cost matrix, including printing of paths. What is its complexity? Why does it not work with negative edge weights? (10 marks)', m: 10, ans: String.raw`<pre><code>#define INF 9999
int cost[MAX][MAX], n;            /* 0 = no edge */

void print_path(int parent[], int v) {
    if (parent[v] != -1) print_path(parent, parent[v]);
    printf("%d ", v);
}

void dijkstra(int s) {
    int dist[MAX], parent[MAX], done[MAX], i, k, u, v;
    for (i = 0; i &lt; n; i++) { dist[i] = INF; parent[i] = -1; done[i] = 0; }
    dist[s] = 0;
    for (k = 0; k &lt; n; k++) {
        u = -1;
        for (i = 0; i &lt; n; i++)
            if (!done[i] &amp;&amp; (u == -1 || dist[i] &lt; dist[u])) u = i;
        if (dist[u] == INF) break;
        done[u] = 1;
        for (v = 0; v &lt; n; v++)
            if (cost[u][v] &amp;&amp; !done[v] &amp;&amp; dist[u] + cost[u][v] &lt; dist[v]) {
                dist[v] = dist[u] + cost[u][v];
                parent[v] = u;
            }
    }
    for (i = 0; i &lt; n; i++) {
        printf("%d: dist %d, path ", i, dist[i]);
        print_path(parent, i);
        printf("\n");
    }
}</code></pre>
<p><b>Complexity:</b> $O(n^2)$ (n selections × O(n) search and row scan); $O((n + e) \log n)$ with a min-heap and adjacency lists.</p>
<p><b>Negative weights:</b> the algorithm finalises the closest vertex u assuming no later path can be shorter, since any other path must leave through a vertex at least as far and can only add non-negative weight. A negative edge breaks this: e.g. A→B 2, A→C 3, C→B −2 gives dist(B) = 2 though A→C→B = 1.</p>`},
    {q: 'Compare Prim\'s algorithm and Dijkstra\'s algorithm: what each computes, the key value each maintains, and the output. Use one small example to show their results can differ. (5 marks)', m: 5, ans: String.raw`<ul><li>Prim computes a minimum spanning tree (minimum <b>total</b> weight connecting all vertices); undirected graphs only.</li>
<li>Dijkstra computes shortest paths from one source to all vertices; directed or undirected, non-negative weights.</li>
<li>Both grow a tree from a start vertex and pick the unfinished vertex with the smallest key. Prim's key[v] = lightest edge joining v to the tree; Dijkstra's dist[v] = $\min(dist[v], dist[u] + w(u, v))$, the whole path length.</li>
<li>Both are $O(n^2)$ with a matrix.</li></ul>
<p><b>Example:</b> triangle A-B 2, B-C 2, A-C 3, start A. Prim picks AB (2), then BC (2): MST {AB, BC}, weight 4. Dijkstra from A: dist(C) = min(3, 2 + 2) = 3 via the direct edge, so the shortest-path tree is {AB, AC}, weight 5. Different trees.</p>`},
    {q: 'Find the shortest paths from A to all other vertices of the digraph with arcs A→B 2, A→D 1, B→D 3, B→E 10, C→A 4, C→F 5, D→C 2, D→E 2, D→F 8, D→G 4, E→G 6, G→F 1 (class-slide example) using Dijkstra\'s algorithm. Show the table after every selection and list each path. (8 marks)', m: 8, ans: String.raw`<div class="tw"><table><tr><th>Select</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr>
<tr><td>A</td><td>0✱</td><td>2 (A)</td><td>∞</td><td>1 (A)</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>D</td><td>0✱</td><td>2 (A)</td><td>3 (D)</td><td>1✱</td><td>3 (D)</td><td>9 (D)</td><td>5 (D)</td></tr>
<tr><td>B</td><td>0✱</td><td>2✱</td><td>3 (D)</td><td>1✱</td><td>3 (D)</td><td>9 (D)</td><td>5 (D)</td></tr>
<tr><td>C</td><td>0✱</td><td>2✱</td><td>3✱</td><td>1✱</td><td>3 (D)</td><td>8 (C)</td><td>5 (D)</td></tr>
<tr><td>E</td><td>0✱</td><td>2✱</td><td>3✱</td><td>1✱</td><td>3✱</td><td>8 (C)</td><td>5 (D)</td></tr>
<tr><td>G</td><td>0✱</td><td>2✱</td><td>3✱</td><td>1✱</td><td>3✱</td><td>6 (G)</td><td>5✱</td></tr>
<tr><td>F</td><td>0✱</td><td>2✱</td><td>3✱</td><td>1✱</td><td>3✱</td><td>6✱</td><td>5✱</td></tr></table></div>
<p>(C and E tie at 3; selecting E first, as the slide does, gives the same final values.)</p>
<div class="tw"><table><tr><th>Vertex</th><th>Distance</th><th class="l">Path</th></tr>
<tr><td>B</td><td>2</td><td class="l">A→B</td></tr><tr><td>C</td><td>3</td><td class="l">A→D→C</td></tr><tr><td>D</td><td>1</td><td class="l">A→D</td></tr>
<tr><td>E</td><td>3</td><td class="l">A→D→E</td></tr><tr><td>F</td><td>6</td><td class="l">A→D→G→F</td></tr><tr><td>G</td><td>5</td><td class="l">A→D→G</td></tr></table></div>`},
    {q: 'Apply Dijkstra\'s algorithm from A to the digraph with arcs A→B 10, A→C 3, B→C 1, C→B 4, B→D 2, C→D 8, C→E 2, D→E 7, E→D 9. Show each relaxation that changes a distance, and draw the shortest-path tree. (8 marks)', m: 8, ans: String.raw`<div class="tw"><table><tr><th>Select</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th class="l">Changes</th></tr>
<tr><td>A</td><td>0✱</td><td>10 (A)</td><td>3 (A)</td><td>∞</td><td>∞</td><td class="l">B ∞→10, C ∞→3</td></tr>
<tr><td>C</td><td>0✱</td><td>7 (C)</td><td>3✱</td><td>11 (C)</td><td>5 (C)</td><td class="l">B 10→7, D ∞→11, E ∞→5</td></tr>
<tr><td>E</td><td>0✱</td><td>7 (C)</td><td>3✱</td><td>11 (C)</td><td>5✱</td><td class="l">E→D: 14, no change</td></tr>
<tr><td>B</td><td>0✱</td><td>7✱</td><td>3✱</td><td>9 (B)</td><td>5✱</td><td class="l">D 11→9</td></tr>
<tr><td>D</td><td>0✱</td><td>7✱</td><td>3✱</td><td>9✱</td><td>5✱</td><td class="l">none</td></tr></table></div>
<p class="ans">Distances: B 7 (A→C→B), C 3 (A→C), D 9 (A→C→B→D), E 5 (A→C→E). Shortest-path tree: A→C, C→B, B→D, C→E.</p>`},
    {q: 'Prove that when Dijkstra\'s algorithm selects a vertex u, dist[u] equals the true shortest distance, assuming non-negative weights. Use your proof to explain why the algorithm can fail with a negative edge. (6 marks)', m: 6, ans: String.raw`<p><b>Claim:</b> when u is selected, $dist[u] = \delta(s, u)$. Proof by contradiction. Let u be the first vertex selected with $dist[u] &gt; \delta(s, u)$, and let P be a shortest path from s to u. P starts at s (finished) and ends at u (unfinished), so it has a first edge $x \to y$ with x finished and y unfinished.</p>
<ol><li>x was finished correctly (u is the first wrong one), and edge $x \to y$ was relaxed then, so $dist[y] \le \delta(s, x) + w(x, y) = \delta(s, y)$.</li>
<li>All weights are $\ge 0$, so the part of P from y to u has weight $\ge 0$: $\delta(s, y) \le \delta(s, u) &lt; dist[u]$.</li>
<li>Hence $dist[y] &lt; dist[u]$, and the algorithm would have selected y, not u. Contradiction.</li></ol>
<p><b>Negative edges:</b> step 2 fails. With A→B 2, A→C 3, C→B −2, B is selected with dist 2, but the path A→C→B (through the unfinished C) has length 1; the part after leaving the finished set is negative, so it is shorter.</p>`},
    {q: 'Explain how the complexity of Dijkstra\'s algorithm depends on the data structures used. For a road network with 10 000 junctions and 25 000 roads, which implementation would you choose? (5 marks)', m: 5, ans: String.raw`<ul><li><b>Cost matrix + linear search:</b> each of the n selections scans n distances, and relaxing scans a row of n entries: $O(n^2)$. Space $O(n^2)$.</li>
<li><b>Adjacency lists + binary heap:</b> n extract-min operations and at most e decrease-key operations, each $O(\log n)$: $O((n + e)\log n)$. Space $O(n + e)$.</li></ul>
<p>Road network: $n = 10^4$, $e = 2.5 \times 10^4$, very sparse. Matrix: $n^2 = 10^8$ steps and $10^8$ cells of memory. Heap: about $(3.5 \times 10^4)\times 14 \approx 5 \times 10^5$ steps. Choose adjacency lists with a binary heap. (The matrix version is only better for dense graphs, $e \approx n^2$.)</p>`}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var G = {
    d: {nm: 'ABCDEF', dir: true, w: 440, h: 190, P: [[30, 95], [150, 25], [150, 165], [290, 25], [290, 165], [410, 95]],
        E: [[0, 1, 10], [0, 2, 3], [2, 1, 4], [1, 3, 2], [2, 3, 8], [2, 4, 2], [4, 3, 5], [3, 5, 3], [4, 5, 9]]},
    u: {nm: 'ABCDEFG', dir: false, w: 490, h: 190, P: [[30, 95], [130, 25], [130, 165], [240, 95], [350, 165], [350, 25], [460, 95]],
        E: [[0, 1, 4], [0, 2, 3], [1, 2, 6], [1, 3, 5], [2, 3, 7], [2, 4, 8], [3, 4, 2], [3, 5, 9], [4, 5, 10], [4, 6, 11], [5, 6, 1]]},
    s: {nm: 'ABCDEFG', dir: true, w: 370, h: 225, P: [[120, 40], [250, 40], [55, 113], [185, 113], [315, 113], [120, 186], [250, 186]],
        E: [[0, 1, 2], [0, 3, 1], [1, 3, 3], [1, 4, 10], [2, 0, 4], [2, 5, 5], [3, 2, 2], [3, 4, 2], [3, 5, 8], [3, 6, 4], [4, 6, 6], [6, 5, 1]]}
  };
  var g, frames = [], fi = 0;
  function fmt(x) { return x === Infinity ? '∞' : String(x); }
  function setSources() {
    var sel = q('src'), old = sel.value, h = '';
    for (var i = 0; i < g.nm.length; i++) h += '<option' + (g.nm[i] === old ? ' selected' : '') + '>' + g.nm[i] + '</option>';
    sel.innerHTML = h;
  }
  function build() {
    g = G[q('gr').value]; setSources();
    var n = g.nm.length, s = g.nm.indexOf(q('src').value), dist = [], par = [], done = [], i, fr = [], rows = [];
    if (s < 0) s = 0;
    for (i = 0; i < n; i++) { dist.push(Infinity); par.push(-1); done.push(false); }
    dist[s] = 0;
    function row(lab) { var r = '<tr><td>' + lab + '</td>'; for (var v = 0; v < n; v++) r += '<td>' + fmt(dist[v]) + (done[v] ? '✱' : (par[v] >= 0 ? ' (' + g.nm[par[v]] + ')' : '')) + '</td>'; return r + '</tr>'; }
    function snap(cur, msg) { fr.push({cur: cur, done: done.slice(), par: par.slice(), rows: rows.slice(), msg: msg}); }
    rows.push(row('init'));
    snap(-1, 'Initialise: dist[' + g.nm[s] + '] = 0, every other distance ∞.');
    for (var k = 0; k < n; k++) {
      var u = -1;
      for (i = 0; i < n; i++) if (!done[i] && (u === -1 || dist[i] < dist[u])) u = i;
      if (u === -1 || dist[u] === Infinity) { snap(-1, 'Every remaining vertex has distance ∞: unreachable. Stop.'); break; }
      done[u] = true;
      var ch = [];
      g.E.forEach(function (e) {
        var v = -1;
        if (e[0] === u) v = e[1]; else if (!g.dir && e[1] === u) v = e[0];
        if (v >= 0 && !done[v]) {
          var nd = dist[u] + e[2];
          if (nd < dist[v]) { ch.push(g.nm[v] + ': ' + fmt(dist[v]) + ' → ' + dist[u] + ' + ' + e[2] + ' = ' + nd); dist[v] = nd; par[v] = u; }
          else ch.push(g.nm[v] + ': ' + dist[u] + ' + ' + e[2] + ' = ' + nd + ' is not less than ' + fmt(dist[v]) + ', no change');
        }
      });
      rows.push(row(g.nm[u]));
      snap(u, 'Select ' + g.nm[u] + ' (dist ' + dist[u] + ') and mark it final. ' + (ch.length ? 'Relax: ' + ch.join('; ') + '.' : 'No unfinished neighbours to relax.'));
    }
    var paths = [];
    for (i = 0; i < n; i++) {
      if (dist[i] === Infinity) { paths.push(g.nm[i] + ': unreachable'); continue; }
      var p = [], x = i; while (x !== -1) { p.unshift(g.nm[x]); x = par[x]; }
      paths.push(g.nm[i] + ' = ' + dist[i] + ' via ' + p.join('→'));
    }
    snap(-1, 'Done. ' + paths.join('; ') + '.');
    frames = fr; fi = 0; draw();
  }
  function draw() {
    var f = frames[fi], n = g.nm.length, s = ['<svg viewBox="0 0 ' + g.w + ' ' + g.h + '" class="fig" role="img" aria-label="Dijkstra state" style="max-width:' + g.w + 'px">'];
    g.E.forEach(function (e) {
      var a = g.P[e[0]], b = g.P[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      var tr = f.par[e[1]] === e[0] || (!g.dir && f.par[e[0]] === e[1]);
      var ex = b[0] - ux * 14, ey = b[1] - uy * 14, lx = g.dir ? ex - ux * 6 : ex, ly = g.dir ? ey - uy * 6 : ey;
      var c = tr ? 'green' : 'gray';
      s.push('<line x1="' + (a[0] + ux * 14) + '" y1="' + (a[1] + uy * 14) + '" x2="' + lx + '" y2="' + ly + '" class="s-' + c + '" stroke-width="' + (tr ? '3.5' : '1.6') + '"/>');
      if (g.dir) { var bx = ex - ux * 9, by = ey - uy * 9; s.push('<polygon class="d-' + c + '" points="' + ex + ',' + ey + ' ' + (bx - uy * 4) + ',' + (by + ux * 4) + ' ' + (bx + uy * 4) + ',' + (by - ux * 4) + '"/>'); }
      var nx = -uy, ny = ux; if (ny > 0 || (ny === 0 && nx > 0)) { nx = -nx; ny = -ny; }
      var tx = (a[0] + b[0]) / 2 + nx * 9, ty = (a[1] + b[1]) / 2 + ny * 9;
      s.push('<rect x="' + (tx - 9) + '" y="' + (ty - 8) + '" width="18" height="15" rx="3" class="f-bg"/>');
      s.push('<text x="' + tx + '" y="' + (ty + 4) + '" class="' + (tr ? 't-green' : 't-mute') + '" font-size="12" text-anchor="middle">' + e[2] + '</text>');
    });
    g.P.forEach(function (p, k) {
      var c = f.cur === k ? 'amber' : (f.done[k] ? 'green' : 'blue');
      s.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" class="s-' + c + ' f-' + c + '" stroke-width="2"/>');
      if (f.cur === k) s.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="19" fill="none" class="s-amber" stroke-width="2" stroke-dasharray="3 2"/>');
      s.push('<text x="' + p[0] + '" y="' + (p[1] + 4.5) + '" class="t-' + c + '" font-size="13" font-weight="600" text-anchor="middle">' + g.nm[k] + '</text>');
    });
    s.push('</svg>');
    var head = '<tr><th>Select</th>'; for (var v = 0; v < n; v++) head += '<th>' + g.nm[v] + '</th>';
    q('pic').innerHTML = s.join('');
    q('log').innerHTML = '<p><b>Step ' + fi + ' of ' + (frames.length - 1) + ':</b> ' + f.msg + '</p><div class="tw"><table>' + head + '</tr>' + f.rows.join('') + '</table></div>';
  }
  q('nx').addEventListener('click', function () { if (fi < frames.length - 1) { fi++; draw(); } });
  q('all').addEventListener('click', function () { fi = frames.length - 1; draw(); });
  q('rs').addEventListener('click', build);
  q('gr').addEventListener('change', build);
  q('src').addEventListener('change', build);
  build();
  })(root); }
});
