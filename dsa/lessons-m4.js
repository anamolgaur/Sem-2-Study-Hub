COURSE.lessons.push({
  id: 'm4-1',
  mod: 4,
  title: 'Trees: terminology and general trees',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Stacks, queues and linked lists are linear: every item has one successor. A tree is the first non-linear structure: an item can have many successors, which is exactly what hierarchies (folders, family trees, org charts, arithmetic expressions) need.</p>

<h2>1. Why a non-linear structure?</h2>
<p>Think of the folders on your laptop. <code>C:</code> contains <code>Users</code> and <code>Program Files</code>; <code>Users</code> contains one folder per user; each of those contains <code>Documents</code>, <code>Downloads</code> and so on. A list cannot show "contains" naturally, but a tree can. Trees also give fast searching: a balanced binary search tree (lesson m4-6 onwards) finds one key among a million in about 20 comparisons, against up to a million for a linked list.</p>

<div class="box def"><p class="t">Definition: tree (recursive)</p>
<p>A <b>tree</b> T is a finite set of one or more <b>nodes</b> such that</p>
<ol><li>there is one specially designated node called the <b>root</b>, and</li>
<li>the remaining nodes are partitioned into $n \ge 0$ disjoint sets $T_1, T_2, \dots, T_n$, each of which is itself a tree. These are the <b>subtrees</b> of the root.</li></ol>
<p>Consequences: a tree with $n$ nodes has exactly $n-1$ edges, there are no cycles, and there is exactly one path between any two nodes.</p></div>

<svg viewBox="0 0 214 210" class="fig" role="img" aria-label="tree, preorder A B E K F C G D H I J" style="max-width:214px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="22" y1="139" x2="22" y2="161"/><line x1="34.3" y1="86.3" x2="26.7" y2="109.7"/><line x1="43.7" y1="86.3" x2="51.3" y2="109.7"/><line x1="90" y1="87" x2="90" y2="109"/><line x1="149.8" y1="84.6" x2="132.2" y2="111.4"/><line x1="158" y1="87" x2="158" y2="109"/><line x1="166.2" y1="84.6" x2="183.8" y2="111.4"/><line x1="87.2" y1="29.9" x2="50.3" y2="62.1"/><line x1="96.1" y1="34.8" x2="92.4" y2="57.2"/><line x1="109.8" y1="29.9" x2="146.7" y2="62.1"/></g><circle cx="22" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="180">K</text><circle cx="22" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="22" y="128">E</text><circle cx="56" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="128">F</text><circle cx="39" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="39" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">G</text><circle cx="90" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="90" y="76">C</text><circle cx="124" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="124" y="128">H</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">I</text><circle cx="192" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="192" y="128">J</text><circle cx="158" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="158" y="76">D</text><circle cx="98.5" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="98.5" y="24">A</text></g></svg>
<p>This general tree has 11 nodes and 10 edges. It is drawn upside down compared with a real tree: the root is at the top and the leaves at the bottom. Every term below is explained on this figure.</p>

<h2>2. Terminology</h2>
<div class="tw"><table>
<tr><th class="l">Term</th><th class="l">Meaning</th><th class="l">In the figure</th></tr>
<tr><td class="l">Root</td><td class="l">the only node with no parent</td><td class="l">A</td></tr>
<tr><td class="l">Edge (branch)</td><td class="l">a link from a parent to a child</td><td class="l">10 edges (11 nodes − 1)</td></tr>
<tr><td class="l">Parent / child</td><td class="l">if an edge goes from X down to Y, X is the parent of Y and Y is a child of X</td><td class="l">B is the parent of E and F</td></tr>
<tr><td class="l">Siblings</td><td class="l">children of the same parent</td><td class="l">H, I, J; also B, C, D</td></tr>
<tr><td class="l">Leaf (terminal / external node)</td><td class="l">node with no children (degree 0)</td><td class="l">K, F, G, H, I, J</td></tr>
<tr><td class="l">Internal (non-terminal) node</td><td class="l">node with at least one child</td><td class="l">A, B, C, D, E</td></tr>
<tr><td class="l">Degree of a node</td><td class="l">number of children (subtrees) of that node</td><td class="l">deg(A) = 3, deg(C) = 1, deg(K) = 0</td></tr>
<tr><td class="l">Degree of the tree</td><td class="l">maximum degree of any node</td><td class="l">3</td></tr>
<tr><td class="l">Level</td><td class="l">root is at level 0; a child is one level below its parent</td><td class="l">level(E) = 2, level(K) = 3</td></tr>
<tr><td class="l">Path, path length</td><td class="l">sequence of nodes joined by edges; length = number of edges</td><td class="l">A-B-E-K has length 3</td></tr>
<tr><td class="l">Ancestor / descendant</td><td class="l">any node on the path from the root to X (excluding X) is an ancestor of X; X is their descendant</td><td class="l">ancestors of K: E, B, A</td></tr>
<tr><td class="l">Depth of a node</td><td class="l">length of the path from the root to it (= its level)</td><td class="l">depth(B) = 1</td></tr>
<tr><td class="l">Height of a node</td><td class="l">length of the longest path from it down to a leaf</td><td class="l">height(B) = 2 (B-E-K)</td></tr>
<tr><td class="l">Height of the tree</td><td class="l">height of the root = largest level number</td><td class="l">3</td></tr>
<tr><td class="l">Subtree</td><td class="l">a node together with all its descendants</td><td class="l">D, H, I, J</td></tr>
<tr><td class="l">Forest</td><td class="l">a set of disjoint trees; deleting the root of a tree leaves a forest</td><td class="l">remove A: 3 trees rooted at B, C, D</td></tr>
</table></div>

<div class="box"><p class="t">Key idea: conventions used in this course</p>
<ul>
<li>Root at <b>level 0</b>; height counted in <b>edges</b>, so a single node has height 0 and an empty tree has height −1.</li>
<li>Some textbooks (Lipschutz) define the <b>depth or height of a tree as the number of nodes</b> on the longest branch, which is our height + 1. With that convention a one-node tree has depth 1. Both are accepted in VIT exams if you <b>state your convention</b> in the first line of the answer.</li>
<li>Useful counts: $\text{edges} = n - 1$; $\sum \text{degrees} = n - 1$ (each edge gives one child).</li>
</ul></div>

<h3>Depth and height of a node (the slide definitions)</h3>
<div class="box def"><p class="t">Definition: depth and height (edges)</p>
<ul><li><b>Depth of a node</b> = number of edges on the path from the root down to it. The root has depth 0, so depth = level.</li>
<li><b>Height of a node</b> = number of edges on the <b>longest</b> path from it down to a leaf. Every leaf has height 0.</li>
<li><b>Height of the tree</b> = height of the root = the maximum depth of any node.</li></ul></div>
<svg viewBox="0 0 479.2 218" class="fig" role="img" aria-label="slide-style tree A with children B and C; B has children D and E; D has H and I; E has J; C has F and G; each node labelled with depth d and height h" style="max-width:479.2px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(119.6,0)"><g class="s-gray" stroke-width="1.4"><line x1="119.7" y1="33.6" x2="89.1" y2="64.4"/><line x1="140.8" y1="33.6" x2="171.4" y2="64.4"/><line x1="70.2" y1="87.5" x2="52.3" y2="114.5"/><line x1="86.8" y1="87.5" x2="104.7" y2="114.5"/><line x1="37.9" y1="140.7" x2="27.1" y2="165.3"/><line x1="50.1" y1="140.7" x2="60.9" y2="165.3"/><line x1="113" y1="142" x2="113" y2="164"/><line x1="175.9" y1="88.7" x2="165.1" y2="113.3"/><line x1="188.1" y1="88.7" x2="198.9" y2="113.3"/></g><circle cx="130.2" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="130.2" y="27">A</text><text x="143.2" y="10" font-size="10" text-anchor="start" class="t-purple">d0 h3</text><circle cx="78.5" cy="75" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="78.5" y="79">B</text><text x="91.5" y="62" font-size="10" text-anchor="start" class="t-purple">d1 h2</text><circle cx="44" cy="127" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="44" y="131">D</text><text x="57" y="114" font-size="10" text-anchor="start" class="t-purple">d2 h1</text><circle cx="21" cy="179" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="183">H</text><text x="34" y="166" font-size="10" text-anchor="start" class="t-purple">d3 h0</text><circle cx="67" cy="179" r="15" class="s-green f-green" stroke-width="1.6"/><text x="67" y="183">I</text><text x="80" y="166" font-size="10" text-anchor="start" class="t-purple">d3 h0</text><circle cx="113" cy="127" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="113" y="131">E</text><text x="126" y="114" font-size="10" text-anchor="start" class="t-purple">d2 h1</text><circle cx="113" cy="179" r="15" class="s-green f-green" stroke-width="1.6"/><text x="113" y="183">J</text><text x="126" y="166" font-size="10" text-anchor="start" class="t-purple">d3 h0</text><circle cx="182" cy="75" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="182" y="79">C</text><text x="195" y="62" font-size="10" text-anchor="start" class="t-purple">d1 h1</text><circle cx="159" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="159" y="131">F</text><text x="172" y="114" font-size="10" text-anchor="start" class="t-purple">d2 h0</text><circle cx="205" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="205" y="131">G</text><text x="218" y="114" font-size="10" text-anchor="start" class="t-purple">d2 h0</text></g><text x="239.6" y="213" font-size="11" class="t-acc">d = depth (edges from the root), h = height (edges down to the deepest leaf)</text></g></svg>
<p>Colour key used in all Module 4 tree pictures: <span class="hl-y">amber = root</span>, <span class="hl-b">blue = internal node</span>, <span class="hl-g">green = leaf</span>. Dashed purple marks a node just inserted, and a red double ring marks a node where a rule is broken (for example an unbalanced AVL node).</p>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">In the tree above (A at the root, B the parent of D and E, leaves H, I, J, F, G) name: the parent of D, the children of B, the ancestors of E, the descendants of B, two siblings, the internal nodes, and the depth and height of B.</p>
<p class="sol">Solution</p>
<ol><li>Parent of D: B (its immediate predecessor). Children of B: D and E (its immediate successors).</li><li>Ancestors of E: every node on the path from the root to E, excluding E itself: A and B.</li><li>Descendants of B: D, E, H, I, J (everything in the subtree of B except B).</li><li>Siblings share a parent: F and G (both children of C); also D and E, and H and I.</li><li>Internal nodes (at least one child): A, B, C, D, E. Leaves: H, I, J, F, G.</li><li>Depth(B) = 1 (one edge A-B). Height(B) = 2 (the longest downward path B-D-H has 2 edges).</li></ol>
<p class="ans">Answer: parent B; children D, E; ancestors of E = A, B; depth(B) = 1, height(B) = 2.</p></div>

<p>Heights are found <b>bottom up</b>: a node's height is 1 + the largest height among its children, so you must know the children first. Click through it:</p>
<div class="steps">
<div class="st"><b>Step 1.</b> Leaves first: H, I, J, F and G have height 0.</div>
<div class="st"><b>Step 2.</b> D has children H (0) and I (0): height(D) = 1 + max(0, 0) = 1. E has only J (0): height(E) = 1.</div>
<div class="st"><b>Step 3.</b> B has children D (1) and E (1): height(B) = 1 + 1 = 2.</div>
<div class="st"><b>Step 4.</b> C has children F (0) and G (0): height(C) = 1.</div>
<div class="st"><b>Step 5.</b> A has children B (2) and C (1): height(A) = 1 + 2 = 3, so the tree has height 3 (and depth in nodes 4).</div>
<div class="st"><b>Check.</b> The deepest nodes H, I, J have depth 3 = height of the tree. This order (children before the parent) is exactly the <b>postorder</b> you will meet in lesson m4-3.</div>
</div>

<h3>General tree versus binary tree</h3>
<p>Your slides list three kinds: general trees, binary trees and binary search trees. The first two differ like this:</p>
<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">General tree</th><th class="l">Binary tree</th></tr>
<tr><td class="l">Children per node</td><td class="b">any number (out-degree up to n)</td><td class="g">at most 2</td></tr>
<tr><td class="l">Order of subtrees</td><td class="y">unordered (no first or second child is special)</td><td class="g">ordered: left and right are different</td></tr>
<tr><td class="l">Can it be empty?</td><td class="r">no, it has at least the root</td><td class="g">yes, the empty binary tree exists</td></tr>
<tr><td class="l">In-degree of a node</td><td class="b">1 (0 for the root)</td><td class="b">1 (0 for the root)</td></tr>
<tr><td class="l">Node structure in C</td><td class="y">variable: array or list of children, or LCRS</td><td class="g">fixed: data, left, right</td></tr>
<tr><td class="l">Typical use</td><td class="l">folders, org charts, the DOM</td><td class="l">expression trees, BST, AVL, heaps</td></tr>
</table></div>
<div class="reveal"><button type="button" class="btn">Try it first: is a binary tree a special general tree?</button><div hidden><p>Not exactly. A general tree cannot be empty and its subtrees are unordered, while a binary tree may be empty and distinguishes left from right. So the binary trees A(B, ) (B on the left) and A( , B) (B on the right) are <b>different</b> binary trees but the <b>same</b> general tree.</p></div></div>
<h2>3. Where trees appear</h2>
<ul>
<li>File systems and organisation charts (general trees).</li>
<li>Expression trees in compilers (binary trees, lesson m4-5).</li>
<li>Binary search trees, AVL trees, B-trees in databases: fast search, insert and delete.</li>
<li>Heaps: priority queues and heap sort (lessons m4-8, m4-9).</li>
<li>Decision trees, game trees, Huffman coding trees, the HTML DOM of a web page.</li>
</ul>

<h2>4. Representing a general tree as a binary tree (left child, right sibling)</h2>
<p>A general tree can have any number of children per node, so a node with a fixed number of pointer fields does not fit. The standard fix gives every node exactly two pointers:</p>
<div class="box formula"><p class="t">Rule: left-child right-sibling (LCRS)</p>
<ul><li><b>LEFT</b> pointer → the node's <b>first (leftmost) child</b>.</li>
<li><b>RIGHT</b> pointer → the node's <b>next sibling</b> (the brother immediately to its right).</li></ul>
<p>The result is a binary tree whose root has no right child (the root has no siblings).</p></div>
<svg viewBox="0 0 648 386" class="fig" role="img" aria-label="general tree: tree, preorder A B E K F C G D H I J; binary (LCRS) form: tree, preorder A B E K F C G D H I J" style="max-width:648px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="22" y1="139" x2="22" y2="161"/><line x1="34.3" y1="86.3" x2="26.7" y2="109.7"/><line x1="43.7" y1="86.3" x2="51.3" y2="109.7"/><line x1="90" y1="87" x2="90" y2="109"/><line x1="149.8" y1="84.6" x2="132.2" y2="111.4"/><line x1="158" y1="87" x2="158" y2="109"/><line x1="166.2" y1="84.6" x2="183.8" y2="111.4"/><line x1="87.2" y1="29.9" x2="50.3" y2="62.1"/><line x1="96.1" y1="34.8" x2="92.4" y2="57.2"/><line x1="109.8" y1="29.9" x2="146.7" y2="62.1"/></g><circle cx="22" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="180">K</text><circle cx="22" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="22" y="128">E</text><circle cx="56" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="128">F</text><circle cx="39" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="39" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">G</text><circle cx="90" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="90" y="76">C</text><circle cx="124" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="124" y="128">H</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">I</text><circle cx="192" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="192" y="128">J</text><circle cx="158" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="158" y="76">D</text><circle cx="98.5" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="98.5" y="24">A</text><text x="107" y="380" font-size="11" class="t-acc">general tree</text></g><line x1="222" y1="185" x2="252" y2="185" class="s-acc" stroke-width="1.6"/><polygon points="258,185 251,181 251,189" class="d-acc"/><g transform="translate(264,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="136.6" x2="30.2" y2="163.4"/><line x1="64.2" y1="136.6" x2="81.8" y2="163.4"/><line x1="112.1" y1="81.1" x2="67.9" y2="114.9"/><line x1="135.9" y1="81.1" x2="180.1" y2="114.9"/><line x1="183.8" y1="136.6" x2="166.2" y2="163.4"/><line x1="206" y1="129.4" x2="314" y2="170.6"/><line x1="234.2" y1="240.6" x2="251.8" y2="267.4"/><line x1="268.2" y1="292.6" x2="285.8" y2="319.4"/><line x1="314.6" y1="182.8" x2="239.4" y2="221.2"/><line x1="347.3" y1="23.2" x2="138.7" y2="68.8"/></g><circle cx="22" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="180">K</text><circle cx="56" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="128">E</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">F</text><circle cx="124" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="76">B</text><circle cx="158" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="180">G</text><circle cx="192" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="128">C</text><circle cx="226" cy="228" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="226" y="232">H</text><circle cx="260" cy="280" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="284">I</text><circle cx="294" cy="332" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="336">J</text><circle cx="328" cy="176" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="328" y="180">D</text><circle cx="362" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="362" y="24">A</text><text x="192" y="380" font-size="11" class="t-acc">binary (LCRS) form</text></g></svg>
<p>Read the binary form like this: from A go LEFT to its first child B; from B go RIGHT along the siblings C and D. From B go LEFT to its first child E, whose sibling F hangs to the RIGHT of E. And so on.</p>
<pre><code>struct gnode {              /* general tree node, LCRS form */
    char data;
    struct gnode *child;     /* first child   (plays the LEFT role)  */
    struct gnode *sibling;   /* next sibling  (plays the RIGHT role) */
};</code></pre>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">For the general tree in section 1 find: (a) the leaves and internal nodes, (b) the degree of each internal node and of the tree, (c) the level of every node and the height of the tree, (d) the ancestors of K and the descendants of B.</p>
<p class="sol">Solution</p>
<ol><li>Leaves (no children): K, F, G, H, I, J (6 leaves). Internal nodes: A, B, C, D, E (5).</li>
<li>deg(A) = 3, deg(B) = 2, deg(C) = 1, deg(D) = 3, deg(E) = 1. Degree of tree = max = 3. Check: $3+2+1+3+1 = 10 = n - 1$.</li>
<li>Level 0: A. Level 1: B, C, D. Level 2: E, F, G, H, I, J. Level 3: K. Height = largest level = 3.</li>
<li>Ancestors of K: the path from the root is A-B-E-K, so E, B, A. Descendants of B: E, F, K.</li></ol>
<p class="ans">Answer: 6 leaves, 5 internal nodes, tree degree 3, height 3 (or depth 4 if counted in nodes).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A tree has 4 nodes of degree 3, 3 nodes of degree 2, 5 nodes of degree 1 and the rest are leaves. How many leaves are there?</p>
<p class="sol">Solution</p>
<ol><li>Let L be the number of leaves. Total nodes $n = 4 + 3 + 5 + L = 12 + L$.</li>
<li>Every edge gives exactly one child, so edges $= \sum \text{degrees} = 4(3) + 3(2) + 5(1) + L(0) = 23$.</li>
<li>A tree has $n - 1$ edges: $12 + L - 1 = 23$, so $L = 12$.</li></ol>
<p class="ans">Answer: 12 leaves (24 nodes, 23 edges).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Convert the general tree R(S(V,W), T, U(X(Z), Y)) to its binary (left child, right sibling) form and state its preorder.</p>
<p class="sol">Solution</p>
<ol><li>R: LEFT = first child S; R has no sibling, so RIGHT = NULL.</li>
<li>S: LEFT = V; RIGHT = next sibling T. T: LEFT = NULL (no children); RIGHT = U. U: LEFT = X; RIGHT = NULL.</li>
<li>V: RIGHT = W. X: LEFT = Z; RIGHT = Y.</li>
<li>Preorder of the binary form (node, left, right): R S V W T U X Z Y. It equals the preorder of the general tree, a useful self-check.</li></ol>
<svg viewBox="0 0 546 334" class="fig" role="img" aria-label="general: tree, preorder R S V W T U X Z Y; binary form: tree, preorder R S V W T U X Z Y" style="max-width:546px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="34.3" y1="86.3" x2="26.7" y2="109.7"/><line x1="43.7" y1="86.3" x2="51.3" y2="109.7"/><line x1="124" y1="139" x2="124" y2="161"/><line x1="136.3" y1="86.3" x2="128.7" y2="109.7"/><line x1="145.7" y1="86.3" x2="153.3" y2="109.7"/><line x1="79.5" y1="30.7" x2="49.5" y2="61.3"/><line x1="90" y1="35" x2="90" y2="57"/><line x1="100.5" y1="30.7" x2="130.5" y2="61.3"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">V</text><circle cx="56" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="128">W</text><circle cx="39" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="39" y="76">S</text><circle cx="90" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="76">T</text><circle cx="124" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="124" y="180">Z</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">X</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">Y</text><circle cx="141" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="141" y="76">U</text><circle cx="90" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="90" y="24">R</text><text x="90" y="328" font-size="11" class="t-acc">general</text></g><line x1="188" y1="159" x2="218" y2="159" class="s-acc" stroke-width="1.6"/><polygon points="224,159 217,155 217,163" class="d-acc"/><g transform="translate(230,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="136.6" x2="47.8" y2="163.4"/><line x1="78.1" y1="81.1" x2="33.9" y2="114.9"/><line x1="98.2" y1="84.6" x2="115.8" y2="111.4"/><line x1="138" y1="129.4" x2="246" y2="170.6"/><line x1="183.8" y1="240.6" x2="166.2" y2="267.4"/><line x1="200.2" y1="240.6" x2="217.8" y2="267.4"/><line x1="248.1" y1="185.1" x2="203.9" y2="218.9"/><line x1="279.5" y1="23.7" x2="104.5" y2="68.3"/></g><circle cx="22" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="22" y="128">V</text><circle cx="56" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="180">W</text><circle cx="90" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="90" y="76">S</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">T</text><circle cx="158" cy="280" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="284">Z</text><circle cx="192" cy="228" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="232">X</text><circle cx="226" cy="280" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="284">Y</text><circle cx="260" cy="176" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="180">U</text><circle cx="294" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="294" y="24">R</text><text x="158" y="328" font-size="11" class="t-acc">binary form</text></g></svg>
<p class="ans">Answer: as drawn; preorder R S V W T U X Z Y.</p></div>

<h2>5. A general tree in C</h2>
<p>Your slide stores the children in a C++ <code>vector&lt;Node*&gt;</code>. In C the simplest equivalent is the LCRS node from section 4: walking the <code>child</code> pointer and then the <code>sibling</code> chain visits all the children of a node, so degree, height, leaf count and preorder are short loops.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct gnode {                 /* general tree node in LCRS form */
    char data;
    struct gnode *child;       /* first child  */
    struct gnode *sibling;     /* next sibling */
};

struct gnode *make(char d) {
    struct gnode *p = malloc(sizeof *p);
    p-&gt;data = d;
    p-&gt;child = p-&gt;sibling = NULL;
    return p;
}

void add_child(struct gnode *parent, struct gnode *c) {   /* append as last child */
    if (parent-&gt;child == NULL) { parent-&gt;child = c; return; }
    struct gnode *q = parent-&gt;child;
    while (q-&gt;sibling != NULL) q = q-&gt;sibling;
    q-&gt;sibling = c;
}

int degree(struct gnode *p) {             /* number of children */
    int d = 0;
    for (struct gnode *c = p-&gt;child; c != NULL; c = c-&gt;sibling) d++;
    return d;
}

int height(struct gnode *p) {             /* edges; a leaf has height 0 */
    int h = -1;
    for (struct gnode *c = p-&gt;child; c != NULL; c = c-&gt;sibling) {
        int hc = height(c);
        if (hc &gt; h) h = hc;
    }
    return h + 1;
}

int leaves(struct gnode *p) {
    if (p-&gt;child == NULL) return 1;
    int s = 0;
    for (struct gnode *c = p-&gt;child; c != NULL; c = c-&gt;sibling) s += leaves(c);
    return s;
}

void preorder(struct gnode *p) {
    printf("%c ", p-&gt;data);
    for (struct gnode *c = p-&gt;child; c != NULL; c = c-&gt;sibling) preorder(c);
}

int main(void) {
    struct gnode *n[11];
    const char *names = "ABCDEFGHIJK";
    for (int i = 0; i &lt; 11; i++) n[i] = make(names[i]);
    /* A(B(E(K),F), C(G), D(H,I,J)) */
    add_child(n[0], n[1]); add_child(n[0], n[2]); add_child(n[0], n[3]);
    add_child(n[1], n[4]); add_child(n[1], n[5]); add_child(n[4], n[10]);
    add_child(n[2], n[6]);
    add_child(n[3], n[7]); add_child(n[3], n[8]); add_child(n[3], n[9]);
    printf("Preorder: "); preorder(n[0]); printf("\n");
    printf("deg(A) = %d, deg(D) = %d, deg(K) = %d\n", degree(n[0]), degree(n[3]), degree(n[10]));
    printf("height = %d, leaves = %d\n", height(n[0]), leaves(n[0]));
    return 0;
}</code></pre>
<p>Output (compiled and run):</p>
<pre><code>Preorder: A B E K F C G D H I J 
deg(A) = 3, deg(D) = 3, deg(K) = 0
height = 3, leaves = 6</code></pre>

<div class="box formula"><p class="t">Formulas for counting</p>
<ul><li>Any tree: $\text{edges} = n - 1$ and $\sum_{\text{nodes}} \text{degree} = n - 1$.</li>
<li>Tree of degree $k$: at most $k^i$ nodes on level $i$, so at most $1 + k + \dots + k^h = \dfrac{k^{h+1} - 1}{k - 1}$ nodes when the height is $h$.</li>
<li><b>Full</b> $k$-ary tree (every internal node has exactly $k$ children) with $I$ internal nodes: $n = kI + 1$ and leaves $L = (k-1)I + 1$.</li></ul></div>
<svg viewBox="0 0 392.4 166" class="fig" role="img" aria-label="full ternary tree: root R, three internal children, nine leaves" style="max-width:392.4px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(39.2,0)"><g class="s-gray" stroke-width="1.4"><line x1="143.6" y1="29.8" x2="68.4" y2="68.2"/><line x1="157" y1="38" x2="157" y2="60"/><line x1="170.4" y1="29.8" x2="245.6" y2="68.2"/><line x1="46.8" y1="87.6" x2="29.2" y2="114.4"/><line x1="55" y1="90" x2="55" y2="112"/><line x1="63.2" y1="87.6" x2="80.8" y2="114.4"/><line x1="148.8" y1="87.6" x2="131.2" y2="114.4"/><line x1="157" y1="90" x2="157" y2="112"/><line x1="165.2" y1="87.6" x2="182.8" y2="114.4"/><line x1="250.8" y1="87.6" x2="233.2" y2="114.4"/><line x1="259" y1="90" x2="259" y2="112"/><line x1="267.2" y1="87.6" x2="284.8" y2="114.4"/></g><circle cx="157" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="157" y="27">R</text><circle cx="55" cy="75" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="79">a</text><circle cx="21" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="131">1</text><circle cx="55" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="55" y="131">2</text><circle cx="89" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="89" y="131">3</text><circle cx="157" cy="75" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="157" y="79">b</text><circle cx="123" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="123" y="131">4</text><circle cx="157" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="157" y="131">5</text><circle cx="191" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="191" y="131">6</text><circle cx="259" cy="75" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="259" y="79">c</text><circle cx="225" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="225" y="131">7</text><circle cx="259" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="259" y="131">8</text><circle cx="293" cy="127" r="15" class="s-green f-green" stroke-width="1.6"/><text x="293" y="131">9</text></g><text x="196.2" y="161" font-size="11" class="t-acc">full 3-ary tree: I = 4 internal nodes, L = 2(4) + 1 = 9 leaves</text></g></svg>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">A full ternary (3-ary) tree has 10 internal nodes. How many leaves and how many nodes does it have?</p>
<p class="sol">Solution</p>
<ol><li>Each internal node has exactly 3 children, so the number of edges is $3I = 30$.</li><li>Nodes $n = \text{edges} + 1 = 31$.</li><li>Leaves $L = n - I = 31 - 10 = 21$. Check with the formula $L = (k-1)I + 1 = 2(10) + 1 = 21$.</li></ol>
<p class="ans">Answer: 21 leaves, 31 nodes.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">What is the largest number of nodes a tree of degree 3 and height 2 (edges) can have? What is the smallest?</p>
<p class="sol">Solution</p>
<ol><li>Level 0 has 1 node, level 1 at most 3, level 2 at most $3^2 = 9$.</li><li>Maximum $= 1 + 3 + 9 = 13 = (3^3 - 1)/(3 - 1)$.</li><li>Minimum: height 2 needs a path of 3 nodes, and degree 3 needs one node with 3 children. The root with 3 children, one of which has a child, gives $1 + 3 + 1 = 5$ nodes.</li></ol>
<p class="ans">Answer: at most 13 nodes, at least 5.</p></div>

<div class="box tip"><p class="t">Exam tip: terminology questions</p>
<p>For a 10-mark "explain the terms" question, draw <b>one</b> tree of 10 to 12 nodes with at least one node of degree 3, then answer every term on that same figure (as in the model answers below). State "root at level 0, height in edges" in the first line. Examiners give marks for the example as much as for the definition.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: a tree has 31 edges. How many nodes? If 16 of them are leaves and it is binary, is that possible?</button><div hidden><p>Nodes = 31 + 1 = 32. A binary tree with 16 leaves has exactly 15 nodes of degree 2 ($n_0 = n_2 + 1$, lesson m4-2), leaving $32 - 16 - 15 = 1$ node of degree 1. So yes, it is possible.</p></div></div>
<div class="box exam"><p class="t">Past papers</p><p>Both supplied BACSE105 papers are CAT-1 papers (Modules 1 and 2), so neither asks about trees. Tree terminology appears in CAT-2 and the FAT, usually as a 2 to 5-mark "define with an example" part before a binary tree or BST question.</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Mixing up <b>degree of a node</b> (its number of children) with the <b>degree of the tree</b> (the maximum of those).</li>
<li>Counting the root as a leaf when it has children, or forgetting that a single-node tree's root <i>is</i> a leaf.</li>
<li>Mixing up depth (measured from the root down to the node) and height (from the node down to its deepest leaf).</li>
<li>Giving a height without stating whether you count edges or nodes. Write "height (edges) = 3" or "depth (nodes) = 4".</li>
<li>In the LCRS form, pointing RIGHT to a child. RIGHT always means the next <b>sibling</b>.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Root</div><div class="bk">The only node with no parent; depth 0.</div></div>
<div class="flip"><div class="fr">Leaf (external node)</div><div class="bk">A node with no children (degree 0); its height is 0.</div></div>
<div class="flip"><div class="fr">Depth vs height</div><div class="bk">Depth: edges from the root down to the node. Height: edges on the longest path from the node down to a leaf.</div></div>
<div class="flip"><div class="fr">Degree of a tree</div><div class="bk">The largest number of children of any node.</div></div>
<div class="flip"><div class="fr">Edges in a tree of n nodes</div><div class="bk">n − 1 (every node except the root has one parent edge).</div></div>
<div class="flip"><div class="fr">LCRS: LEFT and RIGHT</div><div class="bk">LEFT = first child, RIGHT = next sibling. Root of the binary form has no right child.</div></div>
<div class="flip"><div class="fr">Full k-ary tree with I internal nodes</div><div class="bk">n = kI + 1 nodes and L = (k − 1)I + 1 leaves.</div></div>
<div class="flip"><div class="fr">General vs binary tree</div><div class="bk">General: any degree, unordered, never empty. Binary: at most 2, left/right ordered, may be empty.</div></div>
</div>
`,
  quiz: [
    {q: 'A tree has 15 nodes. How many edges does it have?', o: ['15', '14', '16', 'It depends on the shape'], a: 1, w: 'Every node except the root has exactly one incoming edge from its parent, so edges = n − 1 = 14 whatever the shape.'},
    {q: 'The degree of a node is:', o: ['its level number', 'the number of its children', 'the number of its ancestors', 'the height of its subtree'], a: 1, w: 'Degree = number of subtrees (children). A leaf has degree 0.'},
    {q: 'In the figure of section 1 (A with children B, C, D), which nodes are siblings of I?', o: ['H and J', 'D only', 'G and H', 'E and F'], a: 0, w: 'Siblings share a parent. H, I and J are all children of D.'},
    {q: 'With root at level 0, the height of a tree is equal to:', o: ['the number of nodes', 'the largest level number', 'the number of leaves', 'the degree of the root'], a: 1, w: 'Height (in edges) = length of the longest root-to-leaf path = deepest level.'},
    {q: 'Removing the root of a tree whose root has degree 4 gives:', o: ['a forest of 4 trees', 'a binary tree', 'a single tree', 'a graph with a cycle'], a: 0, w: 'Each child of the old root becomes the root of its own tree: a forest of 4 disjoint trees.'},
    {q: 'In the left-child right-sibling representation, the RIGHT pointer of a node points to:', o: ['its right child', 'its parent', 'its next sibling', 'its last child'], a: 2, w: 'LEFT = first child, RIGHT = next sibling. That is how any general tree becomes a binary tree.'},
    {q: 'A tree has 2 nodes of degree 4, 1 of degree 3, 3 of degree 2; the rest are leaves. How many leaves?', o: ['10', '11', '12', '13'], a: 2, w: 'Edges = 2(4) + 1(3) + 3(2) = 17, so n = 18 nodes. Non-leaves = 2 + 1 + 3 = 6, so leaves = 18 − 6 = 12.'},
{q: "In the slide tree (A root; B has D, E; D has H, I; E has J; C has F, G), what is the height of node B?", o: ["1", "2", "3", "4"], a: 1, w: "Height counts edges on the longest downward path: B-D-H has 2 edges. 1 is the depth of B, and 3 is the height of the whole tree."},
    {q: "In the same tree, the depth of node J is:", o: ["1", "2", "3", "0"], a: 2, w: "Path A-B-E-J has 3 edges. 0 is the height of J (it is a leaf), not its depth."},
    {q: "Which statement about a general tree is TRUE according to the class slides?", o: ["It can be empty", "Its subtrees are ordered left and right", "Every node has in-degree 1 except the root", "No node can have more than 2 children"], a: 2, w: "Each non-root node has exactly one parent (in-degree 1). A general tree is never empty, its subtrees are unordered, and any node may have many children."},
    {q: "A full 4-ary tree has 7 internal nodes. Its number of leaves is:", o: ["21", "22", "28", "29"], a: 1, w: "L = (k − 1)I + 1 = 3(7) + 1 = 22. 28 is the edge count kI, and 29 is the total node count kI + 1."},
    {q: "Maximum number of nodes in a tree of degree 3 and height 3 (edges)?", o: ["27", "40", "81", "121"], a: 1, w: "1 + 3 + 9 + 27 = 40 = (3⁴ − 1)/2. 27 is only the last level; 81 and 121 belong to height 4."},
    {q: "In the LCRS (child-sibling) form, the number of children of a node is found by:", o: ["following LEFT repeatedly", "going LEFT once, then counting along the RIGHT chain", "counting RIGHT pointers from the node itself", "it cannot be found"], a: 1, w: "LEFT gives the first child and the RIGHT chain from there lists its siblings, so count that chain. Following LEFT repeatedly goes down the generations; the node’s own RIGHT chain lists its siblings, not its children."},
    {q: "Spot the error: \"A leaf node has height 1 and the root has depth 1.\"", o: ["Both parts are correct", "Leaf height should be 0; root depth should be 0", "Only the leaf part is wrong", "Only the root part is wrong"], a: 1, w: "With edge counting, a leaf has height 0 (no downward edges) and the root has depth 0. Counting nodes instead would give 1 for both, but then say so explicitly."},
    {q: "Which of these is NOT a tree?", o: ["A single node", "A connected graph with 6 nodes and 5 edges and no cycle", "A graph with 6 nodes, 6 edges, connected", "A chain A-B-C-D"], a: 2, w: "A connected graph on n nodes with n edges must contain a cycle, so it is not a tree. The others are connected with n − 1 edges and no cycle."}
  ],
  exam: [
    {q: 'Define a tree. With a neat diagram of a tree of at least 10 nodes, explain the terms root, leaf, internal node, degree of a node, degree of a tree, level, height, siblings, ancestors and descendants. (10 marks)', m: 10, ans: String.raw`<p><b>Definition.</b> A tree is a finite set of one or more nodes such that there is a specially designated node called the root, and the remaining nodes are partitioned into $n \ge 0$ disjoint sets $T_1, \dots, T_n$, each of which is a tree (a subtree of the root). A tree with $n$ nodes has $n-1$ edges and no cycles.</p>
<svg viewBox="0 0 214 210" class="fig" role="img" aria-label="tree, preorder A B E K F C G D H I J" style="max-width:214px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="22" y1="139" x2="22" y2="161"/><line x1="34.3" y1="86.3" x2="26.7" y2="109.7"/><line x1="43.7" y1="86.3" x2="51.3" y2="109.7"/><line x1="90" y1="87" x2="90" y2="109"/><line x1="149.8" y1="84.6" x2="132.2" y2="111.4"/><line x1="158" y1="87" x2="158" y2="109"/><line x1="166.2" y1="84.6" x2="183.8" y2="111.4"/><line x1="87.2" y1="29.9" x2="50.3" y2="62.1"/><line x1="96.1" y1="34.8" x2="92.4" y2="57.2"/><line x1="109.8" y1="29.9" x2="146.7" y2="62.1"/></g><circle cx="22" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="180">K</text><circle cx="22" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="22" y="128">E</text><circle cx="56" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="128">F</text><circle cx="39" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="39" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">G</text><circle cx="90" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="90" y="76">C</text><circle cx="124" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="124" y="128">H</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">I</text><circle cx="192" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="192" y="128">J</text><circle cx="158" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="158" y="76">D</text><circle cx="98.5" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="98.5" y="24">A</text></g></svg>
<ul>
<li><b>Root:</b> the node with no parent: A.</li>
<li><b>Leaf (terminal node):</b> node with degree 0: K, F, G, H, I, J.</li>
<li><b>Internal node:</b> node with at least one child: A, B, C, D, E.</li>
<li><b>Degree of a node:</b> number of its children: deg(A) = 3, deg(B) = 2, deg(C) = 1, deg(D) = 3, deg(E) = 1.</li>
<li><b>Degree of the tree:</b> maximum node degree = 3.</li>
<li><b>Level:</b> root at level 0, children one more than the parent: B, C, D at level 1; E to J at level 2; K at level 3.</li>
<li><b>Height:</b> length of the longest root-to-leaf path = 3 edges (A-B-E-K). (Depth in nodes = 4.)</li>
<li><b>Siblings:</b> nodes with the same parent: B, C, D; E, F; H, I, J.</li>
<li><b>Ancestors</b> of K: E, B, A. <b>Descendants</b> of B: E, F, K.</li>
<li>Also: path A-B-E-K of length 3; subtree rooted at D = {D, H, I, J}; deleting A leaves a forest of 3 trees.</li></ul>`},
    {q: 'Explain how a general tree is represented as a binary tree. Convert the general tree P(Q(T,U,V), R, S(W(Y,Z), X)) into a binary tree and write the preorder of both. (6 marks)', m: 6, ans: String.raw`<p><b>Rule (left child, right sibling):</b> each node gets two pointers. LEFT points to its first (leftmost) child; RIGHT points to its next sibling. The root has no siblings, so the root of the binary tree has an empty right subtree.</p>
<ol><li>P: LEFT = Q, RIGHT = NULL.</li><li>Q: LEFT = T, RIGHT = R. R: LEFT = NULL, RIGHT = S. S: LEFT = W, RIGHT = NULL.</li>
<li>T: RIGHT = U; U: RIGHT = V. W: LEFT = Y, RIGHT = X. Y: RIGHT = Z.</li></ol>
<svg viewBox="0 0 682 386" class="fig" role="img" aria-label="general: tree, preorder P Q T U V R S W Y Z X; binary: tree, preorder P Q T U V R S W Y Z X" style="max-width:682px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="56" y1="87" x2="56" y2="109"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="170.3" y1="138.3" x2="162.7" y2="161.7"/><line x1="179.7" y1="138.3" x2="187.3" y2="161.7"/><line x1="193.9" y1="85.5" x2="181.6" y2="110.5"/><line x1="207.1" y1="85.5" x2="219.4" y2="110.5"/><line x1="116.1" y1="28.8" x2="68.2" y2="63.2"/><line x1="127" y1="35" x2="125.2" y2="57"/><line x1="140.4" y1="28.8" x2="188.3" y2="63.2"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">T</text><circle cx="56" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="128">U</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">V</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">Q</text><circle cx="124" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="124" y="76">R</text><circle cx="158" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="180">Y</text><circle cx="192" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="192" y="180">Z</text><circle cx="175" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="175" y="128">W</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">X</text><circle cx="200.5" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="200.5" y="76">S</text><circle cx="128.2" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="128.2" y="24">P</text><text x="124" y="380" font-size="11" class="t-acc">general</text></g><line x1="256" y1="185" x2="286" y2="185" class="s-acc" stroke-width="1.6"/><polygon points="292,185 285,181 285,189" class="d-acc"/><g transform="translate(298,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="136.6" x2="47.8" y2="163.4"/><line x1="64.2" y1="188.6" x2="81.8" y2="215.4"/><line x1="110.6" y1="78.8" x2="35.4" y2="117.2"/><line x1="132.2" y1="84.6" x2="149.8" y2="111.4"/><line x1="172.3" y1="128.4" x2="313.7" y2="171.6"/><line x1="200.2" y1="292.6" x2="217.8" y2="319.4"/><line x1="248.1" y1="237.1" x2="203.9" y2="270.9"/><line x1="268.2" y1="240.6" x2="285.8" y2="267.4"/><line x1="316.1" y1="185.1" x2="271.9" y2="218.9"/><line x1="347.3" y1="23.2" x2="138.7" y2="68.8"/></g><circle cx="22" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="22" y="128">T</text><circle cx="56" cy="176" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="180">U</text><circle cx="90" cy="228" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="232">V</text><circle cx="124" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="76">Q</text><circle cx="158" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="158" y="128">R</text><circle cx="192" cy="280" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="284">Y</text><circle cx="226" cy="332" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="336">Z</text><circle cx="260" cy="228" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="232">W</text><circle cx="294" cy="280" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="284">X</text><circle cx="328" cy="176" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="328" y="180">S</text><circle cx="362" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="362" y="24">P</text><text x="192" y="380" font-size="11" class="t-acc">binary</text></g></svg>
<p>Preorder of the general tree (root, then each subtree left to right): P Q T U V R S W Y Z X. Preorder of the binary tree: P Q T U V R S W Y Z X (the same, as expected).</p>`},
    {q: 'Prove that a tree with $n$ nodes has $n-1$ edges. A tree has 3 nodes of degree 3, 2 nodes of degree 2 and 4 nodes of degree 1. Find the number of leaves. (5 marks)', m: 5, ans: String.raw`<p><b>Proof.</b> Every node except the root has exactly one parent, and the edge from that parent is the only edge entering it. Distinct nodes give distinct edges and every edge enters exactly one node. The root has no incoming edge. Hence edges = number of non-root nodes = $n - 1$.</p>
<p><b>Leaves.</b> Edges = sum of degrees = $3(3) + 2(2) + 4(1) = 17$. Let L = leaves; $n = 3 + 2 + 4 + L = 9 + L$. Then $n - 1 = 17$ gives $9 + L - 1 = 17$, so $L = 9$.</p>
<p>Answer: 9 leaves (18 nodes in all).</p>`},
{q: "Define the depth and the height of a node. For the tree A(B(D(H, I), E(J)), C(F, G)) give the depth and height of every node and the height of the tree. (5 marks)", m: 5, ans: "<p><b>Definitions (2 marks).</b> Depth of a node = number of edges on the path from the root to it (root depth 0). Height of a node = number of edges on the longest path from it down to a leaf (leaf height 0). Height of the tree = height of the root = maximum depth.</p><svg viewBox=\"0 0 479.2 218\" class=\"fig\" role=\"img\" aria-label=\"slide-style tree A with children B and C; B has children D and E; D has H and I; E has J; C has F and G; each node labelled with depth d and height h\" style=\"max-width:479.2px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(119.6,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"119.7\" y1=\"33.6\" x2=\"89.1\" y2=\"64.4\"/><line x1=\"140.8\" y1=\"33.6\" x2=\"171.4\" y2=\"64.4\"/><line x1=\"70.2\" y1=\"87.5\" x2=\"52.3\" y2=\"114.5\"/><line x1=\"86.8\" y1=\"87.5\" x2=\"104.7\" y2=\"114.5\"/><line x1=\"37.9\" y1=\"140.7\" x2=\"27.1\" y2=\"165.3\"/><line x1=\"50.1\" y1=\"140.7\" x2=\"60.9\" y2=\"165.3\"/><line x1=\"113\" y1=\"142\" x2=\"113\" y2=\"164\"/><line x1=\"175.9\" y1=\"88.7\" x2=\"165.1\" y2=\"113.3\"/><line x1=\"188.1\" y1=\"88.7\" x2=\"198.9\" y2=\"113.3\"/></g><circle cx=\"130.2\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"130.2\" y=\"27\">A</text><text x=\"143.2\" y=\"10\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d0 h3</text><circle cx=\"78.5\" cy=\"75\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"78.5\" y=\"79\">B</text><text x=\"91.5\" y=\"62\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d1 h2</text><circle cx=\"44\" cy=\"127\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"44\" y=\"131\">D</text><text x=\"57\" y=\"114\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d2 h1</text><circle cx=\"21\" cy=\"179\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"21\" y=\"183\">H</text><text x=\"34\" y=\"166\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d3 h0</text><circle cx=\"67\" cy=\"179\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"67\" y=\"183\">I</text><text x=\"80\" y=\"166\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d3 h0</text><circle cx=\"113\" cy=\"127\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"113\" y=\"131\">E</text><text x=\"126\" y=\"114\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d2 h1</text><circle cx=\"113\" cy=\"179\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"113\" y=\"183\">J</text><text x=\"126\" y=\"166\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d3 h0</text><circle cx=\"182\" cy=\"75\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"182\" y=\"79\">C</text><text x=\"195\" y=\"62\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d1 h1</text><circle cx=\"159\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"159\" y=\"131\">F</text><text x=\"172\" y=\"114\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d2 h0</text><circle cx=\"205\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"205\" y=\"131\">G</text><text x=\"218\" y=\"114\" font-size=\"10\" text-anchor=\"start\" class=\"t-purple\">d2 h0</text></g><text x=\"239.6\" y=\"213\" font-size=\"11\" class=\"t-acc\">d = depth (edges from the root), h = height (edges down to the deepest leaf)</text></g></svg><div class=\"tw\"><table><tr><th>Node</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th><th>H</th><th>I</th><th>J</th></tr><tr><td>Depth</td><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td><td>2</td><td>3</td><td>3</td><td>3</td></tr><tr><td>Height</td><td>3</td><td>2</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table></div><p><b>Table (2 marks), conclusion (1 mark).</b> Height of the tree = height(A) = 3 = depth of the deepest nodes H, I, J.</p>"},
    {q: "Write a C structure for a general tree node using the child-sibling (LCRS) representation, and C functions to find (a) the degree of a node, (b) the height of the tree and (c) the number of leaves. Show the output for A(B(E(K), F), C(G), D(H, I, J)). (6 marks)", m: 6, ans: "<p><b>Structure (1 mark):</b> each node stores data, a pointer to its first child and a pointer to its next sibling.</p><pre><code>#include &lt;stdio.h&gt;\n#include &lt;stdlib.h&gt;\n\nstruct gnode {                 /* general tree node in LCRS form */\n    char data;\n    struct gnode *child;       /* first child  */\n    struct gnode *sibling;     /* next sibling */\n};\n\nstruct gnode *make(char d) {\n    struct gnode *p = malloc(sizeof *p);\n    p-&gt;data = d;\n    p-&gt;child = p-&gt;sibling = NULL;\n    return p;\n}\n\nvoid add_child(struct gnode *parent, struct gnode *c) {   /* append as last child */\n    if (parent-&gt;child == NULL) { parent-&gt;child = c; return; }\n    struct gnode *q = parent-&gt;child;\n    while (q-&gt;sibling != NULL) q = q-&gt;sibling;\n    q-&gt;sibling = c;\n}\n\nint degree(struct gnode *p) {             /* number of children */\n    int d = 0;\n    for (struct gnode *c = p-&gt;child; c != NULL; c = c-&gt;sibling) d++;\n    return d;\n}\n\nint height(struct gnode *p) {             /* edges; a leaf has height 0 */\n    int h = -1;\n    for (struct gnode *c = p-&gt;child; c != NULL; c = c-&gt;sibling) {\n        int hc = height(c);\n        if (hc &gt; h) h = hc;\n    }\n    return h + 1;\n}\n\nint leaves(struct gnode *p) {\n    if (p-&gt;child == NULL) return 1;\n    int s = 0;\n    for (struct gnode *c = p-&gt;child; c != NULL; c = c-&gt;sibling) s += leaves(c);\n    return s;\n}\n\nvoid preorder(struct gnode *p) {\n    printf(\"%c \", p-&gt;data);\n    for (struct gnode *c = p-&gt;child; c != NULL; c = c-&gt;sibling) preorder(c);\n}\n\nint main(void) {\n    struct gnode *n[11];\n    const char *names = \"ABCDEFGHIJK\";\n    for (int i = 0; i &lt; 11; i++) n[i] = make(names[i]);\n    /* A(B(E(K),F), C(G), D(H,I,J)) */\n    add_child(n[0], n[1]); add_child(n[0], n[2]); add_child(n[0], n[3]);\n    add_child(n[1], n[4]); add_child(n[1], n[5]); add_child(n[4], n[10]);\n    add_child(n[2], n[6]);\n    add_child(n[3], n[7]); add_child(n[3], n[8]); add_child(n[3], n[9]);\n    printf(\"Preorder: \"); preorder(n[0]); printf(\"\\n\");\n    printf(\"deg(A) = %d, deg(D) = %d, deg(K) = %d\\n\", degree(n[0]), degree(n[3]), degree(n[10]));\n    printf(\"height = %d, leaves = %d\\n\", height(n[0]), leaves(n[0]));\n    return 0;\n}</code></pre><p><b>Output (verified):</b></p><pre><code>Preorder: A B E K F C G D H I J \ndeg(A) = 3, deg(D) = 3, deg(K) = 0\nheight = 3, leaves = 6</code></pre><p>Marking: structure 1, degree 1, height 2 (recursion over the children, leaf = 0), leaves 1, output 1. Each function visits every node once: $O(n)$.</p>"},
    {q: "Show that a full k-ary tree with I internal nodes has $kI + 1$ nodes and $(k-1)I + 1$ leaves. Hence find the number of leaves of a full binary tree with 20 internal nodes and of a full ternary tree with 20 internal nodes. (5 marks)", m: 5, ans: "<p><b>Proof (3 marks).</b> In a full k-ary tree every internal node has exactly k children and leaves have none, so the number of edges is $kI$. A tree with n nodes has $n - 1$ edges, hence $n = kI + 1$. Leaves are the non-internal nodes: $L = n - I = kI + 1 - I = (k-1)I + 1$.</p><p><b>Numericals (2 marks).</b> Binary ($k = 2$), $I = 20$: $n = 41$, $L = 21$ (this is $n_0 = n_2 + 1$). Ternary ($k = 3$), $I = 20$: $n = 61$, $L = 41$.</p><svg viewBox=\"0 0 392.4 166\" class=\"fig\" role=\"img\" aria-label=\"full ternary tree: root R, three internal children, nine leaves\" style=\"max-width:392.4px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(39.2,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"143.6\" y1=\"29.8\" x2=\"68.4\" y2=\"68.2\"/><line x1=\"157\" y1=\"38\" x2=\"157\" y2=\"60\"/><line x1=\"170.4\" y1=\"29.8\" x2=\"245.6\" y2=\"68.2\"/><line x1=\"46.8\" y1=\"87.6\" x2=\"29.2\" y2=\"114.4\"/><line x1=\"55\" y1=\"90\" x2=\"55\" y2=\"112\"/><line x1=\"63.2\" y1=\"87.6\" x2=\"80.8\" y2=\"114.4\"/><line x1=\"148.8\" y1=\"87.6\" x2=\"131.2\" y2=\"114.4\"/><line x1=\"157\" y1=\"90\" x2=\"157\" y2=\"112\"/><line x1=\"165.2\" y1=\"87.6\" x2=\"182.8\" y2=\"114.4\"/><line x1=\"250.8\" y1=\"87.6\" x2=\"233.2\" y2=\"114.4\"/><line x1=\"259\" y1=\"90\" x2=\"259\" y2=\"112\"/><line x1=\"267.2\" y1=\"87.6\" x2=\"284.8\" y2=\"114.4\"/></g><circle cx=\"157\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"157\" y=\"27\">R</text><circle cx=\"55\" cy=\"75\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"55\" y=\"79\">a</text><circle cx=\"21\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"21\" y=\"131\">1</text><circle cx=\"55\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"55\" y=\"131\">2</text><circle cx=\"89\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"89\" y=\"131\">3</text><circle cx=\"157\" cy=\"75\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"157\" y=\"79\">b</text><circle cx=\"123\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"123\" y=\"131\">4</text><circle cx=\"157\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"157\" y=\"131\">5</text><circle cx=\"191\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"191\" y=\"131\">6</text><circle cx=\"259\" cy=\"75\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"259\" y=\"79\">c</text><circle cx=\"225\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"225\" y=\"131\">7</text><circle cx=\"259\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"259\" y=\"131\">8</text><circle cx=\"293\" cy=\"127\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"293\" y=\"131\">9</text></g><text x=\"196.2\" y=\"161\" font-size=\"11\" class=\"t-acc\">full 3-ary tree: I = 4 internal nodes, L = 2(4) + 1 = 9 leaves</text></g></svg>"}
  ]
});

COURSE.lessons.push({
  id: 'm4-2',
  mod: 4,
  title: 'Binary trees: types, properties and representation',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A binary tree is a tree in which every node has at most two children, called left and right. Almost everything in this module (expression trees, BSTs, heaps, AVL trees) is a binary tree, so its counting properties and its two storage methods are asked in nearly every CAT-2.</p>

<h2>1. Definition</h2>
<div class="box def"><p class="t">Definition: binary tree (recursive)</p>
<p>A <b>binary tree</b> T is a finite set of nodes that is either <b>empty</b>, or consists of a <b>root</b> and two disjoint binary trees called the <b>left subtree</b> and the <b>right subtree</b>.</p>
<ul><li>Each node has 0, 1 or 2 children.</li>
<li>Left and right are <b>different</b>: a root with only a left child and a root with only a right child are two different binary trees.</li>
<li>A binary tree may be empty; a (general) tree in lesson m4-1 must have at least one node.</li></ul></div>
<svg viewBox="0 0 206 126" class="fig" role="img" aria-label="left child only: tree, preorder A B; right child only: tree, preorder A B" style="max-width:206px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="32.6" x2="30.2" y2="59.4"/></g><circle cx="22" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="76">B</text><circle cx="56" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="56" y="24">A</text><text x="39" y="120" font-size="11" class="t-acc">left child only</text></g><g transform="translate(128,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="32.6" x2="47.8" y2="59.4"/></g><circle cx="22" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="22" y="24">A</text><circle cx="56" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="76">B</text><text x="39" y="120" font-size="11" class="t-acc">right child only</text></g></svg>
<p>As general trees these two are the same (a root with one child); as binary trees they are different.</p>

<h2>2. Types of binary tree</h2>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">Definition</th><th class="l">Note</th></tr>
<tr><td class="l">Strictly binary (full, proper, 2-tree)</td><td class="l">every node has either 0 or 2 children, never 1</td><td class="l">with L leaves it has $2L-1$ nodes</td></tr>
<tr><td class="l">Complete</td><td class="l">every level is completely filled except possibly the last, and the last level is filled from the left</td><td class="l">stored in an array with no gaps; heaps are complete</td></tr>
<tr><td class="l">Perfect (some books: full)</td><td class="l">all internal nodes have 2 children and all leaves are on the same level</td><td class="l">height $h$ gives exactly $2^{h+1}-1$ nodes</td></tr>
<tr><td class="l">Skewed (left / right)</td><td class="l">every node has only a left child (or only a right child)</td><td class="l">a "linked list"; height $n-1$</td></tr>
<tr><td class="l">Extended binary tree</td><td class="l">every empty subtree is replaced by a special external node, so every original node has 2 children</td><td class="l">original nodes = internal; added ones = external; external = internal + 1</td></tr>
</table></div>
<svg viewBox="0 0 1066 178" class="fig" role="img" aria-label="strictly binary: tree, preorder A B C D E; complete: tree, preorder A B D E C F; perfect: tree, preorder A B D E C F G; left skewed: tree, preorder A B C; right skewed: tree, preorder A B C" style="max-width:1066px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="32.6" x2="30.2" y2="59.4"/><line x1="67.9" y1="29.1" x2="112.1" y2="62.9"/><line x1="115.8" y1="84.6" x2="98.2" y2="111.4"/><line x1="132.2" y1="84.6" x2="149.8" y2="111.4"/></g><circle cx="22" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="76">B</text><circle cx="56" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="56" y="24">A</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">D</text><circle cx="124" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="76">C</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">E</text><text x="90" y="172" font-size="11" class="t-acc">strictly binary</text></g><g transform="translate(230,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">D</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">E</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">A</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">F</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">C</text><text x="107" y="172" font-size="11" class="t-acc">complete</text></g><g transform="translate(494,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/><line x1="200.2" y1="84.6" x2="217.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">D</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">E</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">A</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">F</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">C</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">G</text><text x="124" y="172" font-size="11" class="t-acc">perfect</text></g><g transform="translate(792,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="81.8" y1="32.6" x2="64.2" y2="59.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">C</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="90" y="24">A</text><text x="56" y="172" font-size="11" class="t-acc">left skewed</text></g><g transform="translate(954,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="32.6" x2="47.8" y2="59.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/></g><circle cx="22" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="22" y="24">A</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">C</text><text x="56" y="172" font-size="11" class="t-acc">right skewed</text></g></svg>
<div class="box warn"><p class="t">Watch the word "full"</p>
<p>Some books (and many Indian university papers) say <b>full binary tree</b> for what is called <b>perfect</b> above (every level completely filled, $2^{h+1}-1$ nodes). Others use "full" for <b>strictly binary</b>. In an exam write the definition you are using in one line, then answer.</p></div>

<h2>3. Properties (with proofs)</h2>
<div class="box formula"><p class="t">Formulas to memorise (root at level 0, height in edges)</p>
<ol>
<li>Maximum number of nodes at level $i$: $\;2^{i}$.</li>
<li>Maximum number of nodes in a binary tree of height $h$: $\;2^{0}+2^{1}+\dots+2^{h} = 2^{h+1}-1$.</li>
<li>Minimum height of a binary tree with $n$ nodes: $\;h_{\min} = \lceil \log_2(n+1) \rceil - 1 = \lfloor \log_2 n \rfloor$. A complete binary tree with $n$ nodes has exactly this height.</li>
<li>Maximum height with $n$ nodes: $\;n - 1$ (skewed tree).</li>
<li>If $n_0$ = number of leaves and $n_2$ = number of nodes with two children, then $\;n_0 = n_2 + 1$.</li>
<li>A binary tree with $n$ nodes has $n-1$ edges and $\;n+1$ NULL links (empty child pointers).</li>
<li>Number of different binary tree <b>shapes</b> with $n$ nodes: the Catalan number $\;C_n = \dfrac{1}{n+1}\dbinom{2n}{n}$ (1, 1, 2, 5, 14, 42 for $n = 0, \dots, 5$).</li>
</ol>
<p>If your textbook counts levels from 1 (root at level 1) the same facts read: at most $2^{l-1}$ nodes on level $l$, and at most $2^{d}-1$ nodes in a tree of depth $d$.</p></div>

<h3>Proofs (write these in a 5-mark answer)</h3>
<ul>
<li><b>Property 1 (induction on $i$).</b> Level 0 holds only the root: $1 = 2^0$. If level $i$ has at most $2^{i}$ nodes, each has at most 2 children, so level $i+1$ has at most $2 \cdot 2^{i} = 2^{i+1}$ nodes.</li>
<li><b>Property 2.</b> Add property 1 over levels $0$ to $h$: a geometric series $\sum_{i=0}^{h} 2^{i} = 2^{h+1} - 1$.</li>
<li><b>Property 3.</b> A tree of height $h$ holds at most $2^{h+1}-1$ nodes, so $n \le 2^{h+1}-1$, i.e. $h \ge \log_2(n+1) - 1$. Height is a whole number, so $h_{\min} = \lceil \log_2(n+1) \rceil - 1$.</li>
<li><b>Property 5 (edge counting).</b> Let $n_1$ = nodes with one child. Then $n = n_0 + n_1 + n_2$. Every node except the root is entered by one edge, so edges $= n - 1$. Counting edges from the parent side, edges $= n_1 + 2n_2$. So $n_0 + n_1 + n_2 - 1 = n_1 + 2n_2$, giving $n_0 = n_2 + 1$.</li>
<li><b>Property 6.</b> $n$ nodes have $2n$ pointer fields; $n-1$ of them are used by edges, so $2n - (n-1) = n+1$ are NULL.</li>
</ul>

<h2>4. Array (sequential) representation</h2>
<p>Number the positions of a <b>perfect</b> binary tree level by level, left to right, and store each node in the array cell with its position number. Then parent and children are found by arithmetic, with no pointers at all.</p>
<div class="box formula"><p class="t">Formula: index formulas</p>
<div class="tw"><table>
<tr><th></th><th>1-based (textbook TREE[1..N])</th><th>0-based (C array a[0..N−1])</th></tr>
<tr><td class="l">root</td><td>1</td><td>0</td></tr>
<tr><td class="l">left child of $i$</td><td>$2i$</td><td>$2i+1$</td></tr>
<tr><td class="l">right child of $i$</td><td>$2i+1$</td><td>$2i+2$</td></tr>
<tr><td class="l">parent of $i$</td><td>$\lfloor i/2 \rfloor$</td><td>$\lfloor (i-1)/2 \rfloor$</td></tr>
</table></div>
<p>A tree of height $h$ needs an array of $2^{h+1}-1$ cells, whatever the number of nodes. Empty positions are marked (NULL, 0 or '-').</p></div>
<svg viewBox="0 0 330 216" class="fig" role="img" aria-label="tree, preorder A B D E G C F H I" style="max-width:330px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="90.6" x2="30.2" y2="117.4"/><line x1="67.9" y1="87.1" x2="112.1" y2="120.9"/><line x1="115.8" y1="142.6" x2="98.2" y2="169.4"/><line x1="144.6" y1="32.8" x2="69.4" y2="71.2"/><line x1="166.2" y1="38.6" x2="183.8" y2="65.4"/><line x1="203.9" y1="87.1" x2="248.1" y2="120.9"/><line x1="251.8" y1="142.6" x2="234.2" y2="169.4"/><line x1="268.2" y1="142.6" x2="285.8" y2="169.4"/></g><circle cx="22" cy="130" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="134">D</text><text x="36" y="116" font-size="10" text-anchor="start" class="t-purple">4</text><circle cx="56" cy="78" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="82">B</text><text x="70" y="64" font-size="10" text-anchor="start" class="t-red">2</text><circle cx="90" cy="182" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="186">G</text><text x="104" y="168" font-size="10" text-anchor="start" class="t-purple">10</text><circle cx="124" cy="130" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="134">E</text><text x="138" y="116" font-size="10" text-anchor="start" class="t-purple">5</text><circle cx="158" cy="26" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="158" y="30">A</text><text x="172" y="12" font-size="10" text-anchor="start" class="t-purple">1</text><circle cx="192" cy="78" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="82">C</text><text x="206" y="64" font-size="10" text-anchor="start" class="t-purple">3</text><circle cx="226" cy="182" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="186">H</text><text x="240" y="168" font-size="10" text-anchor="start" class="t-purple">14</text><circle cx="260" cy="130" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="134">F</text><text x="274" y="116" font-size="10" text-anchor="start" class="t-purple">7</text><circle cx="294" cy="182" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="186">I</text><text x="308" y="168" font-size="10" text-anchor="start" class="t-purple">15</text></g></svg>
<p>Small numbers = 1-based array positions. Height 3, so 15 cells are needed although there are only 9 nodes:</p>
<div class="tw"><table>
<tr><th>i</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td></tr>
<tr><th>TREE[i]</th><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>–</td><td>F</td><td>–</td><td>–</td><td>G</td><td>–</td><td>–</td><td>–</td><td>H</td><td>I</td></tr>
</table></div>
<p>Check with the formulas: G is at 10, its parent is $\lfloor 10/2 \rfloor = 5$ = E; F is at 7, its children are 14 (H) and 15 (I).</p>

<h3>From the array to a linked tree in C (0-based)</h3>
<pre><code>/* tree[] holds the tree level by level, 0-based; '-' marks an empty position */
struct node *from_array(char tree[], int i, int n) {
    struct node *t;
    if (i &gt;= n || tree[i] == '-') return NULL;     /* no node here */
    t = create(tree[i]);
    t-&gt;left  = from_array(tree, 2 * i + 1, n);      /* left child  at 2i+1 */
    t-&gt;right = from_array(tree, 2 * i + 2, n);      /* right child at 2i+2 */
    return t;
}

int main(void) {
    char tree[] = "ABCDE-F--G---HI";   /* 15 cells: levels 0..3 */
    int n = 15, i;
    struct node *root;
    for (i = 0; i &lt; n; i++)
        if (tree[i] != '-')
            printf("%c at index %2d: parent %2d, left %2d, right %2d\n",
                   tree[i], i, i ? (i - 1) / 2 : -1, 2 * i + 1, 2 * i + 2);
    root = from_array(tree, 0, n);
    printf("Inorder of the linked copy: ");
    inorder(root);
    printf("\n");
    return 0;
}</code></pre>
<p>Output (gcc):</p>
<pre><code>A at index  0: parent -1, left  1, right  2
B at index  1: parent  0, left  3, right  4
C at index  2: parent  0, left  5, right  6
D at index  3: parent  1, left  7, right  8
E at index  4: parent  1, left  9, right 10
F at index  6: parent  2, left 13, right 14
G at index  9: parent  4, left 19, right 20
H at index 13: parent  6, left 27, right 28
I at index 14: parent  6, left 29, right 30
Inorder of the linked copy: D B G E A C H F I </code></pre>
<p>The 0-based indices are the 1-based ones minus 1 (G: 10 → 9). Indices like 19 or 27 for missing children are beyond the array, so <code>from_array</code> returns NULL for them.</p>

<h2>5. Linked representation</h2>
<p>Each node carries its data and two pointers. In C:</p>
<pre><code>struct node {
    char data;
    struct node *left, *right;
};

struct node *create(char x) {
    struct node *p = (struct node *) malloc(sizeof(struct node));
    if (p == NULL) { printf("OVERFLOW\n"); exit(1); }
    p-&gt;data = x;
    p-&gt;left = p-&gt;right = NULL;
    return p;
}</code></pre>
<p>Lipschutz describes the same thing with three parallel arrays <b>INFO</b>, <b>LEFT</b>, <b>RIGHT</b>, a variable <b>ROOT</b> holding the location of the root (ROOT = NULL means an empty tree) and an <b>AVAIL</b> list of free rows, exactly as for linked lists in Module 2. Example for the tree 50(30(20, 40), 70):</p>
<div class="tw"><table>
<tr><th>K</th><th>INFO</th><th>LEFT</th><th>RIGHT</th></tr>
<tr><td>1</td><td>30</td><td>4</td><td>6</td></tr>
<tr><td>2</td><td>–</td><td>5</td><td>–</td></tr>
<tr><td>3</td><td>50</td><td>1</td><td>7</td></tr>
<tr><td>4</td><td>20</td><td>0</td><td>0</td></tr>
<tr><td>5</td><td>–</td><td>0</td><td>–</td></tr>
<tr><td>6</td><td>40</td><td>0</td><td>0</td></tr>
<tr><td>7</td><td>70</td><td>0</td><td>0</td></tr>
</table></div>
<p>ROOT = 3, AVAIL = 2 (free rows 2 → 5, chained through LEFT), and 0 plays the part of NULL.</p>

<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Array representation</th><th class="l">Linked representation</th></tr>
<tr><td class="l">Space</td><td class="l">$2^{h+1}-1$ cells; huge waste for skewed trees</td><td class="l">$n$ nodes, each with 2 pointers ($n+1$ of them NULL)</td></tr>
<tr><td class="l">Parent access</td><td class="l">$O(1)$ by formula</td><td class="l">needs an extra parent pointer</td></tr>
<tr><td class="l">Insert / delete</td><td class="l">may need moving many items</td><td class="l">change a few pointers</td></tr>
<tr><td class="l">Size</td><td class="l">fixed in advance</td><td class="l">grows with malloc</td></tr>
<tr><td class="l">Best for</td><td class="l">complete trees: heaps</td><td class="l">general binary trees, BSTs, AVL trees</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">(a) What is the maximum number of nodes at level 6 of a binary tree, and in a binary tree of height 4? (b) What is the minimum possible height of a binary tree with 100 nodes?</p>
<p class="sol">Solution</p>
<ol><li>Level 6: $2^6 = 64$ nodes at most.</li>
<li>Height 4: $2^{4+1} - 1 = 31$ nodes at most.</li>
<li>$h_{\min} = \lceil \log_2 101 \rceil - 1$. Since $2^6 = 64 < 101 \le 128 = 2^7$, $\lceil \log_2 101 \rceil = 7$, so $h_{\min} = 6$.</li>
<li>Check: height 5 holds at most 63 nodes (too few), height 6 holds up to 127 (enough).</li></ol>
<p class="ans">Answer: (a) 64 and 31; (b) 6 (7 levels; depth 7 if counted in nodes).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A binary tree has 25 leaves and 10 nodes with exactly one child. How many nodes does it have in all? How many NULL pointers are there in its linked representation?</p>
<p class="sol">Solution</p>
<ol><li>$n_0 = n_2 + 1$, so $n_2 = 25 - 1 = 24$.</li>
<li>$n = n_0 + n_1 + n_2 = 25 + 10 + 24 = 59$.</li>
<li>NULL links $= n + 1 = 60$. Check: leaves give $2 \times 25 = 50$, one-child nodes give $10$: $50 + 10 = 60$.</li></ol>
<p class="ans">Answer: 59 nodes and 60 NULL pointers.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A right-skewed binary tree has 4 nodes P, Q, R, S (P is the root, each node is the right child of the previous one). Show its 1-based array representation and the number of cells needed.</p>
<p class="sol">Solution</p>
<ol><li>P at 1. Right child of 1 is $2(1)+1 = 3$: Q at 3.</li>
<li>Right child of 3 is 7: R at 7. Right child of 7 is 15: S at 15.</li>
<li>Height = 3, so cells needed $= 2^{4} - 1 = 15$; only 4 are used (11 wasted).</li></ol>
<p class="ans">Answer: TREE[1] = P, TREE[3] = Q, TREE[7] = R, TREE[15] = S, all other cells empty; 15 cells for 4 nodes, which is why skewed trees are stored as linked trees.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">How many different binary tree shapes have 3 nodes? Draw them.</p>
<p class="sol">Solution</p>
<ol><li>$C_3 = \frac{1}{4}\binom{6}{3} = \frac{20}{4} = 5$.</li>
<li>The root has the other 2 nodes split as (left, right) = (2, 0), (1, 1) or (0, 2). Two nodes on one side can be arranged in $C_2 = 2$ ways, so $2 + 1 + 2 = 5$.</li></ol>
<svg viewBox="0 0 760 158" class="fig" role="img" aria-label="tree, preorder • • •; tree, preorder • • •; tree, preorder • • •; tree, preorder • • •; tree, preorder • • •" style="max-width:760px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="81.8" y1="32.6" x2="64.2" y2="59.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">•</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">•</text><circle cx="90" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="90" y="24">•</text></g><g transform="translate(162,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="84.6" x2="47.8" y2="111.4"/><line x1="78.1" y1="29.1" x2="33.9" y2="62.9"/></g><circle cx="22" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="22" y="76">•</text><circle cx="56" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="128">•</text><circle cx="90" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="90" y="24">•</text></g><g transform="translate(324,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="32.6" x2="30.2" y2="59.4"/><line x1="64.2" y1="32.6" x2="81.8" y2="59.4"/></g><circle cx="22" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="76">•</text><circle cx="56" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="56" y="24">•</text><circle cx="90" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="76">•</text></g><g transform="translate(486,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="33.9" y1="29.1" x2="78.1" y2="62.9"/><line x1="81.8" y1="84.6" x2="64.2" y2="111.4"/></g><circle cx="22" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="22" y="24">•</text><circle cx="56" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="128">•</text><circle cx="90" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="90" y="76">•</text></g><g transform="translate(648,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="32.6" x2="47.8" y2="59.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/></g><circle cx="22" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="22" y="24">•</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">•</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">•</text></g></svg>
<p class="ans">Answer: 5 shapes. With 3 distinct labels each shape can be labelled in $3! = 6$ ways, giving 30 labelled binary trees.</p></div>

<h2>6. Extended binary tree (2-tree)</h2>
<div class="box def"><p class="t">Definition: extended binary tree</p><p>Replace every empty subtree of a binary tree by a new <b>external node</b> (drawn as a square in Lipschutz). The original nodes become <b>internal nodes</b>, and now every internal node has exactly 2 children, so the result is strictly binary.</p></div><svg viewBox="0 0 448.2 214" class="fig" role="img" aria-label="extended binary tree: internal nodes A B C D E, six external nodes e1 to e6" style="max-width:448.2px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(33.1,0)"><g class="s-gray" stroke-width="1.4"><line x1="46.6" y1="135.4" x2="29.4" y2="160.6"/><line x1="63.4" y1="135.4" x2="80.6" y2="160.6"/><line x1="110.9" y1="81.9" x2="67.1" y2="114.1"/><line x1="131.4" y1="85.4" x2="148.6" y2="110.6"/><line x1="178.9" y1="31.9" x2="135.1" y2="64.1"/><line x1="203.1" y1="31.9" x2="246.9" y2="64.1"/><line x1="250.6" y1="85.4" x2="233.4" y2="110.6"/><line x1="271.1" y1="81.9" x2="314.9" y2="114.1"/><line x1="318.6" y1="135.4" x2="301.4" y2="160.6"/><line x1="335.4" y1="135.4" x2="352.6" y2="160.6"/></g><circle cx="21" cy="173" r="15" class="s-teal f-teal" stroke-width="1.6"/><text x="21" y="177">e1</text><circle cx="55" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="127">D</text><circle cx="89" cy="173" r="15" class="s-teal f-teal" stroke-width="1.6"/><text x="89" y="177">e2</text><circle cx="123" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="123" y="77">B</text><circle cx="157" cy="123" r="15" class="s-teal f-teal" stroke-width="1.6"/><text x="157" y="127">e3</text><circle cx="191" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="191" y="27">A</text><circle cx="225" cy="123" r="15" class="s-teal f-teal" stroke-width="1.6"/><text x="225" y="127">e4</text><circle cx="259" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="259" y="77">C</text><circle cx="293" cy="173" r="15" class="s-teal f-teal" stroke-width="1.6"/><text x="293" y="177">e5</text><circle cx="327" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="327" y="127">E</text><circle cx="361" cy="173" r="15" class="s-teal f-teal" stroke-width="1.6"/><text x="361" y="177">e6</text></g><text x="224.1" y="207" font-size="11" class="t-acc">blue/amber = 5 original (internal) nodes, teal = 6 added external nodes</text></g></svg><div class="box formula"><p class="t">Formula: extended binary tree with n internal nodes</p><ul><li>External nodes $N_E = n + 1$ (they sit exactly where the $n+1$ NULL links were).</li><li>Path lengths: $E = I + 2n$, where $I$ = sum of the depths of the internal nodes and $E$ = sum of the depths of the external nodes.</li></ul></div><div class="wex"><p class="lab">Worked example 5</p>
<p class="q">For the extended tree above, find the number of external nodes and verify $E = I + 2n$.</p>
<p class="sol">Solution</p>
<ol><li>Internal nodes: A, B, C, D, E, so $n = 5$; external nodes e1 to e6, so $N_E = 6 = n + 1$.</li><li>Internal path length $I$: depths A 0, B 1, C 1, D 2, E 2, so $I = 0+1+1+2+2 = 6$.</li><li>External path length $E$: e1, e2 (children of D) and e5, e6 (children of E) are at depth 3; e3 (right of B) and e4 (left of C) at depth 2. $E = 3+3+2+2+3+3 = 16$.</li><li>Check: $I + 2n = 6 + 10 = 16 = E$.</li></ol>
<p class="ans">Answer: 6 external nodes; $E = 16 = I + 2n$.</p></div><h2>7. How much array space? (worked)</h2>
<p>The array method reserves a cell for every position of the <b>perfect</b> tree of the same height, so a tall, thin tree wastes almost everything. The fill order is easy to trace by hand:</p>
<div class="steps">
<div class="st"><b>Step 1.</b> The root A goes to position 1.</div>
<div class="st"><b>Step 2.</b> Children of position 1 are at 2 and 3: B → 2 (left), C → 3 (right).</div>
<div class="st"><b>Step 3.</b> Children of B (position 2) are at 4 and 5: D → 4, E → 5.</div>
<div class="st"><b>Step 4.</b> C (position 3) has no left child, so position 6 stays empty. Its right child F → $2 \cdot 3 + 1 = 7$.</div>
<div class="st"><b>Step 5.</b> E (position 5) has a left child G → $2 \cdot 5 = 10$. Positions 8, 9 (children of D) and 11 stay empty.</div>
<div class="st"><b>Step 6.</b> F (position 7) has children H → 14 and I → 15. The largest position used is 15, so the array needs 15 cells for 9 nodes.</div>
<div class="st"><b>Check.</b> Parent of I = $\lfloor 15/2 \rfloor = 7$ = F. Parent of G = $\lfloor 10/2 \rfloor = 5$ = E. Correct.</div>
</div>
<svg viewBox="0 0 458 262" class="fig" role="img" aria-label="right-skewed tree P Q R S stored in a 15-cell array at positions 1, 3, 7 and 15" style="max-width:458px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(157,0)"><g class="s-gray" stroke-width="1.4"><line x1="29.4" y1="35.4" x2="46.6" y2="60.6"/><line x1="63.4" y1="85.4" x2="80.6" y2="110.6"/><line x1="97.4" y1="135.4" x2="114.6" y2="160.6"/></g><circle cx="21" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="21" y="27">P</text><circle cx="55" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="77">Q</text><circle cx="89" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="89" y="127">R</text><circle cx="123" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="123" y="177">S</text></g><rect x="4" y="202" width="30" height="28" class="s-green f-green" stroke-width="1.4"/><text x="19" y="220">P</text><text x="19" y="242" font-size="10" class="t-mute">1</text><rect x="34" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="49" y="220">–</text><text x="49" y="242" font-size="10" class="t-mute">2</text><rect x="64" y="202" width="30" height="28" class="s-green f-green" stroke-width="1.4"/><text x="79" y="220">Q</text><text x="79" y="242" font-size="10" class="t-mute">3</text><rect x="94" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="109" y="220">–</text><text x="109" y="242" font-size="10" class="t-mute">4</text><rect x="124" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="139" y="220">–</text><text x="139" y="242" font-size="10" class="t-mute">5</text><rect x="154" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="169" y="220">–</text><text x="169" y="242" font-size="10" class="t-mute">6</text><rect x="184" y="202" width="30" height="28" class="s-green f-green" stroke-width="1.4"/><text x="199" y="220">R</text><text x="199" y="242" font-size="10" class="t-mute">7</text><rect x="214" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="229" y="220">–</text><text x="229" y="242" font-size="10" class="t-mute">8</text><rect x="244" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="259" y="220">–</text><text x="259" y="242" font-size="10" class="t-mute">9</text><rect x="274" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="289" y="220">–</text><text x="289" y="242" font-size="10" class="t-mute">10</text><rect x="304" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="319" y="220">–</text><text x="319" y="242" font-size="10" class="t-mute">11</text><rect x="334" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="349" y="220">–</text><text x="349" y="242" font-size="10" class="t-mute">12</text><rect x="364" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="379" y="220">–</text><text x="379" y="242" font-size="10" class="t-mute">13</text><rect x="394" y="202" width="30" height="28" class="s-blue f-blue" stroke-width="1.4"/><text x="409" y="220">–</text><text x="409" y="242" font-size="10" class="t-mute">14</text><rect x="424" y="202" width="30" height="28" class="s-green f-green" stroke-width="1.4"/><text x="439" y="220">S</text><text x="439" y="242" font-size="10" class="t-mute">15</text><text x="229" y="258" font-size="11" class="t-acc">right-skewed, 4 nodes, height 3: 15 cells, only 4 used (11 wasted)</text></g></svg><div class="wex"><p class="lab">Worked example 6</p>
<p class="q">A right-skewed binary tree has 5 nodes. How many array cells does the sequential representation need, and at which positions are the nodes?</p>
<p class="sol">Solution</p>
<ol><li>Height of a skewed tree with 5 nodes is 4.</li><li>Cells needed $= 2^{4+1} - 1 = 31$.</li><li>Each node is the right child of the previous: positions $1, 3, 7, 15, 31$ (each is $2i + 1$ of the one before).</li></ol>
<p class="ans">Answer: 31 cells for 5 nodes; 26 are wasted.</p></div><div class="wex"><p class="lab">Worked example 7</p>
<p class="q">A binary tree has 20 nodes, of which 6 are leaves. How many nodes have exactly one child? How many NULL links are there?</p>
<p class="sol">Solution</p>
<ol><li>$n_2 = n_0 - 1 = 5$.</li><li>$n_1 = n - n_0 - n_2 = 20 - 6 - 5 = 9$.</li><li>NULL links $= n + 1 = 21$. Check by counting: leaves give $2 \times 6 = 12$, one-child nodes give 9, total 21.</li></ol>
<p class="ans">Answer: 9 one-child nodes, 21 NULL links.</p></div><h3>Is a tree complete? (index test in C)</h3>
<p>Number the nodes 0, 1, 2, ... as in the 0-based array. A tree with $n$ nodes is complete exactly when every node gets an index below $n$ (no gaps). The same program counts the nodes with exactly one child; a complete tree has at most one of them.</p>
<pre><code>struct node { int data; struct node *left, *right; };

struct node *mk(int x, struct node *l, struct node *r) {
    struct node *p = malloc(sizeof *p);
    p-&gt;data = x; p-&gt;left = l; p-&gt;right = r;
    return p;
}

int count(struct node *t) {
    return t == NULL ? 0 : 1 + count(t-&gt;left) + count(t-&gt;right);
}

/* complete &lt;=&gt; every node's 0-based index is below n */
int is_complete(struct node *t, int i, int n) {
    if (t == NULL) return 1;
    if (i &gt;= n) return 0;
    return is_complete(t-&gt;left, 2 * i + 1, n) &amp;&amp; is_complete(t-&gt;right, 2 * i + 2, n);
}

int one_child(struct node *t) {            /* nodes with exactly one child */
    if (t == NULL) return 0;
    int me = (t-&gt;left == NULL) != (t-&gt;right == NULL);
    return me + one_child(t-&gt;left) + one_child(t-&gt;right);
}

int main(void) {
    /* T1 = 1(2(4, 5), 3(6, -))   T2 = 1(2(4, -), 3(-, 7)) */
    struct node *t1 = mk(1, mk(2, mk(4, NULL, NULL), mk(5, NULL, NULL)),
                            mk(3, mk(6, NULL, NULL), NULL));
    struct node *t2 = mk(1, mk(2, mk(4, NULL, NULL), NULL),
                            mk(3, NULL, mk(7, NULL, NULL)));
    printf("T1: n = %d, complete = %d, one-child nodes = %d\n",
           count(t1), is_complete(t1, 0, count(t1)), one_child(t1));
    printf("T2: n = %d, complete = %d, one-child nodes = %d\n",
           count(t2), is_complete(t2, 0, count(t2)), one_child(t2));
    return 0;
}</code></pre><p>Output (compiled and run):</p>
<pre><code>T1: n = 6, complete = 1, one-child nodes = 1
T2: n = 5, complete = 0, one-child nodes = 2</code></pre><div class="box tip"><p class="t">Exam tip: properties questions</p><p>Always state your convention first ("root at level 0, height in edges"). For a numerical, write the formula, substitute, and add a one-line check (for example count NULL links two ways). For a proof of $n_0 = n_2 + 1$, the two-way edge count earns full marks in four lines.</p></div><div class="box exam"><p class="t">Past papers</p><p>Both supplied BACSE105 papers are CAT-1 papers (Modules 1 and 2), so neither asks about trees. Binary-tree properties come in CAT-2 and the FAT, usually as a 5-mark proof or numerical, or as the first part of a 10-mark representation question; the exam items below follow that pattern.</p></div><div class="reveal"><button type="button" class="btn">Try it first: can a binary tree have exactly 10 leaves and 10 nodes of degree 2?</button><div hidden><p>No. Every binary tree has $n_0 = n_2 + 1$, so 10 nodes of degree 2 force exactly 11 leaves.</p></div></div><div class="reveal"><button type="button" class="btn">Try it first: a complete binary tree has 25 nodes. Height? Leaves?</button><div hidden><p>Height $= \lfloor \log_2 25 \rfloor = 4$. In a complete tree the nodes at 1-based positions $\lfloor n/2 \rfloor + 1$ to $n$ are leaves: positions 13 to 25, so 13 leaves. Check: $n_2 = 12$ (positions 1 to 12 all have two children, since $2 \cdot 12 + 1 = 25 \le n$), and $n_0 = n_2 + 1 = 13$.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using $2^{h}-1$ when height is in edges. With root at level 0 it is $2^{h+1}-1$; $2^{h}-1$ is for depth counted in nodes.</li>
<li>Calling every complete tree "full" or every full tree "complete". A complete tree may have one node with a single (left) child; a strictly binary tree may have leaves on many levels.</li>
<li>Mixing the 1-based ($2i$, $2i+1$) and 0-based ($2i+1$, $2i+2$) formulas in the same answer.</li>
<li>Forgetting that left and right matter: A(B, ) and A( , B) are different binary trees.</li>
<li>Writing $n_0 = n_2 - 1$. It is $n_0 = n_2 + 1$: there is always one more leaf than two-child nodes.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Max nodes at level i</div><div class="bk">2^i (root at level 0).</div></div>
<div class="flip"><div class="fr">Max nodes, height h</div><div class="bk">2^(h+1) − 1.</div></div>
<div class="flip"><div class="fr">Min height with n nodes</div><div class="bk">⌊log₂ n⌋ = ⌈log₂(n+1)⌉ − 1.</div></div>
<div class="flip"><div class="fr">n₀ in terms of n₂</div><div class="bk">n₀ = n₂ + 1 (leaves = two-child nodes + 1).</div></div>
<div class="flip"><div class="fr">NULL links in n nodes</div><div class="bk">n + 1.</div></div>
<div class="flip"><div class="fr">1-based children of i</div><div class="bk">2i and 2i + 1; parent ⌊i/2⌋.</div></div>
<div class="flip"><div class="fr">0-based children of i</div><div class="bk">2i + 1 and 2i + 2; parent ⌊(i − 1)/2⌋.</div></div>
<div class="flip"><div class="fr">Extended binary tree</div><div class="bk">n internal nodes → n + 1 external nodes; E = I + 2n.</div></div>
</div>
`,
  quiz: [
    {q: 'Maximum number of nodes in a binary tree of height 5 (root at level 0, height in edges)?', o: ['31', '32', '63', '64'], a: 2, w: '$2^{h+1} - 1 = 2^6 - 1 = 63$.'},
    {q: 'A binary tree has 20 nodes with two children. How many leaves does it have?', o: ['19', '20', '21', '40'], a: 2, w: '$n_0 = n_2 + 1 = 21$, whatever the number of one-child nodes.'},
    {q: 'In a 1-based array representation, the parent of the node at index 13 is at:', o: ['6', '7', '12', '26'], a: 0, w: 'Parent = $\\lfloor 13/2 \\rfloor = 6$. (13 is the right child of 6, since $2 \\cdot 6 + 1 = 13$.)'},
    {q: 'In a 0-based C array, the children of index 4 are at:', o: ['8 and 9', '9 and 10', '5 and 6', '7 and 8'], a: 1, w: '0-based: left = $2i+1 = 9$, right = $2i+2 = 10$.'},
    {q: 'Minimum height of a binary tree with 50 nodes?', o: ['4', '5', '6', '49'], a: 1, w: '$\\lceil \\log_2 51 \\rceil - 1 = 6 - 1 = 5$. Height 4 holds only 31 nodes; height 5 holds 63.'},
    {q: 'How many NULL child pointers does a linked binary tree with 12 nodes have?', o: ['11', '12', '13', '24'], a: 2, w: '$2n$ pointers, $n - 1$ used by edges: $24 - 11 = 13 = n + 1$.'},
    {q: 'Which tree type can always be stored in an array with no empty cells between nodes?', o: ['Strictly binary', 'Complete', 'Skewed', 'Any BST'], a: 1, w: 'A complete tree fills positions 1 to n without gaps, which is why heaps are stored in arrays.'},
    {q: 'How many different binary tree shapes with 4 nodes exist?', o: ['5', '12', '14', '24'], a: 2, w: 'Catalan number $C_4 = \\frac{1}{5}\\binom{8}{4} = 70/5 = 14$.'},
{q: "A strictly binary tree has 15 leaves. How many nodes does it have?", o: ["30", "29", "31", "16"], a: 1, w: "Strictly binary: n₂ = n₀ − 1 = 14 and n₁ = 0, so n = 15 + 14 = 29 = 2L − 1. 31 would be a perfect tree, 30 is 2L."},
    {q: "A binary tree has 20 nodes and 6 leaves. How many nodes have exactly one child?", o: ["14", "9", "5", "8"], a: 1, w: "n₂ = n₀ − 1 = 5, so n₁ = 20 − 6 − 5 = 9. 14 forgets the two-child nodes; 5 is n₂ itself."},
    {q: "A complete binary tree has 25 nodes. How many of them are leaves?", o: ["12", "13", "16", "24"], a: 1, w: "Leaves are the positions ⌊n/2⌋ + 1 = 13 up to 25, i.e. 13 nodes (= n₂ + 1 with n₂ = 12). 16 would be the last level of a perfect tree of height 4."},
    {q: "In 1-based array storage, the right child of the left child of the root is at index:", o: ["3", "4", "5", "6"], a: 2, w: "Left child of 1 is 2; right child of 2 is 2·2 + 1 = 5. Index 3 is the root’s right child, 4 the left-left grandchild."},
    {q: "A right-skewed binary tree with 5 nodes is stored sequentially. Array size needed?", o: ["5", "16", "31", "63"], a: 2, w: "Height 4, so 2⁵ − 1 = 31 cells (nodes at 1, 3, 7, 15, 31). 63 is for height 5."},
    {q: "Spot the error: \"Every complete binary tree is strictly binary.\"", o: ["True as stated", "False: a complete tree with an even number of nodes has one node with a single child", "False: complete trees cannot have leaves on two levels", "False: strictly binary trees must be perfect"], a: 1, w: "With even n the last internal node has only a left child, so the tree is complete but not strictly binary. Complete trees can have leaves on the last two levels."},
    {q: "An extended binary tree is formed from a binary tree with 10 nodes. How many external nodes are added?", o: ["10", "11", "20", "9"], a: 1, w: "External nodes replace the NULL links, and a binary tree with n nodes has n + 1 NULL links: 11."},
    {q: "A perfect binary tree of height 3 has how many leaves and internal nodes?", o: ["8 and 7", "7 and 8", "8 and 8", "4 and 11"], a: 0, w: "Leaves = 2³ = 8 on the last level; internal = 2³ − 1 = 7; total 15 = 2⁴ − 1."}
  ],
  exam: [
    {q: 'Prove that (i) the maximum number of nodes in a binary tree of height $h$ is $2^{h+1}-1$ and (ii) for any non-empty binary tree $n_0 = n_2 + 1$, where $n_0$ is the number of leaves and $n_2$ the number of nodes of degree 2. (10 marks)', m: 10, ans: String.raw`<p>Convention: root at level 0, height = number of edges on the longest root-to-leaf path.</p>
<p><b>(i) Lemma:</b> level $i$ has at most $2^i$ nodes. By induction: level 0 has only the root ($1 = 2^0$). If level $i$ has at most $2^i$ nodes, each has at most two children, so level $i+1$ has at most $2 \cdot 2^i = 2^{i+1}$ nodes.</p>
<p>A tree of height $h$ has levels $0, 1, \dots, h$, so $n \le \sum_{i=0}^{h} 2^i = \frac{2^{h+1}-1}{2-1} = 2^{h+1}-1$. The bound is reached by the perfect binary tree, so it is the maximum. (If height is counted in nodes, $d = h + 1$ and the bound is $2^d - 1$.)</p>
<p><b>(ii)</b> Let $n_1$ be the number of nodes with one child. Every node has 0, 1 or 2 children, so $n = n_0 + n_1 + n_2$ ... (1).</p>
<p>Every node except the root has exactly one parent edge, so the number of edges $B = n - 1$ ... (2). Each edge leaves a node of degree 1 or 2: $B = n_1 + 2n_2$ ... (3).</p>
<p>From (2) and (3): $n - 1 = n_1 + 2n_2$. Substituting (1): $n_0 + n_1 + n_2 - 1 = n_1 + 2n_2$, hence $n_0 = n_2 + 1$. ∎</p>
<p>Example: in the tree A(B(D, E), C(F, )) the leaves are D, E, F ($n_0 = 3$) and the two-child nodes are A, B ($n_2 = 2$): $3 = 2 + 1$.</p>`},
    {q: 'Explain the array and linked representations of a binary tree with a suitable example. Compare them. (10 marks)', m: 10, ans: String.raw`<p><b>Array (sequential) representation.</b> Nodes are stored level by level in TREE[1..N]: the root in TREE[1]; for a node in TREE[K] the left child is in TREE[2K], the right child in TREE[2K+1] and the parent in TREE[⌊K/2⌋]. Empty positions hold a NULL marker. A tree of height $h$ needs $2^{h+1}-1$ cells. (0-based C arrays: children $2i+1$, $2i+2$, parent $\lfloor (i-1)/2 \rfloor$.)</p>
<svg viewBox="0 0 330 216" class="fig" role="img" aria-label="tree, preorder A B D E G C F H I" style="max-width:330px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="90.6" x2="30.2" y2="117.4"/><line x1="67.9" y1="87.1" x2="112.1" y2="120.9"/><line x1="115.8" y1="142.6" x2="98.2" y2="169.4"/><line x1="144.6" y1="32.8" x2="69.4" y2="71.2"/><line x1="166.2" y1="38.6" x2="183.8" y2="65.4"/><line x1="203.9" y1="87.1" x2="248.1" y2="120.9"/><line x1="251.8" y1="142.6" x2="234.2" y2="169.4"/><line x1="268.2" y1="142.6" x2="285.8" y2="169.4"/></g><circle cx="22" cy="130" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="134">D</text><text x="36" y="116" font-size="10" text-anchor="start" class="t-purple">4</text><circle cx="56" cy="78" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="82">B</text><text x="70" y="64" font-size="10" text-anchor="start" class="t-red">2</text><circle cx="90" cy="182" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="186">G</text><text x="104" y="168" font-size="10" text-anchor="start" class="t-purple">10</text><circle cx="124" cy="130" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="134">E</text><text x="138" y="116" font-size="10" text-anchor="start" class="t-purple">5</text><circle cx="158" cy="26" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="158" y="30">A</text><text x="172" y="12" font-size="10" text-anchor="start" class="t-purple">1</text><circle cx="192" cy="78" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="82">C</text><text x="206" y="64" font-size="10" text-anchor="start" class="t-purple">3</text><circle cx="226" cy="182" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="186">H</text><text x="240" y="168" font-size="10" text-anchor="start" class="t-purple">14</text><circle cx="260" cy="130" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="134">F</text><text x="274" y="116" font-size="10" text-anchor="start" class="t-purple">7</text><circle cx="294" cy="182" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="186">I</text><text x="308" y="168" font-size="10" text-anchor="start" class="t-purple">15</text></g></svg>
<div class="tw"><table><tr><th>i</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td></tr><tr><th>TREE</th><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>–</td><td>F</td><td>–</td><td>–</td><td>G</td><td>–</td><td>–</td><td>–</td><td>H</td><td>I</td></tr></table></div>
<p><b>Linked representation.</b> Each node has three fields LEFT, INFO, RIGHT; ROOT points to the root (NULL for an empty tree).</p>
<pre><code>struct node {
    char data;
    struct node *left, *right;
};</code></pre>
<p>(Textbook form: parallel arrays INFO, LEFT, RIGHT with ROOT and an AVAIL list of free rows.)</p>
<p><b>Comparison.</b></p>
<ul><li>Space: array needs $2^{h+1}-1$ cells (a right-skewed tree of 4 nodes needs 15); linked needs exactly $n$ nodes but 2 pointers each, $n+1$ of them NULL.</li>
<li>Access: array gives parent and children in $O(1)$ by arithmetic; linked has no parent access without an extra pointer.</li>
<li>Insertion/deletion: easy in linked (pointer changes); in arrays the shape is fixed by positions.</li>
<li>Size: array is fixed at compile time; linked grows dynamically.</li>
<li>Use: arrays for complete trees (heaps); linked for general binary trees, BSTs, AVL trees.</li></ul>`},
    {q: 'Define strictly binary, complete and perfect binary trees with an example of each. A strictly binary tree has 15 leaves. How many nodes does it have? (6 marks)', m: 6, ans: String.raw`<ul><li><b>Strictly binary:</b> every node has 0 or 2 children. Example: A(B, C(D, E)).</li>
<li><b>Complete:</b> all levels full except possibly the last, which is filled from the left. Example: A(B(D, E), C(F, )).</li>
<li><b>Perfect (full in some books):</b> all internal nodes have two children and all leaves are on the same level. Example: A(B(D, E), C(F, G)); height $h$ gives $2^{h+1}-1$ nodes.</li></ul>
<svg viewBox="0 0 742 178" class="fig" role="img" aria-label="strictly binary: tree, preorder A B C D E; complete: tree, preorder A B D E C F; perfect: tree, preorder A B D E C F G" style="max-width:742px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="32.6" x2="30.2" y2="59.4"/><line x1="67.9" y1="29.1" x2="112.1" y2="62.9"/><line x1="115.8" y1="84.6" x2="98.2" y2="111.4"/><line x1="132.2" y1="84.6" x2="149.8" y2="111.4"/></g><circle cx="22" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="76">B</text><circle cx="56" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="56" y="24">A</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">D</text><circle cx="124" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="76">C</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">E</text><text x="90" y="172" font-size="11" class="t-acc">strictly binary</text></g><g transform="translate(230,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">D</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">E</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">A</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">F</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">C</text><text x="107" y="172" font-size="11" class="t-acc">complete</text></g><g transform="translate(494,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/><line x1="200.2" y1="84.6" x2="217.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">D</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">E</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">A</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">F</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">C</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">G</text><text x="124" y="172" font-size="11" class="t-acc">perfect</text></g></svg>
<p><b>Count.</b> In a strictly binary tree $n_1 = 0$ and $n_0 = n_2 + 1$, so $n_2 = 15 - 1 = 14$ and $n = n_0 + n_2 = 15 + 14 = 29$ (in general $2L - 1$).</p>`},
{q: "A binary tree has 50 nodes, 19 of which have exactly one child. Find (a) the number of leaves, (b) the number of nodes with two children, (c) the number of edges and NULL links, (d) the minimum possible height of a binary tree with 50 nodes. (5 marks)", m: 5, ans: "<p>(a, b) $n = n_0 + n_1 + n_2$ and $n_0 = n_2 + 1$, so $50 = (n_2 + 1) + 19 + n_2$, giving $2n_2 = 30$, $n_2 = 15$ and $n_0 = 16$. (2 marks)</p><p>(c) Edges $= n - 1 = 49$; NULL links $= n + 1 = 51$. Check: $2 \\times 16 + 19 = 51$. (2 marks)</p><p>(d) $h_{\\min} = \\lfloor \\log_2 50 \\rfloor = 5$ since $32 \\le 50 < 64$. (1 mark)</p>"},
    {q: "Define an extended binary tree. Prove that a binary tree with n internal nodes has n + 1 external nodes, and that the external path length E and internal path length I satisfy E = I + 2n. Verify on an example. (10 marks)", m: 10, ans: "<p><b>Definition (2 marks).</b> Replace each empty subtree of a binary tree by a special external node; original nodes are internal. Every internal node then has exactly two children.</p><p><b>$N_E = n + 1$ (3 marks).</b> The $n$ internal nodes have $2n$ child slots. Every node except the root fills one slot, so $(n + N_E) - 1 = 2n$, giving $N_E = n + 1$.</p><p><b>$E = I + 2n$ (3 marks), by induction on $n$.</b> For $n = 0$ the tree is one external node: $E = I = 0$. Take a tree with $n \\ge 1$ internal nodes and remove an internal node $v$ at depth $d$ whose two children are external (it exists: take a deepest internal node). Replace $v$ by an external node. The new tree has $n - 1$ internal nodes, internal path length $I - d$ and external path length $E - 2(d + 1) + d = E - d - 2$. By induction $E - d - 2 = (I - d) + 2(n - 1)$, which simplifies to $E = I + 2n$.</p><p><b>Example (2 marks).</b></p><svg viewBox=\"0 0 448.2 214\" class=\"fig\" role=\"img\" aria-label=\"extended binary tree: internal nodes A B C D E, six external nodes e1 to e6\" style=\"max-width:448.2px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(33.1,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"46.6\" y1=\"135.4\" x2=\"29.4\" y2=\"160.6\"/><line x1=\"63.4\" y1=\"135.4\" x2=\"80.6\" y2=\"160.6\"/><line x1=\"110.9\" y1=\"81.9\" x2=\"67.1\" y2=\"114.1\"/><line x1=\"131.4\" y1=\"85.4\" x2=\"148.6\" y2=\"110.6\"/><line x1=\"178.9\" y1=\"31.9\" x2=\"135.1\" y2=\"64.1\"/><line x1=\"203.1\" y1=\"31.9\" x2=\"246.9\" y2=\"64.1\"/><line x1=\"250.6\" y1=\"85.4\" x2=\"233.4\" y2=\"110.6\"/><line x1=\"271.1\" y1=\"81.9\" x2=\"314.9\" y2=\"114.1\"/><line x1=\"318.6\" y1=\"135.4\" x2=\"301.4\" y2=\"160.6\"/><line x1=\"335.4\" y1=\"135.4\" x2=\"352.6\" y2=\"160.6\"/></g><circle cx=\"21\" cy=\"173\" r=\"15\" class=\"s-teal f-teal\" stroke-width=\"1.6\"/><text x=\"21\" y=\"177\">e1</text><circle cx=\"55\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"55\" y=\"127\">D</text><circle cx=\"89\" cy=\"173\" r=\"15\" class=\"s-teal f-teal\" stroke-width=\"1.6\"/><text x=\"89\" y=\"177\">e2</text><circle cx=\"123\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"123\" y=\"77\">B</text><circle cx=\"157\" cy=\"123\" r=\"15\" class=\"s-teal f-teal\" stroke-width=\"1.6\"/><text x=\"157\" y=\"127\">e3</text><circle cx=\"191\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"191\" y=\"27\">A</text><circle cx=\"225\" cy=\"123\" r=\"15\" class=\"s-teal f-teal\" stroke-width=\"1.6\"/><text x=\"225\" y=\"127\">e4</text><circle cx=\"259\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"259\" y=\"77\">C</text><circle cx=\"293\" cy=\"173\" r=\"15\" class=\"s-teal f-teal\" stroke-width=\"1.6\"/><text x=\"293\" y=\"177\">e5</text><circle cx=\"327\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"327\" y=\"127\">E</text><circle cx=\"361\" cy=\"173\" r=\"15\" class=\"s-teal f-teal\" stroke-width=\"1.6\"/><text x=\"361\" y=\"177\">e6</text></g><text x=\"224.1\" y=\"207\" font-size=\"11\" class=\"t-acc\">blue/amber = 5 original (internal) nodes, teal = 6 added external nodes</text></g></svg><p>$n = 5$, $I = 6$, $E = 16 = 6 + 10$. External nodes: 6 = 5 + 1.</p>"},
    {q: "Store the binary tree 10(20(40, −), 30(50, 60(−, 70))) in a 1-based array. Give the index of every node, the parent and children of 60, the array size, and the number of wasted cells. (5 marks)", m: 5, ans: "<svg viewBox=\"0 0 458 262\" class=\"fig\" role=\"img\" aria-label=\"tree 10 with children 20 and 30; 20 has left child 40; 30 has children 50 and 60; 60 has right child 70; stored in a 15-cell array\" style=\"max-width:458px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(106,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"46.6\" y1=\"85.4\" x2=\"29.4\" y2=\"110.6\"/><line x1=\"80.6\" y1=\"35.4\" x2=\"63.4\" y2=\"60.6\"/><line x1=\"101.1\" y1=\"31.9\" x2=\"144.9\" y2=\"64.1\"/><line x1=\"148.6\" y1=\"85.4\" x2=\"131.4\" y2=\"110.6\"/><line x1=\"165.4\" y1=\"85.4\" x2=\"182.6\" y2=\"110.6\"/><line x1=\"199.4\" y1=\"135.4\" x2=\"216.6\" y2=\"160.6\"/></g><circle cx=\"21\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"21\" y=\"127\">40</text><circle cx=\"55\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"55\" y=\"77\">20</text><circle cx=\"89\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"89\" y=\"27\">10</text><circle cx=\"123\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"123\" y=\"127\">50</text><circle cx=\"157\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"157\" y=\"77\">30</text><circle cx=\"191\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"191\" y=\"127\">60</text><circle cx=\"225\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"225\" y=\"177\">70</text></g><rect x=\"4\" y=\"202\" width=\"30\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"19\" y=\"220\">10</text><text x=\"19\" y=\"242\" font-size=\"10\" class=\"t-mute\">1</text><rect x=\"34\" y=\"202\" width=\"30\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"49\" y=\"220\">20</text><text x=\"49\" y=\"242\" font-size=\"10\" class=\"t-mute\">2</text><rect x=\"64\" y=\"202\" width=\"30\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"79\" y=\"220\">30</text><text x=\"79\" y=\"242\" font-size=\"10\" class=\"t-mute\">3</text><rect x=\"94\" y=\"202\" width=\"30\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"109\" y=\"220\">40</text><text x=\"109\" y=\"242\" font-size=\"10\" class=\"t-mute\">4</text><rect x=\"124\" y=\"202\" width=\"30\" height=\"28\" class=\"s-blue f-blue\" stroke-width=\"1.4\"/><text x=\"139\" y=\"220\">–</text><text x=\"139\" y=\"242\" font-size=\"10\" class=\"t-mute\">5</text><rect x=\"154\" y=\"202\" width=\"30\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"169\" y=\"220\">50</text><text x=\"169\" y=\"242\" font-size=\"10\" class=\"t-mute\">6</text><rect x=\"184\" y=\"202\" width=\"30\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"199\" y=\"220\">60</text><text x=\"199\" y=\"242\" font-size=\"10\" class=\"t-mute\">7</text><rect x=\"214\" y=\"202\" width=\"30\" height=\"28\" class=\"s-blue f-blue\" stroke-width=\"1.4\"/><text x=\"229\" y=\"220\">–</text><text x=\"229\" y=\"242\" font-size=\"10\" class=\"t-mute\">8</text><rect x=\"244\" y=\"202\" width=\"30\" height=\"28\" class=\"s-blue f-blue\" stroke-width=\"1.4\"/><text x=\"259\" y=\"220\">–</text><text x=\"259\" y=\"242\" font-size=\"10\" class=\"t-mute\">9</text><rect x=\"274\" y=\"202\" width=\"30\" height=\"28\" class=\"s-blue f-blue\" stroke-width=\"1.4\"/><text x=\"289\" y=\"220\">–</text><text x=\"289\" y=\"242\" font-size=\"10\" class=\"t-mute\">10</text><rect x=\"304\" y=\"202\" width=\"30\" height=\"28\" class=\"s-blue f-blue\" stroke-width=\"1.4\"/><text x=\"319\" y=\"220\">–</text><text x=\"319\" y=\"242\" font-size=\"10\" class=\"t-mute\">11</text><rect x=\"334\" y=\"202\" width=\"30\" height=\"28\" class=\"s-blue f-blue\" stroke-width=\"1.4\"/><text x=\"349\" y=\"220\">–</text><text x=\"349\" y=\"242\" font-size=\"10\" class=\"t-mute\">12</text><rect x=\"364\" y=\"202\" width=\"30\" height=\"28\" class=\"s-blue f-blue\" stroke-width=\"1.4\"/><text x=\"379\" y=\"220\">–</text><text x=\"379\" y=\"242\" font-size=\"10\" class=\"t-mute\">13</text><rect x=\"394\" y=\"202\" width=\"30\" height=\"28\" class=\"s-blue f-blue\" stroke-width=\"1.4\"/><text x=\"409\" y=\"220\">–</text><text x=\"409\" y=\"242\" font-size=\"10\" class=\"t-mute\">14</text><rect x=\"424\" y=\"202\" width=\"30\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"439\" y=\"220\">70</text><text x=\"439\" y=\"242\" font-size=\"10\" class=\"t-mute\">15</text><text x=\"229\" y=\"258\" font-size=\"11\" class=\"t-acc\">7 nodes, height 3: 15 cells, 8 empty</text></g></svg><div class=\"tw\"><table><tr><th>i</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td></tr><tr><th>A[i]</th><td>10</td><td>20</td><td>30</td><td>40</td><td>–</td><td>50</td><td>60</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>70</td></tr></table></div><p>60 is at 7: parent at $\\lfloor 7/2 \\rfloor = 3$ (30); left child slot 14 is empty; right child at 15 (70). Height 3 needs $2^4 - 1 = 15$ cells; 7 nodes, so 8 cells are wasted. (Marking: positions 2, parent/children 1, size and waste 2.)</p>"},
    {q: "Write C functions to (a) count the nodes of a binary tree, (b) test whether it is complete, and (c) count nodes with exactly one child. Show the output for 1(2(4, 5), 3(6, −)) and 1(2(4, −), 3(−, 7)). (6 marks)", m: 6, ans: "<p>Idea for (b): give the root index 0 and the children of index $i$ the indices $2i+1$ and $2i+2$. The tree is complete exactly when all $n$ nodes get indices below $n$.</p><pre><code>struct node { int data; struct node *left, *right; };\n\nstruct node *mk(int x, struct node *l, struct node *r) {\n    struct node *p = malloc(sizeof *p);\n    p-&gt;data = x; p-&gt;left = l; p-&gt;right = r;\n    return p;\n}\n\nint count(struct node *t) {\n    return t == NULL ? 0 : 1 + count(t-&gt;left) + count(t-&gt;right);\n}\n\n/* complete &lt;=&gt; every node's 0-based index is below n */\nint is_complete(struct node *t, int i, int n) {\n    if (t == NULL) return 1;\n    if (i &gt;= n) return 0;\n    return is_complete(t-&gt;left, 2 * i + 1, n) &amp;&amp; is_complete(t-&gt;right, 2 * i + 2, n);\n}\n\nint one_child(struct node *t) {            /* nodes with exactly one child */\n    if (t == NULL) return 0;\n    int me = (t-&gt;left == NULL) != (t-&gt;right == NULL);\n    return me + one_child(t-&gt;left) + one_child(t-&gt;right);\n}\n\nint main(void) {\n    /* T1 = 1(2(4, 5), 3(6, -))   T2 = 1(2(4, -), 3(-, 7)) */\n    struct node *t1 = mk(1, mk(2, mk(4, NULL, NULL), mk(5, NULL, NULL)),\n                            mk(3, mk(6, NULL, NULL), NULL));\n    struct node *t2 = mk(1, mk(2, mk(4, NULL, NULL), NULL),\n                            mk(3, NULL, mk(7, NULL, NULL)));\n    printf(\"T1: n = %d, complete = %d, one-child nodes = %d\\n\",\n           count(t1), is_complete(t1, 0, count(t1)), one_child(t1));\n    printf(\"T2: n = %d, complete = %d, one-child nodes = %d\\n\",\n           count(t2), is_complete(t2, 0, count(t2)), one_child(t2));\n    return 0;\n}</code></pre><p>Output:</p><pre><code>T1: n = 6, complete = 1, one-child nodes = 1\nT2: n = 5, complete = 0, one-child nodes = 2</code></pre><p>Marking: count 1, complete test 3 (index idea 1, recursion 2), one-child count 1, output 1. Each function is $O(n)$.</p>"}
  ]
});

COURSE.lessons.push({
  id: 'm4-3',
  mod: 4,
  title: 'Binary tree traversals: preorder, inorder, postorder, level order',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">To traverse a tree is to visit every node exactly once in a fixed order. There are three depth-first orders (preorder, inorder, postorder), which differ only in <i>when</i> the node is visited relative to its two subtrees, plus the breadth-first level order. Writing the four sequences for a given tree is the most common short question of CAT-2.</p>

<div class="box def"><p class="t">Definition: traversal</p><p>A <b>traversal</b> of a binary tree visits (processes) every node exactly once in a fixed systematic order. <b>Depth-first</b> traversals (pre, in, post) go as deep as possible before backing up and use a stack (or recursion); the <b>breadth-first</b> traversal (level order) finishes a level before the next and uses a queue.</p></div>
<h2>1. The three depth-first traversals</h2>
<div class="box"><p class="t">Key idea: N = visit the node, L = traverse the left subtree, R = traverse the right subtree</p>
<div class="tw"><table>
<tr><th>Traversal</th><th>Order</th><th class="l">Rule (applied recursively to every subtree)</th></tr>
<tr><td>Preorder</td><td>N L R</td><td class="l">visit the root, then traverse the left subtree in preorder, then the right subtree in preorder</td></tr>
<tr><td>Inorder</td><td>L N R</td><td class="l">traverse the left subtree in inorder, visit the root, then the right subtree in inorder</td></tr>
<tr><td>Postorder</td><td>L R N</td><td class="l">traverse the left subtree, then the right subtree, then visit the root</td></tr>
</table></div>
<p>Left always comes before right; "pre", "in" and "post" describe where N goes. Each traversal is $O(n)$ time (every node visited once) and uses $O(h)$ stack space for the recursion, where $h$ is the height.</p></div>

<svg viewBox="0 0 316 210" class="fig" role="img" aria-label="tree, preorder A B D E G C F H I" style="max-width:316px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="67.9" y1="81.1" x2="112.1" y2="114.9"/><line x1="115.8" y1="136.6" x2="98.2" y2="163.4"/><line x1="144.6" y1="26.8" x2="69.4" y2="65.2"/><line x1="166.2" y1="32.6" x2="183.8" y2="59.4"/><line x1="203.9" y1="81.1" x2="248.1" y2="114.9"/><line x1="251.8" y1="136.6" x2="234.2" y2="163.4"/><line x1="268.2" y1="136.6" x2="285.8" y2="163.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">D</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">G</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">E</text><circle cx="158" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="158" y="24">A</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">C</text><circle cx="226" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="180">H</text><circle cx="260" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="128">F</text><circle cx="294" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="180">I</text></g></svg>
<p>This tree is used throughout the lesson. Its traversals:</p>
<div class="tw"><table>
<tr><th>Preorder (N L R)</th><td>A B D E G C F H I</td></tr>
<tr><th>Inorder (L N R)</th><td>D B G E A C H F I</td></tr>
<tr><th>Postorder (L R N)</th><td>D G E B H I F C A</td></tr>
<tr><th>Level order</th><td>A B C D E F G H I</td></tr>
</table></div>

<h3>Quick hand method (the contour walk)</h3>
<p>Draw a line that starts just left of the root and walks around the outside of the whole tree anticlockwise, hugging every node and edge (going down the left side, around the bottom of each leaf, up the right side). Every node is passed three times:</p>
<ul><li>write a node the first time you pass it (on its <b>left</b>) → <b>preorder</b>;</li>
<li>write it when you pass <b>underneath</b> it → <b>inorder</b>;</li>
<li>write it the last time, on its <b>right</b> → <b>postorder</b>.</li></ul>
<p>Self-checks: preorder always starts with the root and postorder always ends with it; in a BST the inorder is sorted; the first item of the inorder is the leftmost node (D).</p>

<h2>2. Recursive traversals in C</h2>
<pre><code>struct node {
    char data;
    struct node *left, *right;
};

struct node *create(char x) {
    struct node *p = (struct node *) malloc(sizeof(struct node));
    if (p == NULL) { printf("OVERFLOW\n"); exit(1); }
    p-&gt;data = x;
    p-&gt;left = p-&gt;right = NULL;
    return p;
}

void preorder(struct node *t) {          /* N L R */
    if (t != NULL) {
        printf("%c ", t-&gt;data);
        preorder(t-&gt;left);
        preorder(t-&gt;right);
    }
}

void inorder(struct node *t) {           /* L N R */
    if (t != NULL) {
        inorder(t-&gt;left);
        printf("%c ", t-&gt;data);
        inorder(t-&gt;right);
    }
}

void postorder(struct node *t) {         /* L R N */
    if (t != NULL) {
        postorder(t-&gt;left);
        postorder(t-&gt;right);
        printf("%c ", t-&gt;data);
    }
}</code></pre>
<h3>Tracing the recursion (inorder of the subtree rooted at B)</h3>
<div class="tw"><table>
<tr><th>Call</th><th class="l">What happens</th><th>Printed</th></tr>
<tr><td>inorder(B)</td><td class="l">calls inorder(D) first</td><td></td></tr>
<tr><td>inorder(D)</td><td class="l">inorder(NULL) returns; print D; inorder(NULL) returns</td><td>D</td></tr>
<tr><td>back in inorder(B)</td><td class="l">print B; call inorder(E)</td><td>B</td></tr>
<tr><td>inorder(E)</td><td class="l">calls inorder(G): prints G; then print E; inorder(NULL)</td><td>G E</td></tr>
<tr><td>inorder(B) ends</td><td class="l">control returns to inorder(A), which prints A next</td><td></td></tr>
</table></div>
<p>The recursion stack holds exactly the path from the root to the current node, which is why the space is $O(h)$.</p>

<h2>3. Level-order traversal (breadth first) using a queue</h2>
<p>Visit level 0, then level 1 left to right, then level 2, and so on. A queue gives exactly this order: a node's children join the back of the queue and wait until every node already in the queue (all of the current level) has been visited.</p>
<div class="box"><p class="t">Algorithm LEVELORDER</p>
<pre><code>1. If ROOT = NULL, exit.
2. Insert ROOT into the queue.
3. Repeat while the queue is not empty:
     (a) PTR := delete the front node of the queue; visit PTR.
     (b) If LEFT[PTR] ≠ NULL, insert LEFT[PTR] into the queue.
     (c) If RIGHT[PTR] ≠ NULL, insert RIGHT[PTR] into the queue.
4. Exit.</code></pre></div>
<pre><code>#define MAX 50

void level_order(struct node *root) {
    struct node *queue[MAX], *p;
    int front = 0, rear = -1;
    if (root == NULL) return;
    queue[++rear] = root;                 /* enqueue root */
    while (front &lt;= rear) {               /* queue not empty */
        p = queue[front++];               /* dequeue */
        printf("%c ", p-&gt;data);
        if (p-&gt;left != NULL)  queue[++rear] = p-&gt;left;
        if (p-&gt;right != NULL) queue[++rear] = p-&gt;right;
    }
}</code></pre>

<h2>4. Iterative inorder using a stack</h2>
<p>Recursion is just an implicit stack, so we can manage the stack ourselves. Idea: from the current node keep going left, pushing every node on the way. When you can go no further, pop a node, visit it, and move to its right child; repeat.</p>
<div class="box"><p class="t">Algorithm INORDER (iterative)</p>
<pre><code>1. PTR := ROOT, stack empty.
2. Repeat while PTR ≠ NULL or the stack is not empty:
     (a) While PTR ≠ NULL: push PTR; PTR := LEFT[PTR].
     (b) PTR := pop; visit PTR.
     (c) PTR := RIGHT[PTR].
3. Exit.</code></pre></div>
<pre><code>void inorder_iter(struct node *root) {
    struct node *stack[MAX], *p = root;
    int top = -1;
    while (p != NULL || top != -1) {
        while (p != NULL) {               /* go left as far as possible */
            stack[++top] = p;             /* push */
            p = p-&gt;left;
        }
        p = stack[top--];                 /* pop */
        printf("%c ", p-&gt;data);           /* visit */
        p = p-&gt;right;                     /* then the right subtree */
    }
}</code></pre>
<p>Iterative preorder is even simpler: pop a node, visit it, then push its right child and then its left child (pushed last, so popped first):</p>
<pre><code>void preorder_iter(struct node *root) {
    struct node *stack[MAX], *p;
    int top = -1;
    if (root == NULL) return;
    stack[++top] = root;
    while (top != -1) {
        p = stack[top--];
        printf("%c ", p-&gt;data);
        if (p-&gt;right != NULL) stack[++top] = p-&gt;right;  /* right first ... */
        if (p-&gt;left != NULL)  stack[++top] = p-&gt;left;   /* ... so left is popped first */
    }
}</code></pre>
<p>Output of the three functions on the tree above (gcc):</p>
<pre><code>Level order        : A B C D E F G H I 
Inorder (iterative): D B G E A C H F I 
Preorder (iterative): A B D E G C F H I </code></pre>

<div class="tool"><p class="tt">Traversal tracer <span>type numbers or letters separated by spaces (inserted into a BST in that order), or a tree in bracket form like A(B(D,),C); pick a traversal and step through it; numbers on nodes = visit order</span></p>
<div class="row"><label>Keys or bracket tree <input data-x="keys" value="A(B(D,E(G,)),C(,F(H,I)))" style="width:280px"></label> <button class="btn" data-x="go">Build tree</button></div>
<div class="row"><select data-x="kind"><option value="pre">Preorder (N L R)</option><option value="in">Inorder (L N R)</option><option value="post">Postorder (L R N)</option><option value="lvl">Level order (queue)</option><option value="iin">Iterative inorder (stack)</option></select> <button class="btn" data-x="run">Start</button> <button class="btn" data-x="nx">Next step</button> <button class="btn" data-x="all">Show all</button> <span data-x="cnt"></span></div>
<div class="out" data-x="pic"></div>
<div class="out" data-x="log"></div>
</div>

<h2>5. Traversal applications: count nodes, count leaves, height</h2>
<p>Most "write a C function" questions on binary trees are a postorder traversal in disguise: solve the left subtree, solve the right subtree, combine at the node.</p>
<pre><code>int count_nodes(struct node *t) {
    if (t == NULL) return 0;
    return 1 + count_nodes(t-&gt;left) + count_nodes(t-&gt;right);
}

int count_leaves(struct node *t) {
    if (t == NULL) return 0;
    if (t-&gt;left == NULL &amp;&amp; t-&gt;right == NULL) return 1;
    return count_leaves(t-&gt;left) + count_leaves(t-&gt;right);
}

int height(struct node *t) {             /* edges; empty tree = -1 */
    int hl, hr;
    if (t == NULL) return -1;
    hl = height(t-&gt;left);
    hr = height(t-&gt;right);
    return (hl &gt; hr ? hl : hr) + 1;
}

int main(void) {
    /* build the tree of the figure by hand */
    struct node *root = create('A');
    root-&gt;left = create('B');
    root-&gt;right = create('C');
    root-&gt;left-&gt;left = create('D');
    root-&gt;left-&gt;right = create('E');
    root-&gt;left-&gt;right-&gt;left = create('G');
    root-&gt;right-&gt;right = create('F');
    root-&gt;right-&gt;right-&gt;left = create('H');
    root-&gt;right-&gt;right-&gt;right = create('I');

    printf("Preorder : "); preorder(root);  printf("\n");
    printf("Inorder  : "); inorder(root);   printf("\n");
    printf("Postorder: "); postorder(root); printf("\n");
    printf("Nodes = %d, leaves = %d, height = %d\n",
           count_nodes(root), count_leaves(root), height(root));
    return 0;
}</code></pre>
<p>Output (gcc):</p>
<pre><code>Preorder : A B D E G C F H I 
Inorder  : D B G E A C H F I 
Postorder: D G E B H I F C A 
Nodes = 9, leaves = 4, height = 3</code></pre>
<div class="box formula"><p class="t">Formula: recurrences</p>
<p>$\text{count}(T) = 0$ if $T$ is empty, else $1 + \text{count}(L) + \text{count}(R)$.</p>
<p>$\text{leaves}(T) = 0$ if empty; $1$ if both children are NULL; else $\text{leaves}(L) + \text{leaves}(R)$.</p>
<p>$\text{height}(T) = -1$ if empty, else $1 + \max(\text{height}(L), \text{height}(R))$. (Return 0 for empty if you count height in nodes.)</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write the preorder, inorder, postorder and level-order traversals of the tree below.</p>
<svg viewBox="0 0 316 210" class="fig" role="img" aria-label="tree, preorder 1 2 4 5 7 8 3 6 9" style="max-width:316px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="67.9" y1="81.1" x2="112.1" y2="114.9"/><line x1="115.8" y1="136.6" x2="98.2" y2="163.4"/><line x1="132.2" y1="136.6" x2="149.8" y2="163.4"/><line x1="178" y1="25.4" x2="70" y2="66.6"/><line x1="200.2" y1="32.6" x2="217.8" y2="59.4"/><line x1="237.9" y1="81.1" x2="282.1" y2="114.9"/><line x1="285.8" y1="136.6" x2="268.2" y2="163.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">4</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">2</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">7</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">5</text><circle cx="158" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="180">8</text><circle cx="192" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="192" y="24">1</text><circle cx="226" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="226" y="76">3</text><circle cx="260" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="260" y="180">9</text><circle cx="294" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="294" y="128">6</text></g></svg>
<p class="sol">Solution</p>
<ol><li>Preorder (N L R): root 1; left subtree in preorder gives 2 4 5 7 8; right subtree gives 3 6 9. So 1 2 4 5 7 8 3 6 9.</li>
<li>Inorder (L N R): left subtree of 1 gives 4 2 7 5 8; then 1; right subtree: 3 has no left, so 3, then the subtree of 6 gives 9 6. So 4 2 7 5 8 1 3 9 6.</li>
<li>Postorder (L R N): left subtree 4 7 8 5 2; right subtree 9 6 3; then 1. So 4 7 8 5 2 9 6 3 1.</li>
<li>Level order: 1 | 2 3 | 4 5 6 | 7 8 9.</li></ol>
<p class="ans">Answer: Pre 1 2 4 5 7 8 3 6 9; In 4 2 7 5 8 1 3 9 6; Post 4 7 8 5 2 9 6 3 1; Level 1 2 3 4 5 6 7 8 9.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Trace the iterative inorder algorithm on the A to I tree of section 1, showing the stack after every push and pop.</p>
<p class="sol">Solution (this is the real output of a traced version of the C function)</p>
<div class="tw"><table>
<tr><th>Action</th><th>Stack (bottom → top)</th><th>Visited</th></tr>
<tr><td>push A, push B, push D</td><td>A B D</td><td></td></tr>
<tr><td>pop D (its right is NULL)</td><td>A B</td><td>D</td></tr>
<tr><td>pop B, go to E</td><td>A</td><td>B</td></tr>
<tr><td>push E, push G</td><td>A E G</td><td></td></tr>
<tr><td>pop G</td><td>A E</td><td>G</td></tr>
<tr><td>pop E (right NULL)</td><td>A</td><td>E</td></tr>
<tr><td>pop A, go to C</td><td>empty</td><td>A</td></tr>
<tr><td>push C; pop C, go to F</td><td>empty</td><td>C</td></tr>
<tr><td>push F, push H; pop H</td><td>F</td><td>H</td></tr>
<tr><td>pop F, go to I</td><td>empty</td><td>F</td></tr>
<tr><td>push I; pop I</td><td>empty</td><td>I</td></tr>
</table></div>
<p class="ans">Answer: D B G E A C H F I, the same as the recursive inorder. The stack never held more than 3 nodes = height + 1.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Trace level-order traversal on the same tree showing the queue after each dequeue.</p>
<p class="sol">Solution</p>
<div class="tw"><table>
<tr><th>Dequeue (visit)</th><th>Enqueue</th><th>Queue after (front first)</th></tr>
<tr><td>A</td><td>B, C</td><td>B C</td></tr>
<tr><td>B</td><td>D, E</td><td>C D E</td></tr>
<tr><td>C</td><td>F</td><td>D E F</td></tr>
<tr><td>D</td><td>–</td><td>E F</td></tr>
<tr><td>E</td><td>G</td><td>F G</td></tr>
<tr><td>F</td><td>H, I</td><td>G H I</td></tr>
<tr><td>G, H, I</td><td>–</td><td>empty</td></tr>
</table></div>
<p class="ans">Answer: A B C D E F G H I.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">For the tree in worked example 1, show the values returned by count_leaves and height at every node.</p>
<p class="sol">Solution (work bottom-up, as postorder does)</p>
<ol><li>Leaves 4, 7, 8, 9: count_leaves = 1, height = 0.</li>
<li>Node 5 (children 7, 8): leaves 1 + 1 = 2, height 1 + max(0, 0) = 1. Node 6 (left 9 only): leaves 1, height 1.</li>
<li>Node 2 (children 4, 5): leaves 1 + 2 = 3, height 1 + max(0, 1) = 2. Node 3 (right 6 only): leaves 0 + 1 = 1, height 1 + max(−1, 1) = 2.</li>
<li>Root 1: leaves 3 + 1 = 4, height 1 + max(2, 2) = 3.</li></ol>
<p class="ans">Answer: 4 leaves, height 3, 9 nodes.</p></div>

<h2>6. Visit order at a glance</h2>
<p>The same tree three times. The purple number next to each node is the step at which that node is printed. Notice: preorder numbers increase going <b>down</b> any path, postorder numbers increase going <b>up</b>, and inorder numbers increase from <b>left to right</b> across the page.</p>
<svg viewBox="0 0 926 212" class="fig" role="img" aria-label="the lesson tree drawn three times; small purple numbers give the visit order in preorder, inorder and postorder" style="max-width:926px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="43.3" y1="85.9" x2="28.7" y2="110.1"/><line x1="62.5" y1="82.6" x2="99.5" y2="113.4"/><line x1="103.3" y1="135.9" x2="88.7" y2="160.1"/><line x1="127.9" y1="30.3" x2="64.1" y2="65.7"/><line x1="148.7" y1="35.9" x2="163.3" y2="60.1"/><line x1="182.5" y1="82.6" x2="219.5" y2="113.4"/><line x1="223.3" y1="135.9" x2="208.7" y2="160.1"/><line x1="238.7" y1="135.9" x2="253.3" y2="160.1"/></g><circle cx="21" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="127">D</text><text x="34" y="110" font-size="10" text-anchor="start" class="t-red">3</text><circle cx="51" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="51" y="77">B</text><text x="64" y="60" font-size="10" text-anchor="start" class="t-red">2</text><circle cx="81" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="81" y="177">G</text><text x="94" y="160" font-size="10" text-anchor="start" class="t-red">5</text><circle cx="111" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="111" y="127">E</text><text x="124" y="110" font-size="10" text-anchor="start" class="t-red">4</text><circle cx="141" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="141" y="27">A</text><text x="154" y="10" font-size="10" text-anchor="start" class="t-purple">1</text><circle cx="171" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="171" y="77">C</text><text x="184" y="60" font-size="10" text-anchor="start" class="t-red">6</text><circle cx="201" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="201" y="177">H</text><text x="214" y="160" font-size="10" text-anchor="start" class="t-red">8</text><circle cx="231" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="231" y="127">F</text><text x="244" y="110" font-size="10" text-anchor="start" class="t-red">7</text><circle cx="261" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="261" y="177">I</text><text x="274" y="160" font-size="10" text-anchor="start" class="t-red">9</text><text x="147" y="207" font-size="11" class="t-acc">preorder: number = visit order</text></g><g transform="translate(316,0)"><g class="s-gray" stroke-width="1.4"><line x1="43.3" y1="85.9" x2="28.7" y2="110.1"/><line x1="62.5" y1="82.6" x2="99.5" y2="113.4"/><line x1="103.3" y1="135.9" x2="88.7" y2="160.1"/><line x1="127.9" y1="30.3" x2="64.1" y2="65.7"/><line x1="148.7" y1="35.9" x2="163.3" y2="60.1"/><line x1="182.5" y1="82.6" x2="219.5" y2="113.4"/><line x1="223.3" y1="135.9" x2="208.7" y2="160.1"/><line x1="238.7" y1="135.9" x2="253.3" y2="160.1"/></g><circle cx="21" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="127">D</text><text x="34" y="110" font-size="10" text-anchor="start" class="t-purple">1</text><circle cx="51" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="51" y="77">B</text><text x="64" y="60" font-size="10" text-anchor="start" class="t-red">2</text><circle cx="81" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="81" y="177">G</text><text x="94" y="160" font-size="10" text-anchor="start" class="t-red">3</text><circle cx="111" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="111" y="127">E</text><text x="124" y="110" font-size="10" text-anchor="start" class="t-red">4</text><circle cx="141" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="141" y="27">A</text><text x="154" y="10" font-size="10" text-anchor="start" class="t-red">5</text><circle cx="171" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="171" y="77">C</text><text x="184" y="60" font-size="10" text-anchor="start" class="t-red">6</text><circle cx="201" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="201" y="177">H</text><text x="214" y="160" font-size="10" text-anchor="start" class="t-red">7</text><circle cx="231" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="231" y="127">F</text><text x="244" y="110" font-size="10" text-anchor="start" class="t-red">8</text><circle cx="261" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="261" y="177">I</text><text x="274" y="160" font-size="10" text-anchor="start" class="t-red">9</text><text x="147" y="207" font-size="11" class="t-acc">inorder</text></g><g transform="translate(632,0)"><g class="s-gray" stroke-width="1.4"><line x1="43.3" y1="85.9" x2="28.7" y2="110.1"/><line x1="62.5" y1="82.6" x2="99.5" y2="113.4"/><line x1="103.3" y1="135.9" x2="88.7" y2="160.1"/><line x1="127.9" y1="30.3" x2="64.1" y2="65.7"/><line x1="148.7" y1="35.9" x2="163.3" y2="60.1"/><line x1="182.5" y1="82.6" x2="219.5" y2="113.4"/><line x1="223.3" y1="135.9" x2="208.7" y2="160.1"/><line x1="238.7" y1="135.9" x2="253.3" y2="160.1"/></g><circle cx="21" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="127">D</text><text x="34" y="110" font-size="10" text-anchor="start" class="t-purple">1</text><circle cx="51" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="51" y="77">B</text><text x="64" y="60" font-size="10" text-anchor="start" class="t-red">4</text><circle cx="81" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="81" y="177">G</text><text x="94" y="160" font-size="10" text-anchor="start" class="t-red">2</text><circle cx="111" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="111" y="127">E</text><text x="124" y="110" font-size="10" text-anchor="start" class="t-red">3</text><circle cx="141" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="141" y="27">A</text><text x="154" y="10" font-size="10" text-anchor="start" class="t-red">9</text><circle cx="171" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="171" y="77">C</text><text x="184" y="60" font-size="10" text-anchor="start" class="t-red">8</text><circle cx="201" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="201" y="177">H</text><text x="214" y="160" font-size="10" text-anchor="start" class="t-red">5</text><circle cx="231" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="231" y="127">F</text><text x="244" y="110" font-size="10" text-anchor="start" class="t-red">7</text><circle cx="261" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="261" y="177">I</text><text x="274" y="160" font-size="10" text-anchor="start" class="t-red">6</text><text x="147" y="207" font-size="11" class="t-acc">postorder</text></g></g></svg><div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">Write the inorder, preorder and postorder traversals of the tree A(B(D, E), C(F, G)).</p>
<p class="sol">Solution</p>
<ol><li>Inorder (L N R): left subtree of A gives D B E, then A, then the right subtree gives F C G: D B E A F C G.</li><li>Preorder (N L R): A, then B D E, then C F G: A B D E C F G.</li><li>Postorder (L R N): D E B, then F G C, then A: D E B F G C A.</li></ol>
<svg viewBox="0 0 460.6 162" class="fig" role="img" aria-label="slide tree: A with children B and C; B has D and E; C has F and G" style="max-width:460.6px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="46.6" y1="85.4" x2="29.4" y2="110.6"/><line x1="63.4" y1="85.4" x2="80.6" y2="110.6"/><line x1="110.9" y1="31.9" x2="67.1" y2="64.1"/><line x1="135.1" y1="31.9" x2="178.9" y2="64.1"/><line x1="182.6" y1="85.4" x2="165.4" y2="110.6"/><line x1="199.4" y1="85.4" x2="216.6" y2="110.6"/></g><circle cx="21" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="127">D</text><circle cx="55" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="77">B</text><circle cx="89" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="89" y="127">E</text><circle cx="123" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="123" y="27">A</text><circle cx="157" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="157" y="127">F</text><circle cx="191" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="191" y="77">C</text><circle cx="225" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="225" y="127">G</text><text x="230.3" y="157" font-size="11" class="t-acc">class-slide tree: in D B E A F C G, pre A B D E C F G, post D E B F G C A</text></g></g></svg><p class="ans">Answer: In D B E A F C G; Pre A B D E C F G; Post D E B F G C A.</p></div><p>Click through the postorder of this tree. The "path" is exactly what the recursion stack holds at that moment:</p>
<div class="steps">
<div class="st"><b>Step 1.</b> call postorder(A); path on the stack: A</div>
<div class="st"><b>Step 2.</b> call postorder(B); path on the stack: A → B</div>
<div class="st"><b>Step 3.</b> call postorder(D); path on the stack: A → B → D</div>
<div class="st"><b>Step 4.</b> <b>both subtrees of D done → print D</b>; output so far: <b>D</b></div>
<div class="st"><b>Step 5.</b> call postorder(E); path on the stack: A → B → E</div>
<div class="st"><b>Step 6.</b> <b>both subtrees of E done → print E</b>; output so far: <b>D E</b></div>
<div class="st"><b>Step 7.</b> <b>both subtrees of B done → print B</b>; output so far: <b>D E B</b></div>
<div class="st"><b>Step 8.</b> call postorder(C); path on the stack: A → C</div>
<div class="st"><b>Step 9.</b> call postorder(F); path on the stack: A → C → F</div>
<div class="st"><b>Step 10.</b> <b>both subtrees of F done → print F</b>; output so far: <b>D E B F</b></div>
<div class="st"><b>Step 11.</b> call postorder(G); path on the stack: A → C → G</div>
<div class="st"><b>Step 12.</b> <b>both subtrees of G done → print G</b>; output so far: <b>D E B F G</b></div>
<div class="st"><b>Step 13.</b> <b>both subtrees of C done → print C</b>; output so far: <b>D E B F G C</b></div>
<div class="st"><b>Step 14.</b> <b>both subtrees of A done → print A</b>; output so far: <b>D E B F G C A</b></div>
<div class="st"><b>Done.</b> Postorder = D E B F G C A. The stack never held more than 3 calls = height + 1.</div>
</div><div class="box danger"><p class="t">Slide check</p><p>Your slide says "if a binary tree is traversed in-order, the output will produce sorted key values in ascending order". That is true only for a <b>binary search tree</b> (lesson m4-6). For a general binary tree the inorder is just left subtree, root, right subtree: the slide tree itself gives D B E A F C G, which is not alphabetical.</p></div><div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Give all four traversals of the tree below and explain why one of them comes out sorted.</p>
<p class="sol">Solution</p>
<ol><li>Preorder: 50, then the left subtree 30 20 10 40, then the right subtree 70 60 80 90: 50 30 20 10 40 70 60 80 90.</li><li>Inorder: 10 20 30 40 50 60 70 80 90.</li><li>Postorder: 10 20 40 30 60 90 80 70 50.</li><li>Level order: 50 30 70 20 40 60 80 10 90.</li><li>Inorder is sorted because the tree is a BST: everything left of a node is smaller and everything right is larger, and inorder prints left, node, right at every node.</li></ol>
<svg viewBox="0 0 314 212" class="fig" role="img" aria-label="BST 50 with left subtree 30(20(10), 40) and right subtree 70(60, 80(-, 90))" style="max-width:314px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="46.6" y1="135.4" x2="29.4" y2="160.6"/><line x1="80.6" y1="85.4" x2="63.4" y2="110.6"/><line x1="97.4" y1="85.4" x2="114.6" y2="110.6"/><line x1="144.9" y1="31.9" x2="101.1" y2="64.1"/><line x1="169.1" y1="31.9" x2="212.9" y2="64.1"/><line x1="216.6" y1="85.4" x2="199.4" y2="110.6"/><line x1="233.4" y1="85.4" x2="250.6" y2="110.6"/><line x1="267.4" y1="135.4" x2="284.6" y2="160.6"/></g><circle cx="21" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="177">10</text><circle cx="55" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="127">20</text><circle cx="89" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="89" y="77">30</text><circle cx="123" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="123" y="127">40</text><circle cx="157" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="157" y="27">50</text><circle cx="191" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="191" y="127">60</text><circle cx="225" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="225" y="77">70</text><circle cx="259" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="259" y="127">80</text><circle cx="293" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="293" y="177">90</text><text x="157" y="207" font-size="11" class="t-acc">a BST: its inorder is sorted</text></g></g></svg><p class="ans">Answer: Pre 50 30 20 10 40 70 60 80 90; In 10 20 30 40 50 60 70 80 90; Post 10 20 40 30 60 90 80 70 50; Level 50 30 70 20 40 60 80 10 90.</p></div><h3>Two more traversal applications: nodes at a level, mirror image</h3>
<p><code>print_level(t, k)</code> is a preorder that stops at depth $k$; calling it for $k = 0, 1, 2, \dots$ gives level order without a queue (but in $O(n h)$ time). <code>mirror</code> is a postorder that swaps the two children of every node; the inorder of the mirror is the reverse of the original inorder.</p>
<pre><code>struct node { char data; struct node *left, *right; };

struct node *create(char x) {
    struct node *p = malloc(sizeof *p);
    p-&gt;data = x; p-&gt;left = p-&gt;right = NULL;
    return p;
}

void preorder(struct node *t) {
    if (t) { printf("%c ", t-&gt;data); preorder(t-&gt;left); preorder(t-&gt;right); }
}
void inorder(struct node *t) {
    if (t) { inorder(t-&gt;left); printf("%c ", t-&gt;data); inorder(t-&gt;right); }
}

void print_level(struct node *t, int k) {   /* nodes at depth k, left to right */
    if (t == NULL) return;
    if (k == 0) { printf("%c ", t-&gt;data); return; }
    print_level(t-&gt;left, k - 1);
    print_level(t-&gt;right, k - 1);
}

void mirror(struct node *t) {               /* swap left and right everywhere */
    struct node *tmp;
    if (t == NULL) return;
    mirror(t-&gt;left);
    mirror(t-&gt;right);
    tmp = t-&gt;left; t-&gt;left = t-&gt;right; t-&gt;right = tmp;
}

int main(void) {
    struct node *r = create('A');
    r-&gt;left = create('B');  r-&gt;right = create('C');
    r-&gt;left-&gt;left = create('D');  r-&gt;left-&gt;right = create('E');
    r-&gt;left-&gt;right-&gt;left = create('G');
    r-&gt;right-&gt;right = create('F');
    r-&gt;right-&gt;right-&gt;left = create('H');  r-&gt;right-&gt;right-&gt;right = create('I');

    int k;
    for (k = 0; k &lt;= 3; k++) { printf("Level %d: ", k); print_level(r, k); printf("\n"); }
    mirror(r);
    printf("Mirror preorder: "); preorder(r); printf("\n");
    printf("Mirror inorder : "); inorder(r);  printf("\n");
    return 0;
}</code></pre><p>Output (compiled and run):</p>
<pre><code>Level 0: A 
Level 1: B C 
Level 2: D E F 
Level 3: G H I 
Mirror preorder: A C F I H B E G D 
Mirror inorder : I F H C A E G B D </code></pre><div class="box tip"><p class="t">Exam tip: which traversal for which job</p><div class="tw"><table><tr><th class="l">Job</th><th class="l">Traversal</th><th class="l">Why</th></tr><tr><td class="l">Copy / clone a tree, print a directory listing</td><td class="b">preorder</td><td class="l">the parent must exist before its children</td></tr><tr><td class="l">Print a BST in sorted order, infix form of an expression</td><td class="g">inorder</td><td class="l">left &lt; node &lt; right</td></tr><tr><td class="l">Free (delete) a tree, evaluate an expression, compute height or size</td><td class="y">postorder</td><td class="l">children are finished before the parent</td></tr><tr><td class="l">Print level by level, shortest path in an unweighted tree</td><td class="p">level order</td><td class="l">queue gives nearest nodes first</td></tr></table></div></div><div class="box exam"><p class="t">Past papers</p><p>The supplied papers are CAT-1 (Modules 1 and 2), so they have no traversal question. In CAT-2 and the FAT expect "write the preorder, inorder, postorder (and level order) of the given tree" as a 4 to 6-mark part, often followed by C code for one traversal or by tree construction from two traversals (lesson m4-4).</p></div><div class="reveal"><button type="button" class="btn">Try it first: for which binary trees is the preorder the same as the inorder?</button><div hidden><p>Exactly those in which <b>no node has a left child</b> (right-skewed chains, including a single node). Preorder is N L R and inorder is L N R; they agree only if every L is empty.</p></div></div><div class="reveal"><button type="button" class="btn">Try it first: preorder and postorder of a tree with at least 2 nodes are never equal. Why?</button><div hidden><p>Preorder starts with the root, postorder ends with it. If they were the same sequence the root would be both first and last, which needs a single node.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Visiting right before left. In all three depth-first orders L comes before R; only the position of N changes.</li>
<li>When a node has only a right child, forgetting it in inorder: in worked example 1, node 3 comes before its right subtree (… 1 3 9 6).</li>
<li>Using a stack for level order or a queue for iterative inorder. Level order = queue (FIFO); depth-first = stack (LIFO).</li>
<li>In iterative preorder, pushing the left child before the right. Push right first so that left is popped first.</li>
<li>Writing <code>if (t-&gt;left == NULL &amp;&amp; t-&gt;right == NULL)</code> before checking <code>t == NULL</code>: dereferencing a NULL pointer crashes.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Preorder</div><div class="bk">N L R: root first. Used to copy a tree.</div></div>
<div class="flip"><div class="fr">Inorder</div><div class="bk">L N R: sorted output for a BST; infix form of an expression tree.</div></div>
<div class="flip"><div class="fr">Postorder</div><div class="bk">L R N: root last. Used to free a tree, evaluate an expression, compute height.</div></div>
<div class="flip"><div class="fr">Level order</div><div class="bk">Visit level by level using a QUEUE.</div></div>
<div class="flip"><div class="fr">Iterative inorder</div><div class="bk">Push and go left until NULL; pop, visit, go right.</div></div>
<div class="flip"><div class="fr">Time and space</div><div class="bk">O(n) time for every traversal; O(h) stack space (O(n) for a skewed tree).</div></div>
<div class="flip"><div class="fr">Slide tree in/pre/post</div><div class="bk">D B E A F C G / A B D E C F G / D E B F G C A</div></div>
<div class="flip"><div class="fr">Mirror image</div><div class="bk">Swap left and right at every node; inorder becomes reversed.</div></div>
</div>
`,
  quiz: [
    {q: 'Which traversal of a binary tree visits the root last?', o: ['Preorder', 'Inorder', 'Postorder', 'Level order'], a: 2, w: 'Postorder is L R N: the root is visited after both subtrees.'},
    {q: 'Preorder of the tree A(B(D, E), C) is:', o: ['A B D E C', 'D B E A C', 'D E B C A', 'A B C D E'], a: 0, w: 'N L R: A, then B D E (left subtree), then C. (Inorder D B E A C, postorder D E B C A, level A B C D E.)'},
    {q: 'Which data structure is used for level-order traversal?', o: ['Stack', 'Queue', 'Priority queue', 'Hash table'], a: 1, w: 'Children are enqueued and visited after every node already in the queue, giving level-by-level order (FIFO).'},
    {q: 'In iterative inorder traversal, when PTR becomes NULL we:', o: ['stop the algorithm', 'pop a node, visit it and move to its right child', 'push NULL', 'move to the parent'], a: 1, w: 'NULL means no more left children: the top of the stack is the next node in inorder; after visiting it we go right.'},
    {q: 'Time complexity of any of the four traversals on n nodes is:', o: ['$O(\\log n)$', '$O(n)$', '$O(n \\log n)$', '$O(n^2)$'], a: 1, w: 'Every node is visited (and pushed/enqueued) a constant number of times.'},
    {q: 'The inorder of the tree 1(2(4,5(7,8)),3(,6(9,))) is 4 2 7 5 8 1 3 9 6. Which node is visited right after 1?', o: ['6', '3', '9', '2'], a: 1, w: 'After the root, inorder continues with the right subtree in inorder: 3 has no left child, so 3 comes first.'},
    {q: 'For the function height() that returns −1 for an empty tree, height of a single node is:', o: ['−1', '0', '1', '2'], a: 1, w: '1 + max(−1, −1) = 0: height counted in edges.'},
{q: "Inorder traversal of the slide tree A(B(D, E), C(F, G)) is:", o: ["A B D E C F G", "D B E A F C G", "D E B F G C A", "A B C D E F G"], a: 1, w: "L N R at every node gives D B E, A, F C G. The first option is preorder, the third postorder and the last level order."},
    {q: "Postorder of the BST 50(30(20(10, ), 40), 70(60, 80( , 90))) is:", o: ["10 20 40 30 60 90 80 70 50", "10 20 30 40 60 70 80 90 50", "50 30 20 10 40 70 60 80 90", "10 40 20 30 60 90 80 70 50"], a: 0, w: "Left subtree in postorder: 10 20 40 30; right: 60 90 80 70; then 50. The second option is not a traversal; the third is preorder."},
    {q: "To free every node of a tree with free() safely, use:", o: ["preorder", "inorder", "postorder", "level order"], a: 2, w: "A node may be freed only after both its subtrees are freed (otherwise its child pointers are lost), so the node must come last: postorder."},
    {q: "Which traversal is natural for making a copy of a tree?", o: ["preorder", "inorder", "postorder", "none of these"], a: 0, w: "The copy of a node must be created before the copies of its children are attached to it, so the node comes first: preorder."},
    {q: "Preorder and inorder of a non-empty binary tree are identical. Then:", o: ["the tree is left-skewed", "no node has a left child", "the tree is perfect", "the tree has one node only"], a: 1, w: "Pre = N L R and in = L N R coincide only if every left subtree is empty. A single node is one such tree but not the only one."},
    {q: "Recursive inorder on a right-skewed tree of n nodes uses stack space:", o: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 2, w: "The recursion depth equals the height, which is n − 1 for a skewed tree. O(log n) holds only for balanced trees."},
    {q: "Spot the error: \"Inorder traversal of any binary tree prints the keys in ascending order.\"", o: ["Correct for all binary trees", "Correct only for binary search trees", "Correct only for complete binary trees", "Correct only for heaps"], a: 1, w: "Only the BST order property makes L N R ascending. The slide tree gives D B E A F C G. A heap’s inorder is not sorted either."},
    {q: "Level order of the BST 50(30(20(10, ), 40), 70(60, 80( , 90))) is:", o: ["50 30 70 20 40 60 80 10 90", "50 30 20 10 40 70 60 80 90", "10 20 30 40 50 60 70 80 90", "50 70 30 80 60 40 20 90 10"], a: 0, w: "Level 0: 50; level 1: 30 70; level 2: 20 40 60 80; level 3: 10 90. The second option is preorder, the third inorder."}
  ],
  exam: [
    {q: 'Write recursive C functions for preorder, inorder and postorder traversal of a binary tree. Give all three traversals and the level-order traversal of the tree A(B(D, E(G, )), C( , F(H, I))). (10 marks)', m: 10, ans: String.raw`<pre><code>struct node { char data; struct node *left, *right; };

void preorder(struct node *t) {          /* N L R */
    if (t != NULL) {
        printf("%c ", t-&gt;data);
        preorder(t-&gt;left);
        preorder(t-&gt;right);
    }
}
void inorder(struct node *t) {           /* L N R */
    if (t != NULL) {
        inorder(t-&gt;left);
        printf("%c ", t-&gt;data);
        inorder(t-&gt;right);
    }
}
void postorder(struct node *t) {         /* L R N */
    if (t != NULL) {
        postorder(t-&gt;left);
        postorder(t-&gt;right);
        printf("%c ", t-&gt;data);
    }
}</code></pre>
<svg viewBox="0 0 316 210" class="fig" role="img" aria-label="tree, preorder A B D E G C F H I" style="max-width:316px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="67.9" y1="81.1" x2="112.1" y2="114.9"/><line x1="115.8" y1="136.6" x2="98.2" y2="163.4"/><line x1="144.6" y1="26.8" x2="69.4" y2="65.2"/><line x1="166.2" y1="32.6" x2="183.8" y2="59.4"/><line x1="203.9" y1="81.1" x2="248.1" y2="114.9"/><line x1="251.8" y1="136.6" x2="234.2" y2="163.4"/><line x1="268.2" y1="136.6" x2="285.8" y2="163.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">D</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">G</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">E</text><circle cx="158" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="158" y="24">A</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">C</text><circle cx="226" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="180">H</text><circle cx="260" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="128">F</text><circle cx="294" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="180">I</text></g></svg>
<ul><li>Preorder: A B D E G C F H I</li><li>Inorder: D B G E A C H F I</li><li>Postorder: D G E B H I F C A</li><li>Level order: A B C D E F G H I</li></ul>
<p>Each runs in $O(n)$ time and $O(h)$ stack space.</p>`},
    {q: 'Write a C function for level-order traversal of a binary tree using a queue. Trace it on the tree 1(2(4, 5), 3( , 6)). (6 marks)', m: 6, ans: String.raw`<pre><code>#define MAX 50
void level_order(struct node *root) {
    struct node *queue[MAX], *p;
    int front = 0, rear = -1;
    if (root == NULL) return;
    queue[++rear] = root;
    while (front &lt;= rear) {
        p = queue[front++];
        printf("%d ", p-&gt;data);
        if (p-&gt;left != NULL)  queue[++rear] = p-&gt;left;
        if (p-&gt;right != NULL) queue[++rear] = p-&gt;right;
    }
}</code></pre>
<p>Trace: queue [1] → dequeue 1, enqueue 2, 3 → [2 3] → dequeue 2, enqueue 4, 5 → [3 4 5] → dequeue 3, enqueue 6 → [4 5 6] → dequeue 4 → dequeue 5 → dequeue 6 → empty.</p>
<p>Output: 1 2 3 4 5 6.</p>`},
    {q: 'Write a non-recursive C function for inorder traversal using a stack and trace it on the tree 50(30(20, 40), 70(60, )). (6 marks)', m: 6, ans: String.raw`<pre><code>void inorder_iter(struct node *root) {
    struct node *stack[50], *p = root;
    int top = -1;
    while (p != NULL || top != -1) {
        while (p != NULL) {          /* go left, pushing */
            stack[++top] = p;
            p = p-&gt;left;
        }
        p = stack[top--];            /* pop and visit */
        printf("%d ", p-&gt;data);
        p = p-&gt;right;                /* then right subtree */
    }
}</code></pre>
<div class="tw"><table><tr><th>Action</th><th>Stack</th><th>Output</th></tr>
<tr><td>push 50, 30, 20</td><td>50 30 20</td><td></td></tr>
<tr><td>pop 20</td><td>50 30</td><td>20</td></tr>
<tr><td>pop 30, go right to 40; push 40</td><td>50 40</td><td>30</td></tr>
<tr><td>pop 40</td><td>50</td><td>40</td></tr>
<tr><td>pop 50, go right to 70; push 70, 60</td><td>70 60</td><td>50</td></tr>
<tr><td>pop 60</td><td>70</td><td>60</td></tr>
<tr><td>pop 70</td><td>empty</td><td>70</td></tr></table></div>
<p>Output: 20 30 40 50 60 70 (sorted, since this tree is a BST).</p>`},
    {q: 'Write recursive C functions to (a) count the nodes, (b) count the leaf nodes and (c) find the height of a binary tree. (6 marks)', m: 6, ans: String.raw`<pre><code>int count_nodes(struct node *t) {
    if (t == NULL) return 0;
    return 1 + count_nodes(t-&gt;left) + count_nodes(t-&gt;right);
}

int count_leaves(struct node *t) {
    if (t == NULL) return 0;
    if (t-&gt;left == NULL &amp;&amp; t-&gt;right == NULL) return 1;
    return count_leaves(t-&gt;left) + count_leaves(t-&gt;right);
}

int height(struct node *t) {             /* edges; empty tree = -1 */
    int hl, hr;
    if (t == NULL) return -1;
    hl = height(t-&gt;left);
    hr = height(t-&gt;right);
    return (hl &gt; hr ? hl : hr) + 1;
}</code></pre>
<p>On the tree A(B(D, E(G, )), C( , F(H, I))) these return 9 nodes, 4 leaves (D, G, H, I) and height 3. All three are postorder computations: solve both subtrees, then combine at the node; time $O(n)$.</p>`},
{q: "Write the preorder, inorder, postorder and level-order traversals of the binary tree 50(30(20(10, −), 40), 70(60, 80(−, 90))). Which traversal gives the keys in sorted order, and why? (5 marks)", m: 5, ans: "<svg viewBox=\"0 0 314 212\" class=\"fig\" role=\"img\" aria-label=\"BST 50 with left subtree 30(20(10), 40) and right subtree 70(60, 80(-, 90))\" style=\"max-width:314px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(0,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"46.6\" y1=\"135.4\" x2=\"29.4\" y2=\"160.6\"/><line x1=\"80.6\" y1=\"85.4\" x2=\"63.4\" y2=\"110.6\"/><line x1=\"97.4\" y1=\"85.4\" x2=\"114.6\" y2=\"110.6\"/><line x1=\"144.9\" y1=\"31.9\" x2=\"101.1\" y2=\"64.1\"/><line x1=\"169.1\" y1=\"31.9\" x2=\"212.9\" y2=\"64.1\"/><line x1=\"216.6\" y1=\"85.4\" x2=\"199.4\" y2=\"110.6\"/><line x1=\"233.4\" y1=\"85.4\" x2=\"250.6\" y2=\"110.6\"/><line x1=\"267.4\" y1=\"135.4\" x2=\"284.6\" y2=\"160.6\"/></g><circle cx=\"21\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"21\" y=\"177\">10</text><circle cx=\"55\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"55\" y=\"127\">20</text><circle cx=\"89\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"89\" y=\"77\">30</text><circle cx=\"123\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"123\" y=\"127\">40</text><circle cx=\"157\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"157\" y=\"27\">50</text><circle cx=\"191\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"191\" y=\"127\">60</text><circle cx=\"225\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"225\" y=\"77\">70</text><circle cx=\"259\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"259\" y=\"127\">80</text><circle cx=\"293\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"293\" y=\"177\">90</text><text x=\"157\" y=\"207\" font-size=\"11\" class=\"t-acc\">a BST: its inorder is sorted</text></g></g></svg><p>Preorder: 50 30 20 10 40 70 60 80 90<br>Inorder: 10 20 30 40 50 60 70 80 90<br>Postorder: 10 20 40 30 60 90 80 70 50<br>Level order: 50 30 70 20 40 60 80 10 90</p><p>Inorder is sorted because the tree is a BST: at every node all keys on the left are smaller and all on the right larger, and inorder prints left subtree, node, right subtree. (1 mark per traversal, 1 mark for the reason.)</p>"},
    {q: "Show that preorder, inorder and postorder traversals take O(n) time on a tree of n nodes. What is the extra space used by the recursive versions in the best and worst case? (5 marks)", m: 5, ans: "<p><b>Time (3 marks).</b> Let $T(n)$ be the time on a tree of $n$ nodes whose left subtree has $k$ nodes: $T(n) = T(k) + T(n - k - 1) + c$, $T(0) = c$. By induction $T(n) = (2n + 1)c$: true for $n = 0$, and $T(n) = (2k+1)c + (2(n-k-1)+1)c + c = (2n+1)c$. So $T(n) = O(n)$ whatever the shape. For a balanced tree this is the slide recurrence $T(n) = 2T(n/2) + c$, whose recursion tree has $1 + 2 + 4 + \\dots + n \\approx 2n$ nodes of cost $c$. Intuitively: each node is visited once and each of the $n + 1$ NULL links causes one call that returns at once.</p><p><b>Space (2 marks).</b> The recursion stack holds the path from the root to the current node: $O(h)$. Best case (complete tree) $O(\\log n)$; worst case (skewed tree) $O(n)$.</p>"},
    {q: "Write C functions to (a) print all nodes at a given level k and (b) convert a binary tree into its mirror image. Show the levels and the preorder and inorder of the mirror for the tree A(B(D, E(G, −)), C(−, F(H, I))). (6 marks)", m: 6, ans: "<pre><code>struct node { char data; struct node *left, *right; };\n\nstruct node *create(char x) {\n    struct node *p = malloc(sizeof *p);\n    p-&gt;data = x; p-&gt;left = p-&gt;right = NULL;\n    return p;\n}\n\nvoid preorder(struct node *t) {\n    if (t) { printf(\"%c \", t-&gt;data); preorder(t-&gt;left); preorder(t-&gt;right); }\n}\nvoid inorder(struct node *t) {\n    if (t) { inorder(t-&gt;left); printf(\"%c \", t-&gt;data); inorder(t-&gt;right); }\n}\n\nvoid print_level(struct node *t, int k) {   /* nodes at depth k, left to right */\n    if (t == NULL) return;\n    if (k == 0) { printf(\"%c \", t-&gt;data); return; }\n    print_level(t-&gt;left, k - 1);\n    print_level(t-&gt;right, k - 1);\n}\n\nvoid mirror(struct node *t) {               /* swap left and right everywhere */\n    struct node *tmp;\n    if (t == NULL) return;\n    mirror(t-&gt;left);\n    mirror(t-&gt;right);\n    tmp = t-&gt;left; t-&gt;left = t-&gt;right; t-&gt;right = tmp;\n}\n\nint main(void) {\n    struct node *r = create('A');\n    r-&gt;left = create('B');  r-&gt;right = create('C');\n    r-&gt;left-&gt;left = create('D');  r-&gt;left-&gt;right = create('E');\n    r-&gt;left-&gt;right-&gt;left = create('G');\n    r-&gt;right-&gt;right = create('F');\n    r-&gt;right-&gt;right-&gt;left = create('H');  r-&gt;right-&gt;right-&gt;right = create('I');\n\n    int k;\n    for (k = 0; k &lt;= 3; k++) { printf(\"Level %d: \", k); print_level(r, k); printf(\"\\n\"); }\n    mirror(r);\n    printf(\"Mirror preorder: \"); preorder(r); printf(\"\\n\");\n    printf(\"Mirror inorder : \"); inorder(r);  printf(\"\\n\");\n    return 0;\n}</code></pre><p>Output:</p><pre><code>Level 0: A \nLevel 1: B C \nLevel 2: D E F \nLevel 3: G H I \nMirror preorder: A C F I H B E G D \nMirror inorder : I F H C A E G B D </code></pre><p>Marking: print_level 2, mirror 2 (postorder swap; any order of swap works as long as every node is swapped once), output 2. Note the mirror inorder I H F C A E G B D is the reverse of the original D B G E A C H F I.</p>"}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  function esc(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function drawTree(t, mark, ann, label) {
    var list = [], idx = 0, maxd = 0, s = [], R = 15, DX = 34, DY = 52, top = 26;
    function lay(n, d) { if (!n) return; lay(n.l, d + 1); n.px = idx++; n.pd = d; if (d > maxd) maxd = d; list.push(n); lay(n.r, d + 1); }
    lay(t, 0);
    if (!list.length) return '<p>(empty tree: ROOT = NULL)</p>';
    var W = 44 + (idx - 1) * DX + (ann ? 16 : 0), H = top + maxd * DY + 26;
    function X(n) { return 22 + n.px * DX; }
    function Y(n) { return top + n.pd * DY; }
    function f(v) { return (Math.round(v * 10) / 10).toString(); }
    list.forEach(function (n) {
      [n.l, n.r].forEach(function (k) {
        if (!k) return;
        var x1 = X(n), y1 = Y(n), x2 = X(k), y2 = Y(k), dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
        s.push('<line x1="' + f(x1 + dx / L * R) + '" y1="' + f(y1 + dy / L * R) + '" x2="' + f(x2 - dx / L * R) + '" y2="' + f(y2 - dy / L * R) + '" class="s-gray" stroke-width="1.4"/>');
      });
    });
    list.forEach(function (n) {
      var m = mark ? mark(n) : '', x = X(n), y = Y(n), a = ann ? ann(n) : '', v = String(n.v);
      s.push('<circle cx="' + x + '" cy="' + y + '" r="' + R + '" class="' + ({cur: 's-amber f-amber', done: 's-green f-green', 'new': 's-purple f-purple', two: 's-red f-red'}[m] || 's-blue f-blue') + '" stroke-width="' + (m === 'cur' ? 2.5 : 1.6) + '"' + (m === 'new' ? ' stroke-dasharray="4 3"' : '') + '/>');
      if (m === 'cur' || m === 'two') s.push('<circle cx="' + x + '" cy="' + y + '" r="' + (R - 3) + '" fill="none" class="' + (m === 'cur' ? 's-amber' : 's-red') + '"/>');
      s.push('<text x="' + x + '" y="' + (y + 4) + '" fill="currentColor" font-size="' + (v.length > 3 ? 9 : (v.length > 2 ? 11 : 12)) + '" text-anchor="middle">' + esc(v) + '</text>');
      if (a !== '' && a !== undefined && a !== null) s.push('<text x="' + (x + R - 1) + '" y="' + (y - R + 1) + '" font-size="10" class="t-purple">' + esc(a) + '</text>');
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="fig" role="img" aria-label="' + esc(label || 'binary tree') + '" style="max-width:' + W + 'px">' + s.join('') + '</svg>';
  }
  var tree = null, frames = [], fi = 0;
  function parseSpec(s) {
    var pos = 0;
    function node() {
      var lab = '', n;
      while (pos < s.length && '(),'.indexOf(s.charAt(pos)) === -1) lab += s.charAt(pos++);
      lab = lab.trim();
      if (!lab) return null;
      n = {v: lab, l: null, r: null};
      if (s.charAt(pos) === '(') {
        pos++; n.l = node();
        if (s.charAt(pos) !== ',') throw 'expected a comma after the left child of ' + lab;
        pos++; n.r = node();
        if (s.charAt(pos) !== ')') throw 'expected ) after the right child of ' + lab;
        pos++;
      }
      return n;
    }
    var t = node();
    if (pos !== s.length) throw 'unexpected text at position ' + (pos + 1);
    return t;
  }
  function less(a, b) { var x = Number(a), y = Number(b); return (!isNaN(x) && !isNaN(y)) ? x < y : String(a) < String(b); }
  function bstFrom(keys) {
    var t = null;
    keys.forEach(function (k) {
      var n = {v: k, l: null, r: null}, p = t;
      if (!t) { t = n; return; }
      while (true) {
        if (String(k) === String(p.v)) return;
        if (less(k, p.v)) { if (!p.l) { p.l = n; return; } p = p.l; }
        else { if (!p.r) { p.r = n; return; } p = p.r; }
      }
    });
    return t;
  }
  function count(t) { return t ? 1 + count(t.l) + count(t.r) : 0; }
  function build() {
    var s = q('keys').value.trim(), keys;
    try {
      if (s.indexOf('(') !== -1) tree = parseSpec(s.replace(/\s+/g, ''));
      else {
        keys = s.split(/[\s,]+/).filter(function (x) { return x !== ''; });
        if (!keys.length) throw 'type some keys';
        tree = bstFrom(keys);
      }
      if (count(tree) > 20) throw 'please use at most 20 nodes';
    } catch (e) { tree = null; q('pic').innerHTML = '<p>Could not read that: ' + esc(e) + '</p>'; q('log').innerHTML = ''; q('cnt').textContent = ''; return false; }
    frames = []; fi = 0;
    q('pic').innerHTML = drawTree(tree, null, null, 'the tree you entered');
    q('log').innerHTML = '<p>Tree ready (' + count(tree) + ' nodes). Pick a traversal and press Start.</p>';
    q('cnt').textContent = '';
    return true;
  }
  function makeFrames(kind) {
    var fr = [], seq = [], done = {}, order = {}, id = 0;
    (function tag(n) { if (!n) return; n.id = id++; tag(n.l); tag(n.r); })(tree);
    function F(cur, msg, extra) { fr.push({cur: cur ? cur.id : -1, done: JSON.parse(JSON.stringify(done)), order: JSON.parse(JSON.stringify(order)), seq: seq.slice(), msg: msg, extra: extra || ''}); }
    function visit(n, why) { seq.push(n.v); done[n.id] = 1; order[n.id] = seq.length; F(n, 'Visit ' + n.v + why); }
    if (kind === 'pre' || kind === 'in' || kind === 'post') {
      (function rec(n) {
        if (!n) return;
        if (kind === 'pre') visit(n, ' (node first, before its subtrees)');
        else F(n, 'At ' + n.v + ': go to its left subtree first' + (n.l ? ' (' + n.l.v + ')' : ' (empty)'));
        rec(n.l);
        if (kind === 'in') visit(n, ' (its left subtree is finished)');
        else if (kind === 'post') F(n, 'Back at ' + n.v + ': now its right subtree' + (n.r ? ' (' + n.r.v + ')' : ' (empty)'));
        rec(n.r);
        if (kind === 'post') visit(n, ' (both subtrees are finished)');
      })(tree);
    } else if (kind === 'lvl') {
      var Q = [tree], p;
      F(null, 'Enqueue the root ' + tree.v + '.', 'Queue: ' + tree.v);
      while (Q.length) {
        p = Q.shift();
        seq.push(p.v); done[p.id] = 1; order[p.id] = seq.length;
        if (p.l) Q.push(p.l);
        if (p.r) Q.push(p.r);
        F(p, 'Dequeue ' + p.v + ' and visit it; enqueue its children' + (p.l || p.r ? ' ' + [p.l, p.r].filter(Boolean).map(function (x) { return x.v; }).join(', ') : ' (none)') + '.', 'Queue (front first): ' + (Q.length ? Q.map(function (x) { return x.v; }).join(' ') : 'empty'));
      }
    } else {
      var S = [], c = tree;
      var st = function () { return 'Stack (bottom to top): ' + (S.length ? S.map(function (x) { return x.v; }).join(' ') : 'empty'); };
      while (c || S.length) {
        while (c) { S.push(c); F(c, 'Push ' + c.v + ' and move to its left child' + (c.l ? ' ' + c.l.v : ' (NULL)') + '.', st()); c = c.l; }
        c = S.pop();
        seq.push(c.v); done[c.id] = 1; order[c.id] = seq.length;
        F(c, 'Pointer is NULL, so pop ' + c.v + ' and visit it; then go to its right child' + (c.r ? ' ' + c.r.v : ' (NULL)') + '.', st());
        c = c.r;
      }
    }
    F(null, 'Finished: every node visited exactly once.');
    return fr;
  }
  function show() {
    var f = frames[fi], i, ol, li;
    q('pic').innerHTML = drawTree(tree, function (n) { return n.id === f.cur ? 'cur' : (f.done[n.id] ? 'done' : ''); }, function (n) { return f.order[n.id] || ''; }, 'tree being traversed') +
      '<p><b>Output so far:</b> ' + (f.seq.length ? esc(f.seq.join(' ')) : '(nothing yet)') + (f.extra ? '<br>' + esc(f.extra) : '') + '</p>';
    ol = document.createElement('ol');
    for (i = 0; i <= fi; i++) { li = document.createElement('li'); li.textContent = frames[i].msg; ol.appendChild(li); }
    q('log').innerHTML = '';
    q('log').appendChild(ol);
    q('cnt').textContent = 'Step ' + (fi + 1) + ' of ' + frames.length;
  }
  q('go').addEventListener('click', build);
  q('run').addEventListener('click', function () { if (!tree && !build()) return; frames = makeFrames(q('kind').value); fi = 0; show(); });
  q('nx').addEventListener('click', function () { if (!frames.length) { if (!tree && !build()) return; frames = makeFrames(q('kind').value); fi = 0; } else if (fi < frames.length - 1) fi++; show(); });
  q('all').addEventListener('click', function () { if (!frames.length) { if (!tree && !build()) return; frames = makeFrames(q('kind').value); } fi = frames.length - 1; show(); });
  q('kind').addEventListener('change', function () { if (tree) { frames = makeFrames(q('kind').value); fi = 0; show(); } });
  q('keys').addEventListener('change', function () { frames = []; build(); });
  build();
})(root); }
});

COURSE.lessons.push({
  id: 'm4-4',
  mod: 4,
  title: 'Constructing a binary tree from two traversals',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">One traversal alone does not fix a tree: many trees share the same preorder. But inorder together with preorder (or postorder, or level order) fixes the tree uniquely. "Construct the binary tree whose inorder and preorder are … and write its postorder" is a regular 10-mark CAT-2/FAT question.</p>

<div class="box def"><p class="t">Definition: reconstruction</p><p>To <b>reconstruct</b> a binary tree is to rebuild its exact shape (every left and right link) from traversal sequences. We assume all items are distinct; with repeated items even inorder + preorder can be ambiguous.</p></div>
<h2>1. Why two traversals?</h2>
<ul>
<li><b>Preorder</b> (N L R) and <b>postorder</b> (L R N) tell you <b>which node is the root</b>: the first item of preorder, the last item of postorder.</li>
<li><b>Inorder</b> (L N R) tells you <b>what is on each side</b>: everything before the root in the inorder is in the left subtree, everything after it is in the right subtree.</li>
<li>Apply the same reasoning to each part, recursively, until every part is a single node or empty.</li>
</ul>
<div class="box tip"><p class="t">Exam tip: which pairs determine a unique binary tree (all items distinct)</p>
<div class="tw"><table>
<tr><th>Pair</th><th>Unique?</th></tr>
<tr><td>Inorder + preorder</td><td>Yes</td></tr>
<tr><td>Inorder + postorder</td><td>Yes</td></tr>
<tr><td>Inorder + level order</td><td>Yes</td></tr>
<tr><td>Preorder + postorder</td><td>No in general (yes only if the tree is strictly binary)</td></tr>
</table></div>
<p>The inorder is the essential one, because it is the only traversal that separates left from right.</p></div>

<h2>2. Method for inorder + preorder</h2>
<ol>
<li>The <b>first</b> item of the preorder is the root.</li>
<li>Find the root in the inorder. Items to its left form the left subtree's inorder; items to its right form the right subtree's inorder.</li>
<li>In the preorder, after the root come all the left-subtree items, then all the right-subtree items (same counts as in step 2).</li>
<li>Repeat for each subtree. A part with one item is a leaf; an empty part means no child.</li>
</ol>
<p><b>Inorder + postorder</b> is the same except the root is the <b>last</b> item of the postorder; reading the postorder from the right you meet the root, then the right subtree's items, then the left's.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Construct the binary tree with inorder D B H E A F I C G and preorder A B D E H C F I G. Write its postorder.</p>
<p class="sol">Solution</p>
<div class="tw"><table>
<tr><th>Root (from preorder)</th><th>Inorder part</th><th>Left part</th><th>Right part</th></tr>
<tr><td>A</td><td>D B H E A F I C G</td><td>D B H E</td><td>F I C G</td></tr>
<tr><td>B</td><td>D B H E</td><td>D</td><td>H E</td></tr>
<tr><td>D</td><td>D</td><td>–</td><td>–</td></tr>
<tr><td>E</td><td>H E</td><td>H</td><td>–</td></tr>
<tr><td>H</td><td>H</td><td>–</td><td>–</td></tr>
<tr><td>C</td><td>F I C G</td><td>F I</td><td>G</td></tr>
<tr><td>F</td><td>F I</td><td>–</td><td>I</td></tr>
<tr><td>I</td><td>I</td><td>–</td><td>–</td></tr>
<tr><td>G</td><td>G</td><td>–</td><td>–</td></tr>
</table></div>
<ol><li>Preorder is consumed left to right: A, B, D, E, H, C, F, I, G, each becoming the root of the current inorder part.</li>
<li>E's part is "H E": H lies before E, so H is E's <b>left</b> child. F's part is "F I": I lies after F, so I is F's <b>right</b> child.</li></ol>
<svg viewBox="0 0 316 210" class="fig" role="img" aria-label="tree, preorder A B D E H C F I G" style="max-width:316px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="67.9" y1="81.1" x2="112.1" y2="114.9"/><line x1="115.8" y1="136.6" x2="98.2" y2="163.4"/><line x1="144.6" y1="26.8" x2="69.4" y2="65.2"/><line x1="171.4" y1="26.8" x2="246.6" y2="65.2"/><line x1="200.2" y1="136.6" x2="217.8" y2="163.4"/><line x1="248.1" y1="81.1" x2="203.9" y2="114.9"/><line x1="268.2" y1="84.6" x2="285.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">D</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">H</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">E</text><circle cx="158" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="158" y="24">A</text><circle cx="192" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="128">F</text><circle cx="226" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="180">I</text><circle cx="260" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="76">C</text><circle cx="294" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="128">G</text></g></svg>
<p class="ans">Answer: tree as drawn; postorder D H E B I F G C A.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Construct the binary tree with inorder 4 2 5 1 6 7 3 8 and postorder 4 5 2 7 6 8 3 1. Write its preorder.</p>
<p class="sol">Solution (read the postorder from the right)</p>
<ol><li>Last item 1 is the root. Inorder splits into left {4 2 5} and right {6 7 3 8}.</li>
<li>Next from the right is 3: root of {6 7 3 8}; left {6 7}, right {8}.</li>
<li>Next 8: the single node of {8}, right child of 3.</li>
<li>Next 6: root of {6 7}; nothing before 6, so no left child; right part {7}. Next 7: right child of 6.</li>
<li>Next 2: root of {4 2 5}; left {4}, right {5}. Then 5 (right child of 2) and 4 (left child of 2).</li></ol>
<svg viewBox="0 0 282 210" class="fig" role="img" aria-label="tree, preorder 1 2 4 5 3 6 7 8" style="max-width:282px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="137.4" y1="26.8" x2="212.6" y2="65.2"/><line x1="166.2" y1="136.6" x2="183.8" y2="163.4"/><line x1="214.1" y1="81.1" x2="169.9" y2="114.9"/><line x1="234.2" y1="84.6" x2="251.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">4</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">2</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">5</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">1</text><circle cx="158" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="158" y="128">6</text><circle cx="192" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="192" y="180">7</text><circle cx="226" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="226" y="76">3</text><circle cx="260" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="260" y="128">8</text></g></svg>
<p class="ans">Answer: preorder 1 2 4 5 3 6 7 8. (The right subtree is built before the left because the postorder is read backwards.)</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Construct the tree with inorder D B E A F C and level order A B C D E F.</p>
<p class="sol">Solution</p>
<ol><li>The first item of the level order, A, is the root. Inorder: left {D B E}, right {F C}.</li>
<li>Left part: of D, B, E, the one that appears <b>earliest in the level order</b> is B, so B is the root; D on its left, E on its right.</li>
<li>Right part {F C}: C comes first in the level order, so C is the root; F is before C in the inorder, so F is C's left child.</li></ol>
<svg viewBox="0 0 214 158" class="fig" role="img" aria-label="tree, preorder A B D E C F" style="max-width:214px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">D</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">E</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">A</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">F</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">C</text></g></svg>
<p class="ans">Answer: A(B(D, E), C(F, )); preorder A B D E C F, postorder D E B F C A.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Show that preorder A B and postorder B A do not determine a unique binary tree. When does preorder + postorder work?</p>
<p class="sol">Solution</p>
<ol><li>Tree 1: A with left child B. Preorder A B, postorder B A.</li>
<li>Tree 2: A with right child B. Preorder A B, postorder B A. Same pair, different trees.</li>
<li>Without the inorder we cannot tell whether a lone child is on the left or the right. In a strictly binary tree no node has a lone child: the item after the root in the preorder is the root of the left subtree; find it in the postorder, and everything up to it is the left subtree.</li>
<li>Example (strictly binary): preorder A B D E C F G, postorder D E B F G C A. Root A; B is the left root; postorder up to B is D E B, so the left subtree is {B, D, E} and the right is {C, F, G}. Result A(B(D, E), C(F, G)).</li></ol>
<svg viewBox="0 0 504 178" class="fig" role="img" aria-label="tree 1: tree, preorder A B; tree 2: tree, preorder A B; strictly binary example: tree, preorder A B D E C F G" style="max-width:504px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="32.6" x2="30.2" y2="59.4"/></g><circle cx="22" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="76">B</text><circle cx="56" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="56" y="24">A</text><text x="39" y="172" font-size="11" class="t-acc">tree 1</text></g><g transform="translate(128,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="32.6" x2="47.8" y2="59.4"/></g><circle cx="22" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="22" y="24">A</text><circle cx="56" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="76">B</text><text x="39" y="172" font-size="11" class="t-acc">tree 2</text></g><g transform="translate(256,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/><line x1="200.2" y1="84.6" x2="217.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">D</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">B</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">E</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">A</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">F</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">C</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">G</text><text x="124" y="172" font-size="11" class="t-acc">strictly binary example</text></g></svg>
<p class="ans">Answer: not unique in general; unique for strictly binary trees.</p></div>

<h2>3. The algorithm in C</h2>
<pre><code>int pre_idx = 0;                          /* next root in preorder */

int search(char in[], int lo, int hi, char x) {
    int i;
    for (i = lo; i &lt;= hi; i++)
        if (in[i] == x) return i;
    return -1;
}

/* build the tree whose inorder is in[lo..hi] */
struct node *build_pre(char in[], char pre[], int lo, int hi) {
    struct node *t;
    int k;
    if (lo &gt; hi) return NULL;             /* empty part: no subtree */
    t = create(pre[pre_idx++]);           /* next preorder item is the root */
    if (lo == hi) return t;               /* single node */
    k = search(in, lo, hi, t-&gt;data);      /* split inorder at the root */
    t-&gt;left  = build_pre(in, pre, lo, k - 1);
    t-&gt;right = build_pre(in, pre, k + 1, hi);
    return t;
}

int post_idx;                             /* set to n-1 before the call */

struct node *build_post(char in[], char post[], int lo, int hi) {
    struct node *t;
    int k;
    if (lo &gt; hi) return NULL;
    t = create(post[post_idx--]);         /* roots come from the END of postorder */
    if (lo == hi) return t;
    k = search(in, lo, hi, t-&gt;data);
    t-&gt;right = build_post(in, post, k + 1, hi);   /* right subtree FIRST */
    t-&gt;left  = build_post(in, post, lo, k - 1);
    return t;
}

int main(void) {
    char in1[] = "DBHEAFICG", pre1[] = "ABDEHCFIG";
    char in2[] = "42516738",  post2[] = "45276831";
    struct node *r1, *r2;

    r1 = build_pre(in1, pre1, 0, (int) strlen(in1) - 1);
    printf("Tree 1 postorder: "); postorder(r1); printf("\n");

    post_idx = (int) strlen(post2) - 1;
    r2 = build_post(in2, post2, 0, (int) strlen(in2) - 1);
    printf("Tree 2 preorder : "); preorder(r2); printf("\n");
    printf("Tree 2 inorder  : "); inorder(r2); printf("   (check)\n");
    return 0;
}</code></pre>
<p>Output (gcc), matching worked examples 1 and 2:</p>
<pre><code>Tree 1 postorder: D H E B I F G C A 
Tree 2 preorder : 1 2 4 5 3 6 7 8 
Tree 2 inorder  : 4 2 5 1 6 7 3 8    (check)</code></pre>
<p>The linear search makes this $O(n^2)$ in the worst case (a skewed tree); storing each item's inorder index in a lookup table first makes it $O(n)$.</p>

<div class="tool"><p class="tt">Tree from two traversals <span>items separated by spaces (or a plain string like DBEAFC); choose whether the second sequence is preorder or postorder; bold ring = node just created</span></p>
<div class="row"><label>Inorder <input data-x="in" value="D B H E A F I C G" style="width:230px"></label></div>
<div class="row"><select data-x="kind"><option value="pre">Preorder</option><option value="post">Postorder</option></select> <input data-x="oth" value="A B D E H C F I G" style="width:230px"> <button class="btn" data-x="go">Build</button></div>
<div class="out" data-x="pic"></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Show all</button> <span data-x="cnt"></span></div>
<div class="out" data-x="log"></div>
</div>

<h2>4. A full construction, step by step</h2>
<p>The first split is the one that earns most of the marks. Colour the root, the left part and the right part in <b>both</b> sequences; the two coloured parts must have the same items:</p>
<svg viewBox="0 0 382 104" class="fig" role="img" aria-label="preorder F A E K C D H G B and inorder E A C K F H D B G with the root F highlighted, left part E A C K and right part H D B G" style="max-width:382px"><g font-size="12" text-anchor="middle" fill="currentColor"><text x="40" y="24" class="t-acc">preorder</text><text x="40" y="70" class="t-acc">inorder</text><rect x="86" y="6" width="32" height="28" class="s-amber f-amber" stroke-width="1.4"/><text x="102" y="24">F</text><rect x="118" y="6" width="32" height="28" class="s-purple f-purple" stroke-width="1.4"/><text x="134" y="24">A</text><rect x="150" y="6" width="32" height="28" class="s-purple f-purple" stroke-width="1.4"/><text x="166" y="24">E</text><rect x="182" y="6" width="32" height="28" class="s-purple f-purple" stroke-width="1.4"/><text x="198" y="24">K</text><rect x="214" y="6" width="32" height="28" class="s-purple f-purple" stroke-width="1.4"/><text x="230" y="24">C</text><rect x="246" y="6" width="32" height="28" class="s-green f-green" stroke-width="1.4"/><text x="262" y="24">D</text><rect x="278" y="6" width="32" height="28" class="s-green f-green" stroke-width="1.4"/><text x="294" y="24">H</text><rect x="310" y="6" width="32" height="28" class="s-green f-green" stroke-width="1.4"/><text x="326" y="24">G</text><rect x="342" y="6" width="32" height="28" class="s-green f-green" stroke-width="1.4"/><text x="358" y="24">B</text><rect x="86" y="52" width="32" height="28" class="s-purple f-purple" stroke-width="1.4"/><text x="102" y="70">E</text><rect x="118" y="52" width="32" height="28" class="s-purple f-purple" stroke-width="1.4"/><text x="134" y="70">A</text><rect x="150" y="52" width="32" height="28" class="s-purple f-purple" stroke-width="1.4"/><text x="166" y="70">C</text><rect x="182" y="52" width="32" height="28" class="s-purple f-purple" stroke-width="1.4"/><text x="198" y="70">K</text><rect x="214" y="52" width="32" height="28" class="s-amber f-amber" stroke-width="1.4"/><text x="230" y="70">F</text><rect x="246" y="52" width="32" height="28" class="s-green f-green" stroke-width="1.4"/><text x="262" y="70">H</text><rect x="278" y="52" width="32" height="28" class="s-green f-green" stroke-width="1.4"/><text x="294" y="70">D</text><rect x="310" y="52" width="32" height="28" class="s-green f-green" stroke-width="1.4"/><text x="326" y="70">B</text><rect x="342" y="52" width="32" height="28" class="s-green f-green" stroke-width="1.4"/><text x="358" y="70">G</text><text x="191" y="98" font-size="11"><tspan class="t-amber">amber = root</tspan>   <tspan class="t-purple">purple = left subtree</tspan>   <tspan class="t-green">green = right subtree</tspan></text></g></svg>
<div class="steps">
<div class="st"><b>Step 1.</b> <b>Whole tree</b>: preorder part <b>F A E K C D H G B</b>, inorder part <b>E A C K F H D B G</b>. Root = first preorder item <b>F</b>. In the inorder, left of F: {E A C K}; right: {H D B G}.</div>
<div class="st"><b>Step 2.</b> <b>Left subtree of F</b>: preorder part <b>A E K C</b>, inorder part <b>E A C K</b>. Root = first preorder item <b>A</b>. In the inorder, left of A: {E}; right: {C K}.</div>
<div class="st"><b>Step 3.</b> <b>Left subtree of A</b>: preorder part <b>E</b>, inorder part <b>E</b>. Root = first preorder item <b>E</b>. In the inorder, left of E: {empty}; right: {empty}.</div>
<div class="st"><b>Step 4.</b> <b>Right subtree of A</b>: preorder part <b>K C</b>, inorder part <b>C K</b>. Root = first preorder item <b>K</b>. In the inorder, left of K: {C}; right: {empty}.</div>
<div class="st"><b>Step 5.</b> <b>Left subtree of K</b>: preorder part <b>C</b>, inorder part <b>C</b>. Root = first preorder item <b>C</b>. In the inorder, left of C: {empty}; right: {empty}.</div>
<div class="st"><b>Step 6.</b> <b>Right subtree of F</b>: preorder part <b>D H G B</b>, inorder part <b>H D B G</b>. Root = first preorder item <b>D</b>. In the inorder, left of D: {H}; right: {B G}.</div>
<div class="st"><b>Step 7.</b> <b>Left subtree of D</b>: preorder part <b>H</b>, inorder part <b>H</b>. Root = first preorder item <b>H</b>. In the inorder, left of H: {empty}; right: {empty}.</div>
<div class="st"><b>Step 8.</b> <b>Right subtree of D</b>: preorder part <b>G B</b>, inorder part <b>B G</b>. Root = first preorder item <b>G</b>. In the inorder, left of G: {B}; right: {empty}.</div>
<div class="st"><b>Step 9.</b> <b>Left subtree of G</b>: preorder part <b>B</b>, inorder part <b>B</b>. Root = first preorder item <b>B</b>. In the inorder, left of B: {empty}; right: {empty}.</div>
<div class="st"><b>Result.</b> F(A(E, K(C, −)), D(H, G(B, −))); postorder E C K A H B G D F, level order F A D E K H G C B.</div>
</div>
<svg viewBox="0 0 314 212" class="fig" role="img" aria-label="constructed tree F with left subtree A(E, K(C, -)) and right subtree D(H, G(B, -))" style="max-width:314px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="46.6" y1="85.4" x2="29.4" y2="110.6"/><line x1="67.1" y1="81.9" x2="110.9" y2="114.1"/><line x1="114.6" y1="135.4" x2="97.4" y2="160.6"/><line x1="143.5" y1="29.6" x2="68.5" y2="66.4"/><line x1="169.1" y1="31.9" x2="212.9" y2="64.1"/><line x1="216.6" y1="85.4" x2="199.4" y2="110.6"/><line x1="237.1" y1="81.9" x2="280.9" y2="114.1"/><line x1="284.6" y1="135.4" x2="267.4" y2="160.6"/></g><circle cx="21" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="127">E</text><circle cx="55" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="77">A</text><circle cx="89" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="89" y="177">C</text><circle cx="123" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="123" y="127">K</text><circle cx="157" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="157" y="27">F</text><circle cx="191" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="191" y="127">H</text><circle cx="225" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="225" y="77">D</text><circle cx="259" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="259" y="177">B</text><circle cx="293" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="293" y="127">G</text><text x="157" y="207" font-size="11" class="t-acc">result: postorder E C K A H B G D F</text></g></g></svg><div class="box formula"><p class="t">Formula: how many trees fit one traversal?</p><p>With $n$ distinct items, the number of binary trees having a given preorder (or a given inorder, or a given postorder) is the Catalan number $C_n = \dfrac{1}{n+1}\dbinom{2n}{n}$: 1, 2, 5, 14, 42 for $n = 1, \dots, 5$. Adding the inorder cuts this to exactly 1.</p></div><div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Construct the tree with inorder 9 5 1 7 2 12 8 4 3 11 and postorder 9 1 2 12 7 5 3 11 4 8. Give its preorder.</p>
<p class="sol">Solution</p>
<ol><li>Root = last postorder item 8. Inorder: left {9 5 1 7 2 12}, right {4 3 11}.</li><li>Right part first (postorder read backwards): next from the right is 4: nothing before 4 in {4 3 11}, so 4 has no left child; right {3 11}. Next 11: root of {3 11}, with 3 on its left. Then 3.</li><li>Left part: next is 5: left {9}, right {1 7 2 12}. Next 7: left {1}, right {2 12}. Next 12: left {2}. Then 2, 1, and finally 9.</li><li>Tree: 8(5(9, 7(1, 12(2, −))), 4(−, 11(3, −))).</li></ol>
<svg viewBox="0 0 348 262" class="fig" role="img" aria-label="tree with root 8: left 5(9, 7(1, 12(2, -))), right 4(-, 11(3, -))" style="max-width:348px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="46.6" y1="85.4" x2="29.4" y2="110.6"/><line x1="67.1" y1="81.9" x2="110.9" y2="114.1"/><line x1="114.6" y1="135.4" x2="97.4" y2="160.6"/><line x1="135.1" y1="131.9" x2="178.9" y2="164.1"/><line x1="182.6" y1="185.4" x2="165.4" y2="210.6"/><line x1="210.6" y1="27.2" x2="69.4" y2="68.8"/><line x1="233.4" y1="35.4" x2="250.6" y2="60.6"/><line x1="271.1" y1="81.9" x2="314.9" y2="114.1"/><line x1="318.6" y1="135.4" x2="301.4" y2="160.6"/></g><circle cx="21" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="127">9</text><circle cx="55" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="77">5</text><circle cx="89" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="89" y="177">1</text><circle cx="123" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="123" y="127">7</text><circle cx="157" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="157" y="227">2</text><circle cx="191" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="191" y="177">12</text><circle cx="225" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="225" y="27">8</text><circle cx="259" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="259" y="77">4</text><circle cx="293" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="293" y="177">3</text><circle cx="327" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="327" y="127">11</text><text x="174" y="257" font-size="11" class="t-acc">preorder 8 5 9 7 1 12 2 4 11 3</text></g></g></svg><p class="ans">Answer: preorder 8 5 9 7 1 12 2 4 11 3.</p></div><div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Is there a binary tree with preorder A B C and inorder C A B?</p>
<p class="sol">Solution</p>
<ol><li>Root A (first in preorder). In the inorder, C is left of A and B is right of A, so the left subtree is {C} and the right is {B}.</li><li>Then the preorder must be A, then the left part, then the right part: A C B.</li><li>But the given preorder is A B C, which puts B into the left part. Contradiction.</li></ol>
<p class="ans">Answer: no such tree exists. Always check that the two parts contain the same items in both sequences.</p></div><p>The same check in C: each recursive call needs the root to be found in its own inorder part.</p>
<pre><code>/* returns 1 if pre[] and in[] (length n, distinct items) come from one binary tree */
int valid(char pre[], char in[], int n) {
    int k;
    if (n == 0) return 1;
    for (k = 0; k &lt; n &amp;&amp; in[k] != pre[0]; k++) ;   /* find the root in inorder */
    if (k == n) return 0;                           /* root missing: impossible */
    return valid(pre + 1, in, k) &amp;&amp; valid(pre + 1 + k, in + k + 1, n - k - 1);
}

int main(void) {
    printf("%d\n", valid("FAEKCDHGB", "EACKFHDBG", 9));
    printf("%d\n", valid("ABC", "BCA", 3));
    printf("%d\n", valid("ABC", "CAB", 3));
    return 0;
}</code></pre><p>Output (compiled and run): 1 for the worked-example pair, 1 for A B C / B C A (A with left child B, B with right child C) and 0 for A B C / C A B.</p>
<pre><code>1
1
0</code></pre><div class="box exam"><p class="t">Past papers</p><p>The supplied papers are CAT-1 (Modules 1 and 2), so they contain no construction question. In CAT-2 and the FAT this is a standard 10-mark item: "construct the binary tree from the inorder and preorder (or postorder) traversals, show every step, and write the remaining traversal". Show the split at every node; a correct tree with no working usually loses marks.</p></div><div class="reveal"><button type="button" class="btn">Try it first: inorder D B A E C, postorder D B E C A. Draw the tree.</button><div hidden><p>Root A (last). Left {D B}, right {E C}. Reading the postorder backwards: C is root of {E C} with E on its left; B is root of {D B} with D on its left. Tree A(B(D, −), C(E, −)); preorder A B D C E.</p></div></div><div class="reveal"><button type="button" class="btn">Try it first: how many binary trees have preorder 1 2 3?</button><div hidden><p>$C_3 = 5$: the five shapes of 3 nodes, each labelled in preorder. With the inorder also given, only one remains.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>With postorder, building the left subtree first. Reading the postorder from the right, you meet the right subtree's roots first.</li>
<li>Deciding a lone child's side from the preorder or postorder. Only the inorder says whether it is a left or right child: before the parent = left, after = right.</li>
<li>Not checking your answer. Always write the given traversals of your final tree and compare; it takes a minute and catches most errors.</li>
<li>Claiming preorder + postorder always works. It does not (worked example 4).</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Root from preorder</div><div class="bk">The FIRST item.</div></div>
<div class="flip"><div class="fr">Root from postorder</div><div class="bk">The LAST item.</div></div>
<div class="flip"><div class="fr">Role of inorder</div><div class="bk">Items left of the root = left subtree; right of it = right subtree.</div></div>
<div class="flip"><div class="fr">Pairs that fix the tree</div><div class="bk">In + pre, in + post, in + level. Pre + post only for strictly binary trees.</div></div>
<div class="flip"><div class="fr">Inorder + postorder recursion</div><div class="bk">Build the RIGHT subtree before the left (postorder read backwards).</div></div>
<div class="flip"><div class="fr">Inorder + level order</div><div class="bk">Root of each part = the item of that part that appears first in the level order.</div></div>
<div class="flip"><div class="fr">Trees with one given traversal</div><div class="bk">Catalan C_n (5 for n = 3).</div></div>
<div class="flip"><div class="fr">Cost of the C algorithm</div><div class="bk">O(n²) with linear search; O(n) with an index table.</div></div>
</div>
`,
  quiz: [
    {q: 'Which pair of traversals does NOT in general determine a unique binary tree?', o: ['Inorder and preorder', 'Inorder and postorder', 'Preorder and postorder', 'Inorder and level order'], a: 2, w: 'Without the inorder, a node with one child cannot be placed on the left or right (A(B, ) and A( , B) have the same pre and post).'},
    {q: 'Given a preorder, the root of the tree is:', o: ['its last item', 'its first item', 'its middle item', 'the smallest item'], a: 1, w: 'Preorder visits N first.'},
    {q: 'Inorder D B E A F C, preorder A B D E C F. The left subtree of A contains:', o: ['D, B, E', 'B, D', 'F, C', 'D only'], a: 0, w: 'Items before A in the inorder are in its left subtree.'},
    {q: 'Inorder 4 2 5 1 3, postorder 4 5 2 3 1. The root is:', o: ['4', '2', '1', '3'], a: 2, w: 'The last item of the postorder is the root.'},
    {q: 'Inorder B A, preorder A B. Then B is:', o: ['the root', 'the left child of A', 'the right child of A', 'impossible to place'], a: 1, w: 'A is the root (first in preorder); B is before A in the inorder, so it is A\'s left child.'},
    {q: 'When building from inorder + postorder recursively, after creating the root we build:', o: ['the left subtree first', 'the right subtree first', 'either, it does not matter', 'the level order'], a: 1, w: 'Reading the postorder backwards gives N, then R\'s items, then L\'s items, so the right subtree must be built first.'},
{q: "Preorder F A E K C D H G B, inorder E A C K F H D B G. The right subtree of F contains:", o: ["E, A, C, K", "H, D, B, G", "A, E, K, C, D", "K, C, D, H"], a: 1, w: "Everything right of the root F in the inorder (H D B G) is the right subtree; everything left of it (E A C K) is the left subtree. The other options mix the two sides."},
    {q: "For the tree in the previous question, the root of the left subtree of F is:", o: ["E", "A", "K", "C"], a: 1, w: "After F, the next preorder item that lies in the left part {E A C K} is A."},
    {q: "Number of binary trees with 3 distinct nodes having the preorder A B C:", o: ["1", "3", "5", "6"], a: 2, w: "Any of the C₃ = 5 shapes can be labelled in preorder as A B C, so 5 trees share it."},
    {q: "Does a binary tree with preorder A B C and inorder C A B exist?", o: ["Yes, A(C, B)", "Yes, A(B, C)", "No", "Only if it is a BST"], a: 2, w: "Inorder puts C left of A, so the preorder would have to be A C B. A(C, B) has preorder A C B, not A B C."},
    {q: "Inorder D B A E C, postorder D B E C A. The preorder is:", o: ["A B D C E", "A B C D E", "A D B E C", "D B A E C"], a: 0, w: "Root A; left {D B} with root B (D its left child); right {E C} with root C (E its left child): A B D C E."},
    {q: "In the C function build_post, why is the right subtree built before the left?", o: ["To save memory", "Because postorder read from the end gives the root, then the right subtree, then the left", "Because inorder lists the right side first", "It does not matter"], a: 1, w: "Postorder is L R N; scanning it backwards meets N, then R, then L, so the global index reaches the right subtree’s roots first."},
    {q: "Why is O(n²) the worst case of the simple reconstruction?", o: ["Because of recursion", "Because each call searches linearly for the root in the inorder part, and a skewed tree gives parts of size n, n−1, …", "Because the tree is copied", "It is O(n log n)"], a: 1, w: "Linear search costs the part size; for a skewed tree the sum n + (n−1) + … + 1 is O(n²). A hash or index table makes each search O(1)."},
    {q: "Inorder 9 5 1 7 2 12 8 4 3 11, postorder 9 1 2 12 7 5 3 11 4 8. Which node has no left child?", o: ["5", "7", "4", "12"], a: 2, w: "4 is the first item of its inorder part {4 3 11}, so nothing is left of it. 12 has left child 2; 5 has 9; 7 has 1."}
  ],
  exam: [
    {q: 'Construct the binary tree whose inorder is S Q V T W P R U and postorder is S V W T Q U R P. Show each step and write its preorder. (10 marks)', m: 10, ans: String.raw`<div class="tw"><table><tr><th>Root (postorder, from right)</th><th>Inorder part</th><th>Left</th><th>Right</th></tr>
<tr><td>P</td><td>S Q V T W P R U</td><td>S Q V T W</td><td>R U</td></tr>
<tr><td>R</td><td>R U</td><td>–</td><td>U</td></tr>
<tr><td>U</td><td>U</td><td>–</td><td>–</td></tr>
<tr><td>Q</td><td>S Q V T W</td><td>S</td><td>V T W</td></tr>
<tr><td>T</td><td>V T W</td><td>V</td><td>W</td></tr>
<tr><td>W</td><td>W</td><td>–</td><td>–</td></tr>
<tr><td>V</td><td>V</td><td>–</td><td>–</td></tr>
<tr><td>S</td><td>S</td><td>–</td><td>–</td></tr></table></div>
<svg viewBox="0 0 282 210" class="fig" role="img" aria-label="tree, preorder P Q S T V W R U" style="max-width:282px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="67.9" y1="81.1" x2="112.1" y2="114.9"/><line x1="115.8" y1="136.6" x2="98.2" y2="163.4"/><line x1="132.2" y1="136.6" x2="149.8" y2="163.4"/><line x1="178" y1="25.4" x2="70" y2="66.6"/><line x1="200.2" y1="32.6" x2="217.8" y2="59.4"/><line x1="234.2" y1="84.6" x2="251.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">S</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">Q</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">V</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">T</text><circle cx="158" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="180">W</text><circle cx="192" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="192" y="24">P</text><circle cx="226" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="226" y="76">R</text><circle cx="260" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="260" y="128">U</text></g></svg>
<p>Check: inorder S Q V T W P R U and postorder S V W T Q U R P, as given.</p>
<p><b>Preorder:</b> P Q S T V W R U.</p>`},
    {q: 'Construct the binary tree with preorder 1 2 4 8 9 5 3 6 7 and inorder 8 4 9 2 5 1 6 3 7. Give its postorder and level order. (6 marks)', m: 6, ans: String.raw`<ol><li>Root 1. Inorder left {8 4 9 2 5}, right {6 3 7}.</li>
<li>Next preorder 2: root of {8 4 9 2 5}; left {8 4 9}, right {5}.</li>
<li>Next 4: root of {8 4 9}; left 8, right 9. Then 8, 9 are leaves; then 5 is the right child of 2.</li>
<li>Next 3: root of {6 3 7}; left 6, right 7.</li></ol>
<svg viewBox="0 0 316 210" class="fig" role="img" aria-label="tree, preorder 1 2 4 8 9 5 3 6 7" style="max-width:316px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="136.6" x2="30.2" y2="163.4"/><line x1="64.2" y1="136.6" x2="81.8" y2="163.4"/><line x1="112.1" y1="81.1" x2="67.9" y2="114.9"/><line x1="132.2" y1="84.6" x2="149.8" y2="111.4"/><line x1="180.1" y1="29.1" x2="135.9" y2="62.9"/><line x1="203.9" y1="29.1" x2="248.1" y2="62.9"/><line x1="251.8" y1="84.6" x2="234.2" y2="111.4"/><line x1="268.2" y1="84.6" x2="285.8" y2="111.4"/></g><circle cx="22" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="180">8</text><circle cx="56" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="128">4</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">9</text><circle cx="124" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="76">2</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">5</text><circle cx="192" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="192" y="24">1</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">6</text><circle cx="260" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="76">3</text><circle cx="294" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="128">7</text></g></svg>
<p>Postorder: 8 9 4 5 2 6 7 3 1. Level order: 1 2 3 4 5 6 7 8 9.</p>`},
    {q: 'Write a recursive C function that builds a binary tree from its inorder and preorder sequences. Explain why the inorder sequence is necessary. (6 marks)', m: 6, ans: String.raw`<pre><code>int pre_idx = 0;                          /* next root in preorder */

int search(char in[], int lo, int hi, char x) {
    int i;
    for (i = lo; i &lt;= hi; i++)
        if (in[i] == x) return i;
    return -1;
}

/* build the tree whose inorder is in[lo..hi] */
struct node *build_pre(char in[], char pre[], int lo, int hi) {
    struct node *t;
    int k;
    if (lo &gt; hi) return NULL;             /* empty part: no subtree */
    t = create(pre[pre_idx++]);           /* next preorder item is the root */
    if (lo == hi) return t;               /* single node */
    k = search(in, lo, hi, t-&gt;data);      /* split inorder at the root */
    t-&gt;left  = build_pre(in, pre, lo, k - 1);
    t-&gt;right = build_pre(in, pre, k + 1, hi);
    return t;
}</code></pre>
<p>Call with <code>pre_idx = 0; root = build_pre(in, pre, 0, n - 1);</code>. Each call takes the next preorder item as the root of the inorder segment in[lo..hi], splits the segment at that item, and builds the left part then the right part. Time $O(n^2)$ worst case because of the linear search.</p>
<p><b>Why inorder:</b> preorder and postorder only identify roots; they never say whether a node with a single child has it on the left or the right (A(B, ) and A( , B) both have preorder A B and postorder B A). In the inorder the left subtree lies before the root and the right subtree after it, which settles every position.</p>`},
{q: "Construct the binary tree whose preorder is F A E K C D H G B and inorder is E A C K F H D B G. Show every split and write its postorder and level order. (10 marks)", m: 10, ans: "<svg viewBox=\"0 0 382 104\" class=\"fig\" role=\"img\" aria-label=\"preorder F A E K C D H G B and inorder E A C K F H D B G with the root F highlighted, left part E A C K and right part H D B G\" style=\"max-width:382px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"40\" y=\"24\" class=\"t-acc\">preorder</text><text x=\"40\" y=\"70\" class=\"t-acc\">inorder</text><rect x=\"86\" y=\"6\" width=\"32\" height=\"28\" class=\"s-amber f-amber\" stroke-width=\"1.4\"/><text x=\"102\" y=\"24\">F</text><rect x=\"118\" y=\"6\" width=\"32\" height=\"28\" class=\"s-purple f-purple\" stroke-width=\"1.4\"/><text x=\"134\" y=\"24\">A</text><rect x=\"150\" y=\"6\" width=\"32\" height=\"28\" class=\"s-purple f-purple\" stroke-width=\"1.4\"/><text x=\"166\" y=\"24\">E</text><rect x=\"182\" y=\"6\" width=\"32\" height=\"28\" class=\"s-purple f-purple\" stroke-width=\"1.4\"/><text x=\"198\" y=\"24\">K</text><rect x=\"214\" y=\"6\" width=\"32\" height=\"28\" class=\"s-purple f-purple\" stroke-width=\"1.4\"/><text x=\"230\" y=\"24\">C</text><rect x=\"246\" y=\"6\" width=\"32\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"262\" y=\"24\">D</text><rect x=\"278\" y=\"6\" width=\"32\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"294\" y=\"24\">H</text><rect x=\"310\" y=\"6\" width=\"32\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"326\" y=\"24\">G</text><rect x=\"342\" y=\"6\" width=\"32\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"358\" y=\"24\">B</text><rect x=\"86\" y=\"52\" width=\"32\" height=\"28\" class=\"s-purple f-purple\" stroke-width=\"1.4\"/><text x=\"102\" y=\"70\">E</text><rect x=\"118\" y=\"52\" width=\"32\" height=\"28\" class=\"s-purple f-purple\" stroke-width=\"1.4\"/><text x=\"134\" y=\"70\">A</text><rect x=\"150\" y=\"52\" width=\"32\" height=\"28\" class=\"s-purple f-purple\" stroke-width=\"1.4\"/><text x=\"166\" y=\"70\">C</text><rect x=\"182\" y=\"52\" width=\"32\" height=\"28\" class=\"s-purple f-purple\" stroke-width=\"1.4\"/><text x=\"198\" y=\"70\">K</text><rect x=\"214\" y=\"52\" width=\"32\" height=\"28\" class=\"s-amber f-amber\" stroke-width=\"1.4\"/><text x=\"230\" y=\"70\">F</text><rect x=\"246\" y=\"52\" width=\"32\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"262\" y=\"70\">H</text><rect x=\"278\" y=\"52\" width=\"32\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"294\" y=\"70\">D</text><rect x=\"310\" y=\"52\" width=\"32\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"326\" y=\"70\">B</text><rect x=\"342\" y=\"52\" width=\"32\" height=\"28\" class=\"s-green f-green\" stroke-width=\"1.4\"/><text x=\"358\" y=\"70\">G</text><text x=\"191\" y=\"98\" font-size=\"11\"><tspan class=\"t-amber\">amber = root</tspan>   <tspan class=\"t-purple\">purple = left subtree</tspan>   <tspan class=\"t-green\">green = right subtree</tspan></text></g></svg><ol><li><b>Whole tree</b>: preorder part <b>F A E K C D H G B</b>, inorder part <b>E A C K F H D B G</b>. Root = first preorder item <b>F</b>. In the inorder, left of F: {E A C K}; right: {H D B G}.</li><li><b>Left subtree of F</b>: preorder part <b>A E K C</b>, inorder part <b>E A C K</b>. Root = first preorder item <b>A</b>. In the inorder, left of A: {E}; right: {C K}.</li><li><b>Left subtree of A</b>: preorder part <b>E</b>, inorder part <b>E</b>. Root = first preorder item <b>E</b>. In the inorder, left of E: {empty}; right: {empty}.</li><li><b>Right subtree of A</b>: preorder part <b>K C</b>, inorder part <b>C K</b>. Root = first preorder item <b>K</b>. In the inorder, left of K: {C}; right: {empty}.</li><li><b>Left subtree of K</b>: preorder part <b>C</b>, inorder part <b>C</b>. Root = first preorder item <b>C</b>. In the inorder, left of C: {empty}; right: {empty}.</li><li><b>Right subtree of F</b>: preorder part <b>D H G B</b>, inorder part <b>H D B G</b>. Root = first preorder item <b>D</b>. In the inorder, left of D: {H}; right: {B G}.</li><li><b>Left subtree of D</b>: preorder part <b>H</b>, inorder part <b>H</b>. Root = first preorder item <b>H</b>. In the inorder, left of H: {empty}; right: {empty}.</li><li><b>Right subtree of D</b>: preorder part <b>G B</b>, inorder part <b>B G</b>. Root = first preorder item <b>G</b>. In the inorder, left of G: {B}; right: {empty}.</li><li><b>Left subtree of G</b>: preorder part <b>B</b>, inorder part <b>B</b>. Root = first preorder item <b>B</b>. In the inorder, left of B: {empty}; right: {empty}.</li></ol><svg viewBox=\"0 0 314 212\" class=\"fig\" role=\"img\" aria-label=\"constructed tree F with left subtree A(E, K(C, -)) and right subtree D(H, G(B, -))\" style=\"max-width:314px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(0,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"46.6\" y1=\"85.4\" x2=\"29.4\" y2=\"110.6\"/><line x1=\"67.1\" y1=\"81.9\" x2=\"110.9\" y2=\"114.1\"/><line x1=\"114.6\" y1=\"135.4\" x2=\"97.4\" y2=\"160.6\"/><line x1=\"143.5\" y1=\"29.6\" x2=\"68.5\" y2=\"66.4\"/><line x1=\"169.1\" y1=\"31.9\" x2=\"212.9\" y2=\"64.1\"/><line x1=\"216.6\" y1=\"85.4\" x2=\"199.4\" y2=\"110.6\"/><line x1=\"237.1\" y1=\"81.9\" x2=\"280.9\" y2=\"114.1\"/><line x1=\"284.6\" y1=\"135.4\" x2=\"267.4\" y2=\"160.6\"/></g><circle cx=\"21\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"21\" y=\"127\">E</text><circle cx=\"55\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"55\" y=\"77\">A</text><circle cx=\"89\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"89\" y=\"177\">C</text><circle cx=\"123\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"123\" y=\"127\">K</text><circle cx=\"157\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"157\" y=\"27\">F</text><circle cx=\"191\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"191\" y=\"127\">H</text><circle cx=\"225\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"225\" y=\"77\">D</text><circle cx=\"259\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"259\" y=\"177\">B</text><circle cx=\"293\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"293\" y=\"127\">G</text><text x=\"157\" y=\"207\" font-size=\"11\" class=\"t-acc\">result: postorder E C K A H B G D F</text></g></g></svg><p>Postorder: E C K A H B G D F. Level order: F A D E K H G C B.</p><p>Marking: first split 2, remaining splits 4, correct tree 2, the two traversals 2.</p>"},
    {q: "Construct the binary tree from inorder 9 5 1 7 2 12 8 4 3 11 and postorder 9 1 2 12 7 5 3 11 4 8, and write its preorder and level order. (6 marks)", m: 6, ans: "<p>Root 8 (last of postorder). Left part {9 5 1 7 2 12}, right part {4 3 11}. Reading the postorder backwards: 4 (no left child, right {3 11}), 11 (left child 3), 3; then 5 (left {9}, right {1 7 2 12}), 7 (left {1}, right {2 12}), 12 (left {2}), 2, 1, 9.</p><svg viewBox=\"0 0 348 262\" class=\"fig\" role=\"img\" aria-label=\"tree with root 8: left 5(9, 7(1, 12(2, -))), right 4(-, 11(3, -))\" style=\"max-width:348px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(0,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"46.6\" y1=\"85.4\" x2=\"29.4\" y2=\"110.6\"/><line x1=\"67.1\" y1=\"81.9\" x2=\"110.9\" y2=\"114.1\"/><line x1=\"114.6\" y1=\"135.4\" x2=\"97.4\" y2=\"160.6\"/><line x1=\"135.1\" y1=\"131.9\" x2=\"178.9\" y2=\"164.1\"/><line x1=\"182.6\" y1=\"185.4\" x2=\"165.4\" y2=\"210.6\"/><line x1=\"210.6\" y1=\"27.2\" x2=\"69.4\" y2=\"68.8\"/><line x1=\"233.4\" y1=\"35.4\" x2=\"250.6\" y2=\"60.6\"/><line x1=\"271.1\" y1=\"81.9\" x2=\"314.9\" y2=\"114.1\"/><line x1=\"318.6\" y1=\"135.4\" x2=\"301.4\" y2=\"160.6\"/></g><circle cx=\"21\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"21\" y=\"127\">9</text><circle cx=\"55\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"55\" y=\"77\">5</text><circle cx=\"89\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"89\" y=\"177\">1</text><circle cx=\"123\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"123\" y=\"127\">7</text><circle cx=\"157\" cy=\"223\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"157\" y=\"227\">2</text><circle cx=\"191\" cy=\"173\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"191\" y=\"177\">12</text><circle cx=\"225\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"225\" y=\"27\">8</text><circle cx=\"259\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"259\" y=\"77\">4</text><circle cx=\"293\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"293\" y=\"177\">3</text><circle cx=\"327\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"327\" y=\"127\">11</text><text x=\"174\" y=\"257\" font-size=\"11\" class=\"t-acc\">preorder 8 5 9 7 1 12 2 4 11 3</text></g></g></svg><p>Preorder: 8 5 9 7 1 12 2 4 11 3. Level order: 8 5 4 9 7 11 1 12 3 2.</p>"},
    {q: "Show with an example that preorder and postorder together do not determine a binary tree uniquely. Prove that inorder with preorder does, for distinct items. (5 marks)", m: 5, ans: "<p><b>Counter-example (2 marks).</b> A with left child B and A with right child B both have preorder A B and postorder B A.</p><p><b>Proof (3 marks), by induction on n.</b> n = 0 or 1: trivial. For n &gt; 1, the root r is the first preorder item and appears exactly once in the inorder (distinct items). The inorder items before r are exactly the left subtree, those after r the right subtree; let the left part have k items. In the preorder the k items after r are the left subtree’s preorder and the rest the right subtree’s preorder. Each subtree has fewer than n nodes and is fixed by its (preorder, inorder) pair by induction, so the whole tree is fixed.</p>"},
    {q: "Write a C function that checks whether a given preorder and inorder sequence (distinct characters) can belong to the same binary tree. Test it on (A B C, B C A) and (A B C, C A B). (5 marks)", m: 5, ans: "<pre><code>/* returns 1 if pre[] and in[] (length n, distinct items) come from one binary tree */\nint valid(char pre[], char in[], int n) {\n    int k;\n    if (n == 0) return 1;\n    for (k = 0; k &lt; n &amp;&amp; in[k] != pre[0]; k++) ;   /* find the root in inorder */\n    if (k == n) return 0;                           /* root missing: impossible */\n    return valid(pre + 1, in, k) &amp;&amp; valid(pre + 1 + k, in + k + 1, n - k - 1);\n}\n\nint main(void) {\n    printf(\"%d\\n\", valid(\"FAEKCDHGB\", \"EACKFHDBG\", 9));\n    printf(\"%d\\n\", valid(\"ABC\", \"BCA\", 3));\n    printf(\"%d\\n\", valid(\"ABC\", \"CAB\", 3));\n    return 0;\n}</code></pre><p>Output:</p><pre><code>1\n1\n0</code></pre><p>A B C / B C A is A(B(−, C), −). A B C / C A B fails because the left part {C} of A should come next in the preorder, but B comes next. Marking: idea 2, code 2, tests 1.</p>"}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  function esc(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function drawTree(t, mark, ann, label) {
    var list = [], idx = 0, maxd = 0, s = [], R = 15, DX = 34, DY = 52, top = 26;
    function lay(n, d) { if (!n) return; lay(n.l, d + 1); n.px = idx++; n.pd = d; if (d > maxd) maxd = d; list.push(n); lay(n.r, d + 1); }
    lay(t, 0);
    if (!list.length) return '<p>(empty tree: ROOT = NULL)</p>';
    var W = 44 + (idx - 1) * DX + (ann ? 16 : 0), H = top + maxd * DY + 26;
    function X(n) { return 22 + n.px * DX; }
    function Y(n) { return top + n.pd * DY; }
    function f(v) { return (Math.round(v * 10) / 10).toString(); }
    list.forEach(function (n) {
      [n.l, n.r].forEach(function (k) {
        if (!k) return;
        var x1 = X(n), y1 = Y(n), x2 = X(k), y2 = Y(k), dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
        s.push('<line x1="' + f(x1 + dx / L * R) + '" y1="' + f(y1 + dy / L * R) + '" x2="' + f(x2 - dx / L * R) + '" y2="' + f(y2 - dy / L * R) + '" class="s-gray" stroke-width="1.4"/>');
      });
    });
    list.forEach(function (n) {
      var m = mark ? mark(n) : '', x = X(n), y = Y(n), a = ann ? ann(n) : '', v = String(n.v);
      s.push('<circle cx="' + x + '" cy="' + y + '" r="' + R + '" class="' + ({cur: 's-amber f-amber', done: 's-green f-green', 'new': 's-purple f-purple', two: 's-red f-red'}[m] || 's-blue f-blue') + '" stroke-width="' + (m === 'cur' ? 2.5 : 1.6) + '"' + (m === 'new' ? ' stroke-dasharray="4 3"' : '') + '/>');
      if (m === 'cur' || m === 'two') s.push('<circle cx="' + x + '" cy="' + y + '" r="' + (R - 3) + '" fill="none" class="' + (m === 'cur' ? 's-amber' : 's-red') + '"/>');
      s.push('<text x="' + x + '" y="' + (y + 4) + '" fill="currentColor" font-size="' + (v.length > 3 ? 9 : (v.length > 2 ? 11 : 12)) + '" text-anchor="middle">' + esc(v) + '</text>');
      if (a !== '' && a !== undefined && a !== null) s.push('<text x="' + (x + R - 1) + '" y="' + (y - R + 1) + '" font-size="10" class="t-purple">' + esc(a) + '</text>');
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="fig" role="img" aria-label="' + esc(label || 'binary tree') + '" style="max-width:' + W + 'px">' + s.join('') + '</svg>';
  }
  var frames = [], fi = 0;
  function split(s) {
    s = s.trim();
    if (!s) return [];
    return /[\s,]/.test(s) ? s.split(/[\s,]+/).filter(function (x) { return x !== ''; }) : s.split('');
  }
  function part(a) { return a.length ? '[' + a.join(' ') + ']' : 'empty'; }
  function clone(n) { return n ? {v: n.v, l: clone(n.l), r: clone(n.r), id: n.id} : null; }
  function run() {
    var ino = split(q('in').value), oth = split(q('oth').value), kind = q('kind').value, seen = {}, i, err = '';
    var root0 = null, made = 0, idx, fr = [];
    if (!ino.length) err = 'Type the inorder sequence.';
    else if (ino.length !== oth.length) err = 'The two sequences have different lengths (' + ino.length + ' and ' + oth.length + ').';
    else if (ino.length > 20) err = 'Please use at most 20 nodes.';
    for (i = 0; !err && i < ino.length; i++) { if (seen[ino[i]]) err = 'Item ' + ino[i] + ' appears twice; the method needs distinct items.'; seen[ino[i]] = 1; }
    for (i = 0; !err && i < oth.length; i++) if (!seen[oth[i]]) err = 'Item ' + oth[i] + ' is not in the inorder sequence.';
    if (err) { frames = []; q('pic').innerHTML = '<p>' + esc(err) + '</p>'; q('log').innerHTML = ''; q('cnt').textContent = ''; return; }
    idx = kind === 'pre' ? 0 : oth.length - 1;
    function F(cur, msg) { fr.push({t: clone(root0), cur: cur, msg: msg}); }
    function rec(lo, hi, attach) {
      var v, k, n;
      if (lo > hi) return null;
      v = oth[idx];
      idx += kind === 'pre' ? 1 : -1;
      k = ino.indexOf(v);
      if (k < lo || k > hi) throw 'The sequences are inconsistent: ' + v + ' should lie inside the inorder part [' + ino.slice(lo, hi + 1).join(' ') + '] but does not.';
      n = {v: v, l: null, r: null, id: made++};
      attach(n);
      F(n.id, 'Next item of the ' + (kind === 'pre' ? 'preorder (from the left)' : 'postorder (from the right)') + ' is ' + v + ': it is the root of the inorder part [' + ino.slice(lo, hi + 1).join(' ') + ']. Left part: ' + part(ino.slice(lo, k)) + ', right part: ' + part(ino.slice(k + 1, hi + 1)) + '.');
      if (kind === 'pre') {
        rec(lo, k - 1, function (c) { n.l = c; });
        rec(k + 1, hi, function (c) { n.r = c; });
      } else {
        rec(k + 1, hi, function (c) { n.r = c; });
        rec(lo, k - 1, function (c) { n.l = c; });
      }
      return n;
    }
    try { rec(0, ino.length - 1, function (c) { root0 = c; }); }
    catch (e) { frames = []; q('pic').innerHTML = '<p>' + esc(e) + '</p>'; q('log').innerHTML = ''; q('cnt').textContent = ''; return; }
    var pre = [], post = [], lvl = [], Q = [root0], p;
    (function a(n) { if (!n) return; pre.push(n.v); a(n.l); a(n.r); post.push(n.v); })(root0);
    while (Q.length) { p = Q.shift(); lvl.push(p.v); if (p.l) Q.push(p.l); if (p.r) Q.push(p.r); }
    fr.push({t: clone(root0), cur: -1, msg: 'Done. Check: preorder ' + pre.join(' ') + '; postorder ' + post.join(' ') + '; level order ' + lvl.join(' ') + '.'});
    frames = fr; fi = 0; show();
  }
  function show() {
    var f = frames[fi], ol = document.createElement('ol'), li, i;
    q('pic').innerHTML = drawTree(f.t, function (n) { return n.id === f.cur ? 'cur' : ''; }, null, 'tree built so far');
    for (i = 0; i <= fi; i++) { li = document.createElement('li'); li.textContent = frames[i].msg; ol.appendChild(li); }
    q('log').innerHTML = ''; q('log').appendChild(ol);
    q('cnt').textContent = 'Step ' + (fi + 1) + ' of ' + frames.length;
  }
  q('go').addEventListener('click', run);
  q('nx').addEventListener('click', function () { if (!frames.length) { run(); return; } if (fi < frames.length - 1) fi++; show(); });
  q('all').addEventListener('click', function () { if (!frames.length) run(); if (!frames.length) return; fi = frames.length - 1; show(); });
  q('kind').addEventListener('change', function () {
    if (q('kind').value === 'pre') { q('in').value = 'D B H E A F I C G'; q('oth').value = 'A B D E H C F I G'; }
    else { q('in').value = '4 2 5 1 6 7 3 8'; q('oth').value = '4 5 2 7 6 8 3 1'; }
    run();
  });
  run();
})(root); }
});

COURSE.lessons.push({
  id: 'm4-5',
  mod: 4,
  title: 'Expression trees: build from postfix, traverse, evaluate',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">An arithmetic expression with binary operators is naturally a binary tree: each operator is a node whose two subtrees are its operands. Its three traversals are exactly the prefix, infix and postfix forms from Module 1, and a postorder walk evaluates it.</p>

<h2>1. What an expression tree is</h2>
<div class="box def"><p class="t">Definition: expression tree</p>
<ul><li><b>Leaves</b> are operands (variables or constants).</li>
<li><b>Internal nodes</b> are operators; for a binary operator the left subtree is the left operand and the right subtree the right operand.</li>
<li>Brackets are not stored: the shape of the tree already says what is computed first (deeper = earlier).</li>
<li>Preorder = <b>prefix</b> (Polish), inorder = <b>infix</b> (add brackets around every operator node), postorder = <b>postfix</b> (reverse Polish).</li>
<li>With only binary operators the tree is strictly binary: $L$ operands give $L-1$ operators.</li></ul></div>
<svg viewBox="0 0 614 230" class="fig" role="img" aria-label="(a + b) * (c − d): tree, preorder * + a b - c d; a + b * c − d / e: tree, preorder - + a * b c / d e" style="max-width:614px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/><line x1="200.2" y1="84.6" x2="217.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">a</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">+</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">b</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">*</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">c</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">-</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">d</text><text x="124" y="224" font-size="11" class="t-acc">(a + b) * (c − d)</text></g><g transform="translate(298,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="67.9" y1="81.1" x2="112.1" y2="114.9"/><line x1="115.8" y1="136.6" x2="98.2" y2="163.4"/><line x1="132.2" y1="136.6" x2="149.8" y2="163.4"/><line x1="178" y1="25.4" x2="70" y2="66.6"/><line x1="203.9" y1="29.1" x2="248.1" y2="62.9"/><line x1="251.8" y1="84.6" x2="234.2" y2="111.4"/><line x1="268.2" y1="84.6" x2="285.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">a</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">+</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">b</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">*</text><circle cx="158" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="180">c</text><circle cx="192" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="192" y="24">-</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">d</text><circle cx="260" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="76">/</text><circle cx="294" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="128">e</text><text x="158" y="224" font-size="11" class="t-acc">a + b * c − d / e</text></g></svg>
<p>Left tree: prefix * + a b − c d, postfix a b + c d − *. Right tree: prefix − + a * b c / d e, postfix a b c * + d e / −.</p>

<h2>2. Building an expression tree from postfix (stack method)</h2>
<div class="box"><p class="t">Algorithm (scan the postfix expression left to right)</p>
<ol><li>If the symbol is an <b>operand</b>, make a one-node tree and push its pointer.</li>
<li>If it is an <b>operator</b>, pop a pointer T1 (this becomes the <b>right</b> child), pop a pointer T2 (the <b>left</b> child), make a new node with the operator, left = T2, right = T1, and push it.</li>
<li>At the end the stack holds exactly one pointer: the root.</li></ol>
<p>Time $O(n)$ for an expression of $n$ symbols.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Build the expression tree for the postfix expression a b + c d − *.</p>
<p class="sol">Solution</p>
<div class="tw"><table>
<tr><th>Symbol</th><th class="l">Action</th><th class="l">Stack (bottom → top)</th></tr>
<tr><td>a</td><td class="l">push leaf a</td><td class="l">a</td></tr>
<tr><td>b</td><td class="l">push leaf b</td><td class="l">a, b</td></tr>
<tr><td>+</td><td class="l">pop b (right), pop a (left); push +(a, b)</td><td class="l">+(a,b)</td></tr>
<tr><td>c</td><td class="l">push c</td><td class="l">+(a,b), c</td></tr>
<tr><td>d</td><td class="l">push d</td><td class="l">+(a,b), c, d</td></tr>
<tr><td>−</td><td class="l">pop d (right), pop c (left); push −(c, d)</td><td class="l">+(a,b), −(c,d)</td></tr>
<tr><td>*</td><td class="l">pop −(c,d) (right), pop +(a,b) (left); push *</td><td class="l">*(+(a,b), −(c,d))</td></tr>
</table></div>
<svg viewBox="0 0 248 158" class="fig" role="img" aria-label="tree, preorder * + a b - c d" style="max-width:248px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/><line x1="200.2" y1="84.6" x2="217.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">a</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">+</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">b</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">*</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">c</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">-</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">d</text></g></svg>
<p class="ans">Answer: root *, left subtree a + b, right subtree c − d; it represents (a + b) * (c − d).</p></div>

<h2>3. Building from infix or prefix</h2>
<ul>
<li><b>From infix by hand:</b> the root is the operator that is applied <b>last</b>: outside all brackets, of lowest precedence, and for left-associative operators (+ − * /) the <b>rightmost</b> such operator. Its left and right operands become the subtrees; repeat. For the right-associative ^ the <b>leftmost</b> ^ is applied last: A ^ B ^ C = A ^ (B ^ C).</li>
<li><b>From infix by program:</b> convert to postfix with the Module 1 stack algorithm, then use section 2.</li>
<li><b>From prefix:</b> scan from <b>right to left</b>; operands are pushed; for an operator the <b>first</b> pop is the <b>left</b> child and the second pop the right child.</li>
</ul>
<svg viewBox="0 0 410 178" class="fig" role="img" aria-label="A − B + C: tree, preorder + - A B C; A ^ B ^ C: tree, preorder  A  B C" style="max-width:410px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="132.2" y1="32.6" x2="149.8" y2="59.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">A</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">-</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">B</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">+</text><circle cx="158" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="76">C</text><text x="90" y="172" font-size="11" class="t-acc">A − B + C</text></g><g transform="translate(230,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="32.6" x2="30.2" y2="59.4"/><line x1="67.9" y1="29.1" x2="122.4" y2="70.8"/><line x1="115.8" y1="84.6" x2="98.2" y2="111.4"/><line x1="132.2" y1="84.6" x2="149.8" y2="111.4"/></g><circle cx="22" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="76">A</text><polygon points="56,18 40,50 72,50" class="s-gray f-gray"/><text x="56" y="45" font-size="11" class="t-acc">^</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">B</text><polygon points="124,70 108,102 140,102" class="s-gray f-gray"/><text x="124" y="97" font-size="11" class="t-acc">^</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">C</text><text x="90" y="172" font-size="11" class="t-acc">A ^ B ^ C</text></g></svg>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Draw the expression tree for (a + b) * (c − d) / e ^ f and write its prefix and postfix forms.</p>
<p class="sol">Solution</p>
<ol><li>Precedence: ^ binds tightest, then * and / (equal, left to right). So the expression is ((a + b) * (c − d)) / (e ^ f).</li>
<li>The operator applied last is /: left operand (a + b) * (c − d), right operand e ^ f.</li>
<li>The left operand has root * with subtrees a + b and c − d; the right operand has root ^ with leaves e, f.</li></ol>
<svg viewBox="0 0 384 210" class="fig" role="img" aria-label="tree, preorder / * + a b - c d  e f" style="max-width:384px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="136.6" x2="30.2" y2="163.4"/><line x1="64.2" y1="136.6" x2="81.8" y2="163.4"/><line x1="112.1" y1="81.1" x2="67.9" y2="114.9"/><line x1="135.9" y1="81.1" x2="180.1" y2="114.9"/><line x1="183.8" y1="136.6" x2="166.2" y2="163.4"/><line x1="200.2" y1="136.6" x2="217.8" y2="163.4"/><line x1="246" y1="25.4" x2="138" y2="66.6"/><line x1="271.9" y1="29.1" x2="326.4" y2="70.8"/><line x1="319.8" y1="84.6" x2="302.2" y2="111.4"/><line x1="336.2" y1="84.6" x2="353.8" y2="111.4"/></g><circle cx="22" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="180">a</text><circle cx="56" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="128">+</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">b</text><circle cx="124" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="76">*</text><circle cx="158" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="180">c</text><circle cx="192" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="128">-</text><circle cx="226" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="180">d</text><circle cx="260" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="260" y="24">/</text><circle cx="294" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="128">e</text><polygon points="328,70 312,102 344,102" class="s-gray f-gray"/><text x="328" y="97" font-size="11" class="t-acc">^</text><circle cx="362" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="362" y="128">f</text></g></svg>
<p class="ans">Answer: prefix / * + a b − c d ^ e f; postfix a b + c d − * e f ^ /.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Build the expression tree for the prefix expression * + a b − c d.</p>
<p class="sol">Solution (scan right to left)</p>
<ol><li>d, c: push; stack (bottom → top) d, c.</li>
<li>−: first pop c = LEFT, second pop d = RIGHT; push −(c, d).</li>
<li>b, a: push; stack −(c,d), b, a.</li>
<li>+: pop a = left, pop b = right; push +(a, b). Stack −(c,d), +(a,b).</li>
<li>*: pop +(a,b) = left, pop −(c,d) = right; push *(+(a,b), −(c,d)).</li></ol>
<p class="ans">Answer: the same tree as worked example 1.</p></div>

<h2>4. Evaluating an expression tree</h2>
<p>To evaluate, evaluate the left subtree, evaluate the right subtree, then apply the operator: a <b>postorder</b> traversal. A leaf returns its own value.</p>
<pre><code>struct enode {
    char data;                            /* operator or operand */
    struct enode *left, *right;
};

struct enode *newnode(char x) {
    struct enode *p = (struct enode *) malloc(sizeof(struct enode));
    p-&gt;data = x;
    p-&gt;left = p-&gt;right = NULL;
    return p;
}

int is_op(char c) { return c == '+' || c == '-' || c == '*' || c == '/' || c == '^'; }

struct enode *build_from_postfix(char postfix[]) {
    struct enode *stack[50], *t;
    int top = -1, i;
    for (i = 0; postfix[i] != '\0'; i++) {
        t = newnode(postfix[i]);
        if (is_op(postfix[i])) {
            t-&gt;right = stack[top--];      /* first pop = RIGHT operand */
            t-&gt;left  = stack[top--];      /* second pop = LEFT operand */
        }
        stack[++top] = t;                 /* push the (sub)tree */
    }
    return stack[top];                    /* the only item left is the root */
}

int ipow(int a, int b) { int r = 1; while (b-- &gt; 0) r *= a; return r; }

int evaluate(struct enode *t) {           /* operands are single digits */
    int a, b;
    if (!is_op(t-&gt;data)) return t-&gt;data - '0';    /* leaf: its value */
    a = evaluate(t-&gt;left);
    b = evaluate(t-&gt;right);
    switch (t-&gt;data) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return a / b;
        default : return ipow(a, b);      /* '^' */
    }
}

void prefix(struct enode *t) {            /* preorder = prefix form */
    if (t == NULL) return;
    printf("%c", t-&gt;data);
    prefix(t-&gt;left);
    prefix(t-&gt;right);
}

void infix(struct enode *t) {             /* inorder with brackets */
    if (t == NULL) return;
    if (is_op(t-&gt;data)) printf("(");
    infix(t-&gt;left);
    printf("%c", t-&gt;data);
    infix(t-&gt;right);
    if (is_op(t-&gt;data)) printf(")");
}

int main(void) {
    struct enode *t1 = build_from_postfix("ab+cd-*");
    struct enode *t2 = build_from_postfix("53+82-*");
    struct enode *t3 = build_from_postfix("abc*+de/-");
    struct enode *t4 = build_from_postfix("623+-382/+*2^3+");

    printf("Tree 1 infix  : "); infix(t1);  printf("\n");
    printf("Tree 1 prefix : "); prefix(t1); printf("\n");
    printf("Tree 2 infix  : "); infix(t2);  printf(" = %d\n", evaluate(t2));
    printf("Tree 3 infix  : "); infix(t3);  printf("\n");
    printf("Tree 3 prefix : "); prefix(t3); printf("\n");
    printf("Tree 4 infix  : "); infix(t4);  printf(" = %d\n", evaluate(t4));
    return 0;
}</code></pre>
<p>Output (gcc). <code>infix</code> prints an inorder with brackets around every operator node:</p>
<pre><code>Tree 1 infix  : ((a+b)*(c-d))
Tree 1 prefix : *+ab-cd
Tree 2 infix  : ((5+3)*(8-2)) = 48
Tree 3 infix  : ((a+(b*c))-(d/e))
Tree 3 prefix : -+a*bc/de
Tree 4 infix  : ((((6-(2+3))*(3+(8/2)))^2)+3) = 52</code></pre>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Build the expression tree for the postfix expression 6 2 3 + − 3 8 2 / + * 2 ^ 3 + and evaluate it.</p>
<p class="sol">Solution</p>
<ol><li>Stack building gives the tree below (2 + 3 and 8 / 2 are built first, as they are deepest).</li>
<li>Evaluate bottom-up: 2 + 3 = 5; 6 − 5 = 1; 8 / 2 = 4; 3 + 4 = 7; 1 * 7 = 7.</li>
<li>7 ^ 2 = 49; 49 + 3 = 52.</li></ol>
<svg viewBox="0 0 520 314" class="fig" role="img" aria-label="tree, preorder +  * - 6 + 2 3 + 3 / 8 2 2 3" style="max-width:520px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="188.6" x2="30.2" y2="215.4"/><line x1="67.9" y1="185.1" x2="112.1" y2="218.9"/><line x1="115.8" y1="240.6" x2="98.2" y2="267.4"/><line x1="132.2" y1="240.6" x2="149.8" y2="267.4"/><line x1="178" y1="129.4" x2="70" y2="170.6"/><line x1="203.9" y1="133.1" x2="248.1" y2="166.9"/><line x1="251.8" y1="188.6" x2="234.2" y2="215.4"/><line x1="271.9" y1="185.1" x2="316.1" y2="218.9"/><line x1="319.8" y1="240.6" x2="302.2" y2="267.4"/><line x1="336.2" y1="240.6" x2="353.8" y2="267.4"/><line x1="381.5" y1="75.7" x2="206.5" y2="120.3"/><line x1="404.2" y1="84.6" x2="421.8" y2="111.4"/><line x1="452.1" y1="29.1" x2="397.6" y2="70.8"/><line x1="472.2" y1="32.6" x2="489.8" y2="59.4"/></g><circle cx="22" cy="228" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="232">6</text><circle cx="56" cy="176" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="180">-</text><circle cx="90" cy="280" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="284">2</text><circle cx="124" cy="228" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="232">+</text><circle cx="158" cy="280" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="284">3</text><circle cx="192" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="128">*</text><circle cx="226" cy="228" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="232">3</text><circle cx="260" cy="176" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="180">+</text><circle cx="294" cy="280" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="284">8</text><circle cx="328" cy="228" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="328" y="232">/</text><circle cx="362" cy="280" r="15" class="s-green f-green" stroke-width="1.6"/><text x="362" y="284">2</text><polygon points="396,70 380,102 412,102" class="s-gray f-gray"/><text x="396" y="97" font-size="11" class="t-acc">^</text><circle cx="430" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="430" y="128">2</text><circle cx="464" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="464" y="24">+</text><circle cx="498" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="498" y="76">3</text></g></svg>
<p class="ans">Answer: 52, agreeing with the program output. Infix: ((((6 − (2 + 3)) * (3 + (8 / 2))) ^ 2) + 3).</p></div>

<h2>5. More practice and a closer look</h2>
<p>Click through the stack method on a postfix expression with mixed precedence. The stack holds <b>trees</b>, not values:</p>
<div class="steps">
<div class="st"><b>Step 1.</b> Read operand <b>a</b>: push a one-node tree. Stack: a</div>
<div class="st"><b>Step 2.</b> Read operand <b>b</b>: push a one-node tree. Stack: a , b</div>
<div class="st"><b>Step 3.</b> Read operand <b>c</b>: push a one-node tree. Stack: a , b , c</div>
<div class="st"><b>Step 4.</b> Read operator <b>*</b>: pop T1 (right child), pop T2 (left child), push the tree (b * c). Stack (bottom → top): a , (b * c)</div>
<div class="st"><b>Step 5.</b> Read operator <b>+</b>: pop T1 (right child), pop T2 (left child), push the tree (a + (b * c)). Stack (bottom → top): (a + (b * c))</div>
<div class="st"><b>Step 6.</b> Read operand <b>d</b>: push a one-node tree. Stack: (a + (b * c)) , d</div>
<div class="st"><b>Step 7.</b> Read operand <b>e</b>: push a one-node tree. Stack: (a + (b * c)) , d , e</div>
<div class="st"><b>Step 8.</b> Read operator <b>/</b>: pop T1 (right child), pop T2 (left child), push the tree (d / e). Stack (bottom → top): (a + (b * c)) , (d / e)</div>
<div class="st"><b>Step 9.</b> Read operator <b>-</b>: pop T1 (right child), pop T2 (left child), push the tree ((a + (b * c)) - (d / e)). Stack (bottom → top): ((a + (b * c)) - (d / e))</div>
<div class="st"><b>End.</b> One tree is left on the stack: its root is − . Prefix (preorder) - + a * b c / d e; infix ((a + (b * c)) − (d / e)).</div>
</div><div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Draw the expression tree for a * (b + c) / d − e ^ f ^ g. Give the prefix and postfix forms, and its value for a = 2, b = 3, c = 1, d = 4, e = 2, f = 3, g = 1.</p>
<p class="sol">Solution</p>
<ol><li>Precedence: ^ highest and right-associative, then * and / (left to right), then −. So the expression is ((a * (b + c)) / d) − (e ^ (f ^ g)).</li><li>Root = the last operator applied: the −. Left operand (a * (b + c)) / d has root /; its left is a * (b + c). Right operand e ^ (f ^ g) has root the <b>first</b> ^ (right-associative).</li><li>Postfix (postorder): a b c + * d / e f g ^ ^ −. Prefix (preorder): − / * a + b c d ^ e ^ f g.</li><li>Value: $2(3 + 1)/4 = 2$ and $2^{3^1} = 8$, so $2 - 8 = -6$.</li></ol>
<svg viewBox="0 0 450 262" class="fig" role="img" aria-label="expression tree for a * (b + c) / d − e ^ f ^ g: root minus; left subtree divide( times(a, plus(b, c)), d); right subtree e ^ (f ^ g)" style="max-width:450px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="46.6" y1="135.4" x2="29.4" y2="160.6"/><line x1="67.1" y1="131.9" x2="110.9" y2="164.1"/><line x1="114.6" y1="185.4" x2="97.4" y2="210.6"/><line x1="131.4" y1="185.4" x2="148.6" y2="210.6"/><line x1="176.9" y1="78.2" x2="69.1" y2="117.8"/><line x1="199.4" y1="85.4" x2="216.6" y2="110.6"/><line x1="246.9" y1="31.9" x2="203.1" y2="64.1"/><line x1="271.1" y1="31.9" x2="314.9" y2="64.1"/><line x1="318.6" y1="85.4" x2="301.4" y2="110.6"/><line x1="339.1" y1="81.9" x2="382.9" y2="114.1"/><line x1="386.6" y1="135.4" x2="369.4" y2="160.6"/><line x1="403.4" y1="135.4" x2="420.6" y2="160.6"/></g><circle cx="21" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="177">a</text><circle cx="55" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="127">*</text><circle cx="89" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="89" y="227">b</text><circle cx="123" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="123" y="177">+</text><circle cx="157" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="157" y="227">c</text><circle cx="191" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="191" y="77">/</text><circle cx="225" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="225" y="127">d</text><circle cx="259" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="259" y="27">−</text><circle cx="293" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="293" y="127">e</text><circle cx="327" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="327" y="77">^</text><circle cx="361" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="361" y="177">f</text><circle cx="395" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="395" y="127">^</text><circle cx="429" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="429" y="177">g</text><text x="225" y="257" font-size="11" class="t-acc">a * (b + c) / d − e ^ f ^ g</text></g></g></svg><p class="ans">Answer: prefix − / * a + b c d ^ e ^ f g; postfix a b c + * d / e f g ^ ^ −; value −6.</p></div><p>Evaluation is a postorder walk: every operator gets its value only after both children have theirs. The numbers beside the operators show the values for worked example 4:</p>
<svg viewBox="0 0 558 314" class="fig" role="img" aria-label="expression tree of 6 2 3 + − 3 8 2 / + * 2 ^ 3 + with the value of every operator subtree: 5, 1, 4, 7, 7, 49, 52" style="max-width:558px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="48.2" y1="185.2" x2="29.8" y2="210.8"/><line x1="69.3" y1="181.6" x2="116.7" y2="214.4"/><line x1="120.2" y1="235.2" x2="101.8" y2="260.8"/><line x1="137.8" y1="235.2" x2="156.2" y2="260.8"/><line x1="186.8" y1="127.9" x2="71.2" y2="168.1"/><line x1="213.3" y1="131.6" x2="260.7" y2="164.4"/><line x1="264.2" y1="185.2" x2="245.8" y2="210.8"/><line x1="285.3" y1="181.6" x2="332.7" y2="214.4"/><line x1="336.2" y1="235.2" x2="317.8" y2="260.8"/><line x1="353.8" y1="235.2" x2="372.2" y2="260.8"/><line x1="402.4" y1="76.4" x2="215.6" y2="119.6"/><line x1="425.8" y1="85.2" x2="444.2" y2="110.8"/><line x1="476.7" y1="31.6" x2="429.3" y2="64.4"/><line x1="497.8" y1="35.2" x2="516.2" y2="60.8"/></g><circle cx="21" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="227" font-size="11">6</text><circle cx="57" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="57" y="177" font-size="11">−</text><text x="70" y="160" font-size="10" text-anchor="start" class="t-purple">= 1</text><circle cx="93" cy="273" r="15" class="s-green f-green" stroke-width="1.6"/><text x="93" y="277" font-size="11">2</text><circle cx="129" cy="223" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="129" y="227" font-size="11">+</text><text x="142" y="210" font-size="10" text-anchor="start" class="t-purple">= 5</text><circle cx="165" cy="273" r="15" class="s-green f-green" stroke-width="1.6"/><text x="165" y="277" font-size="11">3</text><circle cx="201" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="201" y="127" font-size="9">*</text><text x="214" y="110" font-size="10" text-anchor="start" class="t-purple">= 7</text><circle cx="237" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="237" y="227" font-size="11">3</text><circle cx="273" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="273" y="177" font-size="9">+</text><text x="286" y="160" font-size="10" text-anchor="start" class="t-purple">= 7</text><circle cx="309" cy="273" r="15" class="s-green f-green" stroke-width="1.6"/><text x="309" y="277" font-size="11">8</text><circle cx="345" cy="223" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="345" y="227" font-size="11">/</text><text x="358" y="210" font-size="10" text-anchor="start" class="t-purple">= 4</text><circle cx="381" cy="273" r="15" class="s-green f-green" stroke-width="1.6"/><text x="381" y="277" font-size="11">2</text><circle cx="417" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="417" y="77" font-size="9">^</text><text x="430" y="60" font-size="10" text-anchor="start" class="t-purple">= 49</text><circle cx="453" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="453" y="127" font-size="9">2</text><circle cx="489" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="489" y="27" font-size="9">+</text><text x="502" y="10" font-size="10" text-anchor="start" class="t-purple">= 52</text><circle cx="525" cy="73" r="15" class="s-green f-green" stroke-width="1.6"/><text x="525" y="77" font-size="9">3</text></g><text x="279" y="307" font-size="11" class="t-acc">each operator labelled with the value of its subtree (postorder)</text></g></svg><div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Build the expression tree for the prefix expression − + 9 * 2 3 / 8 4 and evaluate it.</p>
<p class="sol">Solution</p>
<ol><li>Scan right to left. Push 4, 8. Read /: first pop 8 = left, second pop 4 = right: push 8 / 4.</li><li>Push 3, 2. Read *: pop 2 (left), pop 3 (right): push 2 * 3. Push 9.</li><li>Read +: pop 9 (left), pop 2 * 3 (right): push 9 + 2 * 3. Read −: pop 9 + 2 * 3 (left), pop 8 / 4 (right).</li><li>Evaluate in postorder: 2 * 3 = 6, 9 + 6 = 15, 8 / 4 = 2, 15 − 2 = 13.</li></ol>
<svg viewBox="0 0 314 212" class="fig" role="img" aria-label="expression tree for prefix − + 9 * 2 3 / 8 4" style="max-width:314px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="46.6" y1="85.4" x2="29.4" y2="110.6"/><line x1="67.1" y1="81.9" x2="110.9" y2="114.1"/><line x1="114.6" y1="135.4" x2="97.4" y2="160.6"/><line x1="131.4" y1="135.4" x2="148.6" y2="160.6"/><line x1="176.9" y1="28.2" x2="69.1" y2="67.8"/><line x1="203.1" y1="31.9" x2="246.9" y2="64.1"/><line x1="250.6" y1="85.4" x2="233.4" y2="110.6"/><line x1="267.4" y1="85.4" x2="284.6" y2="110.6"/></g><circle cx="21" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="127">9</text><circle cx="55" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="77">+</text><circle cx="89" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="89" y="177">2</text><circle cx="123" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="123" y="127">*</text><circle cx="157" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="157" y="177">3</text><circle cx="191" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="191" y="27">−</text><circle cx="225" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="225" y="127">8</text><circle cx="259" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="259" y="77">/</text><circle cx="293" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="293" y="127">4</text><text x="157" y="207" font-size="11" class="t-acc">− + 9 * 2 3 / 8 4 = 9 + 2 * 3 − 8 / 4 = 13</text></g></g></svg><p class="ans">Answer: 13; postfix 9 2 3 * + 8 4 / −.</p></div><h3>Building from prefix in C</h3>
<p>The mirror image of the postfix method: scan from the right, and the <b>first</b> pop becomes the <b>left</b> child. The program checks itself by printing the postfix form and the value (single-digit operands).</p>
<pre><code>struct enode { char data; struct enode *left, *right; };

struct enode *newnode(char x) {
    struct enode *p = malloc(sizeof *p);
    p-&gt;data = x; p-&gt;left = p-&gt;right = NULL;
    return p;
}
int is_op(char c) { return c == '+' || c == '-' || c == '*' || c == '/'; }

/* scan the prefix string from RIGHT to LEFT with a stack of tree pointers */
struct enode *build_from_prefix(const char *pre) {
    struct enode *stack[50], *t;
    int top = -1, i;
    for (i = (int) strlen(pre) - 1; i &gt;= 0; i--) {
        t = newnode(pre[i]);
        if (is_op(pre[i])) {
            t-&gt;left  = stack[top--];      /* FIRST pop = LEFT operand  */
            t-&gt;right = stack[top--];      /* second pop = right operand */
        }
        stack[++top] = t;
    }
    return stack[top];
}

int eval(struct enode *t) {               /* postorder; operands are digits */
    int a, b;
    if (!is_op(t-&gt;data)) return t-&gt;data - '0';
    a = eval(t-&gt;left); b = eval(t-&gt;right);
    switch (t-&gt;data) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        default : return a / b;
    }
}

void postfix(struct enode *t) {
    if (t) { postfix(t-&gt;left); postfix(t-&gt;right); printf("%c", t-&gt;data); }
}

int main(void) {
    const char *e[] = { "*+53-82", "-+9*23/84" };
    int i;
    for (i = 0; i &lt; 2; i++) {
        struct enode *t = build_from_prefix(e[i]);
        printf("prefix %-10s postfix ", e[i]); postfix(t);
        printf("  value %d\n", eval(t));
    }
    return 0;
}</code></pre><p>Output (compiled and run):</p>
<pre><code>prefix *+53-82    postfix 53+82-*  value 48
prefix -+9*23/84  postfix 923*+84/-  value 13</code></pre><div class="box formula"><p class="t">Formula: size facts for binary expression trees</p><p>With only binary operators: operators $= $ operands $- 1$, total nodes $= 2 \times$ operands $- 1$, and the tree is strictly binary. Building from a postfix or prefix string of $n$ symbols takes $O(n)$ time; evaluation is $O(n)$ time and $O(h)$ stack space.</p></div><div class="box tip"><p class="t">Exam tip: show the stack</p><p>For "construct the expression tree" questions, a table with columns <b>symbol read</b> and <b>stack contents</b> (write each stacked tree in bracketed infix) is the fastest way to show every step and earns the working marks. Finish with the drawn tree and the requested traversals.</p></div><div class="box exam"><p class="t">Past papers</p><p>The supplied papers are CAT-1 (Modules 1 and 2); they test infix-to-postfix conversion and postfix evaluation with a <b>stack</b> (Module 1). The tree version of the same question is the Module 4 counterpart and is expected in CAT-2 and the FAT: build the tree, write prefix/postfix, evaluate.</p></div><div class="reveal"><button type="button" class="btn">Try it first: the postfix a b − c − and a b c − − give different trees. Which is a − b − c?</button><div hidden><p>a b − c − is (a − b) − c, which is how a − b − c is read (left-associative). a b c − − is a − (b − c). The two trees have the same leaves in the same order but a different root.</p></div></div><div class="reveal"><button type="button" class="btn">Try it first: an expression tree has 9 nodes and only binary operators. How many operands?</button><div hidden><p>Nodes $= 2L - 1 = 9$, so $L = 5$ operands and 4 operators.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Swapping the operands when building from postfix: the <b>first</b> pop is the <b>right</b> child. For a b −, the tree is −(a, b) = a − b, not b − a.</li>
<li>From prefix (scanning right to left) it is the other way round: the first pop is the <b>left</b> child.</li>
<li>Writing the inorder without brackets and calling it the original expression: a b + c * (inorder a + b * c) means (a + b) * c.</li>
<li>Choosing the root of an infix expression as the first operator seen. The root is the operator applied last.</li>
<li>Treating ^ as left-associative: A ^ B ^ C has root at the first ^.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Leaves / internal nodes</div><div class="bk">Leaves = operands; internal nodes = operators.</div></div>
<div class="flip"><div class="fr">Pre / in / post</div><div class="bk">Prefix / infix (add brackets) / postfix.</div></div>
<div class="flip"><div class="fr">From postfix</div><div class="bk">Scan left to right; operator pops T1 = right, then T2 = left.</div></div>
<div class="flip"><div class="fr">From prefix</div><div class="bk">Scan right to left; FIRST pop = left, second = right.</div></div>
<div class="flip"><div class="fr">Root from infix</div><div class="bk">The operator applied last: lowest precedence, outside brackets, rightmost for left-assoc, leftmost ^ .</div></div>
<div class="flip"><div class="fr">Evaluate</div><div class="bk">Postorder: value(left) op value(right).</div></div>
<div class="flip"><div class="fr">Operators vs operands</div><div class="bk">Operators = operands − 1 (binary operators only).</div></div>
<div class="flip"><div class="fr">Value of 6 2 3 + − 3 8 2 / + * 2 ^ 3 +</div><div class="bk">52.</div></div>
</div>
`,
  quiz: [
    {q: 'In an expression tree the leaves hold:', o: ['operators', 'operands', 'brackets', 'precedence values'], a: 1, w: 'Operands are leaves; operators are internal nodes.'},
    {q: 'Which traversal of an expression tree gives the postfix expression?', o: ['Preorder', 'Inorder', 'Postorder', 'Level order'], a: 2, w: 'Postorder L R N writes both operands before the operator.'},
    {q: 'While building from postfix, an operator pops T1 and then T2. The new node gets:', o: ['left = T1, right = T2', 'left = T2, right = T1', 'left = T1, right = NULL', 'either way'], a: 1, w: 'The operand pushed later (T1, popped first) is the right operand.'},
    {q: 'The root of the expression tree for a − b * c + d is:', o: ['−', '*', '+', 'd'], a: 2, w: 'It is ((a − (b * c)) + d): + is the lowest-precedence operator applied last (rightmost of the equal + and −).'},
    {q: 'Evaluating an expression tree is a:', o: ['preorder traversal', 'inorder traversal', 'postorder traversal', 'level-order traversal'], a: 2, w: 'Both operand subtrees must be evaluated before the operator is applied: L R N.'},
    {q: 'Postfix 5 3 + 8 2 − * evaluates to:', o: ['48', '22', '30', '14'], a: 0, w: '(5 + 3) * (8 − 2) = 8 * 6 = 48.'},
    {q: 'An expression tree with 6 operands and only binary operators has how many operator nodes?', o: ['4', '5', '6', '7'], a: 1, w: 'It is strictly binary: leaves = internal + 1, so 5 operators.'},
{q: "The postfix of the expression tree for a * (b + c) / d − e ^ f ^ g is:", o: ["a b c + * d / e f g ^ ^ −", "a b c + * d / e f ^ g ^ −", "a b + c * d / e f g ^ ^ −", "− / * a + b c d ^ e ^ f g"], a: 0, w: "^ is right-associative, so e ^ (f ^ g) gives e f g ^ ^. The second option treats ^ as left-associative; the last is the prefix form."},
    {q: "Building from prefix − + 9 * 2 3 / 8 4 (scanning right to left), the operator / gets:", o: ["left 4, right 8", "left 8, right 4", "left 8 / 4", "no children"], a: 1, w: "Right-to-left scanning pushes 4 then 8; the first pop (8) becomes the left child, so 8 / 4. Swapping would compute 4 / 8."},
    {q: "Value of the prefix expression − + 9 * 2 3 / 8 4:", o: ["13", "11", "17", "7"], a: 0, w: "9 + 2·3 = 15 and 8 / 4 = 2; 15 − 2 = 13."},
    {q: "An expression tree with only binary operators has 9 nodes. How many operands?", o: ["4", "5", "8", "9"], a: 1, w: "Nodes = 2L − 1 = 9 gives L = 5 operands (and 4 operators)."},
    {q: "Which postfix expression gives the tree for a − b − c?", o: ["a b c − −", "a b − c −", "a − b − c", "− − a b c"], a: 1, w: "Subtraction is left-associative: (a − b) − c, postfix a b − c −. a b c − − means a − (b − c)."},
    {q: "Evaluating an expression tree recursively uses stack space proportional to:", o: ["the number of operands", "the height of the tree", "the number of operators", "constant"], a: 1, w: "The recursion depth is the length of the longest root-to-leaf path, i.e. the height."},
    {q: "Spot the error: \"In the expression tree for A ^ B ^ C the root is the first ^ and its left child is A ^ B.\"", o: ["The statement is correct", "Root is the first ^, but its left child is A and its right child is B ^ C", "Root is the second ^", "A ^ B ^ C has no unique tree"], a: 1, w: "A ^ B ^ C = A ^ (B ^ C): the first ^ is applied last, so it is the root with left A and right B ^ C."},
    {q: "Which traversal of an expression tree needs brackets added to be unambiguous?", o: ["preorder", "inorder", "postorder", "none"], a: 1, w: "Prefix and postfix never need brackets; infix does, because the tree’s shape (not precedence) decides the order."}
  ],
  exam: [
    {q: 'Construct the expression tree for the infix expression (A + B * C) − (D / E ^ F) * G. Write the prefix and postfix expressions from the tree. (6 marks)', m: 6, ans: String.raw`<ol><li>Fully bracketed by precedence (^ > * / > + −): (A + (B * C)) − ((D / (E ^ F)) * G).</li>
<li>Root = − (applied last). Left operand A + (B * C): root +, children A and *(B, C).</li>
<li>Right operand (D / (E ^ F)) * G: root *, left /(D, ^(E, F)), right G.</li></ol>
<svg viewBox="0 0 452 262" class="fig" role="img" aria-label="tree, preorder - + A * B C * / D  E F G" style="max-width:452px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="67.9" y1="81.1" x2="112.1" y2="114.9"/><line x1="115.8" y1="136.6" x2="98.2" y2="163.4"/><line x1="132.2" y1="136.6" x2="149.8" y2="163.4"/><line x1="178" y1="25.4" x2="70" y2="66.6"/><line x1="206.5" y1="23.7" x2="381.5" y2="68.3"/><line x1="251.8" y1="136.6" x2="234.2" y2="163.4"/><line x1="271.9" y1="133.1" x2="326.4" y2="174.8"/><line x1="319.8" y1="188.6" x2="302.2" y2="215.4"/><line x1="336.2" y1="188.6" x2="353.8" y2="215.4"/><line x1="382" y1="77.4" x2="274" y2="118.6"/><line x1="404.2" y1="84.6" x2="421.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">A</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">+</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">B</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">*</text><circle cx="158" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="180">C</text><circle cx="192" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="192" y="24">-</text><circle cx="226" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="180">D</text><circle cx="260" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="128">/</text><circle cx="294" cy="228" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="232">E</text><polygon points="328,174 312,206 344,206" class="s-gray f-gray"/><text x="328" y="201" font-size="11" class="t-acc">^</text><circle cx="362" cy="228" r="15" class="s-green f-green" stroke-width="1.6"/><text x="362" y="232">F</text><circle cx="396" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="396" y="76">*</text><circle cx="430" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="430" y="128">G</text></g></svg>
<p>Prefix (preorder): − + A * B C * / D ^ E F G.</p>
<p>Postfix (postorder): A B C * + D E F ^ / G * −.</p>`},
    {q: 'Write an algorithm and a C function to build an expression tree from a postfix expression, and a function to evaluate it. Trace for 5 3 + 8 2 − *. (10 marks)', m: 10, ans: String.raw`<p><b>Algorithm:</b> scan left to right. Operand: create a leaf and push it. Operator: pop T1 (right), pop T2 (left), create a node with left T2 and right T1, push it. At the end pop the root. Evaluate by postorder: a leaf returns its value; otherwise evaluate the left and right subtrees and apply the operator.</p>
<pre><code>struct enode {
    char data;                            /* operator or operand */
    struct enode *left, *right;
};

struct enode *newnode(char x) {
    struct enode *p = (struct enode *) malloc(sizeof(struct enode));
    p-&gt;data = x;
    p-&gt;left = p-&gt;right = NULL;
    return p;
}

int is_op(char c) { return c == '+' || c == '-' || c == '*' || c == '/' || c == '^'; }

struct enode *build_from_postfix(char postfix[]) {
    struct enode *stack[50], *t;
    int top = -1, i;
    for (i = 0; postfix[i] != '\0'; i++) {
        t = newnode(postfix[i]);
        if (is_op(postfix[i])) {
            t-&gt;right = stack[top--];      /* first pop = RIGHT operand */
            t-&gt;left  = stack[top--];      /* second pop = LEFT operand */
        }
        stack[++top] = t;                 /* push the (sub)tree */
    }
    return stack[top];                    /* the only item left is the root */
}

int evaluate(struct enode *t) {           /* single-digit operands */
    int a, b;
    if (!is_op(t-&gt;data)) return t-&gt;data - '0';
    a = evaluate(t-&gt;left);
    b = evaluate(t-&gt;right);
    switch (t-&gt;data) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        default : return a / b;
    }
}</code></pre>
<div class="tw"><table><tr><th>Symbol</th><th class="l">Stack after</th></tr>
<tr><td>5</td><td class="l">5</td></tr><tr><td>3</td><td class="l">5, 3</td></tr><tr><td>+</td><td class="l">+(5,3)</td></tr>
<tr><td>8</td><td class="l">+(5,3), 8</td></tr><tr><td>2</td><td class="l">+(5,3), 8, 2</td></tr><tr><td>−</td><td class="l">+(5,3), −(8,2)</td></tr>
<tr><td>*</td><td class="l">*(+(5,3), −(8,2))</td></tr></table></div>
<svg viewBox="0 0 248 158" class="fig" role="img" aria-label="tree, preorder * + 5 3 - 8 2" style="max-width:248px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/><line x1="200.2" y1="84.6" x2="217.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">5</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">+</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">3</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">*</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">8</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">-</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">2</text></g></svg>
<p>Evaluation: 5 + 3 = 8, 8 − 2 = 6, 8 * 6 = 48 (the program prints <code>((5+3)*(8-2)) = 48</code>).</p>`},
    {q: 'Build the expression tree for the prefix expression + * − A B C / D E and write the corresponding infix and postfix expressions. (5 marks)', m: 5, ans: String.raw`<p>Scan right to left; for an operator the first pop is the left child.</p>
<ol><li>E, D pushed; / pops D (left), E (right): /(D, E).</li>
<li>C, B, A pushed; − pops A (left), B (right): −(A, B).</li>
<li>* pops −(A,B) (left), C (right): *(−(A,B), C).</li>
<li>+ pops *(…) (left), /(D,E) (right): root +.</li></ol>
<svg viewBox="0 0 316 210" class="fig" role="img" aria-label="tree, preorder + * - A B C / D E" style="max-width:316px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="136.6" x2="30.2" y2="163.4"/><line x1="64.2" y1="136.6" x2="81.8" y2="163.4"/><line x1="112.1" y1="81.1" x2="67.9" y2="114.9"/><line x1="132.2" y1="84.6" x2="149.8" y2="111.4"/><line x1="180.1" y1="29.1" x2="135.9" y2="62.9"/><line x1="203.9" y1="29.1" x2="248.1" y2="62.9"/><line x1="251.8" y1="84.6" x2="234.2" y2="111.4"/><line x1="268.2" y1="84.6" x2="285.8" y2="111.4"/></g><circle cx="22" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="180">A</text><circle cx="56" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="128">-</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">B</text><circle cx="124" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="76">*</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">C</text><circle cx="192" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="192" y="24">+</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">D</text><circle cx="260" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="76">/</text><circle cx="294" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="128">E</text></g></svg>
<p>Infix: ((A − B) * C) + (D / E). Postfix: A B − C * D E / +.</p>`},
{q: "Construct the expression tree for a * (b + c) / d − e ^ f ^ g. Write its prefix and postfix expressions and evaluate it for a = 2, b = 3, c = 1, d = 4, e = 2, f = 3, g = 1. (6 marks)", m: 6, ans: "<svg viewBox=\"0 0 450 262\" class=\"fig\" role=\"img\" aria-label=\"expression tree for a * (b + c) / d − e ^ f ^ g: root minus; left subtree divide( times(a, plus(b, c)), d); right subtree e ^ (f ^ g)\" style=\"max-width:450px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(0,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"46.6\" y1=\"135.4\" x2=\"29.4\" y2=\"160.6\"/><line x1=\"67.1\" y1=\"131.9\" x2=\"110.9\" y2=\"164.1\"/><line x1=\"114.6\" y1=\"185.4\" x2=\"97.4\" y2=\"210.6\"/><line x1=\"131.4\" y1=\"185.4\" x2=\"148.6\" y2=\"210.6\"/><line x1=\"176.9\" y1=\"78.2\" x2=\"69.1\" y2=\"117.8\"/><line x1=\"199.4\" y1=\"85.4\" x2=\"216.6\" y2=\"110.6\"/><line x1=\"246.9\" y1=\"31.9\" x2=\"203.1\" y2=\"64.1\"/><line x1=\"271.1\" y1=\"31.9\" x2=\"314.9\" y2=\"64.1\"/><line x1=\"318.6\" y1=\"85.4\" x2=\"301.4\" y2=\"110.6\"/><line x1=\"339.1\" y1=\"81.9\" x2=\"382.9\" y2=\"114.1\"/><line x1=\"386.6\" y1=\"135.4\" x2=\"369.4\" y2=\"160.6\"/><line x1=\"403.4\" y1=\"135.4\" x2=\"420.6\" y2=\"160.6\"/></g><circle cx=\"21\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"21\" y=\"177\">a</text><circle cx=\"55\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"55\" y=\"127\">*</text><circle cx=\"89\" cy=\"223\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"89\" y=\"227\">b</text><circle cx=\"123\" cy=\"173\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"123\" y=\"177\">+</text><circle cx=\"157\" cy=\"223\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"157\" y=\"227\">c</text><circle cx=\"191\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"191\" y=\"77\">/</text><circle cx=\"225\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"225\" y=\"127\">d</text><circle cx=\"259\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"259\" y=\"27\">−</text><circle cx=\"293\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"293\" y=\"127\">e</text><circle cx=\"327\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"327\" y=\"77\">^</text><circle cx=\"361\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"361\" y=\"177\">f</text><circle cx=\"395\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"395\" y=\"127\">^</text><circle cx=\"429\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"429\" y=\"177\">g</text><text x=\"225\" y=\"257\" font-size=\"11\" class=\"t-acc\">a * (b + c) / d − e ^ f ^ g</text></g></g></svg><p>Fully bracketed: ((a * (b + c)) / d) − (e ^ (f ^ g)); ^ is right-associative.</p><p>Prefix: − / * a + b c d ^ e ^ f g. Postfix: a b c + * d / e f g ^ ^ −.</p><p>Value: $2 \\cdot 4 / 4 = 2$; $2^{3} = 8$; $2 - 8 = -6$. (Tree 3, two forms 2, value 1.)</p>"},
    {q: "Build the expression tree for the postfix expression a b c * + d e / − using a stack. Show the stack after every symbol and write the prefix form. (5 marks)", m: 5, ans: "<div class=\"tw\"><table><tr><th>Symbol</th><th class=\"l\">Stack (bottom → top)</th></tr><tr><td>a</td><td class=\"l\">a</td></tr><tr><td>b</td><td class=\"l\">a , b</td></tr><tr><td>c</td><td class=\"l\">a , b , c</td></tr><tr><td>*</td><td class=\"l\">a , (b * c)</td></tr><tr><td>+</td><td class=\"l\">(a + (b * c))</td></tr><tr><td>d</td><td class=\"l\">(a + (b * c)) , d</td></tr><tr><td>e</td><td class=\"l\">(a + (b * c)) , d , e</td></tr><tr><td>/</td><td class=\"l\">(a + (b * c)) , (d / e)</td></tr><tr><td>-</td><td class=\"l\">((a + (b * c)) - (d / e))</td></tr></table></div><p>Root −, left subtree a + b * c, right subtree d / e. Prefix: - + a * b c / d e. (Stack table 3, tree 1, prefix 1.)</p>"},
    {q: "Write a C function that builds an expression tree from a prefix expression and a function that evaluates it. Trace for * + 5 3 − 8 2. (6 marks)", m: 6, ans: "<pre><code>struct enode { char data; struct enode *left, *right; };\n\nstruct enode *newnode(char x) {\n    struct enode *p = malloc(sizeof *p);\n    p-&gt;data = x; p-&gt;left = p-&gt;right = NULL;\n    return p;\n}\nint is_op(char c) { return c == '+' || c == '-' || c == '*' || c == '/'; }\n\n/* scan the prefix string from RIGHT to LEFT with a stack of tree pointers */\nstruct enode *build_from_prefix(const char *pre) {\n    struct enode *stack[50], *t;\n    int top = -1, i;\n    for (i = (int) strlen(pre) - 1; i &gt;= 0; i--) {\n        t = newnode(pre[i]);\n        if (is_op(pre[i])) {\n            t-&gt;left  = stack[top--];      /* FIRST pop = LEFT operand  */\n            t-&gt;right = stack[top--];      /* second pop = right operand */\n        }\n        stack[++top] = t;\n    }\n    return stack[top];\n}\n\nint eval(struct enode *t) {               /* postorder; operands are digits */\n    int a, b;\n    if (!is_op(t-&gt;data)) return t-&gt;data - '0';\n    a = eval(t-&gt;left); b = eval(t-&gt;right);\n    switch (t-&gt;data) {\n        case '+': return a + b;\n        case '-': return a - b;\n        case '*': return a * b;\n        default : return a / b;\n    }\n}\n\nvoid postfix(struct enode *t) {\n    if (t) { postfix(t-&gt;left); postfix(t-&gt;right); printf(\"%c\", t-&gt;data); }\n}\n\nint main(void) {\n    const char *e[] = { \"*+53-82\", \"-+9*23/84\" };\n    int i;\n    for (i = 0; i &lt; 2; i++) {\n        struct enode *t = build_from_prefix(e[i]);\n        printf(\"prefix %-10s postfix \", e[i]); postfix(t);\n        printf(\"  value %d\\n\", eval(t));\n    }\n    return 0;\n}</code></pre><p>Output:</p><pre><code>prefix *+53-82    postfix 53+82-*  value 48\nprefix -+9*23/84  postfix 923*+84/-  value 13</code></pre><p>Trace for * + 5 3 − 8 2 (right to left): push 2, 8; − pops 8 (left), 2 (right): push 8 − 2. Push 3, 5; + pops 5, 3: push 5 + 3. * pops 5 + 3 (left), 8 − 2 (right). Value (5 + 3)(8 − 2) = 48. Marking: build 3, evaluate 2, trace 1.</p>"},
    {q: "Explain why the inorder traversal of an expression tree needs brackets but preorder and postorder do not. Illustrate with the trees for (a − b) − c and a − (b − c). (4 marks)", m: 4, ans: "<p>Both trees have the same leaves in the same left-to-right order and both have inorder a − b − c without brackets, so inorder alone loses the shape. Prefix − − a b c versus − a − b c, and postfix a b − c − versus a b c − −, differ, because in prefix/postfix the position of each operator relative to its operands records the grouping (each operator acts on the two complete operands next to it). Hence infix output must put brackets around every operator subtree: ((a − b) − c) and (a − (b − c)).</p>"}
  ]
});

COURSE.lessons.push({
  id: 'm4-6',
  mod: 4,
  title: 'Binary search trees: search, insert, min and max',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A binary search tree (BST) keeps every key in order: smaller keys to the left, larger to the right. Searching then discards one whole subtree at every step, like binary search on a sorted array, while insertion needs no shifting at all. "Construct a BST by inserting these keys" appears in almost every CAT-2.</p>

<h2>1. Definition</h2>
<div class="box def"><p class="t">Definition: the BST property</p>
<p>A <b>binary search tree</b> is a binary tree in which, for every node N:</p>
<ul><li>every key in the <b>left</b> subtree of N is <b>less than</b> the key of N, and</li>
<li>every key in the <b>right</b> subtree of N is <b>greater than</b> the key of N,</li>
<li>and both subtrees are themselves BSTs.</li></ul>
<p>Consequence: the <b>inorder</b> traversal of a BST lists the keys in <b>ascending order</b>. (We assume distinct keys; if duplicates are allowed, put them consistently on one side, usually the right.)</p></div>
<svg viewBox="0 0 512 230" class="fig" role="img" aria-label="a BST: tree, preorder 45 15 10 12 20 79 55 50 90; not a BST (12 is left of 10 but greater): tree, preorder 10 5 12 20" style="max-width:512px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="136.6" x2="47.8" y2="163.4"/><line x1="78.1" y1="81.1" x2="33.9" y2="114.9"/><line x1="98.2" y1="84.6" x2="115.8" y2="111.4"/><line x1="146.1" y1="29.1" x2="101.9" y2="62.9"/><line x1="171.4" y1="26.8" x2="246.6" y2="65.2"/><line x1="217.8" y1="136.6" x2="200.2" y2="163.4"/><line x1="251.8" y1="84.6" x2="234.2" y2="111.4"/><line x1="268.2" y1="84.6" x2="285.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="22" y="128">10</text><circle cx="56" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="180">12</text><circle cx="90" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="90" y="76">15</text><circle cx="124" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="124" y="128">20</text><circle cx="158" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="158" y="24">45</text><circle cx="192" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="192" y="180">50</text><circle cx="226" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="226" y="128">55</text><circle cx="260" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="76">79</text><circle cx="294" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="128">90</text><text x="158" y="224" font-size="11" class="t-acc">a BST</text></g><g transform="translate(366,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="84.6" x2="47.8" y2="111.4"/><line x1="78.1" y1="29.1" x2="33.9" y2="62.9"/><line x1="98.2" y1="32.6" x2="115.8" y2="59.4"/></g><circle cx="22" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="22" y="76">5</text><circle cx="56" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="56" y="128">12</text><circle cx="90" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="90" y="24">10</text><circle cx="124" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="124" y="76">20</text><text x="73" y="224" font-size="11" class="t-acc">not a BST (12 is left of 10 but greater)</text></g></svg>
<p>In the second tree every parent-child pair looks right (5 &lt; 10, 12 &gt; 5) but 12 sits in the left subtree of 10 and is greater than 10. The property is about whole subtrees, not just children.</p>

<h2>2. Searching</h2>
<div class="box"><p class="t">Algorithm SEARCH(ROOT, KEY)</p>
<pre><code>1. PTR := ROOT.
2. Repeat while PTR ≠ NULL:
     If KEY = INFO[PTR], then: return PTR (found).
     Else if KEY &lt; INFO[PTR], then: PTR := LEFT[PTR].
     Else: PTR := RIGHT[PTR].
3. Return NULL (not found).</code></pre>
<p>Each comparison moves one level down, so a search costs at most $h + 1$ comparisons, where $h$ is the height.</p></div>
<pre><code>struct node {
    int data;
    struct node *left, *right;
};

struct node *getnode(int x) {
    struct node *p = (struct node *) malloc(sizeof(struct node));
    if (p == NULL) { printf("OVERFLOW\n"); exit(1); }
    p-&gt;data = x;
    p-&gt;left = p-&gt;right = NULL;
    return p;
}

struct node *search(struct node *root, int key) {     /* recursive */
    if (root == NULL || root-&gt;data == key) return root;
    if (key &lt; root-&gt;data) return search(root-&gt;left, key);
    return search(root-&gt;right, key);
}

struct node *search_iter(struct node *root, int key) { /* iterative */
    while (root != NULL &amp;&amp; root-&gt;data != key)
        root = (key &lt; root-&gt;data) ? root-&gt;left : root-&gt;right;
    return root;                                   /* NULL = not found */
}</code></pre>

<h2>3. Insertion</h2>
<p>A new key always becomes a <b>leaf</b>. Search for it; the search ends at a NULL link, and that link is exactly where the key belongs.</p>
<pre><code>struct node *insert(struct node *root, int x) {
    if (root == NULL) return getnode(x);          /* empty spot found */
    if (x &lt; root-&gt;data)
        root-&gt;left = insert(root-&gt;left, x);
    else if (x &gt; root-&gt;data)
        root-&gt;right = insert(root-&gt;right, x);
    /* x == root-&gt;data: duplicate, ignore */
    return root;
}</code></pre>
<p>The recursive version returns the (possibly new) root of each subtree, so the caller writes <code>root = insert(root, x);</code>. The iterative version keeps a pointer to the parent:</p>
<pre><code>struct node *insert_iter(struct node *root, int x) {
    struct node *par = NULL, *ptr = root, *newp;
    while (ptr != NULL) {                 /* find the parent of the new node */
        par = ptr;
        if (x == ptr-&gt;data) return root;  /* duplicate */
        ptr = (x &lt; ptr-&gt;data) ? ptr-&gt;left : ptr-&gt;right;
    }
    newp = getnode(x);
    if (par == NULL) return newp;         /* tree was empty */
    if (x &lt; par-&gt;data) par-&gt;left = newp;
    else               par-&gt;right = newp;
    return root;
}</code></pre>

<h2>4. Minimum and maximum</h2>
<p>The smallest key has no smaller key, so it has no left child: keep going left. The largest: keep going right.</p>
<pre><code>struct node *find_min(struct node *root) {    /* leftmost node */
    if (root == NULL) return NULL;
    while (root-&gt;left != NULL) root = root-&gt;left;
    return root;
}

struct node *find_max(struct node *root) {    /* rightmost node */
    if (root == NULL) return NULL;
    while (root-&gt;right != NULL) root = root-&gt;right;
    return root;
}</code></pre>
<p>On the tree built from 45, 15, 79, 90, 10, 55, 12, 20, 50 the program of lesson m4-7 prints (first six lines, gcc):</p>
<pre><code>Inorder  : 10 12 15 20 45 50 55 79 90 
Preorder : 45 15 10 12 20 79 55 50 90 
Postorder: 12 10 20 15 50 55 90 79 45 
Min = 10, Max = 90
search 55: found
search 60: not found</code></pre>

<div class="box formula"><p class="t">Formula: cost of BST operations</p>
<div class="tw"><table>
<tr><th>Operation</th><th>Cost</th><th>Balanced tree ($h \approx \log_2 n$)</th><th>Skewed tree ($h = n-1$)</th></tr>
<tr><td>search / insert / delete / min / max</td><td>$O(h)$</td><td>$O(\log n)$</td><td>$O(n)$</td></tr>
<tr><td>inorder (sorted listing)</td><td>$O(n)$</td><td>$O(n)$</td><td>$O(n)$</td></tr>
</table></div>
<p>Inserting keys in sorted order produces a skewed tree, the worst case. AVL trees (lessons m4-10, m4-11) prevent this. Random insertion orders give an average height of about $1.39 \log_2 n$.</p></div>

<div class="tool"><p class="tt">BST visualiser <span>dashed circle = node just inserted, bold ring = node being compared; the starting tree is worked example 1</span></p>
<div class="row"><label>Value <input data-x="val" type="number" value="35" style="width:80px"></label> <button class="btn" data-x="ins">Insert</button><button class="btn" data-x="del">Delete</button><button class="btn" data-x="sr">Search</button><button class="btn" data-x="mn">Min</button><button class="btn" data-x="mx">Max</button></div>
<div class="row"><label>k <input data-x="k" type="number" value="3" style="width:60px"></label> <button class="btn" data-x="kt">k-th smallest</button> <label>List <input data-x="list" value="8 3 10 1 6 14 4 7 13" style="width:200px"></label> <button class="btn" data-x="bl">Build from list</button><button class="btn" data-x="rs">Reset</button></div>
<div class="out" data-x="pic"></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Show all steps</button> <span data-x="cnt"></span></div>
<div class="out" data-x="log"></div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Construct a BST by inserting 45, 15, 79, 90, 10, 55, 12, 20, 50 in that order. Write its inorder, preorder and postorder.</p>
<p class="sol">Solution</p>
<ol><li>45: tree empty, 45 is the root.</li>
<li>15 &lt; 45: left of 45. 79 &gt; 45: right of 45.</li>
<li>90: &gt; 45, &gt; 79: right of 79.</li>
<li>10: &lt; 45, &lt; 15: left of 15.</li>
<li>55: &gt; 45, &lt; 79: left of 79.</li>
<li>12: &lt; 45, &lt; 15, &gt; 10: right of 10.</li>
<li>20: &lt; 45, &gt; 15: right of 15.</li>
<li>50: &gt; 45, &lt; 79, &lt; 55: left of 55.</li></ol>
<svg viewBox="0 0 742 230" class="fig" role="img" aria-label="after 45, 15, 79: tree, preorder 45 15 79; after 90, 10, 55: tree, preorder 45 15 10 79 55 90; after 12, 20, 50: tree, preorder 45 15 10 12 20 79 55 50 90" style="max-width:742px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="32.6" x2="30.2" y2="59.4"/><line x1="64.2" y1="32.6" x2="81.8" y2="59.4"/></g><circle cx="22" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="76">15</text><circle cx="56" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="56" y="24">45</text><circle cx="90" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="76">79</text><text x="56" y="224" font-size="11" class="t-acc">after 45, 15, 79</text></g><line x1="120" y1="107" x2="150" y2="107" class="s-acc" stroke-width="1.6"/><polygon points="156,107 149,103 149,111" class="d-acc"/><g transform="translate(162,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="81.8" y1="32.6" x2="64.2" y2="59.4"/><line x1="101.9" y1="29.1" x2="146.1" y2="62.9"/><line x1="149.8" y1="84.6" x2="132.2" y2="111.4"/><line x1="166.2" y1="84.6" x2="183.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">10</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">15</text><circle cx="90" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="90" y="24">45</text><circle cx="124" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="124" y="128">55</text><circle cx="158" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="158" y="76">79</text><circle cx="192" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="192" y="128">90</text><text x="107" y="224" font-size="11" class="t-acc">after 90, 10, 55</text></g><line x1="384" y1="107" x2="414" y2="107" class="s-acc" stroke-width="1.6"/><polygon points="420,107 413,103 413,111" class="d-acc"/><g transform="translate(426,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="136.6" x2="47.8" y2="163.4"/><line x1="78.1" y1="81.1" x2="33.9" y2="114.9"/><line x1="98.2" y1="84.6" x2="115.8" y2="111.4"/><line x1="146.1" y1="29.1" x2="101.9" y2="62.9"/><line x1="171.4" y1="26.8" x2="246.6" y2="65.2"/><line x1="217.8" y1="136.6" x2="200.2" y2="163.4"/><line x1="251.8" y1="84.6" x2="234.2" y2="111.4"/><line x1="268.2" y1="84.6" x2="285.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="22" y="128">10</text><circle cx="56" cy="176" r="15" class="s-purple f-purple" stroke-width="1.6" stroke-dasharray="4 3"/><text x="56" y="180">12</text><circle cx="90" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="90" y="76">15</text><circle cx="124" cy="124" r="15" class="s-purple f-purple" stroke-width="1.6" stroke-dasharray="4 3"/><text x="124" y="128">20</text><circle cx="158" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="158" y="24">45</text><circle cx="192" cy="176" r="15" class="s-purple f-purple" stroke-width="1.6" stroke-dasharray="4 3"/><text x="192" y="180">50</text><circle cx="226" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="226" y="128">55</text><circle cx="260" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="76">79</text><circle cx="294" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="294" y="128">90</text><text x="158" y="224" font-size="11" class="t-acc">after 12, 20, 50</text></g></svg>
<p class="ans">Answer: Inorder 10 12 15 20 45 50 55 79 90 (sorted, a good check); preorder 45 15 10 12 20 79 55 50 90; postorder 12 10 20 15 50 55 90 79 45. Height 3.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">In the tree of worked example 1, trace the search for 55 and for 60. How many comparisons does each take?</p>
<p class="sol">Solution</p>
<ol><li>55: compare with 45 (greater, go right), with 79 (smaller, go left), with 55 (equal). Found after 3 comparisons.</li>
<li>60: 45 (go right), 79 (go left), 55 (go right). The right link of 55 is NULL: not found after 3 comparisons.</li>
<li>No search in this tree can take more than $h + 1 = 4$ comparisons (for example searching 12 or 50).</li></ol>
<p class="ans">Answer: 55 found in 3 comparisons; 60 not found after 3 comparisons. If 60 were inserted it would go exactly there, as the right child of 55.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Construct a BST from 8, 3, 10, 1, 6, 14, 4, 7, 13. Find the minimum, the maximum and the three traversals.</p>
<p class="sol">Solution</p>
<ol><li>8 root; 3 left; 10 right; 1 left of 3; 6 right of 3; 14 right of 10; 4 left of 6; 7 right of 6; 13: &gt; 8, &gt; 10, &lt; 14, so left of 14.</li>
<li>Minimum: go left from 8 → 3 → 1; 1 has no left child, so min = 1. Maximum: 8 → 10 → 14; max = 14.</li></ol>
<svg viewBox="0 0 316 210" class="fig" role="img" aria-label="tree, preorder 8 3 1 6 4 7 10 14 13" style="max-width:316px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="67.9" y1="81.1" x2="112.1" y2="114.9"/><line x1="115.8" y1="136.6" x2="98.2" y2="163.4"/><line x1="132.2" y1="136.6" x2="149.8" y2="163.4"/><line x1="178" y1="25.4" x2="70" y2="66.6"/><line x1="200.2" y1="32.6" x2="217.8" y2="59.4"/><line x1="237.9" y1="81.1" x2="282.1" y2="114.9"/><line x1="285.8" y1="136.6" x2="268.2" y2="163.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">1</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">3</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">4</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">6</text><circle cx="158" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="180">7</text><circle cx="192" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="192" y="24">8</text><circle cx="226" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="226" y="76">10</text><circle cx="260" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="260" y="180">13</text><circle cx="294" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="294" y="128">14</text></g></svg>
<p class="ans">Answer: min 1, max 14. Inorder 1 3 4 6 7 8 10 13 14; preorder 8 3 1 6 4 7 10 14 13; postorder 1 4 7 6 3 13 14 10 8.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Insert the keys 1 to 7 into an empty BST (a) in the order 4, 2, 6, 1, 3, 5, 7 and (b) in the order 1, 2, 3, 4, 5, 6, 7. Compare the heights and the worst-case search cost.</p>
<p class="sol">Solution</p>
<ol><li>(a) 4 root; 2, 6 its children; 1, 3 under 2; 5, 7 under 6: a perfect tree of height 2. Worst search: 3 comparisons.</li>
<li>(b) each key is larger than all before it, so each goes to the right of the last: a right-skewed tree of height 6. Worst search (for 7): 7 comparisons, like a linked list.</li></ol>
<svg viewBox="0 0 546 386" class="fig" role="img" aria-label="(a) 4 2 6 1 3 5 7: tree, preorder 4 2 1 3 6 5 7; (b) 1 2 3 4 5 6 7: tree, preorder 1 2 3 4 5 6 7" style="max-width:546px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/><line x1="200.2" y1="84.6" x2="217.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">1</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">2</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">3</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">4</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">5</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">6</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">7</text><text x="124" y="380" font-size="11" class="t-acc">(a) 4 2 6 1 3 5 7</text></g><g transform="translate(298,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="32.6" x2="47.8" y2="59.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="98.2" y1="136.6" x2="115.8" y2="163.4"/><line x1="132.2" y1="188.6" x2="149.8" y2="215.4"/><line x1="166.2" y1="240.6" x2="183.8" y2="267.4"/><line x1="200.2" y1="292.6" x2="217.8" y2="319.4"/></g><circle cx="22" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="22" y="24">1</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">2</text><circle cx="90" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="90" y="128">3</text><circle cx="124" cy="176" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="180">4</text><circle cx="158" cy="228" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="158" y="232">5</text><circle cx="192" cy="280" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="284">6</text><circle cx="226" cy="332" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="336">7</text><text x="124" y="380" font-size="11" class="t-acc">(b) 1 2 3 4 5 6 7</text></g></svg>
<p class="ans">Answer: heights 2 and 6; worst searches 3 and 7 comparisons. The shape of a BST depends on the insertion order.</p></div>

<h2>5. The class-slide BST, step by step</h2>
<p>Your slides ask: "Create a binary search tree using 45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81". Every key starts at the root and moves left (smaller) or right (larger) until it meets a NULL link:</p>
<div class="steps">
<div class="st"><b>Step 1.</b> Insert <b>45</b>: the tree is empty, so 45 becomes the root.</div>
<div class="st"><b>Step 2.</b> Insert <b>39</b>: &lt; 45 (go left). The link is NULL, so 39 becomes the <b>left child of 45</b>.</div>
<div class="st"><b>Step 3.</b> Insert <b>56</b>: &gt; 45 (go right). The link is NULL, so 56 becomes the <b>right child of 45</b>.</div>
<div class="st"><b>Step 4.</b> Insert <b>12</b>: &lt; 45 (go left), &lt; 39 (go left). The link is NULL, so 12 becomes the <b>left child of 39</b>.</div>
<div class="st"><b>Step 5.</b> Insert <b>34</b>: &lt; 45 (go left), &lt; 39 (go left), &gt; 12 (go right). The link is NULL, so 34 becomes the <b>right child of 12</b>.</div>
<div class="st"><b>Step 6.</b> Insert <b>78</b>: &gt; 45 (go right), &gt; 56 (go right). The link is NULL, so 78 becomes the <b>right child of 56</b>.</div>
<div class="st"><b>Step 7.</b> Insert <b>32</b>: &lt; 45 (go left), &lt; 39 (go left), &gt; 12 (go right), &lt; 34 (go left). The link is NULL, so 32 becomes the <b>left child of 34</b>.</div>
<div class="st"><b>Step 8.</b> Insert <b>10</b>: &lt; 45 (go left), &lt; 39 (go left), &lt; 12 (go left). The link is NULL, so 10 becomes the <b>left child of 12</b>.</div>
<div class="st"><b>Step 9.</b> Insert <b>89</b>: &gt; 45 (go right), &gt; 56 (go right), &gt; 78 (go right). The link is NULL, so 89 becomes the <b>right child of 78</b>.</div>
<div class="st"><b>Step 10.</b> Insert <b>54</b>: &gt; 45 (go right), &lt; 56 (go left). The link is NULL, so 54 becomes the <b>left child of 56</b>.</div>
<div class="st"><b>Step 11.</b> Insert <b>67</b>: &gt; 45 (go right), &gt; 56 (go right), &lt; 78 (go left). The link is NULL, so 67 becomes the <b>left child of 78</b>.</div>
<div class="st"><b>Step 12.</b> Insert <b>81</b>: &gt; 45 (go right), &gt; 56 (go right), &gt; 78 (go right), &lt; 89 (go left). The link is NULL, so 81 becomes the <b>left child of 89</b>.</div>
<div class="st"><b>Check.</b> Inorder = 10 12 32 34 39 45 54 56 67 78 81 89 (sorted). Height 4 (path 45-56-78-89-81).</div>
</div>
<svg viewBox="0 0 416 262" class="fig" role="img" aria-label="BST built from 45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81" style="max-width:416px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="46.6" y1="135.4" x2="29.4" y2="160.6"/><line x1="67.1" y1="131.9" x2="110.9" y2="164.1"/><line x1="114.6" y1="185.4" x2="97.4" y2="210.6"/><line x1="143.5" y1="79.6" x2="68.5" y2="116.4"/><line x1="182.6" y1="35.4" x2="165.4" y2="60.6"/><line x1="203.1" y1="31.9" x2="246.9" y2="64.1"/><line x1="250.6" y1="85.4" x2="233.4" y2="110.6"/><line x1="271.1" y1="81.9" x2="314.9" y2="114.1"/><line x1="318.6" y1="135.4" x2="301.4" y2="160.6"/><line x1="339.1" y1="131.9" x2="382.9" y2="164.1"/><line x1="386.6" y1="185.4" x2="369.4" y2="210.6"/></g><circle cx="21" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="177">10</text><circle cx="55" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="55" y="127">12</text><circle cx="89" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="89" y="227">32</text><circle cx="123" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="123" y="177">34</text><circle cx="157" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="157" y="77">39</text><circle cx="191" cy="23" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="191" y="27">45</text><circle cx="225" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="225" y="127">54</text><circle cx="259" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="259" y="77">56</text><circle cx="293" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="293" y="177">67</text><circle cx="327" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="327" y="127">78</text><circle cx="361" cy="223" r="15" class="s-purple f-purple" stroke-width="1.6" stroke-dasharray="4 3"/><text x="361" y="227">81</text><circle cx="395" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="395" y="177">89</text><text x="208" y="257" font-size="11" class="t-acc">the class-slide BST (dashed = last key inserted, 81)</text></g></g></svg><div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">In the BST above, trace the search for 67 and for 40. Why does the search for 40 end at 39?</p>
<p class="sol">Solution</p>
<ol><li>67: 67 &gt; 45 go right; 67 &gt; 56 go right; 67 &lt; 78 go left; 67 = 67 found (4 comparisons).</li><li>40: 40 &lt; 45 go left; 40 &gt; 39 go right; the right link of 39 is NULL, so 40 is not in the tree (2 comparisons).</li><li>If 40 were present it would have to be in the right subtree of 39 (greater than 39, less than 45). That subtree is empty, so the search stops there, as your slide says.</li></ol>
<svg viewBox="0 0 770 262" class="fig" role="img" aria-label="two searches in the slide BST: the path to 67 is highlighted and found; the search for 40 stops at 39 which has no right child" style="max-width:770px"><g font-size="12" text-anchor="middle" fill="currentColor"><g transform="translate(0,0)"><g class="s-gray" stroke-width="1.4"><line x1="43.3" y1="135.9" x2="28.7" y2="160.1"/><line x1="62.5" y1="132.6" x2="99.5" y2="163.4"/><line x1="103.3" y1="185.9" x2="88.7" y2="210.1"/><line x1="127.9" y1="80.3" x2="64.1" y2="115.7"/><line x1="163.3" y1="35.9" x2="148.7" y2="60.1"/><line x1="182.5" y1="32.6" x2="219.5" y2="63.4"/><line x1="223.3" y1="85.9" x2="208.7" y2="110.1"/><line x1="242.5" y1="82.6" x2="279.5" y2="113.4"/><line x1="283.3" y1="135.9" x2="268.7" y2="160.1"/><line x1="302.5" y1="132.6" x2="339.5" y2="163.4"/><line x1="343.3" y1="185.9" x2="328.7" y2="210.1"/></g><circle cx="21" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="177">10</text><circle cx="51" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="51" y="127">12</text><circle cx="81" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="81" y="227">32</text><circle cx="111" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="111" y="177">34</text><circle cx="141" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="141" y="77">39</text><circle cx="171" cy="23" r="15" class="s-amber f-amber" stroke-width="2.6"/><text x="171" y="27">45</text><circle cx="201" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="201" y="127">54</text><circle cx="231" cy="73" r="15" class="s-amber f-amber" stroke-width="2.6"/><text x="231" y="77">56</text><circle cx="261" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="261" y="177">67</text><circle cx="291" cy="123" r="15" class="s-amber f-amber" stroke-width="2.6"/><text x="291" y="127">78</text><circle cx="321" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="321" y="227">81</text><circle cx="351" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="351" y="177">89</text><text x="186" y="257" font-size="11" class="t-acc">search 67: 45 → 56 → 78 → 67 found</text></g><g transform="translate(398,0)"><g class="s-gray" stroke-width="1.4"><line x1="43.3" y1="135.9" x2="28.7" y2="160.1"/><line x1="62.5" y1="132.6" x2="99.5" y2="163.4"/><line x1="103.3" y1="185.9" x2="88.7" y2="210.1"/><line x1="127.9" y1="80.3" x2="64.1" y2="115.7"/><line x1="163.3" y1="35.9" x2="148.7" y2="60.1"/><line x1="182.5" y1="32.6" x2="219.5" y2="63.4"/><line x1="223.3" y1="85.9" x2="208.7" y2="110.1"/><line x1="242.5" y1="82.6" x2="279.5" y2="113.4"/><line x1="283.3" y1="135.9" x2="268.7" y2="160.1"/><line x1="302.5" y1="132.6" x2="339.5" y2="163.4"/><line x1="343.3" y1="185.9" x2="328.7" y2="210.1"/></g><circle cx="21" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="21" y="177">10</text><circle cx="51" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="51" y="127">12</text><circle cx="81" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="81" y="227">32</text><circle cx="111" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="111" y="177">34</text><circle cx="141" cy="73" r="15" class="s-amber f-amber" stroke-width="2.6"/><text x="141" y="77">39</text><circle cx="171" cy="23" r="15" class="s-amber f-amber" stroke-width="2.6"/><text x="171" y="27">45</text><circle cx="201" cy="123" r="15" class="s-green f-green" stroke-width="1.6"/><text x="201" y="127">54</text><circle cx="231" cy="73" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="231" y="77">56</text><circle cx="261" cy="173" r="15" class="s-green f-green" stroke-width="1.6"/><text x="261" y="177">67</text><circle cx="291" cy="123" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="291" y="127">78</text><circle cx="321" cy="223" r="15" class="s-green f-green" stroke-width="1.6"/><text x="321" y="227">81</text><circle cx="351" cy="173" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="351" y="177">89</text><text x="186" y="257" font-size="11" class="t-acc">search 40: 45 → 39 → NULL, not found</text></g></g></svg><p class="ans">Answer: 67 found after 4 comparisons; 40 not found, search ends at 39.</p></div><div class="box warn"><p class="t">Slide check: two conventions for height</p><p>Your slide algorithm for the height returns 0 for an empty tree and adds 1 per level, so it counts <b>nodes</b> on the longest path (a single node has height 1). The lessons here count <b>edges</b> (single node 0, empty tree −1). Both are fine; the two answers differ by exactly 1. State which one you use. The slide also says duplicates go to the right ("equal to or greater"); with distinct keys this never matters.</p></div><h3>Height, node count and search cost in C (slide algorithms)</h3>
<pre><code>struct node { int data; struct node *left, *right; };

struct node *insert(struct node *t, int x) {
    if (t == NULL) {
        t = malloc(sizeof *t);
        t-&gt;data = x; t-&gt;left = t-&gt;right = NULL;
    } else if (x &lt; t-&gt;data) t-&gt;left = insert(t-&gt;left, x);
    else                    t-&gt;right = insert(t-&gt;right, x);
    return t;
}

int height_nodes(struct node *t) {        /* slide version: NULL -&gt; 0 */
    int l, r;
    if (t == NULL) return 0;
    l = height_nodes(t-&gt;left); r = height_nodes(t-&gt;right);
    return 1 + (l &gt; r ? l : r);
}

int total_nodes(struct node *t) {
    return t == NULL ? 0 : total_nodes(t-&gt;left) + total_nodes(t-&gt;right) + 1;
}

int search_count(struct node *t, int key, int *cmp) {   /* 1 = found */
    *cmp = 0;
    while (t != NULL) {
        (*cmp)++;
        if (key == t-&gt;data) return 1;
        t = key &lt; t-&gt;data ? t-&gt;left : t-&gt;right;
    }
    return 0;
}

int main(void) {
    int a[] = {45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81}, i, c, keys[] = {67, 40, 81};
    struct node *root = NULL;
    for (i = 0; i &lt; 12; i++) root = insert(root, a[i]);
    printf("nodes = %d, height (in nodes) = %d, height (in edges) = %d\n",
           total_nodes(root), height_nodes(root), height_nodes(root) - 1);
    for (i = 0; i &lt; 3; i++) {
        int found = search_count(root, keys[i], &amp;c);
        printf("search %d: %s after %d comparisons\n", keys[i], found ? "found" : "not found", c);
    }
    return 0;
}</code></pre><p>Output (compiled and run):</p>
<pre><code>nodes = 12, height (in nodes) = 5, height (in edges) = 4
search 67: found after 4 comparisons
search 40: not found after 2 comparisons
search 81: found after 5 comparisons</code></pre><div class="box formula"><p class="t">Formula: inorder successor and predecessor</p><p>The <b>successor</b> of $x$ (next larger key) is the minimum of the right subtree of $x$ if that subtree exists; otherwise it is the nearest ancestor of $x$ whose <b>left</b> subtree contains $x$. The <b>predecessor</b> is symmetric (maximum of the left subtree, or the nearest ancestor reached from the right). Both take $O(h)$.</p></div><div class="wex"><p class="lab">Worked example 6</p>
<p class="q">In the slide BST, find the inorder successor of 34, 39, 56 and 89.</p>
<p class="sol">Solution</p>
<ol><li>34 has no right subtree. Walk up: 34 is in the right subtree of 12, which is in the left subtree of 39. The nearest ancestor reached from the left is 39.</li><li>39 has no right subtree; 39 is the left child of 45, so its successor is 45.</li><li>56 has a right subtree (78 …): its minimum is 67 (go right once, then left as far as possible).</li><li>89 is the maximum key (the rightmost node on the path 45-56-78-89), so it has no successor.</li></ol>
<p class="ans">Answer: 39, 45, 67, none. Check against the inorder 10 12 32 34 39 45 54 56 67 78 81 89.</p></div><div class="box tip"><p class="t">Exam tip: construction questions</p><p>Draw the tree once, at the end, but write one line per key with its comparison path (as in the steps above). Then write the inorder: if it is not sorted you have made a mistake. Marks are usually 1 per 2 keys placed correctly plus 2 for the traversals.</p></div><div class="box exam"><p class="t">Past papers</p><p>Both supplied papers are CAT-1 (Modules 1 and 2), so neither has a BST question. In CAT-2 and the FAT "construct a BST from the given keys, then delete / search / traverse" is one of the most common 10-mark questions, often combined with the deletion cases of lesson m4-7.</p></div><div class="reveal"><button type="button" class="btn">Try it first: how many different BSTs can store the keys 1, 2, 3?</button><div hidden><p>5 (the Catalan number $C_3$). Roots 1 and 3 give two shapes each, root 2 gives one. Six insertion orders exist, but 2, 1, 3 and 2, 3, 1 give the same balanced tree.</p></div></div><div class="reveal"><button type="button" class="btn">Try it first: in which order should 10, 20, 30, 40, 50, 60, 70 be inserted to get a BST of height 2?</button><div hidden><p>Middle first, then the middles of each half: 40, 20, 60, 10, 30, 50, 70 (the halves can be interleaved in any order as long as each parent comes before its children).</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Checking only parent-child pairs when asked "is this a BST?". Every key of the left subtree must be smaller than the node (see the second tree in section 1).</li>
<li>Inserting a new key in the middle of the tree. A new key always becomes a leaf; existing nodes never move on insertion.</li>
<li>Forgetting <code>root = insert(root, x);</code> in the caller; without the assignment an empty tree stays empty.</li>
<li>Saying BST search is always $O(\log n)$. It is $O(h)$: $O(\log n)$ only when the tree is balanced, $O(n)$ for a skewed tree.</li>
<li>Comparing with the wrong node: always start every insertion and search at the root.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">BST property</div><div class="bk">Left subtree &lt; node &lt; right subtree, at every node.</div></div>
<div class="flip"><div class="fr">Inorder of a BST</div><div class="bk">Ascending order of keys.</div></div>
<div class="flip"><div class="fr">Where does a new key go?</div><div class="bk">Always to a NULL link: it becomes a leaf.</div></div>
<div class="flip"><div class="fr">Min / max</div><div class="bk">Leftmost node / rightmost node.</div></div>
<div class="flip"><div class="fr">Cost of search, insert</div><div class="bk">O(h): O(log n) balanced, O(n) skewed.</div></div>
<div class="flip"><div class="fr">Inorder successor</div><div class="bk">Min of the right subtree, else nearest ancestor reached from the left.</div></div>
<div class="flip"><div class="fr">Slide BST height</div><div class="bk">45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81 → height 4 edges (5 nodes).</div></div>
<div class="flip"><div class="fr">BSTs on n keys</div><div class="bk">Catalan C_n: 1, 2, 5, 14 for n = 1..4.</div></div>
</div>
`,
  quiz: [
    {q: 'The inorder traversal of a BST gives the keys in:', o: ['insertion order', 'ascending order', 'descending order', 'level order'], a: 1, w: 'Left subtree (smaller) is listed, then the node, then the right subtree (larger), recursively.'},
    {q: 'Inserting 30, 20, 40, 10, 25 into an empty BST, where does 25 go?', o: ['left child of 20', 'right child of 20', 'left child of 40', 'right child of 10'], a: 1, w: '25 < 30, go left to 20; 25 > 20, go right, which is empty.'},
    {q: 'The minimum key of a BST is found:', o: ['at the root', 'at the leftmost node', 'at the rightmost node', 'at the deepest leaf'], a: 1, w: 'Keep following left links until a node has no left child.'},
    {q: 'Worst-case time to search a BST with n nodes is:', o: ['$O(1)$', '$O(\\log n)$', '$O(n)$', '$O(n \\log n)$'], a: 2, w: 'A skewed BST has height n − 1, so a search may visit all n nodes.'},
    {q: 'Which insertion order of 1..7 gives a BST of height 2?', o: ['1 2 3 4 5 6 7', '7 6 5 4 3 2 1', '4 2 6 1 3 5 7', '1 7 2 6 3 5 4'], a: 2, w: 'The middle key first, then the middles of each half, gives a perfect tree.'},
    {q: 'Preorder of a BST is 50 30 20 40 70 60 80. Its postorder is:', o: ['20 40 30 60 80 70 50', '20 30 40 50 60 70 80', '80 70 60 50 40 30 20', '20 40 30 50 60 80 70'], a: 0, w: 'The tree is 50(30(20,40),70(60,80)); postorder L R N gives 20 40 30 60 80 70 50.'},
{q: "Inserting 45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81 into an empty BST, 32 becomes:", o: ["right child of 12", "left child of 34", "left child of 39", "right child of 10"], a: 1, w: "32 &lt; 45, &lt; 39, &gt; 12, &lt; 34: it goes left of 34. 34 itself is the right child of 12."},
    {q: "In the same slide BST, the search for 40 ends at node:", o: ["45", "39", "34", "12"], a: 1, w: "40 &lt; 45 go left to 39; 40 &gt; 39 go right, but 39 has no right child, so the search stops at 39."},
    {q: "Height (in edges) of the slide BST above:", o: ["3", "4", "5", "11"], a: 1, w: "The longest path is 45-56-78-89-81 with 4 edges (5 nodes, which is what the slide’s algorithm would return)."},
    {q: "The inorder successor of 56 in the slide BST is:", o: ["54", "67", "78", "45"], a: 1, w: "56 has a right subtree rooted at 78; its minimum (go left from 78) is 67. 78 is merely the right child."},
    {q: "A BST search for a missing key in a tree of height h takes at most how many comparisons?", o: ["h", "h + 1", "2h", "n"], a: 1, w: "One comparison per level on a root-to-leaf path, and such a path has h + 1 nodes."},
    {q: "Spot the error: \"The slide algorithm returns height 1 for a single node, so it is wrong.\"", o: ["It is wrong", "It counts nodes instead of edges; both conventions are valid if stated", "It should return 2", "Height of one node is undefined"], a: 1, w: "Returning 0 for NULL counts nodes on the longest path; the edge convention returns −1 for NULL. They differ by exactly 1."},
    {q: "How many distinct BSTs can be formed with the keys 1, 2, 3, 4?", o: ["4", "12", "14", "24"], a: 2, w: "Catalan C₄ = 14. 24 = 4! counts insertion orders, several of which produce the same tree."},
    {q: "Which insertion order of 10..70 (step 10) gives a BST of height 2?", o: ["10 20 30 40 50 60 70", "40 20 60 10 30 50 70", "40 10 20 30 50 60 70", "70 60 50 40 30 20 10"], a: 1, w: "Middle first, then middles of the halves gives a perfect tree. The first and last are skewed (height 6); the third puts 10-20-30 in a chain."}
  ],
  exam: [
    {q: 'Construct a binary search tree by inserting the following keys in order: 50, 70, 60, 20, 90, 10, 40, 100, 30, 65. Show the tree after each insertion and write its inorder, preorder and postorder traversals. (10 marks)', m: 10, ans: String.raw`<ol><li>50 → root.</li><li>70 &gt; 50 → right of 50.</li><li>60: &gt; 50, &lt; 70 → left of 70.</li><li>20 &lt; 50 → left of 50.</li><li>90: &gt; 50, &gt; 70 → right of 70.</li><li>10: &lt; 50, &lt; 20 → left of 20.</li><li>40: &lt; 50, &gt; 20 → right of 20.</li><li>100: &gt; 50, &gt; 70, &gt; 90 → right of 90.</li><li>30: &lt; 50, &gt; 20, &lt; 40 → left of 40.</li><li>65: &gt; 50, &lt; 70, &gt; 60 → right of 60.</li></ol>
<svg viewBox="0 0 844 230" class="fig" role="img" aria-label="after 50, 70, 60, 20: tree, preorder 50 20 70 60; after 90, 10, 40: tree, preorder 50 20 10 40 70 60 90; final: tree, preorder 50 20 10 40 30 70 60 65 90 100" style="max-width:844px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="32.6" x2="30.2" y2="59.4"/><line x1="67.9" y1="29.1" x2="112.1" y2="62.9"/><line x1="115.8" y1="84.6" x2="98.2" y2="111.4"/></g><circle cx="22" cy="72" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="76">20</text><circle cx="56" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="56" y="24">50</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">60</text><circle cx="124" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="76">70</text><text x="73" y="224" font-size="11" class="t-acc">after 50, 70, 60, 20</text></g><line x1="154" y1="107" x2="184" y2="107" class="s-acc" stroke-width="1.6"/><polygon points="190,107 183,103 183,111" class="d-acc"/><g transform="translate(196,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/><line x1="200.2" y1="84.6" x2="217.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">10</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">20</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">40</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">50</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">60</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">70</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">90</text><text x="124" y="224" font-size="11" class="t-acc">after 90, 10, 40</text></g><line x1="452" y1="107" x2="482" y2="107" class="s-acc" stroke-width="1.6"/><polygon points="488,107 481,103 481,111" class="d-acc"/><g transform="translate(494,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="67.9" y1="81.1" x2="112.1" y2="114.9"/><line x1="115.8" y1="136.6" x2="98.2" y2="163.4"/><line x1="144.6" y1="26.8" x2="69.4" y2="65.2"/><line x1="171.4" y1="26.8" x2="246.6" y2="65.2"/><line x1="200.2" y1="136.6" x2="217.8" y2="163.4"/><line x1="248.1" y1="81.1" x2="203.9" y2="114.9"/><line x1="268.2" y1="84.6" x2="285.8" y2="111.4"/><line x1="302.2" y1="136.6" x2="319.8" y2="163.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">10</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">20</text><circle cx="90" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="180">30</text><circle cx="124" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="128">40</text><circle cx="158" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="158" y="24">50</text><circle cx="192" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="128">60</text><circle cx="226" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="180">65</text><circle cx="260" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="76">70</text><circle cx="294" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="294" y="128">90</text><circle cx="328" cy="176" r="15" class="s-green f-green" stroke-width="1.6"/><text x="328" y="180" font-size="11" class="t-acc">100</text><text x="175" y="224" font-size="11" class="t-acc">final</text></g></svg>
<ul><li>Inorder: 10 20 30 40 50 60 65 70 90 100 (sorted)</li>
<li>Preorder: 50 20 10 40 30 70 60 65 90 100</li>
<li>Postorder: 10 30 40 20 65 60 100 90 70 50</li></ul>
<p>Height 3; min 10 (leftmost), max 100 (rightmost).</p>`},
    {q: 'Write C functions to (a) insert a key into a BST, (b) search for a key (iteratively), and (c) find the minimum and maximum keys. State the time complexity of each. (10 marks)', m: 10, ans: String.raw`<pre><code>struct node {
    int data;
    struct node *left, *right;
};

struct node *getnode(int x) {
    struct node *p = (struct node *) malloc(sizeof(struct node));
    if (p == NULL) { printf("OVERFLOW\n"); exit(1); }
    p-&gt;data = x;
    p-&gt;left = p-&gt;right = NULL;
    return p;
}

struct node *insert(struct node *root, int x) {
    if (root == NULL) return getnode(x);          /* empty spot found */
    if (x &lt; root-&gt;data)
        root-&gt;left = insert(root-&gt;left, x);
    else if (x &gt; root-&gt;data)
        root-&gt;right = insert(root-&gt;right, x);
    /* x == root-&gt;data: duplicate, ignore */
    return root;
}

struct node *search_iter(struct node *root, int key) {
    while (root != NULL &amp;&amp; root-&gt;data != key)
        root = (key &lt; root-&gt;data) ? root-&gt;left : root-&gt;right;
    return root;                     /* NULL = not found */
}

struct node *find_min(struct node *root) {    /* leftmost node */
    if (root == NULL) return NULL;
    while (root-&gt;left != NULL) root = root-&gt;left;
    return root;
}

struct node *find_max(struct node *root) {    /* rightmost node */
    if (root == NULL) return NULL;
    while (root-&gt;right != NULL) root = root-&gt;right;
    return root;
}</code></pre>
<p>All four follow one root-to-leaf path: $O(h)$ time, which is $O(\log n)$ for a balanced tree and $O(n)$ for a skewed one. Recursive insert uses $O(h)$ stack space; the iterative search uses $O(1)$.</p>`},
    {q: 'What is a binary search tree? Explain with an example why the time to search a BST depends on the order in which the keys were inserted. (5 marks)', m: 5, ans: String.raw`<p>A BST is a binary tree in which every key in the left subtree of a node is smaller than the node's key and every key in the right subtree is larger, recursively; its inorder is sorted.</p>
<p>Search follows one path from the root, so it costs at most height + 1 comparisons. The height depends on the insertion order:</p>
<svg viewBox="0 0 546 386" class="fig" role="img" aria-label="order 4 2 6 1 3 5 7: tree, preorder 4 2 1 3 6 5 7; order 1 2 3 4 5 6 7: tree, preorder 1 2 3 4 5 6 7" style="max-width:546px"><g transform="translate(0,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="47.8" y1="84.6" x2="30.2" y2="111.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="112.1" y1="29.1" x2="67.9" y2="62.9"/><line x1="135.9" y1="29.1" x2="180.1" y2="62.9"/><line x1="183.8" y1="84.6" x2="166.2" y2="111.4"/><line x1="200.2" y1="84.6" x2="217.8" y2="111.4"/></g><circle cx="22" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="22" y="128">1</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">2</text><circle cx="90" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="90" y="128">3</text><circle cx="124" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="124" y="24">4</text><circle cx="158" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="158" y="128">5</text><circle cx="192" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="76">6</text><circle cx="226" cy="124" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="128">7</text><text x="124" y="380" font-size="11" class="t-acc">order 4 2 6 1 3 5 7</text></g><g transform="translate(298,0)" font-size="12" text-anchor="middle" fill="currentColor"><g class="s-gray" stroke-width="1.4"><line x1="30.2" y1="32.6" x2="47.8" y2="59.4"/><line x1="64.2" y1="84.6" x2="81.8" y2="111.4"/><line x1="98.2" y1="136.6" x2="115.8" y2="163.4"/><line x1="132.2" y1="188.6" x2="149.8" y2="215.4"/><line x1="166.2" y1="240.6" x2="183.8" y2="267.4"/><line x1="200.2" y1="292.6" x2="217.8" y2="319.4"/></g><circle cx="22" cy="20" r="15" class="s-amber f-amber" stroke-width="1.6"/><text x="22" y="24">1</text><circle cx="56" cy="72" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="56" y="76">2</text><circle cx="90" cy="124" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="90" y="128">3</text><circle cx="124" cy="176" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="124" y="180">4</text><circle cx="158" cy="228" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="158" y="232">5</text><circle cx="192" cy="280" r="15" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="284">6</text><circle cx="226" cy="332" r="15" class="s-green f-green" stroke-width="1.6"/><text x="226" y="336">7</text><text x="124" y="380" font-size="11" class="t-acc">order 1 2 3 4 5 6 7</text></g></svg>
<p>Order 4, 2, 6, 1, 3, 5, 7 gives height 2 (at most 3 comparisons); sorted order gives a right-skewed tree of height 6 (up to 7 comparisons, like a linked list). In general search is $O(\log n)$ for balanced trees and $O(n)$ in the worst case, which is why self-balancing trees such as AVL trees are used.</p>`},
{q: "Construct a BST by inserting 45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81 (class-slide data). Show the comparison path of every key, draw the final tree and give its preorder, postorder and level order. (10 marks)", m: 10, ans: "<ol><li>Insert <b>45</b>: the tree is empty, so 45 becomes the root.</li><li>Insert <b>39</b>: &lt; 45 (go left). The link is NULL, so 39 becomes the <b>left child of 45</b>.</li><li>Insert <b>56</b>: &gt; 45 (go right). The link is NULL, so 56 becomes the <b>right child of 45</b>.</li><li>Insert <b>12</b>: &lt; 45 (go left), &lt; 39 (go left). The link is NULL, so 12 becomes the <b>left child of 39</b>.</li><li>Insert <b>34</b>: &lt; 45 (go left), &lt; 39 (go left), &gt; 12 (go right). The link is NULL, so 34 becomes the <b>right child of 12</b>.</li><li>Insert <b>78</b>: &gt; 45 (go right), &gt; 56 (go right). The link is NULL, so 78 becomes the <b>right child of 56</b>.</li><li>Insert <b>32</b>: &lt; 45 (go left), &lt; 39 (go left), &gt; 12 (go right), &lt; 34 (go left). The link is NULL, so 32 becomes the <b>left child of 34</b>.</li><li>Insert <b>10</b>: &lt; 45 (go left), &lt; 39 (go left), &lt; 12 (go left). The link is NULL, so 10 becomes the <b>left child of 12</b>.</li><li>Insert <b>89</b>: &gt; 45 (go right), &gt; 56 (go right), &gt; 78 (go right). The link is NULL, so 89 becomes the <b>right child of 78</b>.</li><li>Insert <b>54</b>: &gt; 45 (go right), &lt; 56 (go left). The link is NULL, so 54 becomes the <b>left child of 56</b>.</li><li>Insert <b>67</b>: &gt; 45 (go right), &gt; 56 (go right), &lt; 78 (go left). The link is NULL, so 67 becomes the <b>left child of 78</b>.</li><li>Insert <b>81</b>: &gt; 45 (go right), &gt; 56 (go right), &gt; 78 (go right), &lt; 89 (go left). The link is NULL, so 81 becomes the <b>left child of 89</b>.</li></ol><svg viewBox=\"0 0 416 262\" class=\"fig\" role=\"img\" aria-label=\"BST built from 45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81\" style=\"max-width:416px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(0,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"46.6\" y1=\"135.4\" x2=\"29.4\" y2=\"160.6\"/><line x1=\"67.1\" y1=\"131.9\" x2=\"110.9\" y2=\"164.1\"/><line x1=\"114.6\" y1=\"185.4\" x2=\"97.4\" y2=\"210.6\"/><line x1=\"143.5\" y1=\"79.6\" x2=\"68.5\" y2=\"116.4\"/><line x1=\"182.6\" y1=\"35.4\" x2=\"165.4\" y2=\"60.6\"/><line x1=\"203.1\" y1=\"31.9\" x2=\"246.9\" y2=\"64.1\"/><line x1=\"250.6\" y1=\"85.4\" x2=\"233.4\" y2=\"110.6\"/><line x1=\"271.1\" y1=\"81.9\" x2=\"314.9\" y2=\"114.1\"/><line x1=\"318.6\" y1=\"135.4\" x2=\"301.4\" y2=\"160.6\"/><line x1=\"339.1\" y1=\"131.9\" x2=\"382.9\" y2=\"164.1\"/><line x1=\"386.6\" y1=\"185.4\" x2=\"369.4\" y2=\"210.6\"/></g><circle cx=\"21\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"21\" y=\"177\">10</text><circle cx=\"55\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"55\" y=\"127\">12</text><circle cx=\"89\" cy=\"223\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"89\" y=\"227\">32</text><circle cx=\"123\" cy=\"173\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"123\" y=\"177\">34</text><circle cx=\"157\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"157\" y=\"77\">39</text><circle cx=\"191\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"191\" y=\"27\">45</text><circle cx=\"225\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"225\" y=\"127\">54</text><circle cx=\"259\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"259\" y=\"77\">56</text><circle cx=\"293\" cy=\"173\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"293\" y=\"177\">67</text><circle cx=\"327\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"327\" y=\"127\">78</text><circle cx=\"361\" cy=\"223\" r=\"15\" class=\"s-purple f-purple\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><text x=\"361\" y=\"227\">81</text><circle cx=\"395\" cy=\"173\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"395\" y=\"177\">89</text><text x=\"208\" y=\"257\" font-size=\"11\" class=\"t-acc\">the class-slide BST (dashed = last key inserted, 81)</text></g></g></svg><p>Inorder (check) 10 12 32 34 39 45 54 56 67 78 81 89.<br>Preorder 45 39 12 10 34 32 56 54 78 67 89 81.<br>Postorder 10 32 34 12 39 54 67 81 89 78 56 45.<br>Level order 45 39 56 12 54 78 10 34 67 89 32 81.</p><p>Marking: insertions 6 (half a mark per key), tree 1, three traversals 3.</p>"},
    {q: "Define the inorder successor of a node in a BST and give an O(h) method to find it. Find the successors of 34, 39, 56 and 89 in the slide BST. (5 marks)", m: 5, ans: "<p><b>Definition and method (3 marks).</b> The successor of x is the smallest key greater than x, i.e. the next key in the inorder. If x has a right subtree, it is the leftmost node of that subtree. Otherwise, walk down from the root towards x and remember the last node where you went <b>left</b>; that node is the successor. Both follow one root-to-leaf path: $O(h)$.</p><p><b>Answers (2 marks).</b> 34 → 39, 39 → 45, 56 → 67, 89 → none (it is the maximum).</p>"},
    {q: "Write C functions to find the height of a BST (as in the class slides) and the total number of nodes, and a search function that also reports the number of comparisons. Show the output for the slide data. (6 marks)", m: 6, ans: "<pre><code>struct node { int data; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int x) {\n    if (t == NULL) {\n        t = malloc(sizeof *t);\n        t-&gt;data = x; t-&gt;left = t-&gt;right = NULL;\n    } else if (x &lt; t-&gt;data) t-&gt;left = insert(t-&gt;left, x);\n    else                    t-&gt;right = insert(t-&gt;right, x);\n    return t;\n}\n\nint height_nodes(struct node *t) {        /* slide version: NULL -&gt; 0 */\n    int l, r;\n    if (t == NULL) return 0;\n    l = height_nodes(t-&gt;left); r = height_nodes(t-&gt;right);\n    return 1 + (l &gt; r ? l : r);\n}\n\nint total_nodes(struct node *t) {\n    return t == NULL ? 0 : total_nodes(t-&gt;left) + total_nodes(t-&gt;right) + 1;\n}\n\nint search_count(struct node *t, int key, int *cmp) {   /* 1 = found */\n    *cmp = 0;\n    while (t != NULL) {\n        (*cmp)++;\n        if (key == t-&gt;data) return 1;\n        t = key &lt; t-&gt;data ? t-&gt;left : t-&gt;right;\n    }\n    return 0;\n}\n\nint main(void) {\n    int a[] = {45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81}, i, c, keys[] = {67, 40, 81};\n    struct node *root = NULL;\n    for (i = 0; i &lt; 12; i++) root = insert(root, a[i]);\n    printf(\"nodes = %d, height (in nodes) = %d, height (in edges) = %d\\n\",\n           total_nodes(root), height_nodes(root), height_nodes(root) - 1);\n    for (i = 0; i &lt; 3; i++) {\n        int found = search_count(root, keys[i], &amp;c);\n        printf(\"search %d: %s after %d comparisons\\n\", keys[i], found ? \"found\" : \"not found\", c);\n    }\n    return 0;\n}</code></pre><p>Output:</p><pre><code>nodes = 12, height (in nodes) = 5, height (in edges) = 4\nsearch 67: found after 4 comparisons\nsearch 40: not found after 2 comparisons\nsearch 81: found after 5 comparisons</code></pre><p>Marking: height 2 (state the convention: NULL returns 0, so height is counted in nodes), count 1, search with counter 2, output 1.</p>"},
    {q: "The keys 10, 20, 30, 40, 50, 60, 70 are inserted into an empty BST (a) in ascending order, (b) in the order 40, 20, 60, 10, 30, 50, 70. Draw both trees, give their heights, and the average number of comparisons for a successful search in each. (5 marks)", m: 5, ans: "<svg viewBox=\"0 0 470 362\" class=\"fig\" role=\"img\" aria-label=\"skewed BST of 10 to 70 and the perfect BST with root 40\" style=\"max-width:470px\"><g font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\"><g transform=\"translate(0,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"28.7\" y1=\"35.9\" x2=\"43.3\" y2=\"60.1\"/><line x1=\"58.7\" y1=\"85.9\" x2=\"73.3\" y2=\"110.1\"/><line x1=\"88.7\" y1=\"135.9\" x2=\"103.3\" y2=\"160.1\"/><line x1=\"118.7\" y1=\"185.9\" x2=\"133.3\" y2=\"210.1\"/><line x1=\"148.7\" y1=\"235.9\" x2=\"163.3\" y2=\"260.1\"/><line x1=\"178.7\" y1=\"285.9\" x2=\"193.3\" y2=\"310.1\"/></g><circle cx=\"21\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"21\" y=\"27\">10</text><circle cx=\"51\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"51\" y=\"77\">20</text><circle cx=\"81\" cy=\"123\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"81\" y=\"127\">30</text><circle cx=\"111\" cy=\"173\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"111\" y=\"177\">40</text><circle cx=\"141\" cy=\"223\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"141\" y=\"227\">50</text><circle cx=\"171\" cy=\"273\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"171\" y=\"277\">60</text><circle cx=\"201\" cy=\"323\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"201\" y=\"327\">70</text><text x=\"111\" y=\"357\" font-size=\"11\" class=\"t-acc\">(a) ascending: height 6</text></g><g transform=\"translate(248,0)\"><g class=\"s-gray\" stroke-width=\"1.4\"><line x1=\"43.3\" y1=\"85.9\" x2=\"28.7\" y2=\"110.1\"/><line x1=\"58.7\" y1=\"85.9\" x2=\"73.3\" y2=\"110.1\"/><line x1=\"99.5\" y1=\"32.6\" x2=\"62.5\" y2=\"63.4\"/><line x1=\"122.5\" y1=\"32.6\" x2=\"159.5\" y2=\"63.4\"/><line x1=\"163.3\" y1=\"85.9\" x2=\"148.7\" y2=\"110.1\"/><line x1=\"178.7\" y1=\"85.9\" x2=\"193.3\" y2=\"110.1\"/></g><circle cx=\"21\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"21\" y=\"127\">10</text><circle cx=\"51\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"51\" y=\"77\">20</text><circle cx=\"81\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"81\" y=\"127\">30</text><circle cx=\"111\" cy=\"23\" r=\"15\" class=\"s-amber f-amber\" stroke-width=\"1.6\"/><text x=\"111\" y=\"27\">40</text><circle cx=\"141\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"141\" y=\"127\">50</text><circle cx=\"171\" cy=\"73\" r=\"15\" class=\"s-blue f-blue\" stroke-width=\"1.6\"/><text x=\"171\" y=\"77\">60</text><circle cx=\"201\" cy=\"123\" r=\"15\" class=\"s-green f-green\" stroke-width=\"1.6\"/><text x=\"201\" y=\"127\">70</text><text x=\"111\" y=\"357\" font-size=\"11\" class=\"t-acc\">(b) balanced: height 2</text></g></g></svg><p>(a) Key at depth $d$ needs $d + 1$ comparisons: average $(1 + 2 + \\dots + 7)/7 = 28/7 = 4$. (b) Depths 0, 1, 1, 2, 2, 2, 2: comparisons $1 + 2 \\cdot 2 + 4 \\cdot 3 = 17$, average $17/7 \\approx 2.43$.</p><p>Marking: trees 2, heights 1, averages 2.</p>"}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  function esc(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function drawTree(t, mark, ann, label) {
    var list = [], idx = 0, maxd = 0, s = [], R = 15, DX = 34, DY = 52, top = 26;
    function lay(n, d) { if (!n) return; lay(n.l, d + 1); n.px = idx++; n.pd = d; if (d > maxd) maxd = d; list.push(n); lay(n.r, d + 1); }
    lay(t, 0);
    if (!list.length) return '<p>(empty tree: ROOT = NULL)</p>';
    var W = 44 + (idx - 1) * DX + (ann ? 16 : 0), H = top + maxd * DY + 26;
    function X(n) { return 22 + n.px * DX; }
    function Y(n) { return top + n.pd * DY; }
    function f(v) { return (Math.round(v * 10) / 10).toString(); }
    list.forEach(function (n) {
      [n.l, n.r].forEach(function (k) {
        if (!k) return;
        var x1 = X(n), y1 = Y(n), x2 = X(k), y2 = Y(k), dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
        s.push('<line x1="' + f(x1 + dx / L * R) + '" y1="' + f(y1 + dy / L * R) + '" x2="' + f(x2 - dx / L * R) + '" y2="' + f(y2 - dy / L * R) + '" class="s-gray" stroke-width="1.4"/>');
      });
    });
    list.forEach(function (n) {
      var m = mark ? mark(n) : '', x = X(n), y = Y(n), a = ann ? ann(n) : '', v = String(n.v);
      s.push('<circle cx="' + x + '" cy="' + y + '" r="' + R + '" class="' + ({cur: 's-amber f-amber', done: 's-green f-green', 'new': 's-purple f-purple', two: 's-red f-red'}[m] || 's-blue f-blue') + '" stroke-width="' + (m === 'cur' ? 2.5 : 1.6) + '"' + (m === 'new' ? ' stroke-dasharray="4 3"' : '') + '/>');
      if (m === 'cur' || m === 'two') s.push('<circle cx="' + x + '" cy="' + y + '" r="' + (R - 3) + '" fill="none" class="' + (m === 'cur' ? 's-amber' : 's-red') + '"/>');
      s.push('<text x="' + x + '" y="' + (y + 4) + '" fill="currentColor" font-size="' + (v.length > 3 ? 9 : (v.length > 2 ? 11 : 12)) + '" text-anchor="middle">' + esc(v) + '</text>');
      if (a !== '' && a !== undefined && a !== null) s.push('<text x="' + (x + R - 1) + '" y="' + (y - R + 1) + '" font-size="10" class="t-purple">' + esc(a) + '</text>');
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="fig" role="img" aria-label="' + esc(label || 'binary tree') + '" style="max-width:' + W + 'px">' + s.join('') + '</svg>';
  }
  var T = null, nid = 0, frames = [], fi = 0;
  function clone(n) { return n ? {v: n.v, l: clone(n.l), r: clone(n.r), id: n.id} : null; }
  function F(cur, msg, nw) { frames.push({t: clone(T), cur: cur, nw: nw, msg: msg}); }
  function inord(n, a) { if (n) { inord(n.l, a); a.push(n.v); inord(n.r, a); } return a; }
  function pre(n, a) { if (n) { a.push(n.v); pre(n.l, a); pre(n.r, a); } return a; }
  function count(n) { return n ? 1 + count(n.l) + count(n.r) : 0; }
  function height(n) { return n ? 1 + Math.max(height(n.l), height(n.r)) : -1; }
  function num(k) { var v = Number(q(k).value); return (q(k).value.trim() === '' || isNaN(v)) ? null : v; }
  function insert(x, quiet) {
    var p = T, n;
    if (!quiet) frames = [];
    if (count(T) >= 25) { if (!quiet) F(-1, 'The visualiser holds at most 25 nodes. Press Reset.'); return; }
    if (!T) { T = {v: x, l: null, r: null, id: nid++}; if (!quiet) F(T.id, 'Tree was empty (ROOT = NULL): ' + x + ' becomes the root.', T.id); return; }
    while (true) {
      if (!quiet) F(p.id, 'Compare ' + x + ' with ' + p.v + ': ' + (x < p.v ? x + ' < ' + p.v + ', go LEFT.' : (x > p.v ? x + ' > ' + p.v + ', go RIGHT.' : 'equal, so ' + x + ' is a duplicate and is not inserted.')));
      if (x === p.v) return;
      if (x < p.v) { if (!p.l) { n = p.l = {v: x, l: null, r: null, id: nid++}; break; } p = p.l; }
      else { if (!p.r) { n = p.r = {v: x, l: null, r: null, id: nid++}; break; } p = p.r; }
    }
    if (!quiet) F(n.id, 'That link is NULL, so ' + x + ' is attached as the ' + (p.l === n ? 'LEFT' : 'RIGHT') + ' child of ' + p.v + '.', n.id);
  }
  function search(x) {
    var p = T, steps = 0;
    frames = [];
    while (p) {
      steps++;
      if (x === p.v) { F(p.id, 'Compare ' + x + ' with ' + p.v + ': equal. FOUND after ' + steps + ' comparison' + (steps > 1 ? 's' : '') + '.'); return; }
      F(p.id, 'Compare ' + x + ' with ' + p.v + ': go ' + (x < p.v ? 'LEFT' : 'RIGHT') + '.');
      p = x < p.v ? p.l : p.r;
    }
    F(-1, 'Reached a NULL link: ' + x + ' is NOT in the tree (' + steps + ' comparisons).');
  }
  function extreme(right) {
    var p = T;
    frames = [];
    if (!p) { F(-1, 'Tree is empty.'); return; }
    while (true) {
      if ((right ? p.r : p.l)) { F(p.id, 'At ' + p.v + ': it has a ' + (right ? 'right' : 'left') + ' child, keep going ' + (right ? 'right' : 'left') + '.'); p = right ? p.r : p.l; }
      else { F(p.id, p.v + ' has no ' + (right ? 'right' : 'left') + ' child, so it is the ' + (right ? 'MAXIMUM' : 'MINIMUM') + '.'); return; }
    }
  }
  function kth(k) {
    var c = 0, found = null;
    frames = [];
    if (k < 1 || k > count(T) || k !== Math.floor(k)) { F(-1, 'k must be a whole number from 1 to ' + count(T) + '.'); return; }
    (function rec(n) {
      if (!n || found) return;
      rec(n.l);
      if (found) return;
      c++;
      F(n.id, 'Inorder visit ' + n.v + ': count = ' + c + (c === k ? ' = k, so the ' + k + ordinal(k) + ' smallest is ' + n.v + '.' : '.'));
      if (c === k) { found = n; return; }
      rec(n.r);
    })(T);
  }
  function ordinal(k) { var t = k % 100; if (t > 10 && t < 14) return 'th'; return ['th', 'st', 'nd', 'rd'][k % 10] || 'th'; }
  function del(x) {
    var p = T, par = null, s, sp, child, kase;
    frames = [];
    while (p && p.v !== x) {
      F(p.id, 'Search: compare ' + x + ' with ' + p.v + ', go ' + (x < p.v ? 'LEFT' : 'RIGHT') + '.');
      par = p; p = x < p.v ? p.l : p.r;
    }
    if (!p) { F(-1, x + ' is not in the tree; nothing deleted.'); return; }
    function relink(parent, old, nw) { if (!parent) T = nw; else if (parent.l === old) parent.l = nw; else parent.r = nw; }
    if (p.l && p.r) {
      F(p.id, 'Found ' + x + '. It has TWO children: case 3. Find its inorder successor = smallest key in its right subtree.');
      sp = p; s = p.r;
      F(s.id, 'Go right once, to ' + s.v + '.');
      while (s.l) { sp = s; s = s.l; F(s.id, 'Then left as far as possible: ' + s.v + '.'); }
      F(s.id, 'Inorder successor = ' + s.v + '. Copy ' + s.v + ' into the node of ' + x + ', then delete the old ' + s.v + ' (it has no left child, so it is case 1 or 2).');
      p.v = s.v;
      relink(sp, s, s.r);
      F(p.id, 'Done: ' + x + ' replaced by its successor ' + p.v + '; the successor’s old node is removed' + (s.r ? ' and its right child ' + s.r.v + ' moves up.' : '.'));
      return;
    }
    child = p.l || p.r;
    kase = child ? 'ONE child (' + child.v + '): case 2. Link the parent' + (par ? ' ' + par.v : ' (ROOT)') + ' directly to ' + child.v + '.' : 'NO children (leaf): case 1. Set the parent’s link' + (par ? ' (' + par.v + ')' : ' (ROOT)') + ' to NULL.';
    F(p.id, 'Found ' + x + '. It has ' + kase);
    relink(par, p, child);
    F(child ? child.id : -1, 'Deleted ' + x + '.');
  }
  function show() {
    var f = frames[fi], li, ol, i, ino = inord(f.t, []);
    q('pic').innerHTML = drawTree(f.t, function (n) { return n.id === f.nw ? 'new' : (n.id === f.cur ? 'cur' : ''); }, null, 'binary search tree') +
      '<p>Inorder (always sorted): ' + (ino.length ? ino.join(' ') : 'empty') + '<br>Preorder: ' + (ino.length ? pre(f.t, []).join(' ') : 'empty') + '<br>Nodes = ' + ino.length + ', height = ' + height(f.t) + '</p>';
    ol = document.createElement('ol');
    for (i = 0; i <= fi; i++) { li = document.createElement('li'); li.textContent = frames[i].msg; ol.appendChild(li); }
    q('log').innerHTML = ''; q('log').appendChild(ol);
    q('cnt').textContent = frames.length > 1 ? 'Step ' + (fi + 1) + ' of ' + frames.length : '';
  }
  function go(fn) { return function () { var v = num('val'); if (v === null && fn !== extreme) { frames = [{t: clone(T), cur: -1, msg: 'Type a number first.'}]; fi = 0; show(); return; } fn(v); if (!frames.length) F(-1, 'Nothing to do.'); fi = 0; show(); }; }
  q('ins').addEventListener('click', go(function (v) { insert(v, false); }));
  q('del').addEventListener('click', go(del));
  q('sr').addEventListener('click', go(search));
  q('mn').addEventListener('click', function () { extreme(false); fi = 0; show(); });
  q('mx').addEventListener('click', function () { extreme(true); fi = 0; show(); });
  q('kt').addEventListener('click', function () { var k = num('k'); kth(k === null ? 0 : k); fi = 0; show(); });
  q('bl').addEventListener('click', function () {
    var a = q('list').value.split(/[\s,]+/).filter(function (x) { return x !== ''; }).map(Number), bad = a.some(isNaN);
    T = null; frames = [];
    if (bad || !a.length) { F(-1, 'Type numbers separated by spaces.'); fi = 0; show(); return; }
    a.forEach(function (x) { insert(x, true); F(-1, 'Insert ' + x + '.'); });
    fi = 0; show();
  });
  q('rs').addEventListener('click', function () { T = null; frames = []; F(-1, 'Tree cleared.'); fi = 0; show(); });
  q('nx').addEventListener('click', function () { if (fi < frames.length - 1) fi++; show(); });
  q('all').addEventListener('click', function () { fi = frames.length - 1; show(); });
  [45, 15, 79, 90, 10, 55, 12, 20, 50].forEach(function (x) { insert(x, true); });
  F(-1, 'Starting tree: 45, 15, 79, 90, 10, 55, 12, 20, 50 inserted in that order.');
  show();
})(root); }
});
