COURSE.lessons.push({
  id: "m2-1",
  mod: 2,
  title: "Pointers: addresses, & and *, pointer to pointer",
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A pointer is a variable that stores a memory address. Almost everything in Module 2 (arrays, functions, dynamic memory, structures, files) is built on two operators: <code>&amp;</code> (address of) and <code>*</code> (value at address).</p>
<div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Address</b>: the number of a byte in memory. Every variable starts at some address.</li>
<li><b>Pointer</b>: a variable whose value is an address. Its type says what kind of object lives at that address (<code>int *</code>, <code>char *</code>, ...).</li>
<li><b>Address-of operator</b> <code>&amp;</code>: <code>&amp;x</code> gives the address of x.</li>
<li><b>Indirection (dereference) operator</b> <code>*</code>: <code>*p</code> is the object stored at the address held in p. It can be read and written.</li>
</ul></div>
<div class="box formula"><p class="t">Rules to memorise</p>
<ul>
<li><code>type *name;</code> declares a pointer; <code>name = &amp;var;</code> initialises it.</li>
<li>If <code>p = &amp;x</code> then <code>*p</code> is <code>x</code>, <code>*&amp;x</code> is <code>x</code> and <code>&amp;*p</code> is <code>p</code>.</li>
<li>If <code>pp = &amp;p</code> then <code>*pp</code> is <code>p</code> and <code>**pp</code> is <code>x</code>: one <code>*</code> per level.</li>
<li><code>sizeof</code> of any data pointer is 8 on 64-bit gcc; <code>sizeof(*p)</code> is the size of the pointed-to type.</li>
</ul></div>

<h2>1. Memory, addresses and pointers</h2>
<p>Memory is a long row of bytes, each with a numeric address. <code>int x = 10;</code> reserves 4 bytes, say starting at address 1000, and stores 10 there. The expression <code>&amp;x</code> gives 1000.</p>
<svg viewBox="0 0 440 130" class="fig" role="img" aria-label="Pointer chain: x at address 1000 holds 10; p at 2000 holds 1000; pp at 3000 holds 2000">
  <rect x="20" y="40" width="90" height="36" rx="5" class="s-green f-green" stroke-width="2"/>
  <rect x="170" y="40" width="90" height="36" rx="5" class="s-blue f-blue" stroke-width="2"/>
  <rect x="320" y="40" width="90" height="36" rx="5" class="s-purple f-purple" stroke-width="2"/>
  <path d="M320 58 H268" class="s-purple" stroke-width="2" fill="none"/><path d="M272 52 L262 58 L272 64 Z" class="d-purple"/>
  <path d="M170 58 H118" class="s-blue" stroke-width="2" fill="none"/><path d="M122 52 L112 58 L122 64 Z" class="d-blue"/>
  <g font-size="12">
    <text x="65" y="63" text-anchor="middle" class="t-green">10</text><text x="215" y="63" text-anchor="middle" class="t-blue">1000</text><text x="365" y="63" text-anchor="middle" class="t-purple">2000</text>
    <text x="65" y="30" text-anchor="middle" class="t-green">x (int)</text><text x="215" y="30" text-anchor="middle" class="t-blue">p (int *)</text><text x="365" y="30" text-anchor="middle" class="t-purple">pp (int **)</text>
    <text x="65" y="96" text-anchor="middle" class="t-mute">addr 1000</text><text x="215" y="96" text-anchor="middle" class="t-mute">addr 2000</text><text x="365" y="96" text-anchor="middle" class="t-mute">addr 3000</text>
    <text x="220" y="122" text-anchor="middle" class="t-acc">*p is x,  **pp is x,  *pp is p</text>
  </g>
</svg>
<div class="box"><p class="t">Declaring and using a pointer</p>
<pre><code>int x = 10;
int *p;        /* p can hold the address of an int */
p = &amp;x;        /* p now points to x */
printf("%d", *p);   /* 10: value at the address in p */
*p = 20;       /* changes x to 20 */</code></pre>
<ul>
<li>In a declaration, <code>*</code> means "is a pointer". In an expression, <code>*p</code> means "the object p points to" (dereference / indirection).</li>
<li><code>&amp;</code> and <code>*</code> cancel: <code>*&amp;x</code> is x, and <code>&amp;*p</code> is p.</li>
<li><code>int *p, q;</code> declares one pointer p and one ordinary int q.</li>
<li>Print an address with <code>%p</code>: <code>printf("%p", (void *)p);</code>. Actual addresses change from run to run.</li>
</ul></div>
<div class="box"><p class="t">Size of a pointer</p>
<p>Every data pointer has the same size on a machine: 8 bytes on 64-bit gcc (4 on 32-bit), whatever type it points to. The pointed-to type matters for two things only: how many bytes <code>*p</code> reads, and how far <code>p + 1</code> moves.</p></div>
<h3>What the pointed-to type really decides</h3>
<p>Memory is just bytes. The pointer type tells the compiler how many bytes to read at that address and how to interpret them. Below, an <code>int</code> occupies 4 bytes (1000 to 1003). An <code>int *</code> reads all four; a <code>char *</code> pointed at the same address reads only the first byte.</p>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Bytes 1000 to 1003 hold int n; an int pointer covers all four bytes, a char pointer covers only byte 1000; a pointer variable at 1008 occupies 8 bytes and holds 1000">
  <g font-size="11">
    <rect x="20" y="40" width="44" height="34" class="s-green f-green" stroke-width="1.5"/><rect x="64" y="40" width="44" height="34" class="s-green f-green" stroke-width="1.5"/><rect x="108" y="40" width="44" height="34" class="s-green f-green" stroke-width="1.5"/><rect x="152" y="40" width="44" height="34" class="s-green f-green" stroke-width="1.5"/>
    <rect x="196" y="40" width="44" height="34" class="s-gray f-gray" stroke-width="1"/>
    <rect x="240" y="40" width="200" height="34" class="s-blue f-blue" stroke-width="1.5"/>
    <text x="42" y="61" text-anchor="middle" class="t-green">44</text><text x="86" y="61" text-anchor="middle" class="t-green">43</text><text x="130" y="61" text-anchor="middle" class="t-green">42</text><text x="174" y="61" text-anchor="middle" class="t-green">41</text>
    <text x="218" y="61" text-anchor="middle" class="t-mute">pad</text><text x="340" y="61" text-anchor="middle" class="t-blue">p = 1000 (8 bytes)</text>
    <text x="42" y="88" text-anchor="middle" class="t-mute">1000</text><text x="86" y="88" text-anchor="middle" class="t-mute">1001</text><text x="130" y="88" text-anchor="middle" class="t-mute">1002</text><text x="174" y="88" text-anchor="middle" class="t-mute">1003</text><text x="340" y="88" text-anchor="middle" class="t-mute">1008 ... 1015</text>
    <text x="108" y="30" text-anchor="middle" class="t-green">int n = 0x41424344</text>
    <path d="M20 104 H196" class="s-purple" stroke-width="3"/><text x="108" y="120" text-anchor="middle" class="t-purple">*(int *)p reads 4 bytes</text>
    <path d="M20 132 H64" class="s-amber" stroke-width="3"/><text x="70" y="137" class="t-amber">*(char *)p reads 1 byte: 0x44 = 'D'</text>
  </g>
</svg>
<div class="wex"><p class="lab">Worked example: one address, two pointer types</p>
<p class="q">On a little-endian PC (all Intel/AMD machines) predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int n = 0x41424344;            /* bytes 44 43 42 41 on little-endian x86 */
    char *cp = (char *)&amp;n;
    printf("%c%c%c%c\n", cp[0], cp[1], cp[2], cp[3]);
    printf("%d\n", *cp);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>0x41424344 is stored lowest byte first: 0x44, 0x43, 0x42, 0x41 at addresses +0 to +3.</li>
<li><code>cp[0]</code> to <code>cp[3]</code> read one byte each: 'D', 'C', 'B', 'A' (ASCII 68, 67, 66, 65).</li>
<li><code>*cp</code> printed with <code>%d</code> is the first byte, 0x44 = 68.</li></ol>
<p class="ans">Output (gcc, x86-64):</p>
<pre><code>DCBA
68</code></pre>
</div>

<h2>2. Special pointers</h2>
<div class="tw"><table>
<tr><th>Name</th><th class="l">Meaning</th><th class="l">Example</th></tr>
<tr><td>NULL pointer</td><td class="l">points nowhere; safe to test, never dereference</td><td class="l"><code>int *p = NULL; if (p != NULL) ...</code></td></tr>
<tr><td>Wild pointer</td><td class="l">uninitialised pointer holding a garbage address</td><td class="l"><code>int *p; *p = 5;</code> (undefined behaviour)</td></tr>
<tr><td>Dangling pointer</td><td class="l">points to memory that no longer exists (freed, or a finished function's local)</td><td class="l">see lessons m2-3 and m2-4</td></tr>
<tr><td>void pointer</td><td class="l">generic pointer; holds any data address; must be cast before dereferencing; no arithmetic in standard C</td><td class="l"><code>void *vp = &amp;x; *(int *)vp</code></td></tr>
<tr><td>Pointer to pointer</td><td class="l">stores the address of a pointer</td><td class="l"><code>int **pp = &amp;p;</code></td></tr>
</table></div>
<div class="tw"><table>
<tr><th>Declaration</th><th class="l">Can change the value pointed to?</th><th class="l">Can point somewhere else?</th></tr>
<tr><td><code>const int *p</code> (same as <code>int const *p</code>)</td><td class="l">No</td><td class="l">Yes</td></tr>
<tr><td><code>int *const p = &amp;x;</code></td><td class="l">Yes</td><td class="l">No</td></tr>
<tr><td><code>const int *const p = &amp;x;</code></td><td class="l">No</td><td class="l">No</td></tr>
</table></div>
<div class="cards">
<div class="card2 green"><b>NULL pointer</b>Deliberately points nowhere. Test it with <code>if (p == NULL)</code>. Safe to hold, never safe to dereference.</div>
<div class="card2 red"><b>Wild pointer</b>Declared but never given an address. Fix: initialise every pointer, even if only to NULL.</div>
<div class="card2 amber"><b>Dangling pointer</b>Held a valid address once, but that memory was freed or went out of scope. Fix: set to NULL after <code>free</code>; never return a local's address.</div>
<div class="card2 purple"><b>void pointer</b>Generic address with no type. Cast before <code>*</code>: <code>*(int *)vp</code>. Used by <code>malloc</code>, <code>qsort</code>.</div>
</div>
<div class="tw"><table>
<tr><th>Line</th><th><code>const int *p</code></th><th><code>int *const p = &amp;x</code></th><th><code>const int *const p = &amp;x</code></th></tr>
<tr><td><code>*p = 5;</code></td><td class="r">error</td><td class="g">OK</td><td class="r">error</td></tr>
<tr><td><code>p = &amp;y;</code></td><td class="g">OK</td><td class="r">error</td><td class="r">error</td></tr>
<tr><td><code>printf("%d", *p);</code></td><td class="g">OK</td><td class="g">OK</td><td class="g">OK</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip: reading const declarations</p>
<p>Read right to left from the name: <code>int *const p</code> is "p is a const pointer to int" (the pointer is frozen); <code>const int *p</code> is "p is a pointer to const int" (the value is frozen). If <code>const</code> is left of the <code>*</code>, the value is protected; right of the <code>*</code>, the pointer is protected.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int x = 10;
    int *p = &amp;x;
    int **pp = &amp;p;
    printf("x = %d, *p = %d, **pp = %d\n", x, *p, **pp);
    *p = 20;
    printf("after *p = 20: x = %d\n", x);
    **pp = 30;
    printf("after **pp = 30: x = %d\n", x);
    printf("p == &amp;x is %d, *pp == p is %d\n", p == &amp;x, *pp == p);
    printf("sizeof(p) = %zu, sizeof(*p) = %zu\n", sizeof(p), sizeof(*p));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>p holds &amp;x and pp holds &amp;p, so <code>*p</code> and <code>**pp</code> both reach x: all three print 10.</li>
<li>Writing through <code>*p</code> or <code>**pp</code> writes into x itself: 20, then 30.</li>
<li>Comparisons are true (1).</li>
<li>p is a pointer: 8 bytes. <code>*p</code> is an int: 4 bytes.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>x = 10, *p = 10, **pp = 10
after *p = 20: x = 20
after **pp = 30: x = 30
p == &amp;x is 1, *pp == p is 1
sizeof(p) = 8, sizeof(*p) = 4</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Given <code>int a = 5, *p = &amp;a, **q = &amp;p;</code> with a at address 1000, p at 2000 and q at 3000, find the value of: a, &amp;a, p, *p, &amp;p, q, *q, **q, &amp;q, *&amp;a.</p>
<p class="sol">Solution</p>
<ol>
<li>a = 5, &amp;a = 1000.</li>
<li>p stores &amp;a, so p = 1000 and *p = value at 1000 = 5. &amp;p = 2000.</li>
<li>q stores &amp;p, so q = 2000; *q = value at 2000 = 1000; **q = value at 1000 = 5. &amp;q = 3000.</li>
<li>*&amp;a = a = 5.</li>
</ol>
<p class="ans">Answer: 5, 1000, 1000, 5, 2000, 2000, 1000, 5, 3000, 5.</p>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Use a void pointer to print an int, a float and a char, check a NULL pointer, and print pointer sizes.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int i = 65;
    float f = 2.5f;
    char c = 'Z';
    void *vp;
    int *np = NULL;
    vp = &amp;i;
    printf("%d\n", *(int *)vp);
    vp = &amp;f;
    printf("%.1f\n", *(float *)vp);
    vp = &amp;c;
    printf("%c\n", *(char *)vp);
    if (np == NULL)
        printf("np points nowhere\n");
    printf("%zu %zu %zu\n", sizeof(int *), sizeof(char *), sizeof(double *));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>A void pointer has no type information, so we must cast it to the right pointer type before using <code>*</code>.</li>
<li>Reading the int through <code>(int *)</code> gives 65; the float through <code>(float *)</code> gives 2.5; the char gives Z.</li>
<li>All data pointers are 8 bytes on 64-bit gcc.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>65
2.5
Z
np points nowhere
8 8 8</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">The slides introduce <code>&amp;</code> and <code>*</code> with two programs: a char pointer printed with <code>%d</code>, and <code>y = *p + 1</code>. Predict both outputs.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char x, y;
    char *p;
    x = 'c';
    p = &amp;x;      /* p holds the address of x */
    y = *p;      /* y gets the value at that address */
    printf("Value of x=%d\n", x);       /* %d prints the ASCII code */
    printf("pointer value=%d\n", y);
    printf("as characters: %c %c\n", x, y);
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int x, y;
    int *p;
    x = 10;
    p = &amp;x;
    printf("Value of x=%d\n", x);
    printf("Pointer=%d\n", *p);
    y = *p + 1;               /* reads x, adds 1; x itself is unchanged */
    printf("Value of y=%d\n", y);
    printf("Pointer=%d\n", *p);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>p = &amp;x</code> stores the address of x; <code>y = *p</code> copies the value stored there, 'c'.</li>
<li>Printed with <code>%d</code>, a char shows its ASCII code: 'c' = 99, so both lines print 99.</li>
<li>In the second program <code>*p + 1</code> is <code>(*p) + 1</code> = 10 + 1 = 11: it reads x but does not change it, so <code>*p</code> is still 10 afterwards. (To change x you would write <code>*p = *p + 1</code>.)</li>
</ol>
<p class="ans">Output (two programs):</p>
<pre><code>Value of x=99
pointer value=99
as characters: c c</code></pre><pre><code>Value of x=10
Pointer=10
Value of y=11
Pointer=10</code></pre></div>
<div class="box warn"><p class="t">Common mistakes</p><div class="wex"><p class="lab">Worked example 5: tracing pointer assignments</p>
<p class="q">Trace the program and predict its output. Click through the steps.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a = 5, b = 8;
    int *p = &amp;a, *q = &amp;b;
    *p = *p + *q;      /* step 1 */
    p = q;             /* step 2 */
    *p = *p * 2;       /* step 3 */
    q = &amp;a;            /* step 4 */
    printf("%d %d %d %d\n", a, b, *p, *q);
    return 0;
}</code></pre>
<div class="steps">
<div class="st">Start: a = 5, b = 8, p points to a, q points to b.</div>
<div class="st">Step 1: <code>*p = *p + *q</code> reads a (5) and b (8) and writes 13 into a. Now a = 13, b = 8.</div>
<div class="st">Step 2: <code>p = q</code> copies the address in q into p. No data changes; p now points to b.</div>
<div class="st">Step 3: <code>*p = *p * 2</code> works on b now: b = 8 * 2 = 16.</div>
<div class="st">Step 4: <code>q = &amp;a</code>: q now points to a. So *p is b = 16 and *q is a = 13.</div>
<div class="st">Print a, b, *p, *q: 13 16 16 13.</div>
</div>
<p class="ans">Output:</p>
<pre><code>13 16 16 13</code></pre>
</div>
<div class="box warn"><p class="t">Key distinction</p><p><code>p = q</code> changes <b>where p points</b>. <code>*p = *q</code> changes <b>the data</b> p points to. Most trace questions test exactly this difference.</p></div>

<div class="wex"><p class="lab">Worked example 6: reading input through pointers</p>
<p class="q">Read three integers using only pointers, print the largest, the sum and the average, then set the largest to 0 through a pointer. Input: <code>4 9 2</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a, b, c;
    int *pa = &amp;a, *pb = &amp;b, *pc = &amp;c;
    int *big;
    scanf("%d %d %d", pa, pb, pc);      /* no &amp; : pa already holds an address */
    big = pa;
    if (*pb &gt; *big) big = pb;
    if (*pc &gt; *big) big = pc;
    printf("Largest = %d\n", *big);
    printf("Sum = %d, Average = %.2f\n", *pa + *pb + *pc, (*pa + *pb + *pc) / 3.0);
    *big = 0;                           /* writes into a, b or c */
    printf("After *big = 0: %d %d %d\n", a, b, c);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li><code>scanf</code> needs addresses; <code>pa</code> already holds <code>&amp;a</code>, so no <code>&amp;</code> is written.</li>
<li><code>big</code> is moved to whichever pointer currently refers to the largest value: it ends pointing to b (9).</li>
<li><code>*big = 0</code> writes into b, so b becomes 0.</li></ol>
<p class="ans">Output:</p>
<pre><code>Largest = 9
Sum = 15, Average = 5.00
After *big = 0: 4 0 2</code></pre>
</div>

<div class="box exam"><p class="t">Asked in CAT-1 A1 Chennai 2026, Q5(a) (5 marks)</p>
<p>The paper declares <code>char *q;</code> and calls <code>scanf("%s", (q + j))</code> without giving q any memory: a <b>wild pointer</b>. Say this first, then give the output assuming q points to a buffer, as below.</p></div>
<div class="wex"><p class="lab">Worked example 7: overlapping strings in one buffer (CAT-1 style)</p>
<p class="q">With q pointing to a 100-byte buffer, predict the output for the input <code>mouse track virtual</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char buf[100];
    char *q = buf;          /* the fix: q must point to real memory */
    int j;
    for (j = 0; j &lt; 3; j++)
        scanf("%s", q + j);
    for (j = 0; j &lt; 3; j++)
        printf("%c", *(q + j));
    printf("\n");
    for (j = 0; j &lt; 3; j++)
        printf("%s\n", q + j);
    return 0;
}</code></pre>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Buffer after three scanf calls: each word is written one position further right and overwrites the previous one, leaving m t v i r t u a l">
  <g font-size="12">
    <text x="10" y="30" class="t-mute">j=0</text><text x="10" y="70" class="t-mute">j=1</text><text x="10" y="110" class="t-mute">j=2</text>
    <g class="t-blue"><text x="62" y="30">m</text><text x="92" y="30">o</text><text x="122" y="30">u</text><text x="152" y="30">s</text><text x="182" y="30">e</text><text x="208" y="30">\0</text></g>
    <g class="t-green"><text x="62" y="70">m</text><text x="92" y="70">t</text><text x="122" y="70">r</text><text x="152" y="70">a</text><text x="182" y="70">c</text><text x="212" y="70">k</text><text x="238" y="70">\0</text></g>
    <g class="t-purple"><text x="62" y="110">m</text><text x="92" y="110">t</text><text x="122" y="110">v</text><text x="152" y="110">i</text><text x="182" y="110">r</text><text x="212" y="110">t</text><text x="242" y="110">u</text><text x="272" y="110">a</text><text x="302" y="110">l</text><text x="328" y="110">\0</text></g>
    <rect x="55" y="96" width="24" height="20" class="s-amber" fill="none" stroke-width="2"/><rect x="85" y="96" width="24" height="20" class="s-amber" fill="none" stroke-width="2"/><rect x="115" y="96" width="24" height="20" class="s-amber" fill="none" stroke-width="2"/>
    <text x="60" y="140" class="t-amber">first three bytes q[0], q[1], q[2] = m, t, v</text>
    <text x="62" y="12" class="t-mute">q+0</text><text x="92" y="12" class="t-mute">q+1</text><text x="122" y="12" class="t-mute">q+2</text>
  </g>
</svg>
<div class="steps">
<div class="st">j = 0: "mouse" is written from q[0]: m o u s e \0.</div>
<div class="st">j = 1: "track" is written from q[1], overwriting o u s e: the buffer is m t r a c k \0.</div>
<div class="st">j = 2: "virtual" is written from q[2]: m t v i r t u a l \0.</div>
<div class="st">Second loop prints one character at q[0], q[1], q[2]: m, t, v.</div>
<div class="st">Third loop prints the strings starting at q+0, q+1, q+2: "mtvirtual", "tvirtual", "virtual".</div>
</div>
<p class="ans">Output:</p>
<pre><code>mtv
mtvirtual
tvirtual
virtual</code></pre>
</div>

<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. int x = 7, y = 3; int *p = &amp;x, **pp = &amp;p; What do the two printf lines print?</button><div hidden>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int x = 7, y = 3;
    int *p = &amp;x, **pp = &amp;p;
    printf("%d\n", **pp + *p);
    *pp = &amp;y;            /* changes p itself: p now points to y */
    **pp += 10;          /* y = 13 */
    printf("%d %d %d\n", x, y, *p);
    return 0;
}</code></pre>
<p>Line 1: <code>**pp + *p</code> = 7 + 7 = 14. Then <code>*pp = &amp;y</code> changes p itself to point to y, and <code>**pp += 10</code> makes y = 13. x is untouched.</p>
<pre><code>14
7 13 13</code></pre>
</div></div>
<div class="reveal"><button type="button" class="btn">Q2. For double *p and char *cp on 64-bit gcc, what are sizeof(p), sizeof(*p), sizeof(cp), sizeof(*cp)?</button><div hidden>
<pre><code>8 8
8 1</code></pre>
<p>Both pointers are 8 bytes. <code>*p</code> is a double (8) and <code>*cp</code> is a char (1).</p>
</div></div>

<ul>
<li>Using a pointer before giving it an address (wild pointer): <code>int *p; *p = 10;</code></li>
<li>Assigning a value instead of an address: <code>int *p = x;</code> (should be <code>&amp;x</code>).</li>
<li>Mixing types: <code>float f; int *p = &amp;f;</code> reads the float's bits as an int.</li>
<li>Thinking <code>int *p, q;</code> makes two pointers.</li>
<li>Dereferencing NULL or a void pointer directly.</li>
<li>Writing <code>scanf("%d", &amp;p)</code> when p is already a pointer: it stores the number into the pointer itself.</li>
<li>Printing a pointer with <code>%d</code> (it may be 8 bytes); use <code>%p</code> with a <code>(void *)</code> cast.</li>
<li>Confusing <code>p = q</code> (re-aim the pointer) with <code>*p = *q</code> (copy the data).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">What does <code>&amp;x</code> give?</div><div class="bk">The address of x (where x starts in memory).</div></div>
<div class="flip"><div class="fr">What does <code>*p</code> mean in an expression?</div><div class="bk">The object at the address stored in p; it can be read or assigned.</div></div>
<div class="flip"><div class="fr">If pp = &amp;p and p = &amp;x, what is **pp?</div><div class="bk">x itself (two levels of indirection).</div></div>
<div class="flip"><div class="fr">sizeof(char *) on 64-bit gcc?</div><div class="bk">8 bytes, like every data pointer.</div></div>
<div class="flip"><div class="fr">Wild vs dangling pointer?</div><div class="bk">Wild: never initialised. Dangling: pointed to memory that was later freed or went out of scope.</div></div>
<div class="flip"><div class="fr"><code>const int *p</code> vs <code>int *const p</code>?</div><div class="bk">First: value is read-only, pointer can move. Second: pointer is fixed, value can change.</div></div>
<div class="flip"><div class="fr">Why cast a void pointer before *?</div><div class="bk">The compiler needs a type to know how many bytes to read and how to interpret them.</div></div>
<div class="flip"><div class="fr">Format specifier for an address?</div><div class="bk"><code>%p</code>, with the argument cast to <code>(void *)</code>.</div></div>
</div>`,
  quiz: [
    {q: String.raw`After <code>int *p, q;</code>, what are the types of p and q?`, o: [String.raw`Both int *`, String.raw`p is int *, q is int`, String.raw`Both int`, String.raw`p is int, q is int *`], a: 1, w: String.raw`The * belongs to each declarator separately, so only p is a pointer.`},
    {q: String.raw`What is <code>sizeof(char *)</code> on 64-bit gcc?`, o: [String.raw`1`, String.raw`2`, String.raw`4`, String.raw`8`], a: 3, w: String.raw`All data pointers are 8 bytes on a 64-bit system; the pointed-to type does not matter.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int x = 5, *p = &amp;x;
    *p = *p * 2 + 1;
    printf("%d %d", x, *&amp;x);
    return 0;
}</code></pre>`, o: [String.raw`5 5`, String.raw`11 11`, String.raw`11 5`, String.raw`10 11`], a: 1, w: String.raw`*p is x, so x becomes 5*2 + 1 = 11; *&amp;x is x.`},
    {q: String.raw`What is a wild pointer?`, o: [String.raw`A pointer set to NULL`, String.raw`A pointer that has not been initialised`, String.raw`A pointer to a pointer`, String.raw`A void pointer`], a: 1, w: String.raw`An uninitialised pointer holds a garbage address; using it is undefined behaviour.`},
    {q: String.raw`With <code>const int *p = &amp;x;</code>, which statement is an error?`, o: [String.raw`p = &amp;y;`, String.raw`*p = 7;`, String.raw`printf("%d", *p);`, String.raw`p++;`], a: 1, w: String.raw`p points to a const int, so the value cannot be modified through p; p itself can move.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a = 3, b = 7;
    int *p = &amp;a, *q = &amp;b, **r = &amp;p;
    *r = q;
    **r = 9;
    printf("%d %d", a, b);
    return 0;
}</code></pre>`, o: [String.raw`9 7`, String.raw`3 9`, String.raw`3 7`, String.raw`9 9`], a: 1, w: String.raw`*r = q makes p point to b; then **r is *p, which is b, so b becomes 9.`},
    {q: String.raw`Why must a void pointer be cast before dereferencing?`, o: [String.raw`It is always NULL`, String.raw`The compiler does not know how many bytes to read or how to interpret them`, String.raw`It is read-only`, String.raw`It points only to functions`], a: 1, w: String.raw`void has no size or type, so *vp is meaningless until the pointer is given a concrete type.`},
    {q: String.raw`With <code>char x = 'c', *p = &amp;x;</code> what does <code>printf("%d", *p);</code> print?`, o: [String.raw`c`, String.raw`99`, String.raw`The address of x`, String.raw`67`], a: 1, w: String.raw`*p is the char 'c'; %d prints its ASCII code 99 ('C' would be 67).`},
    {q: String.raw`After <code>int x = 10, *p = &amp;x, y = *p + 1;</code> the values of x and y are:`, o: [String.raw`11 and 11`, String.raw`10 and 11`, String.raw`11 and 10`, String.raw`10 and 10`], a: 1, w: String.raw`*p + 1 only reads x. Nothing is assigned through p.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a = 5, b = 8;
    int *p = &amp;a, *q = &amp;b;
    *p = *p + *q;      /* step 1 */
    p = q;             /* step 2 */
    *p = *p * 2;       /* step 3 */
    q = &amp;a;            /* step 4 */
    printf("%d %d %d %d\n", a, b, *p, *q);
    return 0;
}</code></pre>`, o: [String.raw`13 16 16 13`, String.raw`13 8 13 8`, String.raw`13 16 13 16`, String.raw`5 16 16 5`], a: 0, w: String.raw`After <code>*p = *p + *q</code>, a = 13. <code>p = q</code> re-aims p at b, so <code>*p = *p * 2</code> doubles b to 16. Then q points to a. Printing a, b, *p, *q gives 13 16 16 13. Options 2 and 3 forget that p moved; option 4 forgets step 1 changed a.`},
    {q: String.raw`Given <code>int x = 7, *p = &amp;x, **pp = &amp;p;</code>, what is <code>**pp + *p</code>?`, o: [String.raw`14`, String.raw`7`, String.raw`The address of x plus 7`, String.raw`Compile error`], a: 0, w: String.raw`Both <code>**pp</code> and <code>*p</code> reach x, so the sum is 7 + 7 = 14. No address arithmetic is involved and the expression is legal.`},
    {q: String.raw`Which function creates a dangling pointer?`, o: [String.raw`<code>int *f(void) { int x = 5; return &amp;x; }</code>`, String.raw`<code>int *f(void) { static int x = 5; return &amp;x; }</code>`, String.raw`<code>int *f(int *a) { return a; }</code>`, String.raw`<code>int *f(void) { return NULL; }</code>`], a: 0, w: String.raw`A local (auto) variable dies when the function returns, so its address points to dead stack memory. A static variable lives for the whole program, returning the caller's own pointer is fine, and NULL is a valid "points nowhere" value.`},
    {q: String.raw`With <code>int x = 1, y = 2; int *const p = &amp;x;</code> which line does NOT compile?`, o: [String.raw`<code>p = &amp;y;</code>`, String.raw`<code>*p = 9;</code>`, String.raw`<code>printf("%d", *p);</code>`, String.raw`<code>x = *p + 1;</code>`], a: 0, w: String.raw`<code>int *const p</code> is a constant pointer: it must keep pointing at x. Changing the value through it (<code>*p = 9</code>) and reading it are allowed.`},
    {q: String.raw`What is the correct way to print the address stored in <code>int *p</code>?`, o: [String.raw`<code>printf("%p", (void *)p);</code>`, String.raw`<code>printf("%d", p);</code>`, String.raw`<code>printf("%p", *p);</code>`, String.raw`<code>printf("%s", p);</code>`], a: 0, w: String.raw`<code>%p</code> expects a <code>void *</code>. <code>%d</code> expects a 4-byte int while the pointer is 8 bytes, <code>*p</code> is the int value, not the address, and <code>%s</code> would treat the address as a string.`},
    {q: String.raw`What happens on <code>int *p = NULL; printf("%d", *p);</code>?`, o: [String.raw`Undefined behaviour; on Linux it usually crashes with a segmentation fault`, String.raw`It prints 0`, String.raw`It prints NULL`, String.raw`Compile error`], a: 0, w: String.raw`Dereferencing NULL is undefined behaviour. It compiles fine, does not print 0 or the word NULL, and on most systems the OS kills the program because address 0 is not mapped.`},
    {q: String.raw`<code>int a = 10; int *p; scanf("%d", &amp;p);</code> What is wrong?`, o: [String.raw`The number is stored into the pointer p itself, not into a`, String.raw`Nothing; it reads into a`, String.raw`scanf cannot read into pointers`, String.raw`p must be declared as int **`], a: 0, w: String.raw`<code>&amp;p</code> is the address of the pointer, so scanf overwrites p's bits with the number. To read into a you need <code>p = &amp;a; scanf("%d", p);</code>. Changing p's type does not fix the logic.`}
  ],
  exam: [
    {q: String.raw`What is a pointer? Explain declaration, initialisation, the address-of and indirection operators, and pointer to pointer, with a memory diagram and a program.`, m: 10, ans: String.raw`<p>A <b>pointer</b> is a variable that holds the memory address of another variable. Syntax: <code>datatype *name;</code> e.g. <code>int *p;</code>.</p>
<ul>
<li><b>Initialisation:</b> <code>p = &amp;x;</code> stores the address of x. A pointer should always be initialised, to a valid address or to NULL.</li>
<li><b>&amp; (address-of)</b> gives the address of its operand. <b>* (indirection)</b> gives the value stored at the address held by the pointer.</li>
<li><b>Pointer to pointer:</b> <code>int **pp = &amp;p;</code> holds the address of a pointer. <code>*pp</code> is p and <code>**pp</code> is x.</li>
</ul>
<p>Diagram: x (addr 1000, value 25) &larr; p (addr 2000, value 1000) &larr; pp (addr 3000, value 2000).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int x = 25;
    int *p = &amp;x;
    int **pp = &amp;p;
    printf("Value of x      = %d\n", x);
    printf("Value via *p    = %d\n", *p);
    printf("Value via **pp  = %d\n", **pp);
    **pp = 50;
    printf("x after **pp=50 = %d\n", x);
    printf("p holds address of x: %s\n", p == &amp;x ? "yes" : "no");
    printf("pp holds address of p: %s\n", pp == &amp;p ? "yes" : "no");
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>Value of x      = 25
Value via *p    = 25
Value via **pp  = 25
x after **pp=50 = 50
p holds address of x: yes
pp holds address of p: yes</code></pre>
<p>Advantages of pointers: call by reference, dynamic memory, efficient array and string handling, building linked structures.</p>`},
    {q: String.raw`Write a program using pointers to read three numbers and print the largest, the sum and the average. Do not use the variable names after reading; access them only through pointers.`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a, b, c;
    int *pa = &amp;a, *pb = &amp;b, *pc = &amp;c, *big;
    printf("Enter three numbers:\n");
    scanf("%d %d %d", pa, pb, pc);
    big = pa;
    if (*pb &gt; *big) big = pb;
    if (*pc &gt; *big) big = pc;
    printf("Largest = %d\n", *big);
    printf("Sum = %d, Average = %.2f\n", *pa + *pb + *pc, (*pa + *pb + *pc) / 3.0);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>14 31 9</code></pre>
<p>Output:</p>
<pre><code>Enter three numbers:
Largest = 31
Sum = 54, Average = 18.00</code></pre>
<p>Note that scanf receives pa, pb, pc directly (no &amp;) because they already hold addresses.</p>`},
    {q: String.raw`Explain NULL, wild, dangling and void pointers with one example each. How do you avoid each problem?`, m: 5, ans: String.raw`<ul>
<li><b>NULL pointer:</b> <code>int *p = NULL;</code> deliberately points nowhere. Always test <code>if (p != NULL)</code> before dereferencing (malloc and fopen return NULL on failure).</li>
<li><b>Wild pointer:</b> <code>int *p; *p = 3;</code> uses an uninitialised address. Avoid by initialising every pointer at declaration.</li>
<li><b>Dangling pointer:</b> points to memory that has been released, e.g. after <code>free(p);</code> or when a function returns the address of its local variable. Avoid by setting <code>p = NULL;</code> after free and never returning addresses of locals.</li>
<li><b>void pointer:</b> <code>void *vp = &amp;x;</code> generic pointer that can hold any data address (malloc returns one). Cast before use: <code>*(int *)vp</code>.</li>
</ul>`},
    {q: String.raw`Predict the output of the following program and justify each line. (5 marks)<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int x = 7, y = 3;
    int *p = &amp;x, **pp = &amp;p;
    printf("%d\n", **pp + *p);
    *pp = &amp;y;            /* changes p itself: p now points to y */
    **pp += 10;          /* y = 13 */
    printf("%d %d %d\n", x, y, *p);
    return 0;
}</code></pre>`, m: 5, ans: String.raw`<ol><li><code>**pp</code>: pp holds &amp;p, *pp is p, **pp is x = 7. <code>*p</code> is also x = 7. Sum 14. (2 marks)</li>
<li><code>*pp = &amp;y</code> assigns to p (one level down from pp), so p now points to y. (1 mark)</li>
<li><code>**pp += 10</code> now reaches y: 3 + 10 = 13. x stays 7 and *p is y = 13. (2 marks)</li></ol>
<p>Output:</p><pre><code>14
7 13 13</code></pre>`},
    {q: String.raw`Modelled on CAT-1 A1 Chennai 2026 Q5(a). A program declares <code>char *q; int j;</code>, reads three words with <code>scanf("%s", q + j)</code> for j = 0, 1, 2, prints <code>*(q + j)</code> with <code>%c</code> and then <code>q + j</code> with <code>%s</code>. (a) Identify the defect in the declaration. (b) Correct it. (c) Give the output for the input "mouse track virtual" and explain. (10 marks)`, m: 10, ans: String.raw`<p><b>(a) Defect (2 marks).</b> q is a wild pointer: it is never given memory, so scanf writes to an unknown address. This is undefined behaviour and usually crashes with a segmentation fault.</p>
<p><b>(b) Fix (2 marks).</b> Point q at real storage: <code>char buf[100]; char *q = buf;</code> or <code>char *q = malloc(100);</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char buf[100];
    char *q = buf;          /* the fix: q must point to real memory */
    int j;
    for (j = 0; j &lt; 3; j++)
        scanf("%s", q + j);
    for (j = 0; j &lt; 3; j++)
        printf("%c", *(q + j));
    printf("\n");
    for (j = 0; j &lt; 3; j++)
        printf("%s\n", q + j);
    return 0;
}</code></pre>
<p><b>(c) Output and reasoning (6 marks).</b> Each scanf starts one byte further right and overwrites the previous word: after j = 0 the buffer is "mouse", after j = 1 it is "mtrack", after j = 2 it is "mtvirtual". So q[0], q[1], q[2] are m, t, v, and the strings starting at q, q+1, q+2 are "mtvirtual", "tvirtual" and "virtual".</p>
<pre><code>mtv
mtvirtual
tvirtual
virtual</code></pre>`},
    {q: String.raw`Explain <code>const int *p</code>, <code>int *const p</code> and <code>const int *const p</code>. For each, state which of <code>*p = 5;</code> and <code>p = &amp;y;</code> compile. (5 marks)`, m: 5, ans: String.raw`<div class="tw"><table><tr><th>Declaration</th><th>Meaning</th><th><code>*p = 5;</code></th><th><code>p = &amp;y;</code></th></tr>
<tr><td><code>const int *p</code></td><td class="l">pointer to a constant int: value read-only through p</td><td class="r">error</td><td class="g">OK</td></tr>
<tr><td><code>int *const p = &amp;x</code></td><td class="l">constant pointer to int: must be initialised, cannot be re-aimed</td><td class="g">OK</td><td class="r">error</td></tr>
<tr><td><code>const int *const p = &amp;x</code></td><td class="l">constant pointer to constant int</td><td class="r">error</td><td class="r">error</td></tr></table></div>
<p>gcc reports "assignment of read-only location '*p'" for the first kind of error and "assignment of read-only variable 'p'" for the second. Use: <code>const int *</code> for function parameters that must not modify the caller's data (e.g. <code>strlen(const char *s)</code>); <code>int *const</code> when a pointer must always refer to the same object. (1 mark per correct row, 2 marks for explanation/uses)</p>`},
    {q: String.raw`For <code>double d = 1.5, *p = &amp;d; char c = 'A', *cp = &amp;c;</code> on 64-bit gcc, give <code>sizeof(p)</code>, <code>sizeof(*p)</code>, <code>sizeof(cp)</code> and <code>sizeof(*cp)</code>, and explain why the pointer sizes are equal. (2 marks)`, m: 2, ans: String.raw`<pre><code>8 8
8 1</code></pre><p>A pointer stores an address, and every address on a 64-bit machine is 8 bytes regardless of the type stored there. <code>*p</code> is a double (8 bytes) and <code>*cp</code> is a char (1 byte).</p>`}
  ]
});

COURSE.lessons.push({
  id: "m2-2",
  mod: 2,
  title: "Pointer arithmetic and pointers with arrays",
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Adding 1 to a pointer moves it to the next <i>element</i>, not the next byte. Together with the rule <code>a[i] == *(a + i)</code>, this explains how arrays, strings and 2-D arrays really work, and it powers the trickiest predict-the-output questions (<code>*p++</code> versus <code>++*p</code>).</p>

<h2>1. Pointer arithmetic</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Scaling</b>: the compiler multiplies every integer added to a pointer by the size of the pointed-to type.</li>
<li><b>Array decay</b>: in an expression, an array name is converted to a pointer to its first element (<code>a</code> becomes <code>&amp;a[0]</code>).</li>
<li><b>One-past-the-end pointer</b>: <code>a + n</code> for an n-element array. It may be formed and compared, never dereferenced.</li></ul></div>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="int array a of five elements at addresses 1000 to 1016; p, p+1, p+2 point to successive elements 4 bytes apart; p+5 is one past the end">
  <g font-size="12">
    <rect x="30" y="50" width="76" height="36" class="s-blue f-blue" stroke-width="1.5"/><rect x="106" y="50" width="76" height="36" class="s-green f-green" stroke-width="1.5"/><rect x="182" y="50" width="76" height="36" class="s-amber f-amber" stroke-width="1.5"/><rect x="258" y="50" width="76" height="36" class="s-blue f-blue" stroke-width="1.5"/><rect x="334" y="50" width="76" height="36" class="s-blue f-blue" stroke-width="1.5"/>
    <text x="68" y="73" text-anchor="middle" class="t-blue">10</text><text x="144" y="73" text-anchor="middle" class="t-green">20</text><text x="220" y="73" text-anchor="middle" class="t-amber">30</text><text x="296" y="73" text-anchor="middle" class="t-blue">40</text><text x="372" y="73" text-anchor="middle" class="t-blue">50</text>
    <text x="68" y="102" text-anchor="middle" class="t-mute">1000</text><text x="144" y="102" text-anchor="middle" class="t-mute">1004</text><text x="220" y="102" text-anchor="middle" class="t-mute">1008</text><text x="296" y="102" text-anchor="middle" class="t-mute">1012</text><text x="372" y="102" text-anchor="middle" class="t-mute">1016</text>
    <text x="68" y="40" text-anchor="middle" class="t-blue">a[0]</text><text x="144" y="40" text-anchor="middle" class="t-green">a[1]</text><text x="220" y="40" text-anchor="middle" class="t-amber">a[2]</text><text x="296" y="40" text-anchor="middle" class="t-blue">a[3]</text><text x="372" y="40" text-anchor="middle" class="t-blue">a[4]</text>
    <path d="M30 118 V128 M106 118 V128 M182 118 V128" class="s-purple" stroke-width="2"/>
    <text x="30" y="142" text-anchor="middle" class="t-purple">p</text><text x="106" y="142" text-anchor="middle" class="t-purple">p+1</text><text x="182" y="142" text-anchor="middle" class="t-purple">p+2</text>
    <path d="M410 118 V128" class="s-red" stroke-width="2"/><text x="410" y="142" text-anchor="middle" class="t-red">p+5 (end)</text>
    <text x="230" y="16" text-anchor="middle" class="t-acc">int *p = a;  each +1 moves 4 bytes = one int</text>
  </g>
</svg>
<div class="box formula"><p class="t">Rules</p>
<p>If p is of type <code>T *</code> and holds address A:</p>
<p>$$p + i \;\to\; A + i \times \text{sizeof}(T) \qquad p - i \;\to\; A - i\times\text{sizeof}(T)$$</p>
<p>$$p_2 - p_1 = \frac{A_2 - A_1}{\text{sizeof}(T)}$$</p>
<p>The difference counts elements, not bytes. Its type is <code>ptrdiff_t</code>; print it with <code>%td</code>.</p>
<ul>
<li>Allowed: pointer $\pm$ integer, <code>p++</code>, <code>p--</code>, pointer $-$ pointer (same array), comparison (<code>&lt; == !=</code>) within the same array.</li>
<li>Not allowed: pointer + pointer, pointer * or / anything, arithmetic on <code>void *</code> (standard C).</li>
</ul></div>

<h2>2. Arrays and pointers</h2>
<div class="box"><p class="t">The array-pointer identity</p>
<p>In most expressions the array name <code>a</code> becomes <code>&amp;a[0]</code>. Therefore</p>
<p>$$a[i] \equiv *(a + i) \equiv *(i + a) \equiv i[a] \qquad \&amp;a[i] \equiv a + i$$</p>
<p>Exceptions: <code>sizeof(a)</code> gives the whole array size, and <code>&amp;a</code> is a pointer to the whole array (so <code>&amp;a + 1</code> jumps past the entire array). The array name is not a variable: <code>a++</code> and <code>a = p</code> are errors.</p></div>
<div class="box"><p class="t">Decoding *, ++ combinations (postfix binds tighter than *, prefix and * go right to left)</p>
<div class="tw"><table>
<tr><th>Expression</th><th class="l">Meaning</th></tr>
<tr><td><code>*p++</code></td><td class="l">value at p, then move p to the next element (<code>*(p++)</code>)</td></tr>
<tr><td><code>*++p</code></td><td class="l">move p first, then take the value</td></tr>
<tr><td><code>++*p</code></td><td class="l">increment the value at p, result is the new value</td></tr>
<tr><td><code>(*p)++</code></td><td class="l">result is the old value at p, then the value is incremented</td></tr>
</table></div></div>

<div class="tool"><p class="tt">Pointer and array memory stepper <span>step through the code, watch values and pointers</span></p>
<div class="row"><label>Scenario <select data-x="scn"><option value="0">int array with *p++, ++*p ...</option><option value="1">reverse a string with two pointers</option></select></label>
<button class="btn" data-x="prev">Previous</button> <button class="btn" data-x="next">Next</button></div>
<div class="out" data-x="out"></div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A pointer holds address 1000. What address does <code>p + 3</code> give if p is (a) <code>char *</code> (b) <code>int *</code> (c) <code>double *</code>? If two <code>int *</code> pointers hold 1020 and 1000, what is their difference?</p>
<p class="sol">Solution</p>
<ol>
<li>(a) $1000 + 3 \times 1 = 1003$.</li>
<li>(b) $1000 + 3\times 4 = 1012$.</li>
<li>(c) $1000 + 3 \times 8 = 1024$.</li>
<li>Difference: $(1020 - 1000)/4 = 5$ elements (not 20).</li>
</ol>
<p class="ans">Answer: 1003, 1012, 1024; difference 5.</p>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict the output. (Step through this in the tool above.)</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[5] = {10, 20, 30, 40, 50};
    int *p = a;
    printf("%d ", *p++);
    printf("%d ", *++p);
    printf("%d ", ++*p);
    printf("%d ", (*p)++);
    printf("%d ", *(p + 2));
    printf("%td\n", p - a);
    printf("%d %d %d\n", a[2], 3[a], *(a + 1));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>*p++</code>: prints a[0] = 10, p moves to a[1].</li>
<li><code>*++p</code>: p moves to a[2] first, prints 30.</li>
<li><code>++*p</code>: a[2] becomes 31, prints 31.</li>
<li><code>(*p)++</code>: prints 31, then a[2] becomes 32.</li>
<li><code>*(p + 2)</code>: p is at index 2, so index 4: 50. p itself does not move.</li>
<li><code>p - a</code> $= 2$ elements.</li>
<li>a[2] = 32; <code>3[a]</code> is <code>*(3 + a)</code> = a[3] = 40; <code>*(a + 1)</code> = 20.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>10 30 31 31 50 2
32 40 20</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Traverse an array with a pointer to find the sum and print it in reverse using pointer notation only.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[] = {4, 8, 15, 16, 23, 42};
    int n = sizeof(a) / sizeof(a[0]);
    int sum = 0, i;
    int *p;
    for (p = a; p &lt; a + n; p++)
        sum += *p;
    printf("Sum = %d\n", sum);
    for (i = n - 1; i &gt;= 0; i--)
        printf("%d ", *(a + i));
    printf("\n");
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>a + n</code> points one past the last element, which is allowed as a stopping point (but must not be dereferenced).</li>
<li>Sum $= 4 + 8 + 15 + 16 + 23 + 42 = 108$.</li>
<li>For the reverse, an index is used so that no pointer ever goes before <code>a</code> (forming <code>a - 1</code> is undefined behaviour).</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Sum = 108
42 23 16 15 8 4 </code></pre>
</div>

<h2>3. Pointers and 2-D arrays</h2>
<p>For <code>int m[2][3]</code>, <code>m</code> becomes a pointer to the first row, of type <code>int (*)[3]</code>. So <code>m + 1</code> jumps one whole row (12 bytes), and</p>
<div class="box formula"><p class="t">2-D identity</p>
<p>$$m[i][j] \equiv *(m[i] + j) \equiv *(*(m + i) + j)$$</p>
<p><code>int (*rp)[3]</code> is a <b>pointer to an array of 3 ints</b> (can walk the rows). <code>int *ap[3]</code> is an <b>array of 3 pointers</b> to int. Brackets make the difference.</p></div>
<svg viewBox="0 0 470 210" class="fig" role="img" aria-label="Left: int m[2][3] stored row by row; m points to row 0, m+1 to row 1, *(m+1)+2 to m[1][2]. Right: array of pointers ap holding three separate addresses versus pointer to array rp pointing at a whole row">
  <g font-size="12">
    <text x="20" y="20" class="t-acc">int m[2][3]: rows stored one after another</text>
    <rect x="20" y="40" width="210" height="34" class="s-blue f-blue" stroke-width="1.5"/><rect x="230" y="40" width="210" height="34" class="s-green f-green" stroke-width="1.5"/>
    <path d="M90 40 V74 M160 40 V74 M300 40 V74 M370 40 V74" class="s-gray" stroke-width="1"/>
    <text x="55" y="62" text-anchor="middle" class="t-blue">1</text><text x="125" y="62" text-anchor="middle" class="t-blue">2</text><text x="195" y="62" text-anchor="middle" class="t-blue">3</text>
    <text x="265" y="62" text-anchor="middle" class="t-green">4</text><text x="335" y="62" text-anchor="middle" class="t-green">5</text><rect x="370" y="40" width="70" height="34" class="s-amber f-amber" stroke-width="2"/><text x="405" y="62" text-anchor="middle" class="t-amber">6</text>
    <text x="125" y="92" text-anchor="middle" class="t-blue">row 0 = *(m+0) (12 bytes)</text><text x="335" y="92" text-anchor="middle" class="t-green">row 1 = *(m+1)</text>
    <path d="M20 100 V110" class="s-blue" stroke-width="2"/><text x="20" y="124" class="t-blue">m</text>
    <path d="M230 100 V110" class="s-green" stroke-width="2"/><text x="230" y="124" class="t-green">m+1</text>
    <path d="M370 100 V110" class="s-amber" stroke-width="2"/><text x="350" y="124" class="t-amber">*(m+1)+2</text>
    <rect x="20" y="146" width="200" height="54" rx="6" class="s-purple f-purple" stroke-width="1.5"/>
    <text x="120" y="166" text-anchor="middle" class="t-purple">int (*rp)[3] = m;</text><text x="120" y="186" text-anchor="middle" class="t-purple">ONE pointer, steps 12 bytes</text>
    <rect x="240" y="146" width="200" height="54" rx="6" class="s-teal f-teal" stroke-width="1.5"/>
    <text x="340" y="166" text-anchor="middle" class="t-teal">int *ap[3];</text><text x="340" y="186" text-anchor="middle" class="t-teal">THREE pointers, 24 bytes</text>
  </g>
</svg>
<div class="tw"><table>
<tr><th>Feature</th><th>Array of pointers <code>int *ap[3]</code></th><th>Pointer to an array <code>int (*rp)[3]</code></th></tr>
<tr><td>What it is</td><td class="b">an array whose 3 elements are pointers</td><td class="p">one pointer to a block of 3 ints</td></tr>
<tr><td>sizeof (64-bit)</td><td class="b">3 x 8 = 24</td><td class="p">8</td></tr>
<tr><td>ap + 1 / rp + 1 moves</td><td class="b">8 bytes (next pointer)</td><td class="p">12 bytes (next row of 3 ints)</td></tr>
<tr><td>Rows can be</td><td class="g">different lengths, anywhere in memory (jagged)</td><td class="y">fixed length, contiguous</td></tr>
<tr><td>Typical use</td><td class="b">list of strings: <code>char *names[]</code></td><td class="p">walking a 2-D array, passing it to a function</td></tr>
<tr><td>Element access</td><td class="b"><code>*ap[i]</code>, <code>ap[i][j]</code> if rows exist</td><td class="p"><code>(*rp)[j]</code>, <code>rp[i][j]</code></td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip: reading the declaration</p>
<p><code>[]</code> binds tighter than <code>*</code>. In <code>int *ap[3]</code> the name first meets <code>[3]</code>: "ap is an array of 3 ... pointers to int". In <code>int (*rp)[3]</code> the brackets force <code>*</code> first: "rp is a pointer to ... an array of 3 ints". Draw the two boxes above in the answer; it is worth a mark.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int (*rp)[3] = m;
    printf("%d %d %d\n", *(*(m + 1) + 2), rp[1][0], *(m[0] + 2));
    printf("%zu %zu %zu\n", sizeof(m), sizeof(m[0]), sizeof(rp));
    printf("%td\n", (char *)(m + 1) - (char *)m);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>*(*(m + 1) + 2)</code> = m[1][2] = 6; <code>rp[1][0]</code> = m[1][0] = 4; <code>*(m[0] + 2)</code> = m[0][2] = 3.</li>
<li>sizeof(m) = 6 ints = 24; sizeof(m[0]) = one row = 12; rp is a pointer = 8.</li>
<li>m + 1 is one row further: 12 bytes.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>6 4 3
24 12 8
12</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides: array of pointers)</p>
<p class="q">Store the addresses of three separate variables in an array of pointers and print each value and address.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a = 10, b = 20, c = 30;
    int *p[3] = {&amp;a, &amp;b, &amp;c};     /* array of 3 pointers to int */
    for (int i = 0; i &lt; 3; i++)
        printf("Value of variable%d: %d\tAddress: %p\n", i + 1, *p[i], (void *) p[i]);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>int *p[3]</code> is an array of 3 elements, each an <code>int *</code> ([] binds tighter than *).</li>
<li><code>p[i]</code> is an address, <code>*p[i]</code> is the value at that address.</li>
<li>Addresses are printed with <code>%p</code> (cast to <code>void *</code>); they change from run to run, but here the three locals happened to be 4 bytes apart.</li>
</ol>
<p class="ans">Output (one run):</p>
<pre><code>Value of variable1: 10	Address: 0x7ffe2c9c0950
Value of variable2: 20	Address: 0x7ffe2c9c0954
Value of variable3: 30	Address: 0x7ffe2c9c0958</code></pre></div>
<div class="wex"><p class="lab">Worked example 6 (CAT-1 D1 2025-26, Q4b: four look-alike expressions)</p>
<p class="q">For <code>int a[5] = {10, 20, 30, 40, 50}; int *p = a;</code> find the exact output of <code>*(p + 2)</code>, <code>*(p) + 2</code>, <code>*p++</code> and <code>*p - 2</code>, printed in that order, and explain each.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[5] = {10, 20, 30, 40, 50};
    int *p = a;
    printf("*(p + 2) = %d\n", *(p + 2));
    printf("*(p) + 2 = %d\n", *(p) + 2);
    printf("*p++ = %d\n", *p++);
    printf("*p - 2 = %d\n", *p - 2);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>*(p + 2)</code>: move the pointer 2 elements ($2 \times 4$ bytes), then dereference: a[2] = 30.</li>
<li><code>*(p) + 2</code>: dereference first (a[0] = 10), then add 2 to the value: 12. p does not move.</li>
<li><code>*p++</code>: postfix ++ has higher precedence than *, so it is <code>*(p++)</code>; the old p is used, giving 10, and then p moves to a[1].</li>
<li><code>*p - 2</code>: p now points to a[1] = 20; * binds tighter than binary -, so 20 - 2 = 18. (The paper prints <code>p-2</code> with %d, a typo: that would print an address.)</li>
</ol>
<p class="ans">Output:</p>
<pre><code>*(p + 2) = 30
*(p) + 2 = 12
*p++ = 10
*p - 2 = 18</code></pre></div>
<div class="wex"><p class="lab">Worked example 7 (CAT-1 D2 2025-26, Q4b: debug the code)</p>
<p class="q">The paper gives buggy code meant to print Red/Green/Blue through an array of pointers and Cat/Dog/Cow through a pointer to an array: <code>char *names = {...}</code> (Line 1), <code>char *p[10] = arr;</code> (Line 3), <code>printf("%s", *names)</code> (Line 4) and <code>printf("%s", *p[i])</code> (Line 5). Correct each line.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char *names[] = {"Red", "Green", "Blue"};    /* Line 1: array of pointers */
    char arr[3][10] = {"Cat", "Dog", "Cow"};      /* Line 2 */
    char (*p)[10] = arr;                          /* Line 3: pointer to an array of 10 chars */
    printf("Array of Pointers Output:\n");
    for (int i = 0; i &lt; 3; i++)
        printf("%s\n", names[i]);                 /* Line 4 */
    printf("\nPointer to Array Output:\n");
    for (int i = 0; i &lt; 3; i++)
        printf("%s\n", p[i]);                     /* Line 5: p[i] is row i */
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>Line 1: an array of three strings needs an array of pointers: <code>char *names[] = {"Red", "Green", "Blue"};</code>.</li>
<li>Line 3: <code>char *p[10]</code> is an array of 10 pointers and cannot be initialised with arr. A pointer to a row of 10 chars is <code>char (*p)[10] = arr;</code>.</li>
<li>Line 4: <code>*names</code> is always "Red"; print <code>names[i]</code>.</li>
<li>Line 5: <code>*p[i]</code> is the first character of row i (a char, wrong for %s); print <code>p[i]</code>, which is row i.</li>
</ol>
<p class="ans">Corrected output:</p>
<pre><code>Array of Pointers Output:
Red
Green
Blue

Pointer to Array Output:
Cat
Dog
Cow</code></pre></div>
<div class="box warn"><p class="t">Common mistakes</p><div class="box exam"><p class="t">Asked in CAT-1 A1 Chennai 2026, Q5(b) (5 marks)</p><p>A predict-the-output question on an array of pointers <code>p[]</code> into <code>a[]</code> walked by <code>int **ptr</code> using <code>ptr++</code>, <code>*ptr++</code>, <code>*++ptr</code> and <code>++*ptr</code>. The next example uses the same mechanics with different data; the paper's own version is solved in Module 6.</p></div>
<div class="wex"><p class="lab">Worked example 8: pointer to pointer walking an array of pointers</p>
<p class="q">Predict the output. Click through the steps.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    static int a[] = {5, 10, 15, 20, 25};
    int *p[] = {a + 4, a + 3, a + 2, a + 1, a};
    int **pp = p;
    pp += 2;
    printf("%d %d %d\n", (int)(pp - p), (int)(*pp - a), **pp);
    *pp++;
    printf("%d %d %d\n", (int)(pp - p), (int)(*pp - a), **pp);
    ++*pp;
    printf("%d %d %d\n", (int)(pp - p), (int)(*pp - a), **pp);
    **pp += 100;
    printf("%d %d\n", a[2], **--pp);
    return 0;
}</code></pre>
<div class="steps">
<div class="st">Setup: p[0..4] hold a+4, a+3, a+2, a+1, a (reversed). pp = p, i.e. pp points to p[0].</div>
<div class="st"><code>pp += 2</code>: pp points to p[2]. pp - p = 2; *pp = p[2] = a+2, so *pp - a = 2; **pp = a[2] = 15. Prints <b>2 2 15</b>.</div>
<div class="st"><code>*pp++</code> is <code>*(pp++)</code>: the value is thrown away, only pp moves to p[3]. p[3] = a+1, so we print <b>3 1 10</b>.</div>
<div class="st"><code>++*pp</code> is <code>++(*pp)</code>: increments p[3] itself from a+1 to a+2. pp stays at 3. Prints <b>3 2 15</b>.</div>
<div class="st"><code>**pp += 100</code> writes through p[3] (= a+2) into a[2]: a[2] = 115.</div>
<div class="st"><code>**--pp</code>: pp goes back to p[2] (= a+2), so it reads a[2] = 115. Prints <b>115 115</b>.</div>
</div>
<p class="ans">Output:</p>
<pre><code>2 2 15
3 1 10
3 2 15
115 115</code></pre>
</div>
<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q3(a) (5 marks)</p><p>Read a 3 x 3 matrix, access its elements with a pointer and pointer arithmetic, display it and find the sum of all elements.</p></div>
<div class="wex"><p class="lab">Worked example 9: a 2-D array through a single int pointer</p>
<p class="q">Because <code>m[3][3]</code> is stored row by row in 9 consecutive ints, one <code>int *</code> can walk all of it. Input: 1 to 9.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int m[3][3], sum = 0, i;
    int *p = &amp;m[0][0];               /* the 9 ints are contiguous, row by row */
    printf("Enter 9 elements: ");
    for (i = 0; i &lt; 9; i++)
        scanf("%d", p + i);          /* p + i is the address of element i */
    printf("\nMatrix:\n");
    for (i = 0; i &lt; 9; i++) {
        printf("%4d", *(p + i));
        sum += *(p + i);
        if ((i + 1) % 3 == 0) printf("\n");   /* new line after each row */
    }
    printf("Sum = %d\n", sum);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li><code>p = &amp;m[0][0]</code> (not <code>p = m</code>, which has type <code>int (*)[3]</code> and gives a warning).</li>
<li>Element m[i][j] sits at offset <code>i*3 + j</code>, so <code>*(p + i*3 + j)</code> is the same as m[i][j]; the program simply counts 0..8.</li>
<li>Sum = 1 + 2 + ... + 9 = 45.</li></ol>
<p class="ans">Output:</p>
<pre><code>Enter 9 elements: 
Matrix:
   1   2   3
   4   5   6
   7   8   9
Sum = 45</code></pre>
</div>
<div class="wex"><p class="lab">Worked example 10: string length by pointer subtraction</p>
<p class="q">Predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char s[] = "pointer";
    char *p = s;
    while (*p != '\0')
        p++;                          /* stop on the null character */
    printf("length = %td\n", p - s);  /* elements between the two pointers */
    printf("%s %s %c\n", s + 2, s + 5, *(s + 1));
    printf("%zu %zu\n", sizeof(s), sizeof(p));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>p walks to the null character at s + 7; <code>p - s</code> = 7 characters.</li>
<li><code>s + 2</code> is the string starting at index 2: "inter"; <code>s + 5</code> gives "er"; <code>*(s + 1)</code> is 'o'.</li>
<li><code>sizeof(s)</code> is the whole array including '\0': 8. <code>sizeof(p)</code> is a pointer: 8 (the same number by coincidence).</li></ol>
<p class="ans">Output:</p>
<pre><code>length = 7
inter er o
8 8</code></pre>
</div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. int a[5]; int *p1 = &amp;a[1], *p2 = &amp;a[3]; what are p2 - p1, the byte distance, and the distance from a to &amp;a + 1?</button><div hidden>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[5] = {1, 2, 3, 4, 5};
    int *p1 = &amp;a[1], *p2 = &amp;a[3];
    printf("%td %td\n", p2 - p1, (char *)p2 - (char *)p1);
    printf("%d %d\n", p1 &lt; p2, *(p2 - 1));
    printf("%td\n", (char *)(&amp;a + 1) - (char *)a);
    return 0;
}</code></pre><pre><code>2 8
1 3
20</code></pre>
<p>p2 - p1 counts elements (2), the char casts count bytes (8). <code>&amp;a + 1</code> skips the whole 20-byte array.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. Why is p1 + p2 illegal while p2 - p1 is legal?</button><div hidden>
<p>The difference of two addresses in the same array is a meaningful count of elements. The sum of two addresses is a number that corresponds to no object at all, so C forbids it (compile error: invalid operands to binary +).</p></div></div>

<ul>
<li>Thinking <code>p + 1</code> adds one byte for an <code>int *</code>. It adds 4.</li>
<li><code>a++</code> on an array name: compile error (it is not a modifiable variable). Copy it into a pointer first.</li>
<li>Modifying a string literal: <code>char *s = "hello"; s[0] = 'H';</code> is undefined behaviour (usually a crash). Use <code>char s[] = "hello";</code> to get a modifiable copy.</li>
<li>Confusing <code>int (*p)[4]</code> (pointer to array) with <code>int *p[4]</code> (array of pointers).</li>
<li>Letting a pointer run past <code>a + n</code> or before <code>a</code>.</li>
<li>Writing <code>int *p = m;</code> for a 2-D array: m decays to <code>int (*)[cols]</code>; use <code>&amp;m[0][0]</code> or <code>m[0]</code>.</li>
<li>Expecting <code>sizeof</code> of an array parameter inside a function to give the array size: it gives the pointer size (8).</li>
<li>Reading <code>*p++</code> as "increment the value": it moves the pointer. To increment the value write <code>(*p)++</code>.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">int *p holds 1000. p + 3 = ?</div><div class="bk">1000 + 3 x 4 = 1012.</div></div>
<div class="flip"><div class="fr">a[i] in pointer form?</div><div class="bk"><code>*(a + i)</code>, also <code>i[a]</code>.</div></div>
<div class="flip"><div class="fr">m[i][j] in pointer form?</div><div class="bk"><code>*(*(m + i) + j)</code>.</div></div>
<div class="flip"><div class="fr"><code>*p++</code> vs <code>(*p)++</code></div><div class="bk">First moves the pointer (returns old value at p). Second increments the value (returns old value).</div></div>
<div class="flip"><div class="fr">p2 - p1 counts what?</div><div class="bk">Elements between them (bytes / sizeof(type)); type ptrdiff_t, print with %td.</div></div>
<div class="flip"><div class="fr"><code>int (*p)[4]</code> vs <code>int *p[4]</code></div><div class="bk">Pointer to an array of 4 ints (8 bytes) vs array of 4 int pointers (32 bytes).</div></div>
<div class="flip"><div class="fr">Can you write a++ for an array name?</div><div class="bk">No: an array name is not a modifiable lvalue. Copy it into a pointer.</div></div>
<div class="flip"><div class="fr">Invalid pointer operations?</div><div class="bk">p + q, p * k, p / k, arithmetic on void *, comparing pointers into different arrays.</div></div>
</div>`,
  quiz: [
    {q: String.raw`<code>int *p</code> holds 2000. What is <code>p + 2</code>?`, o: [String.raw`2002`, String.raw`2008`, String.raw`2004`, String.raw`2016`], a: 1, w: String.raw`Each step is sizeof(int) = 4 bytes: 2000 + 2*4 = 2008.`},
    {q: String.raw`Which expression is NOT equivalent to <code>a[i]</code>?`, o: [String.raw`*(a + i)`, String.raw`i[a]`, String.raw`*(i + a)`, String.raw`*a + i`], a: 3, w: String.raw`*a + i is a[0] + i because * binds tighter than +.`},
    {q: String.raw`Which pointer operation is INVALID in C?`, o: [String.raw`p + 3`, String.raw`p2 - p1`, String.raw`p1 + p2`, String.raw`p1 &lt; p2`], a: 2, w: String.raw`Adding two addresses has no meaning, so pointer + pointer is a compile error.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[] = {5, 10, 15, 20};
    int *p = a + 1;
    printf("%d %d", *p + 1, *(p + 1));
    return 0;
}</code></pre>`, o: [String.raw`11 15`, String.raw`15 15`, String.raw`6 10`, String.raw`11 11`], a: 0, w: String.raw`p points to 10. *p + 1 = 11; *(p + 1) is the next element, 15.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char s[] = "POINTER";
    char *p = s;
    printf("%c", *(p + 3));
    p += 2;
    printf("%c", *p++);
    printf("%s", p + 1);
    printf(" %td", p - s);
    return 0;
}</code></pre>`, o: [String.raw`NITER 3`, String.raw`NINTER 3`, String.raw`NITER 2`, String.raw`IITER 3`], a: 0, w: String.raw`Index 3 is N. p moves to index 2 (I), prints I and moves to 3. p + 1 is index 4: "TER". p - s = 3.`},
    {q: String.raw`What does <code>int (*p)[4];</code> declare?`, o: [String.raw`An array of 4 int pointers`, String.raw`A pointer to an array of 4 ints`, String.raw`A function returning int *`, String.raw`A pointer to a pointer`], a: 1, w: String.raw`The brackets bind * to p first, so p is a pointer, and what it points to is int[4].`},
    {q: String.raw`For <code>int a[10]</code>, how many bytes apart are <code>&amp;a</code> and <code>&amp;a + 1</code>?`, o: [String.raw`4`, String.raw`8`, String.raw`40`, String.raw`10`], a: 2, w: String.raw`&amp;a has type pointer to int[10], so +1 skips the whole array of 40 bytes.`},
    {q: String.raw`For <code>int a[] = {10,20,30,40,50}, *p = a;</code> what is printed by <code>printf("%d ", *p++); printf("%d", *p);</code>?`, o: [String.raw`10 10`, String.raw`11 11`, String.raw`10 20`, String.raw`20 20`], a: 2, w: String.raw`*p++ yields a[0] = 10 and then moves p to a[1], so the second print gives 20.`},
    {q: String.raw`Which declaration is a pointer to an array of 10 chars?`, o: [String.raw`char *p[10];`, String.raw`char (*p)[10];`, String.raw`char p*[10];`, String.raw`char *(p[10]);`], a: 1, w: String.raw`Brackets make p a pointer first; without them [] binds first and p is an array of 10 pointers.`},
    {q: String.raw`With the same a and p = a, the value of <code>*(p) + 2</code> is:`, o: [String.raw`30`, String.raw`12`, String.raw`10`, String.raw`An address`], a: 1, w: String.raw`Dereference first (10), then add 2.`},
    {q: String.raw`Predict the output of the first two lines.<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    static int a[] = {5, 10, 15, 20, 25};
    int *p[] = {a + 4, a + 3, a + 2, a + 1, a};
    int **pp = p;
    pp += 2;
    printf("%d %d %d\n", (int)(pp - p), (int)(*pp - a), **pp);
    *pp++;
    printf("%d %d %d\n", (int)(pp - p), (int)(*pp - a), **pp);
    ++*pp;
    printf("%d %d %d\n", (int)(pp - p), (int)(*pp - a), **pp);
    **pp += 100;
    printf("%d %d\n", a[2], **--pp);
    return 0;
}</code></pre>`, o: [String.raw`2 2 15 / 3 1 10`, String.raw`2 2 15 / 3 2 15`, String.raw`2 2 15 / 2 2 16`, String.raw`2 3 15 / 3 1 10`], a: 0, w: String.raw`<code>pp += 2</code> points to p[2] = a+2, giving 2 2 15. <code>*pp++</code> only moves pp to p[3] (= a+1): 3 1 10. Option 2 is the third line (after <code>++*pp</code>); option 3 wrongly increments a value.`},
    {q: String.raw`<code>char *s = "hello"; s[0] = 'H';</code> What happens?`, o: [String.raw`Undefined behaviour: the literal may be in read-only memory (usually a crash)`, String.raw`s becomes "Hello"`, String.raw`Compile error`, String.raw`A copy of the string is made`], a: 0, w: String.raw`s points to a string literal, which must not be modified. gcc compiles it, but on Linux the write usually causes a segmentation fault. <code>char s[] = "hello";</code> makes a modifiable copy.`},
    {q: String.raw`For <code>int a[3][4];</code> what is <code>sizeof(a[1])</code> with 4-byte ints?`, o: [String.raw`16`, String.raw`4`, String.raw`8`, String.raw`48`], a: 0, w: String.raw`<code>a[1]</code> is a whole row of 4 ints = 16 bytes. 4 is one int, 8 a pointer and 48 the whole array.`},
    {q: String.raw`<code>int m[2][3] = {{1,2,3},{4,5,6}};</code> What is <code>**(m + 1) + 1</code>?`, o: [String.raw`5`, String.raw`4`, String.raw`6`, String.raw`2`], a: 0, w: String.raw`<code>**(m + 1)</code> is m[1][0] = 4, and then 1 is added to the value: 5. <code>*(*(m + 1) + 1)</code> would also be 5 but by moving to m[1][1]; 2 would be m[0][1].`},
    {q: String.raw`For <code>int a[5]</code>, what is <code>(char *)&amp;a[3] - (char *)&amp;a[1]</code>?`, o: [String.raw`8`, String.raw`2`, String.raw`4`, String.raw`16`], a: 0, w: String.raw`Two ints apart = 8 bytes. Without the casts the difference would be 2 elements.`},
    {q: String.raw`Which line causes a compile error? <code>int a[5], *p = a;</code>`, o: [String.raw`<code>a++;</code>`, String.raw`<code>p++;</code>`, String.raw`<code>p = a + 4;</code>`, String.raw`<code>*(a + 2) = 7;</code>`], a: 0, w: String.raw`The array name is not a modifiable variable, so <code>a++</code> fails ("lvalue required as increment operand"). The pointer p can move, and <code>a + 4</code> and <code>*(a + 2)</code> only use a's value.`}
  ],
  exam: [
    {q: String.raw`Explain pointer arithmetic in C. List the valid and invalid operations with examples and write a program that demonstrates increment, decrement, addition of an integer and subtraction of two pointers.`, m: 10, ans: String.raw`<p>Pointer arithmetic is <b>scaled</b> by the size of the pointed-to type: if <code>p</code> is <code>T *</code>, <code>p + i</code> points <code>i * sizeof(T)</code> bytes further.</p>
<p><b>Valid:</b> <code>p + i</code>, <code>p - i</code>, <code>p++</code>, <code>p--</code>, <code>p += i</code>, <code>p2 - p1</code> (same array, result = number of elements), relational comparisons within the same array, comparison with NULL.</p>
<p><b>Invalid:</b> <code>p1 + p2</code>, <code>p * 2</code>, <code>p / 2</code>, <code>p % 2</code>, bitwise operations on pointers, arithmetic on <code>void *</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[6] = {11, 22, 33, 44, 55, 66};
    int *p = a, *q;
    printf("*p = %d\n", *p);
    p++;
    printf("after p++: *p = %d\n", *p);
    p = p + 3;
    printf("after p + 3: *p = %d\n", *p);
    p--;
    printf("after p--: *p = %d\n", *p);
    q = &amp;a[5];
    printf("q - p = %td elements\n", q - p);
    printf("bytes apart = %td\n", (char *)q - (char *)p);
    printf("p &lt; q is %d\n", p &lt; q);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>*p = 11
after p++: *p = 22
after p + 3: *p = 55
after p--: *p = 44
q - p = 2 elements
bytes apart = 8
p &lt; q is 1</code></pre>`},
    {q: String.raw`Explain the relationship between arrays and pointers. Write a program that reads n integers into an array and finds their sum and the largest element using only pointer notation.`, m: 10, ans: String.raw`<p>The name of an array, in an expression, is converted to the address of its first element: <code>a</code> equals <code>&amp;a[0]</code>. Subscripting is defined through pointers: <code>a[i]</code> is <code>*(a + i)</code>, and <code>&amp;a[i]</code> is <code>a + i</code>. Differences: the array name is a constant address (cannot be incremented or assigned), <code>sizeof(a)</code> gives the full array size, while a pointer is a variable of 8 bytes. When an array is passed to a function, only the pointer is passed.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[50], n, sum = 0;
    int *p, *big;
    printf("Enter n and the elements:\n");
    scanf("%d", &amp;n);
    for (p = a; p &lt; a + n; p++)
        scanf("%d", p);
    big = a;
    for (p = a; p &lt; a + n; p++)
    {
        sum += *p;
        if (*p &gt; *big)
            big = p;
    }
    printf("Sum = %d\n", sum);
    printf("Largest = %d at index %td\n", *big, big - a);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>5
17 -4 39 12 8</code></pre>
<p>Output:</p>
<pre><code>Enter n and the elements:
Sum = 72
Largest = 39 at index 2</code></pre>`},
    {q: String.raw`Write a program to reverse a string in place using two pointers, and to count its length using pointer arithmetic.`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char s[] = "Structured";
    char *end = s, *l = s, *r, t;
    while (*end != '\0')
        end++;
    printf("Length = %td\n", end - s);
    r = end - 1;
    while (l &lt; r)
    {
        t = *l;
        *l++ = *r;
        *r-- = t;
    }
    printf("Reversed = %s\n", s);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>Length = 10
Reversed = derutcurtS</code></pre>
<p><code>end - s</code> counts the elements between the start and the null character. <code>*l++ = *r</code> stores, then moves l right; <code>*r-- = t</code> stores, then moves r left; the loop stops when they meet.</p>`},
    {q: String.raw`CAT-style (asked in CAT-1 D2 2025-26, Q4a): Distinguish an array of pointers from a pointer to an array, with conceptual points and syntax.`, m: 4, ans: String.raw`<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">Array of pointers</th><th class="l">Pointer to an array</th></tr>
<tr><td class="l">Meaning</td><td class="l">An array whose elements are pointers</td><td class="l">One pointer that points to a whole array (row)</td></tr>
<tr><td class="l">Syntax</td><td class="l"><code>int *p[5];</code></td><td class="l"><code>int (*p)[5];</code></td></tr>
<tr><td class="l">Number of pointers</td><td class="l">Many (5 here)</td><td class="l">One</td></tr>
<tr><td class="l">sizeof (64-bit)</td><td class="l">5 x 8 = 40 bytes</td><td class="l">8 bytes</td></tr>
<tr><td class="l">p + 1</td><td class="l">next element of the pointer array</td><td class="l">moves by a whole row (5 ints = 20 bytes)</td></tr>
<tr><td class="l">Memory pointed to</td><td class="l">Need not be contiguous (e.g. strings of different lengths)</td><td class="l">One contiguous block</td></tr>
<tr><td class="l">Typical use</td><td class="l">List of strings, jagged arrays</td><td class="l">Traversing / passing 2-D arrays</td></tr>
<tr><td class="l">Element access</td><td class="l"><code>*p[i]</code> or <code>p[i][j]</code></td><td class="l"><code>(*p)[i]</code>, or <code>p[i][j]</code> for row i</td></tr>
</table></div>`},
    {q: String.raw`CAT-style (asked in CAT-1 D1 2025-26, Q5): Develop a C program to read a matrix and generate its transpose using pointers to arrays rather than direct array indexing. Display both matrices. Then multiply the original matrix by its transpose and display the result, clearly showing pointer-based traversal of 2-D arrays.`, m: 10, ans: String.raw`<p><b>Key expression:</b> with <code>int (*pa)[MAX] = a;</code>, <code>pa + i</code> points to row i, <code>*(pa + i) + j</code> is the address of a[i][j] and <code>*(*(pa + i) + j)</code> is its value. An $r \times c$ matrix times its $c \times r$ transpose is $r \times r$: $m_{ij} = \sum_k a_{ik} t_{kj}$.</p><pre><code>#include &lt;stdio.h&gt;
#define MAX 10
int main(void)
{
    int a[MAX][MAX], t[MAX][MAX], m[MAX][MAX];
    int r, c, i, j, k;
    int (*pa)[MAX] = a, (*pt)[MAX] = t, (*pm)[MAX] = m;  /* pointers to rows */
    printf("Enter rows and columns: ");
    scanf("%d %d", &amp;r, &amp;c);
    printf("Enter the matrix:\n");
    for (i = 0; i &lt; r; i++)
        for (j = 0; j &lt; c; j++)
            scanf("%d", *(pa + i) + j);              /* address of a[i][j] */
    for (i = 0; i &lt; r; i++)                          /* transpose: t[j][i] = a[i][j] */
        for (j = 0; j &lt; c; j++)
            *(*(pt + j) + i) = *(*(pa + i) + j);
    for (i = 0; i &lt; r; i++)                          /* m = a x t, order r x r */
        for (j = 0; j &lt; r; j++)
        {
            *(*(pm + i) + j) = 0;
            for (k = 0; k &lt; c; k++)
                *(*(pm + i) + j) += *(*(pa + i) + k) * *(*(pt + k) + j);
        }
    printf("\nOriginal (%d x %d):\n", r, c);
    for (i = 0; i &lt; r; i++, printf("\n"))
        for (j = 0; j &lt; c; j++) printf("%4d", *(*(pa + i) + j));
    printf("Transpose (%d x %d):\n", c, r);
    for (i = 0; i &lt; c; i++, printf("\n"))
        for (j = 0; j &lt; r; j++) printf("%4d", *(*(pt + i) + j));
    printf("A x A^T (%d x %d):\n", r, r);
    for (i = 0; i &lt; r; i++, printf("\n"))
        for (j = 0; j &lt; r; j++) printf("%4d", *(*(pm + i) + j));
    return 0;
}</code></pre><p>Sample run with a 2 x 3 matrix [1 2 3; 4 5 6]:</p><pre><code>Enter rows and columns: Enter the matrix:

Original (2 x 3):
   1   2   3
   4   5   6
Transpose (3 x 2):
   1   4
   2   5
   3   6
A x A^T (2 x 2):
  14  32
  32  77</code></pre><p>Check: $m_{11} = 1 + 4 + 9 = 14$, $m_{12} = 4 + 10 + 18 = 32$, $m_{22} = 16 + 25 + 36 = 77$. $A A^T$ is always symmetric.</p>`},
    {q: String.raw`Asked in FAT D1 April 2026, Q3(a). Write a C program to read a 3 x 3 matrix, access its elements using a pointer and pointer arithmetic, display the matrix and find the sum of all its elements. (5 marks)`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int m[3][3], sum = 0, i;
    int *p = &amp;m[0][0];               /* the 9 ints are contiguous, row by row */
    printf("Enter 9 elements: ");
    for (i = 0; i &lt; 9; i++)
        scanf("%d", p + i);          /* p + i is the address of element i */
    printf("\nMatrix:\n");
    for (i = 0; i &lt; 9; i++) {
        printf("%4d", *(p + i));
        sum += *(p + i);
        if ((i + 1) % 3 == 0) printf("\n");   /* new line after each row */
    }
    printf("Sum = %d\n", sum);
    return 0;
}</code></pre>
<p>Sample run (input 1 to 9):</p><pre><code>Enter 9 elements: 
Matrix:
   1   2   3
   4   5   6
   7   8   9
Sum = 45</code></pre>
<p>Marking: pointer set to the first element and justification of row-major storage (1), reading with <code>p + i</code> (1), display with <code>*(p + i)</code> and row breaks (1), sum (1), output (1). An alternative accepted method uses <code>*(*(m + i) + j)</code>.</p>`},
    {q: String.raw`Modelled on CAT-1 A1 Chennai 2026, Q5(b). Predict the output of the following program and justify every line. (5 marks)<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    static int a[] = {5, 10, 15, 20, 25};
    int *p[] = {a + 4, a + 3, a + 2, a + 1, a};
    int **pp = p;
    pp += 2;
    printf("%d %d %d\n", (int)(pp - p), (int)(*pp - a), **pp);
    *pp++;
    printf("%d %d %d\n", (int)(pp - p), (int)(*pp - a), **pp);
    ++*pp;
    printf("%d %d %d\n", (int)(pp - p), (int)(*pp - a), **pp);
    **pp += 100;
    printf("%d %d\n", a[2], **--pp);
    return 0;
}</code></pre>`, m: 5, ans: String.raw`<pre><code>2 2 15
3 1 10
3 2 15
115 115</code></pre>
<ol><li><code>pp += 2</code>: pp at p[2] = a+2. pp - p = 2, *pp - a = 2, **pp = 15.</li>
<li><code>*pp++</code> = <code>*(pp++)</code>: pp moves to p[3] = a+1: 3, 1, 10. The dereferenced value is discarded.</li>
<li><code>++*pp</code> increments the pointer stored in p[3] to a+2: 3, 2, 15.</li>
<li><code>**pp += 100</code> changes a[2] to 115; <code>**--pp</code> moves pp back to p[2] = a+2 and reads 115.</li></ol>
<p>1 mark per line plus 1 for the precedence explanation (postfix ++ binds tighter than *, prefix operators group right to left).</p>`},
    {q: String.raw`Why is the subtraction of two pointers allowed in C but their addition is not? What is the result of subtracting two <code>int *</code> pointers holding 1032 and 1000? (2 marks)`, m: 2, ans: String.raw`<p>Subtracting two pointers into the same array gives the number of elements between them, which is meaningful: (1032 - 1000) / 4 = <b>8</b> elements. Adding two addresses produces a value that corresponds to no object, so the compiler rejects it ("invalid operands to binary +").</p>`}
  ],
  init: function (root) {
    var sel = root.querySelector('[data-x="scn"]'), prev = root.querySelector('[data-x="prev"]'), next = root.querySelector('[data-x="next"]'), out = root.querySelector('[data-x="out"]');
    if (!sel || !prev || !next || !out) return;
    var S = [
      {base: 1000, w: 4, name: 'a', steps: [
        {code: 'int a[5] = {10, 20, 30, 40, 50}; int *p = a;', v: [10, 20, 30, 40, 50], p: {p: 0}, o: '', n: 'p holds 1000, the address of a[0].'},
        {code: 'printf("%d ", *p++);', v: [10, 20, 30, 40, 50], p: {p: 1}, o: '10 ', n: 'Postfix ++ binds first but uses the old p: prints *(1000) = 10, then p = 1004.'},
        {code: 'printf("%d ", *++p);', v: [10, 20, 30, 40, 50], p: {p: 2}, o: '10 30 ', n: 'p moves to 1008 first, then prints 30.'},
        {code: 'printf("%d ", ++*p);', v: [10, 20, 31, 40, 50], p: {p: 2}, o: '10 30 31 ', n: 'The value at p is incremented: a[2] = 31. p does not move.'},
        {code: 'printf("%d ", (*p)++);', v: [10, 20, 32, 40, 50], p: {p: 2}, o: '10 30 31 31 ', n: 'Prints the old value 31, then a[2] becomes 32.'},
        {code: 'printf("%d ", *(p + 2));', v: [10, 20, 32, 40, 50], p: {p: 2, 'p+2': 4}, o: '10 30 31 31 50 ', n: 'p + 2 = 1008 + 2*4 = 1016, which is a[4]. p itself stays at 1008.'},
        {code: 'printf("%td\\n", p - a);', v: [10, 20, 32, 40, 50], p: {p: 2}, o: '10 30 31 31 50 2', n: '(1008 - 1000) / 4 = 2 elements.'},
        {code: 'p = &a[4]; p -= 3;', v: [10, 20, 32, 40, 50], p: {p: 1}, o: '10 30 31 31 50 2', n: 'p = 1016, then 1016 - 3*4 = 1004, which is a[1].'},
        {code: '*p = *p + p[1];', v: [10, 52, 32, 40, 50], p: {p: 1}, o: '10 30 31 31 50 2', n: 'p[1] is *(p + 1) = a[2] = 32, so a[1] = 20 + 32 = 52.'}
      ]},
      {base: 2000, w: 1, name: 's', steps: [
        {code: 'char s[] = "CODE"; char *l = s, *r = s + 3, t;', v: ['C', 'O', 'D', 'E', '\\0'], p: {l: 0, r: 3}, o: '', n: 'l points to the first character, r to the last one before the null.'},
        {code: 'while (l < r) { t = *l; *l = *r; *r = t;', v: ['E', 'O', 'D', 'C', '\\0'], p: {l: 0, r: 3}, o: '', n: '2000 &lt; 2003, so swap s[0] and s[3].'},
        {code: '    l++; r--; }', v: ['E', 'O', 'D', 'C', '\\0'], p: {l: 1, r: 2}, o: '', n: 'char pointers move by 1 byte: l = 2001, r = 2002.'},
        {code: 'while (l < r) { t = *l; *l = *r; *r = t;', v: ['E', 'D', 'O', 'C', '\\0'], p: {l: 1, r: 2}, o: '', n: '2001 &lt; 2002, so swap s[1] and s[2].'},
        {code: '    l++; r--; }', v: ['E', 'D', 'O', 'C', '\\0'], p: {l: 2, r: 1}, o: '', n: 'Now l = 2002 and r = 2001: l &lt; r is false, the loop ends.'},
        {code: 'printf("%s\\n", s);', v: ['E', 'D', 'O', 'C', '\\0'], p: {}, o: 'EDOC', n: 'printf reads characters until the null character.'}
      ]}
    ];
    var k = 0;
    function esc(s) { return String(s).replace(/&(?!lt;|gt;|amp;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function draw() {
      var sc = S[parseInt(sel.value, 10) || 0], st = sc.steps[k];
      var h = '<p><b>Step ' + (k + 1) + ' of ' + sc.steps.length + ':</b> <code>' + esc(st.code) + '</code></p>';
      h += '<div class="tw"><table><tr><th>Address</th><th>Element</th><th>Value</th><th>Pointers here</th></tr>';
      for (var i = 0; i < st.v.length; i++) {
        var ptrs = [];
        for (var key in st.p) if (st.p[key] === i) ptrs.push('&larr; ' + esc(key));
        h += '<tr><td>' + (sc.base + i * sc.w) + '</td><td>' + sc.name + '[' + i + ']</td><td>' + esc(st.v[i]) + '</td><td>' + ptrs.join(' ') + '</td></tr>';
      }
      h += '</table></div><p>' + st.n + '</p><p><b>Output so far:</b> <code>' + (st.o ? esc(st.o) : '(nothing)') + '</code></p>';
      out.innerHTML = h;
      prev.disabled = k === 0;
      next.disabled = k === sc.steps.length - 1;
    }
    sel.addEventListener('change', function () { k = 0; draw(); });
    prev.addEventListener('click', function () { if (k > 0) { k--; draw(); } });
    next.addEventListener('click', function () { var n = S[parseInt(sel.value, 10) || 0].steps.length; if (k < n - 1) { k++; draw(); } });
    draw();
  }
});

COURSE.lessons.push({
  id: "m2-3",
  mod: 2,
  title: "Pointers with functions and function pointers",
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Passing addresses lets a function change the caller's variables and "return" several results. A pointer can also hold the address of a <i>function</i>, which lets you choose at run time which function to call: menus, callbacks and <code>qsort</code> all rely on this.</p>

<h2>1. Pointers as function parameters</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Call by value</b>: the function receives a copy of each argument; changes to the copy never reach the caller.</li>
<li><b>Call by reference (C style)</b>: the caller passes addresses (<code>&amp;x</code>); the function declares pointer parameters and changes the caller's data through <code>*</code>.</li>
<li><b>Output parameter</b>: a pointer parameter used only to send a result back.</li>
<li><b>Function pointer</b>: a variable holding the address of a function's code.</li></ul></div>
<svg viewBox="0 0 470 200" class="fig" role="img" aria-label="Call by value copies 100 and 200 into the function's own x and y; call by reference passes addresses so the function's pointers point back to main's x and y">
  <g font-size="12">
    <text x="115" y="18" text-anchor="middle" class="t-red">Call by value: swap(x, y)</text>
    <rect x="15" y="30" width="200" height="60" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="25" y="46" class="t-mute">main</text>
    <rect x="35" y="52" width="70" height="28" class="s-blue f-blue"/><text x="70" y="71" text-anchor="middle" class="t-blue">x=100</text>
    <rect x="125" y="52" width="70" height="28" class="s-blue f-blue"/><text x="160" y="71" text-anchor="middle" class="t-blue">y=200</text>
    <rect x="15" y="120" width="200" height="60" rx="6" class="s-red f-red" stroke-width="1.5"/><text x="25" y="136" class="t-red">swap (copies)</text>
    <rect x="35" y="142" width="70" height="28" class="s-red f-bg"/><text x="70" y="161" text-anchor="middle" class="t-red">x=200</text>
    <rect x="125" y="142" width="70" height="28" class="s-red f-bg"/><text x="160" y="161" text-anchor="middle" class="t-red">y=100</text>
    <text x="115" y="196" text-anchor="middle" class="t-red">copies swapped, main unchanged</text>
    <text x="355" y="18" text-anchor="middle" class="t-green">Call by reference: swap(&amp;x, &amp;y)</text>
    <rect x="255" y="30" width="200" height="60" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="265" y="46" class="t-mute">main</text>
    <rect x="275" y="52" width="70" height="28" class="s-green f-green"/><text x="310" y="71" text-anchor="middle" class="t-green">x=200</text>
    <rect x="365" y="52" width="70" height="28" class="s-green f-green"/><text x="400" y="71" text-anchor="middle" class="t-green">y=100</text>
    <rect x="255" y="120" width="200" height="60" rx="6" class="s-purple f-purple" stroke-width="1.5"/><text x="265" y="136" class="t-purple">swap (pointers)</text>
    <rect x="275" y="142" width="70" height="28" class="s-purple f-bg"/><text x="310" y="161" text-anchor="middle" class="t-purple">x=&amp;x</text>
    <rect x="365" y="142" width="70" height="28" class="s-purple f-bg"/><text x="400" y="161" text-anchor="middle" class="t-purple">y=&amp;y</text>
    <path d="M310 142 V84" class="s-purple" stroke-width="2"/><path d="M304 90 L310 80 L316 90 Z" class="d-purple"/>
    <path d="M400 142 V84" class="s-purple" stroke-width="2"/><path d="M394 90 L400 80 L406 90 Z" class="d-purple"/>
    <text x="355" y="196" text-anchor="middle" class="t-green">*x, *y are main's variables</text>
  </g>
</svg>
<ul>
<li>To let a function modify a variable, pass its address and declare the parameter as a pointer: <code>void doubleIt(int *x) { *x = *x * 2; }</code>, called as <code>doubleIt(&amp;n);</code>.</li>
<li>To return several values, pass one pointer per result (output parameters).</li>
<li>Arrays are passed as pointers: <code>int sum(int a[], int n)</code> and <code>int sum(int *a, int n)</code> are identical. Use <code>const int *a</code> when the function must not change the array. The size must be passed separately because <code>sizeof(a)</code> inside the function is just the pointer size (8).</li>
</ul>

<h2>2. Functions returning pointers</h2>
<p>Syntax: <code>int *find(int *a, int n);</code> Returning a pointer is fine when it points to something that still exists after the function ends: an element of the caller's array, a <code>static</code> variable, or memory from <code>malloc</code>. Returning the address of a <b>local</b> variable creates a <b>dangling pointer</b>, because the local is destroyed when the function returns.</p>
<pre><code>int *bad(void)
{
    int x = 10;
    return &amp;x;          /* WRONG: x dies here (gcc warns) */
}
int *good(void)
{
    static int x = 10;  /* lives for the whole program */
    return &amp;x;
}</code></pre>

<h2>3. Pointers to functions</h2>
<div class="box formula"><p class="t">Syntax</p>
<pre><code>int add(int a, int b);
int (*fp)(int, int);     /* fp: pointer to a function taking (int, int) returning int */
fp = add;                /* or fp = &amp;add; a function name decays to its address */
r = fp(2, 3);            /* or r = (*fp)(2, 3); both call add */
int (*ops[4])(int, int); /* array of 4 such pointers */</code></pre>
<p>The brackets in <code>(*fp)</code> are essential: <code>int *fp(int, int);</code> declares a <b>function returning int *</b>, not a pointer.</p></div>
<p>Uses: menu-driven programs (array of function pointers instead of a long switch), callbacks (pass a function into another function, e.g. a comparison function to <code>qsort</code>), and choosing behaviour at run time.</p>
<div class="box"><p class="t">qsort from stdlib.h</p>
<p><code>void qsort(void *base, size_t n, size_t size, int (*cmp)(const void *, const void *));</code></p>
<p>cmp must return a negative value if the first element should come first, 0 if equal, positive otherwise.</p></div>
<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="Array of function pointers ops with four slots pointing to the code of add, sub, mul and divi; ops[2](12,4) calls mul">
  <g font-size="12">
    <text x="70" y="20" text-anchor="middle" class="t-acc">int (*ops[4])(int, int)</text>
    <rect x="30" y="32" width="80" height="28" class="s-blue f-blue"/><rect x="30" y="60" width="80" height="28" class="s-blue f-blue"/><rect x="30" y="88" width="80" height="28" class="s-amber f-amber" stroke-width="2"/><rect x="30" y="116" width="80" height="28" class="s-blue f-blue"/>
    <text x="70" y="51" text-anchor="middle" class="t-blue">ops[0]</text><text x="70" y="79" text-anchor="middle" class="t-blue">ops[1]</text><text x="70" y="107" text-anchor="middle" class="t-amber">ops[2]</text><text x="70" y="135" text-anchor="middle" class="t-blue">ops[3]</text>
    <rect x="260" y="32" width="170" height="24" rx="5" class="s-green f-green"/><rect x="260" y="62" width="170" height="24" rx="5" class="s-green f-green"/><rect x="260" y="92" width="170" height="24" rx="5" class="s-amber f-amber" stroke-width="2"/><rect x="260" y="122" width="170" height="24" rx="5" class="s-green f-green"/>
    <text x="345" y="49" text-anchor="middle" class="t-green">code of add()</text><text x="345" y="79" text-anchor="middle" class="t-green">code of sub()</text><text x="345" y="109" text-anchor="middle" class="t-amber">code of mul()</text><text x="345" y="139" text-anchor="middle" class="t-green">code of divi()</text>
    <path d="M110 46 H256 M110 74 H256 M110 130 H256" class="s-gray" stroke-width="1.5"/><path d="M110 102 H256" class="s-amber" stroke-width="2.5"/>
    <text x="230" y="164" text-anchor="middle" class="t-amber">ops[2](12, 4) jumps to mul: 48</text>
  </g>
</svg>
<div class="box tip"><p class="t">Exam tip: reading function-pointer declarations</p>
<p>Start at the name and spiral out: <code>int (*fp)(int, int)</code> "fp is a pointer to a function taking (int, int) returning int". <code>int (*ops[4])(int, int)</code> "ops is an array of 4 pointers to functions ...". <code>int *f(int)</code> "f is a function taking int returning int *". Writing this sentence next to the declaration earns the definition marks.</p></div>
<div class="tw"><table>
<tr><th>Declaration</th><th>Meaning</th></tr>
<tr><td><code>int f(int);</code></td><td class="l b">function taking int, returning int</td></tr>
<tr><td><code>int *f(int);</code></td><td class="l y">function returning a pointer to int</td></tr>
<tr><td><code>int (*f)(int);</code></td><td class="l g">pointer to a function returning int</td></tr>
<tr><td><code>int (*f[3])(int);</code></td><td class="l g">array of 3 function pointers</td></tr>
<tr><td><code>int *(*f)(int);</code></td><td class="l p">pointer to a function returning int *</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write one function that returns the minimum, maximum and average of an array through pointer parameters.</p>
<pre><code>#include &lt;stdio.h&gt;
void stats(const int *a, int n, int *min, int *max, double *avg)
{
    int i, sum = 0;
    *min = *max = a[0];
    for (i = 0; i &lt; n; i++)
    {
        if (a[i] &lt; *min) *min = a[i];
        if (a[i] &gt; *max) *max = a[i];
        sum += a[i];
    }
    *avg = (double)sum / n;
}
int main(void)
{
    int a[] = {12, 5, 27, 8, 19};
    int lo, hi;
    double av;
    stats(a, 5, &amp;lo, &amp;hi, &amp;av);
    printf("min=%d max=%d avg=%.2f\n", lo, hi, av);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>The caller passes the addresses of lo, hi and av; the function writes results through them.</li>
<li>Sum $= 12 + 5 + 27 + 8 + 19 = 71$, average $= 71/5 = 14.20$.</li>
<li><code>const int *a</code> promises the array is only read.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>min=5 max=27 avg=14.20</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Write a function that returns a pointer to the largest element of an array; use it to replace that element with 0.</p>
<pre><code>#include &lt;stdio.h&gt;
int *largest(int *a, int n)
{
    int i, *big = a;
    for (i = 1; i &lt; n; i++)
        if (a[i] &gt; *big)
            big = &amp;a[i];
    return big;
}
int main(void)
{
    int a[] = {12, 5, 27, 8, 19}, i;
    int *p = largest(a, 5);
    printf("largest %d at index %td\n", *p, p - a);
    *p = 0;
    for (i = 0; i &lt; 5; i++)
        printf("%d ", a[i]);
    printf("\n");
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>The returned pointer points into main's array, which still exists, so it is safe.</li>
<li>27 is at index 2; writing <code>*p = 0</code> changes main's array.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>largest 27 at index 2
12 5 0 8 19 </code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Use a function pointer and an array of function pointers to perform four operations on 12 and 4.</p>
<pre><code>#include &lt;stdio.h&gt;
int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }
int divi(int a, int b) { return a / b; }
int main(void)
{
    int (*fp)(int, int) = add;
    int (*ops[4])(int, int) = {add, sub, mul, divi};
    const char *names[4] = {"add", "sub", "mul", "div"};
    int i;
    printf("%d %d\n", fp(12, 4), (*fp)(12, 4));
    for (i = 0; i &lt; 4; i++)
        printf("%s(12, 4) = %d\n", names[i], ops[i](12, 4));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>fp points to add; both call styles give 16.</li>
<li>ops[i] selects the function by index, replacing a switch: 16, 8, 48, 3.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>16 16
add(12, 4) = 16
sub(12, 4) = 8
mul(12, 4) = 48
div(12, 4) = 3</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Pass functions as arguments (callbacks): apply square to every element, sort in descending order with qsort, then apply negate.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int square(int x) { return x * x; }
int negate(int x) { return -x; }
void apply(int *a, int n, int (*f)(int))
{
    int i;
    for (i = 0; i &lt; n; i++)
        a[i] = f(a[i]);
}
int cmpDesc(const void *x, const void *y)
{
    return *(const int *)y - *(const int *)x;
}
void show(const int *a, int n)
{
    int i;
    for (i = 0; i &lt; n; i++)
        printf("%d ", a[i]);
    printf("\n");
}
int main(void)
{
    int a[] = {3, 1, 4, 1, 5};
    apply(a, 5, square);
    show(a, 5);
    qsort(a, 5, sizeof(int), cmpDesc);
    show(a, 5);
    apply(a, 5, negate);
    show(a, 5);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>apply does not know which operation it performs; the caller decides by passing square or negate.</li>
<li>Squares: 9 1 16 1 25. cmpDesc returns positive when x is smaller, so larger values come first: 25 16 9 1 1.</li>
<li>Negated: -25 -16 -9 -1 -1.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>9 1 16 1 25
25 16 9 1 1
-25 -16 -9 -1 -1 </code></pre>
</div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides: swap by value and by reference)</p>
<p class="q">The slides swap x = 100 and y = 200 first with <code>swap(int x, int y)</code> and then with <code>swap(int *x, int *y)</code>. Give both outputs.</p>
<pre><code>#include &lt;stdio.h&gt;               /* the slide has iostream.h: a C++ header */
void swap(int x, int y)
{
    int temp;
    temp = x;
    x = y;
    y = temp;
}
int main(void)
{
    int x = 100, y = 200;
    printf("values before swap: x=%d y=%d\n", x, y);
    swap(x, y);
    printf("values after swap:  x=%d y=%d\n", x, y);
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
void swap(int *x, int *y)
{
    int temp;
    temp = *x;
    *x = *y;
    *y = temp;
}
int main(void)
{
    int x = 100, y = 200;
    printf("values before swap: x=%d y=%d\n", x, y);
    swap(&amp;x, &amp;y);
    printf("values after swap:  x=%d y=%d\n", x, y);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>Call by value: the function receives copies; it swaps the copies, which vanish on return. main still has 100 and 200.</li>
<li>Call by reference (through pointers): main passes <code>&amp;x</code> and <code>&amp;y</code>; the function swaps <code>*x</code> and <code>*y</code>, i.e. main's own variables.</li>
<li>The slides write <code>#include&lt;iostream.h&gt;</code> above these printf programs. That is a (pre-standard) C++ header; a C program needs <code>#include &lt;stdio.h&gt;</code>.</li>
</ol>
<p class="ans">Output (by value, then by reference):</p>
<pre><code>values before swap: x=100 y=200
values after swap:  x=100 y=200</code></pre><pre><code>values before swap: x=100 y=200
values after swap:  x=200 y=100</code></pre></div>
<div class="box warn"><p class="t">Common mistakes</p><div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q2 (10 marks)</p><p>calculateTotal() by call by value returns the total of 5 monthly sales; findHighestSale() by call by reference stores the highest sale through a pointer; main reads, calls both and displays. Worked out below.</p></div>
<div class="wex"><p class="lab">Worked example 6: value and reference in one program (FAT-style)</p>
<p class="q">Write the sales program described above. Input: 1200 950.5 1800 1430 990.</p>
<pre><code>#include &lt;stdio.h&gt;
float calculateTotal(float s[], int n)          /* call by value: returns the result */
{
    float t = 0;
    for (int i = 0; i &lt; n; i++)
        t += s[i];
    return t;
}
void findHighestSale(float s[], int n, float *high)   /* call by reference */
{
    *high = s[0];
    for (int i = 1; i &lt; n; i++)
        if (s[i] &gt; *high)
            *high = s[i];             /* writes into main's variable */
}
int main(void)
{
    float sales[5], total, highest;
    printf("Enter sales for 5 months: ");
    for (int i = 0; i &lt; 5; i++)
        scanf("%f", &amp;sales[i]);
    total = calculateTotal(sales, 5);
    findHighestSale(sales, 5, &amp;highest);
    printf("\nTotal sales   = %.2f\n", total);
    printf("Highest sale  = %.2f\n", highest);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li><code>calculateTotal</code> returns its result, so main gets it by assignment: 1200 + 950.5 + 1800 + 1430 + 990 = 6370.50.</li>
<li><code>findHighestSale</code> returns nothing; main passes <code>&amp;highest</code> and the function writes 1800 into it through <code>*high</code>.</li>
<li>The array itself is always passed as a pointer (no copy), whichever method is used for the scalar results.</li></ol>
<p class="ans">Output:</p>
<pre><code>Enter sales for 5 months: 
Total sales   = 6370.50
Highest sale  = 1800.00</code></pre>
</div>
<div class="wex"><p class="lab">Worked example 7: changing the caller's pointer (pointer to pointer parameter)</p>
<p class="q">Why does <code>aimWrong</code> fail while <code>aimRight</code> works? Click through.</p>
<pre><code>#include &lt;stdio.h&gt;
int x = 10, y = 20;
void aimWrong(int *p)  { p = &amp;y; }        /* changes only the copy */
void aimRight(int **pp) { *pp = &amp;y; }     /* changes the caller's pointer */
int main(void)
{
    int *p = &amp;x;
    aimWrong(p);
    printf("%d\n", *p);
    aimRight(&amp;p);
    printf("%d\n", *p);
    return 0;
}</code></pre>
<div class="steps">
<div class="st">main: p holds &amp;x, so *p is 10.</div>
<div class="st"><code>aimWrong(p)</code> copies the address into a new local p. Setting the local p to &amp;y does nothing to main's p. main prints <b>10</b>.</div>
<div class="st"><code>aimRight(&amp;p)</code> passes the address of main's pointer, so pp has type <code>int **</code>.</div>
<div class="st"><code>*pp = &amp;y</code> writes into main's p itself. main prints <b>20</b>.</div>
<div class="st">Rule: to change a variable of type T in a function, pass a T*. For a pointer (T = int *), that means passing an int **.</div>
</div>
<p class="ans">Output:</p>
<pre><code>10
20</code></pre>
</div>
<div class="wex"><p class="lab">Worked example 8: passing a 2-D array and a callback</p>
<p class="q">(a) Find the row sums of a 2 x 3 array in a function. (b) Write <code>compute(a, b, op)</code> that calls whichever operation is passed.</p>
<pre><code>#include &lt;stdio.h&gt;
void rowSums(int (*m)[3], int rows, int *out)    /* same as int m[][3] */
{
    for (int i = 0; i &lt; rows; i++) {
        out[i] = 0;
        for (int j = 0; j &lt; 3; j++)
            out[i] += *(*(m + i) + j);
    }
}
int main(void)
{
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}}, s[2];
    rowSums(a, 2, s);
    printf("%d %d\n", s[0], s[1]);
    return 0;
}</code></pre><pre><code>6 15</code></pre>
<pre><code>#include &lt;stdio.h&gt;
int add(int a, int b) { return a + b; }
int power(int a, int b) { int r = 1; while (b-- &gt; 0) r *= a; return r; }
int compute(int a, int b, int (*op)(int, int))
{
    return op(a, b);             /* calls whichever function was passed */
}
int main(void)
{
    printf("%d %d\n", compute(2, 5, add), compute(2, 5, power));
    return 0;
}</code></pre><pre><code>7 32</code></pre>
<p class="sol">Solution</p>
<ol><li>A 2-D array parameter must give every dimension except the first: <code>int m[][3]</code> is the same as <code>int (*m)[3]</code>. Row sums 1+2+3 = 6 and 4+5+6 = 15.</li>
<li><code>compute</code> takes a function pointer <code>int (*op)(int, int)</code>; passing <code>add</code> gives 7 and <code>power</code> gives $2^5$ = 32.</li></ol>
</div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. A function swaps its two pointer parameters p and q, then does *p = *p + 1. Called as f(&amp;a, &amp;b) with a = 1, b = 5, what does main print?</button><div hidden>
<pre><code>#include &lt;stdio.h&gt;
void f(int *p, int *q)
{
    int *t = p;
    p = q;
    q = t;          /* swaps the local pointer copies only */
    *p = *p + 1;    /* p now points to b */
}
int main(void)
{
    int a = 1, b = 5;
    f(&amp;a, &amp;b);
    printf("%d %d\n", a, b);
    return 0;
}</code></pre><pre><code>1 6</code></pre>
<p>Swapping p and q swaps only the function's copies, but after the swap p holds &amp;b, so <code>*p = *p + 1</code> changes b to 6. a stays 1.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. When is it safe for a function to return a pointer?</button><div hidden>
<p>When the pointed-to object outlives the call: an element of an array passed in by the caller, a <code>static</code> or global variable, a string literal, or memory from <code>malloc</code> (which the caller must later <code>free</code>). Never a non-static local.</p></div></div>

<ul>
<li>Returning the address of a local variable (dangling pointer).</li>
<li>Writing <code>int *fp(int, int);</code> when you mean a function pointer; it declares a function.</li>
<li>Using <code>sizeof(a)/sizeof(a[0])</code> inside a function that received the array: it gives $8/4 = 2$, not the length.</li>
<li>Calling <code>swap(a, b)</code> for a function that expects <code>int *</code> parameters; pass <code>&amp;a, &amp;b</code>.</li>
<li>Assigning a function with a different signature to a function pointer.</li>
<li>Forgetting the column size in a 2-D array parameter: <code>void f(int m[][])</code> does not compile.</li>
<li>Trying to change the caller's pointer with an <code>int *</code> parameter; you need <code>int **</code>.</li>
<li>Calling a function pointer that was never assigned (wild function pointer): crash.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">How does a C function change the caller's variable?</div><div class="bk">Caller passes <code>&amp;v</code>; function takes <code>T *p</code> and writes <code>*p = ...</code>.</div></div>
<div class="flip"><div class="fr"><code>int sum(int a[], int n)</code> is the same as?</div><div class="bk"><code>int sum(int *a, int n)</code>: arrays are always passed as pointers.</div></div>
<div class="flip"><div class="fr">Pointer to a function taking (int, int) returning int?</div><div class="bk"><code>int (*fp)(int, int);</code></div></div>
<div class="flip"><div class="fr"><code>int *f(int);</code> declares?</div><div class="bk">A function returning <code>int *</code> (not a pointer).</div></div>
<div class="flip"><div class="fr">Two ways to call through fp?</div><div class="bk"><code>fp(a, b)</code> and <code>(*fp)(a, b)</code>.</div></div>
<div class="flip"><div class="fr">Why is returning &amp;local wrong?</div><div class="bk">The local dies on return: the pointer dangles.</div></div>
<div class="flip"><div class="fr">To change the caller's pointer you pass?</div><div class="bk">Its address: parameter type <code>int **</code>.</div></div>
<div class="flip"><div class="fr">qsort's comparator returns negative when?</div><div class="bk">The first argument should come before the second.</div></div>
</div>`,
  quiz: [
    {q: String.raw`Which declares a pointer to a function that takes two ints and returns an int?`, o: [String.raw`int *f(int, int);`, String.raw`int (*f)(int, int);`, String.raw`int f*(int, int);`, String.raw`(int *)f(int, int);`], a: 1, w: String.raw`The brackets make f a pointer first; then (int, int) and int describe the function it points to.`},
    {q: String.raw`What does <code>int *f(int, int);</code> declare?`, o: [String.raw`A pointer to a function`, String.raw`A function returning a pointer to int`, String.raw`An array of pointers`, String.raw`A pointer to an int array`], a: 1, w: String.raw`Without brackets, () binds first, so f is a function whose return type is int *.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int twice(int x) { return 2 * x; }
int inc(int x) { return x + 1; }
int main(void)
{
    int (*f[2])(int) = {twice, inc};
    printf("%d", f[1](f[0](5)));
    return 0;
}</code></pre>`, o: [String.raw`12`, String.raw`11`, String.raw`10`, String.raw`6`], a: 1, w: String.raw`f[0](5) = twice(5) = 10, then f[1](10) = inc(10) = 11.`},
    {q: String.raw`What is wrong with a function that returns the address of its local (non-static) variable?`, o: [String.raw`Nothing`, String.raw`The pointer is dangling after the function returns`, String.raw`It returns NULL`, String.raw`It causes a compile error always`], a: 1, w: String.raw`Locals are destroyed when the function returns, so the address points to dead memory.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
void change(int *p, int q)
{
    *p = *p + 10;
    q = q + 10;
}
int main(void)
{
    int a = 1, b = 1;
    change(&amp;a, b);
    printf("%d %d", a, b);
    return 0;
}</code></pre>`, o: [String.raw`11 11`, String.raw`11 1`, String.raw`1 11`, String.raw`1 1`], a: 1, w: String.raw`a is passed by address and changed; b is passed by value and only the copy changes.`},
    {q: String.raw`A qsort comparison function should return a negative value when:`, o: [String.raw`the two elements are equal`, String.raw`the first element should come before the second`, String.raw`the first element should come after the second`, String.raw`an error occurs`], a: 1, w: String.raw`qsort places the first argument earlier when the comparator returns a negative value.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int x = 10, y = 20;
void aimWrong(int *p)  { p = &amp;y; }        /* changes only the copy */
void aimRight(int **pp) { *pp = &amp;y; }     /* changes the caller's pointer */
int main(void)
{
    int *p = &amp;x;
    aimWrong(p);
    printf("%d\n", *p);
    aimRight(&amp;p);
    printf("%d\n", *p);
    return 0;
}</code></pre>`, o: [String.raw`10 then 20`, String.raw`20 then 20`, String.raw`10 then 10`, String.raw`20 then 10`], a: 0, w: String.raw`<code>aimWrong</code> changes only its own copy of the pointer, so main still sees x = 10. <code>aimRight</code> receives &amp;p and changes main's p to &amp;y, so it then prints 20.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
void f(int *p, int *q)
{
    int *t = p;
    p = q;
    q = t;          /* swaps the local pointer copies only */
    *p = *p + 1;    /* p now points to b */
}
int main(void)
{
    int a = 1, b = 5;
    f(&amp;a, &amp;b);
    printf("%d %d\n", a, b);
    return 0;
}</code></pre>`, o: [String.raw`1 6`, String.raw`5 1`, String.raw`2 5`, String.raw`1 5`], a: 0, w: String.raw`The local pointers are swapped (main's a and b are not), but then p holds &amp;b and <code>*p = *p + 1</code> makes b = 6. a is untouched.`},
    {q: String.raw`Which is a correct prototype for a function that receives a 2-D array of 4 columns?`, o: [String.raw`<code>void f(int m[][4], int rows);</code>`, String.raw`<code>void f(int m[][], int rows);</code>`, String.raw`<code>void f(int **m, int rows);</code> for <code>int a[3][4]</code>`, String.raw`<code>void f(int *m[4], int rows);</code>`], a: 0, w: String.raw`Only the first dimension may be omitted, so <code>int m[][4]</code> (= <code>int (*m)[4]</code>) is right. <code>int **</code> and an array of pointers have a different layout from a real 2-D array and give incompatible-pointer warnings.`},
    {q: String.raw`Inside <code>void f(int a[10])</code>, what does <code>sizeof(a)</code> give on 64-bit gcc?`, o: [String.raw`8`, String.raw`40`, String.raw`10`, String.raw`4`], a: 0, w: String.raw`The parameter is really <code>int *a</code>; the 10 is ignored. sizeof gives the pointer size, 8 (gcc even warns about this).`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int add(int a, int b) { return a + b; }
int power(int a, int b) { int r = 1; while (b-- &gt; 0) r *= a; return r; }
int compute(int a, int b, int (*op)(int, int))
{
    return op(a, b);             /* calls whichever function was passed */
}
int main(void)
{
    printf("%d %d\n", compute(2, 5, add), compute(2, 5, power));
    return 0;
}</code></pre>`, o: [String.raw`7 32`, String.raw`7 10`, String.raw`10 32`, String.raw`7 25`], a: 0, w: String.raw`compute calls the function passed in: add(2, 5) = 7 and power(2, 5) = $2^5$ = 32. 10 would be 2*5 and 25 would be $5^2$.`},
    {q: String.raw`For the CAT-style task "reverse the digits of main's number in a function without a return statement", which prototype is right?`, o: [String.raw`<code>void reverse(int *n);</code>`, String.raw`<code>int reverse(int n);</code>`, String.raw`<code>void reverse(int n);</code>`, String.raw`<code>int *reverse(void);</code>`], a: 0, w: String.raw`The function must modify main's variable directly and return nothing, so it needs the address: call by reference with <code>void reverse(int *n)</code>, called as <code>reverse(&amp;num)</code>. The other choices either return a value or cannot reach main's variable.`},
    {q: String.raw`What does <code>int *(*fp)(int);</code> declare?`, o: [String.raw`A pointer to a function taking int and returning int *`, String.raw`A function returning a pointer to a pointer`, String.raw`An array of function pointers`, String.raw`A pointer to an int pointer`], a: 0, w: String.raw`Start at fp: <code>(*fp)</code> is a pointer; <code>(int)</code> makes it a pointer to a function taking int; the leading <code>int *</code> is the return type.`},
    {q: String.raw`Spot the error: <code>void inc(int *p) { *p++; }</code> called as <code>inc(&amp;x)</code> is meant to add 1 to x.`, o: [String.raw`It moves the local pointer instead of incrementing x; write (*p)++`, String.raw`Nothing is wrong`, String.raw`It must return p`, String.raw`The parameter must be int **`], a: 0, w: String.raw`<code>*p++</code> is <code>*(p++)</code>: it reads x and moves the local p, so x is unchanged. <code>(*p)++</code> or <code>++*p</code> increments x.`}
  ],
  exam: [
    {q: String.raw`What is a pointer to a function? Explain its declaration, assignment and invocation. Write a menu-driven program that uses an array of function pointers to perform addition, subtraction, multiplication and division.`, m: 10, ans: String.raw`<p>A <b>function pointer</b> stores the address of a function's code. Declaration: <code>return_type (*name)(parameter types);</code> e.g. <code>float (*op)(float, float);</code>. Assignment: <code>op = add;</code> (the function name gives its address). Invocation: <code>op(a, b)</code> or <code>(*op)(a, b)</code>. An array <code>float (*ops[4])(float, float)</code> holds several function addresses, letting the program pick one by index instead of using switch.</p>
<pre><code>#include &lt;stdio.h&gt;
float add(float a, float b) { return a + b; }
float sub(float a, float b) { return a - b; }
float mul(float a, float b) { return a * b; }
float dvd(float a, float b) { return a / b; }
int main(void)
{
    float (*ops[4])(float, float) = {add, sub, mul, dvd};
    int ch;
    float x, y;
    printf("1.Add 2.Sub 3.Mul 4.Div\nEnter choice and two numbers:\n");
    scanf("%d %f %f", &amp;ch, &amp;x, &amp;y);
    if (ch &lt; 1 || ch &gt; 4)
        printf("Invalid choice\n");
    else if (ch == 4 &amp;&amp; y == 0)
        printf("Cannot divide by zero\n");
    else
        printf("Result = %.2f\n", ops[ch - 1](x, y));
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>3 2.5 4</code></pre>
<p>Output:</p>
<pre><code>1.Add 2.Sub 3.Mul 4.Div
Enter choice and two numbers:
Result = 10.00</code></pre>
<p>Other uses: callbacks such as the comparator passed to <code>qsort</code>, event handlers, tables of commands.</p>`},
    {q: String.raw`Write a function <code>void evenOdd(int *a, int n, int *ce, int *co, int *se, int *so)</code> that returns, through pointers, the count and sum of even and odd elements. Explain why pointers are needed.`, m: 10, ans: String.raw`<p>A C function can return only one value with <code>return</code>. Here four results are needed, so the caller passes the addresses of four variables and the function writes into them (call by reference). The array itself is passed as a pointer to its first element.</p>
<pre><code>#include &lt;stdio.h&gt;
void evenOdd(int *a, int n, int *ce, int *co, int *se, int *so)
{
    int i;
    *ce = *co = *se = *so = 0;
    for (i = 0; i &lt; n; i++)
    {
        if (a[i] % 2 == 0)
        {
            (*ce)++;
            *se += a[i];
        }
        else
        {
            (*co)++;
            *so += a[i];
        }
    }
}
int main(void)
{
    int a[] = {7, 12, 9, 4, 15, 10, 3};
    int ce, co, se, so;
    evenOdd(a, 7, &amp;ce, &amp;co, &amp;se, &amp;so);
    printf("Even: count=%d sum=%d\n", ce, se);
    printf("Odd: count=%d sum=%d\n", co, so);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>Even: count=3 sum=26
Odd: count=4 sum=34</code></pre>
<p>Note <code>(*ce)++</code>: without brackets <code>*ce++</code> would move the pointer instead of incrementing the count. Check: evens 12 + 4 + 10 = 26; odds 7 + 9 + 15 + 3 = 34.</p>`},
    {q: String.raw`Explain functions returning pointers. Identify the error in the following code and correct it in two different ways.<pre><code>int *makeArray(void)
{
    int a[3] = {1, 2, 3};
    return a;
}</code></pre>`, m: 5, ans: String.raw`<p>A function can return an address: <code>int *f(...)</code>. The address must remain valid after the function returns.</p>
<p><b>Error:</b> <code>a</code> is a local (automatic) array. Its memory is released when makeArray returns, so the caller receives a <b>dangling pointer</b>; using it is undefined behaviour (gcc warns "function returns address of local variable").</p>
<p><b>Fix 1</b>, static storage (one shared array for all calls):</p>
<pre><code>int *makeArray(void)
{
    static int a[3] = {1, 2, 3};
    return a;
}</code></pre>
<p><b>Fix 2</b>, dynamic memory (caller must free it):</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int *makeArray(void)
{
    int i, *a = malloc(3 * sizeof(int));
    if (a == NULL)
        return NULL;
    for (i = 0; i &lt; 3; i++)
        a[i] = i + 1;
    return a;
}
int main(void)
{
    int *p = makeArray();
    if (p != NULL)
    {
        printf("%d %d %d\n", p[0], p[1], p[2]);
        free(p);
    }
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>1 2 3</code></pre>
<p>A third fix is to let the caller own the array and pass it in: <code>void fill(int *a, int n)</code>.</p>`},
    {q: String.raw`Asked in FAT D2 April 2026, Q2. A company analyses the monthly sales of a salesperson. Write calculateTotal() using call by value that receives the sales of 5 months (in an array) and returns the total, and findHighestSale() using call by reference that stores the highest monthly sale in a variable through a pointer. In main read the 5 sales, call both functions and display the total and the highest sale. Show input and output. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
float calculateTotal(float s[], int n)          /* call by value: returns the result */
{
    float t = 0;
    for (int i = 0; i &lt; n; i++)
        t += s[i];
    return t;
}
void findHighestSale(float s[], int n, float *high)   /* call by reference */
{
    *high = s[0];
    for (int i = 1; i &lt; n; i++)
        if (s[i] &gt; *high)
            *high = s[i];             /* writes into main's variable */
}
int main(void)
{
    float sales[5], total, highest;
    printf("Enter sales for 5 months: ");
    for (int i = 0; i &lt; 5; i++)
        scanf("%f", &amp;sales[i]);
    total = calculateTotal(sales, 5);
    findHighestSale(sales, 5, &amp;highest);
    printf("\nTotal sales   = %.2f\n", total);
    printf("Highest sale  = %.2f\n", highest);
    return 0;
}</code></pre>
<p>Sample run (input 1200 950.5 1800 1430 990):</p><pre><code>Enter sales for 5 months: 
Total sales   = 6370.50
Highest sale  = 1800.00</code></pre>
<p><b>Explanation.</b> calculateTotal works on its own copies of n and its local total and returns the result (call by value for the result). findHighestSale receives the address of main's <code>highest</code> and writes the answer into it with <code>*high</code> (call by reference). The array name passes the address of the first element either way.</p>
<p>Marking: calculateTotal (3), findHighestSale with pointer (3), main with input and calls (2), output and explanation (2).</p>`},
    {q: String.raw`Asked in CAT-1 D1 2025-26, Q3(a). Write a C program with a user-defined function that receives an integer from main and reverses its digits; the function must directly modify main's variable without any return statement. Choose the suitable calling method and display the number before and after the call. (5 marks)`, m: 5, ans: String.raw`<p>Method: <b>call by reference</b> (pass the address) because the function must change main's variable and may not return a value.</p><pre><code>#include &lt;stdio.h&gt;
void reverse(int *n)              /* receives the address of main's variable */
{
    int rev = 0, x = *n;
    while (x != 0) {
        rev = rev * 10 + x % 10;
        x = x / 10;
    }
    *n = rev;                     /* no return statement needed */
}
int main(void)
{
    int num;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    printf("\nBefore: %d\n", num);
    reverse(&amp;num);
    printf("After:  %d\n", num);
    return 0;
}</code></pre>
<p>Sample run (input 1234):</p><pre><code>Enter a number: 
Before: 1234
After:  4321</code></pre>
<p>Marking: choice and justification of call by reference (1), digit-reversal logic (2), writing through the pointer (1), before/after display (1).</p>`},
    {q: String.raw`Explain, with a program and a diagram, why a function needs a parameter of type <code>int **</code> to make the caller's <code>int *</code> point somewhere else. (5 marks)`, m: 5, ans: String.raw`<p>C always passes arguments by value. Passing <code>p</code> gives the function a copy of the address; re-aiming the copy does not affect the caller. Passing <code>&amp;p</code> gives the address of the caller's pointer, so <code>*pp = ...</code> changes the caller's pointer itself.</p><pre><code>#include &lt;stdio.h&gt;
int x = 10, y = 20;
void aimWrong(int *p)  { p = &amp;y; }        /* changes only the copy */
void aimRight(int **pp) { *pp = &amp;y; }     /* changes the caller's pointer */
int main(void)
{
    int *p = &amp;x;
    aimWrong(p);
    printf("%d\n", *p);
    aimRight(&amp;p);
    printf("%d\n", *p);
    return 0;
}</code></pre><pre><code>10
20</code></pre>
<p>Diagram: main's p (box) holding &amp;x; in aimRight, pp holds &amp;p, an arrow from pp to p; after <code>*pp = &amp;y</code>, p's arrow moves from x to y. Typical use: a function that allocates memory for the caller, <code>void alloc(int **p, int n) { *p = malloc(n * sizeof(int)); }</code>.</p>`},
    {q: String.raw`Write a C program that passes a 2-D array to a function using a pointer to an array, and computes the row sums. Explain why the column size must be given in the parameter. (5 marks)`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
void rowSums(int (*m)[3], int rows, int *out)    /* same as int m[][3] */
{
    for (int i = 0; i &lt; rows; i++) {
        out[i] = 0;
        for (int j = 0; j &lt; 3; j++)
            out[i] += *(*(m + i) + j);
    }
}
int main(void)
{
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}}, s[2];
    rowSums(a, 2, s);
    printf("%d %d\n", s[0], s[1]);
    return 0;
}</code></pre><pre><code>6 15</code></pre>
<p>The parameter <code>int (*m)[3]</code> (equivalently <code>int m[][3]</code>) tells the compiler that each row is 3 ints = 12 bytes, so <code>m + i</code> can jump i rows and <code>*(*(m + i) + j)</code> can find element (i, j). Without the column size the compiler cannot compute row addresses, so <code>int m[][]</code> is a compile error. The number of rows is passed separately.</p>`}
  ]
});

COURSE.lessons.push({
  id: "m2-4",
  mod: 2,
  title: "Dynamic memory allocation: malloc, calloc, realloc, free",
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Arrays declared as <code>int a[100]</code> have a size fixed at compile time. Dynamic memory allocation requests exactly the memory you need while the program runs, from the <b>heap</b>, and gives it back when you are done.</p>

<h2>1. Where memory comes from</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Dynamic memory allocation</b>: obtaining memory from the heap while the program runs, with a size computed at run time.</li>
<li><b>Heap</b>: the region of memory managed by malloc/free; blocks live until freed, regardless of which function made them.</li>
<li><b>Memory leak</b>: a block that is never freed after its address is lost.</li>
<li><b>Dangling pointer</b>: a pointer that still holds the address of freed memory.</li></ul></div>
<svg viewBox="0 0 440 200" class="fig" role="img" aria-label="Process memory layout from top: stack growing down, free space, heap growing up, data segment, code segment">
  <g font-size="12">
    <rect x="30" y="10" width="160" height="36" class="s-blue f-blue" stroke-width="1.5"/>
    <rect x="30" y="46" width="160" height="50" class="s-gray f-bg" stroke-width="1" stroke-dasharray="4 3"/>
    <rect x="30" y="96" width="160" height="40" class="s-green f-green" stroke-width="1.5"/>
    <rect x="30" y="136" width="160" height="26" class="s-purple f-purple" stroke-width="1.5"/>
    <rect x="30" y="162" width="160" height="26" class="s-amber f-amber" stroke-width="1.5"/>
    <path d="M110 48 V64" class="s-blue" stroke-width="2"/><path d="M104 60 L110 70 L116 60 Z" class="d-blue"/>
    <path d="M110 94 V80" class="s-green" stroke-width="2"/><path d="M104 84 L110 74 L116 84 Z" class="d-green"/>
    <text x="110" y="32" text-anchor="middle" class="t-blue">Stack</text><text x="205" y="32" class="t-blue">locals, parameters (auto)</text>
    <text x="150" y="75" class="t-mute">free</text>
    <text x="110" y="120" text-anchor="middle" class="t-green">Heap</text><text x="205" y="120" class="t-green">malloc / calloc / realloc</text>
    <text x="110" y="154" text-anchor="middle" class="t-purple">Data (globals, statics)</text><text x="205" y="154" class="t-purple">zero if not initialised</text>
    <text x="110" y="180" text-anchor="middle" class="t-amber">Code (text)</text><text x="205" y="180" class="t-amber">machine instructions</text>
  </g>
</svg>
<div class="tw"><table>
<tr><th class="l">Static (compile-time) allocation</th><th class="l">Dynamic (run-time) allocation</th></tr>
<tr><td class="l">Size fixed when compiling: <code>int a[100];</code></td><td class="l">Size decided while running: <code>malloc(n * sizeof(int))</code></td></tr>
<tr><td class="l">Stack or data segment</td><td class="l">Heap</td></tr>
<tr><td class="l">Freed automatically</td><td class="l">Must be freed with <code>free()</code></td></tr>
<tr><td class="l">Cannot grow</td><td class="l">Can grow or shrink with <code>realloc()</code></td></tr>
</table></div>

<h2>2. The four functions (stdlib.h)</h2>
<div class="box formula"><p class="t">Syntax</p>
<pre><code>void *malloc(size_t size);               /* size bytes, contents garbage */
void *calloc(size_t n, size_t size);     /* n * size bytes, all set to 0 */
void *realloc(void *ptr, size_t newsize);/* resize; old contents kept */
void free(void *ptr);                    /* give memory back */

int *a = (int *)malloc(n * sizeof(int));
if (a == NULL) { /* allocation failed */ }</code></pre>
<ul>
<li>All three allocators return a <code>void *</code> (the cast is optional in C) and return <b>NULL</b> if memory is not available: always check.</li>
<li><code>realloc</code> may move the block to a new address. Store its result in a temporary pointer first, so the original is not lost if it returns NULL.</li>
<li>After <code>free(p)</code>, p still holds the old address (a dangling pointer). Set <code>p = NULL;</code>.</li>
</ul></div>
<div class="tw"><table>
<tr><th class="l">malloc</th><th class="l">calloc</th></tr>
<tr><td class="l">One argument: total bytes</td><td class="l">Two arguments: number of elements, size of each</td></tr>
<tr><td class="l">Memory contains garbage</td><td class="l">Memory initialised to zero</td></tr>
<tr><td class="l">Slightly faster</td><td class="l">Slightly slower (zeroing)</td></tr>
<tr><td class="l"><code>malloc(5 * sizeof(int))</code></td><td class="l"><code>calloc(5, sizeof(int))</code></td></tr>
</table></div>
<svg viewBox="0 0 470 220" class="fig" role="img" aria-label="malloc returns a block of 4 ints with garbage values; calloc returns 4 zeros; realloc to 6 ints may move the block to a new address, copying the 4 old values and leaving 2 new uninitialised slots">
  <g font-size="12">
    <text x="20" y="22" class="t-amber">malloc(4 * sizeof(int))</text>
    <rect x="200" y="8" width="50" height="26" class="s-amber f-amber"/><rect x="250" y="8" width="50" height="26" class="s-amber f-amber"/><rect x="300" y="8" width="50" height="26" class="s-amber f-amber"/><rect x="350" y="8" width="50" height="26" class="s-amber f-amber"/>
    <text x="225" y="26" text-anchor="middle" class="t-amber">?</text><text x="275" y="26" text-anchor="middle" class="t-amber">?</text><text x="325" y="26" text-anchor="middle" class="t-amber">?</text><text x="375" y="26" text-anchor="middle" class="t-amber">?</text>
    <text x="410" y="26" class="t-mute">garbage</text>
    <text x="20" y="66" class="t-green">calloc(4, sizeof(int))</text>
    <rect x="200" y="52" width="50" height="26" class="s-green f-green"/><rect x="250" y="52" width="50" height="26" class="s-green f-green"/><rect x="300" y="52" width="50" height="26" class="s-green f-green"/><rect x="350" y="52" width="50" height="26" class="s-green f-green"/>
    <text x="225" y="70" text-anchor="middle" class="t-green">0</text><text x="275" y="70" text-anchor="middle" class="t-green">0</text><text x="325" y="70" text-anchor="middle" class="t-green">0</text><text x="375" y="70" text-anchor="middle" class="t-green">0</text>
    <text x="410" y="70" class="t-mute">zeros</text>
    <text x="20" y="112" class="t-blue">old block at 5000</text>
    <rect x="200" y="98" width="50" height="26" class="s-blue f-blue"/><rect x="250" y="98" width="50" height="26" class="s-blue f-blue"/><rect x="300" y="98" width="50" height="26" class="s-blue f-blue"/><rect x="350" y="98" width="50" height="26" class="s-blue f-blue"/>
    <text x="225" y="116" text-anchor="middle" class="t-blue">10</text><text x="275" y="116" text-anchor="middle" class="t-blue">20</text><text x="325" y="116" text-anchor="middle" class="t-blue">30</text><text x="375" y="116" text-anchor="middle" class="t-blue">40</text>
    <rect x="400" y="98" width="50" height="26" class="s-red f-red"/><text x="425" y="116" text-anchor="middle" class="t-red">used</text>
    <path d="M300 128 V150" class="s-purple" stroke-width="2"/><path d="M294 146 L300 156 L306 146 Z" class="d-purple"/>
    <text x="310" y="146" class="t-purple">realloc(p, 6 * sizeof(int)): no room, so copy</text>
    <text x="20" y="180" class="t-purple">new block at 7200</text>
    <rect x="150" y="166" width="50" height="26" class="s-purple f-purple"/><rect x="200" y="166" width="50" height="26" class="s-purple f-purple"/><rect x="250" y="166" width="50" height="26" class="s-purple f-purple"/><rect x="300" y="166" width="50" height="26" class="s-purple f-purple"/><rect x="350" y="166" width="50" height="26" class="s-amber f-amber"/><rect x="400" y="166" width="50" height="26" class="s-amber f-amber"/>
    <text x="175" y="184" text-anchor="middle" class="t-purple">10</text><text x="225" y="184" text-anchor="middle" class="t-purple">20</text><text x="275" y="184" text-anchor="middle" class="t-purple">30</text><text x="325" y="184" text-anchor="middle" class="t-purple">40</text><text x="375" y="184" text-anchor="middle" class="t-amber">?</text><text x="425" y="184" text-anchor="middle" class="t-amber">?</text>
    <text x="235" y="212" text-anchor="middle" class="t-mute">old block freed automatically; any pointer still holding 5000 now dangles</text>
  </g>
</svg>
<div class="tw"><table>
<tr><th>Function</th><th>Arguments</th><th>Initial contents</th><th>Returns on failure</th><th>Typical use</th></tr>
<tr><td><code>malloc</code></td><td>total bytes</td><td class="y">garbage</td><td>NULL</td><td class="l">array you will fill at once (read from input)</td></tr>
<tr><td><code>calloc</code></td><td>count, size</td><td class="g">all zero</td><td>NULL</td><td class="l">counters, sums, flags that must start at 0</td></tr>
<tr><td><code>realloc</code></td><td>old pointer, new bytes</td><td class="b">old part kept, new part garbage</td><td>NULL (old block untouched)</td><td class="l">growing a list when more data arrives</td></tr>
<tr><td><code>free</code></td><td>pointer</td><td class="r">block released</td><td>(nothing)</td><td class="l">every block, exactly once</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip: the safe-allocation pattern</p>
<p>Write these four lines every time and you collect the "error handling" marks: allocate with <code>n * sizeof(type)</code>; check <code>== NULL</code>; use; <code>free(p); p = NULL;</code>. For realloc use a temporary: <code>tmp = realloc(p, newBytes); if (tmp == NULL) {...} p = tmp;</code>.</p></div>
<div class="box danger"><p class="t">Two classic bugs</p>
<p><b>Memory leak:</b> allocated memory that is never freed and whose address is lost, e.g. <code>p = malloc(100); p = malloc(200);</code> (the first block can never be freed).</p>
<p><b>Dangling pointer:</b> using memory after freeing it, e.g. <code>free(p); *p = 5;</code>. Also <b>double free</b>: calling <code>free(p)</code> twice.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Read n, allocate an int array of exactly n elements, read the elements and print sum and average.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int n, i, sum = 0;
    int *a;
    printf("Enter n and the elements:\n");
    scanf("%d", &amp;n);
    a = (int *)malloc(n * sizeof(int));
    if (a == NULL)
    {
        printf("Memory not available\n");
        return 1;
    }
    for (i = 0; i &lt; n; i++)
    {
        scanf("%d", a + i);
        sum += a[i];
    }
    printf("Sum = %d, Average = %.2f\n", sum, (float)sum / n);
    free(a);
    a = NULL;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>5
3 8 1 9 4</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>n * sizeof(int)</code> $= 5\times 4 = 20$ bytes are requested; nothing is wasted.</li>
<li>The block is used like an array: <code>a[i]</code> and <code>*(a + i)</code> both work.</li>
<li>Sum $= 25$, average $= 5.00$. Memory is freed and the pointer set to NULL.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Enter n and the elements:
Sum = 25, Average = 5.00</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Show that calloc zeroes memory and that realloc keeps old values when growing an array from 3 to 5 elements.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int i;
    int *p = calloc(3, sizeof(int)), *tmp;
    if (p == NULL) return 1;
    for (i = 0; i &lt; 3; i++) printf("%d ", p[i]);
    printf("\n");
    for (i = 0; i &lt; 3; i++) p[i] = (i + 1) * 10;
    tmp = realloc(p, 5 * sizeof(int));
    if (tmp == NULL)
    {
        free(p);
        return 1;
    }
    p = tmp;
    p[3] = 40;
    p[4] = 50;
    for (i = 0; i &lt; 5; i++) printf("%d ", p[i]);
    printf("\n");
    free(p);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>calloc gives three zeros.</li>
<li>After filling 10 20 30, realloc enlarges the block (possibly moving it) and copies the old 3 values.</li>
<li>The two new slots are uninitialised until we set them to 40 and 50.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>0 0 0
10 20 30 40 50 </code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Create a 3 x 4 matrix at run time (an array of row pointers), fill it with 1 to 12, print it and free it.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int r = 3, c = 4, i, j;
    int **m = malloc(r * sizeof(int *));
    if (m == NULL) return 1;
    for (i = 0; i &lt; r; i++)
    {
        m[i] = malloc(c * sizeof(int));
        if (m[i] == NULL) return 1;
    }
    for (i = 0; i &lt; r; i++)
        for (j = 0; j &lt; c; j++)
            m[i][j] = i * c + j + 1;
    for (i = 0; i &lt; r; i++)
    {
        for (j = 0; j &lt; c; j++)
            printf("%3d", m[i][j]);
        printf("\n");
    }
    for (i = 0; i &lt; r; i++)
        free(m[i]);
    free(m);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>First allocate r pointers (one per row), then one block of c ints for each row.</li>
<li><code>m[i][j]</code> works because <code>m[i]</code> is an <code>int *</code>.</li>
<li>Free in reverse order: each row, then the array of row pointers. Freeing m first would lose the row addresses (leak).</li>
</ol>
<p class="ans">Output:</p>
<pre><code>  1  2  3  4
  5  6  7  8
  9 10 11 12</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Read a word into a temporary buffer and store it in a dynamically allocated string of exactly the right size.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;
int main(void)
{
    char buf[100];
    char *name;
    scanf("%99s", buf);
    name = malloc(strlen(buf) + 1);
    if (name == NULL) return 1;
    strcpy(name, buf);
    printf("%s uses %zu bytes instead of 100\n", name, strlen(name) + 1);
    free(name);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>Vellore</code></pre>
<p class="sol">Solution</p>
<ol>
<li>"Vellore" has 7 characters; <code>+ 1</code> reserves room for <code>'\0'</code>: 8 bytes.</li>
<li>Forgetting the <code>+ 1</code> is a classic overflow bug.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Vellore uses 8 bytes instead of 100</code></pre>
</div>


<h2>From your class slides: static vs dynamic allocation</h2>
<h3>Jagged arrays: rows of different lengths</h3>
<svg viewBox="0 0 440 190" class="fig" role="img" aria-label="Row-pointer table t with five entries; row i points to its own heap block of i plus 1 ints holding Pascal's triangle">
  <g font-size="12">
    <text x="45" y="18" text-anchor="middle" class="t-acc">int **t</text>
    <rect x="20" y="28" width="50" height="28" class="s-blue f-blue"/><rect x="20" y="56" width="50" height="28" class="s-blue f-blue"/><rect x="20" y="84" width="50" height="28" class="s-blue f-blue"/><rect x="20" y="112" width="50" height="28" class="s-blue f-blue"/><rect x="20" y="140" width="50" height="28" class="s-blue f-blue"/>
    <text x="45" y="47" text-anchor="middle" class="t-blue">t[0]</text><text x="45" y="75" text-anchor="middle" class="t-blue">t[1]</text><text x="45" y="103" text-anchor="middle" class="t-blue">t[2]</text><text x="45" y="131" text-anchor="middle" class="t-blue">t[3]</text><text x="45" y="159" text-anchor="middle" class="t-blue">t[4]</text>
    <path d="M70 42 H120 M70 70 H120 M70 98 H120 M70 126 H120 M70 154 H120" class="s-gray" stroke-width="1.5"/>
    <g class="t-green">
    <rect x="124" y="30" width="36" height="24" class="s-green f-green"/><text x="142" y="47" text-anchor="middle">1</text>
    <rect x="124" y="58" width="36" height="24" class="s-green f-green"/><rect x="160" y="58" width="36" height="24" class="s-green f-green"/><text x="142" y="75" text-anchor="middle">1</text><text x="178" y="75" text-anchor="middle">1</text>
    <rect x="124" y="86" width="36" height="24" class="s-green f-green"/><rect x="160" y="86" width="36" height="24" class="s-green f-green"/><rect x="196" y="86" width="36" height="24" class="s-green f-green"/><text x="142" y="103" text-anchor="middle">1</text><text x="178" y="103" text-anchor="middle">2</text><text x="214" y="103" text-anchor="middle">1</text>
    <rect x="124" y="114" width="36" height="24" class="s-green f-green"/><rect x="160" y="114" width="36" height="24" class="s-green f-green"/><rect x="196" y="114" width="36" height="24" class="s-green f-green"/><rect x="232" y="114" width="36" height="24" class="s-green f-green"/><text x="142" y="131" text-anchor="middle">1</text><text x="178" y="131" text-anchor="middle">3</text><text x="214" y="131" text-anchor="middle">3</text><text x="250" y="131" text-anchor="middle">1</text>
    <rect x="124" y="142" width="36" height="24" class="s-green f-green"/><rect x="160" y="142" width="36" height="24" class="s-green f-green"/><rect x="196" y="142" width="36" height="24" class="s-green f-green"/><rect x="232" y="142" width="36" height="24" class="s-green f-green"/><rect x="268" y="142" width="36" height="24" class="s-green f-green"/><text x="142" y="159" text-anchor="middle">1</text><text x="178" y="159" text-anchor="middle">4</text><text x="214" y="159" text-anchor="middle">6</text><text x="250" y="159" text-anchor="middle">4</text><text x="286" y="159" text-anchor="middle">1</text>
    </g>
    <text x="320" y="75" class="t-mute">each row is a</text><text x="320" y="91" class="t-mute">separate heap block</text><text x="320" y="107" class="t-mute">of i + 1 ints</text>
    <text x="220" y="184" text-anchor="middle" class="t-red">free each t[i] first, then t</text>
  </g>
</svg>
<div class="wex"><p class="lab">Worked example 6: Pascal's triangle in a jagged array</p>
<p class="q">Store 5 rows of Pascal's triangle so that row i uses exactly i + 1 ints, print it and free everything.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int rows = 5, i, j;
    int **t = malloc(rows * sizeof(int *));      /* one pointer per row */
    if (t == NULL) return 1;
    for (i = 0; i &lt; rows; i++) {
        t[i] = calloc(i + 1, sizeof(int));       /* row i has i + 1 entries */
        if (t[i] == NULL) return 1;
        t[i][0] = t[i][i] = 1;
        for (j = 1; j &lt; i; j++)
            t[i][j] = t[i - 1][j - 1] + t[i - 1][j];
    }
    for (i = 0; i &lt; rows; i++) {
        for (j = 0; j &lt;= i; j++)
            printf("%d ", t[i][j]);
        printf("\n");
    }
    for (i = 0; i &lt; rows; i++)
        free(t[i]);                               /* rows first */
    free(t);                                      /* then the row table */
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>The table of row pointers needs 5 x 8 = 40 bytes; the rows need 1 + 2 + 3 + 4 + 5 = 15 ints = 60 bytes, versus 25 ints for a 5 x 5 array.</li>
<li><code>calloc</code> zero-fills each row; the ends are set to 1 and each inner value is the sum of the two above it.</li>
<li>Free each row, then the table; freeing the table first would lose the row addresses (a leak).</li></ol>
<p class="ans">Output:</p>
<pre><code>1 
1 1 
1 2 1 
1 3 3 1 
1 4 6 4 1</code></pre>
</div>
<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q3(b) (5 marks)</p><p>Dynamically allocate memory for N integers, then grow the block to hold M more integers, display all elements and release the memory. Also asked in a longer form as CAT-1 D2 2025-26 Q5 (IoT readings with malloc, calloc and realloc).</p></div>
<div class="wex"><p class="lab">Worked example 7: grow an array with realloc (FAT-style)</p>
<p class="q">Read N = 3 values (10 20 30), then M = 2 more (40 50), using malloc and realloc. Click through the heap states.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int n, m, i;
    int *a, *tmp;
    printf("Enter N: ");
    scanf("%d", &amp;n);
    a = (int *)malloc(n * sizeof(int));
    if (a == NULL) { printf("Allocation failed\n"); return 1; }
    printf("Enter %d integers: ", n);
    for (i = 0; i &lt; n; i++)
        scanf("%d", &amp;a[i]);
    printf("\nEnter M (extra elements): ");
    scanf("%d", &amp;m);
    tmp = (int *)realloc(a, (n + m) * sizeof(int));   /* grow, old values kept */
    if (tmp == NULL) { free(a); printf("Reallocation failed\n"); return 1; }
    a = tmp;
    printf("Enter %d more integers: ", m);
    for (i = n; i &lt; n + m; i++)
        scanf("%d", &amp;a[i]);
    printf("\nAll %d elements: ", n + m);
    for (i = 0; i &lt; n + m; i++)
        printf("%d ", a[i]);
    printf("\n");
    free(a);                 /* release the memory */
    a = NULL;
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><code>malloc(3 * sizeof(int))</code>: one 12-byte heap block; a holds its address. Contents garbage until read.</div>
<div class="st">Read 10 20 30 into a[0..2].</div>
<div class="st"><code>realloc(a, 5 * sizeof(int))</code> into tmp: a 20-byte block, possibly at a new address; 10 20 30 are copied, a[3], a[4] are garbage.</div>
<div class="st">tmp is not NULL, so <code>a = tmp</code>. (If it were NULL, the old block would still be valid and is freed.)</div>
<div class="st">Read 40 50 into a[3], a[4]; print all five.</div>
<div class="st"><code>free(a); a = NULL;</code>: block returned, no dangling pointer left.</div>
</div>
<p class="ans">Output:</p>
<pre><code>Enter N: Enter 3 integers: 
Enter M (extra elements): Enter 2 more integers: 
All 5 elements: 10 20 30 40 50</code></pre>
</div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. calloc 4 ints, set p[1] = 7, realloc down to 2 ints, print both and sizeof(p). Output?</button><div hidden>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int *p = calloc(4, sizeof(int)), *t, i;
    if (p == NULL) return 1;
    p[1] = 7;
    t = realloc(p, 2 * sizeof(int));     /* shrink to 2 ints */
    if (t == NULL) { free(p); return 1; }
    p = t;
    for (i = 0; i &lt; 2; i++)
        printf("%d ", p[i]);
    printf("%zu\n", sizeof(p));
    free(p);
    return 0;
}</code></pre><pre><code>0 7 8</code></pre>
<p>Shrinking keeps the first 2 values (0 and 7). sizeof(p) is the pointer size, 8, not the block size.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. How many bytes does malloc(n) allocate for n = 10 if you meant 10 ints? What is the fix?</button><div hidden>
<p>Only 10 bytes (room for 2 ints and a half). Write <code>malloc(10 * sizeof(int))</code> = 40 bytes, or <code>malloc(10 * sizeof *p)</code> so the size follows the pointer type.</p></div></div>

<div class="tw"><table>
<tr><th class="l">Static memory allocation</th><th class="l">Dynamic memory allocation</th></tr>
<tr><td class="l">Size fixed at compile time</td><td class="l">Size decided at run time</td></tr>
<tr><td class="l">Cannot grow while the program runs</td><td class="l">Can grow or shrink with realloc()</td></tr>
<tr><td class="l">Used for ordinary arrays</td><td class="l">Used for linked lists and arrays of unknown size</td></tr>
<tr><td class="l">Freed automatically</td><td class="l">Must be released with free()</td></tr>
</table></div>
<div class="wex"><p class="lab">Worked example 5 (from your class slides: malloc and calloc programs)</p>
<p class="q">The slides read n numbers into a <code>malloc</code> block and print their sum; the calloc version differs only in the call. Run with 3 8 1 6, then show what calloc and realloc do to the contents.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int n, i, *ptr, sum = 0;
    printf("Enter number of elements: ");
    scanf("%d", &amp;n);
    ptr = (int *) malloc(n * sizeof(int));    /* one block of n ints */
    if (ptr == NULL)
    {
        printf("Sorry! unable to allocate memory");
        exit(0);
    }
    printf("Enter elements of array: ");
    for (i = 0; i &lt; n; ++i)
    {
        scanf("%d", ptr + i);                  /* ptr + i is &amp;ptr[i] */
        sum += *(ptr + i);
    }
    printf("\nSum=%d\n", sum);
    free(ptr);
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int n = 4, i;
    int *pc = (int *) calloc(n, sizeof(int));    /* zero-filled */
    int *pr;
    printf("calloc block : ");
    for (i = 0; i &lt; n; i++) printf("%d ", pc[i]);
    for (i = 0; i &lt; n; i++) pc[i] = (i + 1) * 10;
    pr = (int *) realloc(pc, 6 * sizeof(int));   /* grow to 6 ints */
    if (pr == NULL) { free(pc); return 1; }
    pc = pr;
    pc[4] = 50; pc[5] = 60;
    printf("\nafter realloc: ");
    for (i = 0; i &lt; 6; i++) printf("%d ", pc[i]);
    printf("\n");
    free(pc);
    pc = NULL;                                   /* avoid a dangling pointer */
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>malloc(n * sizeof(int))</code> returns one block of 16 bytes for n = 4, with garbage contents; the program checks for NULL before using it.</li>
<li><code>scanf("%d", ptr + i)</code> passes the address of element i; <code>*(ptr + i)</code> reads it back. Sum = 3 + 8 + 1 + 6 = 18.</li>
<li><code>calloc(4, sizeof(int))</code> gives a zero-filled block: 0 0 0 0.</li>
<li><code>realloc</code> to 6 ints keeps the first four values (10 20 30 40) and adds room for two more; assign the result to a temporary pointer first so the old block is not lost if it fails.</li>
</ol>
<p>Input:</p><pre><code>4
3 8 1 6</code></pre>
<p class="ans">Output:</p>
<pre><code>Enter number of elements: Enter elements of array: 
Sum=18</code></pre><pre><code>calloc block : 0 0 0 0 
after realloc: 10 20 30 40 50 60 </code></pre></div>
<div class="box warn"><p class="t">Slide wording to be careful with</p>
<ul>
<li>"calloc() allocates multiple blocks": calloc(n, size) still returns <b>one contiguous block</b> of n x size bytes; the difference from malloc is the two arguments and the zero-filling.</li>
<li>The slides use <code>void main()</code>; write <code>int main(void)</code> and <code>return 0;</code> in exams (one CAT paper states that programs without a proper main() are invalid).</li>
</ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li><code>malloc(n)</code> instead of <code>malloc(n * sizeof(int))</code>: allocates n bytes, not n ints.</li>
<li>Not checking for NULL.</li>
<li><code>p = realloc(p, newsize);</code>: if realloc fails, p becomes NULL and the old block leaks.</li>
<li>Using memory after <code>free</code>, or freeing twice, or freeing memory that did not come from malloc (e.g. a local array).</li>
<li>Expecting <code>sizeof(p)</code> to give the allocated size; it gives the pointer size (8).</li>
<li>Freeing a block in the middle: <code>free(p + 1)</code> is undefined; pass exactly the pointer malloc returned.</li>
<li>Forgetting <code>+ 1</code> for the null character when allocating a string.</li>
<li>Freeing the row table of a 2-D dynamic array before its rows.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">malloc vs calloc: two differences</div><div class="bk">malloc(bytes) has one argument and garbage contents; calloc(n, size) has two and zero-fills.</div></div>
<div class="flip"><div class="fr">What do allocators return on failure?</div><div class="bk">NULL: always check before use.</div></div>
<div class="flip"><div class="fr">Safe realloc idiom?</div><div class="bk"><code>tmp = realloc(p, n); if (tmp) p = tmp; else {free(p); ...}</code></div></div>
<div class="flip"><div class="fr">Does realloc keep old values?</div><div class="bk">Yes, up to the smaller of the old and new sizes; the block may move.</div></div>
<div class="flip"><div class="fr">Memory leak?</div><div class="bk">Allocated block never freed and its address lost.</div></div>
<div class="flip"><div class="fr">Dangling pointer after free?</div><div class="bk">p still holds the old address; set p = NULL.</div></div>
<div class="flip"><div class="fr">Header for malloc/free?</div><div class="bk"><code>stdlib.h</code>.</div></div>
<div class="flip"><div class="fr">Static vs dynamic allocation (one line)</div><div class="bk">Static: size fixed at compile time, freed automatically. Dynamic: size at run time, heap, freed by you.</div></div>
</div>`,
  quiz: [
    {q: String.raw`Which function allocates memory and initialises every byte to zero?`, o: [String.raw`malloc`, String.raw`calloc`, String.raw`realloc`, String.raw`free`], a: 1, w: String.raw`calloc(n, size) zero-fills the block; malloc leaves garbage.`},
    {q: String.raw`What does malloc return if memory cannot be allocated?`, o: [String.raw`0 bytes of memory`, String.raw`NULL`, String.raw`-1`, String.raw`It terminates the program`], a: 1, w: String.raw`All allocation functions return NULL on failure; check before use.`},
    {q: String.raw`How many bytes does <code>calloc(5, sizeof(int))</code> request with 4-byte ints?`, o: [String.raw`5`, String.raw`9`, String.raw`20`, String.raw`40`], a: 2, w: String.raw`5 elements of 4 bytes = 20 bytes.`},
    {q: String.raw`Dynamically allocated memory comes from the:`, o: [String.raw`Stack`, String.raw`Heap`, String.raw`Code segment`, String.raw`CPU registers`], a: 1, w: String.raw`malloc, calloc and realloc take memory from the heap.`},
    {q: String.raw`After <code>free(p);</code> what is p?`, o: [String.raw`Automatically NULL`, String.raw`A dangling pointer still holding the old address`, String.raw`A pointer to a new block`, String.raw`Undefined at compile time`], a: 1, w: String.raw`free does not change p; set p = NULL yourself.`},
    {q: String.raw`Which code causes a memory leak?`, o: [String.raw`p = malloc(40); free(p);`, String.raw`p = malloc(40); p = malloc(80); free(p);`, String.raw`p = calloc(10, 4); free(p);`, String.raw`p = NULL; free(p);`], a: 1, w: String.raw`The first 40-byte block loses its only pointer and can never be freed. free(NULL) is harmless.`},
    {q: String.raw`Which header declares malloc and free?`, o: [String.raw`stdio.h`, String.raw`string.h`, String.raw`stdlib.h`, String.raw`malloc.c`], a: 2, w: String.raw`The allocation functions are declared in stdlib.h.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int *p = calloc(4, sizeof(int)), *t, i;
    if (p == NULL) return 1;
    p[1] = 7;
    t = realloc(p, 2 * sizeof(int));     /* shrink to 2 ints */
    if (t == NULL) { free(p); return 1; }
    p = t;
    for (i = 0; i &lt; 2; i++)
        printf("%d ", p[i]);
    printf("%zu\n", sizeof(p));
    free(p);
    return 0;
}</code></pre>`, o: [String.raw`0 7 8`, String.raw`0 7 16`, String.raw`7 0 8`, String.raw`garbage garbage 8`], a: 0, w: String.raw`calloc zero-fills, p[1] = 7, and shrinking with realloc keeps the first 2 ints. sizeof(p) is the pointer size 8, not the 16 or 8 bytes allocated.`},
    {q: String.raw`Why should the result of realloc go into a temporary pointer first?`, o: [String.raw`If realloc fails it returns NULL, and p = realloc(p, ...) would lose the only pointer to the old block`, String.raw`realloc always returns a new address`, String.raw`realloc frees the old block before returning`, String.raw`It is required by the compiler`], a: 0, w: String.raw`On failure realloc leaves the old block untouched and returns NULL; assigning straight to p would overwrite the only copy of the old address and leak it. Success does not always move the block.`},
    {q: String.raw`In a dynamic 2-D array built as <code>int **m</code> with r rows, which free order is correct?`, o: [String.raw`free(m[i]) for every row, then free(m)`, String.raw`free(m) only`, String.raw`free(m), then free(m[i]) for every row`, String.raw`free(*m) only`], a: 0, w: String.raw`Each row is a separate block and its address lives in m. Freeing m first makes the rows unreachable (leak) and reading m[i] afterwards is use-after-free. free(m) alone leaks every row.`},
    {q: String.raw`<code>char *s = malloc(strlen(t));</code> followed by <code>strcpy(s, t);</code> is wrong because:`, o: [String.raw`there is no room for the '\0' terminator: allocate <code>strlen(t) + 1</code>`, String.raw`strcpy cannot copy into heap memory`, String.raw`malloc needs sizeof(char *)`, String.raw`strlen counts the terminator, so it allocates one extra byte`], a: 0, w: String.raw`strlen excludes the null character, but strcpy copies it, writing one byte past the block (heap overflow). strcpy works on any writable memory.`},
    {q: String.raw`What is printed? <code>int *p = malloc(10 * sizeof(int)); printf("%zu", sizeof(p));</code> (64-bit)`, o: [String.raw`8`, String.raw`40`, String.raw`10`, String.raw`4`], a: 0, w: String.raw`sizeof works on the type of p, an <code>int *</code>, at compile time; it knows nothing about the 40-byte block.`},
    {q: String.raw`Which call allocates space for 25 doubles, all set to 0.0?`, o: [String.raw`<code>calloc(25, sizeof(double))</code>`, String.raw`<code>malloc(25)</code>`, String.raw`<code>calloc(sizeof(double))</code>`, String.raw`<code>realloc(NULL, 25)</code>`], a: 0, w: String.raw`calloc takes the count and the element size and zero-fills (all-zero bits are 0.0 on IEEE machines). malloc(25) is 25 bytes of garbage; calloc needs two arguments; realloc(NULL, 25) behaves like malloc(25).`},
    {q: String.raw`Spot the error: <code>int a[5]; int *p = a; free(p);</code>`, o: [String.raw`a was not allocated with malloc, so freeing it is undefined behaviour`, String.raw`Nothing; free works on any pointer`, String.raw`p must be cast to void *`, String.raw`free needs the size`], a: 0, w: String.raw`free may only be given a pointer returned by malloc/calloc/realloc (or NULL). a lives on the stack and is released automatically.`},
    {q: String.raw`What does <code>free(NULL);</code> do?`, o: [String.raw`Nothing; it is explicitly allowed`, String.raw`Crashes with a segmentation fault`, String.raw`Frees the whole heap`, String.raw`Compile error`], a: 0, w: String.raw`The C standard says free(NULL) does nothing, which is why setting a pointer to NULL after free makes an accidental second free harmless.`}
  ],
  exam: [
    {q: String.raw`What is dynamic memory allocation? Explain malloc, calloc, realloc and free with syntax and examples. Differentiate malloc and calloc, and static and dynamic allocation.`, m: 10, ans: String.raw`<p><b>Dynamic memory allocation</b> is allocating memory at run time from the heap, using library functions in stdlib.h, so that the program uses exactly as much memory as it needs and can resize it.</p>
<ol>
<li><b>malloc</b>: <code>ptr = (type *)malloc(byte_size);</code> allocates one block; contents are garbage; returns NULL on failure. <code>int *p = malloc(10 * sizeof(int));</code></li>
<li><b>calloc</b>: <code>ptr = (type *)calloc(n, element_size);</code> allocates n elements, all zero. <code>int *p = calloc(10, sizeof(int));</code></li>
<li><b>realloc</b>: <code>ptr = realloc(ptr, new_size);</code> changes the size of an existing block, keeping old contents (up to the smaller size); may move the block.</li>
<li><b>free</b>: <code>free(ptr);</code> returns the block to the heap. Every allocation must be freed exactly once.</li>
</ol>
<p>(Write the malloc vs calloc and static vs dynamic tables from the lesson.)</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int i, *m = malloc(4 * sizeof(int)), *c = calloc(4, sizeof(int)), *t;
    if (m == NULL || c == NULL) return 1;
    for (i = 0; i &lt; 4; i++) m[i] = i * i;
    t = realloc(m, 6 * sizeof(int));
    if (t == NULL) { free(m); free(c); return 1; }
    m = t;
    m[4] = 16; m[5] = 25;
    for (i = 0; i &lt; 6; i++) printf("%d ", m[i]);
    printf("\n");
    for (i = 0; i &lt; 4; i++) printf("%d ", c[i]);
    printf("\n");
    free(m);
    free(c);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>0 1 4 9 16 25
0 0 0 0 </code></pre>`},
    {q: String.raw`Write a program that reads n floating-point values into a dynamically allocated array and prints the largest and smallest. Then read m more values, extend the array using realloc, and print the new average.`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int n, m, i;
    float *a, *tmp, max, min, sum = 0;
    printf("Enter n and n values:\n");
    scanf("%d", &amp;n);
    a = malloc(n * sizeof(float));
    if (a == NULL) { printf("No memory\n"); return 1; }
    for (i = 0; i &lt; n; i++)
        scanf("%f", &amp;a[i]);
    max = min = a[0];
    for (i = 1; i &lt; n; i++)
    {
        if (a[i] &gt; max) max = a[i];
        if (a[i] &lt; min) min = a[i];
    }
    printf("Max = %.2f, Min = %.2f\n", max, min);
    printf("Enter m and m more values:\n");
    scanf("%d", &amp;m);
    tmp = realloc(a, (n + m) * sizeof(float));
    if (tmp == NULL) { free(a); printf("No memory\n"); return 1; }
    a = tmp;
    for (i = n; i &lt; n + m; i++)
        scanf("%f", &amp;a[i]);
    for (i = 0; i &lt; n + m; i++)
        sum += a[i];
    printf("New average of %d values = %.2f\n", n + m, sum / (n + m));
    free(a);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>4
2.5 7.25 1.0 4.25
2
9.0 6.0</code></pre>
<p>Output:</p>
<pre><code>Enter n and n values:
Max = 7.25, Min = 1.00
Enter m and m more values:
New average of 6 values = 5.00</code></pre>
<p>Check: $2.5 + 7.25 + 1 + 4.25 + 9 + 6 = 30$, $30/6 = 5$.</p>`},
    {q: String.raw`Define memory leak and dangling pointer. Find every error in the code below and correct it.<pre><code>int *p = malloc(5);
for (i = 0; i &lt; 5; i++) p[i] = i;
p = malloc(10 * sizeof(int));
free(p);
p[0] = 7;
free(p);</code></pre>`, m: 5, ans: String.raw`<p><b>Memory leak:</b> heap memory that is no longer reachable (its address is lost) and therefore never freed. <b>Dangling pointer:</b> a pointer that still holds the address of memory that has been freed (or of a variable that no longer exists).</p>
<ol>
<li><code>malloc(5)</code> gives 5 bytes, but 5 ints need 20: write <code>malloc(5 * sizeof(int))</code>, and check for NULL.</li>
<li>The second malloc overwrites p, so the first block leaks. Free it first (or use realloc).</li>
<li><code>p[0] = 7;</code> after free uses a dangling pointer.</li>
<li>The second <code>free(p)</code> is a double free.</li>
</ol>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int i;
    int *p = malloc(5 * sizeof(int));
    if (p == NULL) return 1;
    for (i = 0; i &lt; 5; i++) p[i] = i;
    free(p);
    p = malloc(10 * sizeof(int));
    if (p == NULL) return 1;
    p[0] = 7;
    printf("%d\n", p[0]);
    free(p);
    p = NULL;
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>7</code></pre>`},
    {q: String.raw`CAT-style (asked in CAT-1 D1 2025-26, Q4a): Compare and contrast malloc() and calloc() with respect to syntax, memory initialisation behaviour and typical usage scenarios.`, m: 5, ans: String.raw`<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">malloc()</th><th class="l">calloc()</th></tr>
<tr><td class="l">Syntax</td><td class="l"><code>ptr = (int *) malloc(n * sizeof(int));</code></td><td class="l"><code>ptr = (int *) calloc(n, sizeof(int));</code></td></tr>
<tr><td class="l">Arguments</td><td class="l">One: total bytes</td><td class="l">Two: number of elements, size of each</td></tr>
<tr><td class="l">Initialisation</td><td class="l">None: contents are garbage</td><td class="l">Every byte set to zero</td></tr>
<tr><td class="l">Speed</td><td class="l">Slightly faster (no clearing)</td><td class="l">Slightly slower (clears memory)</td></tr>
<tr><td class="l">On failure</td><td class="l">Returns NULL</td><td class="l">Returns NULL</td></tr>
<tr><td class="l">Typical use</td><td class="l">Buffers that are filled immediately (reading input), a single structure</td><td class="l">Arrays of counters or totals that must start at 0, zeroed tables</td></tr>
</table></div>
<p>Both live in <code>stdlib.h</code>, return <code>void *</code>, allocate one contiguous block on the heap, and must be released with <code>free()</code>.</p>`},
    {q: String.raw`CAT-style (asked in CAT-1 D2 2025-26, Q5): A smart-home controller collects power readings (watts) from a variable number of smart plugs. Write a C program that reads n, allocates n readings with malloc(), allocates a corrected array of size n with calloc() and copies the readings into it, then reads k new devices and uses realloc() to grow the readings array to n + k and reads the new values. Display the original, corrected and final readings and free all memory.`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int n, k, i;
    int *readings, *corrected, *tmp;
    printf("Enter number of IoT appliances: ");
    scanf("%d", &amp;n);
    readings = (int *) malloc(n * sizeof(int));
    corrected = (int *) calloc(n, sizeof(int));
    if (readings == NULL || corrected == NULL)
    {
        printf("Memory allocation failed\n");
        free(readings); free(corrected);
        return 1;
    }
    printf("Enter %d power readings (W): ", n);
    for (i = 0; i &lt; n; i++)
        scanf("%d", &amp;readings[i]);
    for (i = 0; i &lt; n; i++)
        corrected[i] = readings[i];              /* copy to the calloc array */
    printf("Enter number of new appliances: ");
    scanf("%d", &amp;k);
    tmp = (int *) realloc(readings, (n + k) * sizeof(int));
    if (tmp == NULL)                             /* old block is still valid */
    {
        printf("Reallocation failed\n");
        free(readings); free(corrected);
        return 1;
    }
    readings = tmp;
    printf("Enter %d new readings: ", k);
    for (i = n; i &lt; n + k; i++)
        scanf("%d", &amp;readings[i]);
    printf("\n\nOriginal readings : ");
    for (i = 0; i &lt; n; i++) printf("%d ", readings[i]);
    printf("\nCorrected readings: ");
    for (i = 0; i &lt; n; i++) printf("%d ", corrected[i]);
    printf("\nFinal readings    : ");
    for (i = 0; i &lt; n + k; i++) printf("%d ", readings[i]);
    printf("\n");
    free(readings);
    free(corrected);
    return 0;
}</code></pre><p>Sample run (n = 3: 120 60 900; k = 2: 40 1500):</p><pre><code>Enter number of IoT appliances: Enter 3 power readings (W): Enter number of new appliances: Enter 2 new readings: 

Original readings : 120 60 900 
Corrected readings: 120 60 900 
Final readings    : 120 60 900 40 1500 </code></pre><p><b>Marks points:</b> NULL checks after every allocation; realloc result stored in a temporary pointer so the original block can still be freed if realloc fails; the first n values survive realloc; both blocks freed at the end.</p>`},
    {q: String.raw`Asked in FAT D1 April 2026, Q3(b). Write a C program to dynamically allocate memory for N integers, then increase the memory to hold M more integers, display all the elements and finally release the memory. (5 marks)`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int n, m, i;
    int *a, *tmp;
    printf("Enter N: ");
    scanf("%d", &amp;n);
    a = (int *)malloc(n * sizeof(int));
    if (a == NULL) { printf("Allocation failed\n"); return 1; }
    printf("Enter %d integers: ", n);
    for (i = 0; i &lt; n; i++)
        scanf("%d", &amp;a[i]);
    printf("\nEnter M (extra elements): ");
    scanf("%d", &amp;m);
    tmp = (int *)realloc(a, (n + m) * sizeof(int));   /* grow, old values kept */
    if (tmp == NULL) { free(a); printf("Reallocation failed\n"); return 1; }
    a = tmp;
    printf("Enter %d more integers: ", m);
    for (i = n; i &lt; n + m; i++)
        scanf("%d", &amp;a[i]);
    printf("\nAll %d elements: ", n + m);
    for (i = 0; i &lt; n + m; i++)
        printf("%d ", a[i]);
    printf("\n");
    free(a);                 /* release the memory */
    a = NULL;
    return 0;
}</code></pre>
<p>Sample run (N = 3: 10 20 30, M = 2: 40 50):</p><pre><code>Enter N: Enter 3 integers: 
Enter M (extra elements): Enter 2 more integers: 
All 5 elements: 10 20 30 40 50</code></pre>
<p>Marking: malloc with sizeof and NULL check (1), reading (1), realloc through a temporary with check (1.5), display (0.5), free and NULL (1).</p>`},
    {q: String.raw`Write a program that builds the first n rows of Pascal's triangle in a jagged dynamically allocated array (row i holds exactly i + 1 ints), prints it and frees it. Draw the memory picture. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int rows = 5, i, j;
    int **t = malloc(rows * sizeof(int *));      /* one pointer per row */
    if (t == NULL) return 1;
    for (i = 0; i &lt; rows; i++) {
        t[i] = calloc(i + 1, sizeof(int));       /* row i has i + 1 entries */
        if (t[i] == NULL) return 1;
        t[i][0] = t[i][i] = 1;
        for (j = 1; j &lt; i; j++)
            t[i][j] = t[i - 1][j - 1] + t[i - 1][j];
    }
    for (i = 0; i &lt; rows; i++) {
        for (j = 0; j &lt;= i; j++)
            printf("%d ", t[i][j]);
        printf("\n");
    }
    for (i = 0; i &lt; rows; i++)
        free(t[i]);                               /* rows first */
    free(t);                                      /* then the row table */
    return 0;
}</code></pre><pre><code>1 
1 1 
1 2 1 
1 3 3 1 
1 4 6 4 1</code></pre>
<p><b>Memory picture.</b> t points to a heap table of 5 pointers (40 bytes); t[i] points to its own heap block of i + 1 ints (see the diagram in the lesson). Total data = 15 ints instead of 25 for a square array.</p>
<p>Marking: row-pointer table (2), per-row calloc with correct size (2), triangle logic (3), printing (1), correct free order with reason (2).</p>`},
    {q: String.raw`Explain what happens in memory during <code>p = realloc(p, newSize)</code> when (a) the block can grow in place, (b) it must move, (c) memory is not available. Why is this statement unsafe and how do you fix it? (5 marks)`, m: 5, ans: String.raw`<ol><li>(a) In place: the block is extended; the same address is returned; old data untouched; the new part is uninitialised.</li>
<li>(b) Move: a new block of newSize is allocated, the old contents (up to the smaller size) are copied, the old block is freed, and the new address is returned. Any other pointer that held the old address now dangles.</li>
<li>(c) Failure: NULL is returned and the old block is <b>not</b> freed.</li></ol>
<p>In case (c), <code>p = realloc(p, newSize)</code> overwrites p with NULL, so the old block can never be freed: a leak, and the data is lost. Fix:</p>
<pre><code>int *tmp = realloc(p, newSize);
if (tmp == NULL) { /* report; p is still valid */ free(p); return 1; }
p = tmp;</code></pre>`}
  ]
});

COURSE.lessons.push({
  id: "m2-5",
  mod: 2,
  title: "Structures: arrays of structures, nested structures, size and padding",
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A structure groups related values of <i>different</i> types (roll number, name, marks) under one name. Arrays of structures model tables of records, nested structures model records inside records, and padding explains why <code>sizeof</code> is often larger than you expect.</p>

<h2>1. Defining and using a structure</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Structure</b>: a user-defined type that groups variables (members) of possibly different types under one name.</li>
<li><b>Structure tag</b>: the name after <code>struct</code>; together they name the type (<code>struct student</code>).</li>
<li><b>Array of structures</b>: an array whose every element is a structure, i.e. a table of records.</li>
<li><b>Nested structure</b>: a structure that has another structure as a member.</li></ul></div>
<pre><code>struct student                 /* structure tag */
{
    int roll;                  /* members */
    char name[20];
    float marks;
};                             /* semicolon is compulsory */

struct student s1;                         /* variable */
struct student s2 = {102, "Ravi", 92.0f};  /* initialised in member order */
struct student s3 = {.marks = 70.5f, .roll = 103};  /* C99 designated initialisers */

s1.roll = 101;                 /* dot operator accesses a member */
strcpy(s1.name, "Asha");       /* arrays inside must be copied, not assigned */
s1 = s2;                       /* whole-structure assignment is allowed: copies every member */</code></pre>
<div class="box"><p class="t">Key facts</p>
<ul>
<li>A structure definition is a template: no memory is allocated until a variable is declared.</li>
<li>Members are accessed with <code>.</code> on a variable and <code>-&gt;</code> on a pointer (next lesson).</li>
<li>Structures can be assigned with <code>=</code> (same type) but <b>cannot</b> be compared with <code>==</code>; compare member by member.</li>
<li><code>typedef struct student Student;</code> lets you write <code>Student s;</code> instead of <code>struct student s;</code>.</li>
</ul></div>
<svg viewBox="0 0 460 140" class="fig" role="img" aria-label="Memory of struct student s2: roll at offsets 0 to 3, name array at 4 to 23, marks at 24 to 27; total 28 bytes">
  <g font-size="12">
    <text x="230" y="18" text-anchor="middle" class="t-acc">struct student s2 = {102, "Ravi", 92.0f};   sizeof = 28</text>
    <rect x="20" y="34" width="64" height="40" class="s-blue f-blue" stroke-width="1.5"/>
    <rect x="84" y="34" width="290" height="40" class="s-green f-green" stroke-width="1.5"/>
    <rect x="374" y="34" width="64" height="40" class="s-purple f-purple" stroke-width="1.5"/>
    <text x="52" y="58" text-anchor="middle" class="t-blue">102</text>
    <text x="229" y="58" text-anchor="middle" class="t-green">R a v i \0 . . . (20 chars)</text>
    <text x="406" y="58" text-anchor="middle" class="t-purple">92.0</text>
    <text x="52" y="92" text-anchor="middle" class="t-blue">roll</text><text x="229" y="92" text-anchor="middle" class="t-green">name[20]</text><text x="406" y="92" text-anchor="middle" class="t-purple">marks</text>
    <text x="20" y="112" class="t-mute">0</text><text x="84" y="112" class="t-mute">4</text><text x="366" y="112" class="t-mute">24</text><text x="430" y="112" class="t-mute">28</text>
    <text x="230" y="132" text-anchor="middle" class="t-mute">s2.roll, s2.name, s2.marks: dot = "member of"</text>
  </g>
</svg>
<div class="tw"><table>
<tr><th class="l">Array</th><th class="l">Structure</th></tr>
<tr><td class="l">Elements of the same type</td><td class="l">Members of different types</td></tr>
<tr><td class="l">Accessed by index <code>a[i]</code></td><td class="l">Accessed by name <code>s.roll</code></td></tr>
<tr><td class="l">Cannot be assigned as a whole</td><td class="l">Can be assigned as a whole</td></tr>
<tr><td class="l">Name decays to a pointer</td><td class="l">Name is the whole object</td></tr>
</table></div>

<h2>2. Size and padding</h2>
<p>The CPU reads data fastest when each value starts at an address that is a multiple of its size (its <b>alignment</b>). The compiler therefore inserts unused <b>padding</b> bytes between members, and at the end so that arrays of the structure stay aligned.</p>
<div class="box formula"><p class="t">Padding rules (gcc, 64-bit)</p>
<ol>
<li>Alignment: char 1, short 2, int and float 4, double, long and pointers 8, long double 16. An array has the alignment of its element type.</li>
<li>Each member's offset is rounded up to a multiple of its alignment.</li>
<li>The total size is rounded up to a multiple of the largest member alignment.</li>
<li>Ordering members from largest to smallest alignment minimises padding.</li>
</ol></div>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="struct A char c, int i, char d uses 12 bytes with 6 padding bytes; struct B int i, char c, char d uses 8 bytes with 2 padding bytes">
  <g font-size="11">
    <text x="20" y="20" class="t-acc">struct A { char c; int i; char d; }  = 12 bytes</text>
    <rect x="20" y="30" width="30" height="30" class="s-blue f-blue"/><rect x="50" y="30" width="90" height="30" class="s-red f-red"/><rect x="140" y="30" width="120" height="30" class="s-green f-green"/><rect x="260" y="30" width="30" height="30" class="s-blue f-blue"/><rect x="290" y="30" width="90" height="30" class="s-red f-red"/>
    <text x="35" y="50" text-anchor="middle" class="t-blue">c</text><text x="95" y="50" text-anchor="middle" class="t-red">pad 3</text><text x="200" y="50" text-anchor="middle" class="t-green">i (4)</text><text x="275" y="50" text-anchor="middle" class="t-blue">d</text><text x="335" y="50" text-anchor="middle" class="t-red">pad 3</text>
    <text x="20" y="90" class="t-acc">struct B { int i; char c; char d; }  = 8 bytes</text>
    <rect x="20" y="100" width="120" height="30" class="s-green f-green"/><rect x="140" y="100" width="30" height="30" class="s-blue f-blue"/><rect x="170" y="100" width="30" height="30" class="s-blue f-blue"/><rect x="200" y="100" width="60" height="30" class="s-red f-red"/>
    <text x="80" y="120" text-anchor="middle" class="t-green">i (4)</text><text x="155" y="120" text-anchor="middle" class="t-blue">c</text><text x="185" y="120" text-anchor="middle" class="t-blue">d</text><text x="230" y="120" text-anchor="middle" class="t-red">pad 2</text>
    <text x="20" y="146" class="t-mute">each box = 1 byte x 30 px; red = padding inserted by the compiler</text>
  </g>
</svg>
<div class="tool"><p class="tt">Struct size and padding explainer <span>type the members, e.g. char c; int i; char d;</span></p>
<div class="row"><label>Members <input data-x="mem" size="40" value="char c; double d; int i;"></label> <button class="btn" data-x="go">Explain</button></div>
<div class="out" data-x="out"></div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Store three student records in an array of structures, print them as a table, and find the topper and the class average.</p>
<pre><code>#include &lt;stdio.h&gt;
struct student
{
    int roll;
    char name[20];
    float marks;
};
int main(void)
{
    struct student s[3] = {
        {101, "Asha", 88.5f},
        {102, "Ravi", 92.0f},
        {103, "Meena", 79.25f}
    };
    int i, top = 0;
    float sum = 0;
    for (i = 0; i &lt; 3; i++)
    {
        printf("%d %-6s %.2f\n", s[i].roll, s[i].name, s[i].marks);
        sum += s[i].marks;
        if (s[i].marks &gt; s[top].marks)
            top = i;
    }
    printf("Topper: %s (%.2f)\n", s[top].name, s[top].marks);
    printf("Class average: %.2f\n", sum / 3);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>s[i].marks</code>: index first selects the record, dot selects the member.</li>
<li>Keeping the index of the best record (top) lets us print every field of the topper.</li>
<li>Average $= (88.5 + 92 + 79.25)/3 = 259.75/3 = 86.58$.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>101 Asha   88.50
102 Ravi   92.00
103 Meena  79.25
Topper: Ravi (92.00)
Class average: 86.58</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Nested structure: an employee has a date of joining. Print the record, then show that structure assignment makes an independent copy.</p>
<pre><code>#include &lt;stdio.h&gt;
struct date
{
    int d, m, y;
};
struct employee
{
    int id;
    char name[20];
    struct date doj;          /* nested structure */
    float salary;
};
int main(void)
{
    struct employee e = {7, "Kiran", {15, 7, 2024}, 55000};
    struct employee f;
    printf("%d %s joined on %02d/%02d/%d\n", e.id, e.name, e.doj.d, e.doj.m, e.doj.y);
    f = e;                    /* copies all members, including doj and name */
    f.salary += 5000;
    f.doj.y = 2025;
    printf("e: %.0f %d\n", e.salary, e.doj.y);
    printf("f: %.0f %d\n", f.salary, f.doj.y);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Nested members are reached with two dots: <code>e.doj.y</code>. Inner braces initialise the inner structure.</li>
<li><code>%02d</code> prints 7 as 07.</li>
<li><code>f = e</code> copies everything; changing f afterwards leaves e unchanged.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>7 Kiran joined on 15/07/2024
e: 55000 2024
f: 60000 2025</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Find the size of each structure on 64-bit gcc, showing the offsets.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stddef.h&gt;
struct A { char c; int i; char d; };
struct B { int i; char c; char d; };
struct C { char c; double d; int i; };
struct D { double d; int i; char c; };
int main(void)
{
    printf("A: %zu (i at %zu, d at %zu)\n", sizeof(struct A), offsetof(struct A, i), offsetof(struct A, d));
    printf("B: %zu (c at %zu, d at %zu)\n", sizeof(struct B), offsetof(struct B, c), offsetof(struct B, d));
    printf("C: %zu (d at %zu, i at %zu)\n", sizeof(struct C), offsetof(struct C, d), offsetof(struct C, i));
    printf("D: %zu (i at %zu, c at %zu)\n", sizeof(struct D), offsetof(struct D, i), offsetof(struct D, c));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>A: c at 0; i needs a multiple of 4, so 3 padding bytes, i at 4-7; d at 8; total 9 rounded up to a multiple of 4 = <b>12</b>.</li>
<li>B: i at 0-3, c at 4, d at 5; 6 rounded to 4s = <b>8</b>. Same members, 4 bytes less.</li>
<li>C: c at 0; 7 padding bytes; d at 8-15; i at 16-19; 20 rounded to a multiple of 8 = <b>24</b>.</li>
<li>D: d 0-7, i 8-11, c 12; 13 rounded to 8s = <b>16</b>.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>A: 12 (i at 4, d at 8)
B: 8 (c at 4, d at 5)
C: 24 (d at 8, i at 16)
D: 16 (i at 8, c at 12)</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Using typedef, sort an array of structures by marks in descending order and print a rank list.</p>
<pre><code>#include &lt;stdio.h&gt;
typedef struct
{
    char name[20];
    int marks;
} Student;
int main(void)
{
    Student s[4] = {{"Anu", 72}, {"Bala", 91}, {"Kiran", 85}, {"Meena", 64}};
    Student t;
    int i, j, n = 4;
    for (i = 0; i &lt; n - 1; i++)
        for (j = 0; j &lt; n - 1 - i; j++)
            if (s[j].marks &lt; s[j + 1].marks)
            {
                t = s[j];
                s[j] = s[j + 1];
                s[j + 1] = t;
            }
    for (i = 0; i &lt; n; i++)
        printf("%d. %s %d\n", i + 1, s[i].name, s[i].marks);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Compare by one member (<code>marks</code>) but swap whole records with structure assignment, so names move with their marks.</li>
<li>Descending order: swap when the left mark is smaller.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>1. Bala 91
2. Kiran 85
3. Anu 72
4. Meena 64</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides: initialising and nesting structures)</p>
<p class="q">The slides initialise <code>struct object player1 = {"player1", 0, 0};</code>, then also show <code>player1.id = "player1";</code>. They also nest <code>struct Address</code> inside <code>struct Student</code>. Which statements are legal, and what is printed?</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
struct object {
    char id[20];
    int xpos;
    int ypos;
};
int main(void)
{
    struct object player1 = {"player1", 0, 0};   /* initialiser list: OK */
    struct object player2;
    /* player2.id = "player2";   error: assignment to expression with array type */
    strcpy(player2.id, "player2");                /* copy into the array */
    player2.xpos = 5;
    player2.ypos = 7;
    printf("%s (%d,%d)\n", player1.id, player1.xpos, player1.ypos);
    printf("%s (%d,%d)\n", player2.id, player2.xpos, player2.ypos);
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
struct Student {
    char name[50];
    int age;
    struct Address {          /* nested structure */
        char city[50];
        int zip;
    } address;                /* member of type struct Address */
};
int main(void)
{
    struct Student s1;
    strcpy(s1.name, "Alice");
    s1.age = 20;
    strcpy(s1.address.city, "New York");   /* outer.inner.member */
    s1.address.zip = 10001;
    printf("Name: %s\n", s1.name);
    printf("Age: %d\n", s1.age);
    printf("City: %s\n", s1.address.city);
    printf("ZIP Code: %d\n", s1.address.zip);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>An initialiser list at the point of declaration may fill a char array from a string: legal.</li>
<li><code>player1.id = "player1";</code> is <b>illegal</b>: an array cannot be assigned. gcc: "assignment to expression with array type". Use <code>strcpy(player2.id, "player2");</code>.</li>
<li>Nested members are reached with two dots: <code>s1.address.city</code>, <code>s1.address.zip</code>.</li>
</ol>
<p class="ans">gcc on the illegal line, then the two corrected programs:</p>
<pre><code>sinit_err.c:5:16: error: assignment to expression with array type</code></pre><pre><code>player1 (0,0)
player2 (5,7)</code></pre><pre><code>Name: Alice
Age: 20
City: New York
ZIP Code: 10001</code></pre></div>
<div class="wex"><p class="lab">Worked example 6 (from your class slides: global structure variables and an array of structures)</p>
<p class="q">Variables declared after the closing brace of a structure (<code>} student1, student2, student3;</code>) are global. Predict the output, including an unset member, and print an array of three students with a function.</p>
<pre><code>#include &lt;stdio.h&gt;
struct student {
    int id;
    char *name;
    float percentage;
} student1, student2, student3;     /* global structure variables */
int main(void)
{
    student1.id = 1;
    student2.name = "Angelina";
    student3.percentage = 90.5;
    printf(" Id is: %d \n", student1.id);
    printf(" Name is: %s \n", student2.name);
    printf(" Percentage is: %f \n", student3.percentage);
    printf(" student1.percentage (never set) = %f\n", student1.percentage);
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
struct Student {
    char name[50];
    int age;
    float marks;
};
void displayStudent(struct Student s)      /* structure passed by value */
{
    printf("Name: %s, Age: %d, Marks: %.2f\n", s.name, s.age, s.marks);
}
int main(void)
{
    struct Student students[3];
    strcpy(students[0].name, "Alice");   students[0].age = 20; students[0].marks = 85.5;
    strcpy(students[1].name, "Bob");     students[1].age = 22; students[1].marks = 90.2;
    strcpy(students[2].name, "Charlie"); students[2].age = 21; students[2].marks = 78.9;
    printf("Student Details:\n");
    for (int i = 0; i &lt; 3; i++)
        displayStudent(students[i]);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>Only student1.id, student2.name and student3.percentage are set.</li>
<li>Global structure variables are zero-initialised, so student1.percentage prints 0.000000 (an unset local structure would hold garbage).</li>
<li>For the array, <code>students[i].name</code> is the name of student i; each element is passed by value to displayStudent().</li>
</ol>
<p class="ans">Output:</p>
<pre><code> Id is: 1 
 Name is: Angelina 
 Percentage is: 90.500000 
 student1.percentage (never set) = 0.000000</code></pre><pre><code>Student Details:
Name: Alice, Age: 20, Marks: 85.50
Name: Bob, Age: 22, Marks: 90.20
Name: Charlie, Age: 21, Marks: 78.90</code></pre></div>
<div class="box warn"><p class="t">Common mistakes</p><div class="wex"><p class="lab">Worked example 7: computing padding step by step</p>
<p class="q">Find the offset of every member and the size of <code>struct T { char a; double b; short c; int d; char e; };</code> on 64-bit gcc. Then reorder it.</p>
<div class="steps">
<div class="st">a (char, align 1) at offset 0. Next free byte: 1.</div>
<div class="st">b (double, align 8): 1 is not a multiple of 8, so 7 padding bytes; b at 8 to 15. Next: 16.</div>
<div class="st">c (short, align 2) at 16 to 17. Next: 18.</div>
<div class="st">d (int, align 4): 18 rounds up to 20 (2 padding bytes); d at 20 to 23. Next: 24.</div>
<div class="st">e (char) at 24. Used 25 bytes.</div>
<div class="st">Largest alignment is 8 (double), so 25 rounds up to <b>32</b>. Padding = 32 - 16 data bytes = 16 wasted.</div>
<div class="st">Sorted largest first (double, int, short, char, char): 8 + 4 + 2 + 1 + 1 = 16, already a multiple of 8: <b>16</b> bytes.</div>
</div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stddef.h&gt;
struct T { char a; double b; short c; int d; char e; };
struct U { double b; int d; short c; char a; char e; };   /* same members, sorted */
int main(void)
{
    printf("a=%zu b=%zu c=%zu d=%zu e=%zu size=%zu\n",
           offsetof(struct T, a), offsetof(struct T, b), offsetof(struct T, c),
           offsetof(struct T, d), offsetof(struct T, e), sizeof(struct T));
    printf("sorted size=%zu\n", sizeof(struct U));
    return 0;
}</code></pre><pre><code>a=0 b=8 c=16 d=20 e=24 size=32
sorted size=16</code></pre>
</div>
<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q4 (10 marks)</p><p>Store N patients with nested structures: ID, name, an Address (city, pincode) and Medical details (doctor name, consultation fee); display all, the patient with the highest fee and the total fees. FAT D2 April 2026 Q3(a) (Stock) and Q3(b) (Patient with a nested Report) are in the exam questions below; CAT-2 A1 Chennai 2026 Q1 uses an Order with a nested Customer and an array of Products.</p></div>
<svg viewBox="0 0 460 120" class="fig" role="img" aria-label="struct Patient contains id, name, a nested struct Address with city and pincode, and a nested struct Medical with doctor and fee">
  <g font-size="12">
    <rect x="10" y="10" width="440" height="100" rx="8" class="s-acc f-bg" stroke-width="2"/>
    <text x="20" y="28" class="t-acc">struct Patient p[i]</text>
    <rect x="20" y="40" width="50" height="56" rx="5" class="s-blue f-blue"/><text x="45" y="72" text-anchor="middle" class="t-blue">id</text>
    <rect x="78" y="40" width="70" height="56" rx="5" class="s-blue f-blue"/><text x="113" y="72" text-anchor="middle" class="t-blue">name</text>
    <rect x="156" y="40" width="140" height="56" rx="5" class="s-green f-green"/><text x="226" y="56" text-anchor="middle" class="t-green">addr (struct Address)</text><text x="226" y="74" text-anchor="middle" class="t-green">city | pincode</text><text x="226" y="90" text-anchor="middle" class="t-mute">p[i].addr.city</text>
    <rect x="304" y="40" width="140" height="56" rx="5" class="s-purple f-purple"/><text x="374" y="56" text-anchor="middle" class="t-purple">med (struct Medical)</text><text x="374" y="74" text-anchor="middle" class="t-purple">doctor | fee</text><text x="374" y="90" text-anchor="middle" class="t-mute">p[i].med.fee</text>
  </g>
</svg>
<div class="wex"><p class="lab">Worked example 8: nested structures in an array (FAT-style)</p>
<p class="q">Write the patient program described above and run it for 3 patients.</p>
<pre><code>#include &lt;stdio.h&gt;
struct Address { char city[20]; int pincode; };
struct Medical { char doctor[20]; float fee; };
struct Patient {
    int id;
    char name[20];
    struct Address addr;        /* nested structure 1 */
    struct Medical med;         /* nested structure 2 */
};
int main(void)
{
    struct Patient p[10];
    int n, i, hi = 0;
    float total = 0;
    printf("Enter number of patients: ");
    scanf("%d", &amp;n);
    for (i = 0; i &lt; n; i++) {
        printf("Patient %d (id name city pincode doctor fee): ", i + 1);
        scanf("%d %19s %19s %d %19s %f", &amp;p[i].id, p[i].name, p[i].addr.city,
              &amp;p[i].addr.pincode, p[i].med.doctor, &amp;p[i].med.fee);
    }
    printf("\n%-4s %-8s %-10s %-7s %-8s %8s\n", "ID", "Name", "City", "PIN", "Doctor", "Fee");
    for (i = 0; i &lt; n; i++) {
        printf("%-4d %-8s %-10s %-7d %-8s %8.2f\n", p[i].id, p[i].name, p[i].addr.city,
               p[i].addr.pincode, p[i].med.doctor, p[i].med.fee);
        total += p[i].med.fee;
        if (p[i].med.fee &gt; p[hi].med.fee) hi = i;
    }
    printf("Highest fee: %s (%.2f)\n", p[hi].name, p[hi].med.fee);
    printf("Total fees : %.2f\n", total);
    return 0;
}</code></pre>
<p>Input:</p><pre><code>3
1 Ravi Vellore 632014 Kumar 500
2 Asha Chennai 600001 Priya 750.5
3 John Katpadi 632007 Kumar 300</code></pre>
<p class="sol">Solution</p>
<ol><li>Reading a nested member needs the full path: <code>&amp;p[i].addr.pincode</code>; string members need no <code>&amp;</code> because an array name is already an address.</li>
<li>Total = 500 + 750.5 + 300 = 1550.50; the largest fee is Asha's 750.50, tracked by index hi.</li>
<li><code>%19s</code> stops a long word from overflowing a 20-char member.</li></ol>
<p class="ans">Output:</p>
<pre><code>Enter number of patients: Patient 1 (id name city pincode doctor fee): Patient 2 (id name city pincode doctor fee): Patient 3 (id name city pincode doctor fee): 
ID   Name     City       PIN     Doctor        Fee
1    Ravi     Vellore    632014  Kumar      500.00
2    Asha     Chennai    600001  Priya      750.50
3    John     Katpadi    632007  Kumar      300.00
Highest fee: Asha (750.50)
Total fees : 1550.50</code></pre>
</div>
<div class="box tip"><p class="t">Exam tip: how FAT structure questions are marked</p>
<p>Typical split for 10 marks: structure definition(s) with correct types (2), array of structures and input loop (2), computation such as total/average/max (3), formatted display (2), sample input/output (1). Always show a sample run; it is often a mark on its own.</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. Write a function same(a, b) that tells whether two struct point {int x, y; char tag[8];} values are equal. Why can't you use ==?</button><div hidden>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
struct point { int x, y; char tag[8]; };
int same(struct point a, struct point b)        /* == is not allowed on structs */
{
    return a.x == b.x &amp;&amp; a.y == b.y &amp;&amp; strcmp(a.tag, b.tag) == 0;
}
int main(void)
{
    struct point p = {1, 2, "A"}, q = p, r = {1, 2, "B"};
    printf("%d %d\n", same(p, q), same(p, r));
    q.tag[0] = 'Z';
    printf("%s %s\n", p.tag, q.tag);
    return 0;
}</code></pre><pre><code>1 0
A Z</code></pre>
<p>C defines no == for structures (padding bytes may differ), so compare member by member; strings with strcmp. The second line shows that <code>q = p</code> made an independent copy of the array member too.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. What is sizeof(struct {char c; short s; char d; int i;}) on 64-bit gcc?</button><div hidden>
<p>c at 0, s at 2 (1 pad), d at 4, i at 8 (3 pad): 12 bytes, a multiple of 4. Reordered as int, short, char, char it would be 8.</p></div></div>

<ul>
<li>Missing semicolon after the closing brace of a structure definition.</li>
<li><code>s.name = "Asha";</code>: an array member cannot be assigned; use <code>strcpy</code> or initialise.</li>
<li><code>if (s1 == s2)</code>: structures cannot be compared with <code>==</code>.</li>
<li>Adding member sizes and calling it the structure size; remember padding.</li>
<li>Initialising a member inside the definition (<code>struct s { int x = 5; };</code>) is not allowed in C.</li>
<li>Using <code>&amp;</code> with a string member in scanf (<code>&amp;s.name</code>) works by accident but is the wrong type; write <code>s.name</code>.</li>
<li>Forgetting the outer variable when accessing a nested member: <code>addr.city</code> instead of <code>p[i].addr.city</code>.</li>
<li>Declaring an array of 5 structures but reading n &gt; 5 records without a check.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Structure vs array (one line)</div><div class="bk">Array: same-type elements by index. Structure: mixed-type members by name.</div></div>
<div class="flip"><div class="fr">Is memory allocated by a structure definition?</div><div class="bk">No, it is a template; memory comes with each variable.</div></div>
<div class="flip"><div class="fr">Can you write s1 = s2? s1 == s2?</div><div class="bk">Assignment yes (copies all members); comparison no.</div></div>
<div class="flip"><div class="fr">Access a nested member</div><div class="bk">outer.inner.member, e.g. <code>e.doj.y</code>.</div></div>
<div class="flip"><div class="fr">Why padding?</div><div class="bk">Each member starts at a multiple of its alignment for fast access; total rounded to the largest alignment.</div></div>
<div class="flip"><div class="fr">Minimise padding?</div><div class="bk">Order members from largest to smallest alignment.</div></div>
<div class="flip"><div class="fr">Store a string in a char-array member</div><div class="bk"><code>strcpy(s.name, "Asha");</code> or initialise at declaration.</div></div>
<div class="flip"><div class="fr">What does typedef do?</div><div class="bk">Creates an alias for an existing type, e.g. <code>typedef struct student Student;</code></div></div>
</div>`,
  quiz: [
    {q: String.raw`Which operator accesses a member through a structure variable?`, o: [String.raw`-&gt;`, String.raw`.`, String.raw`*`, String.raw`&amp;`], a: 1, w: String.raw`The dot operator is used with a structure variable; -> is used with a pointer to a structure.`},
    {q: String.raw`On 64-bit gcc, what is <code>sizeof(struct {char c; int i;})</code>?`, o: [String.raw`5`, String.raw`6`, String.raw`8`, String.raw`16`], a: 2, w: String.raw`c at 0, 3 padding bytes, i at 4-7: total 8.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
struct p { int x, y; };
int main(void)
{
    struct p a = {1, 2}, b;
    b = a;
    b.x = 5;
    printf("%d %d", a.x, b.x);
    return 0;
}</code></pre>`, o: [String.raw`5 5`, String.raw`1 5`, String.raw`1 1`, String.raw`Compile error`], a: 1, w: String.raw`Structure assignment copies the members; b is independent of a.`},
    {q: String.raw`Which operation is NOT allowed on two structure variables of the same type?`, o: [String.raw`s1 = s2;`, String.raw`passing s1 to a function`, String.raw`s1 == s2`, String.raw`returning s1 from a function`], a: 2, w: String.raw`C does not define == for structures; compare members individually.`},
    {q: String.raw`For <code>struct emp { struct date { int d, m, y; } doj; } e;</code>, how do you access the year?`, o: [String.raw`e.y`, String.raw`e.doj.y`, String.raw`doj.e.y`, String.raw`e->doj->y`], a: 1, w: String.raw`Go from the outer variable to the inner member, then to its member.`},
    {q: String.raw`What is the size of <code>struct { char a; char b; double d; }</code> on 64-bit gcc?`, o: [String.raw`10`, String.raw`12`, String.raw`16`, String.raw`24`], a: 2, w: String.raw`a at 0, b at 1, 6 padding bytes, d at 8-15: total 16.`},
    {q: String.raw`What does <code>typedef</code> do?`, o: [String.raw`Creates a new data type with new storage`, String.raw`Gives a new name (alias) to an existing type`, String.raw`Allocates memory for a structure`, String.raw`Defines a macro`], a: 1, w: String.raw`typedef only creates an alias, such as Student for struct student.`},
    {q: String.raw`Given <code>struct object { char id[20]; int x; } p;</code>, which statement stores "player1" in p.id?`, o: [String.raw`p.id = "player1";`, String.raw`strcpy(p.id, "player1");`, String.raw`p->id = "player1";`, String.raw`p.id[] = "player1";`], a: 1, w: String.raw`Arrays cannot be assigned; copy the characters with strcpy (or use an initialiser at declaration).`},
    {q: String.raw`How do you access zip in <code>struct Student { ... struct Address { int zip; } address; } s1;</code>?`, o: [String.raw`s1.zip`, String.raw`s1.Address.zip`, String.raw`s1.address.zip`, String.raw`s1->address->zip`], a: 2, w: String.raw`Use the member name (address), not the tag name (Address), with one dot per level.`},
    {q: String.raw`Using the rules, what is <code>sizeof(struct T { char a; double b; short c; int d; char e; })</code> on 64-bit gcc?`, o: [String.raw`32`, String.raw`16`, String.raw`24`, String.raw`20`], a: 0, w: String.raw`Offsets: a 0, b 8 (7 pad), c 16, d 20 (2 pad), e 24; 25 rounds up to a multiple of 8 = 32. 16 is the raw data total (and the size after sorting); 24 and 20 forget the trailing or internal padding.`},
    {q: String.raw`Which scanf call correctly reads the pincode of patient i in <code>p[i].addr.pincode</code>?`, o: [String.raw`<code>scanf("%d", &amp;p[i].addr.pincode);</code>`, String.raw`<code>scanf("%d", p[i].addr.pincode);</code>`, String.raw`<code>scanf("%d", &amp;p[i].pincode);</code>`, String.raw`<code>scanf("%d", p[i]-&gt;addr.pincode);</code>`], a: 0, w: String.raw`scanf needs the address of an int member: <code>&amp;</code> applies to the whole path <code>p[i].addr.pincode</code>. Without &amp; it passes the value; pincode is not a direct member of p[i]; p[i] is a structure, not a pointer, so -&gt; is wrong.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
struct point { int x, y; char tag[8]; };
int same(struct point a, struct point b)        /* == is not allowed on structs */
{
    return a.x == b.x &amp;&amp; a.y == b.y &amp;&amp; strcmp(a.tag, b.tag) == 0;
}
int main(void)
{
    struct point p = {1, 2, "A"}, q = p, r = {1, 2, "B"};
    printf("%d %d\n", same(p, q), same(p, r));
    q.tag[0] = 'Z';
    printf("%s %s\n", p.tag, q.tag);
    return 0;
}</code></pre>`, o: [String.raw`1 0 / A Z`, String.raw`1 1 / Z Z`, String.raw`0 0 / A Z`, String.raw`Compile error`], a: 0, w: String.raw`p and q have equal members (1), r differs in tag (0). q = p copied the tag array, so changing q.tag leaves p.tag as "A".`},
    {q: String.raw`<code>struct s { int x = 5; };</code> in C gives:`, o: [String.raw`A compile error: members cannot be initialised in the definition`, String.raw`Every variable gets x = 5`, String.raw`A warning only`, String.raw`x = 5 for global variables only`], a: 0, w: String.raw`A structure definition only describes the layout; C does not allow default member values (C++ does). Initialise with <code>struct s v = {5};</code>.`},
    {q: String.raw`For <code>struct inventory table[4];</code> with members part_no (int), cost and price (float), what is <code>sizeof(table)</code>?`, o: [String.raw`48`, String.raw`12`, String.raw`16`, String.raw`4`], a: 0, w: String.raw`Each structure is 4 + 4 + 4 = 12 bytes with no padding; 4 elements make 48. 12 is one element, 4 the number of elements.`},
    {q: String.raw`Which is a valid way to give values to all members of a structure variable at declaration?`, o: [String.raw`<code>struct p a = {1, 2};</code>`, String.raw`<code>struct p a; a = {1, 2};</code>`, String.raw`<code>struct p a(1, 2);</code>`, String.raw`<code>struct p a = [1, 2];</code>`], a: 0, w: String.raw`A brace initialiser is allowed only in the declaration. Assigning a brace list later is an error in C (a compound literal <code>(struct p){1, 2}</code> would be needed); parentheses and square brackets are not initialiser syntax.`}
  ],
  exam: [
    {q: String.raw`Define a structure. Explain declaration, initialisation and member access. Write a program using an array of structures to read the roll number, name and three marks of n students and print each student's total, average and grade (A: 80+, B: 60+, C: 40+, else F).`, m: 10, ans: String.raw`<p>A <b>structure</b> is a user-defined data type that groups variables of different types under one name. <b>Declaration</b>: <code>struct tag { type member1; type member2; ... };</code> then <code>struct tag var;</code>. <b>Initialisation</b>: values in braces in member order, <code>struct tag v = {...};</code>. <b>Access</b>: <code>var.member</code>; through a pointer <code>ptr-&gt;member</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
struct student
{
    int roll;
    char name[20];
    int m[3];
    int total;
    float avg;
    char grade;
};
int main(void)
{
    struct student s[50];
    int n, i, j;
    printf("Enter n, then roll name m1 m2 m3 for each:\n");
    scanf("%d", &amp;n);
    for (i = 0; i &lt; n; i++)
    {
        scanf("%d %19s", &amp;s[i].roll, s[i].name);
        s[i].total = 0;
        for (j = 0; j &lt; 3; j++)
        {
            scanf("%d", &amp;s[i].m[j]);
            s[i].total += s[i].m[j];
        }
        s[i].avg = s[i].total / 3.0f;
        if (s[i].avg &gt;= 80) s[i].grade = 'A';
        else if (s[i].avg &gt;= 60) s[i].grade = 'B';
        else if (s[i].avg &gt;= 40) s[i].grade = 'C';
        else s[i].grade = 'F';
    }
    printf("Roll Name    Total Average Grade\n");
    for (i = 0; i &lt; n; i++)
        printf("%-4d %-7s %5d %7.2f %c\n", s[i].roll, s[i].name, s[i].total, s[i].avg, s[i].grade);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>3
101 Asha 85 90 78
102 Ravi 40 35 52
103 Meena 66 71 59</code></pre>
<p>Output:</p>
<pre><code>Enter n, then roll name m1 m2 m3 for each:
Roll Name    Total Average Grade
101  Asha      253   84.33 A
102  Ravi      127   42.33 C
103  Meena     196   65.33 B</code></pre>`},
    {q: String.raw`What is a nested structure? Write a program with a structure <code>book</code> containing title, price and a nested structure <code>date</code> of publication. Store four books and print those published after 2020, then the cheapest book.`, m: 10, ans: String.raw`<p>A <b>nested structure</b> is a structure used as a member of another structure. It can be defined separately (as below) or inside the outer structure. Inner members are reached with repeated dots: <code>b.pub.y</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
struct date
{
    int d, m, y;
};
struct book
{
    char title[30];
    float price;
    struct date pub;
};
int main(void)
{
    struct book b[4] = {
        {"Let Us C", 399.0f, {12, 3, 2019}},
        {"C Primer", 550.0f, {5, 8, 2021}},
        {"Data Structures", 475.5f, {20, 1, 2023}},
        {"Algorithms", 620.0f, {1, 11, 2018}}
    };
    int i, cheap = 0;
    printf("Published after 2020:\n");
    for (i = 0; i &lt; 4; i++)
    {
        if (b[i].pub.y &gt; 2020)
            printf("%s (%02d/%02d/%d) Rs %.2f\n", b[i].title, b[i].pub.d, b[i].pub.m, b[i].pub.y, b[i].price);
        if (b[i].price &lt; b[cheap].price)
            cheap = i;
    }
    printf("Cheapest: %s at Rs %.2f\n", b[cheap].title, b[cheap].price);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>Published after 2020:
C Primer (05/08/2021) Rs 550.00
Data Structures (20/01/2023) Rs 475.50
Cheapest: Let Us C at Rs 399.00</code></pre>`},
    {q: String.raw`Explain structure padding. Find, with offsets, the size of <code>struct R { char name[10]; int roll; float marks; char grade; };</code> and <code>struct Q { char a; short b; char c; int d; };</code> on a 64-bit gcc compiler. Reorder Q to reduce its size.`, m: 5, ans: String.raw`<p><b>Padding</b>: unused bytes inserted by the compiler so that each member starts at an address that is a multiple of its alignment, and so that the total size is a multiple of the largest alignment (keeps every element of an array aligned).</p>
<p><b>struct R</b>: name 0-9; roll needs a multiple of 4: 2 padding bytes, roll 12-15; marks 16-19; grade 20; total 21 rounded to a multiple of 4 = <b>24</b>.</p>
<p><b>struct Q</b>: a at 0; b needs a multiple of 2: 1 padding byte, b at 2-3; c at 4; d needs a multiple of 4: 3 padding bytes, d at 8-11; total <b>12</b>.</p>
<p><b>Reordered</b> <code>struct Q2 { int d; short b; char a; char c; };</code>: d 0-3, b 4-5, a 6, c 7: total <b>8</b>.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stddef.h&gt;
struct R { char name[10]; int roll; float marks; char grade; };
struct Q { char a; short b; char c; int d; };
struct Q2 { int d; short b; char a; char c; };
int main(void)
{
    printf("R=%zu roll@%zu marks@%zu grade@%zu\n", sizeof(struct R),
           offsetof(struct R, roll), offsetof(struct R, marks), offsetof(struct R, grade));
    printf("Q=%zu b@%zu c@%zu d@%zu\n", sizeof(struct Q),
           offsetof(struct Q, b), offsetof(struct Q, c), offsetof(struct Q, d));
    printf("Q2=%zu\n", sizeof(struct Q2));
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>R=24 roll@12 marks@16 grade@20
Q=12 b@2 c@4 d@8
Q2=8</code></pre>`},
    {q: String.raw`FAT-style (asked in FAT D2 April 2026, Q3a): A stock market system stores stock_ID (int), company_name (string), no_of_shares (int) and price_per_share (float). Define a structure Stock, create an array of 5 stocks, read them, compute Total Value = shares x price for each, display all stocks with their total value and display the company with the highest stock value.`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
struct Stock {
    int stock_ID;
    char company_name[30];
    int no_of_shares;
    float price_per_share;
};
int main(void)
{
    struct Stock s[5];
    float value[5];
    int i, best = 0;
    for (i = 0; i &lt; 5; i++)
    {
        printf("Stock %d (ID name shares price): ", i + 1);
        scanf("%d %29s %d %f", &amp;s[i].stock_ID, s[i].company_name,
              &amp;s[i].no_of_shares, &amp;s[i].price_per_share);
        value[i] = s[i].no_of_shares * s[i].price_per_share;
        if (value[i] &gt; value[best])
            best = i;
    }
    printf("\n%-5s %-10s %8s %10s %12s\n", "ID", "Company", "Shares", "Price", "Total");
    for (i = 0; i &lt; 5; i++)
        printf("%-5d %-10s %8d %10.2f %12.2f\n", s[i].stock_ID, s[i].company_name,
               s[i].no_of_shares, s[i].price_per_share, value[i]);
    printf("Highest stock value: %s (%.2f)\n", s[best].company_name, value[best]);
    return 0;
}</code></pre><p>Sample input: 1 TCS 120 3850.5 / 2 Infosys 200 1520 / 3 HDFC 150 1640.25 / 4 Wipro 500 480 / 5 ITC 300 455.5</p><pre><code>Stock 1 (ID name shares price): Stock 2 (ID name shares price): Stock 3 (ID name shares price): Stock 4 (ID name shares price): Stock 5 (ID name shares price): 
ID    Company      Shares      Price        Total
1     TCS             120    3850.50    462060.00
2     Infosys         200    1520.00    304000.00
3     HDFC            150    1640.25    246037.50
4     Wipro           500     480.00    240000.00
5     ITC             300     455.50    136650.00
Highest stock value: TCS (462060.00)</code></pre><p>Check: $120 \times 3850.5 = 462060$, the largest. The index of the maximum (best) is tracked while reading, so no second pass is needed.</p>`},
    {q: String.raw`FAT-style (asked in FAT D2 April 2026, Q3b): Define a structure Report (doctor name, diagnosis, consultation fee) and a structure Patient (ID, name, age and a nested Report). Store 5 patients in an array, display all details, the total consultation fees, the average fee per patient and the patient who paid the highest fee.`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
struct Report {
    char doctor[30];
    char diagnosis[30];
    float fee;
};
struct Patient {
    int id;
    char name[30];
    int age;
    struct Report rep;          /* nested structure */
};
int main(void)
{
    struct Patient p[5];
    float total = 0;
    int i, top = 0;
    for (i = 0; i &lt; 5; i++)
    {
        printf("Patient %d (id name age doctor diagnosis fee): ", i + 1);
        scanf("%d %29s %d %29s %29s %f", &amp;p[i].id, p[i].name, &amp;p[i].age,
              p[i].rep.doctor, p[i].rep.diagnosis, &amp;p[i].rep.fee);
        total += p[i].rep.fee;
        if (p[i].rep.fee &gt; p[top].rep.fee)
            top = i;
    }
    printf("\n%-4s %-8s %-4s %-10s %-10s %8s\n", "ID", "Name", "Age", "Doctor", "Diagnosis", "Fee");
    for (i = 0; i &lt; 5; i++)
        printf("%-4d %-8s %-4d %-10s %-10s %8.2f\n", p[i].id, p[i].name, p[i].age,
               p[i].rep.doctor, p[i].rep.diagnosis, p[i].rep.fee);
    printf("Total fees = %.2f, Average fee = %.2f\n", total, total / 5);
    printf("Highest fee paid by %s (%.2f)\n", p[top].name, p[top].rep.fee);
    return 0;
}</code></pre><pre><code>Patient 1 (id name age doctor diagnosis fee): Patient 2 (id name age doctor diagnosis fee): Patient 3 (id name age doctor diagnosis fee): Patient 4 (id name age doctor diagnosis fee): Patient 5 (id name age doctor diagnosis fee): 
ID   Name     Age  Doctor     Diagnosis       Fee
1    Arun     45   Mehta      Fever        500.00
2    Divya    30   Rao        Fracture    1500.00
3    Kiran    60   Iyer       Diabetes     800.00
4    Lata     25   Mehta      Migraine     650.00
5    Mani     50   Rao        Asthma       900.00
Total fees = 4350.00, Average fee = 870.00
Highest fee paid by Divya (1500.00)</code></pre><p>Check: total $= 500 + 1500 + 800 + 650 + 900 = 4350$, average $= 4350 / 5 = 870$. The nested member is reached as <code>p[i].rep.fee</code>.</p>`},
    {q: String.raw`Asked in FAT D1 April 2026, Q4. Using nested structures, store the details of N patients: patient ID, name, Address (city, pincode) and Medical details (doctor name, consultation fee). Read and display all the details, find the patient who paid the highest consultation fee and the total fees collected. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
struct Address { char city[20]; int pincode; };
struct Medical { char doctor[20]; float fee; };
struct Patient {
    int id;
    char name[20];
    struct Address addr;        /* nested structure 1 */
    struct Medical med;         /* nested structure 2 */
};
int main(void)
{
    struct Patient p[10];
    int n, i, hi = 0;
    float total = 0;
    printf("Enter number of patients: ");
    scanf("%d", &amp;n);
    for (i = 0; i &lt; n; i++) {
        printf("Patient %d (id name city pincode doctor fee): ", i + 1);
        scanf("%d %19s %19s %d %19s %f", &amp;p[i].id, p[i].name, p[i].addr.city,
              &amp;p[i].addr.pincode, p[i].med.doctor, &amp;p[i].med.fee);
    }
    printf("\n%-4s %-8s %-10s %-7s %-8s %8s\n", "ID", "Name", "City", "PIN", "Doctor", "Fee");
    for (i = 0; i &lt; n; i++) {
        printf("%-4d %-8s %-10s %-7d %-8s %8.2f\n", p[i].id, p[i].name, p[i].addr.city,
               p[i].addr.pincode, p[i].med.doctor, p[i].med.fee);
        total += p[i].med.fee;
        if (p[i].med.fee &gt; p[hi].med.fee) hi = i;
    }
    printf("Highest fee: %s (%.2f)\n", p[hi].name, p[hi].med.fee);
    printf("Total fees : %.2f\n", total);
    return 0;
}</code></pre>
<p>Sample run:</p><pre><code>3
1 Ravi Vellore 632014 Kumar 500
2 Asha Chennai 600001 Priya 750.5
3 John Katpadi 632007 Kumar 300</code></pre><pre><code>Enter number of patients: Patient 1 (id name city pincode doctor fee): Patient 2 (id name city pincode doctor fee): Patient 3 (id name city pincode doctor fee): 
ID   Name     City       PIN     Doctor        Fee
1    Ravi     Vellore    632014  Kumar      500.00
2    Asha     Chennai    600001  Priya      750.50
3    John     Katpadi    632007  Kumar      300.00
Highest fee: Asha (750.50)
Total fees : 1550.50</code></pre>
<p>Marking: three structure definitions with nesting (3), reading through nested members (2), display (2), highest fee and total (2), sample I/O (1).</p>`},
    {q: String.raw`Find the offset of each member and the size of <code>struct T { char a; double b; short c; int d; char e; };</code> on 64-bit gcc. Rearrange the members to minimise the size and state the new size. (5 marks)`, m: 5, ans: String.raw`<div class="tw"><table><tr><th>Member</th><th>Alignment</th><th>Offset</th><th>Padding before</th></tr>
<tr><td>char a</td><td>1</td><td>0</td><td>0</td></tr><tr><td>double b</td><td>8</td><td>8</td><td class="r">7</td></tr><tr><td>short c</td><td>2</td><td>16</td><td>0</td></tr><tr><td>int d</td><td>4</td><td>20</td><td class="r">2</td></tr><tr><td>char e</td><td>1</td><td>24</td><td>0</td></tr></table></div>
<p>Bytes used 25; rounded up to a multiple of the largest alignment (8): <b>32</b>. Reordered <code>double b; int d; short c; char a; char e;</code>: 8 + 4 + 2 + 1 + 1 = <b>16</b>.</p><pre><code>#include &lt;stdio.h&gt;
#include &lt;stddef.h&gt;
struct T { char a; double b; short c; int d; char e; };
struct U { double b; int d; short c; char a; char e; };   /* same members, sorted */
int main(void)
{
    printf("a=%zu b=%zu c=%zu d=%zu e=%zu size=%zu\n",
           offsetof(struct T, a), offsetof(struct T, b), offsetof(struct T, c),
           offsetof(struct T, d), offsetof(struct T, e), sizeof(struct T));
    printf("sorted size=%zu\n", sizeof(struct U));
    return 0;
}</code></pre><pre><code>a=0 b=8 c=16 d=20 e=24 size=32
sorted size=16</code></pre>`},
    {q: String.raw`Write a function that compares two structures of type <code>struct point { int x, y; char tag[8]; }</code> for equality. Explain why <code>==</code> cannot be used and what structure assignment copies. (5 marks)`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
struct point { int x, y; char tag[8]; };
int same(struct point a, struct point b)        /* == is not allowed on structs */
{
    return a.x == b.x &amp;&amp; a.y == b.y &amp;&amp; strcmp(a.tag, b.tag) == 0;
}
int main(void)
{
    struct point p = {1, 2, "A"}, q = p, r = {1, 2, "B"};
    printf("%d %d\n", same(p, q), same(p, r));
    q.tag[0] = 'Z';
    printf("%s %s\n", p.tag, q.tag);
    return 0;
}</code></pre><pre><code>1 0
A Z</code></pre>
<p>C provides assignment for structures (a member-by-member copy, including whole arrays inside them) but no relational operators: the compiler would have to decide how to compare arrays, strings and padding bytes, so <code>p == q</code> is a compile error ("invalid operands to binary =="). Compare each member; use <code>strcmp</code> for strings. The output shows that after <code>q = p</code>, changing q's array leaves p unchanged: the copy is independent.</p>`}
  ],
  init: function (root) {
    var inp = root.querySelector('[data-x="mem"]'), go = root.querySelector('[data-x="go"]'), out = root.querySelector('[data-x="out"]');
    if (!inp || !go || !out) return;
    var KW = {'unsigned': 1, 'signed': 1, 'short': 1, 'long': 1, 'int': 1, 'char': 1, 'float': 1, 'double': 1, '_Bool': 1, 'bool': 1, 'const': 1, 'volatile': 1};
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function baseOf(words) {
      var w = ' ' + words.join(' ') + ' ', longs = (w.match(/ long /g) || []).length;
      if (/ char /.test(w)) return {s: 1, a: 1};
      if (/ (_Bool|bool) /.test(w)) return {s: 1, a: 1};
      if (/ short /.test(w)) return {s: 2, a: 2};
      if (/ double /.test(w)) return longs ? {s: 16, a: 16} : {s: 8, a: 8};
      if (/ float /.test(w)) return {s: 4, a: 4};
      if (longs) return {s: 8, a: 8};
      return {s: 4, a: 4};
    }
    function parse(text) {
      var mem = [];
      text.split(';').forEach(function (decl) {
        decl = decl.trim();
        if (!decl) return;
        var words = [], rest = decl, m;
        while ((m = /^([A-Za-z_]\w*)\s*/.exec(rest)) && KW[m[1]]) { words.push(m[1]); rest = rest.slice(m[0].length); }
        if (!words.length) throw 'unknown type in "' + decl + '" (only char, short, int, long, float, double and pointers are supported)';
        var base = baseOf(words), tname = words.filter(function (x) { return x !== 'const' && x !== 'volatile'; }).join(' ');
        rest.split(',').forEach(function (d) {
          d = d.trim();
          var mm = /^(\**)\s*([A-Za-z_]\w*)\s*((?:\[\s*\d+\s*\])*)$/.exec(d);
          if (!mm) throw 'cannot read the member "' + d + '"';
          var n = 1, dims = mm[3].match(/\d+/g) || [];
          dims.forEach(function (x) { n *= parseInt(x, 10); });
          if (n < 1 || n > 100000) throw 'array size must be between 1 and 100000';
          var el = mm[1] ? {s: 8, a: 8} : base;
          mem.push({name: mm[2] + mm[3].replace(/\s+/g, ''), type: tname + (mm[1] ? ' ' + mm[1] : ''), s: el.s * n, a: el.a});
        });
      });
      if (!mem.length) throw 'type at least one member, e.g. char c; int i;';
      return mem;
    }
    function layout(mem) {
      var off = 0, maxa = 1, rows = [];
      mem.forEach(function (m) {
        var pad = (m.a - off % m.a) % m.a;
        off += pad;
        rows.push({m: m, pad: pad, off: off});
        off += m.s;
        if (m.a > maxa) maxa = m.a;
      });
      var tail = (maxa - off % maxa) % maxa;
      return {rows: rows, used: off, tail: tail, size: off + tail, maxa: maxa};
    }
    function run() {
      try {
        var mem = parse(String(inp.value)), L = layout(mem), useful = 0;
        var h = '<div class="tw"><table><tr><th>Member</th><th>Type</th><th>Size</th><th>Align</th><th>Padding before</th><th>Offset (bytes)</th></tr>';
        L.rows.forEach(function (r) {
          useful += r.m.s;
          h += '<tr><td>' + esc(r.m.name) + '</td><td>' + esc(r.m.type) + '</td><td>' + r.m.s + '</td><td>' + r.m.a + '</td><td>' + r.pad + '</td><td>' + r.off + ' to ' + (r.off + r.m.s - 1) + '</td></tr>';
        });
        h += '</table></div><p>End of last member: ' + L.used + ' bytes. Largest alignment: ' + L.maxa + ', so ' + L.tail + ' padding byte(s) are added at the end.</p>';
        h += '<p><b>sizeof = ' + L.size + ' bytes</b> (' + useful + ' bytes of data, ' + (L.size - useful) + ' bytes of padding).</p>';
        var sorted = mem.slice().sort(function (x, y) { return y.a - x.a; }), L2 = layout(sorted);
        if (L2.size < L.size) h += '<p>Reordered by decreasing alignment (' + esc(sorted.map(function (m) { return m.name; }).join(', ')) + '): <b>' + L2.size + ' bytes</b>.</p>';
        else h += '<p>This order already has the minimum size.</p>';
        out.innerHTML = h;
      } catch (e) { out.textContent = 'Cannot explain: ' + e; }
    }
    go.addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: "m2-6",
  mod: 2,
  title: "Structures with functions, pointers to structures, self-referential structures",
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Structures can be passed to and returned from functions, reached through pointers with the arrow operator, and can even contain a pointer to their own type. That last idea, the self-referential structure, is the foundation of linked lists and every dynamic data structure in your DSA course.</p>

<h2>1. Structures and functions</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Pointer to structure</b>: a pointer whose type is <code>struct tag *</code>; it holds the address of a whole structure.</li>
<li><b>Arrow operator</b> <code>-&gt;</code>: selects a member through a pointer: <code>p-&gt;m</code> is <code>(*p).m</code>.</li>
<li><b>Self-referential structure</b>: a structure with at least one member that is a pointer to the same structure type.</li>
<li><b>Node / link</b>: one structure of a linked data structure; the pointer member is the link.</li></ul></div>
<div class="tw"><table>
<tr><th>Method</th><th class="l">Call and parameter</th><th class="l">Effect</th></tr>
<tr><td>Pass a member</td><td class="l"><code>show(s.marks)</code> / <code>void show(float m)</code></td><td class="l">only that value is copied</td></tr>
<tr><td>Pass the whole structure by value</td><td class="l"><code>show(s)</code> / <code>void show(struct student x)</code></td><td class="l">every member is copied; changes do not affect s; costly for big structures</td></tr>
<tr><td>Pass a pointer (by reference)</td><td class="l"><code>update(&amp;s)</code> / <code>void update(struct student *p)</code></td><td class="l">only 8 bytes copied; function can modify s</td></tr>
<tr><td>Return a structure</td><td class="l"><code>struct complex add(struct complex a, struct complex b)</code></td><td class="l">a whole structure comes back by value</td></tr>
</table></div>

<h2>2. Pointers to structures</h2>
<div class="box formula"><p class="t">The arrow operator</p>
<p>If <code>p = &amp;s;</code> then <code>p-&gt;member</code> is exactly the same as <code>(*p).member</code>.</p>
<p>The brackets matter: <code>.</code> has higher precedence than <code>*</code>, so <code>*p.member</code> means <code>*(p.member)</code>, which is an error when p is a pointer.</p>
<p><code>p++</code> on a pointer to an array of structures moves to the next whole record (<code>sizeof(struct)</code> bytes).</p></div>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Pointer p holds the address of list[0]; p->qty reads a member of list[0]; p++ moves 20 bytes to list[1]">
  <g font-size="12">
    <rect x="20" y="50" width="130" height="50" class="s-green f-green" stroke-width="2"/><rect x="150" y="50" width="130" height="50" class="s-blue f-blue" stroke-width="1.5"/><rect x="280" y="50" width="130" height="50" class="s-blue f-blue" stroke-width="1.5"/>
    <text x="85" y="70" text-anchor="middle" class="t-green">list[0]</text><text x="85" y="88" text-anchor="middle" class="t-green">name | qty | price</text>
    <text x="215" y="70" text-anchor="middle" class="t-blue">list[1]</text><text x="215" y="88" text-anchor="middle" class="t-blue">name | qty | price</text>
    <text x="345" y="70" text-anchor="middle" class="t-blue">list[2]</text><text x="345" y="88" text-anchor="middle" class="t-blue">name | qty | price</text>
    <text x="20" y="118" class="t-mute">2000</text><text x="150" y="118" class="t-mute">2020</text><text x="280" y="118" class="t-mute">2040</text>
    <rect x="20" y="8" width="60" height="26" rx="5" class="s-purple f-purple"/><text x="50" y="26" text-anchor="middle" class="t-purple">p</text>
    <path d="M50 34 V46" class="s-purple" stroke-width="2"/><path d="M45 42 L50 50 L55 42 Z" class="d-purple"/>
    <path d="M86 21 Q150 10 210 44" class="s-amber" stroke-width="2" fill="none" stroke-dasharray="5 3"/><text x="160" y="16" class="t-amber">p++ : +20 bytes</text>
    <text x="230" y="142" text-anchor="middle" class="t-acc">p-&gt;qty  ==  (*p).qty  ==  list[0].qty</text>
  </g>
</svg>
<div class="tw"><table>
<tr><th>Expression</th><th>Means</th><th>Pointer moves?</th></tr>
<tr><td><code>p-&gt;x</code></td><td class="l">member x of the structure p points to</td><td class="g">no</td></tr>
<tr><td><code>(++p)-&gt;x</code></td><td class="l">move to the next structure, then take x</td><td class="y">yes, before</td></tr>
<tr><td><code>p++-&gt;x</code></td><td class="l">take x of the current structure, then move</td><td class="y">yes, after</td></tr>
<tr><td><code>++p-&gt;x</code></td><td class="l">increment the member x (<code>-&gt;</code> binds tighter than ++)</td><td class="g">no</td></tr>
<tr><td><code>*p-&gt;name</code></td><td class="l">first character of the name member</td><td class="g">no</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip: pass a pointer to big structures</p>
<p>Passing a 100-byte structure by value copies 100 bytes per call; passing <code>struct x *</code> copies 8. Use <code>const struct x *</code> when the function only reads. Mention both the efficiency and the "can modify" points when comparing the methods: that is the 10-mark answer.</p></div>

<h2>3. Self-referential structures</h2>
<p>A structure cannot contain a member of its own type (it would be infinitely large), but it can contain a <b>pointer</b> to its own type:</p>
<pre><code>struct node
{
    int data;
    struct node *next;     /* address of the next node, or NULL */
};</code></pre>
<svg viewBox="0 0 520 90" class="fig" role="img" aria-label="Linked list: head points to node 5, then 10, then 20, then 30, then NULL">
  <g font-size="12">
    <text x="4" y="44" class="t-acc">head</text>
    <path d="M38 40 H56" class="s-acc" stroke-width="2"/><path d="M52 35 L60 40 L52 45 Z" class="d-acc"/>
    <rect x="60" y="25" width="40" height="30" class="s-blue f-blue" stroke-width="1.5"/><rect x="100" y="25" width="30" height="30" class="s-purple f-purple" stroke-width="1.5"/>
    <rect x="170" y="25" width="40" height="30" class="s-blue f-blue" stroke-width="1.5"/><rect x="210" y="25" width="30" height="30" class="s-purple f-purple" stroke-width="1.5"/>
    <rect x="280" y="25" width="40" height="30" class="s-blue f-blue" stroke-width="1.5"/><rect x="320" y="25" width="30" height="30" class="s-purple f-purple" stroke-width="1.5"/>
    <rect x="390" y="25" width="40" height="30" class="s-blue f-blue" stroke-width="1.5"/><rect x="430" y="25" width="30" height="30" class="s-purple f-purple" stroke-width="1.5"/>
    <path d="M115 40 H164 M225 40 H274 M335 40 H384" class="s-purple" stroke-width="2"/>
    <path d="M162 35 L170 40 L162 45 Z M272 35 L280 40 L272 45 Z M382 35 L390 40 L382 45 Z" class="d-purple"/>
    <text x="80" y="45" text-anchor="middle" class="t-blue">5</text><text x="190" y="45" text-anchor="middle" class="t-blue">10</text><text x="300" y="45" text-anchor="middle" class="t-blue">20</text><text x="410" y="45" text-anchor="middle" class="t-blue">30</text>
    <text x="468" y="45" class="t-red">NULL</text>
    <text x="80" y="74" text-anchor="middle" class="t-blue">data</text><text x="115" y="74" text-anchor="middle" class="t-purple">next</text>
    <text x="300" y="84" text-anchor="middle" class="t-mute">each node: malloc(sizeof(struct node)) = 16 bytes</text>
  </g>
</svg>
<p>Each node is allocated with malloc; nodes need not be next to each other in memory, so the list can grow and shrink freely. Self-referential structures also build trees (two pointers per node) and graphs.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write functions that take two complex numbers and return their sum and product as structures.</p>
<pre><code>#include &lt;stdio.h&gt;
typedef struct
{
    float re, im;
} Complex;
Complex add(Complex a, Complex b)
{
    Complex c;
    c.re = a.re + b.re;
    c.im = a.im + b.im;
    return c;
}
Complex mul(Complex a, Complex b)
{
    Complex c = {a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re};
    return c;
}
void show(Complex z)
{
    printf("%.1f %c %.1fi\n", z.re, z.im &lt; 0 ? '-' : '+', z.im &lt; 0 ? -z.im : z.im);
}
int main(void)
{
    Complex x = {3, 4}, y = {1, -2};
    show(add(x, y));
    show(mul(x, y));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Sum: $(3 + 1) + (4 - 2)i = 4 + 2i$.</li>
<li>Product: $(3 + 4i)(1 - 2i) = 3 - 6i + 4i - 8i^2 = (3 + 8) + (-2)i = 11 - 2i$.</li>
<li>Structures are passed by value and returned by value; show prints the sign separately.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>4.0 + 2.0i
11.0 - 2.0i</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Show the difference between passing a structure by value and by pointer.</p>
<pre><code>#include &lt;stdio.h&gt;
struct student
{
    char name[20];
    int marks;
};
void bonusByValue(struct student s)
{
    s.marks += 5;
}
void bonusByPointer(struct student *s)
{
    s-&gt;marks += 5;
}
int main(void)
{
    struct student s = {"Kiran", 80};
    bonusByValue(s);
    printf("after by value: %d\n", s.marks);
    bonusByPointer(&amp;s);
    printf("after by pointer: %d\n", s.marks);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>bonusByValue changes its own copy, so main still sees 80.</li>
<li>bonusByPointer writes through the address: main's s becomes 85.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>after by value: 80
after by pointer: 85</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Walk through an array of structures with a pointer to print a bill, and compare the three ways of reaching a member.</p>
<pre><code>#include &lt;stdio.h&gt;
struct item
{
    char name[12];
    int qty;
    float price;
};
int main(void)
{
    struct item list[3] = {{"Pen", 10, 12.5f}, {"Notebook", 4, 60.0f}, {"Eraser", 6, 5.0f}};
    struct item *p;
    float total = 0;
    for (p = list; p &lt; list + 3; p++)
    {
        printf("%-9s %3d x %6.2f = %7.2f\n", p-&gt;name, p-&gt;qty, p-&gt;price, p-&gt;qty * p-&gt;price);
        total += p-&gt;qty * p-&gt;price;
    }
    printf("Total = %.2f\n", total);
    p = &amp;list[1];
    printf("%s %s %c\n", (*p).name, p-&gt;name, *p-&gt;name);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>p starts at list[0]; <code>p++</code> moves one whole record (20 bytes here).</li>
<li>Line totals: $10\times12.5 = 125$, $4 \times 60 = 240$, $6\times 5 = 30$; grand total 395.</li>
<li><code>(*p).name</code> and <code>p-&gt;name</code> are the same. <code>*p-&gt;name</code> is <code>*(p-&gt;name)</code>, the first character N, because <code>-&gt;</code> binds tighter than <code>*</code>.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Pen        10 x  12.50 =  125.00
Notebook    4 x  60.00 =  240.00
Eraser      6 x   5.00 =   30.00
Total = 395.00
Notebook Notebook N</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Build the linked list 10, 20, 30 with a self-referential structure, insert 5 at the front, print it, count the nodes and free them.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
struct node
{
    int data;
    struct node *next;
};
struct node *newNode(int v)
{
    struct node *n = malloc(sizeof(struct node));
    if (n == NULL) exit(1);
    n-&gt;data = v;
    n-&gt;next = NULL;
    return n;
}
int main(void)
{
    struct node *head, *t;
    int count = 0;
    head = newNode(10);
    head-&gt;next = newNode(20);
    head-&gt;next-&gt;next = newNode(30);
    t = newNode(5);              /* insert at the beginning */
    t-&gt;next = head;
    head = t;
    for (t = head; t != NULL; t = t-&gt;next)
    {
        printf("%d -&gt; ", t-&gt;data);
        count++;
    }
    printf("NULL\nNodes = %d, sizeof(struct node) = %zu\n", count, sizeof(struct node));
    while (head != NULL)
    {
        t = head;
        head = head-&gt;next;
        free(t);
    }
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Each <code>newNode</code> call allocates one node on the heap and sets its link to NULL.</li>
<li>Insert at front: new node points to the old head, then head moves to the new node. No elements are shifted, unlike an array.</li>
<li>Traversal follows <code>next</code> until NULL. Node size: int 4 + 4 padding + pointer 8 = 16 bytes.</li>
<li>Free one node at a time, saving <code>next</code> before freeing.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>5 -&gt; 10 -&gt; 20 -&gt; 30 -&gt; NULL
Nodes = 4, sizeof(struct node) = 16</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides: a structure that points into itself)</p>
<p class="q">In the slide program, <code>struct Data</code> has <code>int num</code> and <code>int *ptr</code>; <code>d.ptr = &amp;d.num</code>, <code>*d.ptr = 20</code>, and a pointer <code>p1 = &amp;d</code> sets <code>p1-&gt;num = 25</code>. Trace the values.</p>
<pre><code>#include &lt;stdio.h&gt;
struct Data {
    int num;
    int *ptr;
};
int main(void)
{
    struct Data d;
    struct Data *p1;
    p1 = &amp;d;
    d.num = 10;
    d.ptr = &amp;d.num;      /* the member ptr points to the member num */
    *d.ptr = 20;         /* . binds tighter than *, so this is *(d.ptr) */
    printf("Value of num: %d\n", d.num);
    p1-&gt;num = 25;        /* same as (*p1).num */
    printf("Value of num through p1: %d\n", p1-&gt;num);
    printf("Value of *ptr: %d\n", *d.ptr);
    printf("&amp;d == &amp;d.num ? %d\n", (void *) &amp;d == (void *) &amp;d.num);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>*d.ptr</code> means <code>*(d.ptr)</code> because <code>.</code> has higher precedence than unary <code>*</code>. It writes 20 into d.num.</li>
<li><code>p1-&gt;num</code> is shorthand for <code>(*p1).num</code>; it writes 25 into the same d.num, so <code>*d.ptr</code> also reads 25.</li>
<li>The first member starts at the address of the structure, so <code>&amp;d == &amp;d.num</code> (the slide prints the two addresses and they match).</li>
<li>The slide labels <code>printf("%p", &amp;p1-&gt;num)</code> as "Value of num from p1", but it prints an <b>address</b>; the value is <code>p1-&gt;num</code>.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Value of num: 20
Value of num through p1: 25
Value of *ptr: 25
&amp;d == &amp;d.num ? 1</code></pre></div>
<div class="box warn"><p class="t">Common mistakes</p><div class="box exam"><p class="t">FAT-style: built on FAT D2 April 2026, Q3(a)</p><p>The paper asks for an array of 5 Stock structures with total value = shares x price and the company with the highest value. Here the same task is split into functions that take pointers to structures.</p></div>
<div class="wex"><p class="lab">Worked example 6: functions on an array of structures through pointers</p>
<p class="q">Read 5 stocks with <code>readStock(&amp;s[i])</code>, compute values with a const pointer, and return a pointer to the best stock.</p>
<pre><code>#include &lt;stdio.h&gt;
struct Stock { int id; char company[20]; int shares; float price; };

void readStock(struct Stock *s)                  /* pointer: fills caller's record */
{
    scanf("%d %19s %d %f", &amp;s-&gt;id, s-&gt;company, &amp;s-&gt;shares, &amp;s-&gt;price);
}
float totalValue(const struct Stock *s)          /* const: read only */
{
    return s-&gt;shares * s-&gt;price;
}
struct Stock *best(struct Stock *a, int n)       /* returns a pointer into the array */
{
    struct Stock *b = a;
    for (struct Stock *p = a + 1; p &lt; a + n; p++)
        if (totalValue(p) &gt; totalValue(b)) b = p;
    return b;
}
int main(void)
{
    struct Stock s[5];
    for (int i = 0; i &lt; 5; i++) readStock(&amp;s[i]);
    printf("%-4s %-8s %7s %8s %11s\n", "ID", "Company", "Shares", "Price", "Value");
    for (int i = 0; i &lt; 5; i++)
        printf("%-4d %-8s %7d %8.2f %11.2f\n", s[i].id, s[i].company, s[i].shares,
               s[i].price, totalValue(&amp;s[i]));
    struct Stock *b = best(s, 5);
    printf("Highest value: %s (%.2f)\n", b-&gt;company, totalValue(b));
    return 0;
}</code></pre>
<p>Input:</p><pre><code>1 TCS 50 3500
2 Infosys 80 1500.5
3 Wipro 200 450
4 HDFC 60 1650
5 ITC 300 420.25</code></pre>
<p class="sol">Solution</p>
<ol><li><code>&amp;s-&gt;id</code> is <code>&amp;(s-&gt;id)</code>: the address of the member, as scanf needs. <code>s-&gt;company</code> is already an address.</li>
<li>Values: 50 x 3500 = 175000, 80 x 1500.5 = 120040, 200 x 450 = 90000, 60 x 1650 = 99000, 300 x 420.25 = 126075.</li>
<li><code>best</code> returns a pointer into main's array, which is still alive, so using <code>b-&gt;company</code> afterwards is safe.</li></ol>
<p class="ans">Output:</p>
<pre><code>ID   Company   Shares    Price       Value
1    TCS           50  3500.00   175000.00
2    Infosys       80  1500.50   120040.00
3    Wipro        200   450.00    90000.00
4    HDFC          60  1650.00    99000.00
5    ITC          300   420.25   126075.00
Highest value: TCS (175000.00)</code></pre>
</div>
<div class="wex"><p class="lab">Worked example 7: linked list insert at end and delete</p>
<p class="q">Append 10, 20, 30, 40; delete 20 (middle) and then 10 (head). Click through the deletion.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
struct node { int data; struct node *next; };

void append(struct node **head, int v)       /* insert at the end */
{
    struct node *n = malloc(sizeof *n), *t;
    if (n == NULL) exit(1);
    n-&gt;data = v;
    n-&gt;next = NULL;
    if (*head == NULL) { *head = n; return; } /* empty list: new node is head */
    for (t = *head; t-&gt;next != NULL; t = t-&gt;next)
        ;                                     /* walk to the last node */
    t-&gt;next = n;
}
void removeValue(struct node **head, int v)  /* delete first node holding v */
{
    struct node *cur = *head, *prev = NULL;
    while (cur != NULL &amp;&amp; cur-&gt;data != v) { prev = cur; cur = cur-&gt;next; }
    if (cur == NULL) return;                  /* not found */
    if (prev == NULL) *head = cur-&gt;next;      /* deleting the head */
    else prev-&gt;next = cur-&gt;next;              /* bypass the node */
    free(cur);
}
void show(const struct node *t)
{
    for (; t != NULL; t = t-&gt;next) printf("%d -&gt; ", t-&gt;data);
    printf("NULL\n");
}
int main(void)
{
    struct node *head = NULL;
    for (int v = 10; v &lt;= 40; v += 10) append(&amp;head, v);
    show(head);
    removeValue(&amp;head, 20);
    show(head);
    removeValue(&amp;head, 10);
    show(head);
    while (head != NULL) { struct node *t = head; head = head-&gt;next; free(t); }
    return 0;
}</code></pre>
<div class="steps">
<div class="st">append: the first call finds head == NULL, so the new node becomes head (this is why head is passed as <code>struct node **</code>).</div>
<div class="st">Later appends walk t to the last node (t-&gt;next == NULL) and link the new node there. List: 10 -&gt; 20 -&gt; 30 -&gt; 40.</div>
<div class="st">removeValue(20): cur walks 10 then 20, with prev one step behind (prev = node 10).</div>
<div class="st">prev-&gt;next = cur-&gt;next makes 10 point to 30, bypassing 20; then free(cur). List: 10 -&gt; 30 -&gt; 40.</div>
<div class="st">removeValue(10): found at the head, prev is NULL, so *head = cur-&gt;next (node 30) and node 10 is freed. List: 30 -&gt; 40.</div>
<div class="st">Finally every node is freed one by one, saving next before each free.</div>
</div>
<svg viewBox="0 0 460 100" class="fig" role="img" aria-label="Deleting node 20: prev node 10 is relinked to node 30; node 20 is freed">
  <g font-size="12">
    <rect x="20" y="40" width="70" height="30" class="s-green f-green"/><text x="55" y="60" text-anchor="middle" class="t-green">10 (prev)</text>
    <rect x="170" y="40" width="70" height="30" class="s-red f-red"/><text x="205" y="60" text-anchor="middle" class="t-red">20 (cur)</text>
    <rect x="320" y="40" width="70" height="30" class="s-blue f-blue"/><text x="355" y="60" text-anchor="middle" class="t-blue">30</text>
    <path d="M90 55 H166" class="s-gray" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M240 55 H316" class="s-gray" stroke-width="1.5"/>
    <path d="M60 40 Q200 0 350 38" class="s-green" stroke-width="2.5" fill="none"/><path d="M344 30 L352 40 L340 40 Z" class="d-green"/>
    <text x="205" y="92" text-anchor="middle" class="t-red">free(cur)</text><text x="205" y="16" text-anchor="middle" class="t-green">prev-&gt;next = cur-&gt;next</text>
  </g>
</svg>
<p class="ans">Output:</p>
<pre><code>10 -&gt; 20 -&gt; 30 -&gt; 40 -&gt; NULL
10 -&gt; 30 -&gt; 40 -&gt; NULL
30 -&gt; 40 -&gt; NULL</code></pre>
</div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. struct pt a[3] = {{1,2},{3,4},{5,6}}, *p = a; predict (++p)-&gt;x, p++-&gt;y, ++p[-1].x and (*p).y + a[0].x.</button><div hidden>
<pre><code>#include &lt;stdio.h&gt;
struct pt { int x, y; };
int main(void)
{
    struct pt a[3] = {{1, 2}, {3, 4}, {5, 6}};
    struct pt *p = a;
    printf("%d ", (++p)-&gt;x);      /* move to a[1], then x */
    printf("%d ", p++-&gt;y);        /* y of a[1], then move to a[2] */
    printf("%d ", ++p[-1].x);     /* a[1].x becomes 4 */
    printf("%d\n", (*p).y + a[0].x);
    return 0;
}</code></pre><pre><code>3 4 4 7</code></pre>
<p>(++p)-&gt;x moves to a[1]: 3. p++-&gt;y reads a[1].y = 4, then p is at a[2]. p[-1] is a[1], so ++p[-1].x makes a[1].x = 4. (*p).y is a[2].y = 6, plus a[0].x = 1: 7.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. Why does append take struct node **head instead of struct node *head?</button><div hidden>
<p>When the list is empty the function must change main's head pointer itself. A <code>struct node *</code> parameter is only a copy, so main's head would stay NULL. Passing <code>&amp;head</code> lets the function write <code>*head = n</code>. (An alternative design returns the new head.)</p></div></div>

<ul>
<li>Writing <code>*p.marks</code> instead of <code>(*p).marks</code> or <code>p-&gt;marks</code>.</li>
<li>Using <code>.</code> with a pointer or <code>-&gt;</code> with a plain structure variable.</li>
<li>Declaring <code>struct node { int data; struct node next; };</code>: a structure cannot contain itself.</li>
<li>Losing the head of a linked list by moving <code>head</code> during traversal; use a separate pointer.</li>
<li>Freeing a node and then reading its <code>next</code> field.</li>
<li>Passing <code>head</code> (not <code>&amp;head</code>) to a function that must change the head of the list.</li>
<li>Deleting a node without linking its predecessor to its successor (the rest of the list is lost).</li>
<li>Returning a pointer to a local structure from a function (dangling); return the structure by value or malloc it.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr"><code>p-&gt;m</code> is shorthand for?</div><div class="bk"><code>(*p).m</code>; the brackets are needed because . binds tighter than *.</div></div>
<div class="flip"><div class="fr">Three ways to give a structure to a function</div><div class="bk">Pass members, pass the whole structure by value, or pass its address (pointer).</div></div>
<div class="flip"><div class="fr">Which way lets the function modify the caller's structure?</div><div class="bk">Passing a pointer: <code>void f(struct s *p)</code>, called <code>f(&amp;v)</code>.</div></div>
<div class="flip"><div class="fr">Self-referential structure</div><div class="bk">Contains a pointer to its own type, e.g. <code>struct node *next;</code></div></div>
<div class="flip"><div class="fr">Why not <code>struct node next;</code> inside struct node?</div><div class="bk">The structure would contain itself: infinite size, compile error.</div></div>
<div class="flip"><div class="fr">Delete a middle node</div><div class="bk"><code>prev-&gt;next = cur-&gt;next; free(cur);</code></div></div>
<div class="flip"><div class="fr">p++ on struct item *p moves how far?</div><div class="bk">sizeof(struct item) bytes: one whole record.</div></div>
<div class="flip"><div class="fr">Linked list vs array</div><div class="bk">List grows node by node and inserts without shifting; array gives O(1) indexing but fixed size.</div></div>
</div>`,
  quiz: [
    {q: String.raw`If p points to a structure, <code>p-&gt;x</code> is equivalent to:`, o: [String.raw`*p.x`, String.raw`(*p).x`, String.raw`*(p.x)`, String.raw`&amp;p.x`], a: 1, w: String.raw`The arrow dereferences p and then selects the member: (*p).x.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
struct pt { int x, y; };
int main(void)
{
    struct pt a = {2, 3}, *p = &amp;a;
    p-&gt;x += p-&gt;y;
    printf("%d %d", a.x, (*p).y);
    return 0;
}</code></pre>`, o: [String.raw`2 3`, String.raw`5 3`, String.raw`5 5`, String.raw`3 5`], a: 1, w: String.raw`p->x is a.x, which becomes 2 + 3 = 5; y stays 3.`},
    {q: String.raw`What makes a structure self-referential?`, o: [String.raw`It contains a member of its own type`, String.raw`It contains a pointer to its own type`, String.raw`It is passed to itself as a parameter`, String.raw`It uses typedef`], a: 1, w: String.raw`A pointer to the same structure type lets nodes link to each other.`},
    {q: String.raw`What is <code>sizeof(struct node)</code> for <code>struct node { int data; struct node *next; };</code> on 64-bit gcc?`, o: [String.raw`8`, String.raw`12`, String.raw`16`, String.raw`4`], a: 2, w: String.raw`int (4) + 4 padding bytes so the 8-byte pointer starts at offset 8: total 16.`},
    {q: String.raw`When a structure is passed by value to a function:`, o: [String.raw`Only its address is passed`, String.raw`A copy of all members is made`, String.raw`Only the first member is passed`, String.raw`It is a compile error`], a: 1, w: String.raw`Passing by value copies the entire structure; changes inside do not affect the caller.`},
    {q: String.raw`Why can a structure not contain a member of its own type (not a pointer)?`, o: [String.raw`Because of typedef rules`, String.raw`Its size would be infinite`, String.raw`Members must be basic types`, String.raw`Because of padding`], a: 1, w: String.raw`The structure would have to contain a full copy of itself, which contains another copy, forever.`},
    {q: String.raw`For <code>struct Data d; d.ptr = &amp;d.num;</code>, the expression <code>*d.ptr</code> means:`, o: [String.raw`(*d).ptr`, String.raw`*(d.ptr)`, String.raw`d.(*ptr)`, String.raw`A syntax error`], a: 1, w: String.raw`The member operator . binds tighter than unary *, so the pointer member is taken first and then dereferenced.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
struct pt { int x, y; };
int main(void)
{
    struct pt a[3] = {{1, 2}, {3, 4}, {5, 6}};
    struct pt *p = a;
    printf("%d ", (++p)-&gt;x);      /* move to a[1], then x */
    printf("%d ", p++-&gt;y);        /* y of a[1], then move to a[2] */
    printf("%d ", ++p[-1].x);     /* a[1].x becomes 4 */
    printf("%d\n", (*p).y + a[0].x);
    return 0;
}</code></pre>`, o: [String.raw`3 4 4 7`, String.raw`3 4 3 7`, String.raw`1 2 2 7`, String.raw`3 4 4 6`], a: 0, w: String.raw`(++p)-&gt;x = a[1].x = 3; p++-&gt;y = a[1].y = 4 then p at a[2]; ++p[-1].x makes a[1].x 4; (*p).y + a[0].x = 6 + 1 = 7. Option 2 forgets the increment's result; option 4 drops a[0].x.`},
    {q: String.raw`To delete the node cur (not the head) from a singly linked list, given prev, you write:`, o: [String.raw`<code>prev-&gt;next = cur-&gt;next; free(cur);</code>`, String.raw`<code>free(cur); prev-&gt;next = cur-&gt;next;</code>`, String.raw`<code>cur = cur-&gt;next; free(prev);</code>`, String.raw`<code>prev = cur-&gt;next; free(cur);</code>`], a: 0, w: String.raw`Relink first, then free. Freeing first makes reading cur-&gt;next a use-after-free. The other options free the wrong node or only move a local pointer.`},
    {q: String.raw`Which parameter type lets a function make the caller's empty list (head == NULL) point to a new first node?`, o: [String.raw`<code>struct node **head</code>`, String.raw`<code>struct node *head</code>`, String.raw`<code>struct node head</code>`, String.raw`<code>const struct node *head</code>`], a: 0, w: String.raw`The function must change the caller's pointer variable, so it needs that pointer's address: <code>struct node **</code>. A <code>struct node *</code> parameter is a copy.`},
    {q: String.raw`In <code>scanf("%d", &amp;s-&gt;id);</code> where s is <code>struct Stock *</code>, what does <code>&amp;s-&gt;id</code> mean?`, o: [String.raw`The address of the id member of the structure s points to`, String.raw`The address of s, plus id`, String.raw`A syntax error; brackets are required`, String.raw`The value of id`], a: 0, w: String.raw`-&gt; binds tighter than unary &amp;, so it is <code>&amp;(s-&gt;id)</code>, exactly what scanf needs. No brackets are required.`},
    {q: String.raw`Why is <code>const struct Stock *s</code> a good parameter for a function that only computes a value?`, o: [String.raw`Only 8 bytes are copied and the compiler stops accidental changes to the caller's record`, String.raw`It makes a full copy of the structure`, String.raw`It allows the function to change the structure`, String.raw`const pointers are faster to dereference`], a: 0, w: String.raw`A pointer avoids copying the whole structure, and const turns any write such as <code>s-&gt;price = 0</code> into a compile error. It does not copy, does not allow modification, and is not faster to dereference.`},
    {q: String.raw`What does <code>*p-&gt;name</code> give when p points to <code>{"Notebook", 4, 60.0f}</code>?`, o: [String.raw`'N'`, String.raw`"Notebook"`, String.raw`The address of p`, String.raw`Compile error`], a: 0, w: String.raw`-&gt; binds tighter than *, so it is <code>*(p-&gt;name)</code>: the first character of the array, 'N'.`},
    {q: String.raw`Which function causes a dangling pointer?`, o: [String.raw`<code>struct pt *f(void) { struct pt a = {1, 2}; return &amp;a; }</code>`, String.raw`<code>struct pt f(void) { struct pt a = {1, 2}; return a; }</code>`, String.raw`<code>struct pt *f(void) { struct pt *a = malloc(sizeof *a); return a; }</code>`, String.raw`<code>struct pt *f(struct pt *a) { return a; }</code>`], a: 0, w: String.raw`a is a local structure, destroyed when f returns. Returning the structure by value copies it safely; malloc memory outlives the call; returning the caller's own pointer is fine.`}
  ],
  exam: [
    {q: String.raw`Explain the different ways of passing structures to functions, with a program for each. How is a structure returned from a function?`, m: 10, ans: String.raw`<ol>
<li><b>Passing individual members</b>: the member values are copied like ordinary arguments.</li>
<li><b>Passing the whole structure by value</b>: the formal parameter is a structure; a full copy is made, so the original cannot be changed.</li>
<li><b>Passing the address</b> (call by reference): the parameter is a pointer; members are reached with <code>-&gt;</code>; the original can be changed and no large copy is made.</li>
<li><b>Returning a structure</b>: the return type is a structure type; the whole structure is copied back to the caller.</li>
</ol>
<pre><code>#include &lt;stdio.h&gt;
struct rect
{
    float l, b;
};
float area(float l, float b)               /* 1. members */
{
    return l * b;
}
float perimeter(struct rect r)             /* 2. by value */
{
    return 2 * (r.l + r.b);
}
void scale(struct rect *r, float k)        /* 3. by address */
{
    r-&gt;l *= k;
    r-&gt;b *= k;
}
struct rect make(float l, float b)         /* 4. returning */
{
    struct rect r;
    r.l = l;
    r.b = b;
    return r;
}
int main(void)
{
    struct rect r = make(4, 2.5f);
    printf("Area = %.2f\n", area(r.l, r.b));
    printf("Perimeter = %.2f\n", perimeter(r));
    scale(&amp;r, 2);
    printf("After scaling: %.2f x %.2f\n", r.l, r.b);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>Area = 10.00
Perimeter = 13.00
After scaling: 8.00 x 5.00</code></pre>`},
    {q: String.raw`What is a self-referential structure? Write a program to create a singly linked list of n integers (inserting at the end), display it and find the sum of its elements.`, m: 10, ans: String.raw`<p>A <b>self-referential structure</b> is a structure that contains a pointer to a structure of the same type. It is used to link dynamically allocated nodes into lists and trees.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
struct node
{
    int data;
    struct node *next;
};
int main(void)
{
    struct node *head = NULL, *tail = NULL, *t;
    int n, i, v, sum = 0;
    printf("Enter n and the values:\n");
    scanf("%d", &amp;n);
    for (i = 0; i &lt; n; i++)
    {
        scanf("%d", &amp;v);
        t = malloc(sizeof(struct node));
        if (t == NULL) return 1;
        t-&gt;data = v;
        t-&gt;next = NULL;
        if (head == NULL)
            head = tail = t;          /* first node */
        else
        {
            tail-&gt;next = t;           /* link at the end */
            tail = t;
        }
    }
    for (t = head; t != NULL; t = t-&gt;next)
    {
        printf("%d -&gt; ", t-&gt;data);
        sum += t-&gt;data;
    }
    printf("NULL\nSum = %d\n", sum);
    while (head != NULL)
    {
        t = head;
        head = head-&gt;next;
        free(t);
    }
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>4
3 7 1 9</code></pre>
<p>Output:</p>
<pre><code>Enter n and the values:
3 -&gt; 7 -&gt; 1 -&gt; 9 -&gt; NULL
Sum = 20</code></pre>
<p>The tail pointer makes insertion at the end O(1) instead of walking the whole list each time.</p>`},
    {q: String.raw`Using a pointer to structure and dynamic memory, read details (title, price) of n books and print the costliest book.`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
struct book
{
    char title[30];
    float price;
};
int main(void)
{
    struct book *b, *p, *best;
    int n;
    printf("Enter n, then title and price of each book:\n");
    scanf("%d", &amp;n);
    b = malloc(n * sizeof(struct book));
    if (b == NULL) return 1;
    for (p = b; p &lt; b + n; p++)
        scanf("%29s %f", p-&gt;title, &amp;p-&gt;price);
    best = b;
    for (p = b + 1; p &lt; b + n; p++)
        if (p-&gt;price &gt; best-&gt;price)
            best = p;
    printf("Costliest: %s (%.2f)\n", best-&gt;title, best-&gt;price);
    free(b);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>3
C_Primer 450.5
Let_Us_C 320
DSA_Made_Easy 610.75</code></pre>
<p>Output:</p>
<pre><code>Enter n, then title and price of each book:
Costliest: DSA_Made_Easy (610.75)</code></pre>
<p><code>&amp;p-&gt;price</code> means <code>&amp;(p-&gt;price)</code>, the address of the member, because <code>-&gt;</code> binds tighter than <code>&amp;</code>.</p>`},
    {q: String.raw`Built on FAT D2 April 2026, Q3(a). Define a structure Stock (stock ID, company name, number of shares, price per share). Using functions that receive pointers to structures, read 5 stocks, compute Total Value = shares x price for each, display all stocks and return a pointer to the stock with the highest value. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
struct Stock { int id; char company[20]; int shares; float price; };

void readStock(struct Stock *s)                  /* pointer: fills caller's record */
{
    scanf("%d %19s %d %f", &amp;s-&gt;id, s-&gt;company, &amp;s-&gt;shares, &amp;s-&gt;price);
}
float totalValue(const struct Stock *s)          /* const: read only */
{
    return s-&gt;shares * s-&gt;price;
}
struct Stock *best(struct Stock *a, int n)       /* returns a pointer into the array */
{
    struct Stock *b = a;
    for (struct Stock *p = a + 1; p &lt; a + n; p++)
        if (totalValue(p) &gt; totalValue(b)) b = p;
    return b;
}
int main(void)
{
    struct Stock s[5];
    for (int i = 0; i &lt; 5; i++) readStock(&amp;s[i]);
    printf("%-4s %-8s %7s %8s %11s\n", "ID", "Company", "Shares", "Price", "Value");
    for (int i = 0; i &lt; 5; i++)
        printf("%-4d %-8s %7d %8.2f %11.2f\n", s[i].id, s[i].company, s[i].shares,
               s[i].price, totalValue(&amp;s[i]));
    struct Stock *b = best(s, 5);
    printf("Highest value: %s (%.2f)\n", b-&gt;company, totalValue(b));
    return 0;
}</code></pre>
<p>Sample input:</p><pre><code>1 TCS 50 3500
2 Infosys 80 1500.5
3 Wipro 200 450
4 HDFC 60 1650
5 ITC 300 420.25</code></pre><pre><code>ID   Company   Shares    Price       Value
1    TCS           50  3500.00   175000.00
2    Infosys       80  1500.50   120040.00
3    Wipro        200   450.00    90000.00
4    HDFC          60  1650.00    99000.00
5    ITC          300   420.25   126075.00
Highest value: TCS (175000.00)</code></pre>
<p>Marking: structure (1), readStock with -&gt; and correct scanf addresses (2), totalValue with const pointer (2), best returning a pointer with justification of safety (2), main loop and display (2), output (1).</p>`},
    {q: String.raw`Write functions to insert a node at the end of a singly linked list and to delete the first node containing a given value. Show the list after appending 10, 20, 30, 40 and deleting 20 and then 10. Explain each pointer change with diagrams. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
struct node { int data; struct node *next; };

void append(struct node **head, int v)       /* insert at the end */
{
    struct node *n = malloc(sizeof *n), *t;
    if (n == NULL) exit(1);
    n-&gt;data = v;
    n-&gt;next = NULL;
    if (*head == NULL) { *head = n; return; } /* empty list: new node is head */
    for (t = *head; t-&gt;next != NULL; t = t-&gt;next)
        ;                                     /* walk to the last node */
    t-&gt;next = n;
}
void removeValue(struct node **head, int v)  /* delete first node holding v */
{
    struct node *cur = *head, *prev = NULL;
    while (cur != NULL &amp;&amp; cur-&gt;data != v) { prev = cur; cur = cur-&gt;next; }
    if (cur == NULL) return;                  /* not found */
    if (prev == NULL) *head = cur-&gt;next;      /* deleting the head */
    else prev-&gt;next = cur-&gt;next;              /* bypass the node */
    free(cur);
}
void show(const struct node *t)
{
    for (; t != NULL; t = t-&gt;next) printf("%d -&gt; ", t-&gt;data);
    printf("NULL\n");
}
int main(void)
{
    struct node *head = NULL;
    for (int v = 10; v &lt;= 40; v += 10) append(&amp;head, v);
    show(head);
    removeValue(&amp;head, 20);
    show(head);
    removeValue(&amp;head, 10);
    show(head);
    while (head != NULL) { struct node *t = head; head = head-&gt;next; free(t); }
    return 0;
}</code></pre><pre><code>10 -&gt; 20 -&gt; 30 -&gt; 40 -&gt; NULL
10 -&gt; 30 -&gt; 40 -&gt; NULL
30 -&gt; 40 -&gt; NULL</code></pre>
<ol><li>Append to empty list: <code>*head = n</code> (needs <code>struct node **</code>).</li>
<li>Append otherwise: walk to the node whose next is NULL and set its next to the new node.</li>
<li>Delete in the middle: <code>prev-&gt;next = cur-&gt;next; free(cur);</code> (draw 10 pointing over 20 to 30).</li>
<li>Delete the head: <code>*head = cur-&gt;next; free(cur);</code>.</li></ol>
<p>Marking: node structure (1), append (3), delete with both cases (4), display/free (1), diagrams (1).</p>`},
    {q: String.raw`Explain the meaning of <code>p-&gt;x</code>, <code>(++p)-&gt;x</code>, <code>p++-&gt;y</code> and <code>++p-&gt;x</code> for a pointer p into an array of structures. Predict the output of the program below. (5 marks)<pre><code>#include &lt;stdio.h&gt;
struct pt { int x, y; };
int main(void)
{
    struct pt a[3] = {{1, 2}, {3, 4}, {5, 6}};
    struct pt *p = a;
    printf("%d ", (++p)-&gt;x);      /* move to a[1], then x */
    printf("%d ", p++-&gt;y);        /* y of a[1], then move to a[2] */
    printf("%d ", ++p[-1].x);     /* a[1].x becomes 4 */
    printf("%d\n", (*p).y + a[0].x);
    return 0;
}</code></pre>`, m: 5, ans: String.raw`<ul><li><code>p-&gt;x</code>: member x of *p; p unchanged.</li><li><code>(++p)-&gt;x</code>: p moves one whole structure first, then x is read.</li><li><code>p++-&gt;y</code>: y of the current structure is read, then p moves.</li><li><code>++p-&gt;x</code>: -&gt; binds tighter, so the member x is incremented; p does not move.</li></ul>
<pre><code>3 4 4 7</code></pre><p>Trace: 3 (a[1].x), 4 (a[1].y, p now at a[2]), 4 (a[1].x incremented through p[-1]), 7 (a[2].y 6 + a[0].x 1).</p>`},
    {q: String.raw`Compare passing a structure to a function by value and by pointer with respect to memory copied, ability to modify, speed and safety. Which would you use to print a 200-byte record, and why? (5 marks)`, m: 5, ans: String.raw`<div class="tw"><table><tr><th>Aspect</th><th>By value</th><th>By pointer</th></tr>
<tr><td>Copied</td><td class="r">whole structure (200 bytes)</td><td class="g">one address (8 bytes)</td></tr>
<tr><td>Can modify caller's data</td><td>no</td><td>yes (unless const)</td></tr>
<tr><td>Member access</td><td><code>s.m</code></td><td><code>p-&gt;m</code></td></tr>
<tr><td>Speed for large records</td><td class="r">slower</td><td class="g">faster</td></tr>
<tr><td>Safety</td><td class="g">caller's data protected</td><td class="y">protected only with const</td></tr></table></div>
<p>To print a 200-byte record, pass <code>const struct rec *p</code>: only 8 bytes are copied and const keeps the read-only guarantee of call by value.</p>`}
  ]
});

COURSE.lessons.push({
  id: "m2-7",
  mod: 2,
  title: "Bit fields and unions (comparison with structures)",
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Bit fields squeeze several small values into one word by giving each member an exact number of bits. Unions go further: all members share the <i>same</i> memory, so only one of them holds a meaningful value at a time. The structure-versus-union comparison is a favourite 10-mark question.</p>

<h2>1. Bit fields</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Bit field</b>: a structure member declared with an explicit width in bits, <code>type name : width;</code>.</li>
<li><b>Union</b>: a user-defined type whose members all occupy the same memory; it can hold one member's value at a time.</li>
<li><b>Tagged union</b>: a structure that pairs a union with a tag member recording which union member is currently valid.</li></ul></div>
<div class="box formula"><p class="t">Syntax</p>
<pre><code>struct date
{
    unsigned int day   : 5;    /* 0..31   */
    unsigned int month : 4;    /* 0..15   */
    unsigned int year  : 12;   /* 0..4095 */
};</code></pre>
<p>A field of $n$ bits holds unsigned values $0$ to $2^n - 1$. Fields are packed into storage units of the declared type (here 4-byte <code>unsigned int</code>): $5 + 4 + 12 = 21$ bits fit in one unit, so <code>sizeof</code> is 4 instead of 12.</p></div>
<ul>
<li>Allowed types: <code>unsigned int</code>, <code>signed int</code>, <code>int</code>, <code>_Bool</code> (gcc also accepts char and short).</li>
<li>Restrictions: you <b>cannot take the address</b> of a bit field (<code>&amp;d.day</code> is an error, so <code>scanf("%u", &amp;d.day)</code> is impossible: read into a normal variable first); no arrays of bit fields; no pointers to them.</li>
<li>Storing a value too large for the field keeps only the low $n$ bits (value mod $2^n$ for unsigned fields).</li>
<li>Uses: hardware registers, network packet headers, compact flags.</li>
</ul>
<svg viewBox="0 0 470 120" class="fig" role="img" aria-label="One 32-bit unsigned int holding day in bits 0 to 4, month in bits 5 to 8, year in bits 9 to 20, and 11 unused bits">
  <g font-size="12">
    <text x="235" y="16" text-anchor="middle" class="t-acc">struct date (4 bytes = 32 bits), lowest bits on the right (gcc, x86)</text>
    <rect x="20" y="30" width="154" height="36" class="s-gray f-gray"/><rect x="174" y="30" width="168" height="36" class="s-purple f-purple"/><rect x="342" y="30" width="56" height="36" class="s-green f-green"/><rect x="398" y="30" width="70" height="36" class="s-blue f-blue"/>
    <text x="97" y="53" text-anchor="middle" class="t-mute">unused (11)</text><text x="258" y="53" text-anchor="middle" class="t-purple">year : 12</text><text x="370" y="53" text-anchor="middle" class="t-green">month:4</text><text x="433" y="53" text-anchor="middle" class="t-blue">day : 5</text>
    <text x="20" y="84" class="t-mute">bit 31</text><text x="174" y="84" class="t-mute">20</text><text x="342" y="84" class="t-mute">8</text><text x="398" y="84" class="t-mute">4</text><text x="458" y="84" class="t-mute">0</text>
    <text x="235" y="110" text-anchor="middle" class="t-acc">5 + 4 + 12 = 21 bits used, so sizeof = 4 instead of 12</text>
  </g>
</svg>
<div class="box formula"><p class="t">Range of a bit field</p>
<p>unsigned, width $n$: $0$ to $2^n - 1$. Signed, width $n$: $-2^{n-1}$ to $2^{n-1} - 1$ (so a signed 1-bit field holds only 0 and $-1$). An out-of-range unsigned value is stored mod $2^n$.</p></div>

<h2>2. Unions</h2>
<pre><code>union data
{
    int i;
    float f;
    char str[20];
};               /* sizeof = 20: the size of the largest member (rounded for alignment) */</code></pre>
<svg viewBox="0 0 460 160" class="fig" role="img" aria-label="Structure members placed one after another, 28 bytes; union members all start at the same address, 20 bytes">
  <g font-size="12">
    <text x="10" y="38" class="t-acc">struct</text>
    <rect x="70" y="20" width="60" height="26" class="s-blue f-blue" stroke-width="1.5"/><rect x="130" y="20" width="60" height="26" class="s-green f-green" stroke-width="1.5"/><rect x="190" y="20" width="200" height="26" class="s-purple f-purple" stroke-width="1.5"/>
    <text x="100" y="38" text-anchor="middle" class="t-blue">int i</text><text x="160" y="38" text-anchor="middle" class="t-green">float f</text><text x="290" y="38" text-anchor="middle" class="t-purple">char str[20]</text>
    <text x="230" y="64" text-anchor="middle" class="t-mute">28 bytes: every member usable at once</text>
    <text x="10" y="112" class="t-acc">union</text>
    <rect x="70" y="80" width="60" height="18" class="s-blue f-blue" stroke-width="1.5"/><rect x="70" y="100" width="60" height="18" class="s-green f-green" stroke-width="1.5"/><rect x="70" y="120" width="200" height="18" class="s-purple f-purple" stroke-width="1.5"/>
    <text x="100" y="93" text-anchor="middle" class="t-blue">int i</text><text x="100" y="113" text-anchor="middle" class="t-green">float f</text><text x="170" y="133" text-anchor="middle" class="t-purple">char str[20]</text>
    <path d="M70 76 V142" class="s-red" stroke-width="2"/><text x="66" y="154" text-anchor="middle" class="t-red">same start address</text>
    <text x="290" y="104" class="t-mute">20 bytes = largest member;</text><text x="290" y="120" class="t-mute">writing one overwrites the rest</text>
  </g>
</svg>
<div class="tw"><table>
<tr><th class="l">Structure</th><th class="l">Union</th></tr>
<tr><td class="l">Keyword <code>struct</code></td><td class="l">Keyword <code>union</code></td></tr>
<tr><td class="l">Each member has its own memory</td><td class="l">All members share one memory area</td></tr>
<tr><td class="l">Size $\ge$ sum of member sizes (plus padding)</td><td class="l">Size = size of the largest member (plus padding)</td></tr>
<tr><td class="l">All members hold valid values together</td><td class="l">Only the member written last holds a valid value</td></tr>
<tr><td class="l">Changing one member does not affect others</td><td class="l">Writing one member overwrites the others</td></tr>
<tr><td class="l">Can initialise all members: <code>{1, 2.5f, "x"}</code></td><td class="l">Initialiser sets the first member only (or one designated member)</td></tr>
<tr><td class="l">Use: a record with many fields</td><td class="l">Use: saving memory when only one of several alternatives is needed; viewing the same bytes in two ways</td></tr>
</table></div>
<div class="box formula"><p class="t">Size rule</p>
<p>$$\text{sizeof(union)} = \text{largest member size, rounded up to a multiple of the largest alignment}$$</p>
<p>Example: <code>union { int i; double d; char c[10]; }</code>: largest member is 10 bytes, largest alignment is 8, so the size is 16.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Pack a date into bit fields, compare sizes, and see what happens when a value does not fit.</p>
<pre><code>#include &lt;stdio.h&gt;
struct date_bf
{
    unsigned int day : 5;
    unsigned int month : 4;
    unsigned int year : 12;
};
struct date_n
{
    unsigned int day, month, year;
};
int main(void)
{
    struct date_bf d = {31, 12, 2026};
    printf("%u/%u/%u\n", d.day, d.month, d.year);
    printf("bit-field size = %zu, normal size = %zu\n", sizeof(struct date_bf), sizeof(struct date_n));
    d.day = 33;
    printf("day after storing 33 = %u\n", d.day);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>31 fits in 5 bits (max 31), 12 in 4 bits (max 15), 2026 in 12 bits (max 4095).</li>
<li>21 bits fit in one 4-byte unit: size 4. Three plain unsigned ints: 12.</li>
<li>$33 = 100001_2$ needs 6 bits; only the low 5 bits $00001_2$ are kept, i.e. $33 \bmod 32 = 1$ (gcc warns about the overflow).</li>
</ol>
<p class="ans">Output:</p>
<pre><code>31/12/2026
bit-field size = 4, normal size = 12
day after storing 33 = 1</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict the output: union members overwrite each other.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
union data
{
    int i;
    float f;
    char str[20];
};
int main(void)
{
    union data u;
    printf("size = %zu\n", sizeof(u));
    u.i = 10;
    printf("u.i = %d\n", u.i);
    u.f = 2.5f;
    printf("u.f = %.1f\n", u.f);
    printf("u.i now = %d\n", u.i);
    strcpy(u.str, "VIT");
    printf("u.str = %s\n", u.str);
    printf("same address: %d\n", (void *)&amp;u.i == (void *)&amp;u.f &amp;&amp; (void *)&amp;u.f == (void *)u.str);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Largest member is <code>char str[20]</code>: size 20 (already a multiple of 4).</li>
<li>After <code>u.f = 2.5f</code>, the 4 bytes hold the IEEE-754 pattern of 2.5, which is <code>0x40200000</code>. Read as an int that is $4 \times 16^7 + 2 \times 16^5 = 1075838976$, not 10: the int value was overwritten.</li>
<li>All members start at the same address.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>size = 20
u.i = 10
u.f = 2.5
u.i now = 1075838976
u.str = VIT
same address: 1</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Compare the size of a structure and a union with the same members, and use a union to look at the bytes of an int (x86, little-endian).</p>
<pre><code>#include &lt;stdio.h&gt;
struct S { int i; double d; char c; };
union U { int i; double d; char c; };
union bytes
{
    unsigned int x;
    unsigned char b[4];
};
int main(void)
{
    union bytes w;
    printf("struct = %zu, union = %zu\n", sizeof(struct S), sizeof(union U));
    w.x = 0x11223344;
    printf("%x %x %x %x\n", w.b[0], w.b[1], w.b[2], w.b[3]);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>struct S: i 0-3, 4 padding bytes, d 8-15, c 16, rounded to 8s: 24.</li>
<li>union U: largest member double, 8 bytes.</li>
<li>x86 stores the least significant byte first (little-endian), so b[0] is 0x44. On a big-endian machine the order would be reversed: such union tricks are machine dependent.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>struct = 24, union = 8
44 33 22 11</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A tagged union: a shape is either a circle (radius) or a rectangle (width, height). Store the kind in a tag and compute areas.</p>
<pre><code>#include &lt;stdio.h&gt;
enum kind { CIRCLE, RECT };
struct shape
{
    enum kind k;
    union
    {
        float r;
        struct { float w, h; } rect;
    } u;
};
float area(struct shape s)
{
    if (s.k == CIRCLE)
        return 3.14159f * s.u.r * s.u.r;
    return s.u.rect.w * s.u.rect.h;
}
int main(void)
{
    struct shape a, b;
    a.k = CIRCLE;
    a.u.r = 2;
    b.k = RECT;
    b.u.rect.w = 3;
    b.u.rect.h = 4.5f;
    printf("circle %.2f, rectangle %.2f\n", area(a), area(b));
    printf("sizeof(struct shape) = %zu\n", sizeof(struct shape));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>The tag records which union member is valid; area reads only that member.</li>
<li>Circle: $3.14159 \times 4 = 12.57$. Rectangle: $3 \times 4.5 = 13.50$.</li>
<li>Size: tag 4 + union 8 (two floats) = 12. A structure holding r, w and h separately would need 16.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>circle 12.57, rectangle 13.50
sizeof(struct shape) = 12</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides: union members share memory)</p>
<p class="q">The slides store 10 in <code>t1.a</code> and then 20 in <code>t1.b</code> of <code>union Test { int a; float b; }</code>, print both through the union and a pointer, and print the three addresses. Explain the output.</p>
<pre><code>#include &lt;stdio.h&gt;
union Test {
    int a;
    float b;
};
int main(void)
{
    union Test t1, *t2 = &amp;t1;
    t1.a = 10;
    printf("%d\n", t1.a);
    t1.b = 20;                       /* overwrites the same 4 bytes */
    printf("%f\n", t1.b);
    printf("a now reads %d (bits of 20.0f, not 10)\n", t1.a);
    printf("t2-&gt;b = %f\n", t2-&gt;b);   /* -&gt; works for unions too */
    printf("&amp;t1 == &amp;t1.a == &amp;t1.b ? %d\n",
           (void *) &amp;t1 == (void *) &amp;t1.a &amp;&amp; (void *) &amp;t1.a == (void *) &amp;t1.b);
    printf("sizeof(union Test) = %zu\n", sizeof(union Test));
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
struct item_s { int rno; char nm[50]; };
union  item_u { int rno; char nm[50]; };
union test { double PI; int B; };
int main(void)
{
    printf("struct size = %zu, union size = %zu\n",
           sizeof(struct item_s), sizeof(union item_u));
    union test numbers;
    numbers.PI = 3.14;
    numbers.B = 50;          /* PI is now corrupted */
    printf("B = %d, sizeof(union test) = %zu\n", numbers.B, sizeof(numbers));
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>All members start at the same address, so <code>&amp;t1</code>, <code>&amp;t1.a</code> and <code>&amp;t1.b</code> are equal (the slide shows 000000000061fe2c three times).</li>
<li>After <code>t1.b = 20</code>, the 4 bytes hold the float 20.0, so <code>t1.b</code> prints 20.000000.</li>
<li>Reading <code>t1.a</code> now reinterprets those float bits as an int: 1101004800, not 10. Only the member written last is meaningful.</li>
<li>The size of the union is the size of its largest member: 4 bytes. For <code>union test { double PI; int B; }</code> it is 8.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>10
20.000000
a now reads 1101004800 (bits of 20.0f, not 10)
t2-&gt;b = 20.000000
&amp;t1 == &amp;t1.a == &amp;t1.b ? 1
sizeof(union Test) = 4</code></pre><pre><code>struct size = 56, union size = 52
B = 50, sizeof(union test) = 8</code></pre></div>
<h3>Structure vs union (the slide's five points)</h3>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Structure</th><th class="l">Union</th></tr>
<tr><td class="l">Member access</td><td class="l">All members usable at any time</td><td class="l">Only one member (the last written) is valid at a time</td></tr>
<tr><td class="l">Memory</td><td class="l">Memory for every member (sum, plus padding)</td><td class="l">Memory for the largest member only</td></tr>
<tr><td class="l">Keyword</td><td class="l"><code>struct</code></td><td class="l"><code>union</code></td></tr>
<tr><td class="l">Example size</td><td class="l"><code>struct { int rno; char nm[50]; }</code> = 56 (4 + 50 + 2 padding)</td><td class="l">same members as a union = 52 (50 rounded up to a multiple of 4)</td></tr>
</table></div>
<div class="box warn"><p class="t">Common mistakes</p><div class="wex"><p class="lab">Worked example 6: one union, four bytes, two views</p>
<p class="q">On x86 (little-endian) predict the output, then click through what happens to the bytes.</p>
<pre><code>#include &lt;stdio.h&gt;
union w { unsigned int i; unsigned char c[4]; };
int main(void)
{
    union w u;
    u.i = 0x01020304;
    printf("%x %x\n", u.c[0], u.c[3]);
    u.c[0] = 0xFF;            /* change only the lowest byte */
    printf("%x\n", u.i);
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><code>u.i = 0x01020304</code> stores bytes 04 03 02 01 at c[0], c[1], c[2], c[3] (lowest byte first).</div>
<div class="st">So <code>u.c[0]</code> is 4 and <code>u.c[3]</code> is 1. Prints <b>4 1</b>.</div>
<div class="st"><code>u.c[0] = 0xFF</code> overwrites only the lowest byte: bytes are now FF 03 02 01.</div>
<div class="st">Reading <code>u.i</code> reassembles the 4 bytes: 0x010203FF, printed with %x as <b>10203ff</b>.</div>
</div>
<p class="ans">Output:</p><pre><code>4 1
10203ff</code></pre>
</div>
<div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26, Q1 (10 marks) and CAT-2 E1 2025-26, Q1 (10 marks)</p><p>D2: a structure machine with machineID, machineName, serviceType (1 repair, 2 inspection) and serviceData holding either repairCost (float) or inspectionHours (int), one at a time; read 5 machines, display them and total the repair cost. E1: sensor details in a structure and the reading (temperature, soil moisture, rainfall or wind speed) in a union, then analyse the drawbacks of the union. Both are worked below.</p></div>
<div class="wex"><p class="lab">Worked example 7: a structure with a union member (CAT-2 style)</p>
<p class="q">Write the machine program. Input: 5 machines, each as id name type value.</p>
<pre><code>#include &lt;stdio.h&gt;
union ServiceData {
    float repairCost;        /* valid when serviceType == 1 */
    int inspectionHours;     /* valid when serviceType == 2 */
};
struct Machine {
    int machineID;
    char machineName[20];
    int serviceType;         /* the tag: says which union member is valid */
    union ServiceData data;
};
int main(void)
{
    struct Machine m[5];
    float totalRepair = 0;
    int i;
    for (i = 0; i &lt; 5; i++) {
        scanf("%d %19s %d", &amp;m[i].machineID, m[i].machineName, &amp;m[i].serviceType);
        if (m[i].serviceType == 1)
            scanf("%f", &amp;m[i].data.repairCost);
        else
            scanf("%d", &amp;m[i].data.inspectionHours);
    }
    printf("%-4s %-8s %-10s %s\n", "ID", "Name", "Service", "Detail");
    for (i = 0; i &lt; 5; i++) {
        if (m[i].serviceType == 1) {
            printf("%-4d %-8s %-10s cost %.2f\n", m[i].machineID, m[i].machineName,
                   "Repair", m[i].data.repairCost);
            totalRepair += m[i].data.repairCost;
        } else
            printf("%-4d %-8s %-10s %d hours\n", m[i].machineID, m[i].machineName,
                   "Inspection", m[i].data.inspectionHours);
    }
    printf("Total repair cost = %.2f\n", totalRepair);
    printf("sizeof(struct Machine) = %zu\n", sizeof(struct Machine));
    return 0;
}</code></pre>
<p>Input:</p><pre><code>1 Lathe 1 2500
2 Drill 2 6
3 Press 1 4200.5
4 Mill 2 3
5 Grinder 1 800</code></pre>
<p class="sol">Solution</p>
<ol><li>serviceType acts as the tag: it decides whether to scan into <code>data.repairCost</code> or <code>data.inspectionHours</code>, and which one to print.</li>
<li>Total repair cost = 2500 + 4200.5 + 800 = 7500.50 (inspection machines are skipped).</li>
<li>Size: 4 (id) + 20 (name) + 4 (type) + 4 (union: largest member is 4 bytes) = 32. Storing both cost and hours separately would need 36.</li></ol>
<p class="ans">Output:</p><pre><code>ID   Name     Service    Detail
1    Lathe    Repair     cost 2500.00
2    Drill    Inspection 6 hours
3    Press    Repair     cost 4200.50
4    Mill     Inspection 3 hours
5    Grinder  Repair     cost 800.00
Total repair cost = 7500.50
sizeof(struct Machine) = 32</code></pre>
</div>
<div class="wex"><p class="lab">Worked example 8: the drawback of a union (CAT-2 E1 style)</p>
<p class="q">A sensor's reading is kept in a union. What goes wrong when a second reading arrives?</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
union Reading {               /* only ONE reading can be stored at a time */
    float temperature;        /* deg C */
    float moisture;           /* percent */
    float rainfall;           /* mm */
    float windSpeed;          /* km/h */
};
struct Sensor {
    int id;
    char location[20];
    char timestamp[20];
    int type;                 /* 1 temp, 2 moisture, 3 rain, 4 wind */
    union Reading r;
};
int main(void)
{
    struct Sensor s = {101, "Field-A", "2026-03-10 09:00", 1};
    s.r.temperature = 31.5f;
    printf("Sensor %d at %s (%s)\n", s.id, s.location, s.timestamp);
    printf("temperature = %.1f\n", s.r.temperature);
    s.r.moisture = 42.0f;            /* a second reading arrives ... */
    printf("moisture    = %.1f\n", s.r.moisture);
    printf("temperature = %.1f  (overwritten!)\n", s.r.temperature);
    printf("sizeof(union Reading) = %zu, sizeof(struct Sensor) = %zu\n",
           sizeof(union Reading), sizeof(struct Sensor));
    return 0;
}</code></pre>
<p class="ans">Output:</p><pre><code>Sensor 101 at Field-A (2026-03-10 09:00)
temperature = 31.5
moisture    = 42.0
temperature = 42.0  (overwritten!)
sizeof(union Reading) = 4, sizeof(struct Sensor) = 52</code></pre>
<p>The moisture value overwrote the temperature: a union cannot hold several readings at once, and nothing stops the program from reading the wrong member (it printed 42.0 as a temperature). The type tag must be checked on every read.</p>
</div>
<div class="tw"><table>
<tr><th>Situation</th><th>Choose</th><th>Why</th></tr>
<tr><td class="l">Student record: roll, name, marks all needed</td><td class="g">structure</td><td class="l">all members valid together</td></tr>
<tr><td class="l">Payment is cash OR card OR UPI details</td><td class="p">union (inside a tagged struct)</td><td class="l">only one alternative at a time, saves memory</td></tr>
<tr><td class="l">8 on/off settings</td><td class="b">bit fields</td><td class="l">1 bit each instead of 4 bytes each</td></tr>
<tr><td class="l">Need &amp;member for scanf</td><td class="r">not a bit field</td><td class="l">bit fields have no address</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip: the "analyse drawbacks" part</p>
<p>For unions write three points with a one-line example each: (1) <b>overwriting</b>: storing one member destroys the others; (2) <b>only one value at a time</b>: cannot keep temperature and rainfall together; (3) <b>misinterpretation</b>: reading a member other than the last written gives garbage, and the compiler does not check it. Then give the fix: a tag field, or a structure if all values are needed.</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. A struct has int s:1, unsigned u:1, unsigned k:3. After s = -1, u = 1, k = 9, what prints, and what is sizeof?</button><div hidden>
<pre><code>#include &lt;stdio.h&gt;
struct flags {
    int s : 1;               /* signed 1-bit field: values 0 and -1 */
    unsigned int u : 1;      /* unsigned 1-bit field: 0 and 1 */
    unsigned int k : 3;      /* 0..7 */
};
int main(void)
{
    struct flags f = {0, 0, 0};
    unsigned int v = 9;
    f.s = -1;                /* only -1 and 0 fit */
    f.u = 1;
    f.k = v;                 /* 9 = 1001 in binary: low 3 bits are 001 */
    printf("%d %u %u %zu\n", f.s, f.u, f.k, sizeof f);
    return 0;
}</code></pre><pre><code>-1 1 1 4</code></pre>
<p>A signed 1-bit field holds 0 or -1. 9 is 1001 in binary; only the low 3 bits (001) fit, so k = 1. 5 bits fit in one 4-byte unit.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. What is sizeof(union { char s[13]; int i; })?</button><div hidden>
<p>Largest member 13 bytes, largest alignment 4 (int), so round 13 up to 16.</p></div></div>

<ul>
<li>Reading a union member other than the one last written and expecting the old value.</li>
<li>Saying union size is the sum of members (that is closer to a structure).</li>
<li>Trying <code>scanf("%u", &amp;d.day)</code> on a bit field: addresses of bit fields do not exist.</li>
<li>Forgetting that a bit field of width 1 declared as plain <code>int</code> may hold only 0 and $-1$; use <code>unsigned int</code>.</li>
<li>Initialising a union with several values <code>{1, 2.5}</code>: only the first member can be initialised this way.</li>
<li>Reading a union without checking the tag: the program silently prints a meaningless value.</li>
<li>Declaring a bit field wider than its type (<code>unsigned x : 40;</code>): compile error.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">sizeof a union?</div><div class="bk">Largest member, rounded up to the largest alignment.</div></div>
<div class="flip"><div class="fr">How many union members are valid at once?</div><div class="bk">One: the member written last.</div></div>
<div class="flip"><div class="fr">Range of unsigned x : 4</div><div class="bk">0 to 15.</div></div>
<div class="flip"><div class="fr">Can you take &amp; of a bit field?</div><div class="bk">No, so scanf cannot read straight into it.</div></div>
<div class="flip"><div class="fr">Storing 33 in unsigned d : 5</div><div class="bk">33 mod 32 = 1.</div></div>
<div class="flip"><div class="fr">What is a tagged union?</div><div class="bk">A struct with a tag plus a union; the tag says which member is valid.</div></div>
<div class="flip"><div class="fr">Three drawbacks of unions</div><div class="bk">Overwriting, one value at a time, misinterpretation if the wrong member is read.</div></div>
<div class="flip"><div class="fr">Uses of bit fields</div><div class="bk">Flags, hardware registers, packet headers: saving memory.</div></div>
</div>`,
  quiz: [
    {q: String.raw`What is <code>sizeof(union { int i; double d; char c[10]; })</code> on 64-bit gcc?`, o: [String.raw`10`, String.raw`16`, String.raw`22`, String.raw`24`], a: 1, w: String.raw`Largest member is 10 bytes; rounded up to a multiple of the largest alignment (8) gives 16.`},
    {q: String.raw`In a union, the members:`, o: [String.raw`each get separate memory`, String.raw`share the same memory location`, String.raw`are stored in reverse order`, String.raw`must all be the same type`], a: 1, w: String.raw`Every member of a union starts at the same address and overlaps the others.`},
    {q: String.raw`What is the largest value an <code>unsigned int x : 3;</code> bit field can hold?`, o: [String.raw`3`, String.raw`7`, String.raw`8`, String.raw`255`], a: 1, w: String.raw`Three bits hold 0 to 2^3 - 1 = 7.`},
    {q: String.raw`Which is NOT allowed with bit fields?`, o: [String.raw`Assigning a value`, String.raw`Printing the value`, String.raw`Taking the address with &amp;`, String.raw`Using it in an expression`], a: 2, w: String.raw`A bit field may not start on a byte boundary, so it has no address.`},
    {q: String.raw`Predict the output (x86 little-endian).<pre><code>#include &lt;stdio.h&gt;
union u
{
    int a;
    char c[4];
};
int main(void)
{
    union u x;
    x.a = 0x00004241;
    printf("%c%c %zu", x.c[0], x.c[1], sizeof x);
    return 0;
}</code></pre>`, o: [String.raw`AB 4`, String.raw`BA 4`, String.raw`AB 8`, String.raw`41 4`], a: 0, w: String.raw`Lowest byte first: c[0] = 0x41 = A, c[1] = 0x42 = B. The union is 4 bytes.`},
    {q: String.raw`What is <code>sizeof</code> of <code>struct { unsigned a : 3; unsigned b : 5; unsigned c : 8; }</code> with gcc?`, o: [String.raw`3`, String.raw`12`, String.raw`4`, String.raw`2`], a: 2, w: String.raw`16 bits fit in one 4-byte unsigned int storage unit.`},
    {q: String.raw`Which statement about structures and unions is TRUE?`, o: [String.raw`A union can hold valid values in all members at once`, String.raw`A structure is always smaller than a union with the same members`, String.raw`Writing to one union member can change the value read from another`, String.raw`Unions cannot contain arrays`], a: 2, w: String.raw`Members overlap, so writing one overwrites the bytes the others use.`},
    {q: String.raw`What is <code>sizeof(union { double PI; int B; })</code> on gcc?`, o: [String.raw`4`, String.raw`8`, String.raw`12`, String.raw`16`], a: 1, w: String.raw`A union is as large as its largest member, the 8-byte double.`},
    {q: String.raw`Predict the output (x86).<pre><code>#include &lt;stdio.h&gt;
union w { unsigned int i; unsigned char c[4]; };
int main(void)
{
    union w u;
    u.i = 0x01020304;
    printf("%x %x\n", u.c[0], u.c[3]);
    u.c[0] = 0xFF;            /* change only the lowest byte */
    printf("%x\n", u.i);
    return 0;
}</code></pre>`, o: [String.raw`4 1 / 10203ff`, String.raw`1 4 / ff020304`, String.raw`4 1 / 1020304`, String.raw`1 4 / 10203ff`], a: 0, w: String.raw`Little-endian: c[0] holds the lowest byte 04 and c[3] the highest 01. Changing c[0] to FF changes the lowest byte of i: 0x010203FF. Option 3 ignores the shared memory; options 2 and 4 assume big-endian order.`},
    {q: String.raw`<code>struct { int s : 1; } f; f.s = 1; printf("%d", f.s);</code> prints (gcc):`, o: [String.raw`-1`, String.raw`1`, String.raw`0`, String.raw`Compile error`], a: 0, w: String.raw`A signed 1-bit field can represent only 0 and -1; the single bit set reads back as -1 (gcc compiles this silently). Use unsigned int for flags.`},
    {q: String.raw`<code>struct Machine { int id; char name[20]; int type; union { float cost; int hours; } data; };</code> What is its size on gcc?`, o: [String.raw`32`, String.raw`36`, String.raw`28`, String.raw`40`], a: 0, w: String.raw`4 + 20 + 4 + 4 (the union is the size of its largest member, 4) = 32, a multiple of 4. 36 would be a struct with both cost and hours; 28 forgets the union.`},
    {q: String.raw`In the sensor program, temperature = 31.5 is stored, then moisture = 42.0. What does reading temperature give?`, o: [String.raw`42.0, because both share the same 4 bytes`, String.raw`31.5`, String.raw`0.0`, String.raw`A compile error`], a: 0, w: String.raw`All union members start at the same address; the moisture write replaced the bytes of the temperature. Both are floats, so the old bytes are simply reinterpreted as 42.0. The compiler does not prevent this.`},
    {q: String.raw`Which declaration is illegal?`, o: [String.raw`<code>struct { unsigned x : 40; } s;</code>`, String.raw`<code>struct { unsigned x : 4, y : 4; } s;</code>`, String.raw`<code>struct { unsigned : 0; unsigned y : 3; } s;</code>`, String.raw`<code>struct { _Bool ok : 1; } s;</code>`], a: 0, w: String.raw`A bit field cannot be wider than its type (unsigned int is 32 bits). Several fields in one declaration, an unnamed zero-width field (forces the next field into a new unit) and a 1-bit _Bool field are all legal.`},
    {q: String.raw`Which is the main purpose of a union in a program like the CAT-2 machine record?`, o: [String.raw`To save memory when only one of several alternative values is needed at a time`, String.raw`To store all alternatives together`, String.raw`To make member access faster`, String.raw`To allow comparison with ==`], a: 0, w: String.raw`A machine is either repaired (cost) or inspected (hours), never both, so a union stores just one of them in shared memory. It cannot hold both, is not faster and does not support ==.`}
  ],
  exam: [
    {q: String.raw`Differentiate between structure and union with respect to memory allocation, size, member access and initialisation. Draw memory diagrams and write a program to show the difference in size and behaviour.`, m: 10, ans: String.raw`<p>(Write the comparison table from the lesson: keyword, separate vs shared memory, size = sum plus padding vs largest member plus padding, all members valid vs only the last written, initialisation of all members vs first member, typical uses.)</p>
<p><b>Memory diagram</b> for <code>{ int roll; float marks; char grade; }</code>: structure: roll 0-3, marks 4-7, grade 8, 3 padding bytes, total 12. Union: all three start at byte 0, total 4.</p>
<pre><code>#include &lt;stdio.h&gt;
struct s_rec
{
    int roll;
    float marks;
    char grade;
};
union u_rec
{
    int roll;
    float marks;
    char grade;
};
int main(void)
{
    struct s_rec s = {7, 88.5f, 'A'};
    union u_rec u;
    printf("sizeof struct = %zu, sizeof union = %zu\n", sizeof s, sizeof u);
    printf("struct: %d %.1f %c\n", s.roll, s.marks, s.grade);
    u.roll = 7;
    printf("union roll = %d\n", u.roll);
    u.grade = 'A';
    printf("union grade = %c, roll is now %d\n", u.grade, u.roll);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>sizeof struct = 12, sizeof union = 4
struct: 7 88.5 A
union roll = 7
union grade = A, roll is now 65</code></pre>
<p>Writing <code>u.grade = 'A'</code> changed the lowest byte of the shared memory from 7 to 65, and the other bytes were 0, so roll now reads 65.</p>`},
    {q: String.raw`What are bit fields? Give the syntax and restrictions. Write a program that stores an employee's id (0-1023), department (0-7), grade (0-3) and a permanent flag in bit fields and prints them with the structure size.`, m: 5, ans: String.raw`<p><b>Bit fields</b> are structure members declared with an explicit width in bits: <code>type name : width;</code>. They save memory when values have a small known range. Restrictions: no address-of operator, no arrays of bit fields, no pointers to them, width cannot exceed the size of the type, and values that do not fit are truncated to the low bits.</p>
<p>Bits needed: id 10 ($2^{10} = 1024$), department 3, grade 2, flag 1: total 16 bits.</p>
<pre><code>#include &lt;stdio.h&gt;
struct emp
{
    unsigned int id : 10;
    unsigned int dept : 3;
    unsigned int grade : 2;
    unsigned int permanent : 1;
};
int main(void)
{
    struct emp e;
    unsigned int temp = 700;
    e.id = temp;             /* read into temp first: &amp;e.id is not allowed */
    e.dept = 5;
    e.grade = 3;
    e.permanent = 1;
    printf("id=%u dept=%u grade=%u permanent=%u\n", e.id, e.dept, e.grade, e.permanent);
    printf("size = %zu bytes\n", sizeof(struct emp));
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>id=700 dept=5 grade=3 permanent=1
size = 4 bytes</code></pre>
<p>Without bit fields, four unsigned ints would take 16 bytes.</p>`},
    {q: String.raw`Predict the output and explain (64-bit gcc).<pre><code>#include &lt;stdio.h&gt;
union A { char c; int i; double d; };
union B { char s[13]; int i; };
struct C { char c; union A a; };
int main(void)
{
    union A x;
    x.i = 66;
    printf("%zu %zu %zu %c\n", sizeof(union A), sizeof(union B), sizeof(struct C), x.c);
    return 0;
}</code></pre>`, m: 5, ans: String.raw`<ol>
<li>union A: largest member double (8), alignment 8: <b>8</b>.</li>
<li>union B: largest member 13 bytes, largest alignment 4 (int): rounded up to <b>16</b>.</li>
<li>struct C: c at 0; the union needs 8-byte alignment, so 7 padding bytes; union at 8-15: <b>16</b>.</li>
<li><code>x.i = 66</code> sets the lowest byte to 66 on a little-endian machine, and c shares that byte: <code>'B'</code>.</li>
</ol>
<pre><code>#include &lt;stdio.h&gt;
union A { char c; int i; double d; };
union B { char s[13]; int i; };
struct C { char c; union A a; };
int main(void)
{
    union A x;
    x.i = 66;
    printf("%zu %zu %zu %c\n", sizeof(union A), sizeof(union B), sizeof(struct C), x.c);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>8 16 16 B</code></pre>`},
    {q: String.raw`Lab-style (indicative experiment 8): A clinic keeps patient records. Use a structure Patient with name, age, gender and type (I for in-patient, O for out-patient) and a union inside it holding either days admitted and room number (in-patient) or consultation fee and doctor name (out-patient). Read n patients into an array of structures and display a summary, handling the union correctly.`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
struct Patient {
    char name[30];
    int age;
    char gender;
    char type;                    /* 'I' in-patient, 'O' out-patient */
    union {
        struct { int days; int room; } in;
        struct { float fee; char doctor[30]; } out;
    } info;                       /* only one part is used per patient */
};
int main(void)
{
    struct Patient p[10];
    int n, i;
    printf("Number of patients: ");
    scanf("%d", &amp;n);
    for (i = 0; i &lt; n; i++)
    {
        printf("Name age gender type: ");
        scanf("%29s %d %c %c", p[i].name, &amp;p[i].age, &amp;p[i].gender, &amp;p[i].type);
        if (p[i].type == 'I')
        {
            printf("Days admitted and room number: ");
            scanf("%d %d", &amp;p[i].info.in.days, &amp;p[i].info.in.room);
        }
        else
        {
            printf("Consultation fee and doctor: ");
            scanf("%f %29s", &amp;p[i].info.out.fee, p[i].info.out.doctor);
        }
    }
    printf("\n");
    for (i = 0; i &lt; n; i++)
    {
        printf("%-8s %3d %c ", p[i].name, p[i].age, p[i].gender);
        if (p[i].type == 'I')        /* read the member that was written */
            printf("In-patient : %d days, room %d\n", p[i].info.in.days, p[i].info.in.room);
        else
            printf("Out-patient: fee %.2f, Dr %s\n", p[i].info.out.fee, p[i].info.out.doctor);
    }
    printf("sizeof(struct Patient) = %zu bytes\n", sizeof(struct Patient));
    return 0;
}</code></pre><p>Sample run (Ravi, in-patient, 5 days, room 204; Sita, out-patient, fee 350, Dr Kumar):</p><pre><code>Number of patients: Name age gender type: Days admitted and room number: Name age gender type: Consultation fee and doctor: 
Ravi      40 M In-patient : 5 days, room 204
Sita      32 F Out-patient: fee 350.00, Dr Kumar
sizeof(struct Patient) = 76 bytes</code></pre><p><b>Handling the union properly:</b> the type field acts as a tag; the program reads and prints only the union member that matches the tag. The union saves memory because the in-patient and out-patient details never exist together.</p>`},
    {q: String.raw`Asked in CAT-2 D2 2025-26, Q1. Create a structure machine with machineID, machineName, serviceType (1 = repair, 2 = inspection) and a union serviceData holding either repairCost (float) or inspectionHours (int), but only one at a time. Read the details of 5 machines, display them, and calculate the total repair cost. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
union ServiceData {
    float repairCost;        /* valid when serviceType == 1 */
    int inspectionHours;     /* valid when serviceType == 2 */
};
struct Machine {
    int machineID;
    char machineName[20];
    int serviceType;         /* the tag: says which union member is valid */
    union ServiceData data;
};
int main(void)
{
    struct Machine m[5];
    float totalRepair = 0;
    int i;
    for (i = 0; i &lt; 5; i++) {
        scanf("%d %19s %d", &amp;m[i].machineID, m[i].machineName, &amp;m[i].serviceType);
        if (m[i].serviceType == 1)
            scanf("%f", &amp;m[i].data.repairCost);
        else
            scanf("%d", &amp;m[i].data.inspectionHours);
    }
    printf("%-4s %-8s %-10s %s\n", "ID", "Name", "Service", "Detail");
    for (i = 0; i &lt; 5; i++) {
        if (m[i].serviceType == 1) {
            printf("%-4d %-8s %-10s cost %.2f\n", m[i].machineID, m[i].machineName,
                   "Repair", m[i].data.repairCost);
            totalRepair += m[i].data.repairCost;
        } else
            printf("%-4d %-8s %-10s %d hours\n", m[i].machineID, m[i].machineName,
                   "Inspection", m[i].data.inspectionHours);
    }
    printf("Total repair cost = %.2f\n", totalRepair);
    printf("sizeof(struct Machine) = %zu\n", sizeof(struct Machine));
    return 0;
}</code></pre>
<p>Sample input:</p><pre><code>1 Lathe 1 2500
2 Drill 2 6
3 Press 1 4200.5
4 Mill 2 3
5 Grinder 1 800</code></pre><pre><code>ID   Name     Service    Detail
1    Lathe    Repair     cost 2500.00
2    Drill    Inspection 6 hours
3    Press    Repair     cost 4200.50
4    Mill     Inspection 3 hours
5    Grinder  Repair     cost 800.00
Total repair cost = 7500.50
sizeof(struct Machine) = 32</code></pre>
<p><b>Why a union:</b> a machine needs either a cost or a number of hours, never both, so they share 4 bytes; serviceType is the tag that tells which member is valid. sizeof is 32 instead of 36.</p>
<p>Marking: union and structure definitions (3), reading with the tag deciding the member (3), display (2), total repair cost (1), size/justification (1).</p>`},
    {q: String.raw`Asked in CAT-2 E1 2025-26, Q1. Sensor details (ID, location, timestamp) are stored in a structure and the sensor reading (temperature, soil moisture, rainfall or wind speed) in a union. Write the program and analyse the drawbacks of using a union here: overwriting, inability to store multiple values, and misinterpretation. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
union Reading {               /* only ONE reading can be stored at a time */
    float temperature;        /* deg C */
    float moisture;           /* percent */
    float rainfall;           /* mm */
    float windSpeed;          /* km/h */
};
struct Sensor {
    int id;
    char location[20];
    char timestamp[20];
    int type;                 /* 1 temp, 2 moisture, 3 rain, 4 wind */
    union Reading r;
};
int main(void)
{
    struct Sensor s = {101, "Field-A", "2026-03-10 09:00", 1};
    s.r.temperature = 31.5f;
    printf("Sensor %d at %s (%s)\n", s.id, s.location, s.timestamp);
    printf("temperature = %.1f\n", s.r.temperature);
    s.r.moisture = 42.0f;            /* a second reading arrives ... */
    printf("moisture    = %.1f\n", s.r.moisture);
    printf("temperature = %.1f  (overwritten!)\n", s.r.temperature);
    printf("sizeof(union Reading) = %zu, sizeof(struct Sensor) = %zu\n",
           sizeof(union Reading), sizeof(struct Sensor));
    return 0;
}</code></pre><pre><code>Sensor 101 at Field-A (2026-03-10 09:00)
temperature = 31.5
moisture    = 42.0
temperature = 42.0  (overwritten!)
sizeof(union Reading) = 4, sizeof(struct Sensor) = 52</code></pre>
<p><b>Analysis (5 marks).</b></p>
<ol><li><b>Overwriting:</b> writing <code>r.moisture</code> replaced the 31.5 temperature, as the output shows.</li>
<li><b>One value at a time:</b> a station that measures temperature and rainfall together cannot store both; it needs a structure (or an array of tagged readings).</li>
<li><b>Misinterpretation:</b> the program read <code>temperature</code> after storing moisture and printed 42.0 with no error. If the members had different types (e.g. an int count) the bits would be reinterpreted into garbage. A <code>type</code> tag must be checked before every read.</li>
<li><b>Benefit kept:</b> the union costs 4 bytes instead of 16 for four floats.</li></ol>
<p>Marking: structure + union definitions (3), program and output (2), three drawbacks with examples (4), remedy (1).</p>`},
    {q: String.raw`State the range of values of (a) <code>unsigned int a : 6</code> (b) <code>int b : 4</code> (c) <code>unsigned int c : 1</code>. What is stored when 70 is assigned to a? (2 marks)`, m: 2, ans: String.raw`<p>(a) 0 to $2^6 - 1$ = 63. (b) $-2^3$ to $2^3 - 1$ = -8 to 7. (c) 0 to 1. Assigning 70 to a keeps the low 6 bits: 70 mod 64 = <b>6</b>.</p>`}
  ]
});

COURSE.lessons.push({
  id: "m2-8",
  mod: 2,
  title: "File handling: text and binary files, read, write, seek",
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Variables vanish when a program ends; files keep data on disk. In C every file is accessed through a <code>FILE *</code> pointer: open it with a mode, read or write it with character, line, formatted or block functions, move around with fseek, and close it.</p>

<h2>1. Opening and closing</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>File</b>: a named collection of bytes on secondary storage that outlives the program.</li>
<li><b>File pointer</b> (<code>FILE *fp</code>): points to a <code>FILE</code> structure (defined in stdio.h) that holds the buffer, the current position and the error/EOF flags of an open file.</li>
<li><b>Text file</b>: bytes are characters arranged in lines. <b>Binary file</b>: bytes are copied exactly as they are in memory.</li>
<li><b>Sequential access</b>: reading/writing from the start onward. <b>Random access</b>: jumping to any byte position with fseek.</li></ul></div>
<svg viewBox="0 0 470 150" class="fig" role="img" aria-label="Program writes through FILE pointer into a buffer in memory; fflush or fclose moves the buffer to the file on disk; reads go from disk to buffer to variables">
  <g font-size="12">
    <rect x="15" y="40" width="120" height="70" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="75" y="62" text-anchor="middle" class="t-blue">your program</text><text x="75" y="80" text-anchor="middle" class="t-blue">fprintf / fwrite</text><text x="75" y="98" text-anchor="middle" class="t-blue">fscanf / fread</text>
    <rect x="175" y="40" width="120" height="70" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="235" y="62" text-anchor="middle" class="t-purple">FILE structure</text><text x="235" y="80" text-anchor="middle" class="t-purple">buffer + position</text><text x="235" y="98" text-anchor="middle" class="t-purple">+ EOF/error flags</text>
    <rect x="335" y="40" width="120" height="70" rx="8" class="s-green f-green" stroke-width="2"/><text x="395" y="70" text-anchor="middle" class="t-green">file on disk</text><text x="395" y="88" text-anchor="middle" class="t-green">marks.txt</text>
    <path d="M135 62 H171" class="s-gray" stroke-width="2"/><path d="M166 57 L175 62 L166 67 Z" class="d-gray"/>
    <path d="M295 62 H331" class="s-gray" stroke-width="2"/><path d="M326 57 L335 62 L326 67 Z" class="d-gray"/>
    <path d="M331 92 H299" class="s-gray" stroke-width="2"/><path d="M304 87 L295 92 L304 97 Z" class="d-gray"/>
    <path d="M171 92 H139" class="s-gray" stroke-width="2"/><path d="M144 87 L135 92 L144 97 Z" class="d-gray"/>
    <text x="75" y="28" text-anchor="middle" class="t-blue">FILE *fp = fopen(...)</text><text x="315" y="28" text-anchor="middle" class="t-red">fclose(fp) flushes the buffer to disk</text>
    <text x="235" y="138" text-anchor="middle" class="t-mute">no fclose: buffered data may never reach the disk</text>
  </g>
</svg>
<pre><code>FILE *fp;
fp = fopen("marks.txt", "r");      /* returns NULL if it cannot open */
if (fp == NULL)
{
    printf("Cannot open file\n");
    return 1;
}
/* ... use the file ... */
fclose(fp);                        /* flushes buffered data and releases the file */</code></pre>
<div class="tw"><table>
<tr><th>Mode</th><th class="l">Meaning</th><th class="l">If the file exists</th><th class="l">If it does not exist</th></tr>
<tr><td>"r"</td><td class="l">read only</td><td class="l">opened, position at start</td><td class="l">fopen returns NULL</td></tr>
<tr><td>"w"</td><td class="l">write only</td><td class="l"><b>contents erased</b></td><td class="l">created</td></tr>
<tr><td>"a"</td><td class="l">append (write at end)</td><td class="l">kept; writes go to the end</td><td class="l">created</td></tr>
<tr><td>"r+"</td><td class="l">read and write</td><td class="l">kept, position at start</td><td class="l">NULL</td></tr>
<tr><td>"w+"</td><td class="l">write and read</td><td class="l">erased</td><td class="l">created</td></tr>
<tr><td>"a+"</td><td class="l">read and append</td><td class="l">kept; writes go to the end</td><td class="l">created</td></tr>
</table></div>
<p>Add <code>b</code> for binary files: <code>"rb"</code>, <code>"wb"</code>, <code>"ab"</code>, <code>"rb+"</code> (or <code>"r+b"</code>), <code>"wb+"</code>, <code>"ab+"</code>.</p>

<h2>2. Reading and writing functions</h2>
<div class="tw"><table>
<tr><th>Kind</th><th class="l">Write</th><th class="l">Read</th><th class="l">End of file signal</th></tr>
<tr><td>Character</td><td class="l"><code>fputc(ch, fp)</code></td><td class="l"><code>ch = fgetc(fp)</code></td><td class="l">returns <code>EOF</code> (-1); store in an <code>int</code></td></tr>
<tr><td>Line / string</td><td class="l"><code>fputs(s, fp)</code></td><td class="l"><code>fgets(s, n, fp)</code></td><td class="l">returns NULL</td></tr>
<tr><td>Formatted</td><td class="l"><code>fprintf(fp, "%d %s", ...)</code></td><td class="l"><code>fscanf(fp, "%d %s", ...)</code></td><td class="l">returns EOF (or fewer items)</td></tr>
<tr><td>Block (binary)</td><td class="l"><code>fwrite(&amp;x, sizeof x, n, fp)</code></td><td class="l"><code>fread(&amp;x, sizeof x, n, fp)</code></td><td class="l">returns number of items read (less than n)</td></tr>
</table></div>
<h3>Random access</h3>
<div class="box formula"><p class="t">fseek, ftell, rewind</p>
<p><code>fseek(fp, offset, origin)</code> moves the position by <code>offset</code> bytes from <code>origin</code>: <code>SEEK_SET</code> (start), <code>SEEK_CUR</code> (current position), <code>SEEK_END</code> (end). Returns 0 on success.</p>
<p><code>ftell(fp)</code> returns the current position (bytes from the start) as a <code>long</code>. <code>rewind(fp)</code> is <code>fseek(fp, 0, SEEK_SET)</code>.</p>
<p>Record $k$ (counting from 0) of fixed-size records starts at byte $k \times \text{sizeof(record)}$. File size: <code>fseek(fp, 0, SEEK_END); size = ftell(fp);</code></p></div>
<svg viewBox="0 0 470 160" class="fig" role="img" aria-label="Binary file of 24-byte records at offsets 0, 24, 48, 72; SEEK_SET counts from the start, SEEK_CUR from the current position, SEEK_END from the end">
  <g font-size="12">
    <rect x="20" y="50" width="100" height="36" class="s-blue f-blue" stroke-width="1.5"/><rect x="120" y="50" width="100" height="36" class="s-amber f-amber" stroke-width="2"/><rect x="220" y="50" width="100" height="36" class="s-blue f-blue" stroke-width="1.5"/><rect x="320" y="50" width="100" height="36" class="s-blue f-blue" stroke-width="1.5"/>
    <text x="70" y="73" text-anchor="middle" class="t-blue">record 0</text><text x="170" y="73" text-anchor="middle" class="t-amber">record 1</text><text x="270" y="73" text-anchor="middle" class="t-blue">record 2</text><text x="370" y="73" text-anchor="middle" class="t-blue">record 3</text>
    <text x="20" y="102" class="t-mute">0</text><text x="120" y="102" class="t-mute">24</text><text x="220" y="102" class="t-mute">48</text><text x="320" y="102" class="t-mute">72</text><text x="420" y="102" class="t-mute">96 (end)</text>
    <path d="M20 30 Q70 10 120 44" class="s-green" stroke-width="2" fill="none"/><path d="M114 38 L121 47 L123 36 Z" class="d-green"/><text x="20" y="22" class="t-green">fseek(fp, 24, SEEK_SET)</text>
    <path d="M220 118 Q195 140 170 92" class="s-purple" stroke-width="2" fill="none"/><path d="M165 99 L170 90 L176 98 Z" class="d-purple"/><text x="225" y="134" class="t-purple">fseek(fp, -24, SEEK_CUR) from 48</text>
    <path d="M420 44 Q395 20 370 44" class="s-red" stroke-width="2" fill="none"/><text x="300" y="22" class="t-red">fseek(fp, -24, SEEK_END)</text>
    <text x="235" y="156" text-anchor="middle" class="t-acc">record k starts at k x sizeof(record)</text>
  </g>
</svg>

<div class="tw"><table>
<tr><th class="l">Text file</th><th class="l">Binary file</th></tr>
<tr><td class="l">Stores characters; readable in an editor</td><td class="l">Stores raw bytes, exactly as in memory</td></tr>
<tr><td class="l">Number 123456 takes 6 bytes (one per digit)</td><td class="l">An int always takes 4 bytes</td></tr>
<tr><td class="l">Newline may be translated (CR LF on Windows)</td><td class="l">No translation</td></tr>
<tr><td class="l">fprintf, fscanf, fgets, fputs, fgetc, fputc</td><td class="l">fread, fwrite</td></tr>
<tr><td class="l">Portable between machines</td><td class="l">Compact and fast; fseek to any record is easy</td></tr>
</table></div>
<div class="wex"><p class="lab">Worked example: the same int in a text file and a binary file</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int n = 123456;
    long t, b;
    FILE *ft = fopen("n.txt", "w"), *fb = fopen("n.bin", "wb");
    if (ft == NULL || fb == NULL) return 1;
    fprintf(ft, "%d", n);                  /* 6 characters '1' ... '6' */
    fwrite(&amp;n, sizeof n, 1, fb);           /* the 4 raw bytes of the int */
    t = ftell(ft);
    b = ftell(fb);
    fclose(ft);
    fclose(fb);
    printf("text: %ld bytes, binary: %ld bytes\n", t, b);
    return 0;
}</code></pre><pre><code>text: 6 bytes, binary: 4 bytes</code></pre>
<p>fprintf writes the six characters '1' to '6'; fwrite writes the four bytes of the int (0x40 0xE2 0x01 0x00 on x86). This is the clearest one-line proof of the text vs binary difference for an exam answer.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write three lines to a text file using fprintf, fputs and fputc, then read it back character by character and count characters, words and lines.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp = fopen("notes.txt", "w");
    int ch, chars = 0, lines = 0, words = 0, inword = 0;
    if (fp == NULL)
    {
        printf("Cannot open file\n");
        return 1;
    }
    fprintf(fp, "C was developed by %s\n", "Dennis Ritchie");
    fputs("at Bell Labs in 1972\n", fp);
    fputc('!', fp);
    fputc('\n', fp);
    fclose(fp);
    fp = fopen("notes.txt", "r");
    if (fp == NULL) return 1;
    while ((ch = fgetc(fp)) != EOF)
    {
        chars++;
        if (ch == '\n') lines++;
        if (ch == ' ' || ch == '\n' || ch == '\t')
            inword = 0;
        else if (!inword)
        {
            inword = 1;
            words++;
        }
    }
    fclose(fp);
    printf("Characters = %d, Words = %d, Lines = %d\n", chars, words, lines);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Line 1 "C was developed by Dennis Ritchie" has 33 characters plus newline: 34. Line 2 "at Bell Labs in 1972" has 20 plus newline: 21. Line 3 "!" plus newline: 2. Total 57.</li>
<li>Words: 6 + 5 + 1 = 12. Lines: 3 newlines.</li>
<li><code>ch</code> is an <code>int</code> so that EOF (-1) can be told apart from every valid character.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Characters = 57, Words = 12, Lines = 3</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Copy a text file line by line into another file, then display the copy with line numbers.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *src, *dst;
    char line[100];
    int n = 0;
    src = fopen("source.txt", "w");
    if (src == NULL) return 1;
    fputs("Line one\nLine two\nLine three\n", src);
    fclose(src);
    src = fopen("source.txt", "r");
    dst = fopen("copy.txt", "w");
    if (src == NULL || dst == NULL)
    {
        printf("File error\n");
        return 1;
    }
    while (fgets(line, sizeof(line), src) != NULL)
        fputs(line, dst);
    fclose(src);
    fclose(dst);
    dst = fopen("copy.txt", "r");
    if (dst == NULL) return 1;
    while (fgets(line, sizeof(line), dst) != NULL)
        printf("%d: %s", ++n, line);
    fclose(dst);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>fgets reads one line including its <code>'\n'</code> and returns NULL at end of file, which stops the loop.</li>
<li>fputs writes the line unchanged, so the copy is identical.</li>
<li>When displaying, <code>%s</code> already contains the newline, so the format has no <code>\n</code>.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>1: Line one
2: Line two
3: Line three</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Write three student records to a binary file with fwrite, read the second record directly with fseek, update its marks in place, then list all records.</p>
<pre><code>#include &lt;stdio.h&gt;
struct student
{
    int roll;
    char name[16];
    float marks;
};
int main(void)
{
    struct student s[3] = {{1, "Asha", 81.5f}, {2, "Ravi", 67.0f}, {3, "Meena", 90.25f}};
    struct student t;
    FILE *fp = fopen("students.dat", "wb+");
    if (fp == NULL) return 1;
    fwrite(s, sizeof(struct student), 3, fp);
    printf("Record size = %zu, file size = %ld\n", sizeof(struct student), ftell(fp));
    fseek(fp, 1 * (long)sizeof(struct student), SEEK_SET);
    fread(&amp;t, sizeof t, 1, fp);
    printf("Record 2: %d %s %.2f\n", t.roll, t.name, t.marks);
    t.marks = 70.0f;
    fseek(fp, -(long)sizeof t, SEEK_CUR);
    fwrite(&amp;t, sizeof t, 1, fp);
    rewind(fp);
    while (fread(&amp;t, sizeof t, 1, fp) == 1)
        printf("%d %-6s %.2f\n", t.roll, t.name, t.marks);
    fclose(fp);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Record size: $4 + 16 + 4 = 24$ bytes (no padding needed). Three records: the position after writing is 72.</li>
<li>Record 2 (index 1) starts at byte $1 \times 24 = 24$.</li>
<li>After fread, the position is 48; seeking $-24$ from the current position returns to the start of record 2, and fwrite overwrites it.</li>
<li>rewind goes to the start; fread returns 1 for each record and 0 at the end.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Record size = 24, file size = 72
Record 2: 2 Ravi 67.00
1 Asha   81.50
2 Ravi   70.00
3 Meena  90.25</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Use fseek and ftell to find a file's size, read its last 5 characters and jump to particular positions.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp = fopen("alpha.txt", "w");
    char last[6];
    int ch;
    if (fp == NULL) return 1;
    fputs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", fp);
    fclose(fp);
    fp = fopen("alpha.txt", "rb");
    if (fp == NULL) return 1;
    fseek(fp, 0, SEEK_END);
    printf("size = %ld bytes\n", ftell(fp));
    fseek(fp, -5, SEEK_END);
    fread(last, 1, 5, fp);
    last[5] = '\0';
    printf("last five = %s\n", last);
    fseek(fp, 10, SEEK_SET);
    ch = fgetc(fp);
    printf("byte 10 = %c\n", ch);
    fseek(fp, 3, SEEK_CUR);
    ch = fgetc(fp);
    printf("3 further = %c, now at %ld\n", ch, ftell(fp));
    rewind(fp);
    printf("after rewind = %c\n", fgetc(fp));
    fclose(fp);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>26 letters, no newline: size 26.</li>
<li>5 bytes before the end is position 21: V W X Y Z.</li>
<li>Position 10 is K (A is 0). Reading it moves to 11; 3 further is 14: O. After reading O the position is 15.</li>
<li>The file is reopened in binary mode, because byte offsets in fseek are only guaranteed for binary streams.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>size = 26 bytes
last five = VWXYZ
byte 10 = K
3 further = O, now at 15
after rewind = A</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides: the first file program)</p>
<p class="q">The slide opens <code>data.txt</code> in mode "w", writes "Hello File" with <code>fprintf</code> and closes it. Extend it to read the line back and show the output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp;
    char line[50];
    fp = fopen("data.txt", "w");
    if (fp == NULL) { printf("Cannot open file\n"); return 1; }
    fprintf(fp, "Hello File");
    fclose(fp);
    fp = fopen("data.txt", "r");      /* read it back */
    fgets(line, sizeof(line), fp);
    printf("data.txt contains: %s\n", line);
    fclose(fp);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>fopen("data.txt", "w")</code> creates the file (or empties an existing one) and returns a <code>FILE *</code>; always check it for NULL.</li>
<li><code>fprintf(fp, ...)</code> works like printf but writes to the file; <code>fclose</code> flushes the buffer and releases the file.</li>
<li>Re-open in mode "r" and read with <code>fgets</code>.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>data.txt contains: Hello File</code></pre></div>
<div class="box warn"><p class="t">Common mistakes</p><div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26, Q2 (10 marks)</p><p>A binary file inventory.dat holds 100 integer quantities (Product IDs 1 to 100). (a) Create and open it for reading and writing, (b) initialise all 100 quantities to 0, (c) enter quantities for 10 products using fseek to position (ProductID - 1), (d) analyse why random access beats sequential updates. FAT D2 April 2026 Q4 asks to compare text and binary files and open, read and close a binary file.</p></div>
<div class="wex"><p class="lab">Worked example 6: random-access updates in a binary file (CAT-2 style)</p>
<p class="q">Write the inventory program. Sample input: 10 lines of "ID quantity", including two invalid IDs and a repeated ID.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp = fopen("inventory.dat", "wb+");       /* (a) create; read + write */
    int zero = 0, id, qty, i;
    if (fp == NULL) { printf("Cannot open file\n"); return 1; }
    for (i = 0; i &lt; 100; i++)                       /* (b) 100 zero quantities */
        fwrite(&amp;zero, sizeof(int), 1, fp);
    printf("Enter product ID and quantity for 10 products:\n");
    for (i = 0; i &lt; 10; i++) {                      /* (c) random-access updates */
        scanf("%d %d", &amp;id, &amp;qty);
        if (id &lt; 1 || id &gt; 100) { printf("Invalid ID %d\n", id); continue; }
        fseek(fp, (long)(id - 1) * sizeof(int), SEEK_SET);
        fwrite(&amp;qty, sizeof(int), 1, fp);
    }
    printf("\nStocked products:\n");
    rewind(fp);
    for (i = 1; i &lt;= 100; i++) {
        fread(&amp;qty, sizeof(int), 1, fp);
        if (qty != 0) printf("Product %3d : %d\n", i, qty);
    }
    fseek(fp, 0, SEEK_END);
    printf("File size = %ld bytes\n", ftell(fp));
    fclose(fp);
    return 0;
}</code></pre>
<div class="steps">
<div class="st">"wb+" creates inventory.dat (erasing any old one) and allows both writing and reading.</div>
<div class="st">100 calls of fwrite store 100 zeros: the file is now 100 x 4 = 400 bytes.</div>
<div class="st">Input 5 40: fseek to (5 - 1) x 4 = 16 bytes from the start and overwrite one int with 40. Nothing else is read or rewritten.</div>
<div class="st">Input 0 9 and 101 3 are rejected (IDs must be 1 to 100), so the program never seeks outside the file.</div>
<div class="st">Input 5 55 later overwrites the same 4 bytes: product 5 ends at 55.</div>
<div class="st">rewind and read all 100 ints sequentially, printing only the non-zero ones; the size stays 400 bytes.</div>
</div>
<p>Input:</p><pre><code>5 40
12 15
100 7
0 9
33 120
5 55
2 18
77 60
101 3
50 25</code></pre>
<p class="ans">Output:</p><pre><code>Enter product ID and quantity for 10 products:
Invalid ID 0
Invalid ID 101

Stocked products:
Product   2 : 18
Product   5 : 55
Product  12 : 15
Product  33 : 120
Product  50 : 25
Product  77 : 60
Product 100 : 7
File size = 400 bytes</code></pre>
<p><b>(d) Why random access is better:</b> updating product k costs one seek and one 4-byte write, whatever k is. A sequential update would read and rewrite every record before it (on average 50 of 100), or copy the whole file to a temporary file. Fixed-size binary records are what make the offset (k - 1) x 4 computable; in a text file numbers have different lengths, so this is not possible.</p>
</div>
<div class="wex"><p class="lab">Worked example 7: write, append and read formatted records</p>
<p class="q">Create marks.txt with two records, append a third with mode "a", then read all of them with fscanf and print the average.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp;
    int roll, count = 0;
    char name[20];
    float m, sum = 0;
    fp = fopen("marks.txt", "w");                  /* create (or erase) */
    if (fp == NULL) return 1;
    fprintf(fp, "%d %s %.1f\n", 1, "Asha", 81.5);
    fprintf(fp, "%d %s %.1f\n", 2, "Ravi", 67.0);
    fclose(fp);
    fp = fopen("marks.txt", "a");                  /* add to the end, keep old data */
    if (fp == NULL) return 1;
    fprintf(fp, "%d %s %.1f\n", 3, "Meena", 90.0);
    fclose(fp);
    fp = fopen("marks.txt", "r");
    if (fp == NULL) return 1;
    while (fscanf(fp, "%d %19s %f", &amp;roll, name, &amp;m) == 3) {   /* test the return value */
        printf("%d %-6s %.1f\n", roll, name, m);
        sum += m;
        count++;
    }
    fclose(fp);
    printf("Records = %d, Average = %.2f\n", count, sum / count);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>"w" creates the file; "a" keeps the two lines and writes the third at the end.</li>
<li>The loop runs while fscanf returns 3 (all three items read); at end of file it returns EOF and the loop stops cleanly.</li>
<li>Average = (81.5 + 67 + 90) / 3 = 238.5 / 3 = 79.50.</li></ol>
<p class="ans">Output:</p><pre><code>1 Asha   81.5
2 Ravi   67.0
3 Meena  90.0
Records = 3, Average = 79.50</code></pre>
</div>
<div class="box danger"><p class="t">The feof() trap, demonstrated</p>
<p>The file holds 10, 20, 30. The loop below uses <code>while (!feof(fp))</code>:</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp = fopen("nums.txt", "w");
    int x, sum = 0, count = 0;
    if (fp == NULL) return 1;
    fprintf(fp, "10\n20\n30\n");
    fclose(fp);
    fp = fopen("nums.txt", "r");
    if (fp == NULL) return 1;
    while (!feof(fp)) {            /* WRONG loop condition */
        fscanf(fp, "%d", &amp;x);
        sum += x;
        count++;
    }
    fclose(fp);
    printf("count = %d, sum = %d\n", count, sum);
    return 0;
}</code></pre><pre><code>count = 4, sum = 90</code></pre>
<p>After 30 is read, the newline is still unread, so feof is false; the next fscanf fails and x still holds 30, which is counted again: 4 items and sum 90 instead of 3 and 60. Always loop on the read function's return value.</p></div>
<div class="tw"><table>
<tr><th>Need</th><th>Mode</th><th>Functions</th></tr>
<tr><td class="l">Create a report, overwrite old one</td><td class="y">"w"</td><td class="l">fprintf, fputs, fputc</td></tr>
<tr><td class="l">Add log lines, keep old ones</td><td class="g">"a"</td><td class="l">fprintf, fputs</td></tr>
<tr><td class="l">Read a text file</td><td class="b">"r"</td><td class="l">fscanf, fgets, fgetc</td></tr>
<tr><td class="l">Update records in place</td><td class="p">"rb+"</td><td class="l">fseek + fread / fwrite</td></tr>
<tr><td class="l">Create a binary file and read it back</td><td class="p">"wb+"</td><td class="l">fwrite, rewind, fread</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip: every file program</p>
<p>Four things earn the "correct file handling" marks: declare <code>FILE *fp</code>; check <code>fp == NULL</code> after fopen; use the right mode (state why); <code>fclose</code> every file. For binary files, show the <code>fread/fwrite</code> argument order: address, size of one item, number of items, file pointer.</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. A binary file holds 50 records of 32 bytes. Which fseek call positions at record 20 (counting from 1)? What does ftell return after reading it?</button><div hidden>
<p>Record 20 has index 19: <code>fseek(fp, 19 * 32L, SEEK_SET)</code>, i.e. byte 608. After one fread of 32 bytes, ftell gives 640.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. What is wrong with: FILE *fp = fopen("a.txt", "r"); char c; while ((c = fgetc(fp)) != EOF) putchar(c);</button><div hidden>
<p>Two faults: fp is not checked for NULL, and c is a char. fgetc returns an int; with plain char the value 255 may be confused with EOF (signed char) or EOF may never be detected (unsigned char, infinite loop). Declare <code>int c;</code>.</p></div></div>

<ul>
<li>Not checking whether fopen returned NULL.</li>
<li>Opening an existing file with "w" when you meant "a": the old data is erased.</li>
<li>Storing fgetc's result in a <code>char</code>: EOF cannot be detected reliably.</li>
<li><code>while (!feof(fp)) { fscanf(...); ... }</code>: feof becomes true only after a read fails, so the last record is processed twice. Test the return value of the read function instead.</li>
<li>Forgetting fclose (data may stay in the buffer and never reach the disk).</li>
<li>Switching between reading and writing on an "r+" or "w+" stream without an fseek or rewind in between.</li>
<li>Seeking to <code>id * sizeof(rec)</code> when IDs start at 1: the record for id is at <code>(id - 1) * sizeof(rec)</code>.</li>
<li>Giving fread/fwrite the arguments in the wrong order, or passing the variable instead of its address.</li>
<li>Opening a binary file in text mode ("r" instead of "rb") on Windows, where newline translation corrupts bytes.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Mode that erases an existing file</div><div class="bk">"w" (and "w+", "wb", "wb+").</div></div>
<div class="flip"><div class="fr">Mode that keeps the file and writes at the end</div><div class="bk">"a" (and "a+").</div></div>
<div class="flip"><div class="fr">fopen failure value</div><div class="bk">NULL.</div></div>
<div class="flip"><div class="fr">fread/fwrite argument order</div><div class="bk">(address, size of one item, count, fp); returns items transferred.</div></div>
<div class="flip"><div class="fr">Three origins for fseek</div><div class="bk">SEEK_SET (start), SEEK_CUR (current), SEEK_END (end).</div></div>
<div class="flip"><div class="fr">File size in bytes</div><div class="bk"><code>fseek(fp, 0, SEEK_END); ftell(fp);</code></div></div>
<div class="flip"><div class="fr">Text vs binary: 123456</div><div class="bk">Text: 6 bytes (characters). Binary: 4 bytes (the int).</div></div>
<div class="flip"><div class="fr">Why not while(!feof(fp))?</div><div class="bk">feof turns true only after a failed read, so the last item is processed twice.</div></div>
</div>`,
  quiz: [
    {q: String.raw`Which mode opens a file for writing at the end without erasing it, creating it if needed?`, o: [String.raw`"w"`, String.raw`"r+"`, String.raw`"a"`, String.raw`"r"`], a: 2, w: String.raw`Append mode keeps existing contents and adds data at the end.`},
    {q: String.raw`What does fopen return when it cannot open the file?`, o: [String.raw`0 bytes`, String.raw`EOF`, String.raw`NULL`, String.raw`-1`], a: 2, w: String.raw`fopen returns a NULL pointer on failure; always check it.`},
    {q: String.raw`Opening an existing file with mode "w":`, o: [String.raw`appends to it`, String.raw`erases its contents`, String.raw`fails with NULL`, String.raw`opens it read-only`], a: 1, w: String.raw`"w" truncates an existing file to zero length.`},
    {q: String.raw`Why should the result of fgetc be stored in an int?`, o: [String.raw`fgetc returns float`, String.raw`So that EOF (-1) can be distinguished from all 256 character values`, String.raw`Because char is too large`, String.raw`It does not matter`], a: 1, w: String.raw`An int can hold every unsigned char value plus the distinct value EOF.`},
    {q: String.raw`After <code>fseek(fp, 0, SEEK_END);</code>, what does <code>ftell(fp)</code> give?`, o: [String.raw`0`, String.raw`The size of the file in bytes`, String.raw`-1`, String.raw`The number of lines`], a: 1, w: String.raw`At the end, the position equals the number of bytes in the file.`},
    {q: String.raw`Which call is equivalent to <code>rewind(fp)</code> (apart from clearing the error flag)?`, o: [String.raw`fseek(fp, 0, SEEK_END)`, String.raw`fseek(fp, 0, SEEK_SET)`, String.raw`fseek(fp, -1, SEEK_CUR)`, String.raw`ftell(fp)`], a: 1, w: String.raw`rewind moves to offset 0 from the start.`},
    {q: String.raw`What does fread return?`, o: [String.raw`The number of bytes in the file`, String.raw`The number of complete items actually read`, String.raw`Always 1`, String.raw`A pointer to the data`], a: 1, w: String.raw`fread returns the count of items read; less than requested means end of file or error.`},
    {q: String.raw`How does "r+" differ from "w+"?`, o: [String.raw`r+ erases the file`, String.raw`r+ needs the file to exist and keeps its contents; w+ creates or erases it`, String.raw`They are identical`, String.raw`w+ is read-only`], a: 1, w: String.raw`Both allow reading and writing, but w+ truncates or creates while r+ fails if the file is missing.`},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp = fopen("nums.txt", "w");
    int x, sum = 0, count = 0;
    if (fp == NULL) return 1;
    fprintf(fp, "10\n20\n30\n");
    fclose(fp);
    fp = fopen("nums.txt", "r");
    if (fp == NULL) return 1;
    while (!feof(fp)) {            /* WRONG loop condition */
        fscanf(fp, "%d", &amp;x);
        sum += x;
        count++;
    }
    fclose(fp);
    printf("count = %d, sum = %d\n", count, sum);
    return 0;
}</code></pre>`, o: [String.raw`count = 4, sum = 90`, String.raw`count = 3, sum = 60`, String.raw`count = 3, sum = 90`, String.raw`count = 0, sum = 0`], a: 0, w: String.raw`After 30 is read, feof is still false (the newline has not been read). The fourth fscanf fails, x keeps 30, and it is added again: count 4, sum 90. That is why loops must test the read function's return value.`},
    {q: String.raw`In a binary file of int quantities for product IDs 1 to 100, where does product 37's quantity start?`, o: [String.raw`Byte 144`, String.raw`Byte 148`, String.raw`Byte 37`, String.raw`Byte 36`], a: 0, w: String.raw`Offset = (ID - 1) x sizeof(int) = 36 x 4 = 144. 148 forgets the -1; 37 and 36 forget to multiply by the record size.`},
    {q: String.raw`Which is the correct fwrite call to store an array <code>struct emp e[10]</code> in one go?`, o: [String.raw`<code>fwrite(e, sizeof(struct emp), 10, fp);</code>`, String.raw`<code>fwrite(fp, e, sizeof(struct emp), 10);</code>`, String.raw`<code>fwrite(&amp;e, 10, fp);</code>`, String.raw`<code>fwrite(e, 10, sizeof(struct emp));</code>`], a: 0, w: String.raw`The order is address, size of one item, number of items, FILE pointer. The file pointer comes last, and fwrite always takes four arguments.`},
    {q: String.raw`<code>fprintf(ft, "%d", 123456)</code> to a text file and <code>fwrite(&amp;n, sizeof n, 1, fb)</code> to a binary file write how many bytes?`, o: [String.raw`6 and 4`, String.raw`4 and 4`, String.raw`6 and 6`, String.raw`4 and 6`], a: 0, w: String.raw`The text file gets one character per digit (6); the binary file gets the int's raw 4 bytes.`},
    {q: String.raw`The loop <code>while (fscanf(fp, "%d %19s %f", &amp;r, name, &amp;m) == 3)</code> stops when:`, o: [String.raw`fscanf cannot read all three items, including at end of file`, String.raw`the file pointer becomes NULL`, String.raw`feof was true before the call`, String.raw`m becomes 0`], a: 0, w: String.raw`fscanf returns the number of items assigned, or EOF if input ends before the first one. Any value other than 3 (a short or failed read) ends the loop; fp never becomes NULL by reading.`},
    {q: String.raw`After <code>fp = fopen("log.txt", "a");</code> the program writes a line. Where does it go?`, o: [String.raw`At the end of the existing contents (the file is created if missing)`, String.raw`At the start, overwriting the first line`, String.raw`Nowhere: "a" is read-only`, String.raw`It replaces the whole file`], a: 0, w: String.raw`Append mode keeps existing data and every write goes to the end; the file is created if it does not exist. "w" would erase the file.`}
  ],
  exam: [
    {q: String.raw`Explain the various file opening modes in C. Describe the functions used for character, string, formatted and block I/O on files, with syntax. Write a program that writes n integers to a file and then reads them back to find their sum.`, m: 10, ans: String.raw`<p><b>Modes:</b> "r" read (file must exist), "w" write (creates or erases), "a" append (creates or adds at end), "r+" read/write (must exist), "w+" write/read (creates or erases), "a+" read/append; add "b" for binary (e.g. "rb", "wb+").</p>
<p><b>Functions:</b></p>
<ul>
<li><code>FILE *fopen(const char *name, const char *mode);</code> and <code>int fclose(FILE *fp);</code></li>
<li>Character: <code>int fgetc(FILE *fp);</code> <code>int fputc(int c, FILE *fp);</code></li>
<li>String: <code>char *fgets(char *s, int n, FILE *fp);</code> <code>int fputs(const char *s, FILE *fp);</code></li>
<li>Formatted: <code>fprintf(fp, format, ...)</code>, <code>fscanf(fp, format, ...)</code> (like printf/scanf with a file).</li>
<li>Block: <code>size_t fwrite(const void *p, size_t size, size_t n, FILE *fp);</code> <code>size_t fread(void *p, size_t size, size_t n, FILE *fp);</code></li>
<li>Positioning: <code>fseek</code>, <code>ftell</code>, <code>rewind</code>; status: <code>feof</code>.</li>
</ul>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp;
    int n, i, x, sum = 0;
    printf("Enter n and n integers:\n");
    scanf("%d", &amp;n);
    fp = fopen("numbers.txt", "w");
    if (fp == NULL) { printf("Cannot create file\n"); return 1; }
    for (i = 0; i &lt; n; i++)
    {
        scanf("%d", &amp;x);
        fprintf(fp, "%d\n", x);
    }
    fclose(fp);
    fp = fopen("numbers.txt", "r");
    if (fp == NULL) { printf("Cannot open file\n"); return 1; }
    while (fscanf(fp, "%d", &amp;x) == 1)
        sum += x;
    fclose(fp);
    printf("Sum read from file = %d\n", sum);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>5
12 7 30 -4 15</code></pre>
<p>Output:</p>
<pre><code>Enter n and n integers:
Sum read from file = 60</code></pre>`},
    {q: String.raw`Write a program to copy the contents of one text file to another character by character, and count the number of vowels copied.`, m: 10, ans: String.raw`<p>The program first creates a sample source file so that it can be run directly; in an exam you may assume the source file exists.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;
int main(void)
{
    FILE *in, *out;
    int ch, vowels = 0, count = 0;
    in = fopen("input.txt", "w");
    if (in == NULL) return 1;
    fputs("Programming in C\nis fun and useful\n", in);
    fclose(in);
    in = fopen("input.txt", "r");
    out = fopen("output.txt", "w");
    if (in == NULL || out == NULL)
    {
        printf("Error opening files\n");
        return 1;
    }
    while ((ch = fgetc(in)) != EOF)
    {
        fputc(ch, out);
        count++;
        switch (tolower(ch))
        {
            case 'a': case 'e': case 'i': case 'o': case 'u':
                vowels++;
        }
    }
    fclose(in);
    fclose(out);
    printf("%d characters copied, %d vowels\n", count, vowels);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>35 characters copied, 10 vowels</code></pre>
<p>Check: "Programming in C" is 16 characters plus the newline = 17, with vowels o, a, i, i = 4. "is fun and useful" is 17 characters plus the newline = 18, with vowels i, u, a, u, e, u = 6. Total 35 characters and 10 vowels. The <code>switch</code> with stacked case labels is a neat use of fall-through.</p>`},
    {q: String.raw`Write a program to store n employee records (id, name, salary) in a binary file and then read the file and display the employees earning more than 50000.`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
struct emp
{
    int id;
    char name[20];
    float salary;
};
int main(void)
{
    struct emp e;
    FILE *fp;
    int n, i, found = 0;
    fp = fopen("emp.dat", "wb");
    if (fp == NULL) return 1;
    printf("Enter n, then id name salary for each:\n");
    scanf("%d", &amp;n);
    for (i = 0; i &lt; n; i++)
    {
        scanf("%d %19s %f", &amp;e.id, e.name, &amp;e.salary);
        fwrite(&amp;e, sizeof e, 1, fp);
    }
    fclose(fp);
    fp = fopen("emp.dat", "rb");
    if (fp == NULL) return 1;
    printf("Employees earning more than 50000:\n");
    while (fread(&amp;e, sizeof e, 1, fp) == 1)
        if (e.salary &gt; 50000)
        {
            printf("%d %s %.2f\n", e.id, e.name, e.salary);
            found = 1;
        }
    if (!found)
        printf("None\n");
    fclose(fp);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>3
101 Kiran 62000
102 Anu 48000
103 Ravi 75000</code></pre>
<p>Output:</p>
<pre><code>Enter n, then id name salary for each:
Employees earning more than 50000:
101 Kiran 62000.00
103 Ravi 75000.00</code></pre>
<p>Each record is written as one block of <code>sizeof(struct emp)</code> = 28 bytes; reading stops when fread returns 0.</p>`},
    {q: String.raw`Explain random access in files using fseek, ftell and rewind with an example. Differentiate text and binary files.`, m: 5, ans: String.raw`<p><b>fseek(fp, offset, origin)</b>: moves the file position indicator by offset bytes from origin: SEEK_SET (0, beginning), SEEK_CUR (1, current), SEEK_END (2, end). Offset may be negative. Returns 0 on success.</p>
<p><b>ftell(fp)</b>: returns the current position in bytes from the beginning (long), or -1 on error.</p>
<p><b>rewind(fp)</b>: moves to the beginning and clears the error indicator.</p>
<p>Example: to read the 5th record of a binary file of struct student records: <code>fseek(fp, 4 * sizeof(struct student), SEEK_SET); fread(&amp;s, sizeof s, 1, fp);</code>. To find the size: <code>fseek(fp, 0, SEEK_END); size = ftell(fp);</code>.</p>
<p><b>Text vs binary:</b> text files store human-readable characters with possible newline translation and variable-length numbers (fprintf/fscanf, fgets/fputs); binary files store the exact memory bytes with no translation, fixed-size records, compact and fast, suited to fread/fwrite and fseek-based random access, but not readable in an editor or portable across different machine architectures.</p>`},
    {q: String.raw`FAT-style (asked in FAT D2 April 2026, Q4): Compare text files and binary files in C. Also demonstrate how to open, read and close a binary file with the necessary syntax and a suitable example.`, m: 10, ans: String.raw`<div class="tw"><table>
<tr><th class="l">Text file</th><th class="l">Binary file</th></tr>
<tr><td class="l">Data stored as readable characters (the number 52000 is 5 characters)</td><td class="l">Data stored as raw bytes, exactly as in memory (an int is always 4 bytes)</td></tr>
<tr><td class="l">Opened with "r", "w", "a" (and +)</td><td class="l">Opened with "rb", "wb", "ab" (and +)</td></tr>
<tr><td class="l">fprintf, fscanf, fputs, fgets, fputc, fgetc</td><td class="l">fwrite, fread (block I/O)</td></tr>
<tr><td class="l">Newline may be translated (\n to \r\n on Windows)</td><td class="l">No translation</td></tr>
<tr><td class="l">Human-readable, portable, larger, slower to parse</td><td class="l">Compact and fast; records have fixed size, so fseek to record k is easy; not human-readable</td></tr>
</table></div>
<p><b>Syntax:</b> <code>FILE *fp = fopen("emp.dat", "rb");</code>, <code>size_t n = fread(&amp;rec, sizeof(rec), 1, fp);</code> (returns the number of records read), <code>fwrite(&amp;rec, sizeof(rec), 1, fp);</code>, <code>fseek(fp, offset, SEEK_SET);</code>, <code>fclose(fp);</code>.</p><pre><code>#include &lt;stdio.h&gt;
struct Emp {
    int id;
    char name[20];
    float salary;
};
int main(void)
{
    struct Emp out[3] = {{101, "Anu", 45000}, {102, "Bala", 52000.5f}, {103, "Chitra", 61000}};
    struct Emp e;
    FILE *fp;
    fp = fopen("emp.dat", "wb");                 /* b = binary mode */
    if (fp == NULL) { printf("Cannot open file\n"); return 1; }
    fwrite(out, sizeof(struct Emp), 3, fp);      /* raw bytes of 3 records */
    fclose(fp);

    fp = fopen("emp.dat", "rb");
    if (fp == NULL) { printf("Cannot open file\n"); return 1; }
    while (fread(&amp;e, sizeof(struct Emp), 1, fp) == 1)
        printf("%d %-7s %.2f\n", e.id, e.name, e.salary);
    fseek(fp, 1 * sizeof(struct Emp), SEEK_SET);  /* jump to record 2 */
    fread(&amp;e, sizeof(struct Emp), 1, fp);
    printf("Record 2 via fseek: %s\n", e.name);
    fseek(fp, 0, SEEK_END);
    printf("File size = %ld bytes (3 x %zu)\n", ftell(fp), sizeof(struct Emp));
    fclose(fp);
    return 0;
}</code></pre><pre><code>101 Anu     45000.00
102 Bala    52000.50
103 Chitra  61000.00
Record 2 via fseek: Bala
File size = 84 bytes (3 x 28)</code></pre><p>The file is exactly $3 \times 28 = 84$ bytes because each record is written as its in-memory image (4 + 20 + 4 bytes).</p>`},
    {q: String.raw`Asked in CAT-2 D2 2025-26, Q2. A binary file inventory.dat stores 100 integer quantities for Product IDs 1 to 100. Write a C program to (a) create and open the file for reading and writing, (b) initialise all 100 quantities to zero, (c) enter quantities for 10 products using fseek to jump to position (ProductID - 1), and (d) analyse why random access is better than sequential updating here. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp = fopen("inventory.dat", "wb+");       /* (a) create; read + write */
    int zero = 0, id, qty, i;
    if (fp == NULL) { printf("Cannot open file\n"); return 1; }
    for (i = 0; i &lt; 100; i++)                       /* (b) 100 zero quantities */
        fwrite(&amp;zero, sizeof(int), 1, fp);
    printf("Enter product ID and quantity for 10 products:\n");
    for (i = 0; i &lt; 10; i++) {                      /* (c) random-access updates */
        scanf("%d %d", &amp;id, &amp;qty);
        if (id &lt; 1 || id &gt; 100) { printf("Invalid ID %d\n", id); continue; }
        fseek(fp, (long)(id - 1) * sizeof(int), SEEK_SET);
        fwrite(&amp;qty, sizeof(int), 1, fp);
    }
    printf("\nStocked products:\n");
    rewind(fp);
    for (i = 1; i &lt;= 100; i++) {
        fread(&amp;qty, sizeof(int), 1, fp);
        if (qty != 0) printf("Product %3d : %d\n", i, qty);
    }
    fseek(fp, 0, SEEK_END);
    printf("File size = %ld bytes\n", ftell(fp));
    fclose(fp);
    return 0;
}</code></pre>
<p>Sample input:</p><pre><code>5 40
12 15
100 7
0 9
33 120
5 55
2 18
77 60
101 3
50 25</code></pre><pre><code>Enter product ID and quantity for 10 products:
Invalid ID 0
Invalid ID 101

Stocked products:
Product   2 : 18
Product   5 : 55
Product  12 : 15
Product  33 : 120
Product  50 : 25
Product  77 : 60
Product 100 : 7
File size = 400 bytes</code></pre>
<p><b>(d) Analysis.</b> Each update is one fseek to <code>(id - 1) * sizeof(int)</code> plus one 4-byte fwrite: constant time, independent of the product's position, and no other record is touched. Sequential updating would read (and possibly rewrite) all earlier records, or copy the whole file, which grows with the file size. Random access works because every record has the same size in a binary file.</p>
<p>Marking: (a) "wb+" with NULL check (2), (b) initialisation loop (2), (c) fseek with correct offset and fwrite, ID validation (3), (d) analysis (3).</p>`},
    {q: String.raw`Write a program that creates a text file of student records (roll, name, marks), appends one more record, then reads all records with fscanf and prints them with the average. Explain the modes used. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp;
    int roll, count = 0;
    char name[20];
    float m, sum = 0;
    fp = fopen("marks.txt", "w");                  /* create (or erase) */
    if (fp == NULL) return 1;
    fprintf(fp, "%d %s %.1f\n", 1, "Asha", 81.5);
    fprintf(fp, "%d %s %.1f\n", 2, "Ravi", 67.0);
    fclose(fp);
    fp = fopen("marks.txt", "a");                  /* add to the end, keep old data */
    if (fp == NULL) return 1;
    fprintf(fp, "%d %s %.1f\n", 3, "Meena", 90.0);
    fclose(fp);
    fp = fopen("marks.txt", "r");
    if (fp == NULL) return 1;
    while (fscanf(fp, "%d %19s %f", &amp;roll, name, &amp;m) == 3) {   /* test the return value */
        printf("%d %-6s %.1f\n", roll, name, m);
        sum += m;
        count++;
    }
    fclose(fp);
    printf("Records = %d, Average = %.2f\n", count, sum / count);
    return 0;
}</code></pre><pre><code>1 Asha   81.5
2 Ravi   67.0
3 Meena  90.0
Records = 3, Average = 79.50</code></pre>
<p>"w" creates the file (erasing old contents) for the first two records; "a" opens it for appending, so the third record goes to the end without disturbing the rest; "r" opens it for reading. The read loop tests fscanf's return value (3 items) instead of feof, so no record is processed twice.</p>
<p>Marking: fopen with modes and NULL checks (3), fprintf writes (2), fscanf loop with correct termination (3), average and output (2).</p>`},
    {q: String.raw`Explain, with a program and its output, why <code>while (!feof(fp))</code> is a wrong way to read a file. (5 marks)`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    FILE *fp = fopen("nums.txt", "w");
    int x, sum = 0, count = 0;
    if (fp == NULL) return 1;
    fprintf(fp, "10\n20\n30\n");
    fclose(fp);
    fp = fopen("nums.txt", "r");
    if (fp == NULL) return 1;
    while (!feof(fp)) {            /* WRONG loop condition */
        fscanf(fp, "%d", &amp;x);
        sum += x;
        count++;
    }
    fclose(fp);
    printf("count = %d, sum = %d\n", count, sum);
    return 0;
}</code></pre><pre><code>count = 4, sum = 90</code></pre>
<p>feof only reports end of file <b>after</b> a read has tried to go past it. After 30 is read the trailing newline remains, so feof is still false; the next fscanf fails, leaves x = 30, and the loop body counts it again (count 4, sum 90 instead of 3 and 60). Correct form: <code>while (fscanf(fp, "%d", &amp;x) == 1) { ... }</code>.</p>`}
  ]
});

COURSE.lessons.push({
  id: "m2-9",
  mod: 2,
  title: "Command-line arguments",
  min: 25,
  hy: true,
  html: String.raw`
<p class="lead">Command-line arguments let the user pass information to <code>main</code> when starting the program, for example <code>./copy a.txt b.txt</code>, instead of typing it after the program starts. They arrive as an array of strings.</p>

<h2>1. argc and argv</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Command-line arguments</b>: words typed after the program name when it is started; the operating system passes them to <code>main</code>.</li>
<li><b>argc</b>: argument count, an <code>int</code>. <b>argv</b>: argument vector, an array of <code>char *</code> (each element points to one argument string).</li>
<li><b>atoi / atof / strtol</b> (stdlib.h): convert a numeric string to int / double / long; strtol also reports where the number ended, so it can detect bad input.</li></ul></div>
<div class="box formula"><p class="t">Signature</p>
<pre><code>int main(int argc, char *argv[])     /* or: char **argv */</code></pre>
<ul>
<li><code>argc</code> (argument count): number of words on the command line, <b>including the program name</b>, so argc is at least 1.</li>
<li><code>argv</code> (argument vector): array of pointers to strings. <code>argv[0]</code> is the program name, <code>argv[1]</code> to <code>argv[argc-1]</code> are the arguments, and <code>argv[argc]</code> is NULL.</li>
<li>Every argument is a <b>string</b>. Convert numbers with <code>atoi</code> (int), <code>atof</code> (double) or <code>strtol</code> from stdlib.h.</li>
<li>Arguments are separated by spaces; use quotes for an argument containing spaces: <code>./prog "VIT Vellore"</code>.</li>
</ul></div>
<svg viewBox="0 0 440 140" class="fig" role="img" aria-label="argv array of five slots: four pointers to the strings ./prog, hello, VIT, 2026, then NULL; argc is 4">
  <g font-size="12">
    <rect x="70" y="10" width="60" height="22" class="s-blue f-blue"/><rect x="70" y="32" width="60" height="22" class="s-blue f-blue"/><rect x="70" y="54" width="60" height="22" class="s-blue f-blue"/><rect x="70" y="76" width="60" height="22" class="s-blue f-blue"/><rect x="70" y="98" width="60" height="22" class="s-red f-red"/>
    <path d="M110 21 H182 M110 43 H182 M110 65 H182 M110 87 H182" class="s-gray" stroke-width="1.5"/>
    <path d="M176 16 L184 21 L176 26 Z M176 38 L184 43 L176 48 Z M176 60 L184 65 L176 70 Z M176 82 L184 87 L176 92 Z" class="d-gray"/>
    <text x="10" y="25" class="t-blue">argv[0]</text><text x="10" y="47" class="t-blue">argv[1]</text><text x="10" y="69" class="t-blue">argv[2]</text><text x="10" y="91" class="t-blue">argv[3]</text><text x="10" y="113" class="t-red">argv[4]</text>
    <text x="100" y="113" text-anchor="middle" class="t-red">NULL</text>
    <rect x="188" y="12" width="70" height="20" rx="4" class="s-gray f-gray"/><text x="194" y="26" class="t-mute">"./prog"</text>
    <rect x="188" y="34" width="70" height="20" rx="4" class="s-green f-green"/><text x="194" y="48" class="t-green">"hello"</text>
    <rect x="188" y="56" width="70" height="20" rx="4" class="s-green f-green"/><text x="194" y="70" class="t-green">"VIT"</text>
    <rect x="188" y="78" width="70" height="20" rx="4" class="s-amber f-amber"/><text x="194" y="92" class="t-amber">"2026"</text>
    <text x="266" y="92" class="t-amber">a string, not a number</text>
    <text x="266" y="118" class="t-acc">argc = 4 (program name included)</text>
  </g>
</svg>
<p>Compile and run from a terminal:</p>
<pre><code>gcc args.c -o prog
./prog hello VIT 2026</code></pre>
<svg viewBox="0 0 460 130" class="fig" role="img" aria-label="argv points to argv[0]; argv[1] points to the characters h e l l o and a null; argv[1][1] is e; *(argv+2) is the string VIT">
  <g font-size="12">
    <rect x="20" y="20" width="60" height="26" rx="5" class="s-purple f-purple"/><text x="50" y="38" text-anchor="middle" class="t-purple">argv</text>
    <path d="M80 33 H118" class="s-purple" stroke-width="2"/><path d="M112 28 L120 33 L112 38 Z" class="d-purple"/>
    <rect x="122" y="20" width="70" height="26" class="s-blue f-blue"/><rect x="122" y="46" width="70" height="26" class="s-blue f-blue" stroke-width="2"/><rect x="122" y="72" width="70" height="26" class="s-blue f-blue"/>
    <text x="157" y="38" text-anchor="middle" class="t-blue">argv[0]</text><text x="157" y="64" text-anchor="middle" class="t-blue">argv[1]</text><text x="157" y="90" text-anchor="middle" class="t-blue">argv[2]</text>
    <path d="M192 59 H226" class="s-blue" stroke-width="2"/><path d="M220 54 L228 59 L220 64 Z" class="d-blue"/>
    <rect x="230" y="46" width="30" height="26" class="s-green f-green"/><rect x="260" y="46" width="30" height="26" class="s-amber f-amber" stroke-width="2"/><rect x="290" y="46" width="30" height="26" class="s-green f-green"/><rect x="320" y="46" width="30" height="26" class="s-green f-green"/><rect x="350" y="46" width="30" height="26" class="s-green f-green"/><rect x="380" y="46" width="30" height="26" class="s-gray f-gray"/>
    <text x="245" y="64" text-anchor="middle" class="t-green">h</text><text x="275" y="64" text-anchor="middle" class="t-amber">e</text><text x="305" y="64" text-anchor="middle" class="t-green">l</text><text x="335" y="64" text-anchor="middle" class="t-green">l</text><text x="365" y="64" text-anchor="middle" class="t-green">o</text><text x="395" y="64" text-anchor="middle" class="t-mute">\0</text>
    <text x="275" y="38" text-anchor="middle" class="t-amber">argv[1][1]</text>
    <text x="20" y="122" class="t-acc">argv[i] is a string (char *);  argv[i][j] is one char;  *(argv + i) == argv[i]</text>
  </g>
</svg>
<div class="tw"><table>
<tr><th>Expression</th><th>Type</th><th>Value for <code>./prog hello VIT 2026</code></th></tr>
<tr><td><code>argc</code></td><td>int</td><td class="b">4</td></tr>
<tr><td><code>argv[1]</code></td><td>char *</td><td class="g">"hello"</td></tr>
<tr><td><code>argv[1][1]</code>, <code>*(argv[1] + 1)</code></td><td>char</td><td class="y">'e'</td></tr>
<tr><td><code>**argv</code></td><td>char</td><td class="y">'.' (first char of "./prog")</td></tr>
<tr><td><code>atoi(argv[3])</code></td><td>int</td><td class="p">2026</td></tr>
<tr><td><code>argv[argc]</code></td><td>char *</td><td class="r">NULL</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Print the argument count and every argument.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(int argc, char *argv[])
{
    int i;
    printf("argc = %d\n", argc);
    for (i = 0; i &lt; argc; i++)
        printf("argv[%d] = %s\n", i, argv[i]);
    return 0;
}</code></pre>
<p>Run as:</p>
<pre><code>./prog hello VIT 2026</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Four words, including the program name: argc = 4.</li>
<li>argv[0] is the name used to start the program.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>argc = 4
argv[0] = ./prog
argv[1] = hello
argv[2] = VIT
argv[3] = 2026</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Add all numbers given on the command line (they may have decimals).</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(int argc, char *argv[])
{
    int i;
    double sum = 0;
    if (argc &lt; 2)
    {
        printf("Usage: %s num1 num2 ...\n", argv[0]);
        return 1;
    }
    for (i = 1; i &lt; argc; i++)
        sum += atof(argv[i]);
    printf("Sum of %d numbers = %.2f\n", argc - 1, sum);
    return 0;
}</code></pre>
<p>Run as:</p>
<pre><code>./prog 10 20 30.5</code></pre>
<p class="sol">Solution</p>
<ol>
<li>The loop starts at 1 to skip the program name.</li>
<li><code>atof("30.5")</code> converts the string to 30.5. Adding the strings themselves would be meaningless.</li>
<li>$10 + 20 + 30.5 = 60.5$.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Sum of 3 numbers = 60.50</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A command-line calculator: <code>./prog 12 mul 5</code>. Words are used for the operator because the shell expands <code>*</code> into file names.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;
int main(int argc, char *argv[])
{
    int a, b;
    if (argc != 4)
    {
        printf("Usage: %s num add|sub|mul|div num\n", argv[0]);
        return 1;
    }
    a = atoi(argv[1]);
    b = atoi(argv[3]);
    if (strcmp(argv[2], "add") == 0)      printf("%d\n", a + b);
    else if (strcmp(argv[2], "sub") == 0) printf("%d\n", a - b);
    else if (strcmp(argv[2], "mul") == 0) printf("%d\n", a * b);
    else if (strcmp(argv[2], "div") == 0 &amp;&amp; b != 0) printf("%d\n", a / b);
    else printf("Invalid operation\n");
    printf("first character of the operator: %c\n", argv[2][0]);
    return 0;
}</code></pre>
<p>Run as:</p>
<pre><code>./prog 12 mul 5</code></pre>
<p class="sol">Solution</p>
<ol>
<li>argc must be exactly 4 (program, number, operator, number).</li>
<li>Strings are compared with strcmp, never with <code>==</code>.</li>
<li><code>argv[2][0]</code> is the first character of the third string, 'm'.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>60
first character of the operator: m</code></pre>
</div>

<div class="box warn"><p class="t">Common mistakes</p><div class="box exam"><p class="t">Exam pointer</p><p>Command-line arguments are in the Module 2 syllabus but did not appear in the supplied 2025-26 CAT/FAT papers. Expect them as a short program (5 marks) or inside a file program (file names from argv), as in the exam questions below.</p></div>
<div class="wex"><p class="lab">Worked example 4: largest integer with input validation</p>
<p class="q">Find the largest integer among the arguments; skip anything that is not a whole number. Run as <code>./prog 7 -3 x19 19 4</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(int argc, char *argv[])
{
    long max = 0, v;
    char *end;
    int i, found = 0;
    if (argc &lt; 2) {
        printf("Usage: %s n1 n2 ...\n", argv[0]);
        return 1;
    }
    for (i = 1; i &lt; argc; i++) {
        v = strtol(argv[i], &amp;end, 10);       /* end points after the digits */
        if (*end != '\0') {                  /* something that is not a number */
            printf("'%s' is not an integer, skipped\n", argv[i]);
            continue;
        }
        if (!found || v &gt; max) max = v;
        found = 1;
    }
    if (found) printf("Largest = %ld\n", max);
    else printf("No valid integers\n");
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li><code>strtol(argv[i], &amp;end, 10)</code> converts the leading digits and sets end to the first character it could not use. If that is not the terminating '\0', the argument was not a pure integer ("x19" stops at 'x').</li>
<li>The flag <code>found</code> lets the first valid number initialise max, so negative inputs work.</li>
<li>Valid values 7, -3, 19, 4: largest 19.</li></ol>
<p class="ans">Output:</p><pre><code>'x19' is not an integer, skipped
Largest = 19</code></pre>
</div>
<div class="wex"><p class="lab">Worked example 5: walking argv with pointer arithmetic</p>
<p class="q">Predict the output for <code>./prog one two three</code>. Click through.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(int argc, char **argv)
{
    printf("%c\n", **argv);              /* first char of the program name */
    while (--argc &gt; 0)                   /* argc counts down: 3, 2, 1 */
        printf("%s ", *++argv);          /* move to the next string first */
    printf("\n%c%c\n", argv[0][0], *(*argv + 1));
    return 0;
}</code></pre>
<div class="steps">
<div class="st">argc = 4. <code>**argv</code> is the first character of "./prog": '.'.</div>
<div class="st"><code>--argc</code> gives 3 (true): <code>*++argv</code> moves argv to argv[1] first, prints "one".</div>
<div class="st">argc 2: argv moves to the old argv[2], prints "two". argc 1: prints "three".</div>
<div class="st"><code>--argc</code> gives 0: loop ends. argv now points at the slot holding "three".</div>
<div class="st"><code>argv[0][0]</code> is 't' and <code>*(*argv + 1)</code> is the second character 'h'.</div>
</div>
<p class="ans">Output:</p><pre><code>.
one two three 
th</code></pre>
</div>
<div class="box tip"><p class="t">Exam tip: the three checks</p>
<p>Every command-line program should (1) check <code>argc</code> and print a usage line with <code>argv[0]</code> if it is wrong, (2) convert numbers with <code>atoi</code>/<code>atof</code>/<code>strtol</code>, never use the string directly, (3) compare words with <code>strcmp</code>. Show the command you ran and its output; the "run as" line is part of the answer.</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. What do atoi and atof return for "12abc", "abc", "3.9" and "-45"?</button><div hidden>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(int argc, char *argv[])
{
    for (int i = 1; i &lt; argc; i++)
        printf("%-6s atoi=%d atof=%.1f\n", argv[i], atoi(argv[i]), atof(argv[i]));
    return 0;
}</code></pre><p>Run as <code>./prog 12abc abc 3.9 -45</code>:</p><pre><code>12abc  atoi=12 atof=12.0
abc    atoi=0 atof=0.0
3.9    atoi=3 atof=3.9
-45    atoi=-45 atof=-45.0</code></pre>
<p>They convert the leading numeric part and silently return 0 when there is none, so "abc" and "0" look the same. That is why strtol is used for validation.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. Print the arguments in reverse order (without the program name) and count their characters, for ./prog VIT is great.</button><div hidden>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main(int argc, char *argv[])
{
    size_t total = 0;
    for (int i = argc - 1; i &gt;= 1; i--) {
        printf("%s ", argv[i]);
        total += strlen(argv[i]);
    }
    printf("\nCharacters = %zu\n", total);
    return 0;
}</code></pre><pre><code>great is VIT 
Characters = 10</code></pre>
<p>3 + 2 + 5 = 10 characters.</p></div></div>

<ul>
<li>Forgetting that argv[0] is the program name, so the first user argument is argv[1] and the count of user arguments is <code>argc - 1</code>.</li>
<li>Using <code>argv[1]</code> without first checking <code>argc &gt;= 2</code> (reads NULL and crashes).</li>
<li>Treating <code>argv[1]</code> as a number: <code>argv[1] + 5</code> is pointer arithmetic, not addition. Use atoi.</li>
<li>Comparing strings with <code>==</code> instead of strcmp.</li>
<li>Typing <code>*</code> unquoted on the command line: the shell replaces it with file names.</li>
<li>Using atoi to validate input: it returns 0 for "abc", the same as for "0".</li>
<li>Declaring <code>main(int argc, char argv[])</code>: argv must be <code>char *argv[]</code> or <code>char **argv</code>.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Full signature of main with arguments</div><div class="bk"><code>int main(int argc, char *argv[])</code> (or <code>char **argv</code>).</div></div>
<div class="flip"><div class="fr">argc for <code>./a.out x y z</code></div><div class="bk">4: the program name counts.</div></div>
<div class="flip"><div class="fr">argv[0]?</div><div class="bk">The program name as typed.</div></div>
<div class="flip"><div class="fr">argv[argc]?</div><div class="bk">NULL.</div></div>
<div class="flip"><div class="fr">Number from an argument</div><div class="bk"><code>atoi(argv[1])</code>, <code>atof</code>, or <code>strtol</code> with error check.</div></div>
<div class="flip"><div class="fr">Second character of the first argument</div><div class="bk"><code>argv[1][1]</code>.</div></div>
<div class="flip"><div class="fr">Compare an argument with "add"</div><div class="bk"><code>strcmp(argv[2], "add") == 0</code>.</div></div>
<div class="flip"><div class="fr">Pass an argument containing spaces</div><div class="bk">Quote it: <code>./prog "VIT Vellore"</code>.</div></div>
</div>`,
  quiz: [
    {q: String.raw`What does <code>argv[0]</code> contain?`, o: [String.raw`The first user argument`, String.raw`The program name`, String.raw`The number of arguments`, String.raw`NULL`], a: 1, w: String.raw`argv[0] holds the name used to run the program; user arguments start at argv[1].`},
    {q: String.raw`For the command <code>./a.out x y</code>, what is argc?`, o: [String.raw`2`, String.raw`3`, String.raw`1`, String.raw`4`], a: 1, w: String.raw`Three words including the program name.`},
    {q: String.raw`What is the type of argv in <code>int main(int argc, char *argv[])</code>?`, o: [String.raw`A string`, String.raw`An array of pointers to char`, String.raw`A pointer to int`, String.raw`A 2-D int array`], a: 1, w: String.raw`argv is an array of char pointers, each pointing to one argument string.`},
    {q: String.raw`What is the value of <code>argv[argc]</code>?`, o: [String.raw`The last argument`, String.raw`The program name`, String.raw`NULL`, String.raw`Undefined garbage`], a: 2, w: String.raw`The standard guarantees argv[argc] is a null pointer.`},
    {q: String.raw`A user runs <code>./prog 25</code>. How do you get the integer 25?`, o: [String.raw`int n = argv[1];`, String.raw`int n = *argv[1];`, String.raw`int n = atoi(argv[1]);`, String.raw`int n = argc;`], a: 2, w: String.raw`Arguments are strings; atoi converts "25" to 25. *argv[1] is just the character 2.`},
    {q: String.raw`The program below is run as <code>./prog VIT CAT</code>. What does it print?<pre><code>#include &lt;stdio.h&gt;
int main(int argc, char *argv[])
{
    printf("%c%c %d", argv[1][1], argv[2][0], argc);
    return 0;
}</code></pre>`, o: [String.raw`VC 3`, String.raw`IC 3`, String.raw`IC 2`, String.raw`IA 3`], a: 1, w: String.raw`argv[1] is "VIT", its index 1 is I; argv[2][0] is C; argc is 3.`},
    {q: String.raw`Run as <code>./prog one two three</code>, what is printed on the last line?<pre><code>#include &lt;stdio.h&gt;
int main(int argc, char **argv)
{
    printf("%c\n", **argv);              /* first char of the program name */
    while (--argc &gt; 0)                   /* argc counts down: 3, 2, 1 */
        printf("%s ", *++argv);          /* move to the next string first */
    printf("\n%c%c\n", argv[0][0], *(*argv + 1));
    return 0;
}</code></pre>`, o: [String.raw`th`, String.raw`on`, String.raw`tw`, String.raw`.p`], a: 0, w: String.raw`After the loop argv has been advanced three times and points at "three", so argv[0][0] is 't' and *(*argv + 1) is 'h'. "on" or "tw" would need argv to stop earlier; ".p" is the program name.`},
    {q: String.raw`What does <code>atoi("12abc")</code> return?`, o: [String.raw`12`, String.raw`0`, String.raw`An error code`, String.raw`Undefined`], a: 0, w: String.raw`atoi converts the leading digits and stops at the first non-digit, so it returns 12 with no error indication. It returns 0 only when there are no leading digits.`},
    {q: String.raw`Why is <code>argv[1] + 5</code> not "the first argument plus five"?`, o: [String.raw`argv[1] is a char pointer, so this is pointer arithmetic: the address 5 characters further`, String.raw`It is a compile error`, String.raw`It concatenates "5"`, String.raw`It adds 5 to the number correctly`], a: 0, w: String.raw`Arguments are strings. Adding an int to a char * moves the pointer; convert first with atoi(argv[1]) + 5.`},
    {q: String.raw`Which check must come before using <code>argv[2]</code>?`, o: [String.raw`<code>argc &gt;= 3</code>`, String.raw`<code>argc &gt;= 2</code>`, String.raw`<code>argv[2] != 0</code> only`, String.raw`<code>argc == 2</code>`], a: 0, w: String.raw`argv[2] exists as an argument only when argc is at least 3 (program name + 2 arguments). With argc 2, argv[2] is NULL and using it as a string crashes.`},
    {q: String.raw`Run as <code>./prog 5 7</code>: <code>printf("%d", atoi(argv[1]) * atoi(argv[2]) + argc);</code> prints:`, o: [String.raw`38`, String.raw`35`, String.raw`37`, String.raw`12`], a: 0, w: String.raw`5 x 7 = 35, plus argc = 3 (program name and two arguments): 38. 37 uses argc = 2; 12 adds instead of multiplying.`},
    {q: String.raw`What is the type of <code>argv[1][0]</code>?`, o: [String.raw`char`, String.raw`char *`, String.raw`char **`, String.raw`int`], a: 0, w: String.raw`argv is char **, argv[1] is char *, and indexing that once more gives one char.`},
    {q: String.raw`Which is NOT a valid way to declare main to receive arguments?`, o: [String.raw`<code>int main(int argc, char argv[])</code>`, String.raw`<code>int main(int argc, char *argv[])</code>`, String.raw`<code>int main(int argc, char **argv)</code>`, String.raw`<code>int main(int n, char *v[])</code>`], a: 0, w: String.raw`argv must be an array of strings (char * each). <code>char argv[]</code> is a single string. Parameter names are free, so n and v are fine.`}
  ],
  exam: [
    {q: String.raw`What are command-line arguments? Explain argc and argv with a diagram. Write a program that finds the largest of the integers passed on the command line, with proper error checking.`, m: 10, ans: String.raw`<p><b>Command-line arguments</b> are values typed after the program name when it is run from a terminal. The operating system passes them to <code>main(int argc, char *argv[])</code>: <code>argc</code> is the count of words including the program name, <code>argv</code> is an array of pointers to the argument strings, with <code>argv[0]</code> the program name and <code>argv[argc]</code> equal to NULL. (Draw the argv array of pointers pointing to the strings.) All arguments are strings and must be converted with atoi/atof.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(int argc, char *argv[])
{
    int i, max, v;
    if (argc &lt; 2)
    {
        printf("Usage: %s n1 n2 ...\n", argv[0]);
        return 1;
    }
    max = atoi(argv[1]);
    for (i = 2; i &lt; argc; i++)
    {
        v = atoi(argv[i]);
        if (v &gt; max)
            max = v;
    }
    printf("Largest of %d numbers = %d\n", argc - 1, max);
    return 0;
}</code></pre>
<p>Run as:</p>
<pre><code>./prog 45 12 89 7</code></pre>
<p>Output:</p>
<pre><code>Largest of 4 numbers = 89</code></pre>`},
    {q: String.raw`Write a program that copies one file to another, where both file names are given as command-line arguments. Handle all error cases.`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main(int argc, char *argv[])
{
    FILE *src, *dst;
    int ch;
    long count = 0;
    if (argc != 3)
    {
        printf("Usage: %s source destination\n", argv[0]);
        return 1;
    }
    src = fopen(argv[1], "r");
    if (src == NULL)
    {
        printf("Cannot open %s\n", argv[1]);
        return 1;
    }
    dst = fopen(argv[2], "w");
    if (dst == NULL)
    {
        printf("Cannot create %s\n", argv[2]);
        fclose(src);
        return 1;
    }
    while ((ch = fgetc(src)) != EOF)
    {
        fputc(ch, dst);
        count++;
    }
    fclose(src);
    fclose(dst);
    printf("%ld bytes copied from %s to %s\n", count, argv[1], argv[2]);
    return 0;
}</code></pre>
<p>Sample session (a.txt holds the 12 characters "Hello there" plus a newline):</p>
<pre><code>$ gcc copy.c -o copy
$ ./copy a.txt b.txt
12 bytes copied from a.txt to b.txt
$ ./copy a.txt
Usage: ./copy source destination
$ ./copy missing.txt b.txt
Cannot open missing.txt</code></pre>
<p>Error cases handled: wrong number of arguments, source cannot be opened, destination cannot be created (closing the already-open source first).</p>`},
    {q: String.raw`Write a program that prints its command-line arguments in reverse order and the total number of characters in them (excluding the program name).`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main(int argc, char *argv[])
{
    int i;
    size_t total = 0;
    for (i = argc - 1; i &gt;= 1; i--)
    {
        printf("%s ", argv[i]);
        total += strlen(argv[i]);
    }
    printf("\nTotal characters = %zu\n", total);
    return 0;
}</code></pre>
<p>Run as:</p>
<pre><code>./prog one two three</code></pre>
<p>Output:</p>
<pre><code>three two one
Total characters = 11</code></pre>
<p>$3 + 3 + 5 = 11$. The loop stops at 1 so the program name is not printed.</p>`},
    {q: String.raw`Write a program that finds the largest of the integers given on the command line. Reject arguments that are not integers using strtol, print a usage message when no arguments are given, and show a sample run. (5 marks)`, m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(int argc, char *argv[])
{
    long max = 0, v;
    char *end;
    int i, found = 0;
    if (argc &lt; 2) {
        printf("Usage: %s n1 n2 ...\n", argv[0]);
        return 1;
    }
    for (i = 1; i &lt; argc; i++) {
        v = strtol(argv[i], &amp;end, 10);       /* end points after the digits */
        if (*end != '\0') {                  /* something that is not a number */
            printf("'%s' is not an integer, skipped\n", argv[i]);
            continue;
        }
        if (!found || v &gt; max) max = v;
        found = 1;
    }
    if (found) printf("Largest = %ld\n", max);
    else printf("No valid integers\n");
    return 0;
}</code></pre><p>Run as <code>./prog 7 -3 x19 19 4</code>:</p><pre><code>'x19' is not an integer, skipped
Largest = 19</code></pre>
<p>Marking: argc check and usage (1), loop from 1 to argc - 1 (1), conversion with strtol and validation of end (2), largest logic correct for negatives (1).</p>`},
    {q: String.raw`Explain, with a diagram, the values of <code>argc</code>, <code>argv[0]</code>, <code>argv[2]</code>, <code>argv[2][1]</code>, <code>**argv</code> and <code>argv[argc]</code> when a program is run as <code>./calc 12 mul 5</code>. Why can the operator not be typed as <code>*</code>? (5 marks)`, m: 5, ans: String.raw`<div class="tw"><table><tr><th>Expression</th><th>Value</th></tr>
<tr><td><code>argc</code></td><td>4</td></tr><tr><td><code>argv[0]</code></td><td>"./calc"</td></tr><tr><td><code>argv[2]</code></td><td>"mul"</td></tr><tr><td><code>argv[2][1]</code></td><td>'u'</td></tr><tr><td><code>**argv</code></td><td>'.'</td></tr><tr><td><code>argv[argc]</code></td><td>NULL</td></tr></table></div>
<p>Diagram: argv points to an array of 5 pointers; the first four point to "./calc", "12", "mul", "5" and the fifth is NULL. The numbers are strings: <code>atoi(argv[1])</code> gives 12.</p>
<p>An unquoted <code>*</code> is expanded by the shell into the names of all files in the current folder before the program starts, so argc and argv change. Use a word (mul) or quote it ("*").</p>`},
    {q: String.raw`Write a program that prints the number of lines, words and characters in a text file whose name is given as a command-line argument. Handle a missing argument and a file that cannot be opened. (10 marks)`, m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;
int main(int argc, char *argv[])
{
    FILE *fp;
    int ch, chars = 0, words = 0, lines = 0, inword = 0;
    if (argc != 2) {
        printf("Usage: %s filename\n", argv[0]);
        return 1;
    }
    fp = fopen(argv[1], "r");                 /* file name comes from the command line */
    if (fp == NULL) {
        printf("Cannot open %s\n", argv[1]);
        return 1;
    }
    while ((ch = fgetc(fp)) != EOF) {
        chars++;
        if (ch == '\n') lines++;
        if (isspace(ch)) inword = 0;
        else if (!inword) { inword = 1; words++; }
    }
    fclose(fp);
    printf("%s: %d lines, %d words, %d characters\n", argv[1], lines, words, chars);
    return 0;
}</code></pre>
<p>For a file poem.txt containing two lines, "Twinkle twinkle little star" and "How I wonder what you are", run as <code>./prog poem.txt</code>:</p><pre><code>poem.txt: 2 lines, 10 words, 54 characters</code></pre>
<p>Run as <code>./prog</code> (no file name):</p><pre><code>Usage: ./prog filename</code></pre>
<p>Run as <code>./prog nofile.txt</code>:</p><pre><code>Cannot open nofile.txt</code></pre>
<p>Characters: 27 + 1 + 25 + 1 = 54 (newlines included); words 4 + 6 = 10.</p>
<p>Marking: argc check with usage (2), fopen with argv[1] and NULL check (2), counting loop with int ch and EOF (4), output and test runs (2).</p>`},
    {q: String.raw`A program is run as <code>./a.out "VIT Vellore" 2026</code>. State argc, argv[1], strlen(argv[1]) and atoi(argv[2]) + 1. (2 marks)`, m: 2, ans: String.raw`<p>The quotes keep "VIT Vellore" as one argument: argc = 3, argv[1] = "VIT Vellore", strlen(argv[1]) = 11 (the space counts), atoi(argv[2]) + 1 = 2027.</p>`}
  ]
});

