COURSE.lessons.push({
  id: 'm2-6',
  mod: 2,
  title: 'Doubly linked lists and circular doubly linked lists',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">A doubly (two-way) linked list gives every node a second pointer to its predecessor, so the list can be walked in both directions and a node can be deleted knowing only its own address. The cost is one extra pointer per node and four link updates per insertion instead of two.</p>

<h2>1. The node and the list</h2>
<div class="box def"><p class="t">Key idea: two-way list (Lipschutz notation)</p>
<ul>
<li>Each node has three fields: <b>PREV</b> (address of the previous node; <code>prev</code> in C), <b>DATA</b> (<code>data</code>), and <b>NEXT</b> (address of the next node; <code>next</code> in C). Your slides draw it as prev | data | next. (Lipschutz calls the two pointer fields BACK and FORW.).</li>
<li>PREV of the first node = NULL; NEXT of the last node = NULL.</li>
<li>START (Lipschutz: FIRST) points to the first node; optionally LAST points to the last node.</li>
<li>Invariant for every node P with neighbours: NEXT[PREV[P]] = P and PREV[NEXT[P]] = P.</li>
</ul></div>
<svg viewBox="0 0 350 46" class="fig" role="img" aria-label="Doubly linked list 10, 20, 30 with next arrows on top and back arrows below; first PREV and last NEXT are NULL" style="max-width:350px"><text x="6" y="25" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="21" x2="58.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,21 54.5,24.5 54.5,17.5"/><rect x="61.5" y="6" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="81.5" y1="6" x2="81.5" y2="36" stroke="currentColor"/><text x="95" y="25" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="108.5" y1="6" x2="108.5" y2="36" stroke="currentColor"/><circle cx="118.5" cy="16" r="2.5" fill="currentColor"/><line x1="118.5" y1="16" x2="159.5" y2="16" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="162.5,16 155.5,19.5 155.5,12.5"/><line x1="64.5" y1="33" x2="78.5" y2="9" stroke="currentColor"/><rect x="162.5" y="6" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="182.5" y1="6" x2="182.5" y2="36" stroke="currentColor"/><text x="196" y="25" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="209.5" y1="6" x2="209.5" y2="36" stroke="currentColor"/><circle cx="219.5" cy="16" r="2.5" fill="currentColor"/><line x1="219.5" y1="16" x2="260.5" y2="16" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="263.5,16 256.5,19.5 256.5,12.5"/><circle cx="172.5" cy="26" r="2.5" fill="currentColor"/><line x1="172.5" y1="26" x2="131.5" y2="26" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="128.5,26 135.5,22.5 135.5,29.5"/><rect x="263.5" y="6" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="283.5" y1="6" x2="283.5" y2="36" stroke="currentColor"/><text x="297" y="25" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="310.5" y1="6" x2="310.5" y2="36" stroke="currentColor"/><line x1="313.5" y1="33" x2="327.5" y2="9" stroke="currentColor"/><circle cx="273.5" cy="26" r="2.5" fill="currentColor"/><line x1="273.5" y1="26" x2="232.5" y2="26" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="229.5,26 236.5,22.5 236.5,29.5"/></svg>
<pre><code>struct dnode {
    struct dnode *prev;    /* PREV: address of previous node */
    int data;              /* DATA                            */
    struct dnode *next;    /* NEXT: address of next node      */
};

struct dnode *dgetnode(int item) {
    struct dnode *newp = (struct dnode *) malloc(sizeof(struct dnode));
    if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
    newp-&gt;data = item;
    newp-&gt;prev = newp-&gt;next = NULL;
    return newp;
}</code></pre>
<p>On a 64-bit machine <code>sizeof(struct dnode)</code> is 24 bytes (two 8-byte pointers + int + padding) against 16 for a singly node.</p>

<h2>2. Traversal in both directions</h2>
<pre><code>Algorithm TRAVERSE2(DATA, NEXT, PREV, START)
1. Set PTR := START and LAST := NULL.
2. Repeat while PTR ≠ NULL:                 [forward]
       Apply PROCESS to DATA[PTR]; Set LAST := PTR and PTR := NEXT[PTR].
3. Set PTR := LAST.
4. Repeat while PTR ≠ NULL:                 [backward]
       Apply PROCESS to DATA[PTR]; Set PTR := PREV[PTR].
5. Exit.</code></pre>
<pre><code>void ddisplay(struct dnode *start) {    /* forward, then backward */
    struct dnode *ptr = start, *last = NULL;
    if (start == NULL) { printf("List is empty\n"); return; }
    printf("Forward : ");
    while (ptr != NULL) {
        printf("%d ", ptr-&gt;data);
        last = ptr;
        ptr = ptr-&gt;next;
    }
    printf("\nBackward: ");
    for (ptr = last; ptr != NULL; ptr = ptr-&gt;prev)
        printf("%d ", ptr-&gt;data);
    printf("\n");
}</code></pre>

<h2>3. Insertion at the beginning</h2>
<svg viewBox="0 0 450 174" class="fig" role="img" aria-label="New node 5 placed before 10; NEXT of new node points to 10, PREV of 10 points to new node, START points to new node" style="max-width:450px"><text x="4" y="13" class="t-mute" font-size="12">Before</text><text x="6" y="43" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="39" x2="58.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,39 54.5,42.5 54.5,35.5"/><rect x="61.5" y="24" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="81.5" y1="24" x2="81.5" y2="54" stroke="currentColor"/><text x="95" y="43" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="108.5" y1="24" x2="108.5" y2="54" stroke="currentColor"/><circle cx="118.5" cy="34" r="2.5" fill="currentColor"/><line x1="118.5" y1="34" x2="159.5" y2="34" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="162.5,34 155.5,37.5 155.5,30.5"/><line x1="64.5" y1="51" x2="78.5" y2="27" stroke="currentColor"/><rect x="162.5" y="24" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="182.5" y1="24" x2="182.5" y2="54" stroke="currentColor"/><text x="196" y="43" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="209.5" y1="24" x2="209.5" y2="54" stroke="currentColor"/><circle cx="219.5" cy="34" r="2.5" fill="currentColor"/><line x1="219.5" y1="34" x2="260.5" y2="34" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="263.5,34 256.5,37.5 256.5,30.5"/><circle cx="172.5" cy="44" r="2.5" fill="currentColor"/><line x1="172.5" y1="44" x2="131.5" y2="44" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="128.5,44 135.5,40.5 135.5,47.5"/><rect x="263.5" y="24" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="283.5" y1="24" x2="283.5" y2="54" stroke="currentColor"/><text x="297" y="43" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="310.5" y1="24" x2="310.5" y2="54" stroke="currentColor"/><line x1="313.5" y1="51" x2="327.5" y2="27" stroke="currentColor"/><circle cx="273.5" cy="44" r="2.5" fill="currentColor"/><line x1="273.5" y1="44" x2="232.5" y2="44" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="229.5,44 236.5,40.5 236.5,47.5"/><text x="4" y="81" class="t-mute" font-size="12">After inserting 5 (three changes, dashed)</text><text x="6" y="153" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="149" x2="58.5" y2="149" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="61.5,149 54.5,152.5 54.5,145.5"/><rect x="61.5" y="134" width="66" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="81.5" y1="134" x2="81.5" y2="164" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><text x="94.5" y="153" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="107.5" y1="134" x2="107.5" y2="164" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><circle cx="117.5" cy="144" r="2.5" fill="currentColor"/><line x1="117.5" y1="144" x2="158.5" y2="144" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="161.5,144 154.5,147.5 154.5,140.5"/><line x1="64.5" y1="161" x2="78.5" y2="137" stroke="currentColor"/><text x="94.5" y="100" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NEW</text><line x1="94.5" y1="104" x2="94.5" y2="130" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="94.5,133 91,126 98,126"/><rect x="161.5" y="134" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="181.5" y1="134" x2="181.5" y2="164" stroke="currentColor"/><text x="195" y="153" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="208.5" y1="134" x2="208.5" y2="164" stroke="currentColor"/><circle cx="218.5" cy="144" r="2.5" fill="currentColor"/><line x1="218.5" y1="144" x2="259.5" y2="144" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="262.5,144 255.5,147.5 255.5,140.5"/><circle cx="171.5" cy="154" r="2.5" fill="currentColor"/><line x1="171.5" y1="154" x2="130.5" y2="154" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="127.5,154 134.5,150.5 134.5,157.5"/><rect x="262.5" y="134" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="282.5" y1="134" x2="282.5" y2="164" stroke="currentColor"/><text x="296" y="153" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="309.5" y1="134" x2="309.5" y2="164" stroke="currentColor"/><circle cx="319.5" cy="144" r="2.5" fill="currentColor"/><line x1="319.5" y1="144" x2="360.5" y2="144" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="363.5,144 356.5,147.5 356.5,140.5"/><circle cx="272.5" cy="154" r="2.5" fill="currentColor"/><line x1="272.5" y1="154" x2="231.5" y2="154" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="228.5,154 235.5,150.5 235.5,157.5"/><rect x="363.5" y="134" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="383.5" y1="134" x2="383.5" y2="164" stroke="currentColor"/><text x="397" y="153" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="410.5" y1="134" x2="410.5" y2="164" stroke="currentColor"/><line x1="413.5" y1="161" x2="427.5" y2="137" stroke="currentColor"/><circle cx="373.5" cy="154" r="2.5" fill="currentColor"/><line x1="373.5" y1="154" x2="332.5" y2="154" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="329.5,154 336.5,150.5 336.5,157.5"/></svg>
<pre><code>Algorithm DINSFIRST(DATA, NEXT, PREV, START, AVAIL, ITEM)
1. If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. Set NEW := AVAIL, AVAIL := NEXT[AVAIL] and DATA[NEW] := ITEM.
3. Set PREV[NEW] := NULL and NEXT[NEW] := START.
4. If START ≠ NULL, then: Set PREV[START] := NEW.
5. Set START := NEW.
6. Exit.</code></pre>
<pre><code>struct dnode *dinsert_beg(struct dnode *start, int item) {
    struct dnode *newp = dgetnode(item);
    newp-&gt;next = start;                  /* NEXT[NEW] := START  */
    if (start != NULL)
        start-&gt;prev = newp;              /* PREV[START] := NEW  */
    return newp;                         /* START := NEW        */
}</code></pre>
<p><b>Complexity:</b> $O(1)$.</p>

<h2>4. Insertion at the end</h2>
<svg viewBox="0 0 451 216" class="fig" role="img" aria-label="PTR at last node 30; new node 35 linked after it in both directions" style="max-width:451px"><text x="4" y="13" class="t-mute" font-size="12">Before: PTR at the last node</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="81.5" y1="66" x2="81.5" y2="96" stroke="currentColor"/><text x="95" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="108.5" y1="66" x2="108.5" y2="96" stroke="currentColor"/><circle cx="118.5" cy="76" r="2.5" fill="currentColor"/><line x1="118.5" y1="76" x2="159.5" y2="76" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="162.5,76 155.5,79.5 155.5,72.5"/><line x1="64.5" y1="93" x2="78.5" y2="69" stroke="currentColor"/><rect x="162.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="182.5" y1="66" x2="182.5" y2="96" stroke="currentColor"/><text x="196" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="209.5" y1="66" x2="209.5" y2="96" stroke="currentColor"/><circle cx="219.5" cy="76" r="2.5" fill="currentColor"/><line x1="219.5" y1="76" x2="260.5" y2="76" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="263.5,76 256.5,79.5 256.5,72.5"/><circle cx="172.5" cy="86" r="2.5" fill="currentColor"/><line x1="172.5" y1="86" x2="131.5" y2="86" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="128.5,86 135.5,82.5 135.5,89.5"/><rect x="263.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="283.5" y1="66" x2="283.5" y2="96" stroke="currentColor"/><text x="297" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="310.5" y1="66" x2="310.5" y2="96" stroke="currentColor"/><line x1="313.5" y1="93" x2="327.5" y2="69" stroke="currentColor"/><circle cx="273.5" cy="86" r="2.5" fill="currentColor"/><line x1="273.5" y1="86" x2="232.5" y2="86" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="229.5,86 236.5,82.5 236.5,89.5"/><text x="297" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="297" y1="36" x2="297" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="297,65 293.5,58 300.5,58"/><text x="4" y="123" class="t-mute" font-size="12">After inserting 35</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="81.5" y1="176" x2="81.5" y2="206" stroke="currentColor"/><text x="95" y="195" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="108.5" y1="176" x2="108.5" y2="206" stroke="currentColor"/><circle cx="118.5" cy="186" r="2.5" fill="currentColor"/><line x1="118.5" y1="186" x2="159.5" y2="186" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="162.5,186 155.5,189.5 155.5,182.5"/><line x1="64.5" y1="203" x2="78.5" y2="179" stroke="currentColor"/><rect x="162.5" y="176" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="182.5" y1="176" x2="182.5" y2="206" stroke="currentColor"/><text x="196" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="209.5" y1="176" x2="209.5" y2="206" stroke="currentColor"/><circle cx="219.5" cy="186" r="2.5" fill="currentColor"/><line x1="219.5" y1="186" x2="260.5" y2="186" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="263.5,186 256.5,189.5 256.5,182.5"/><circle cx="172.5" cy="196" r="2.5" fill="currentColor"/><line x1="172.5" y1="196" x2="131.5" y2="196" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="128.5,196 135.5,192.5 135.5,199.5"/><rect x="263.5" y="176" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="283.5" y1="176" x2="283.5" y2="206" stroke="currentColor"/><text x="297" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="310.5" y1="176" x2="310.5" y2="206" stroke="currentColor"/><circle cx="320.5" cy="186" r="2.5" fill="currentColor"/><line x1="320.5" y1="186" x2="361.5" y2="186" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="364.5,186 357.5,189.5 357.5,182.5"/><circle cx="273.5" cy="196" r="2.5" fill="currentColor"/><line x1="273.5" y1="196" x2="232.5" y2="196" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="229.5,196 236.5,192.5 236.5,199.5"/><text x="297" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">PTR</text><line x1="297" y1="146" x2="297" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="297,175 293.5,168 300.5,168"/><rect x="364.5" y="176" width="67" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="384.5" y1="176" x2="384.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><text x="398" y="195" fill="currentColor" font-size="12" text-anchor="middle">35</text><line x1="411.5" y1="176" x2="411.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="414.5" y1="203" x2="428.5" y2="179" stroke="currentColor"/><circle cx="374.5" cy="196" r="2.5" fill="currentColor"/><line x1="374.5" y1="196" x2="333.5" y2="196" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="330.5,196 337.5,192.5 337.5,199.5"/><text x="398" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NEW</text><line x1="398" y1="146" x2="398" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="398,175 394.5,168 401.5,168"/></svg>
<pre><code>Algorithm DINSEND(DATA, NEXT, PREV, START, AVAIL, ITEM)
1. If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. Set NEW := AVAIL, AVAIL := NEXT[AVAIL], DATA[NEW] := ITEM and NEXT[NEW] := NULL.
3. If START = NULL, then: Set PREV[NEW] := NULL, START := NEW, and Exit.
4. Set PTR := START. Repeat while NEXT[PTR] ≠ NULL: Set PTR := NEXT[PTR].
5. Set NEXT[PTR] := NEW and PREV[NEW] := PTR.
6. Exit.</code></pre>
<pre><code>struct dnode *dinsert_end(struct dnode *start, int item) {
    struct dnode *newp = dgetnode(item), *ptr;
    if (start == NULL) return newp;
    ptr = start;
    while (ptr-&gt;next != NULL)            /* find last node */
        ptr = ptr-&gt;next;
    ptr-&gt;next = newp;                    /* NEXT[LAST] := NEW */
    newp-&gt;prev = ptr;                    /* PREV[NEW] := LAST */
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(n)$ with START only; $O(1)$ if LAST is kept.</p>

<h2>5. Insertion in the middle (between LOCA and LOCB)</h2>
<p>Lipschutz's INSTWL inserts ITEM between two adjacent nodes LOCA and LOCB = NEXT[LOCA]. Four links change.</p>
<svg viewBox="0 0 451 216" class="fig" role="img" aria-label="New node 25 inserted between LOCA = 20 and LOCB = 30; four links change" style="max-width:451px"><text x="4" y="13" class="t-mute" font-size="12">Before</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="81.5" y1="66" x2="81.5" y2="96" stroke="currentColor"/><text x="95" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="108.5" y1="66" x2="108.5" y2="96" stroke="currentColor"/><circle cx="118.5" cy="76" r="2.5" fill="currentColor"/><line x1="118.5" y1="76" x2="159.5" y2="76" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="162.5,76 155.5,79.5 155.5,72.5"/><line x1="64.5" y1="93" x2="78.5" y2="69" stroke="currentColor"/><rect x="162.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="182.5" y1="66" x2="182.5" y2="96" stroke="currentColor"/><text x="196" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="209.5" y1="66" x2="209.5" y2="96" stroke="currentColor"/><circle cx="219.5" cy="76" r="2.5" fill="currentColor"/><line x1="219.5" y1="76" x2="260.5" y2="76" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="263.5,76 256.5,79.5 256.5,72.5"/><circle cx="172.5" cy="86" r="2.5" fill="currentColor"/><line x1="172.5" y1="86" x2="131.5" y2="86" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="128.5,86 135.5,82.5 135.5,89.5"/><text x="196" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOCA</text><line x1="196" y1="36" x2="196" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="196,65 192.5,58 199.5,58"/><rect x="263.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="283.5" y1="66" x2="283.5" y2="96" stroke="currentColor"/><text x="297" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="310.5" y1="66" x2="310.5" y2="96" stroke="currentColor"/><line x1="313.5" y1="93" x2="327.5" y2="69" stroke="currentColor"/><circle cx="273.5" cy="86" r="2.5" fill="currentColor"/><line x1="273.5" y1="86" x2="232.5" y2="86" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="229.5,86 236.5,82.5 236.5,89.5"/><text x="297" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOCB</text><line x1="297" y1="36" x2="297" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="297,65 293.5,58 300.5,58"/><text x="4" y="123" class="t-mute" font-size="12">After: four dashed links</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="81.5" y1="176" x2="81.5" y2="206" stroke="currentColor"/><text x="95" y="195" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="108.5" y1="176" x2="108.5" y2="206" stroke="currentColor"/><circle cx="118.5" cy="186" r="2.5" fill="currentColor"/><line x1="118.5" y1="186" x2="159.5" y2="186" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="162.5,186 155.5,189.5 155.5,182.5"/><line x1="64.5" y1="203" x2="78.5" y2="179" stroke="currentColor"/><rect x="162.5" y="176" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="182.5" y1="176" x2="182.5" y2="206" stroke="currentColor"/><text x="196" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="209.5" y1="176" x2="209.5" y2="206" stroke="currentColor"/><circle cx="219.5" cy="186" r="2.5" fill="currentColor"/><line x1="219.5" y1="186" x2="260.5" y2="186" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="263.5,186 256.5,189.5 256.5,182.5"/><circle cx="172.5" cy="196" r="2.5" fill="currentColor"/><line x1="172.5" y1="196" x2="131.5" y2="196" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="128.5,196 135.5,192.5 135.5,199.5"/><text x="196" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOCA</text><line x1="196" y1="146" x2="196" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="196,175 192.5,168 199.5,168"/><rect x="263.5" y="176" width="67" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="283.5" y1="176" x2="283.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><text x="297" y="195" fill="currentColor" font-size="12" text-anchor="middle">25</text><line x1="310.5" y1="176" x2="310.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><circle cx="320.5" cy="186" r="2.5" fill="currentColor"/><line x1="320.5" y1="186" x2="361.5" y2="186" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="364.5,186 357.5,189.5 357.5,182.5"/><circle cx="273.5" cy="196" r="2.5" fill="currentColor"/><line x1="273.5" y1="196" x2="232.5" y2="196" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="229.5,196 236.5,192.5 236.5,199.5"/><text x="297" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NEW</text><line x1="297" y1="146" x2="297" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="297,175 293.5,168 300.5,168"/><rect x="364.5" y="176" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="384.5" y1="176" x2="384.5" y2="206" stroke="currentColor"/><text x="398" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="411.5" y1="176" x2="411.5" y2="206" stroke="currentColor"/><line x1="414.5" y1="203" x2="428.5" y2="179" stroke="currentColor"/><circle cx="374.5" cy="196" r="2.5" fill="currentColor"/><line x1="374.5" y1="196" x2="333.5" y2="196" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="330.5,196 337.5,192.5 337.5,199.5"/><text x="398" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOCB</text><line x1="398" y1="146" x2="398" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="398,175 394.5,168 401.5,168"/></svg>
<pre><code>Algorithm INSTWL(DATA, NEXT, PREV, START, AVAIL, LOCA, LOCB, ITEM) (Lipschutz)
1. [OVERFLOW?] If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. [Remove node from AVAIL list and copy new data into node]
   Set NEW := AVAIL, AVAIL := NEXT[AVAIL], DATA[NEW] := ITEM.
3. [Insert node into list]
   Set NEXT[LOCA] := NEW, NEXT[NEW] := LOCB,
       PREV[LOCB] := NEW, PREV[NEW] := LOCA.
4. Exit.</code></pre>
<p>Since we save LOCB before changing NEXT[LOCA], the order of the four statements does not matter here. In C we usually know only LOCA, so we save <code>locb = loca-&gt;next</code> first and allow LOCB = NULL (inserting after the last node):</p>
<pre><code>void dinsert_after(struct dnode *loca, int item) {  /* loca != NULL */
    struct dnode *newp = dgetnode(item);
    struct dnode *locb = loca-&gt;next;     /* may be NULL */
    newp-&gt;prev = loca;                   /* PREV[NEW] := LOCA */
    newp-&gt;next = locb;                   /* NEXT[NEW] := LOCB */
    loca-&gt;next = newp;                   /* NEXT[LOCA] := NEW */
    if (locb != NULL)
        locb-&gt;prev = newp;               /* PREV[LOCB] := NEW */
}

struct dnode *dinsert_pos(struct dnode *start, int pos, int item) {
    struct dnode *ptr = start;
    int i;
    if (pos &lt; 1) { printf("Invalid position\n"); return start; }
    if (pos == 1) return dinsert_beg(start, item);
    for (i = 1; i &lt; pos - 1 &amp;&amp; ptr != NULL; i++)
        ptr = ptr-&gt;next;                 /* node at pos-1 */
    if (ptr == NULL) { printf("Invalid position\n"); return start; }
    dinsert_after(ptr, item);
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(1)$ once LOCA is known; insertion at position $p$ is $O(p)$ for the walk.</p>

<h2>6. Deletion at the beginning and at the end</h2>
<svg viewBox="0 0 375 106" class="fig" role="img" aria-label="Deleting the first node: START moves to 20 and PREV of 20 becomes NULL" style="max-width:375px"><text x="4" y="13" fill="currentColor" font-size="12">Delete first: START := NEXT[START]; PREV[START] := NULL</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><path d="M24 70 C24 26 192.5 22 192.5 62" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="192.5,66 189,59 196,59"/><rect x="61.5" y="66" width="67" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="81.5" y1="66" x2="81.5" y2="96" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><text x="95" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="108.5" y1="66" x2="108.5" y2="96" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="61.5" y1="100" x2="128.5" y2="62" stroke="currentColor"/><circle cx="118.5" cy="76" r="2.5" fill="currentColor"/><line x1="118.5" y1="76" x2="159.5" y2="76" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="162.5,76 155.5,79.5 155.5,72.5"/><line x1="64.5" y1="93" x2="78.5" y2="69" stroke="currentColor"/><rect x="162.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="182.5" y1="66" x2="182.5" y2="96" stroke="currentColor"/><text x="196" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="209.5" y1="66" x2="209.5" y2="96" stroke="currentColor"/><circle cx="219.5" cy="76" r="2.5" fill="currentColor"/><line x1="219.5" y1="76" x2="260.5" y2="76" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="263.5,76 256.5,79.5 256.5,72.5"/><line x1="165.5" y1="93" x2="179.5" y2="69" stroke="currentColor"/><rect x="263.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="283.5" y1="66" x2="283.5" y2="96" stroke="currentColor"/><text x="297" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="310.5" y1="66" x2="310.5" y2="96" stroke="currentColor"/><line x1="313.5" y1="93" x2="327.5" y2="69" stroke="currentColor"/><circle cx="273.5" cy="86" r="2.5" fill="currentColor"/><line x1="273.5" y1="86" x2="232.5" y2="86" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="229.5,86 236.5,82.5 236.5,89.5"/></svg>
<pre><code>Algorithm DDELFIRST(DATA, NEXT, PREV, START, AVAIL)
1. If START = NULL, then: Write: UNDERFLOW, and Exit.
2. Set PTR := START and START := NEXT[START].
3. If START ≠ NULL, then: Set PREV[START] := NULL.
4. Set NEXT[PTR] := AVAIL and AVAIL := PTR.
5. Exit.

Algorithm DDELLAST(DATA, NEXT, PREV, START, AVAIL)
1. If START = NULL, then: Write: UNDERFLOW, and Exit.
2. Set PTR := START. Repeat while NEXT[PTR] ≠ NULL: Set PTR := NEXT[PTR].
3. If PREV[PTR] = NULL, then: Set START := NULL.     [only node]
   Else: Set NEXT[PREV[PTR]] := NULL.                [no trailing pointer needed]
4. Set NEXT[PTR] := AVAIL and AVAIL := PTR.
5. Exit.</code></pre>
<pre><code>struct dnode *ddelete_beg(struct dnode *start) {
    struct dnode *ptr = start;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    start = start-&gt;next;
    if (start != NULL)
        start-&gt;prev = NULL;              /* new first node has no PREV */
    free(ptr);
    return start;
}

struct dnode *ddelete_end(struct dnode *start) {
    struct dnode *ptr = start;
    if (start == NULL) { printf("UNDERFLOW\n"); return NULL; }
    while (ptr-&gt;next != NULL)            /* last node; no trailing pointer needed */
        ptr = ptr-&gt;next;
    if (ptr-&gt;prev == NULL)               /* it was the only node */
        start = NULL;
    else
        ptr-&gt;prev-&gt;next = NULL;
    free(ptr);
    return start;
}</code></pre>
<p>Delete-first is $O(1)$. Delete-last is $O(n)$ for the walk, but becomes $O(1)$ with a LAST pointer, because PREV[LAST] gives the new last node. That is something a singly list cannot do.</p>

<h2>7. Deleting a given node (the middle case)</h2>
<svg viewBox="0 0 487 254" class="fig" role="img" aria-label="Deleting node 20 between 10 and 30: NEXT of 10 points to 30 and PREV of 30 points to 10" style="max-width:487px"><text x="4" y="13" class="t-mute" font-size="12">Before</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="81.5" y1="66" x2="81.5" y2="96" stroke="currentColor"/><text x="95" y="85" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="108.5" y1="66" x2="108.5" y2="96" stroke="currentColor"/><circle cx="118.5" cy="76" r="2.5" fill="currentColor"/><line x1="118.5" y1="76" x2="159.5" y2="76" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="162.5,76 155.5,79.5 155.5,72.5"/><line x1="64.5" y1="93" x2="78.5" y2="69" stroke="currentColor"/><rect x="162.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="182.5" y1="66" x2="182.5" y2="96" stroke="currentColor"/><text x="196" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="209.5" y1="66" x2="209.5" y2="96" stroke="currentColor"/><circle cx="219.5" cy="76" r="2.5" fill="currentColor"/><line x1="219.5" y1="76" x2="260.5" y2="76" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="263.5,76 256.5,79.5 256.5,72.5"/><circle cx="172.5" cy="86" r="2.5" fill="currentColor"/><line x1="172.5" y1="86" x2="131.5" y2="86" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="128.5,86 135.5,82.5 135.5,89.5"/><text x="196" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOC</text><line x1="196" y1="36" x2="196" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="196,65 192.5,58 199.5,58"/><rect x="263.5" y="66" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="283.5" y1="66" x2="283.5" y2="96" stroke="currentColor"/><text x="297" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="310.5" y1="66" x2="310.5" y2="96" stroke="currentColor"/><line x1="313.5" y1="93" x2="327.5" y2="69" stroke="currentColor"/><circle cx="273.5" cy="86" r="2.5" fill="currentColor"/><line x1="273.5" y1="86" x2="232.5" y2="86" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="229.5,86 236.5,82.5 236.5,89.5"/><text x="4" y="123" class="t-mute" font-size="12">After DELTWL: NEXT[PREV[LOC]] := NEXT[LOC]; PREV[NEXT[LOC]] := PREV[LOC]</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="81.5" y1="176" x2="81.5" y2="206" stroke="currentColor"/><text x="95" y="195" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="108.5" y1="176" x2="108.5" y2="206" stroke="currentColor"/><circle cx="118.5" cy="186" r="2.5" fill="currentColor"/><path d="M118.5 176 C118.5 150 293.5 150 293.5 172" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="293.5,176 290,169 297,169"/><line x1="64.5" y1="203" x2="78.5" y2="179" stroke="currentColor"/><rect x="162.5" y="176" width="67" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="182.5" y1="176" x2="182.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><text x="196" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="209.5" y1="176" x2="209.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="162.5" y1="210" x2="229.5" y2="172" stroke="currentColor"/><circle cx="219.5" cy="186" r="2.5" fill="currentColor"/><line x1="219.5" y1="186" x2="260.5" y2="186" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="263.5,186 256.5,189.5 256.5,182.5"/><circle cx="172.5" cy="196" r="2.5" fill="currentColor"/><line x1="172.5" y1="196" x2="131.5" y2="196" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="128.5,196 135.5,192.5 135.5,199.5"/><text x="196" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">LOC</text><line x1="196" y1="146" x2="196" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="196,175 192.5,168 199.5,168"/><rect x="263.5" y="176" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="283.5" y1="176" x2="283.5" y2="206" stroke="currentColor"/><text x="297" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="310.5" y1="176" x2="310.5" y2="206" stroke="currentColor"/><line x1="313.5" y1="203" x2="327.5" y2="179" stroke="currentColor"/><circle cx="273.5" cy="196" r="2.5" fill="currentColor"/><path d="M273.5 206 C273.5 242 120.5 242 120.5 210" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="120.5,206 124,213 117,213"/></svg>
<pre><code>Algorithm DELTWL(DATA, NEXT, PREV, START, AVAIL, LOC) (Lipschutz)
1. [Delete node]
   Set NEXT[PREV[LOC]] := NEXT[LOC] and PREV[NEXT[LOC]] := PREV[LOC].
2. [Return node to AVAIL list]
   Set NEXT[LOC] := AVAIL and AVAIL := LOC.
3. Exit.</code></pre>
<p>This textbook version assumes LOC has both neighbours (true in a circular list with a header). In a NULL-terminated list we add the end cases: if LOC is the first node, START := NEXT[LOC]; if it is the last node, there is no PREV[NEXT[LOC]] to fix.</p>
<pre><code>struct dnode *ddelete_item(struct dnode *start, int item) {
    struct dnode *loc = start;
    while (loc != NULL &amp;&amp; loc-&gt;data != item)
        loc = loc-&gt;next;
    if (loc == NULL) { printf("%d not in list\n", item); return start; }
    if (loc-&gt;prev != NULL)
        loc-&gt;prev-&gt;next = loc-&gt;next;     /* NEXT[PREV[LOC]] := NEXT[LOC] */
    else
        start = loc-&gt;next;               /* deleting the first node      */
    if (loc-&gt;next != NULL)
        loc-&gt;next-&gt;prev = loc-&gt;prev;     /* PREV[NEXT[LOC]] := PREV[LOC] */
    free(loc);
    return start;
}</code></pre>
<p><b>Complexity:</b> $O(1)$ to unlink once LOC is known (no predecessor search); $O(n)$ if LOC must first be found by value.</p>

<h2>8. Reversing a doubly linked list</h2>
<p>Swap NEXT and PREV in every node; the old last node becomes START.</p>
<pre><code>struct dnode *dreverse(struct dnode *start) {
    struct dnode *ptr = start, *temp = NULL;
    while (ptr != NULL) {
        temp = ptr-&gt;prev;                /* swap the two pointers */
        ptr-&gt;prev = ptr-&gt;next;
        ptr-&gt;next = temp;
        ptr = ptr-&gt;prev;                 /* old next */
    }
    if (temp != NULL)
        start = temp-&gt;prev;              /* old last node */
    return start;
}</code></pre>

<div class="tool"><p class="tt">Doubly linked list visualiser <span>upper arrows = NEXT (next), lower arrows = PREV (prev); dashed = created or changed in that step</span></p>
<div class="row"><label>Value <input data-x="val" type="number" value="30" style="width:80px"></label> <label>Position <input data-x="pos" type="number" value="2" min="1" style="width:70px"></label></div>
<div class="row"><button class="btn" data-x="if">Insert front</button><button class="btn" data-x="ie">Insert end</button><button class="btn" data-x="ip">Insert at position</button></div>
<div class="row"><button class="btn" data-x="dv">Delete value</button><button class="btn" data-x="dp">Delete position</button><button class="btn" data-x="bk">Traverse backward</button><button class="btn" data-x="rv">Reverse</button><button class="btn" data-x="rs">Reset</button></div>
<div class="out" data-x="pic"></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Show all steps</button> <span data-x="cnt"></span></div>
<div class="out" data-x="log"></div>
</div>

<h2>9. Circular doubly linked list (with header)</h2>
<p>Join both ends: NEXT of the last node points to the first, PREV of the first points to the last. Usually a header node is added, so that the list is never truly empty and every node has two neighbours. This is the structure behind many library list implementations and a deque.</p>
<svg viewBox="0 0 451 126" class="fig" role="img" aria-label="Circular doubly linked list with header: header, 10, 20, 30; last NEXT points to header and header PREV points to last" style="max-width:451px"><text x="6" y="67" class="t-amber" font-weight="bold" font-size="12">HEAD</text><line x1="38.8" y1="63" x2="51" y2="63" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="54,63 47,66.5 47,59.5"/><rect x="74" y="48" width="34.5" height="30" fill="currentColor" fill-opacity="0.12" stroke="none"/><rect x="54" y="48" width="74.5" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="74" y1="48" x2="74" y2="78" stroke="currentColor"/><text x="91.2" y="67" fill="currentColor" font-size="12" text-anchor="middle">hdr</text><line x1="108.5" y1="48" x2="108.5" y2="78" stroke="currentColor"/><circle cx="118.5" cy="58" r="2.5" fill="currentColor"/><line x1="118.5" y1="58" x2="159.5" y2="58" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="162.5,58 155.5,61.5 155.5,54.5"/><circle cx="64" cy="68" r="2.5" fill="currentColor"/><path d="M64 48 C64 10 423.5 10 423.5 44" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="423.5,48 420,41 427,41"/><rect x="162.5" y="48" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="182.5" y1="48" x2="182.5" y2="78" stroke="currentColor"/><text x="196" y="67" fill="currentColor" font-size="12" text-anchor="middle">10</text><line x1="209.5" y1="48" x2="209.5" y2="78" stroke="currentColor"/><circle cx="219.5" cy="58" r="2.5" fill="currentColor"/><line x1="219.5" y1="58" x2="260.5" y2="58" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="263.5,58 256.5,61.5 256.5,54.5"/><circle cx="172.5" cy="68" r="2.5" fill="currentColor"/><line x1="172.5" y1="68" x2="131.5" y2="68" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="128.5,68 135.5,64.5 135.5,71.5"/><rect x="263.5" y="48" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="283.5" y1="48" x2="283.5" y2="78" stroke="currentColor"/><text x="297" y="67" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="310.5" y1="48" x2="310.5" y2="78" stroke="currentColor"/><circle cx="320.5" cy="58" r="2.5" fill="currentColor"/><line x1="320.5" y1="58" x2="361.5" y2="58" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="364.5,58 357.5,61.5 357.5,54.5"/><circle cx="273.5" cy="68" r="2.5" fill="currentColor"/><line x1="273.5" y1="68" x2="232.5" y2="68" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="229.5,68 236.5,64.5 236.5,71.5"/><rect x="364.5" y="48" width="67" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="384.5" y1="48" x2="384.5" y2="78" stroke="currentColor"/><text x="398" y="67" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="411.5" y1="48" x2="411.5" y2="78" stroke="currentColor"/><circle cx="421.5" cy="58" r="2.5" fill="currentColor"/><path d="M421.5 78 C421.5 112 91.2 112 91.2 82" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="91.2,78 94.8,85 87.8,85"/><circle cx="374.5" cy="68" r="2.5" fill="currentColor"/><line x1="374.5" y1="68" x2="333.5" y2="68" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="330.5,68 337.5,64.5 337.5,71.5"/></svg>
<div class="box def"><p class="t">Key idea: circular two-way header list</p>
<ul>
<li>Empty list: NEXT[HEAD] = PREV[HEAD] = HEAD.</li>
<li>First node = NEXT[HEAD]; last node = PREV[HEAD]; both found in $O(1)$.</li>
<li>Insert at front = INSTWL(LOCA = HEAD); insert at end = INSTWL(LOCA = PREV[HEAD]); delete any node = DELTWL(LOC). No NULL tests, no special cases, all $O(1)$.</li>
<li>Traversal: PTR := NEXT[HEAD]; repeat while PTR ≠ HEAD.</li>
</ul></div>
<pre><code>/* Circular doubly linked list with a header node HEAD.
   Empty list: HEAD-&gt;next == HEAD-&gt;prev == HEAD.  */
struct dnode *cd_create(void) {
    struct dnode *head = dgetnode(0);
    head-&gt;next = head-&gt;prev = head;
    return head;
}

void cd_insert_after(struct dnode *loca, int item) {  /* INSTWL */
    struct dnode *newp = dgetnode(item);
    struct dnode *locb = loca-&gt;next;     /* never NULL in a circular list */
    newp-&gt;prev = loca;
    newp-&gt;next = locb;
    loca-&gt;next = newp;
    locb-&gt;prev = newp;
}

void cd_insert_front(struct dnode *head, int item) { cd_insert_after(head, item); }
void cd_insert_end(struct dnode *head, int item)   { cd_insert_after(head-&gt;prev, item); }

void cd_delete(struct dnode *head, struct dnode *loc) {   /* DELTWL */
    if (loc == head) { printf("Cannot delete header\n"); return; }
    loc-&gt;prev-&gt;next = loc-&gt;next;
    loc-&gt;next-&gt;prev = loc-&gt;prev;
    free(loc);
}

void cd_display(struct dnode *head) {
    struct dnode *ptr;
    if (head-&gt;next == head) { printf("List is empty\n"); return; }
    for (ptr = head-&gt;next; ptr != head; ptr = ptr-&gt;next)
        printf("%d ", ptr-&gt;data);
    printf("\n");
}</code></pre>
<p>Notice how short the functions are compared with the NULL-terminated versions: the header removes every special case.</p>

<h2>10. Singly vs doubly linked list</h2>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Singly</th><th class="l">Doubly</th></tr>
<tr><td class="l">Fields per node</td><td class="l">DATA, NEXT</td><td class="l">PREV, DATA, NEXT</td></tr>
<tr><td class="l">Memory per node (64-bit, int data)</td><td class="l">16 bytes</td><td class="l">24 bytes</td></tr>
<tr><td class="l">Traversal</td><td class="l">forward only</td><td class="l">both directions</td></tr>
<tr><td class="l">Delete a node given its address</td><td class="l">needs predecessor: $O(n)$ search</td><td class="l">$O(1)$</td></tr>
<tr><td class="l">Delete last node (with tail pointer)</td><td class="l">$O(n)$</td><td class="l">$O(1)$</td></tr>
<tr><td class="l">Links changed by one insertion</td><td class="l">2</td><td class="l">4</td></tr>
<tr><td class="l">Typical use</td><td class="l">stacks, simple lists</td><td class="l">browser back/forward, undo/redo, deques, LRU caches</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Starting with an empty doubly linked list, perform: insert_end(20), insert_end(30), insert_beg(10), insert_pos(3, 25), insert_pos(5, 40), delete_item(25), delete_item(10). Show forward and backward traversals at the end.</p>
<p class="sol">Solution</p>
<ol><li>After the first three: 10 ⇄ 20 ⇄ 30.</li>
<li>insert_pos(3, 25): LOCA = node 2 (20), LOCB = 30: 10 ⇄ 20 ⇄ 25 ⇄ 30.</li>
<li>insert_pos(5, 40): LOCA = node 4 (30), LOCB = NULL: 10 ⇄ 20 ⇄ 25 ⇄ 30 ⇄ 40.</li>
<li>delete_item(25): NEXT[20] := 30, PREV[30] := 20: 10 ⇄ 20 ⇄ 30 ⇄ 40.</li>
<li>delete_item(10): it is the first node: START := 20, PREV[20] := NULL: 20 ⇄ 30 ⇄ 40.</li></ol>
<p class="ans">Answer: forward 20 30 40, backward 40 30 20 (matches the compiled program).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Memory arrays: START = 2; NEXT[2] = 5, NEXT[5] = 1, NEXT[1] = 0; PREV[2] = 0, PREV[5] = 2, PREV[1] = 5; DATA[2] = P, DATA[5] = Q, DATA[1] = R; AVAIL = 3. Insert S between P and Q, then delete R. Give the changed values.</p>
<p class="sol">Solution</p>
<ol><li>Insert: NEW := 3, AVAIL := NEXT[3]; DATA[3] := S. LOCA = 2, LOCB = 5: NEXT[2] := 3, NEXT[3] := 5, PREV[5] := 3, PREV[3] := 2.</li>
<li>Delete R (LOC = 1, the last node): NEXT[PREV[1]] = NEXT[5] := NEXT[1] = 0. NEXT[1] is 0, so no PREV to fix.</li>
<li>Return node 1: NEXT[1] := AVAIL; AVAIL := 1.</li></ol>
<p class="ans">Answer: list P ⇄ S ⇄ Q; NEXT[2] = 3, NEXT[3] = 5, NEXT[5] = 0; PREV[3] = 2, PREV[5] = 3; AVAIL = 1.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">In a circular doubly linked list with header HEAD, do cd_insert_end(2), cd_insert_end(3), cd_insert_front(1), then delete the second data node and then the last data node. What remains, and what are NEXT[HEAD] and PREV[HEAD]?</p>
<p class="sol">Solution</p>
<ol><li>Inserts give HEAD ⇄ 1 ⇄ 2 ⇄ 3 ⇄ (HEAD).</li>
<li>Delete second data node (2): NEXT[1] := 3, PREV[3] := 1. List 1, 3.</li>
<li>Delete last (PREV[HEAD] = 3): NEXT[1] := HEAD, PREV[HEAD] := 1. List 1.</li></ol>
<p class="ans">Answer: one data node, 1; NEXT[HEAD] = PREV[HEAD] = node 1, and node 1 points to HEAD both ways (matches the compiled program).</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Your slides give three insertion cases and three deletion cases for a doubly linked list. Start from START → 10 ⇄ 20 ⇄ 30 and apply, one after another: insert 5 at the beginning, insert 40 at the end, insert 25 between 20 and 30, delete the first node, delete the last node, delete the node holding 20. List every pointer assignment.</p>
<p class="sol">Solution</p>
<ol><li>Insert 5 at the beginning: new-&gt;prev = NULL; new-&gt;next = START (10); 10-&gt;prev = new; START = new. List 5 ⇄ 10 ⇄ 20 ⇄ 30.</li>
<li>Insert 40 at the end: walk PTR to the node whose next is NULL (30); 30-&gt;next = new; new-&gt;prev = 30; new-&gt;next = NULL. List 5 ⇄ 10 ⇄ 20 ⇄ 30 ⇄ 40.</li>
<li>Insert 25 in the intermediate (after 20): PTR = 20, its next is 30. new-&gt;prev = 20; new-&gt;next = 30; 20-&gt;next = new; 30-&gt;prev = new (four assignments). List 5 ⇄ 10 ⇄ 20 ⇄ 25 ⇄ 30 ⇄ 40.</li>
<li>Delete the first node: PTR = START (5); START = START-&gt;next (10); 10-&gt;prev = NULL; free 5. List 10 ⇄ 20 ⇄ 25 ⇄ 30 ⇄ 40.</li>
<li>Delete the last node: walk to PTR = 40; 40-&gt;prev (30)-&gt;next = NULL; free 40. List 10 ⇄ 20 ⇄ 25 ⇄ 30.</li>
<li>Delete 20 (intermediate): PTR = 20; PTR-&gt;prev-&gt;next = PTR-&gt;next (10-&gt;next = 25); PTR-&gt;next-&gt;prev = PTR-&gt;prev (25-&gt;prev = 10); free 20. No predecessor search is needed: the prev pointer gives it.</li></ol>
<p class="ans">Answer: final list START → 10 ⇄ 25 ⇄ 30; forward traversal 10 25 30, backward traversal 30 25 10.</p></div>

<div class="box danger"><p class="t">Slide check</p>
<p>The doubly-linked-list slide says the main advantage is that it "makes searching twice as efficient". Searching an unsorted doubly linked list is still a linear search, $O(n)$ in the worst case. The real advantages are traversal in both directions and deleting (or inserting before) a node whose address is known in $O(1)$, without searching for its predecessor. The cost is one extra pointer per node.</p></div>

<div class="box formula"><p class="t">Formula: link assignments to memorise</p><p><b>Insert NEW between LOCA and LOCB:</b> NEXT[NEW] := LOCB; PREV[NEW] := LOCA; NEXT[LOCA] := NEW; PREV[LOCB] := NEW (4 links).</p><p><b>Delete LOC:</b> NEXT[PREV[LOC]] := NEXT[LOC]; PREV[NEXT[LOC]] := PREV[LOC] (2 links, with NULL checks at the ends).</p></div>
<h2>11. What only a doubly linked list can do in O(1)</h2>
<div class="box def"><p class="t">Key point</p><p>Given just the address LOC of a node, a doubly linked list can reach both neighbours (LOC→prev and LOC→next). So <b>insert before LOC</b> and <b>delete LOC</b> need no search for the predecessor: $O(1)$, against $O(n)$ in a singly linked list.</p></div>
<svg viewBox="0 0 480 190" class="fig" role="img" aria-label="Insert 25 before LOC (30) in a doubly linked list: four links change, numbered in the order the code sets them" style="max-width:480px"><rect x="40" y="40" width="76" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="58" y1="40" x2="58" y2="70" stroke="currentColor" stroke-width="1.2"/><line x1="98" y1="40" x2="98" y2="70" stroke="currentColor" stroke-width="1.2"/><text x="78.0" y="59.0" fill="currentColor" font-size="12" text-anchor="middle">20</text><circle cx="49" cy="55.0" r="2.5" fill="currentColor"/><circle cx="107" cy="55.0" r="2.5" fill="currentColor"/><rect x="330" y="40" width="76" height="30" rx="3" class="s-amber f-amber" stroke-width="1.5"/><line x1="348" y1="40" x2="348" y2="70" stroke="currentColor" stroke-width="1.2"/><line x1="388" y1="40" x2="388" y2="70" stroke="currentColor" stroke-width="1.2"/><text x="368.0" y="59.0" fill="currentColor" font-size="12" text-anchor="middle">30</text><circle cx="339" cy="55.0" r="2.5" fill="currentColor"/><circle cx="397" cy="55.0" r="2.5" fill="currentColor"/><text x="368.0" y="22" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">LOC</text><line x1="107" y1="49.0" x2="325.0" y2="49.0" class="s-gray" stroke-width="1.2" stroke-dasharray="4 3"/><polygon class="d-gray" stroke="none" points="330.0,49.0 323.0,52.5 323.0,45.5"/><line x1="339" y1="61.0" x2="121.0" y2="61.0" class="s-gray" stroke-width="1.2" stroke-dasharray="4 3"/><polygon class="d-gray" stroke="none" points="116.0,61.0 123.0,57.5 123.0,64.5"/><rect x="185" y="110" width="76" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="203" y1="110" x2="203" y2="140" stroke="currentColor" stroke-width="1.2"/><line x1="243" y1="110" x2="243" y2="140" stroke="currentColor" stroke-width="1.2"/><text x="223.0" y="129.0" fill="currentColor" font-size="12" text-anchor="middle">25</text><circle cx="194" cy="125.0" r="2.5" fill="currentColor"/><circle cx="252" cy="125.0" r="2.5" fill="currentColor"/><path d="M 252 125.0 C 250 140, 300 120, 348.0 70" fill="none" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="348.0,70.0 350.1,77.6 343.2,76.2"/><path d="M 194 125.0 C 170 140, 140 110, 88.0 70" fill="none" class="s-teal" stroke-width="1.2"/><polygon class="d-teal" stroke="none" points="88.0,70.0 92.2,76.6 85.2,77.3"/><path d="M 103 70 C 140 80, 170 100, 211.0 110" fill="none" class="s-purple" stroke-width="1.2"/><polygon class="d-purple" stroke="none" points="211.0,110.0 205.2,104.8 211.6,102.2"/><path d="M 339 70 C 340 90, 290 100, 237.0 110" fill="none" class="s-red" stroke-width="1.2"/><polygon class="d-red" stroke="none" points="237.0,110.0 237.6,102.2 243.6,105.8"/><text x="300" y="148" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">1</text><text x="125" y="148" class="t-teal" font-size="12" text-anchor="middle" font-weight="bold">2</text><text x="150" y="92" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">3</text><text x="312" y="96" class="t-red" font-size="12" text-anchor="middle" font-weight="bold">4</text><text x="240" y="22" class="t-mute" font-size="11" text-anchor="middle">dashed grey: old links, replaced</text><text x="240" y="168" class="t-mute" font-size="11" text-anchor="middle">1: NEW→next = LOC    2: NEW→prev = LOC→prev</text><text x="240" y="184" class="t-mute" font-size="11" text-anchor="middle">3: LOC→prev→next = NEW    4: LOC→prev = NEW</text></svg><pre><code>/* insert ITEM before node LOC (loc != NULL): O(1), no search for the predecessor */
struct dnode *dinsert_before(struct dnode *start, struct dnode *loc, int item) {
    struct dnode *newp = dgetnode(item);
    newp-&gt;next = loc;             /* 1. new -&gt; LOC                 */
    newp-&gt;prev = loc-&gt;prev;       /* 2. new &lt;- LOC's old previous  */
    if (loc-&gt;prev != NULL)
        loc-&gt;prev-&gt;next = newp;   /* 3. old previous -&gt; new        */
    else
        start = newp;             /*    LOC was first: new START   */
    loc-&gt;prev = newp;             /* 4. LOC &lt;- new (do this last)  */
    return start;
}</code></pre>
<h3>Click through: insert 25 before 30 in 10 ⇄ 20 ⇄ 30 ⇄ 40</h3>
<div class="steps">
<div class="st">NEW := dgetnode(25): prev = next = NULL. LOC = node 30; LOC→prev = node 20.</div>
<div class="st">Step 1: NEW→next := LOC (25 → 30).</div>
<div class="st">Step 2: NEW→prev := LOC→prev (20 ← 25). LOC→prev is still 20, so this must come before step 4.</div>
<div class="st">Step 3: LOC→prev ≠ NULL, so LOC→prev→next := NEW (20 → 25).</div>
<div class="st">Step 4: LOC→prev := NEW (25 ← 30). Done: 10 ⇄ 20 ⇄ 25 ⇄ 30 ⇄ 40, and the backward walk prints 40 30 25 20 10.</div>
</div>

<div class="box warn"><p class="t">Order matters</p><p>If step 4 is done first, LOC→prev already points to NEW, and step 2 makes NEW point back to itself; node 20 is lost from the backward chain. Rule: read LOC→prev (steps 2 and 3) before you overwrite it (step 4).</p></div>
<pre><code>/* delete node LOC (address known): O(1) */
struct dnode *ddelete_node(struct dnode *start, struct dnode *loc) {
    if (loc-&gt;prev != NULL) loc-&gt;prev-&gt;next = loc-&gt;next;   /* bypass forward  */
    else start = loc-&gt;next;                               /* LOC was first    */
    if (loc-&gt;next != NULL) loc-&gt;next-&gt;prev = loc-&gt;prev;   /* bypass backward */
    free(loc);
    return start;
}</code></pre>
<p>Compiled checks on 5 ⇄ 10 ⇄ 20 ⇄ 25 ⇄ 30 ⇄ 30 ⇄ 40 ⇄ 50: deleting the first node makes 10 the START; deleting the last leaves 40 as the end (backward walk starts there); deleting a middle node (25) gives 10 ⇄ 20 ⇄ 30 ⇄ 30 ⇄ 40 in both directions.</p>

<h2>12. Sorted insertion in a doubly linked list</h2>
<pre><code>struct dnode *dinsert_sorted(struct dnode *start, int item) {
    struct dnode *newp = dgetnode(item), *ptr;
    if (start == NULL) return newp;
    if (item &lt; start-&gt;data) {                 /* new first node */
        newp-&gt;next = start; start-&gt;prev = newp; return newp;
    }
    ptr = start;
    while (ptr-&gt;next != NULL &amp;&amp; ptr-&gt;next-&gt;data &lt;= item)
        ptr = ptr-&gt;next;                      /* ptr = node to insert after */
    newp-&gt;next = ptr-&gt;next;
    newp-&gt;prev = ptr;
    if (ptr-&gt;next != NULL) ptr-&gt;next-&gt;prev = newp;
    ptr-&gt;next = newp;
    return start;
}</code></pre>
<p>Inserting 40, 10, 30, 20, 50, 30 gives 10 ⇄ 20 ⇄ 30 ⇄ 30 ⇄ 40 ⇄ 50 (equal keys go after existing ones). Note the walk looks at <code>ptr-&gt;next</code>, so it stops on the node to insert after and never needs a SAVE pointer.</p>

<h2>13. Two-way lists in arrays (INFO, FORW, BACK)</h2>
<p>Lipschutz stores a two-way list in three arrays with pointers FIRST and LAST. Free rows are linked through FORW only.</p>
<div class="tw"><table><tr><th>K</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr>
<tr><td class="l">INFO</td><td>33</td><td>70</td><td></td><td>52</td><td>14</td><td></td><td>61</td><td></td></tr>
<tr><td class="l">FORW</td><td class="b">4</td><td class="b">0</td><td class="g">6</td><td class="b">7</td><td class="b">1</td><td class="g">8</td><td class="b">2</td><td class="g">0</td></tr>
<tr><td class="l">BACK</td><td class="r">5</td><td class="r">7</td><td></td><td class="r">1</td><td class="r">0</td><td></td><td class="r">4</td><td></td></tr></table></div>
<svg viewBox="0 0 480 150" class="fig" role="img" aria-label="Two-way list in arrays: FIRST = 5, LAST = 2; FORW links rows 5, 1, 4, 7, 2 left to right and BACK links them right to left" style="max-width:480px"><rect x="30" y="50" width="60" height="40" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="60" y="66" class="t-blue" font-size="11" text-anchor="middle">row 5</text><text x="60" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">14</text><line x1="90" y1="58" x2="115.0" y2="58.0" class="s-blue" stroke-width="1.2"/><polygon class="d-blue" stroke="none" points="120.0,58.0 113.0,61.5 113.0,54.5"/><line x1="120" y1="82" x2="95.0" y2="82.0" class="s-red" stroke-width="1.2"/><polygon class="d-red" stroke="none" points="90.0,82.0 97.0,78.5 97.0,85.5"/><rect x="120" y="50" width="60" height="40" rx="3" class="s-teal f-teal" stroke-width="1.5"/><text x="150" y="66" class="t-teal" font-size="11" text-anchor="middle">row 1</text><text x="150" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">33</text><line x1="180" y1="58" x2="205.0" y2="58.0" class="s-blue" stroke-width="1.2"/><polygon class="d-blue" stroke="none" points="210.0,58.0 203.0,61.5 203.0,54.5"/><line x1="210" y1="82" x2="185.0" y2="82.0" class="s-red" stroke-width="1.2"/><polygon class="d-red" stroke="none" points="180.0,82.0 187.0,78.5 187.0,85.5"/><rect x="210" y="50" width="60" height="40" rx="3" class="s-green f-green" stroke-width="1.5"/><text x="240" y="66" class="t-green" font-size="11" text-anchor="middle">row 4</text><text x="240" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">52</text><line x1="270" y1="58" x2="295.0" y2="58.0" class="s-blue" stroke-width="1.2"/><polygon class="d-blue" stroke="none" points="300.0,58.0 293.0,61.5 293.0,54.5"/><line x1="300" y1="82" x2="275.0" y2="82.0" class="s-red" stroke-width="1.2"/><polygon class="d-red" stroke="none" points="270.0,82.0 277.0,78.5 277.0,85.5"/><rect x="300" y="50" width="60" height="40" rx="3" class="s-purple f-purple" stroke-width="1.5"/><text x="330" y="66" class="t-purple" font-size="11" text-anchor="middle">row 7</text><text x="330" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">61</text><line x1="360" y1="58" x2="385.0" y2="58.0" class="s-blue" stroke-width="1.2"/><polygon class="d-blue" stroke="none" points="390.0,58.0 383.0,61.5 383.0,54.5"/><line x1="390" y1="82" x2="365.0" y2="82.0" class="s-red" stroke-width="1.2"/><polygon class="d-red" stroke="none" points="360.0,82.0 367.0,78.5 367.0,85.5"/><rect x="390" y="50" width="60" height="40" rx="3" class="s-pink f-pink" stroke-width="1.5"/><text x="420" y="66" class="t-pink" font-size="11" text-anchor="middle">row 2</text><text x="420" y="83" fill="currentColor" font-size="13" text-anchor="middle" font-weight="bold">70</text><text x="60" y="30" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">FIRST = 5</text><text x="420" y="30" class="t-red" font-size="12" text-anchor="middle" font-weight="bold">LAST = 2</text><text x="240" y="115" class="t-mute" font-size="11" text-anchor="middle">blue: FORW (next) links    red: BACK (prev) links</text><text x="240" y="135" class="t-mute" font-size="11" text-anchor="middle">FORW[2] = 0 and BACK[5] = 0 end the two directions</text></svg>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">FIRST = 5, LAST = 2, AVAIL = 3. Traverse forwards and backwards, then delete 52 (row 4) and give the changed cells.</p>
<p class="sol">Solution</p>
<ol><li>Forward: 5 (14) → FORW[5] = 1 (33) → 4 (52) → 7 (61) → 2 (70) → 0.</li>
<li>Backward: 2 (70) → BACK[2] = 7 (61) → 4 (52) → 1 (33) → 5 (14) → 0.</li>
<li>Delete LOC = 4: FORW[BACK[4]] := FORW[4], i.e. FORW[1] := 7; BACK[FORW[4]] := BACK[4], i.e. BACK[7] := 1.</li>
<li>Return row 4 to AVAIL: FORW[4] := AVAIL = 3; AVAIL := 4.</li></ol>
<p class="ans">Answer: 14, 33, 61, 70 forwards and 70, 61, 33, 14 backwards; changed cells FORW[1] = 7, BACK[7] = 1, FORW[4] = 3, AVAIL = 4. (Checked by a program running the same assignments.)</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>Every doubly-linked operation has a "forward half" and a "backward half". In an answer, write them as a pair of lines, and add the NULL checks: <code>if (loc-&gt;prev)</code> for the first node and <code>if (loc-&gt;next)</code> for the last. Missing one NULL check is the most common reason for lost marks.</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Show answer: how many links change to delete a middle node of a doubly linked list?</button><div hidden><p>Two: the predecessor's next and the successor's prev. (Inserting in the middle changes four: two in the new node and one in each neighbour.)</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: what goes wrong if you write loc->next->prev = loc->prev when LOC is the last node?</button><div hidden><p>loc->next is NULL, so this dereferences NULL and crashes. Guard it with <code>if (loc-&gt;next != NULL)</code>.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: a node P in the middle of a doubly linked list. What are P->next->prev and P->prev->next?</button><div hidden><p>Both are P itself. This invariant is a quick check that your link changes are consistent.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Updating only NEXT links and forgetting PREV links (or the other way round): forward traversal works but backward traversal breaks.</li>
<li><code>start-&gt;prev = newp</code> when start is NULL (empty list): crash. Always check before touching a neighbour.</li>
<li>In delete, writing <code>loc-&gt;next-&gt;prev = ...</code> when LOC is the last node (loc-&gt;next is NULL).</li>
<li>Forgetting to set PREV of the new first node to NULL after deleting the first node.</li>
<li>Saying a doubly list "uses less memory" or "is faster for everything": it uses more memory and more link updates per insertion.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Doubly node fields</div><div class="bk">PREV (back link), DATA, NEXT (forward link). 24 bytes for an int on 64-bit.</div></div>
<div class="flip"><div class="fr">Invariant for a middle node P</div><div class="bk">P->next->prev = P and P->prev->next = P.</div></div>
<div class="flip"><div class="fr">Links changed: insert in middle / delete middle</div><div class="bk">4 / 2.</div></div>
<div class="flip"><div class="fr">Delete node LOC (address known)</div><div class="bk">prev->next = next; next->prev = prev (with NULL checks); free LOC. O(1).</div></div>
<div class="flip"><div class="fr">Insert before LOC: which link last?</div><div class="bk">LOC->prev = NEW, after NEW->prev and LOC->prev->next are set.</div></div>
<div class="flip"><div class="fr">Empty circular doubly list with header</div><div class="bk">HEAD->next = HEAD and HEAD->prev = HEAD.</div></div>
<div class="flip"><div class="fr">Main costs of a doubly list</div><div class="bk">One extra pointer per node and twice the link updates.</div></div>
<div class="flip"><div class="fr">Two-way list in arrays</div><div class="bk">INFO, FORW, BACK with FIRST and LAST; free rows linked via FORW.</div></div>
</div>

`,
  quiz: [
    {q: 'In a doubly linked list, for any node P that has both neighbours:', o: ['NEXT[P] = PREV[P]', 'NEXT[PREV[P]] = P and PREV[NEXT[P]] = P', 'PREV[PREV[P]] = P', 'NEXT[NEXT[P]] = P'], a: 1, w: 'The predecessor points forward to P and the successor points back to P.'},
    {q: 'How many link fields change when a node is inserted in the middle of a doubly linked list?', o: ['1', '2', '3', '4'], a: 3, w: 'NEXT[LOCA], NEXT[NEW], PREV[LOCB], PREV[NEW].'},
    {q: 'Deleting a node whose address LOC is known takes, in a doubly linked list:', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], a: 0, w: 'PREV[LOC] gives the predecessor directly, so no search is needed.'},
    {q: 'In a circular doubly linked list with header HEAD, the last node is:', o: ['NEXT[HEAD]', 'PREV[HEAD]', 'HEAD', 'NULL'], a: 1, w: 'The header\'s PREV pointer points to the last node, so it is found in O(1).'},
    {q: 'An empty circular doubly linked list with header satisfies:', o: ['HEAD = NULL', 'NEXT[HEAD] = NULL', 'NEXT[HEAD] = PREV[HEAD] = HEAD', 'PREV[HEAD] = NULL'], a: 2, w: 'With no data nodes the header points to itself in both directions.'},
    {q: 'Which is a disadvantage of a doubly linked list compared with a singly linked list?', o: ['Cannot be traversed backwards', 'Extra memory for the PREV pointer and more updates per insertion', 'Cannot store integers', 'Cannot be made circular'], a: 1, w: 'Each node stores one more pointer, and insertion/deletion must keep both directions consistent.'},
    {q: 'To insert at the front of a circular doubly linked list with header, call INSTWL with LOCA =', o: ['PREV[HEAD]', 'HEAD', 'NEXT[NEXT[HEAD]]', 'NULL'], a: 1, w: 'The front is "after the header"; the end is "after PREV[HEAD]".'},
    {q: "Given only a pointer LOC to a node, which operation is O(1) in a doubly linked list but O(n) in a singly linked list (with START)?", o: ["Insert after LOC", "Insert before LOC", "Read LOC->data", "Traverse the list"], a: 1, w: "Inserting before LOC needs the predecessor; a doubly list has it in LOC->prev, a singly list must search from START. Insert after LOC is O(1) in both; traversal is O(n) in both."},
    {q: "Inserting NEW before LOC, which statement must come LAST?", o: ["NEW->next = LOC", "NEW->prev = LOC->prev", "LOC->prev->next = NEW", "LOC->prev = NEW"], a: 3, w: "LOC->prev is read by the other statements; overwriting it first would lose the old predecessor."},
    {q: "Deleting the last node LOC of a doubly linked list (LOC->next = NULL), which statement must be skipped?", o: ["loc->prev->next = loc->next", "loc->next->prev = loc->prev", "free(loc)", "none"], a: 1, w: "loc->next is NULL, so loc->next->prev would dereference NULL. The predecessor's next simply becomes NULL."},
    {q: "FIRST = 5, FORW[5] = 1, FORW[1] = 4, FORW[4] = 0; INFO[5] = A, INFO[1] = B, INFO[4] = C. What is BACK[4]?", o: ["5", "1", "0", "4"], a: 1, w: "The node before row 4 in the forward order is row 1, so BACK[4] = 1. BACK[5] would be 0 (first node)."},
    {q: "Sorted insertion of 30 into 10 ⇄ 20 ⇄ 30 ⇄ 40 (equal keys after existing ones) places the new 30:", o: ["Before the old 30", "After the old 30, before 40", "At the end", "At the front"], a: 1, w: "The walk advances while ptr->next->data <= item, so it passes the old 30 and inserts after it."},
    {q: "Spot the error in delete-first of a doubly list: temp = start; start = start->next; start->prev = NULL; free(temp);", o: ["Nothing is wrong", "It crashes if the list had only one node", "It frees the wrong node", "prev should point to temp"], a: 1, w: "With one node, start becomes NULL and start->prev dereferences NULL. Check if (start != NULL) before setting prev."},
    {q: "Compared with a singly linked list of n int nodes on a 64-bit machine, a doubly linked list needs extra memory of about:", o: ["n × 4 bytes", "n × 8 bytes", "n × 16 bytes", "none"], a: 1, w: "One extra 8-byte pointer per node: 24 bytes against 16 bytes, i.e. 8n more bytes."}
  ],
  exam: [
    {q: 'Write algorithms and C functions to insert a node at the beginning, at the end and after a given node of a doubly linked list. Draw diagrams showing the changed pointers. (10 marks)', m: 10, ans: String.raw`<p><b>Beginning:</b> NEW from AVAIL; DATA[NEW] := ITEM; PREV[NEW] := NULL; NEXT[NEW] := START; if START ≠ NULL then PREV[START] := NEW; START := NEW.</p>
<pre><code>struct dnode *dinsert_beg(struct dnode *start, int item) {
    struct dnode *newp = dgetnode(item);
    newp-&gt;next = start;                  /* NEXT[NEW] := START  */
    if (start != NULL)
        start-&gt;prev = newp;              /* PREV[START] := NEW  */
    return newp;                         /* START := NEW        */
}</code></pre>
<p><b>End:</b> NEXT[NEW] := NULL; if START = NULL then START := NEW; else walk PTR to the node with NEXT[PTR] = NULL; NEXT[PTR] := NEW; PREV[NEW] := PTR.</p>
<pre><code>struct dnode *dinsert_end(struct dnode *start, int item) {
    struct dnode *newp = dgetnode(item), *ptr;
    if (start == NULL) return newp;
    ptr = start;
    while (ptr-&gt;next != NULL)            /* find last node */
        ptr = ptr-&gt;next;
    ptr-&gt;next = newp;                    /* NEXT[LAST] := NEW */
    newp-&gt;prev = ptr;                    /* PREV[NEW] := LAST */
    return start;
}</code></pre>
<p><b>After LOCA (INSTWL):</b> LOCB := NEXT[LOCA]; NEXT[LOCA] := NEW; NEXT[NEW] := LOCB; PREV[NEW] := LOCA; if LOCB ≠ NULL then PREV[LOCB] := NEW.</p>
<pre><code>void dinsert_after(struct dnode *loca, int item) {  /* loca != NULL */
    struct dnode *newp = dgetnode(item);
    struct dnode *locb = loca-&gt;next;     /* may be NULL */
    newp-&gt;prev = loca;                   /* PREV[NEW] := LOCA */
    newp-&gt;next = locb;                   /* NEXT[NEW] := LOCB */
    loca-&gt;next = newp;                   /* NEXT[LOCA] := NEW */
    if (locb != NULL)
        locb-&gt;prev = newp;               /* PREV[LOCB] := NEW */
}</code></pre>
<p>Complexities: beginning $O(1)$, end $O(n)$ ($O(1)$ with LAST), after LOCA $O(1)$. Diagrams as in sections 3 to 5 (four dashed links for the middle case).</p>`},
    {q: 'Write an algorithm and a C function to delete the node containing ITEM from a doubly linked list, handling the first, middle and last node cases. Why is no trailing pointer needed? (8 marks)', m: 8, ans: String.raw`<pre><code>1. PTR := START; repeat while PTR ≠ NULL and DATA[PTR] ≠ ITEM: PTR := NEXT[PTR].
2. If PTR = NULL: Write "not found", Exit.  Set LOC := PTR.
3. If PREV[LOC] ≠ NULL then NEXT[PREV[LOC]] := NEXT[LOC] else START := NEXT[LOC].
4. If NEXT[LOC] ≠ NULL then PREV[NEXT[LOC]] := PREV[LOC].
5. NEXT[LOC] := AVAIL; AVAIL := LOC.  6. Exit.</code></pre>
<pre><code>struct dnode *ddelete_item(struct dnode *start, int item) {
    struct dnode *loc = start;
    while (loc != NULL &amp;&amp; loc-&gt;data != item)
        loc = loc-&gt;next;
    if (loc == NULL) { printf("%d not in list\n", item); return start; }
    if (loc-&gt;prev != NULL)
        loc-&gt;prev-&gt;next = loc-&gt;next;     /* NEXT[PREV[LOC]] := NEXT[LOC] */
    else
        start = loc-&gt;next;               /* deleting the first node      */
    if (loc-&gt;next != NULL)
        loc-&gt;next-&gt;prev = loc-&gt;prev;     /* PREV[NEXT[LOC]] := PREV[LOC] */
    free(loc);
    return start;
}</code></pre>
<p>No trailing pointer is needed because PREV[LOC] already gives the predecessor. Search $O(n)$, unlinking $O(1)$. Example: deleting 20 from 10 ⇄ 20 ⇄ 30 sets NEXT[10] := 30 and PREV[30] := 10.</p>`},
    {q: 'What is a circular doubly linked list? Write C functions to insert at the front and at the end and to delete a node in a circular doubly linked list with a header node. State the complexity. (8 marks)', m: 8, ans: String.raw`<p>A two-way list in which NEXT of the last node points to the first (or the header) and PREV of the first points to the last. With a header HEAD: empty when NEXT[HEAD] = PREV[HEAD] = HEAD; first = NEXT[HEAD]; last = PREV[HEAD].</p>
<pre><code>/* Circular doubly linked list with a header node HEAD.
   Empty list: HEAD-&gt;next == HEAD-&gt;prev == HEAD.  */
struct dnode *cd_create(void) {
    struct dnode *head = dgetnode(0);
    head-&gt;next = head-&gt;prev = head;
    return head;
}

void cd_insert_after(struct dnode *loca, int item) {  /* INSTWL */
    struct dnode *newp = dgetnode(item);
    struct dnode *locb = loca-&gt;next;     /* never NULL in a circular list */
    newp-&gt;prev = loca;
    newp-&gt;next = locb;
    loca-&gt;next = newp;
    locb-&gt;prev = newp;
}

void cd_insert_front(struct dnode *head, int item) { cd_insert_after(head, item); }
void cd_insert_end(struct dnode *head, int item)   { cd_insert_after(head-&gt;prev, item); }

void cd_delete(struct dnode *head, struct dnode *loc) {   /* DELTWL */
    if (loc == head) { printf("Cannot delete header\n"); return; }
    loc-&gt;prev-&gt;next = loc-&gt;next;
    loc-&gt;next-&gt;prev = loc-&gt;prev;
    free(loc);
}

void cd_display(struct dnode *head) {
    struct dnode *ptr;
    if (head-&gt;next == head) { printf("List is empty\n"); return; }
    for (ptr = head-&gt;next; ptr != head; ptr = ptr-&gt;next)
        printf("%d ", ptr-&gt;data);
    printf("\n");
}</code></pre>
<p>Every operation is $O(1)$ with no special cases, because every node, including the first and last, has a predecessor and successor.</p>`},
    {q: 'Compare singly and doubly linked lists (at least six points). (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Singly</th><th class="l">Doubly</th></tr>
<tr><td class="l">Node fields</td><td class="l">DATA, NEXT</td><td class="l">PREV, DATA, NEXT</td></tr>
<tr><td class="l">Memory</td><td class="l">less (1 pointer)</td><td class="l">more (2 pointers)</td></tr>
<tr><td class="l">Direction</td><td class="l">forward only</td><td class="l">forward and backward</td></tr>
<tr><td class="l">Delete given node</td><td class="l">needs predecessor search, $O(n)$</td><td class="l">$O(1)$</td></tr>
<tr><td class="l">Delete last with tail</td><td class="l">$O(n)$</td><td class="l">$O(1)$</td></tr>
<tr><td class="l">Insertion cost</td><td class="l">2 links</td><td class="l">4 links</td></tr>
<tr><td class="l">Uses</td><td class="l">stack, simple queue</td><td class="l">deque, browser history, undo/redo, LRU cache</td></tr></table></div>`},
    {q: "Write C functions to (a) insert a node before a given node LOC and (b) delete a given node LOC of a doubly linked list, each in O(1). Explain the order of the link assignments in (a) and handle the first and last node cases. (8 marks)", m: 8, ans: "<pre><code>/* insert ITEM before node LOC (loc != NULL): O(1), no search for the predecessor */\nstruct dnode *dinsert_before(struct dnode *start, struct dnode *loc, int item) {\n    struct dnode *newp = dgetnode(item);\n    newp-&gt;next = loc;             /* 1. new -&gt; LOC                 */\n    newp-&gt;prev = loc-&gt;prev;       /* 2. new &lt;- LOC's old previous  */\n    if (loc-&gt;prev != NULL)\n        loc-&gt;prev-&gt;next = newp;   /* 3. old previous -&gt; new        */\n    else\n        start = newp;             /*    LOC was first: new START   */\n    loc-&gt;prev = newp;             /* 4. LOC &lt;- new (do this last)  */\n    return start;\n}</code></pre><pre><code>/* delete node LOC (address known): O(1) */\nstruct dnode *ddelete_node(struct dnode *start, struct dnode *loc) {\n    if (loc-&gt;prev != NULL) loc-&gt;prev-&gt;next = loc-&gt;next;   /* bypass forward  */\n    else start = loc-&gt;next;                               /* LOC was first    */\n    if (loc-&gt;next != NULL) loc-&gt;next-&gt;prev = loc-&gt;prev;   /* bypass backward */\n    free(loc);\n    return start;\n}</code></pre><p><b>Order in (a):</b> steps 2 and 3 read LOC→prev; step 4 overwrites it, so it must be last. Doing step 4 first makes NEW→prev = NEW and loses the old predecessor.</p>\n<p><b>Edge cases:</b> LOC first (LOC→prev = NULL): NEW becomes START in (a), and START moves to LOC→next in (b). LOC last: in (b) skip <code>loc-&gt;next-&gt;prev</code>. A single-node list in (b) gives START = NULL.</p>\n<p><b>Example:</b> 10 ⇄ 20 ⇄ 30 ⇄ 40, insert 25 before 30 → 10 ⇄ 20 ⇄ 25 ⇄ 30 ⇄ 40; delete 25 again restores the list.</p>\n<p>Marks: (a) 3, (b) 3, ordering and edge cases 2.</p>"},
    {q: "A two-way list is stored in arrays INFO, FORW, BACK (rows 1 to 8) with FIRST = 5, LAST = 2, AVAIL = 3: INFO = [33, 70, –, 52, 14, –, 61, –], FORW = [4, 0, 6, 7, 1, 8, 2, 0], BACK = [5, 7, –, 1, 0, –, 4, –]. (a) Traverse it in both directions. (b) Delete 52, giving the changed cells. (c) Then insert 40 between 33 and 61. (8 marks)", m: 8, ans: "<p><b>(a)</b> Forward 5 → 1 → 4 → 7 → 2: 14, 33, 52, 61, 70. Backward 2 → 7 → 4 → 1 → 5: 70, 61, 52, 33, 14.</p>\n<p><b>(b)</b> LOC = 4: FORW[BACK[4]] = FORW[1] := FORW[4] = 7; BACK[FORW[4]] = BACK[7] := BACK[4] = 1; FORW[4] := AVAIL = 3; AVAIL := 4.</p>\n<p><b>(c)</b> NEW := AVAIL = 4; AVAIL := FORW[4] = 3. INFO[4] := 40. LOCA = 1 (33), LOCB = 7 (61): FORW[4] := 7, BACK[4] := 1, FORW[1] := 4, BACK[7] := 4.</p>\n<p>Final forward: 14, 33, 40, 61, 70; backward: 70, 61, 40, 33, 14; AVAIL = 3 → 6 → 8.</p>\n<p>Marks: (a) 2, (b) 3, (c) 3.</p>"},
    {q: "Write a C function to insert an element into a sorted doubly linked list so that it stays sorted. Show the list after inserting 40, 10, 30, 20, 50, 30 into an empty list, and give the backward traversal. (6 marks)", m: 6, ans: "<pre><code>struct dnode *dinsert_sorted(struct dnode *start, int item) {\n    struct dnode *newp = dgetnode(item), *ptr;\n    if (start == NULL) return newp;\n    if (item &lt; start-&gt;data) {                 /* new first node */\n        newp-&gt;next = start; start-&gt;prev = newp; return newp;\n    }\n    ptr = start;\n    while (ptr-&gt;next != NULL &amp;&amp; ptr-&gt;next-&gt;data &lt;= item)\n        ptr = ptr-&gt;next;                      /* ptr = node to insert after */\n    newp-&gt;next = ptr-&gt;next;\n    newp-&gt;prev = ptr;\n    if (ptr-&gt;next != NULL) ptr-&gt;next-&gt;prev = newp;\n    ptr-&gt;next = newp;\n    return start;\n}</code></pre><p>After each insertion: 40; 10 ⇄ 40; 10 ⇄ 30 ⇄ 40; 10 ⇄ 20 ⇄ 30 ⇄ 40; 10 ⇄ 20 ⇄ 30 ⇄ 40 ⇄ 50; 10 ⇄ 20 ⇄ 30 ⇄ 30 ⇄ 40 ⇄ 50.</p>\n<p>Backward: 50 40 30 30 20 10 (output of the compiled program). Each insertion $O(n)$.</p>\n<p>Marks: code 4 (front case 1, walk 1, four links 2), trace 2.</p>"}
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
})(root, true); }
});

COURSE.lessons.push({
  id: 'm2-7',
  mod: 2,
  title: 'Linked stack and linked queue',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">The Module 1 stack and queue were limited by their arrays. Built on linked lists they never fill up (until memory runs out): a stack is a list where we insert and delete at the front, and a queue is a list where we insert at the rear and delete at the front.</p>

<h2>1. Linked stack</h2>
<div class="box def"><p class="t">Key idea: linked stack</p>
<ul>
<li>The START pointer is called <b>TOP</b>; the first node is the top of the stack. Empty stack: TOP = NULL.</li>
<li><b>PUSH</b> = insert at the beginning; <b>POP</b> = delete the first node. Both $O(1)$.</li>
<li><b>Overflow</b> only when AVAIL = NULL (malloc returns NULL); there is no MAX. <b>Underflow</b> when TOP = NULL.</li>
<li>Why the front? Inserting and deleting at the front are both $O(1)$; at the end, deletion is $O(n)$.</li>
</ul></div>
<svg viewBox="0 0 352 284" class="fig" role="img" aria-label="Linked stack with TOP pointing to 6, then 9, then 4" style="max-width:352px"><text x="4" y="13" fill="currentColor" font-size="12">Stack after push 4, push 9, push 6 (top = 6)</text><text x="6" y="43" class="t-amber" font-weight="bold" font-size="12">TOP</text><line x1="31.6" y1="39" x2="43.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="46.5,39 39.5,42.5 39.5,35.5"/><rect x="46.5" y="24" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="59.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">6</text><line x1="72.5" y1="24" x2="72.5" y2="54" stroke="currentColor"/><circle cx="82.5" cy="39" r="2.5" fill="currentColor"/><line x1="82.5" y1="39" x2="123.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="126.5,39 119.5,42.5 119.5,35.5"/><rect x="126.5" y="24" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="139.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">9</text><line x1="152.5" y1="24" x2="152.5" y2="54" stroke="currentColor"/><circle cx="162.5" cy="39" r="2.5" fill="currentColor"/><line x1="162.5" y1="39" x2="203.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="206.5,39 199.5,42.5 199.5,35.5"/><rect x="206.5" y="24" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="219.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="232.5" y1="24" x2="232.5" y2="54" stroke="currentColor"/><line x1="235.5" y1="51" x2="249.5" y2="27" stroke="currentColor"/><text x="4" y="81" fill="currentColor" font-size="12">push(2): new node in front, TOP := NEW</text><text x="6" y="153" class="t-amber" font-weight="bold" font-size="12">TOP</text><line x1="31.6" y1="149" x2="43.5" y2="149" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="46.5,149 39.5,152.5 39.5,145.5"/><rect x="46.5" y="134" width="46" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="59.5" y="153" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="72.5" y1="134" x2="72.5" y2="164" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><circle cx="82.5" cy="149" r="2.5" fill="currentColor"/><line x1="82.5" y1="149" x2="123.5" y2="149" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="126.5,149 119.5,152.5 119.5,145.5"/><text x="69.5" y="100" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">NEW</text><line x1="69.5" y1="104" x2="69.5" y2="130" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="69.5,133 66,126 73,126"/><rect x="126.5" y="134" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="139.5" y="153" fill="currentColor" font-size="12" text-anchor="middle">6</text><line x1="152.5" y1="134" x2="152.5" y2="164" stroke="currentColor"/><circle cx="162.5" cy="149" r="2.5" fill="currentColor"/><line x1="162.5" y1="149" x2="203.5" y2="149" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="206.5,149 199.5,152.5 199.5,145.5"/><rect x="206.5" y="134" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="219.5" y="153" fill="currentColor" font-size="12" text-anchor="middle">9</text><line x1="232.5" y1="134" x2="232.5" y2="164" stroke="currentColor"/><circle cx="242.5" cy="149" r="2.5" fill="currentColor"/><line x1="242.5" y1="149" x2="283.5" y2="149" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="286.5,149 279.5,152.5 279.5,145.5"/><rect x="286.5" y="134" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="299.5" y="153" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="312.5" y1="134" x2="312.5" y2="164" stroke="currentColor"/><line x1="315.5" y1="161" x2="329.5" y2="137" stroke="currentColor"/><text x="4" y="191" fill="currentColor" font-size="12">pop(): TOP := NEXT[TOP], old top freed</text><text x="6" y="263" class="t-amber" font-weight="bold" font-size="12">TOP</text><path d="M16.8 248 C16.8 204 136.5 200 136.5 240" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="136.5,244 133,237 140,237"/><rect x="46.5" y="244" width="46" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="59.5" y="263" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="72.5" y1="244" x2="72.5" y2="274" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="46.5" y1="278" x2="92.5" y2="240" stroke="currentColor"/><circle cx="82.5" cy="259" r="2.5" fill="currentColor"/><line x1="82.5" y1="259" x2="123.5" y2="259" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="126.5,259 119.5,262.5 119.5,255.5"/><text x="69.5" y="210" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">TEMP</text><line x1="69.5" y1="214" x2="69.5" y2="240" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="69.5,243 66,236 73,236"/><rect x="126.5" y="244" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="139.5" y="263" fill="currentColor" font-size="12" text-anchor="middle">6</text><line x1="152.5" y1="244" x2="152.5" y2="274" stroke="currentColor"/><circle cx="162.5" cy="259" r="2.5" fill="currentColor"/><line x1="162.5" y1="259" x2="203.5" y2="259" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="206.5,259 199.5,262.5 199.5,255.5"/><rect x="206.5" y="244" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="219.5" y="263" fill="currentColor" font-size="12" text-anchor="middle">9</text><line x1="232.5" y1="244" x2="232.5" y2="274" stroke="currentColor"/><circle cx="242.5" cy="259" r="2.5" fill="currentColor"/><line x1="242.5" y1="259" x2="283.5" y2="259" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="286.5,259 279.5,262.5 279.5,255.5"/><rect x="286.5" y="244" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="299.5" y="263" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="312.5" y1="244" x2="312.5" y2="274" stroke="currentColor"/><line x1="315.5" y1="271" x2="329.5" y2="247" stroke="currentColor"/></svg>
<pre><code>Procedure PUSH_LINKSTACK(DATA, NEXT, TOP, AVAIL, ITEM)
1. [Available space?] If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. [Remove first node from AVAIL list]
   Set NEW := AVAIL and AVAIL := NEXT[AVAIL].
3. Set DATA[NEW] := ITEM.               [Copies ITEM into new node]
4. Set NEXT[NEW] := TOP.                [New node points to the original top node]
5. Set TOP := NEW.                      [Reset TOP to point to the new node]
6. Exit.

Procedure POP_LINKSTACK(DATA, NEXT, TOP, AVAIL, ITEM)
1. [Stack has an item to be removed?]
   If TOP = NULL, then: Write: UNDERFLOW, and Exit.
2. Set ITEM := DATA[TOP].               [Copies the top element into ITEM]
3. Set TEMP := TOP and TOP := NEXT[TOP].  [Remember old TOP, move TOP to next node]
4. [Return deleted node to the AVAIL list]
   Set NEXT[TEMP] := AVAIL and AVAIL := TEMP.
5. Exit.</code></pre>
<pre><code>struct node *top = NULL;                 /* empty stack: TOP = NULL */

void push(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) { printf("OVERFLOW\n"); return; }  /* AVAIL = NULL */
    newp-&gt;data = item;                   /* DATA[NEW] := ITEM */
    newp-&gt;next = top;                    /* NEXT[NEW] := TOP  */
    top = newp;                          /* TOP := NEW        */
}

int pop(void) {
    struct node *temp;
    int item;
    if (top == NULL) { printf("UNDERFLOW\n"); return -1; }
    item = top-&gt;data;                    /* ITEM := DATA[TOP]            */
    temp = top;                          /* TEMP := TOP                  */
    top = top-&gt;next;                     /* TOP := NEXT[TOP]             */
    free(temp);                          /* NEXT[TEMP] := AVAIL; AVAIL := TEMP */
    return item;
}

int peek(void) {
    if (top == NULL) { printf("Stack is empty\n"); return -1; }
    return top-&gt;data;
}

void display_stack(void) {
    struct node *ptr;
    if (top == NULL) { printf("Stack is empty\n"); return; }
    for (ptr = top; ptr != NULL; ptr = ptr-&gt;next)
        printf("%d ", ptr-&gt;data);        /* top to bottom */
    printf("\n");
}</code></pre>
<p>Compare with the array stack of Module 1: <code>top</code> was an index starting at −1 and push had to check <code>top == MAX − 1</code>. Here <code>top</code> is a pointer starting at NULL and push only checks that malloc succeeded.</p>

<h2>2. Linked queue</h2>
<div class="box def"><p class="t">Key idea: linked queue</p>
<ul>
<li>Two pointers: <b>FRONT</b> (first node, where deletion happens) and <b>REAR</b> (last node, where insertion happens). Empty queue: FRONT = NULL (and REAR = NULL).</li>
<li><b>Insert (enqueue)</b> = insert after REAR, $O(1)$ thanks to the REAR pointer.</li>
<li><b>Delete (dequeue)</b> = delete the first node, $O(1)$.</li>
<li>No "queue full" or wasted-space problem, so no circular array trick is needed.</li>
</ul></div>
<svg viewBox="0 0 371 326" class="fig" role="img" aria-label="Linked queue: FRONT at 20, REAR at 40; enqueue 50 links after REAR; dequeue moves FRONT" style="max-width:371px"><text x="4" y="13" fill="currentColor" font-size="12">Queue 20, 30, 40</text><text x="6" y="85" class="t-amber" font-weight="bold" font-size="12">FRONT</text><line x1="46" y1="81" x2="58.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,81 54.5,84.5 54.5,77.5"/><rect x="61.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="85" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="88.5" y1="66" x2="88.5" y2="96" stroke="currentColor"/><circle cx="98.5" cy="81" r="2.5" fill="currentColor"/><line x1="98.5" y1="81" x2="139.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,81 135.5,84.5 135.5,77.5"/><rect x="142.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="85" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="169.5" y1="66" x2="169.5" y2="96" stroke="currentColor"/><circle cx="179.5" cy="81" r="2.5" fill="currentColor"/><line x1="179.5" y1="81" x2="220.5" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,81 216.5,84.5 216.5,77.5"/><rect x="223.5" y="66" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="85" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="250.5" y1="66" x2="250.5" y2="96" stroke="currentColor"/><line x1="253.5" y1="93" x2="267.5" y2="69" stroke="currentColor"/><text x="247" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">REAR</text><line x1="247" y1="36" x2="247" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="247,65 243.5,58 250.5,58"/><text x="4" y="123" fill="currentColor" font-size="12">enqueue(50): NEXT[REAR] := NEW; REAR := NEW</text><text x="6" y="195" class="t-amber" font-weight="bold" font-size="12">FRONT</text><line x1="46" y1="191" x2="58.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,191 54.5,194.5 54.5,187.5"/><rect x="61.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="75" y="195" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="88.5" y1="176" x2="88.5" y2="206" stroke="currentColor"/><circle cx="98.5" cy="191" r="2.5" fill="currentColor"/><line x1="98.5" y1="191" x2="139.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,191 135.5,194.5 135.5,187.5"/><rect x="142.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="195" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="169.5" y1="176" x2="169.5" y2="206" stroke="currentColor"/><circle cx="179.5" cy="191" r="2.5" fill="currentColor"/><line x1="179.5" y1="191" x2="220.5" y2="191" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,191 216.5,194.5 216.5,187.5"/><rect x="223.5" y="176" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="195" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="250.5" y1="176" x2="250.5" y2="206" stroke="currentColor"/><circle cx="260.5" cy="191" r="2.5" fill="currentColor"/><line x1="260.5" y1="191" x2="301.5" y2="191" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="304.5,191 297.5,194.5 297.5,187.5"/><rect x="304.5" y="176" width="47" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="318" y="195" fill="currentColor" font-size="12" text-anchor="middle">50</text><line x1="331.5" y1="176" x2="331.5" y2="206" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="334.5" y1="203" x2="348.5" y2="179" stroke="currentColor"/><text x="328" y="142" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">REAR</text><line x1="328" y1="146" x2="328" y2="172" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="328,175 324.5,168 331.5,168"/><text x="4" y="233" fill="currentColor" font-size="12">dequeue(): FRONT := NEXT[FRONT]; free old front</text><text x="6" y="305" class="t-amber" font-weight="bold" font-size="12">FRONT</text><path d="M24 290 C24 246 152.5 242 152.5 282" stroke="currentColor" fill="none" stroke-dasharray="4 3"/><polygon fill="currentColor" stroke="none" points="152.5,286 149,279 156,279"/><rect x="61.5" y="286" width="47" height="30" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="75" y="305" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="88.5" y1="286" x2="88.5" y2="316" class="s-green" stroke-width="2" stroke-dasharray="4 3"/><line x1="61.5" y1="320" x2="108.5" y2="282" stroke="currentColor"/><circle cx="98.5" cy="301" r="2.5" fill="currentColor"/><line x1="98.5" y1="301" x2="139.5" y2="301" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="142.5,301 135.5,304.5 135.5,297.5"/><rect x="142.5" y="286" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="156" y="305" fill="currentColor" font-size="12" text-anchor="middle">30</text><line x1="169.5" y1="286" x2="169.5" y2="316" stroke="currentColor"/><circle cx="179.5" cy="301" r="2.5" fill="currentColor"/><line x1="179.5" y1="301" x2="220.5" y2="301" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="223.5,301 216.5,304.5 216.5,297.5"/><rect x="223.5" y="286" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="237" y="305" fill="currentColor" font-size="12" text-anchor="middle">40</text><line x1="250.5" y1="286" x2="250.5" y2="316" stroke="currentColor"/><circle cx="260.5" cy="301" r="2.5" fill="currentColor"/><line x1="260.5" y1="301" x2="301.5" y2="301" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="304.5,301 297.5,304.5 297.5,297.5"/><rect x="304.5" y="286" width="47" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="318" y="305" fill="currentColor" font-size="12" text-anchor="middle">50</text><line x1="331.5" y1="286" x2="331.5" y2="316" stroke="currentColor"/><line x1="334.5" y1="313" x2="348.5" y2="289" stroke="currentColor"/><text x="328" y="252" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">REAR</text><line x1="328" y1="256" x2="328" y2="282" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="328,285 324.5,278 331.5,278"/></svg>
<pre><code>Procedure LINKQ_INSERT(DATA, NEXT, FRONT, REAR, AVAIL, ITEM)
1. [Available space?] If AVAIL = NULL, then: Write: OVERFLOW, and Exit.
2. [Remove first node from AVAIL list]
   Set NEW := AVAIL and AVAIL := NEXT[AVAIL].
3. Set DATA[NEW] := ITEM and NEXT[NEW] := NULL.  [Copy ITEM; new node is last]
4. If FRONT = NULL, then: Set FRONT := REAR := NEW.  [Queue was empty]
   Else: Set NEXT[REAR] := NEW and REAR := NEW.
5. Exit.

Procedure LINKQ_DELETE(DATA, NEXT, FRONT, REAR, AVAIL, ITEM)
1. [Linked queue empty?] If FRONT = NULL, then: Write: UNDERFLOW, and Exit.
2. Set TEMP := FRONT.                   [Remember the front node]
3. Set ITEM := DATA[TEMP].
4. Set FRONT := NEXT[TEMP].             [Reset FRONT to the next node]
5. If FRONT = NULL, then: Set REAR := NULL.   [Queue became empty]
6. [Return the deleted node to the AVAIL list]
   Set NEXT[TEMP] := AVAIL and AVAIL := TEMP.
7. Exit.</code></pre>
<pre><code>struct node *front = NULL, *rear = NULL;  /* empty queue */

void enqueue(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) { printf("OVERFLOW\n"); return; }
    newp-&gt;data = item;
    newp-&gt;next = NULL;                   /* new node will be the last */
    if (front == NULL)                   /* queue was empty           */
        front = rear = newp;
    else {
        rear-&gt;next = newp;               /* NEXT[REAR] := NEW */
        rear = newp;                     /* REAR := NEW       */
    }
}

int dequeue(void) {
    struct node *temp;
    int item;
    if (front == NULL) { printf("UNDERFLOW\n"); return -1; }
    temp = front;
    item = temp-&gt;data;
    front = front-&gt;next;                 /* FRONT := NEXT[FRONT] */
    if (front == NULL)                   /* queue became empty   */
        rear = NULL;
    free(temp);
    return item;
}

void display_queue(void) {
    struct node *ptr;
    if (front == NULL) { printf("Queue is empty\n"); return; }
    for (ptr = front; ptr != NULL; ptr = ptr-&gt;next)
        printf("%d ", ptr-&gt;data);        /* front to rear */
    printf("\n");
}</code></pre>
<p>Step 5 of the delete is often forgotten: without it REAR would still point to the freed node, and the next enqueue would write into freed memory.</p>

<h2>3. Circular linked queue with one pointer</h2>
<p>Make the queue a circular list and keep only REAR: the front is NEXT[REAR]. One pointer variable, still $O(1)$ for both operations.</p>
<svg viewBox="0 0 256 144" class="fig" role="img" aria-label="Circular linked queue 1, 2, 3 with REAR at 3 and front reached through REAR's link" style="max-width:256px"><text x="4" y="13" fill="currentColor" font-size="12">FRONT is not stored: it is NEXT[REAR]</text><rect x="10" y="66" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="23" y="85" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="36" y1="66" x2="36" y2="96" stroke="currentColor"/><circle cx="46" cy="81" r="2.5" fill="currentColor"/><line x1="46" y1="81" x2="87" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="90,81 83,84.5 83,77.5"/><text x="33" y="32" fill="currentColor" font-size="11" text-anchor="middle">front</text><line x1="33" y1="36" x2="33" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="33,65 29.5,58 36.5,58"/><rect x="90" y="66" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="103" y="85" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="116" y1="66" x2="116" y2="96" stroke="currentColor"/><circle cx="126" cy="81" r="2.5" fill="currentColor"/><line x1="126" y1="81" x2="167" y2="81" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="170,81 163,84.5 163,77.5"/><rect x="170" y="66" width="46" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="183" y="85" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="196" y1="66" x2="196" y2="96" stroke="currentColor"/><circle cx="206" cy="81" r="2.5" fill="currentColor"/><path d="M206 96 C206 124 23 124 23 100" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="23,96 26.5,103 19.5,103"/><text x="193" y="32" class="t-amber" font-weight="bold" font-size="11" text-anchor="middle">REAR</text><line x1="193" y1="36" x2="193" y2="62" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="193,65 189.5,58 196.5,58"/></svg>
<pre><code>/* Circular linked queue: keep only REAR; FRONT is rear-&gt;next. */
struct node *cq_rear = NULL;

void cq_insert(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) { printf("OVERFLOW\n"); return; }
    newp-&gt;data = item;
    if (cq_rear == NULL)
        newp-&gt;next = newp;               /* one node, points to itself */
    else {
        newp-&gt;next = cq_rear-&gt;next;      /* new node points to FRONT   */
        cq_rear-&gt;next = newp;
    }
    cq_rear = newp;
}

int cq_delete(void) {
    struct node *frontp;
    int item;
    if (cq_rear == NULL) { printf("UNDERFLOW\n"); return -1; }
    frontp = cq_rear-&gt;next;
    item = frontp-&gt;data;
    if (frontp == cq_rear)               /* last node leaves */
        cq_rear = NULL;
    else
        cq_rear-&gt;next = frontp-&gt;next;
    free(frontp);
    return item;
}</code></pre>

<h2>4. Other queues on linked lists</h2>
<ul>
<li><b>Priority queue</b> (Lipschutz, one-way list representation): each node holds DATA, a priority number PRN and NEXT, and the list is kept sorted by priority (FIFO among equal priorities). Deletion takes the first node, $O(1)$; insertion walks to the right place, $O(n)$, exactly like inserting into a sorted list (m2-3).</li>
<li><b>Deque:</b> best on a doubly linked list (or circular doubly list with header, m2-6): insertion and deletion at both ends in $O(1)$.</li>
</ul>

<div class="tw"><table>
<tr><th class="l">Operation</th><th>Array stack/queue</th><th>Linked stack/queue</th></tr>
<tr><td class="l">push / pop, enqueue / dequeue</td><td>$O(1)$</td><td>$O(1)$</td></tr>
<tr><td class="l">Size limit</td><td>fixed MAX (static)</td><td>only total memory (dynamic)</td></tr>
<tr><td class="l">Overflow test</td><td>top = MAX − 1, rear = MAX − 1</td><td>AVAIL = NULL (malloc fails)</td></tr>
<tr><td class="l">Underflow test</td><td>top = −1, front = −1</td><td>TOP = NULL, FRONT = NULL</td></tr>
<tr><td class="l">Memory per item</td><td>data only (plus unused slots)</td><td>data + one pointer</td></tr>
<tr><td class="l">Wasted slots in a queue</td><td>yes (fixed by circular array)</td><td>no</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">On an empty linked stack: push 4, push 7, pop, push 9, push 2, pop, push 6. Give the popped values, the final stack from TOP, and the final value of TOP's DATA.</p>
<p class="sol">Solution</p>
<ol><li>push 4: TOP → 4. push 7: TOP → 7 → 4.</li>
<li>pop: returns 7, TOP → 4.</li>
<li>push 9, push 2: TOP → 2 → 9 → 4. pop: returns 2, TOP → 9 → 4.</li>
<li>push 6: TOP → 6 → 9 → 4.</li></ol>
<p class="ans">Answer: popped 7 and 2; stack (top to bottom) 6 9 4; peek = 6. Same result as the array stack of Module 1, with no MAX limit (the compiled program prints "6 9 4").</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">On an empty linked queue: enqueue 10, 20, 30; dequeue; enqueue 40; dequeue three times; dequeue once more; enqueue 5. Show FRONT and REAR at the end.</p>
<p class="sol">Solution</p>
<ol><li>After three enqueues: FRONT → 10 → 20 → 30 ← REAR.</li>
<li>dequeue returns 10; enqueue 40: 20 30 40.</li>
<li>Three dequeues return 20, 30, 40. After the last one FRONT = NULL, so REAR := NULL too.</li>
<li>The next dequeue: FRONT = NULL, UNDERFLOW.</li>
<li>enqueue 5 on the empty queue: FRONT = REAR = new node.</li></ol>
<p class="ans">Answer: queue contains only 5; FRONT and REAR both point to it (compiled program output: "UNDERFLOW", then "5").</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Using memory arrays: TOP = 0 (empty), AVAIL = 3 with free list 3 → 1 → 6 → 0. Push X, push Y, pop. Give TOP, AVAIL and the list after each step.</p>
<p class="sol">Solution</p>
<ol><li>push X: NEW := 3, AVAIL := NEXT[3] = 1, DATA[3] := X, NEXT[3] := TOP = 0, TOP := 3.</li>
<li>push Y: NEW := 1, AVAIL := NEXT[1] = 6, DATA[1] := Y, NEXT[1] := 3, TOP := 1. Stack: Y, X.</li>
<li>pop: ITEM := DATA[1] = Y; TEMP := 1; TOP := NEXT[1] = 3; NEXT[1] := AVAIL = 6; AVAIL := 1.</li></ol>
<p class="ans">Answer: after the pop TOP = 3 (stack: X), AVAIL = 1 with free list 1 → 6 → 0; popped Y. The freed node is reused first: AVAIL itself behaves like a stack.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Your slides push the value 9 onto a linked stack and then pop it, and delete from a linked queue. (The slide figure is a picture, so take the stack TOP → 1 → 7 → 3 → 4 → 2 → 6 → 5 → NULL and the queue FRONT → 5 → 6 → 2 → 4 → 3 → 7 → 1 ← REAR.) Show (a) push 9, (b) pop, (c) insert 9 into the queue, (d) one delete from the queue.</p>
<p class="sol">Solution</p>
<ol><li>(a) Push 9: TOP ≠ NULL, so allocate a node, DATA = 9, NEXT[new] = TOP (node 1), TOP = new. Stack TOP → 9 → 1 → 7 → 3 → 4 → 2 → 6 → 5. (If TOP had been NULL: NEXT[new] = NULL and TOP = new.)</li>
<li>(b) Pop: TOP ≠ NULL, so ITEM = DATA[TOP] = 9, PTR = TOP, TOP = NEXT[TOP] (node 1), free PTR. Popped 9; stack back to TOP → 1 → 7 → 3 → 4 → 2 → 6 → 5.</li>
<li>(c) Queue insert 9: allocate node, DATA = 9, NEXT = NULL; FRONT ≠ NULL so NEXT[REAR] = new and REAR = new. Queue 5 6 2 4 3 7 1 9 (REAR at 9).</li>
<li>(d) Queue delete: FRONT ≠ NULL, so PTR = FRONT (5), FRONT = NEXT[FRONT] (6), free PTR. Deleted 5; queue 6 2 4 3 7 1 9. If FRONT became NULL, REAR would also be set to NULL.</li></ol>
<p class="ans">Answer: popped 9 (stack unchanged overall); queue after the two operations FRONT → 6 → 2 → 4 → 3 → 7 → 1 → 9 ← REAR. A compiled C version of push, pop, insert and delete printed exactly these lists.</p></div>

<div class="box formula"><p class="t">Formula: the four O(1) operations in two lines each</p><p><b>PUSH:</b> NEW→next := TOP; TOP := NEW. <b>POP:</b> ITEM := TOP→data; TEMP := TOP; TOP := TOP→next; free TEMP.</p><p><b>ENQUEUE:</b> NEW→next := NULL; if FRONT = NULL then FRONT := REAR := NEW else REAR→next := NEW, REAR := NEW. <b>DEQUEUE:</b> TEMP := FRONT; FRONT := FRONT→next; if FRONT = NULL then REAR := NULL; free TEMP.</p></div>
<h2>5. Priority queue as a one-way list (with PRN)</h2>
<div class="box def"><p class="t">Definition: priority queue</p><p>A queue in which every element has a priority number PRN; the element with the <b>highest priority</b> (here: the <b>smallest</b> PRN) is deleted first, and elements of equal priority leave in the order they arrived (FIFO).</p></div>
<svg viewBox="0 0 480 120" class="fig" role="img" aria-label="Priority queue as a sorted one-way list: B1, E1, A2, D2, C3; deletion takes the first node" style="max-width:480px"><text x="24" y="64" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">FRONT</text><line x1="44" y1="60" x2="47.0" y2="60.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="52.0,60.0 45.0,63.5 45.0,56.5"/><rect x="52" y="45" width="72" height="30" rx="3" class="s-red f-red" stroke-width="1.5"/><line x1="78" y1="45" x2="78" y2="75" stroke="currentColor" stroke-width="1.2"/><line x1="104" y1="45" x2="104" y2="75" stroke="currentColor" stroke-width="1.2"/><text x="65" y="64" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">B</text><text x="91" y="64" class="t-red" font-size="12" text-anchor="middle">1</text><circle cx="114" cy="60" r="2.5" fill="currentColor"/><line x1="114" y1="60" x2="133.0" y2="60.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="138.0,60.0 131.0,63.5 131.0,56.5"/><rect x="138" y="45" width="72" height="30" rx="3" class="s-red f-red" stroke-width="1.5"/><line x1="164" y1="45" x2="164" y2="75" stroke="currentColor" stroke-width="1.2"/><line x1="190" y1="45" x2="190" y2="75" stroke="currentColor" stroke-width="1.2"/><text x="151" y="64" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">E</text><text x="177" y="64" class="t-red" font-size="12" text-anchor="middle">1</text><circle cx="200" cy="60" r="2.5" fill="currentColor"/><line x1="200" y1="60" x2="219.0" y2="60.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="224.0,60.0 217.0,63.5 217.0,56.5"/><rect x="224" y="45" width="72" height="30" rx="3" class="s-amber f-amber" stroke-width="1.5"/><line x1="250" y1="45" x2="250" y2="75" stroke="currentColor" stroke-width="1.2"/><line x1="276" y1="45" x2="276" y2="75" stroke="currentColor" stroke-width="1.2"/><text x="237" y="64" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">A</text><text x="263" y="64" class="t-amber" font-size="12" text-anchor="middle">2</text><circle cx="286" cy="60" r="2.5" fill="currentColor"/><line x1="286" y1="60" x2="305.0" y2="60.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="310.0,60.0 303.0,63.5 303.0,56.5"/><rect x="310" y="45" width="72" height="30" rx="3" class="s-amber f-amber" stroke-width="1.5"/><line x1="336" y1="45" x2="336" y2="75" stroke="currentColor" stroke-width="1.2"/><line x1="362" y1="45" x2="362" y2="75" stroke="currentColor" stroke-width="1.2"/><text x="323" y="64" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">D</text><text x="349" y="64" class="t-amber" font-size="12" text-anchor="middle">2</text><circle cx="372" cy="60" r="2.5" fill="currentColor"/><line x1="372" y1="60" x2="391.0" y2="60.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="396.0,60.0 389.0,63.5 389.0,56.5"/><rect x="396" y="45" width="72" height="30" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="422" y1="45" x2="422" y2="75" stroke="currentColor" stroke-width="1.2"/><line x1="448" y1="45" x2="448" y2="75" stroke="currentColor" stroke-width="1.2"/><text x="409" y="64" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">C</text><text x="435" y="64" class="t-green" font-size="12" text-anchor="middle">3</text><line x1="451" y1="72" x2="465" y2="48" stroke="currentColor" stroke-width="1.2"/><text x="88" y="30" class="t-mute" font-size="11" text-anchor="middle">DATA | PRN | NEXT</text><text x="240" y="105" class="t-mute" font-size="11" text-anchor="middle">red: PRN 1 (highest), amber: 2, green: 3; ties keep arrival order</text></svg><pre><code>struct pqnode { char data; int prn; struct pqnode *next; };
struct pqnode *pq_front = NULL;       /* list sorted by PRN (1 = highest) */

void pq_insert(char item, int prn) {  /* O(n): find the place */
    struct pqnode *newp = malloc(sizeof(struct pqnode)), *ptr;
    if (newp == NULL) { printf("OVERFLOW\n"); return; }
    newp-&gt;data = item; newp-&gt;prn = prn;
    if (pq_front == NULL || prn &lt; pq_front-&gt;prn) {   /* new first node */
        newp-&gt;next = pq_front;
        pq_front = newp;
        return;
    }
    ptr = pq_front;                    /* skip all with PRN &lt;= prn (FIFO ties) */
    while (ptr-&gt;next != NULL &amp;&amp; ptr-&gt;next-&gt;prn &lt;= prn)
        ptr = ptr-&gt;next;
    newp-&gt;next = ptr-&gt;next;
    ptr-&gt;next = newp;
}

char pq_delete(void) {                /* O(1): remove the first node */
    struct pqnode *temp = pq_front;
    char item;
    if (temp == NULL) { printf("UNDERFLOW\n"); return '?'; }
    item = temp-&gt;data;
    pq_front = temp-&gt;next;
    free(temp);
    return item;
}</code></pre>
<h3>Click through: insert A2, B1, C3, D2, E1, then delete once</h3>
<div class="steps">
<div class="st">A2 into an empty queue: FRONT → A2.</div>
<div class="st">B1: 1 &lt; 2 = PRN of FRONT, so B becomes the new first node. B1 → A2.</div>
<div class="st">C3: walk while next PRN ≤ 3: past B1, A2; insert at the end. B1 → A2 → C3.</div>
<div class="st">D2: walk while next PRN ≤ 2: past B1 and A2 (2 ≤ 2), stop before C3. B1 → A2 → D2 → C3 (A before D: FIFO among equal PRN).</div>
<div class="st">E1: 1 is not &lt; 1 (PRN of B), so walk: B1 has PRN ≤ 1, then A2 has 2 &gt; 1: stop after B. B1 → E1 → A2 → D2 → C3.</div>
<div class="st">Delete: remove the first node, <b>B</b>. Queue: E1 → A2 → D2 → C3 (matches the compiled program).</div>
</div>

<div class="tw"><table><tr><th class="l">Priority queue implementation</th><th>Insert</th><th>Delete (highest priority)</th></tr>
<tr><td class="l">Sorted one-way list (this section)</td><td class="r">O(n)</td><td class="g">O(1)</td></tr>
<tr><td class="l">Unsorted list, insert at rear</td><td class="g">O(1)</td><td class="r">O(n) search for the minimum PRN</td></tr>
<tr><td class="l">One queue per priority (array of queues)</td><td class="g">O(1)</td><td class="y">O(number of priorities)</td></tr>
<tr><td class="l">Heap (Module 4)</td><td class="b">O(log n)</td><td class="b">O(log n)</td></tr></table></div>

<h2>6. Deque on a doubly linked list</h2>
<svg viewBox="0 0 480 110" class="fig" role="img" aria-label="Deque on a doubly linked list: FRONT on 1, REAR on 30; insert and delete at both ends in O(1)" style="max-width:480px"><rect x="40" y="45" width="76" height="30" rx="3" class="s-teal f-teal" stroke-width="1.5"/><line x1="58" y1="45" x2="58" y2="75" stroke="currentColor" stroke-width="1.2"/><line x1="98" y1="45" x2="98" y2="75" stroke="currentColor" stroke-width="1.2"/><text x="78.0" y="64.0" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="43" y1="72" x2="55" y2="48" stroke="currentColor" stroke-width="1.2"/><circle cx="107" cy="60.0" r="2.5" fill="currentColor"/><rect x="145" y="45" width="76" height="30" rx="3" class="s-teal f-teal" stroke-width="1.5"/><line x1="163" y1="45" x2="163" y2="75" stroke="currentColor" stroke-width="1.2"/><line x1="203" y1="45" x2="203" y2="75" stroke="currentColor" stroke-width="1.2"/><text x="183.0" y="64.0" fill="currentColor" font-size="12" text-anchor="middle">5</text><circle cx="154" cy="60.0" r="2.5" fill="currentColor"/><circle cx="212" cy="60.0" r="2.5" fill="currentColor"/><rect x="250" y="45" width="76" height="30" rx="3" class="s-teal f-teal" stroke-width="1.5"/><line x1="268" y1="45" x2="268" y2="75" stroke="currentColor" stroke-width="1.2"/><line x1="308" y1="45" x2="308" y2="75" stroke="currentColor" stroke-width="1.2"/><text x="288.0" y="64.0" fill="currentColor" font-size="12" text-anchor="middle">10</text><circle cx="259" cy="60.0" r="2.5" fill="currentColor"/><circle cx="317" cy="60.0" r="2.5" fill="currentColor"/><rect x="355" y="45" width="76" height="30" rx="3" class="s-teal f-teal" stroke-width="1.5"/><line x1="373" y1="45" x2="373" y2="75" stroke="currentColor" stroke-width="1.2"/><line x1="413" y1="45" x2="413" y2="75" stroke="currentColor" stroke-width="1.2"/><text x="393.0" y="64.0" fill="currentColor" font-size="12" text-anchor="middle">30</text><circle cx="364" cy="60.0" r="2.5" fill="currentColor"/><line x1="416" y1="72" x2="428" y2="48" stroke="currentColor" stroke-width="1.2"/><line x1="107" y1="55.0" x2="140.0" y2="55.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="145.0,55.0 138.0,58.5 138.0,51.5"/><line x1="154" y1="65.0" x2="121.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="116.0,65.0 123.0,61.5 123.0,68.5"/><line x1="212" y1="55.0" x2="245.0" y2="55.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="250.0,55.0 243.0,58.5 243.0,51.5"/><line x1="259" y1="65.0" x2="226.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="221.0,65.0 228.0,61.5 228.0,68.5"/><line x1="317" y1="55.0" x2="350.0" y2="55.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="355.0,55.0 348.0,58.5 348.0,51.5"/><line x1="364" y1="65.0" x2="331.0" y2="65.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="326.0,65.0 333.0,61.5 333.0,68.5"/><text x="78.0" y="18" class="t-blue" font-size="11" text-anchor="middle" font-weight="bold">FRONT</text><line x1="78.0" y1="22" x2="78.0" y2="38.0" class="s-blue" stroke-width="1.2"/><polygon class="d-blue" stroke="none" points="78.0,43.0 74.5,36.0 81.5,36.0"/><text x="393.0" y="18" class="t-purple" font-size="11" text-anchor="middle" font-weight="bold">REAR</text><line x1="393.0" y1="22" x2="393.0" y2="38.0" class="s-purple" stroke-width="1.2"/><polygon class="d-purple" stroke="none" points="393.0,43.0 389.5,36.0 396.5,36.0"/><text x="240" y="100" class="t-mute" font-size="11" text-anchor="middle">insert_front / delete_front at FRONT,  insert_rear / delete_rear at REAR</text></svg><pre><code>struct dnode { struct dnode *prev; int data; struct dnode *next; };
struct dnode *front = NULL, *rear = NULL;

void insert_front(int x) {
    struct dnode *n = malloc(sizeof(struct dnode));
    n-&gt;data = x; n-&gt;prev = NULL; n-&gt;next = front;
    if (front == NULL) rear = n;      /* empty deque: n is also the rear */
    else front-&gt;prev = n;
    front = n;
}
void insert_rear(int x) {
    struct dnode *n = malloc(sizeof(struct dnode));
    n-&gt;data = x; n-&gt;next = NULL; n-&gt;prev = rear;
    if (rear == NULL) front = n;
    else rear-&gt;next = n;
    rear = n;
}
int delete_front(void) {
    struct dnode *t = front; int x;
    if (t == NULL) { printf("UNDERFLOW\n"); return -1; }
    x = t-&gt;data; front = t-&gt;next;
    if (front == NULL) rear = NULL;   /* deque became empty */
    else front-&gt;prev = NULL;
    free(t); return x;
}
int delete_rear(void) {
    struct dnode *t = rear; int x;
    if (t == NULL) { printf("UNDERFLOW\n"); return -1; }
    x = t-&gt;data; rear = t-&gt;prev;
    if (rear == NULL) front = NULL;
    else rear-&gt;next = NULL;
    free(t); return x;
}</code></pre>
<p>Compiled check: insert_rear 10, 20; insert_front 5; insert_rear 30; insert_front 1 gives 1 5 10 20 30; delete_front returns 1 and delete_rear returns 30, leaving 5 10 20. Deleting from the rear of a <i>singly</i> linked deque would be $O(n)$ (it needs the second-last node), which is why the doubly list is used.</p>

<h2>7. Application: balanced brackets with a linked stack</h2>
<pre><code>struct snode { char ch; struct snode *next; };

int balanced(const char *s) {          /* (), [], {} using a linked stack */
    struct snode *top = NULL, *t;
    int ok = 1;
    for (; *s &amp;&amp; ok; s++) {
        if (*s == '(' || *s == '[' || *s == '{') {
            t = malloc(sizeof(struct snode));      /* PUSH */
            t-&gt;ch = *s; t-&gt;next = top; top = t;
        } else if (*s == ')' || *s == ']' || *s == '}') {
            char want = (*s == ')') ? '(' : (*s == ']') ? '[' : '{';
            if (top == NULL || top-&gt;ch != want) ok = 0;
            else { t = top; top = top-&gt;next; free(t); }   /* POP */
        }
    }
    if (top != NULL) ok = 0;           /* unmatched openers left */
    while (top != NULL) { t = top; top = top-&gt;next; free(t); }
    return ok;
}</code></pre>
<p>Results (compiled): <code>{a[(b+c)*d]}</code> balanced; <code>(a+b]</code> not (wrong partner); <code>((a)</code> not (an opener left over); <code>a)+(b</code> not (closer with an empty stack). The linked stack has no size limit, so very deep nesting cannot overflow it until memory runs out.</p>
<div class="box tip"><p class="t">Exam tip</p><p>When asked "implement a stack/queue using a linked list", always state the two pointer rules: <b>stack: push and pop at the front (TOP = START)</b>; <b>queue: insert at REAR, delete at FRONT</b>. Pushing at the end of a singly list would make pop $O(n)$.</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Show answer: why is a linked stack pushed at the front and not at the end?</button><div hidden><p>At the front both push and pop are $O(1)$. At the end, push is $O(1)$ with a tail pointer but pop must find the new last node, which is $O(n)$ in a singly list.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: in a linked queue, which end gets the new node and why?</button><div hidden><p>REAR: insertion after the last node is $O(1)$ with REAR, and deletion at FRONT is $O(1)$. The other way round, deletion at the rear would be $O(n)$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: after delete_front empties a deque, what else must change?</button><div hidden><p>REAR must also become NULL; otherwise it is a dangling pointer to the freed node and the next insert_rear corrupts memory.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Pushing at the end of the list (or enqueuing at the front and dequeuing at the end): it works but makes one operation $O(n)$.</li>
<li>Forgetting <code>rear = NULL</code> when the last node is dequeued.</li>
<li>Writing "stack full" checks with MAX in a linked stack. The only overflow is malloc failing.</li>
<li>In pop, freeing TOP before saving its DATA and NEXT.</li>
<li>Setting only FRONT (not REAR) when enqueuing into an empty queue.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Linked stack: TOP is…</div><div class="bk">START of the list; push = insert at front, pop = delete first.</div></div>
<div class="flip"><div class="fr">Linked queue: where are insert and delete?</div><div class="bk">Insert at REAR, delete at FRONT; both O(1).</div></div>
<div class="flip"><div class="fr">Linked queue empty test</div><div class="bk">FRONT = NULL.</div></div>
<div class="flip"><div class="fr">Deleting the last element of a linked queue</div><div class="bk">Set REAR = NULL as well as FRONT.</div></div>
<div class="flip"><div class="fr">Circular linked queue with one pointer</div><div class="bk">Keep REAR; FRONT = REAR->next.</div></div>
<div class="flip"><div class="fr">Priority queue (sorted list): costs</div><div class="bk">Insert O(n), delete O(1).</div></div>
<div class="flip"><div class="fr">Deque: best linked structure</div><div class="bk">Doubly linked list with FRONT and REAR.</div></div>
<div class="flip"><div class="fr">Overflow for a linked stack</div><div class="bk">malloc returns NULL (AVAIL empty), not a fixed MAX.</div></div>
</div>

`,
  quiz: [
    {q: 'In a linked stack, PUSH corresponds to:', o: ['Insertion at the end', 'Insertion at the beginning', 'Insertion after the second node', 'Deletion at the end'], a: 1, w: 'TOP is the first node; both push and pop work at the front in O(1).'},
    {q: 'Overflow in a linked stack occurs when:', o: ['TOP = MAX - 1', 'TOP = NULL', 'AVAIL = NULL (no free memory)', 'The stack has 100 nodes'], a: 2, w: 'There is no fixed size; only an empty free-storage list stops a push.'},
    {q: 'In a linked queue, insertion takes O(1) because:', o: ['Nodes are stored in an array', 'A REAR pointer gives the last node directly', 'We insert at the front', 'The queue is sorted'], a: 1, w: 'Without REAR we would walk the whole list to find the last node.'},
    {q: 'After deleting the only node of a linked queue, the procedure must also set:', o: ['FRONT := REAR', 'REAR := NULL', 'TOP := NULL', 'AVAIL := NULL'], a: 1, w: 'Otherwise REAR still points to the freed node.'},
    {q: 'In a circular linked queue that keeps only REAR, the front node is:', o: ['REAR', 'NEXT[REAR]', 'NULL', 'NEXT[NEXT[REAR]]'], a: 1, w: 'The last node links back to the first.'},
    {q: 'Popped values for: push 4, push 7, pop, push 9, push 2, pop, push 6 (linked stack):', o: ['7 and 2', '4 and 9', '7 and 9', '2 and 6'], a: 0, w: 'pop removes the most recently pushed item: first 7, later 2. Final stack 6 9 4.'},
    {q: "In the sorted-list priority queue (smaller PRN = higher priority), deletion takes:", o: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 0, w: "The highest-priority element is always the first node, so deletion just removes the front. Insertion is the O(n) part."},
    {q: "Inserting D with PRN 2 into B1 → A2 → C3 (FIFO among equal priorities) gives:", o: ["B1 → D2 → A2 → C3", "B1 → A2 → D2 → C3", "D2 → B1 → A2 → C3", "B1 → A2 → C3 → D2"], a: 1, w: "The walk passes nodes with PRN ≤ 2, so D goes after A (which arrived earlier) and before C3."},
    {q: "Which structure gives O(1) insertion and deletion at both ends of a deque?", o: ["Singly linked list with FRONT only", "Singly linked list with FRONT and REAR", "Doubly linked list with FRONT and REAR", "Array stack"], a: 2, w: "Deleting at the rear needs the new rear, which a doubly list has in REAR->prev. A singly list needs an O(n) walk for that."},
    {q: "For the string \"((a)\" the bracket checker using a linked stack reports:", o: ["Balanced", "Not balanced: an opener is left on the stack", "Not balanced: closer with empty stack", "Error: overflow"], a: 1, w: "After the scan, one \"(\" remains on the stack, so the brackets are unbalanced. The closer case would be like \")a(\"."},
    {q: "After delete_front removes the only node of a deque, the function must also:", o: ["Set REAR = NULL", "Set FRONT->prev = NULL", "Free REAR again", "Nothing"], a: 0, w: "FRONT and REAR both pointed to that node; leaving REAR set makes it a dangling pointer. FRONT is already NULL, so FRONT->prev would crash; freeing twice is an error."},
    {q: "A linked stack holds (top first) 9 → 4 → 1. After pop, push 7, push 3, pop, the top is:", o: ["3", "7", "4", "9"], a: 1, w: "pop removes 9 (4 → 1), push 7 (7 → 4 → 1), push 3 (3 → 7 → 4 → 1), pop removes 3, leaving top 7."},
    {q: "An unsorted linked list used as a priority queue (insert at rear) has deletion cost:", o: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], a: 1, w: "Insertion is O(1), but the highest-priority element can be anywhere, so deletion searches the whole list."}
  ],
  exam: [
    {q: 'Write algorithms and C functions for PUSH, POP and DISPLAY on a stack implemented using a singly linked list. Compare it with the array implementation. (10 marks)', m: 10, ans: String.raw`<p><b>PUSH:</b> 1. If AVAIL = NULL: OVERFLOW, exit. 2. NEW := AVAIL, AVAIL := NEXT[AVAIL]. 3. DATA[NEW] := ITEM. 4. NEXT[NEW] := TOP. 5. TOP := NEW. 6. Exit.</p>
<p><b>POP:</b> 1. If TOP = NULL: UNDERFLOW, exit. 2. ITEM := DATA[TOP]. 3. TEMP := TOP, TOP := NEXT[TOP]. 4. NEXT[TEMP] := AVAIL, AVAIL := TEMP. 5. Exit.</p>
<pre><code>struct node *top = NULL;                 /* empty stack: TOP = NULL */

void push(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) { printf("OVERFLOW\n"); return; }  /* AVAIL = NULL */
    newp-&gt;data = item;                   /* DATA[NEW] := ITEM */
    newp-&gt;next = top;                    /* NEXT[NEW] := TOP  */
    top = newp;                          /* TOP := NEW        */
}

int pop(void) {
    struct node *temp;
    int item;
    if (top == NULL) { printf("UNDERFLOW\n"); return -1; }
    item = top-&gt;data;                    /* ITEM := DATA[TOP]            */
    temp = top;                          /* TEMP := TOP                  */
    top = top-&gt;next;                     /* TOP := NEXT[TOP]             */
    free(temp);                          /* NEXT[TEMP] := AVAIL; AVAIL := TEMP */
    return item;
}

int peek(void) {
    if (top == NULL) { printf("Stack is empty\n"); return -1; }
    return top-&gt;data;
}

void display_stack(void) {
    struct node *ptr;
    if (top == NULL) { printf("Stack is empty\n"); return; }
    for (ptr = top; ptr != NULL; ptr = ptr-&gt;next)
        printf("%d ", ptr-&gt;data);        /* top to bottom */
    printf("\n");
}</code></pre>
<p><b>Comparison:</b> both give $O(1)$ push and pop. The array stack has a fixed MAX (overflow at top = MAX − 1, static), the linked stack grows until memory runs out (dynamic) but stores an extra pointer per item. Underflow: top = −1 versus TOP = NULL.</p>`},
    {q: 'Write C functions to insert and delete elements in a queue implemented as a linked list. Trace: enqueue 10, 20, 30, dequeue, enqueue 40, and show FRONT and REAR. (8 marks)', m: 8, ans: String.raw`<pre><code>struct node *front = NULL, *rear = NULL;  /* empty queue */

void enqueue(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) { printf("OVERFLOW\n"); return; }
    newp-&gt;data = item;
    newp-&gt;next = NULL;                   /* new node will be the last */
    if (front == NULL)                   /* queue was empty           */
        front = rear = newp;
    else {
        rear-&gt;next = newp;               /* NEXT[REAR] := NEW */
        rear = newp;                     /* REAR := NEW       */
    }
}

int dequeue(void) {
    struct node *temp;
    int item;
    if (front == NULL) { printf("UNDERFLOW\n"); return -1; }
    temp = front;
    item = temp-&gt;data;
    front = front-&gt;next;                 /* FRONT := NEXT[FRONT] */
    if (front == NULL)                   /* queue became empty   */
        rear = NULL;
    free(temp);
    return item;
}

void display_queue(void) {
    struct node *ptr;
    if (front == NULL) { printf("Queue is empty\n"); return; }
    for (ptr = front; ptr != NULL; ptr = ptr-&gt;next)
        printf("%d ", ptr-&gt;data);        /* front to rear */
    printf("\n");
}</code></pre>
<p><b>Trace:</b> enqueue 10: FRONT = REAR = 10. enqueue 20: 10 → 20, REAR = 20. enqueue 30: 10 → 20 → 30, REAR = 30. dequeue: returns 10, FRONT = 20. enqueue 40: 20 → 30 → 40. FRONT points to 20, REAR to 40. Both operations $O(1)$.</p>`},
    {q: 'Explain how a queue can be implemented with a circular linked list using a single pointer. Write the insert and delete functions. (6 marks)', m: 6, ans: String.raw`<p>Keep only REAR, the last node; because the list is circular, NEXT[REAR] is the front. Insert: new node goes between REAR and the front, then becomes REAR. Delete: remove NEXT[REAR]; if it was the only node, REAR := NULL.</p>
<pre><code>/* Circular linked queue: keep only REAR; FRONT is rear-&gt;next. */
struct node *cq_rear = NULL;

void cq_insert(int item) {
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    if (newp == NULL) { printf("OVERFLOW\n"); return; }
    newp-&gt;data = item;
    if (cq_rear == NULL)
        newp-&gt;next = newp;               /* one node, points to itself */
    else {
        newp-&gt;next = cq_rear-&gt;next;      /* new node points to FRONT   */
        cq_rear-&gt;next = newp;
    }
    cq_rear = newp;
}

int cq_delete(void) {
    struct node *frontp;
    int item;
    if (cq_rear == NULL) { printf("UNDERFLOW\n"); return -1; }
    frontp = cq_rear-&gt;next;
    item = frontp-&gt;data;
    if (frontp == cq_rear)               /* last node leaves */
        cq_rear = NULL;
    else
        cq_rear-&gt;next = frontp-&gt;next;
    free(frontp);
    return item;
}</code></pre>
<p>Both operations are $O(1)$. Insert 1, 2, 3 then delete returns 1 (FIFO).</p>`},
    {q: 'Show the contents of a linked stack after each operation: push(A), push(B), push(C), pop(), push(D), pop(), pop(). Which items are popped? (4 marks)', m: 4, ans: String.raw`<ol><li>push A: A</li><li>push B: B A</li><li>push C: C B A</li><li>pop → C: B A</li><li>push D: D B A</li><li>pop → D: B A</li><li>pop → B: A</li></ol><p>Popped C, D, B; the stack ends with A only (TOP → A → NULL).</p>`},
    {q: "Explain the one-way list representation of a priority queue. Write C functions to insert an element with priority number PRN and to delete the highest-priority element. Show the queue after inserting A2, B1, C3, D2, E1 (smaller number = higher priority) and after one deletion. (8 marks)", m: 8, ans: "<p><b>Representation (2):</b> each node holds DATA, PRN and NEXT; the list is kept in increasing order of PRN, and elements with equal PRN are kept in arrival order. The front node is always the one to delete.</p><pre><code>struct pqnode { char data; int prn; struct pqnode *next; };\nstruct pqnode *pq_front = NULL;       /* list sorted by PRN (1 = highest) */\n\nvoid pq_insert(char item, int prn) {  /* O(n): find the place */\n    struct pqnode *newp = malloc(sizeof(struct pqnode)), *ptr;\n    if (newp == NULL) { printf(\"OVERFLOW\\n\"); return; }\n    newp-&gt;data = item; newp-&gt;prn = prn;\n    if (pq_front == NULL || prn &lt; pq_front-&gt;prn) {   /* new first node */\n        newp-&gt;next = pq_front;\n        pq_front = newp;\n        return;\n    }\n    ptr = pq_front;                    /* skip all with PRN &lt;= prn (FIFO ties) */\n    while (ptr-&gt;next != NULL &amp;&amp; ptr-&gt;next-&gt;prn &lt;= prn)\n        ptr = ptr-&gt;next;\n    newp-&gt;next = ptr-&gt;next;\n    ptr-&gt;next = newp;\n}\n\nchar pq_delete(void) {                /* O(1): remove the first node */\n    struct pqnode *temp = pq_front;\n    char item;\n    if (temp == NULL) { printf(\"UNDERFLOW\\n\"); return '?'; }\n    item = temp-&gt;data;\n    pq_front = temp-&gt;next;\n    free(temp);\n    return item;\n}</code></pre><p><b>Trace (2):</b> A2 → (B1, A2) → (B1, A2, C3) → (B1, A2, D2, C3) → (B1, E1, A2, D2, C3). Delete removes B: E1, A2, D2, C3.</p>\n<p><b>Complexity:</b> insert $O(n)$, delete $O(1)$.</p>"},
    {q: "Implement a double-ended queue using a doubly linked list: write insert_front, insert_rear, delete_front and delete_rear. Trace insert_rear(10), insert_rear(20), insert_front(5), insert_rear(30), insert_front(1), delete_front, delete_rear. (8 marks)", m: 8, ans: "<pre><code>struct dnode { struct dnode *prev; int data; struct dnode *next; };\nstruct dnode *front = NULL, *rear = NULL;\n\nvoid insert_front(int x) {\n    struct dnode *n = malloc(sizeof(struct dnode));\n    n-&gt;data = x; n-&gt;prev = NULL; n-&gt;next = front;\n    if (front == NULL) rear = n;      /* empty deque: n is also the rear */\n    else front-&gt;prev = n;\n    front = n;\n}\nvoid insert_rear(int x) {\n    struct dnode *n = malloc(sizeof(struct dnode));\n    n-&gt;data = x; n-&gt;next = NULL; n-&gt;prev = rear;\n    if (rear == NULL) front = n;\n    else rear-&gt;next = n;\n    rear = n;\n}\nint delete_front(void) {\n    struct dnode *t = front; int x;\n    if (t == NULL) { printf(\"UNDERFLOW\\n\"); return -1; }\n    x = t-&gt;data; front = t-&gt;next;\n    if (front == NULL) rear = NULL;   /* deque became empty */\n    else front-&gt;prev = NULL;\n    free(t); return x;\n}\nint delete_rear(void) {\n    struct dnode *t = rear; int x;\n    if (t == NULL) { printf(\"UNDERFLOW\\n\"); return -1; }\n    x = t-&gt;data; rear = t-&gt;prev;\n    if (rear == NULL) front = NULL;\n    else rear-&gt;next = NULL;\n    free(t); return x;\n}</code></pre><p><b>Trace:</b> 10; 10 20; 5 10 20; 5 10 20 30; 1 5 10 20 30; delete_front → 1 (5 10 20 30); delete_rear → 30 (5 10 20).</p>\n<p>All four operations are $O(1)$. The empty-deque cases (FRONT = REAR = NULL) are handled in every function.</p>\n<p>Marks: 1.5 per function, 2 for the trace.</p>"},
    {q: "Using a stack implemented as a linked list, write a C function that checks whether the brackets (), [] and {} in an expression are balanced. Show the stack contents while checking {a[(b+c)*d]}, and state the result for (a+b] and ((a). (6 marks)", m: 6, ans: "<pre><code>struct snode { char ch; struct snode *next; };\n\nint balanced(const char *s) {          /* (), [], {} using a linked stack */\n    struct snode *top = NULL, *t;\n    int ok = 1;\n    for (; *s &amp;&amp; ok; s++) {\n        if (*s == '(' || *s == '[' || *s == '{') {\n            t = malloc(sizeof(struct snode));      /* PUSH */\n            t-&gt;ch = *s; t-&gt;next = top; top = t;\n        } else if (*s == ')' || *s == ']' || *s == '}') {\n            char want = (*s == ')') ? '(' : (*s == ']') ? '[' : '{';\n            if (top == NULL || top-&gt;ch != want) ok = 0;\n            else { t = top; top = top-&gt;next; free(t); }   /* POP */\n        }\n    }\n    if (top != NULL) ok = 0;           /* unmatched openers left */\n    while (top != NULL) { t = top; top = top-&gt;next; free(t); }\n    return ok;\n}</code></pre><p><b>Trace {a[(b+c)*d]}:</b> { → stack {; [ → [ {; ( → ( [ {; ) matches ( → [ {; ] matches [ → {; } matches { → empty. End with empty stack: <b>balanced</b>.</p>\n<p>(a+b]: ] meets ( on top: <b>not balanced</b>. ((a): one ( left at the end: <b>not balanced</b>.</p>\n<p>Marks: code 3, trace 2, other cases 1.</p>"}
  ]
});

COURSE.lessons.push({
  id: 'm2-8',
  mod: 2,
  title: 'Polynomials with linked lists: representation and addition',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A polynomial is a list of terms, each a coefficient and an exponent. Storing only the non-zero terms in a linked list, in decreasing order of exponent, makes adding two polynomials a single merge-like walk down both lists.</p>

<h2>1. Representing a polynomial</h2>
<p>$P(x) = 5x^4 + 3x^2 + 2x + 7$ has four non-zero terms: $(5,4), (3,2), (2,1), (7,0)$, written as (coefficient, exponent).</p>
<ul>
<li><b>Array representation:</b> store the coefficient of $x^i$ in <code>a[i]</code>: <code>a = {7, 2, 3, 0, 5}</code>. Simple, but the size must be (highest power + 1) and most slots are zero for a polynomial like $x^{1000} + 1$ (1001 slots for 2 terms).</li>
<li><b>Linked representation:</b> one node per non-zero term with three fields: <b>COEF</b>, <b>EXP</b> and <b>NEXT</b>. Nodes are kept in <b>decreasing order of exponent</b>. $x^{1000} + 1$ needs just two nodes, and the number of terms can change freely.</li>
</ul>
<svg viewBox="0 0 548 170" class="fig" role="img" aria-label="P = 5x^4 + 3x^2 + 2x + 7 as nodes (5,4), (3,2), (2,1), (7,0)" style="max-width:548px"><text x="4" y="13" fill="currentColor" font-size="12">P(x) = 5x^4 + 3x^2 + 2x + 7: each node is COEF | EXP | NEXT</text><text x="6" y="43" class="t-amber" font-weight="bold" font-size="12">P</text><line x1="17.2" y1="39" x2="28.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="31.5,39 24.5,42.5 24.5,35.5"/><rect x="31.5" y="24" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="44.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="57.5" y1="24" x2="57.5" y2="54" stroke="currentColor"/><text x="70.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="83.5" y1="24" x2="83.5" y2="54" stroke="currentColor"/><circle cx="93.5" cy="39" r="2.5" fill="currentColor"/><line x1="93.5" y1="39" x2="134.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="137.5,39 130.5,42.5 130.5,35.5"/><rect x="137.5" y="24" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="150.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="163.5" y1="24" x2="163.5" y2="54" stroke="currentColor"/><text x="176.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="189.5" y1="24" x2="189.5" y2="54" stroke="currentColor"/><circle cx="199.5" cy="39" r="2.5" fill="currentColor"/><line x1="199.5" y1="39" x2="240.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="243.5,39 236.5,42.5 236.5,35.5"/><rect x="243.5" y="24" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="256.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="269.5" y1="24" x2="269.5" y2="54" stroke="currentColor"/><text x="282.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="295.5" y1="24" x2="295.5" y2="54" stroke="currentColor"/><circle cx="305.5" cy="39" r="2.5" fill="currentColor"/><line x1="305.5" y1="39" x2="346.5" y2="39" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="349.5,39 342.5,42.5 342.5,35.5"/><rect x="349.5" y="24" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="362.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="375.5" y1="24" x2="375.5" y2="54" stroke="currentColor"/><text x="388.5" y="43" fill="currentColor" font-size="12" text-anchor="middle">0</text><line x1="401.5" y1="24" x2="401.5" y2="54" stroke="currentColor"/><line x1="404.5" y1="51" x2="418.5" y2="27" stroke="currentColor"/><text x="4" y="81" fill="currentColor" font-size="12">Lipschutz style: circular header list, header EXP = -1</text><text x="6" y="111" class="t-amber" font-weight="bold" font-size="12">P</text><line x1="17.2" y1="107" x2="28.5" y2="107" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="31.5,107 24.5,110.5 24.5,103.5"/><rect x="31.5" y="92" width="53" height="30" fill="currentColor" fill-opacity="0.12" stroke="none"/><rect x="31.5" y="92" width="73" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="44.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">0</text><line x1="57.5" y1="92" x2="57.5" y2="122" stroke="currentColor"/><text x="71" y="111" fill="currentColor" font-size="12" text-anchor="middle">-1</text><line x1="84.5" y1="92" x2="84.5" y2="122" stroke="currentColor"/><circle cx="94.5" cy="107" r="2.5" fill="currentColor"/><line x1="94.5" y1="107" x2="135.5" y2="107" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="138.5,107 131.5,110.5 131.5,103.5"/><rect x="138.5" y="92" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="151.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="164.5" y1="92" x2="164.5" y2="122" stroke="currentColor"/><text x="177.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="190.5" y1="92" x2="190.5" y2="122" stroke="currentColor"/><circle cx="200.5" cy="107" r="2.5" fill="currentColor"/><line x1="200.5" y1="107" x2="241.5" y2="107" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="244.5,107 237.5,110.5 237.5,103.5"/><rect x="244.5" y="92" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="257.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="270.5" y1="92" x2="270.5" y2="122" stroke="currentColor"/><text x="283.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="296.5" y1="92" x2="296.5" y2="122" stroke="currentColor"/><circle cx="306.5" cy="107" r="2.5" fill="currentColor"/><line x1="306.5" y1="107" x2="347.5" y2="107" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="350.5,107 343.5,110.5 343.5,103.5"/><rect x="350.5" y="92" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="363.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="376.5" y1="92" x2="376.5" y2="122" stroke="currentColor"/><text x="389.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="402.5" y1="92" x2="402.5" y2="122" stroke="currentColor"/><circle cx="412.5" cy="107" r="2.5" fill="currentColor"/><line x1="412.5" y1="107" x2="453.5" y2="107" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="456.5,107 449.5,110.5 449.5,103.5"/><rect x="456.5" y="92" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="469.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="482.5" y1="92" x2="482.5" y2="122" stroke="currentColor"/><text x="495.5" y="111" fill="currentColor" font-size="12" text-anchor="middle">0</text><line x1="508.5" y1="92" x2="508.5" y2="122" stroke="currentColor"/><circle cx="518.5" cy="107" r="2.5" fill="currentColor"/><path d="M518.5 122 C518.5 162 58 162 58 126" stroke="currentColor" fill="none"/><polygon fill="currentColor" stroke="none" points="58,122 61.5,129 54.5,129"/></svg>
<div class="box def"><p class="t">Key idea: polynomial node</p>
<pre><code>struct pnode {
    int coef;              /* coefficient          */
    int exp;               /* exponent (power of x) */
    struct pnode *next;
};

/* append a term at the end; terms are entered in decreasing exp */
struct pnode *attach(struct pnode *start, int coef, int exp) {
    struct pnode *newp = (struct pnode *) malloc(sizeof(struct pnode)), *ptr;
    if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
    newp-&gt;coef = coef;
    newp-&gt;exp = exp;
    newp-&gt;next = NULL;
    if (start == NULL) return newp;
    for (ptr = start; ptr-&gt;next != NULL; ptr = ptr-&gt;next) ;
    ptr-&gt;next = newp;
    return start;
}

void pdisplay(struct pnode *p) {
    if (p == NULL) { printf("0\n"); return; }
    while (p != NULL) {
        printf("%dx^%d", p-&gt;coef, p-&gt;exp);
        if (p-&gt;next != NULL) printf(" + ");
        p = p-&gt;next;
    }
    printf("\n");
}</code></pre>
<p>Terms are attached in decreasing exponent order, so the lists are already "sorted" for addition. Lipschutz stores a polynomial as a circular header list whose header has EXP = −1: the header then acts as a sentinel, because every real exponent is larger.</p></div>

<h2>2. Adding two polynomials</h2>
<p>Walk two pointers p (along P) and q (along Q), and build the result R:</p>
<div class="box formula"><p class="t">Rule at each step</p>
<ul>
<li>EXP[p] &gt; EXP[q]: copy the term of p into R; advance p.</li>
<li>EXP[p] &lt; EXP[q]: copy the term of q into R; advance q.</li>
<li>EXP[p] = EXP[q]: add the coefficients; if the sum is not 0, attach (sum, EXP) to R; advance both.</li>
<li>When one list ends, copy the remaining terms of the other.</li>
</ul>
<p>Each step consumes at least one term, so the time is $O(m + n)$ for $m$ and $n$ terms. This is the same pattern as merging two sorted lists.</p></div>
<pre><code>Algorithm POLYADD(P, Q, R)
[P and Q point to the first terms of two polynomials in decreasing EXP order.
 R receives the sum.]
1. Set R := NULL.
2. Repeat while P ≠ NULL and Q ≠ NULL:
3.     If EXP[P] &gt; EXP[Q], then:
           Call ATTACH(R, COEF[P], EXP[P]) and set P := NEXT[P].
       Else if EXP[P] &lt; EXP[Q], then:
           Call ATTACH(R, COEF[Q], EXP[Q]) and set Q := NEXT[Q].
       Else:
           Set SUM := COEF[P] + COEF[Q].
           If SUM ≠ 0, then: Call ATTACH(R, SUM, EXP[P]).
           Set P := NEXT[P] and Q := NEXT[Q].
       [End of If structure]
   [End of Step 2 loop]
4. Repeat while P ≠ NULL: Call ATTACH(R, COEF[P], EXP[P]); Set P := NEXT[P].
5. Repeat while Q ≠ NULL: Call ATTACH(R, COEF[Q], EXP[Q]); Set Q := NEXT[Q].
6. Exit.
[ATTACH(R, C, E) gets a new node, stores C and E, sets its NEXT to NULL
 and links it after the last node of R.]</code></pre>
<pre><code>struct pnode *padd(struct pnode *p, struct pnode *q) {
    struct pnode *r = NULL;              /* result list R */
    int sum;
    while (p != NULL &amp;&amp; q != NULL) {
        if (p-&gt;exp &gt; q-&gt;exp) {           /* copy term of P */
            r = attach(r, p-&gt;coef, p-&gt;exp);
            p = p-&gt;next;
        } else if (p-&gt;exp &lt; q-&gt;exp) {    /* copy term of Q */
            r = attach(r, q-&gt;coef, q-&gt;exp);
            q = q-&gt;next;
        } else {                         /* equal powers: add coefficients */
            sum = p-&gt;coef + q-&gt;coef;
            if (sum != 0)                /* drop a zero term */
                r = attach(r, sum, p-&gt;exp);
            p = p-&gt;next;
            q = q-&gt;next;
        }
    }
    while (p != NULL) {                  /* copy what is left of P */
        r = attach(r, p-&gt;coef, p-&gt;exp);
        p = p-&gt;next;
    }
    while (q != NULL) {                  /* copy what is left of Q */
        r = attach(r, q-&gt;coef, q-&gt;exp);
        q = q-&gt;next;
    }
    return r;
}</code></pre>
<p>This attach walks R to its end each time, which is fine for exam answers. A faster version keeps a pointer to the last node of R so each attach is $O(1)$, keeping the whole addition at $O(m + n)$.</p>

<h3>Dry run: $P = 5x^4 + 3x^2 + 2x + 7$, $Q = 4x^3 - 3x^2 + 6x$</h3>
<svg viewBox="0 0 441 146" class="fig" role="img" aria-label="Lists P, Q and the result R = 5x^4 + 4x^3 + 8x + 7" style="max-width:441px"><text x="6" y="25" class="t-amber" font-weight="bold" font-size="12">P</text><line x1="17.2" y1="21" x2="28.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="31.5,21 24.5,24.5 24.5,17.5"/><rect x="31.5" y="6" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="44.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="57.5" y1="6" x2="57.5" y2="36" stroke="currentColor"/><text x="70.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="83.5" y1="6" x2="83.5" y2="36" stroke="currentColor"/><circle cx="93.5" cy="21" r="2.5" fill="currentColor"/><line x1="93.5" y1="21" x2="134.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="137.5,21 130.5,24.5 130.5,17.5"/><rect x="137.5" y="6" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="150.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="163.5" y1="6" x2="163.5" y2="36" stroke="currentColor"/><text x="176.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="189.5" y1="6" x2="189.5" y2="36" stroke="currentColor"/><circle cx="199.5" cy="21" r="2.5" fill="currentColor"/><line x1="199.5" y1="21" x2="240.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="243.5,21 236.5,24.5 236.5,17.5"/><rect x="243.5" y="6" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="256.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="269.5" y1="6" x2="269.5" y2="36" stroke="currentColor"/><text x="282.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="295.5" y1="6" x2="295.5" y2="36" stroke="currentColor"/><circle cx="305.5" cy="21" r="2.5" fill="currentColor"/><line x1="305.5" y1="21" x2="346.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="349.5,21 342.5,24.5 342.5,17.5"/><rect x="349.5" y="6" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="362.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="375.5" y1="6" x2="375.5" y2="36" stroke="currentColor"/><text x="388.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">0</text><line x1="401.5" y1="6" x2="401.5" y2="36" stroke="currentColor"/><line x1="404.5" y1="33" x2="418.5" y2="9" stroke="currentColor"/><text x="6" y="75" class="t-amber" font-weight="bold" font-size="12">Q</text><line x1="17.2" y1="71" x2="28.5" y2="71" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="31.5,71 24.5,74.5 24.5,67.5"/><rect x="31.5" y="56" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="44.5" y="75" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="57.5" y1="56" x2="57.5" y2="86" stroke="currentColor"/><text x="70.5" y="75" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="83.5" y1="56" x2="83.5" y2="86" stroke="currentColor"/><circle cx="93.5" cy="71" r="2.5" fill="currentColor"/><line x1="93.5" y1="71" x2="134.5" y2="71" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="137.5,71 130.5,74.5 130.5,67.5"/><rect x="137.5" y="56" width="73" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="151" y="75" fill="currentColor" font-size="12" text-anchor="middle">-3</text><line x1="164.5" y1="56" x2="164.5" y2="86" stroke="currentColor"/><text x="177.5" y="75" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="190.5" y1="56" x2="190.5" y2="86" stroke="currentColor"/><circle cx="200.5" cy="71" r="2.5" fill="currentColor"/><line x1="200.5" y1="71" x2="241.5" y2="71" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="244.5,71 237.5,74.5 237.5,67.5"/><rect x="244.5" y="56" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="257.5" y="75" fill="currentColor" font-size="12" text-anchor="middle">6</text><line x1="270.5" y1="56" x2="270.5" y2="86" stroke="currentColor"/><text x="283.5" y="75" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="296.5" y1="56" x2="296.5" y2="86" stroke="currentColor"/><line x1="299.5" y1="83" x2="313.5" y2="59" stroke="currentColor"/><text x="6" y="125" class="t-amber" font-weight="bold" font-size="12">R</text><line x1="17.2" y1="121" x2="28.5" y2="121" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="31.5,121 24.5,124.5 24.5,117.5"/><rect x="31.5" y="106" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="44.5" y="125" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="57.5" y1="106" x2="57.5" y2="136" stroke="currentColor"/><text x="70.5" y="125" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="83.5" y1="106" x2="83.5" y2="136" stroke="currentColor"/><circle cx="93.5" cy="121" r="2.5" fill="currentColor"/><line x1="93.5" y1="121" x2="134.5" y2="121" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="137.5,121 130.5,124.5 130.5,117.5"/><rect x="137.5" y="106" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="150.5" y="125" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="163.5" y1="106" x2="163.5" y2="136" stroke="currentColor"/><text x="176.5" y="125" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="189.5" y1="106" x2="189.5" y2="136" stroke="currentColor"/><circle cx="199.5" cy="121" r="2.5" fill="currentColor"/><line x1="199.5" y1="121" x2="240.5" y2="121" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="243.5,121 236.5,124.5 236.5,117.5"/><rect x="243.5" y="106" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="256.5" y="125" fill="currentColor" font-size="12" text-anchor="middle">8</text><line x1="269.5" y1="106" x2="269.5" y2="136" stroke="currentColor"/><text x="282.5" y="125" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="295.5" y1="106" x2="295.5" y2="136" stroke="currentColor"/><circle cx="305.5" cy="121" r="2.5" fill="currentColor"/><line x1="305.5" y1="121" x2="346.5" y2="121" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="349.5,121 342.5,124.5 342.5,117.5"/><rect x="349.5" y="106" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="362.5" y="125" fill="currentColor" font-size="12" text-anchor="middle">7</text><line x1="375.5" y1="106" x2="375.5" y2="136" stroke="currentColor"/><text x="388.5" y="125" fill="currentColor" font-size="12" text-anchor="middle">0</text><line x1="401.5" y1="106" x2="401.5" y2="136" stroke="currentColor"/><line x1="404.5" y1="133" x2="418.5" y2="109" stroke="currentColor"/></svg>
<div class="tw"><table>
<tr><th>Step</th><th>p at</th><th>q at</th><th>Compare</th><th class="l">Action</th><th class="l">R so far</th></tr>
<tr><td>1</td><td>(5,4)</td><td>(4,3)</td><td>4 &gt; 3</td><td class="l">attach (5,4); p moves</td><td class="l">$5x^4$</td></tr>
<tr><td>2</td><td>(3,2)</td><td>(4,3)</td><td>2 &lt; 3</td><td class="l">attach (4,3); q moves</td><td class="l">$5x^4+4x^3$</td></tr>
<tr><td>3</td><td>(3,2)</td><td>(−3,2)</td><td>equal</td><td class="l">3 + (−3) = 0: attach nothing; both move</td><td class="l">$5x^4+4x^3$</td></tr>
<tr><td>4</td><td>(2,1)</td><td>(6,1)</td><td>equal</td><td class="l">2 + 6 = 8: attach (8,1); both move</td><td class="l">$5x^4+4x^3+8x$</td></tr>
<tr><td>5</td><td>(7,0)</td><td>NULL</td><td>q ended</td><td class="l">copy (7,0)</td><td class="l">$5x^4+4x^3+8x+7$</td></tr>
</table></div>
<p>Result $R = 5x^4 + 4x^3 + 8x + 7$, 4 nodes (the compiled program prints <code>5x^4 + 4x^3 + 8x^1 + 7x^0</code>). Check at $x = 2$: $P(2) = 80+12+4+7 = 103$, $Q(2) = 32-12+12 = 32$, $R(2) = 80+32+16+7 = 135 = 103 + 32$.</p>

<div class="tool"><p class="tt">Polynomial addition stepper <span>type two polynomials like 5x^4 + 3x^2 - 2x + 7, press Load, then step through</span></p>
<div class="row"><label>P(x) <input data-x="p" value="5x^4 + 3x^2 + 2x + 7" style="width:220px"></label> <label>Q(x) <input data-x="q" value="4x^3 - 3x^2 + 6x" style="width:220px"></label> <button class="btn" data-x="go">Load</button></div>
<div class="out" data-x="pic"></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Show all steps</button> <span data-x="cnt"></span></div>
<div class="out" data-x="log"></div>
</div>

<h3>Complete program: read terms in any order, add with a tail pointer</h3>
<p>Exam questions often say "read two polynomials and add them". Reading terms in any order is safe if each term is <b>inserted in its correct place</b> (decreasing exponent), combining like terms. The addition below keeps a pointer to the last node of the result, so the whole addition is $O(m + n)$. Compiled with gcc; the run shown is the CAT-1 polynomial of Worked example 5.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct pnode {
    int coef;
    int exp;
    struct pnode *next;
};

/* insert a term keeping DECREASING exponent order; like terms are combined */
struct pnode *insert_term(struct pnode *start, int coef, int exp) {
    struct pnode *ptr = start, *prev = NULL, *newp;
    if (coef == 0) return start;
    while (ptr != NULL &amp;&amp; ptr-&gt;exp &gt; exp) { prev = ptr; ptr = ptr-&gt;next; }
    if (ptr != NULL &amp;&amp; ptr-&gt;exp == exp) {          /* like term */
        ptr-&gt;coef += coef;
        if (ptr-&gt;coef == 0) {
            if (prev == NULL) start = ptr-&gt;next; else prev-&gt;next = ptr-&gt;next;
            free(ptr);
        }
        return start;
    }
    newp = (struct pnode *) malloc(sizeof(struct pnode));
    if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
    newp-&gt;coef = coef; newp-&gt;exp = exp; newp-&gt;next = ptr;
    if (prev == NULL) start = newp; else prev-&gt;next = newp;
    return start;
}

struct pnode *create_poly(void) {
    struct pnode *start = NULL;
    int n, i, c, e;
    printf("Number of terms: ");
    if (scanf("%d", &amp;n) != 1) return NULL;
    for (i = 1; i &lt;= n; i++) {
        printf("Term %d (coef exp): ", i);
        if (scanf("%d %d", &amp;c, &amp;e) != 2) break;
        start = insert_term(start, c, e);   /* any order of input is fine */
    }
    return start;
}

/* POLYADD with a tail pointer: every attach is O(1) */
struct pnode *padd(struct pnode *p, struct pnode *q) {
    struct pnode *r = NULL, *last = NULL, *newp;
    int c, e;
    while (p != NULL || q != NULL) {
        if (q == NULL || (p != NULL &amp;&amp; p-&gt;exp &gt; q-&gt;exp)) {
            c = p-&gt;coef; e = p-&gt;exp; p = p-&gt;next;            /* take P's term */
        } else if (p == NULL || q-&gt;exp &gt; p-&gt;exp) {
            c = q-&gt;coef; e = q-&gt;exp; q = q-&gt;next;            /* take Q's term */
        } else {
            c = p-&gt;coef + q-&gt;coef; e = p-&gt;exp;              /* equal powers  */
            p = p-&gt;next; q = q-&gt;next;
            if (c == 0) continue;                           /* terms cancel  */
        }
        newp = (struct pnode *) malloc(sizeof(struct pnode));
        if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
        newp-&gt;coef = c; newp-&gt;exp = e; newp-&gt;next = NULL;
        if (r == NULL) r = newp; else last-&gt;next = newp;
        last = newp;
    }
    return r;
}

void pdisplay(struct pnode *p) {
    if (p == NULL) { printf("0\n"); return; }
    while (p != NULL) {
        printf("(%d,%d)", p-&gt;coef, p-&gt;exp);
        if (p-&gt;next != NULL) printf(" -&gt; ");
        p = p-&gt;next;
    }
    printf(" -&gt; NULL\n");
}

int main(void) {
    struct pnode *p1, *p2, *r;
    p1 = create_poly();
    p2 = create_poly();
    r = padd(p1, p2);
    printf("\nP1: "); pdisplay(p1);
    printf("P2: "); pdisplay(p2);
    printf("Sum: "); pdisplay(r);
    return 0;
}</code></pre>
<pre><code>Input: 4 terms 5 3, 4 2, 2 1, 1 0 and 3 terms 3 3, 2 2, -6 0
P1: (5,3) -&gt; (4,2) -&gt; (2,1) -&gt; (1,0) -&gt; NULL
P2: (3,3) -&gt; (2,2) -&gt; (-6,0) -&gt; NULL
Sum: (8,3) -&gt; (6,2) -&gt; (2,1) -&gt; (-5,0) -&gt; NULL</code></pre>
<p>Typing the terms of the slide polynomial in the order 1 0, 7 1, 9 2, 6 3 still builds (6,3) → (9,2) → (7,1) → (1,0), because insert_term puts each term in place.</p>

<h2>3. Polynomial multiplication (extension)</h2>
<p>Multiply every term of P by every term of Q (coefficients multiply, exponents add) and insert each product into R, combining like terms. With $m$ and $n$ terms there are $mn$ products, each inserted with a walk of R: $O(m n \cdot \text{len}(R))$ in this simple version.</p>
<pre><code>/* add coef*x^exp into an ordered list, combining like terms */
struct pnode *add_term(struct pnode *r, int coef, int exp) {
    struct pnode *ptr = r, *prev = NULL, *newp;
    while (ptr != NULL &amp;&amp; ptr-&gt;exp &gt; exp) { prev = ptr; ptr = ptr-&gt;next; }
    if (ptr != NULL &amp;&amp; ptr-&gt;exp == exp) {          /* like term exists */
        ptr-&gt;coef += coef;
        if (ptr-&gt;coef == 0) {                      /* remove zero term */
            if (prev == NULL) r = ptr-&gt;next; else prev-&gt;next = ptr-&gt;next;
            free(ptr);
        }
        return r;
    }
    newp = (struct pnode *) malloc(sizeof(struct pnode));
    if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
    newp-&gt;coef = coef; newp-&gt;exp = exp; newp-&gt;next = ptr;
    if (prev == NULL) r = newp; else prev-&gt;next = newp;
    return r;
}

struct pnode *pmul(struct pnode *p, struct pnode *q) {
    struct pnode *r = NULL, *a, *b;
    for (a = p; a != NULL; a = a-&gt;next)
        for (b = q; b != NULL; b = b-&gt;next)
            r = add_term(r, a-&gt;coef * b-&gt;coef, a-&gt;exp + b-&gt;exp);
    return r;
}</code></pre>
<p>Evaluating a polynomial is one more traversal:</p>
<pre><code>int peval(struct pnode *p, int x) {
    int sum = 0, i, pw;
    for (; p != NULL; p = p-&gt;next) {
        pw = 1;
        for (i = 0; i &lt; p-&gt;exp; i++) pw *= x;
        sum += p-&gt;coef * pw;
    }
    return sum;
}</code></pre>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Add $A = 3x^5 + 2x^3 + 4$ and $B = 6x^4 - 2x^3 + 5x + 1$ using linked lists. Show the comparisons.</p>
<p class="sol">Solution</p>
<ol><li>(3,5) vs (6,4): 5 &gt; 4, attach $3x^5$.</li>
<li>(2,3) vs (6,4): 3 &lt; 4, attach $6x^4$.</li>
<li>(2,3) vs (−2,3): equal, $2 + (-2) = 0$, attach nothing; advance both.</li>
<li>(4,0) vs (5,1): 0 &lt; 1, attach $5x$. Then (4,0) vs (1,0): equal, $4 + 1 = 5$, attach $5$.</li>
<li>Both lists finished.</li></ol>
<p class="ans">Answer: $A + B = 3x^5 + 6x^4 + 5x + 5$ (4 nodes; the $x^3$ terms cancel).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Multiply $(2x + 3)(x^2 - x + 4)$ with the linked-list method.</p>
<p class="sol">Solution</p>
<ol><li>$2x \cdot x^2 = 2x^3$, $2x \cdot (-x) = -2x^2$, $2x \cdot 4 = 8x$: R = $2x^3 - 2x^2 + 8x$.</li>
<li>$3 \cdot x^2 = 3x^2$: combines with $-2x^2$ to give $x^2$.</li>
<li>$3 \cdot (-x) = -3x$: combines with $8x$ to give $5x$. $3 \cdot 4 = 12$: new node.</li></ol>
<p class="ans">Answer: $2x^3 + x^2 + 5x + 12$ (matches the compiled pmul output).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">How many nodes and how many array slots are needed for $P(x) = 9x^{50} + 4x^{20} - x$? Which representation is better?</p>
<p class="sol">Solution</p>
<ol><li>Linked list: 3 non-zero terms, so 3 nodes, each with COEF, EXP and NEXT (9 fields in all).</li>
<li>Array indexed by exponent: exponents 0 to 50, so 51 slots, of which 48 are zero.</li></ol>
<p class="ans">Answer: 3 nodes against 51 slots; the linked list is better for sparse polynomials. For a dense polynomial such as $x^3 + 2x^2 + 3x + 4$ the array (4 slots) is smaller.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Your slides represent the polynomial $6x^3 + 9x^2 + 7x + 1$ with a linked list ("6, 9, 7 and 1 are the coefficients of the terms that have 3, 2, 1 and 0 as their powers"). Draw the list and say what each node stores. How would $6x^3 + 1$ look?</p>
<p class="sol">Solution</p>
<ol><li>One node per non-zero term, fields coefficient | exponent | next, in decreasing order of exponent.</li>
<li>head → [6 | 3 | •] → [9 | 2 | •] → [7 | 1 | •] → [1 | 0 | NULL].</li>
<li>For $6x^3 + 1$ the missing $x^2$ and $x$ terms get no node: head → [6 | 3 | •] → [1 | 0 | NULL]. An array indexed by power would still need 4 slots {1, 0, 0, 6}.</li></ol>
<p class="ans">Answer: 4 nodes (6,3) → (9,2) → (7,1) → (1,0) → NULL; the sparse $6x^3 + 1$ needs only 2 nodes.</p></div>

<div class="wex"><p class="lab">Worked example 5 (asked in a past CAT: CAT-1 E2+TE2 2025-26, Q4)</p>
<p class="q">$P_1(x) = 5x^3 + 4x^2 + 2x + 1$ and $P_2(x) = 3x^3 + 2x^2 - 6$ are stored in singly linked lists (each node: coefficient, exponent). Trace the addition step by step and draw the lists for $P_1$, $P_2$ and the result.</p>
<p class="sol">Solution</p>
<ol><li>Lists: P1: (5,3) → (4,2) → (2,1) → (1,0) → NULL. P2: (3,3) → (2,2) → (−6,0) → NULL. p at (5,3), q at (3,3), R empty.</li>
<li>Step 1: exponents 3 = 3: 5 + 3 = 8 ≠ 0, attach (8,3); advance p and q. R: (8,3).</li>
<li>Step 2: p (4,2), q (2,2): equal, 4 + 2 = 6, attach (6,2); advance both. R: (8,3) → (6,2).</li>
<li>Step 3: p (2,1), q (−6,0): 1 &gt; 0, attach (2,1); advance p only. R: ... → (2,1).</li>
<li>Step 4: p (1,0), q (−6,0): equal, 1 + (−6) = −5 ≠ 0, attach (−5,0); advance both. Both lists end: nothing left to copy.</li>
<li>Check at $x = 1$: $P_1(1) = 12$, $P_2(1) = -1$, $R(1) = 8 + 6 + 2 - 5 = 11 = 12 + (-1)$.</li></ol>
<p class="ans">Answer: $R(x) = 8x^3 + 6x^2 + 2x - 5$, list (8,3) → (6,2) → (2,1) → (−5,0) → NULL (4 nodes; matches the compiled program).</p></div>

<h2>4. More polynomial operations on the same lists</h2>
<h3>(a) Subtraction R = P − Q</h3>
<p>Identical to addition except that every term taken from Q has its sign changed, and equal exponents give COEF[p] − COEF[q].</p>
<svg viewBox="0 0 500 170" class="fig" role="img" aria-label="Subtraction R = P1 - P2: equal exponents give 5-3 and 4-2; P1 alone gives 2x; for x^0, 1-(-6) = 7" style="max-width:500px"><text x="20" y="34" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">P1</text><text x="20" y="84" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">P2</text><text x="20" y="140" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">R</text><rect x="44" y="20" width="84" height="28" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="74" y1="20" x2="74" y2="48" stroke="currentColor" stroke-width="1.2"/><line x1="104" y1="20" x2="104" y2="48" stroke="currentColor" stroke-width="1.2"/><text x="59" y="38" fill="currentColor" font-size="12" text-anchor="middle">5</text><text x="89" y="38" class="t-blue" font-size="12" text-anchor="middle">3</text><circle cx="116" cy="34" r="2.5" fill="currentColor"/><rect x="154" y="20" width="84" height="28" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="184" y1="20" x2="184" y2="48" stroke="currentColor" stroke-width="1.2"/><line x1="214" y1="20" x2="214" y2="48" stroke="currentColor" stroke-width="1.2"/><text x="169" y="38" fill="currentColor" font-size="12" text-anchor="middle">4</text><text x="199" y="38" class="t-blue" font-size="12" text-anchor="middle">2</text><circle cx="226" cy="34" r="2.5" fill="currentColor"/><rect x="264" y="20" width="84" height="28" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="294" y1="20" x2="294" y2="48" stroke="currentColor" stroke-width="1.2"/><line x1="324" y1="20" x2="324" y2="48" stroke="currentColor" stroke-width="1.2"/><text x="279" y="38" fill="currentColor" font-size="12" text-anchor="middle">2</text><text x="309" y="38" class="t-blue" font-size="12" text-anchor="middle">1</text><circle cx="336" cy="34" r="2.5" fill="currentColor"/><rect x="374" y="20" width="84" height="28" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="404" y1="20" x2="404" y2="48" stroke="currentColor" stroke-width="1.2"/><line x1="434" y1="20" x2="434" y2="48" stroke="currentColor" stroke-width="1.2"/><text x="389" y="38" fill="currentColor" font-size="12" text-anchor="middle">1</text><text x="419" y="38" class="t-blue" font-size="12" text-anchor="middle">0</text><line x1="437" y1="45" x2="455" y2="23" stroke="currentColor" stroke-width="1.2"/><line x1="116" y1="34" x2="149.0" y2="34.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="154.0,34.0 147.0,37.5 147.0,30.5"/><line x1="226" y1="34" x2="259.0" y2="34.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="264.0,34.0 257.0,37.5 257.0,30.5"/><line x1="336" y1="34" x2="369.0" y2="34.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="374.0,34.0 367.0,37.5 367.0,30.5"/><rect x="44" y="70" width="84" height="28" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="74" y1="70" x2="74" y2="98" stroke="currentColor" stroke-width="1.2"/><line x1="104" y1="70" x2="104" y2="98" stroke="currentColor" stroke-width="1.2"/><text x="59" y="88" fill="currentColor" font-size="12" text-anchor="middle">3</text><text x="89" y="88" class="t-purple" font-size="12" text-anchor="middle">3</text><circle cx="116" cy="84" r="2.5" fill="currentColor"/><rect x="154" y="70" width="84" height="28" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="184" y1="70" x2="184" y2="98" stroke="currentColor" stroke-width="1.2"/><line x1="214" y1="70" x2="214" y2="98" stroke="currentColor" stroke-width="1.2"/><text x="169" y="88" fill="currentColor" font-size="12" text-anchor="middle">2</text><text x="199" y="88" class="t-purple" font-size="12" text-anchor="middle">2</text><circle cx="226" cy="84" r="2.5" fill="currentColor"/><rect x="374" y="70" width="84" height="28" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="404" y1="70" x2="404" y2="98" stroke="currentColor" stroke-width="1.2"/><line x1="434" y1="70" x2="434" y2="98" stroke="currentColor" stroke-width="1.2"/><text x="389" y="88" fill="currentColor" font-size="12" text-anchor="middle">−6</text><text x="419" y="88" class="t-purple" font-size="12" text-anchor="middle">0</text><line x1="437" y1="95" x2="455" y2="73" stroke="currentColor" stroke-width="1.2"/><line x1="116" y1="84" x2="149.0" y2="84.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="154.0,84.0 147.0,87.5 147.0,80.5"/><line x1="226" y1="84" x2="369.0" y2="84.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="374.0,84.0 367.0,87.5 367.0,80.5"/><rect x="44" y="126" width="84" height="28" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="74" y1="126" x2="74" y2="154" stroke="currentColor" stroke-width="1.2"/><line x1="104" y1="126" x2="104" y2="154" stroke="currentColor" stroke-width="1.2"/><text x="59" y="144" fill="currentColor" font-size="12" text-anchor="middle">2</text><text x="89" y="144" class="t-green" font-size="12" text-anchor="middle">3</text><circle cx="116" cy="140" r="2.5" fill="currentColor"/><rect x="154" y="126" width="84" height="28" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="184" y1="126" x2="184" y2="154" stroke="currentColor" stroke-width="1.2"/><line x1="214" y1="126" x2="214" y2="154" stroke="currentColor" stroke-width="1.2"/><text x="169" y="144" fill="currentColor" font-size="12" text-anchor="middle">2</text><text x="199" y="144" class="t-green" font-size="12" text-anchor="middle">2</text><circle cx="226" cy="140" r="2.5" fill="currentColor"/><rect x="264" y="126" width="84" height="28" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="294" y1="126" x2="294" y2="154" stroke="currentColor" stroke-width="1.2"/><line x1="324" y1="126" x2="324" y2="154" stroke="currentColor" stroke-width="1.2"/><text x="279" y="144" fill="currentColor" font-size="12" text-anchor="middle">2</text><text x="309" y="144" class="t-green" font-size="12" text-anchor="middle">1</text><circle cx="336" cy="140" r="2.5" fill="currentColor"/><rect x="374" y="126" width="84" height="28" rx="3" class="s-green f-green" stroke-width="1.5"/><line x1="404" y1="126" x2="404" y2="154" stroke="currentColor" stroke-width="1.2"/><line x1="434" y1="126" x2="434" y2="154" stroke="currentColor" stroke-width="1.2"/><text x="389" y="144" fill="currentColor" font-size="12" text-anchor="middle">7</text><text x="419" y="144" class="t-green" font-size="12" text-anchor="middle">0</text><line x1="437" y1="151" x2="455" y2="129" stroke="currentColor" stroke-width="1.2"/><line x1="116" y1="140" x2="149.0" y2="140.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="154.0,140.0 147.0,143.5 147.0,136.5"/><line x1="226" y1="140" x2="259.0" y2="140.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="264.0,140.0 257.0,143.5 257.0,136.5"/><line x1="336" y1="140" x2="369.0" y2="140.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="374.0,140.0 367.0,143.5 367.0,136.5"/><text x="320" y="62" class="t-mute" font-size="10" text-anchor="middle">(no x term in P2)</text><text x="250" y="118" class="t-green" font-size="11" text-anchor="middle">R gets: 5−3, 4−2, 2 (copied), 1−(−6)</text></svg><pre><code>struct pnode *psub(struct pnode *p, struct pnode *q) {   /* R = P - Q */
    struct pnode *r = NULL, *last = NULL, *newp;
    int c, e;
    while (p != NULL || q != NULL) {
        if (q == NULL || (p != NULL &amp;&amp; p-&gt;exp &gt; q-&gt;exp)) {
            c = p-&gt;coef; e = p-&gt;exp; p = p-&gt;next;          /* P's term as it is   */
        } else if (p == NULL || q-&gt;exp &gt; p-&gt;exp) {
            c = -q-&gt;coef; e = q-&gt;exp; q = q-&gt;next;         /* Q's term, sign flipped */
        } else {
            c = p-&gt;coef - q-&gt;coef; e = p-&gt;exp;             /* equal powers: subtract */
            p = p-&gt;next; q = q-&gt;next;
            if (c == 0) continue;                          /* cancelled              */
        }
        newp = malloc(sizeof(struct pnode));
        if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
        newp-&gt;coef = c; newp-&gt;exp = e; newp-&gt;next = NULL;
        if (r == NULL) r = newp; else last-&gt;next = newp;
        last = newp;
    }
    return r;
}</code></pre>
<h3>Click through: $P_1 - P_2$ with $P_1 = 5x^3 + 4x^2 + 2x + 1$, $P_2 = 3x^3 + 2x^2 - 6$</h3>
<div class="steps">
<div class="st">p at (5, 3), q at (3, 3): equal exponents. 5 − 3 = 2: attach (2, 3). Both move.</div>
<div class="st">p at (4, 2), q at (2, 2): equal. 4 − 2 = 2: attach (2, 2). Both move.</div>
<div class="st">p at (2, 1), q at (−6, 0): EXP[p] = 1 &gt; 0, take P's term as it is: attach (2, 1). p moves.</div>
<div class="st">p at (1, 0), q at (−6, 0): equal. 1 − (−6) = 7: attach (7, 0). Both become NULL.</div>
<div class="st">Both lists finished. $R = 2x^3 + 2x^2 + 2x + 7$ (compiled output: (2,3) (2,2) (2,1) (7,0)). Check at x = 2: P1(2) − P2(2) = 61 − 26 = 35 = 16 + 8 + 4 + 7.</div>
</div>

<h3>(b) Evaluation P(x) by one traversal</h3>
<pre><code>long peval(struct pnode *p, int x) {      /* value of P at x */
    long sum = 0, power;
    int i;
    for (; p != NULL; p = p-&gt;next) {
        power = 1;
        for (i = 0; i &lt; p-&gt;exp; i++) power *= x;   /* x^exp */
        sum += p-&gt;coef * power;
    }
    return sum;
}</code></pre>
<p>P1(2) = 40 + 16 + 4 + 1 = 61 and P2(2) = 24 + 8 − 6 = 26 (compiled). A quick way to check an addition: evaluate both sides at x = 2; (P1 + P2)(2) must be 61 + 26 = 87, and $8 \cdot 8 + 6 \cdot 4 + 2 \cdot 2 - 5 = 87$ indeed.</p>
<h3>(c) Derivative</h3>
<pre><code>struct pnode *pderiv(struct pnode *p) {   /* dP/dx, new list */
    struct pnode *r = NULL;
    for (; p != NULL; p = p-&gt;next)
        if (p-&gt;exp &gt; 0)                    /* constant term disappears */
            r = attach(r, p-&gt;coef * p-&gt;exp, p-&gt;exp - 1);
    return r;
}</code></pre>
<p>Each term $c x^e$ becomes $c e\, x^{e-1}$ and the constant disappears: $P_1' = 15x^2 + 8x + 2$.</p>
<h2>5. Lipschutz's header form</h2>
<svg viewBox="0 0 500 125" class="fig" role="img" aria-label="Lipschutz form: P1 = 5x^3 + 4x^2 + 2x + 1 as a circular header list; the header has EXP = -1 and the last term points back to it" style="max-width:500px"><text x="30" y="22" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">POLY</text><line x1="30" y1="26" x2="30.0" y2="43.0" class="s-amber" stroke-width="1.2"/><polygon class="d-amber" stroke="none" points="30.0,48.0 26.5,41.0 33.5,41.0"/><rect x="6" y="50" width="84" height="28" rx="3" class="s-gray f-gray" stroke-width="1.5"/><line x1="36" y1="50" x2="36" y2="78" stroke="currentColor" stroke-width="1.2"/><line x1="66" y1="50" x2="66" y2="78" stroke="currentColor" stroke-width="1.2"/><text x="21" y="68" fill="currentColor" font-size="12" text-anchor="middle">–</text><text x="51" y="68" class="t-gray" font-size="12" text-anchor="middle">−1</text><circle cx="78" cy="64" r="2.5" fill="currentColor"/><rect x="106" y="50" width="84" height="28" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="136" y1="50" x2="136" y2="78" stroke="currentColor" stroke-width="1.2"/><line x1="166" y1="50" x2="166" y2="78" stroke="currentColor" stroke-width="1.2"/><text x="121" y="68" fill="currentColor" font-size="12" text-anchor="middle">5</text><text x="151" y="68" class="t-blue" font-size="12" text-anchor="middle">3</text><circle cx="178" cy="64" r="2.5" fill="currentColor"/><rect x="206" y="50" width="84" height="28" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="236" y1="50" x2="236" y2="78" stroke="currentColor" stroke-width="1.2"/><line x1="266" y1="50" x2="266" y2="78" stroke="currentColor" stroke-width="1.2"/><text x="221" y="68" fill="currentColor" font-size="12" text-anchor="middle">4</text><text x="251" y="68" class="t-blue" font-size="12" text-anchor="middle">2</text><circle cx="278" cy="64" r="2.5" fill="currentColor"/><rect x="306" y="50" width="84" height="28" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="336" y1="50" x2="336" y2="78" stroke="currentColor" stroke-width="1.2"/><line x1="366" y1="50" x2="366" y2="78" stroke="currentColor" stroke-width="1.2"/><text x="321" y="68" fill="currentColor" font-size="12" text-anchor="middle">2</text><text x="351" y="68" class="t-blue" font-size="12" text-anchor="middle">1</text><circle cx="378" cy="64" r="2.5" fill="currentColor"/><rect x="406" y="50" width="84" height="28" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="436" y1="50" x2="436" y2="78" stroke="currentColor" stroke-width="1.2"/><line x1="466" y1="50" x2="466" y2="78" stroke="currentColor" stroke-width="1.2"/><text x="421" y="68" fill="currentColor" font-size="12" text-anchor="middle">1</text><text x="451" y="68" class="t-blue" font-size="12" text-anchor="middle">0</text><circle cx="478" cy="64" r="2.5" fill="currentColor"/><line x1="78" y1="64" x2="101.0" y2="64.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="106.0,64.0 99.0,67.5 99.0,60.5"/><line x1="178" y1="64" x2="201.0" y2="64.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="206.0,64.0 199.0,67.5 199.0,60.5"/><line x1="278" y1="64" x2="301.0" y2="64.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="306.0,64.0 299.0,67.5 299.0,60.5"/><line x1="378" y1="64" x2="401.0" y2="64.0" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="406.0,64.0 399.0,67.5 399.0,60.5"/><path d="M 478 64 C 495 64, 495 108, 250 108 C 10 108, 2 100, 30 80" fill="none" class="s-gray" stroke-width="1.2"/><polygon class="d-gray" stroke="none" points="30.0,79.0 30.6,86.8 24.2,84.2"/><text x="70" y="44" class="t-mute" font-size="11" text-anchor="middle">header</text><text x="250" y="121" class="t-mute" font-size="11" text-anchor="middle">the last term links back to the header: no NULL, and EXP = −1 stops every scan</text></svg>
<div class="box tip"><p class="t">Exam tip</p><p>In the addition algorithm, write the three cases as a clear table: EXP[p] &gt; EXP[q] (copy p), EXP[p] &lt; EXP[q] (copy q), equal (add, skip if 0), then "copy the remaining terms of the unfinished list". Draw P, Q and R as COEF | EXP | NEXT boxes. Those two things carry most of the marks in the CAT-1 E2 question.</p></div>
<div class="tw"><table><tr><th class="l">Operation (m and n terms)</th><th>Time</th><th>Result size</th></tr>
<tr><td class="l">Add / subtract</td><td class="g">O(m + n)</td><td class="y">at most m + n terms</td></tr>
<tr><td class="l">Multiply (combine like terms)</td><td class="r">O(mn × size of R) with sorted insertion</td><td class="y">at most mn terms</td></tr>
<tr><td class="l">Evaluate at x</td><td class="y">O(sum of exponents) as written</td><td class="b">one number</td></tr>
<tr><td class="l">Derivative</td><td class="g">O(m)</td><td class="g">m or m − 1 terms</td></tr></table></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Show answer: (6x^4 − 2x^2 + 7) − (3x^5 − 2x^2 + 4x) = ?</button><div hidden><p>$-3x^5 + 6x^4 - 4x + 7$: the $x^2$ terms cancel (−2 − (−2) = 0), so no node is made for them. (Compiled: (−3,5) (6,4) (−4,1) (7,0).)</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: what does psub(P, P) return?</button><div hidden><p>NULL (the zero polynomial): every pair of terms cancels and is skipped. Your display function must print 0 for an empty list.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: why must terms be kept in decreasing order of exponent?</button><div hidden><p>Addition is a merge: it only compares the current terms of P and Q. If the lists were unsorted, equal powers could be missed and the result would contain two terms with the same exponent.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Storing terms in increasing exponent order in one list and decreasing in the other: the merge then gives wrong results. Both must use the same (decreasing) order.</li>
<li>Attaching a term whose coefficient sum is 0.</li>
<li>Forgetting to copy the leftover terms of the longer polynomial after the main loop.</li>
<li>Advancing only one pointer when the exponents are equal.</li>
<li>Drawing a polynomial node with two fields; it needs three (COEF, EXP, NEXT).</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Polynomial node fields</div><div class="bk">COEF, EXP, NEXT; terms in decreasing EXP.</div></div>
<div class="flip"><div class="fr">Addition: EXP[p] > EXP[q]</div><div class="bk">Copy P's term, advance p.</div></div>
<div class="flip"><div class="fr">Addition: equal exponents</div><div class="bk">Add coefficients; attach only if the sum ≠ 0; advance both.</div></div>
<div class="flip"><div class="fr">After one list ends</div><div class="bk">Copy all remaining terms of the other list.</div></div>
<div class="flip"><div class="fr">Time for adding m-term and n-term polynomials</div><div class="bk">O(m + n) with a tail pointer for R.</div></div>
<div class="flip"><div class="fr">Subtraction differs from addition by…</div><div class="bk">Negating every term taken from Q.</div></div>
<div class="flip"><div class="fr">Lipschutz header for a polynomial</div><div class="bk">Circular header list; header EXP = −1 acts as a sentinel.</div></div>
<div class="flip"><div class="fr">CAT-1 E2 example result</div><div class="bk">(5x³ + 4x² + 2x + 1) + (3x³ + 2x² − 6) = 8x³ + 6x² + 2x − 5.</div></div>
</div>

`,
  quiz: [
    {q: 'A node of a polynomial linked list contains:', o: ['DATA and NEXT', 'COEF, EXP and NEXT', 'ROW, COL and VALUE', 'PREV, DATA and NEXT'], a: 1, w: 'Each term needs its coefficient, its exponent and a pointer to the next term.'},
    {q: 'In polynomial addition, when EXP[p] = EXP[q] and COEF[p] + COEF[q] = 0:', o: ['Attach a node with coefficient 0', 'Attach nothing and advance both pointers', 'Stop the algorithm', 'Advance only p'], a: 1, w: 'A zero term is not stored; both terms have been used, so both pointers move on.'},
    {q: 'Time complexity of adding polynomials with m and n terms (tail pointer used for R):', o: ['O(m n)', 'O(m + n)', 'O(max(m, n)^2)', 'O(log(m + n))'], a: 1, w: 'Every comparison consumes at least one term from P or Q.'},
    {q: '(3x^2 + 2x) + (-3x^2 + 5) =', o: ['2x + 5', '6x^2 + 2x + 5', '2x - 5', '-2x + 5'], a: 0, w: 'The x^2 terms cancel (3 - 3 = 0); 2x and 5 are copied.'},
    {q: 'Why is a linked list preferred over an array for x^1000 + 1?', o: ['Arrays cannot store large numbers', 'The array would need 1001 slots for only 2 non-zero terms', 'Linked lists are always faster', 'Arrays cannot be added'], a: 1, w: 'Linked representation stores only non-zero terms.'},
    {q: 'In Lipschutz\'s circular header list for polynomials, the header node has EXP =', o: ['0', '-1', 'the highest exponent', 'NULL'], a: 1, w: 'Since every real exponent is at least 0, EXP = -1 makes the header a sentinel.'},
    {q: "In polynomial subtraction R = P − Q, a term of Q whose exponent is not in P is attached as:", o: ["It is", "With its coefficient negated", "With exponent negated", "It is skipped"], a: 1, w: "R = P − Q, so a term only in Q contributes −COEF[q] x^EXP[q]. Skipping it or copying it unchanged gives P + Q or loses the term."},
    {q: "(5x³ + 4x² + 2x + 1) − (3x³ + 2x² − 6) =", o: ["2x³ + 2x² + 2x − 5", "2x³ + 2x² + 2x + 7", "8x³ + 6x² + 2x − 5", "2x³ + 2x² − 2x + 7"], a: 1, w: "5 − 3 = 2, 4 − 2 = 2, 2x copied, 1 − (−6) = 7. The answer with −5 is the sum's constant; 8x³… is the sum."},
    {q: "For P(x) = 5x³ + 4x² + 2x + 1, P(2) equals:", o: ["61", "45", "29", "87"], a: 0, w: "40 + 16 + 4 + 1 = 61. 87 is P1(2) + P2(2) from the CAT example."},
    {q: "The derivative of the list (3,4) → (−2,1) → (9,0) is:", o: ["(12,3) → (−2,0)", "(12,3) → (−2,0) → (0,−1)", "(3,3) → (−2,0)", "(12,4) → (−2,1)"], a: 0, w: "c x^e becomes ce x^(e−1): 12x³ and −2; the constant 9 disappears and no node is made for it."},
    {q: "In Lipschutz's circular header representation, the header node's EXP is set to −1 because:", o: ["It counts the terms", "Every real exponent is larger, so it acts as a sentinel ending the scan", "It marks the polynomial as negative", "C requires it"], a: 1, w: "When the scan reaches the header, its EXP is smaller than any real exponent, so the comparisons end the merge without a NULL test."},
    {q: "Adding polynomials with 4 and 3 terms produces at most how many terms?", o: ["3", "4", "7", "12"], a: 2, w: "If no exponents match, every term is copied: 4 + 3 = 7. Matching exponents only reduce the count; 12 = 4 × 3 is the bound for multiplication."},
    {q: "Spot the error in an addition loop: \"if (p->exp == q->exp) { c = p->coef + q->coef; p = p->next; }\"", o: ["Nothing", "q is not advanced, so Q's term is used again", "c should be a product", "The exponent should be doubled"], a: 1, w: "Both pointers must move after combining equal powers; otherwise the same Q term is compared with the next P term and added a second time."}
  ],
  exam: [
    {q: 'Asked in a past CAT (CAT-1 E2+TE2 2025-26, Q4). Consider two polynomials P1(x) and P2(x) represented using singly linked lists, where each node stores a coefficient and an exponent. Let P1(x) = 5x^3 + 4x^2 + 2x + 1 and P2(x) = 3x^3 + 2x^2 - 6. Write an algorithm to perform polynomial addition using the linked list representation. Trace the addition step by step, showing how terms with the same exponent are compared and combined. Draw neat linked list diagrams for P1, P2 and the result. (10 marks)', m: 10, ans: String.raw`<p><b>Node (1 mark):</b> coef | exp | next, terms in decreasing order of exponent.</p>
<p><b>Algorithm (4 marks):</b></p>
<pre><code>POLYADD(P, Q)         [P, Q: first terms; result R]
1. R := NULL, LAST := NULL
2. Repeat while P ≠ NULL and Q ≠ NULL:
     If EXP[P] &gt; EXP[Q]: ATTACH(COEF[P], EXP[P]); P := NEXT[P]
     Else if EXP[P] &lt; EXP[Q]: ATTACH(COEF[Q], EXP[Q]); Q := NEXT[Q]
     Else: SUM := COEF[P] + COEF[Q]
           If SUM ≠ 0: ATTACH(SUM, EXP[P])
           P := NEXT[P]; Q := NEXT[Q]
3. Repeat while P ≠ NULL: ATTACH(COEF[P], EXP[P]); P := NEXT[P]
4. Repeat while Q ≠ NULL: ATTACH(COEF[Q], EXP[Q]); Q := NEXT[Q]
5. Return R
ATTACH(C, E): NEW := getnode(); COEF[NEW] := C; EXP[NEW] := E; NEXT[NEW] := NULL;
              if R = NULL then R := NEW else NEXT[LAST] := NEW; LAST := NEW</code></pre>
<p><b>Diagrams (2 marks):</b> P1: [5|3|•] → [4|2|•] → [2|1|•] → [1|0|NULL]. P2: [3|3|•] → [2|2|•] → [−6|0|NULL].</p>
<p><b>Trace (3 marks):</b></p>
<div class="tw"><table><tr><th>Step</th><th>P at</th><th>Q at</th><th>Compare</th><th class="l">Action</th></tr>
<tr><td>1</td><td>(5,3)</td><td>(3,3)</td><td>3 = 3</td><td class="l">5 + 3 = 8, attach (8,3), advance both</td></tr>
<tr><td>2</td><td>(4,2)</td><td>(2,2)</td><td>2 = 2</td><td class="l">4 + 2 = 6, attach (6,2), advance both</td></tr>
<tr><td>3</td><td>(2,1)</td><td>(−6,0)</td><td>1 &gt; 0</td><td class="l">attach (2,1), advance P</td></tr>
<tr><td>4</td><td>(1,0)</td><td>(−6,0)</td><td>0 = 0</td><td class="l">1 − 6 = −5, attach (−5,0), advance both; both NULL, stop</td></tr></table></div>
<p>Result: [8|3|•] → [6|2|•] → [2|1|•] → [−5|0|NULL], i.e. $8x^3 + 6x^2 + 2x - 5$. Time $O(m + n) = O(4 + 3)$.</p>`},
    {q: 'Explain how a polynomial is represented using a linked list. Write an algorithm and a C function to add two polynomials. Illustrate with P = 5x^4 + 3x^2 + 2x + 7 and Q = 4x^3 − 3x^2 + 6x. (10 marks)', m: 10, ans: String.raw`<p><b>Representation:</b> one node per non-zero term with fields COEF, EXP, NEXT, in decreasing order of EXP. P: (5,4) → (3,2) → (2,1) → (7,0) → NULL. Q: (4,3) → (−3,2) → (6,1) → NULL.</p>
<p><b>Algorithm:</b> while both lists remain: if EXP[p] &gt; EXP[q] attach p's term and advance p; if less, attach q's term and advance q; if equal, add coefficients, attach if non-zero, advance both. Then copy the leftovers of whichever list remains.</p>
<pre><code>struct pnode *padd(struct pnode *p, struct pnode *q) {
    struct pnode *r = NULL;              /* result list R */
    int sum;
    while (p != NULL &amp;&amp; q != NULL) {
        if (p-&gt;exp &gt; q-&gt;exp) {           /* copy term of P */
            r = attach(r, p-&gt;coef, p-&gt;exp);
            p = p-&gt;next;
        } else if (p-&gt;exp &lt; q-&gt;exp) {    /* copy term of Q */
            r = attach(r, q-&gt;coef, q-&gt;exp);
            q = q-&gt;next;
        } else {                         /* equal powers: add coefficients */
            sum = p-&gt;coef + q-&gt;coef;
            if (sum != 0)                /* drop a zero term */
                r = attach(r, sum, p-&gt;exp);
            p = p-&gt;next;
            q = q-&gt;next;
        }
    }
    while (p != NULL) {                  /* copy what is left of P */
        r = attach(r, p-&gt;coef, p-&gt;exp);
        p = p-&gt;next;
    }
    while (q != NULL) {                  /* copy what is left of Q */
        r = attach(r, q-&gt;coef, q-&gt;exp);
        q = q-&gt;next;
    }
    return r;
}</code></pre>
<p><b>Trace:</b> (5,4) vs (4,3): attach 5x^4. (3,2) vs (4,3): attach 4x^3. (3,2) vs (−3,2): sum 0, skip. (2,1) vs (6,1): attach 8x. Q ends: copy 7. Result $R = 5x^4 + 4x^3 + 8x + 7$, i.e. (5,4) → (4,3) → (8,1) → (7,0) → NULL. Complexity $O(m + n)$.</p>`},
    {q: 'Add the polynomials A = 3x^5 + 2x^3 + 4 and B = 6x^4 − 2x^3 + 5x + 1 using linked lists. Draw the three lists. (5 marks)', m: 5, ans: String.raw`<p>A: (3,5) → (2,3) → (4,0). B: (6,4) → (−2,3) → (5,1) → (1,0).</p>
<p>Steps: 5 &gt; 4 attach (3,5); 3 &lt; 4 attach (6,4); 3 = 3: 2 − 2 = 0 skip; 0 &lt; 1 attach (5,1); 0 = 0: 4 + 1 = 5 attach (5,0).</p>
<p>Result: (3,5) → (6,4) → (5,1) → (5,0) → NULL, i.e. $3x^5 + 6x^4 + 5x + 5$.</p>`},
    {q: 'Write a C function to multiply two polynomials represented as linked lists, combining like terms. Find (2x + 3)(x^2 − x + 4). (8 marks)', m: 8, ans: String.raw`<pre><code>/* add coef*x^exp into an ordered list, combining like terms */
struct pnode *add_term(struct pnode *r, int coef, int exp) {
    struct pnode *ptr = r, *prev = NULL, *newp;
    while (ptr != NULL &amp;&amp; ptr-&gt;exp &gt; exp) { prev = ptr; ptr = ptr-&gt;next; }
    if (ptr != NULL &amp;&amp; ptr-&gt;exp == exp) {          /* like term exists */
        ptr-&gt;coef += coef;
        if (ptr-&gt;coef == 0) {                      /* remove zero term */
            if (prev == NULL) r = ptr-&gt;next; else prev-&gt;next = ptr-&gt;next;
            free(ptr);
        }
        return r;
    }
    newp = (struct pnode *) malloc(sizeof(struct pnode));
    if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
    newp-&gt;coef = coef; newp-&gt;exp = exp; newp-&gt;next = ptr;
    if (prev == NULL) r = newp; else prev-&gt;next = newp;
    return r;
}

struct pnode *pmul(struct pnode *p, struct pnode *q) {
    struct pnode *r = NULL, *a, *b;
    for (a = p; a != NULL; a = a-&gt;next)
        for (b = q; b != NULL; b = b-&gt;next)
            r = add_term(r, a-&gt;coef * b-&gt;coef, a-&gt;exp + b-&gt;exp);
    return r;
}</code></pre>
<p>Each pair of terms gives a product term (coef = $c_1 c_2$, exp = $e_1 + e_2$), inserted in order; an existing term with the same exponent has its coefficient increased, and a term that becomes 0 is removed.</p>
<p>$(2x+3)(x^2-x+4)$: $2x^3 - 2x^2 + 8x + 3x^2 - 3x + 12 = 2x^3 + x^2 + 5x + 12$.</p>`},
    {q: 'Compare the array and linked list representations of polynomials. (4 marks)', m: 4, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Array (index = exponent)</th><th class="l">Linked list</th></tr>
<tr><td class="l">Space</td><td class="l">highest degree + 1 slots, even if mostly zero</td><td class="l">one node per non-zero term (3 fields)</td></tr>
<tr><td class="l">Sparse polynomial ($x^{1000}+1$)</td><td class="l">1001 slots</td><td class="l">2 nodes</td></tr>
<tr><td class="l">Dense polynomial</td><td class="l">compact</td><td class="l">extra EXP and NEXT per term</td></tr>
<tr><td class="l">Size change</td><td class="l">fixed maximum degree</td><td class="l">grows and shrinks freely</td></tr>
<tr><td class="l">Addition</td><td class="l">a[i] + b[i] for all i, $O(\text{degree})$</td><td class="l">merge, $O(m + n)$ terms</td></tr></table></div>`},
    {q: "Write a C function to subtract two polynomials stored as singly linked lists (COEF, EXP, NEXT; decreasing exponents). Trace it for P1(x) = 5x^3 + 4x^2 + 2x + 1 and P2(x) = 3x^3 + 2x^2 − 6, draw the result list and verify it by evaluating at x = 2. (8 marks)", m: 8, ans: "<pre><code>struct pnode *psub(struct pnode *p, struct pnode *q) {   /* R = P - Q */\n    struct pnode *r = NULL, *last = NULL, *newp;\n    int c, e;\n    while (p != NULL || q != NULL) {\n        if (q == NULL || (p != NULL &amp;&amp; p-&gt;exp &gt; q-&gt;exp)) {\n            c = p-&gt;coef; e = p-&gt;exp; p = p-&gt;next;          /* P's term as it is   */\n        } else if (p == NULL || q-&gt;exp &gt; p-&gt;exp) {\n            c = -q-&gt;coef; e = q-&gt;exp; q = q-&gt;next;         /* Q's term, sign flipped */\n        } else {\n            c = p-&gt;coef - q-&gt;coef; e = p-&gt;exp;             /* equal powers: subtract */\n            p = p-&gt;next; q = q-&gt;next;\n            if (c == 0) continue;                          /* cancelled              */\n        }\n        newp = malloc(sizeof(struct pnode));\n        if (newp == NULL) { printf(\"OVERFLOW\\n\"); exit(1); }\n        newp-&gt;coef = c; newp-&gt;exp = e; newp-&gt;next = NULL;\n        if (r == NULL) r = newp; else last-&gt;next = newp;\n        last = newp;\n    }\n    return r;\n}</code></pre><div class=\"tw\"><table><tr><th>p</th><th>q</th><th>Case</th><th>Attached</th></tr>\n<tr><td>(5,3)</td><td>(3,3)</td><td>equal</td><td>(2,3)</td></tr>\n<tr><td>(4,2)</td><td>(2,2)</td><td>equal</td><td>(2,2)</td></tr>\n<tr><td>(2,1)</td><td>(−6,0)</td><td>EXP[p] &gt; EXP[q]</td><td>(2,1)</td></tr>\n<tr><td>(1,0)</td><td>(−6,0)</td><td>equal</td><td>(7,0)</td></tr></table></div>\n<p>R: [2|3|•] → [2|2|•] → [2|1|•] → [7|0|NULL], i.e. $2x^3 + 2x^2 + 2x + 7$.</p>\n<p><b>Check:</b> P1(2) = 61, P2(2) = 26, 61 − 26 = 35, and R(2) = 16 + 8 + 4 + 7 = 35.</p>\n<p>Marks: code 4, trace 2, list diagram 1, check 1.</p>"},
    {q: "Write C functions to (a) evaluate a polynomial stored as a linked list at a given x and (b) build the linked list of its derivative. Apply both to P(x) = 6x^4 − 2x^2 + 7 at x = 2. (5 marks)", m: 5, ans: "<pre><code>long peval(struct pnode *p, int x) {      /* value of P at x */\n    long sum = 0, power;\n    int i;\n    for (; p != NULL; p = p-&gt;next) {\n        power = 1;\n        for (i = 0; i &lt; p-&gt;exp; i++) power *= x;   /* x^exp */\n        sum += p-&gt;coef * power;\n    }\n    return sum;\n}</code></pre><pre><code>struct pnode *pderiv(struct pnode *p) {   /* dP/dx, new list */\n    struct pnode *r = NULL;\n    for (; p != NULL; p = p-&gt;next)\n        if (p-&gt;exp &gt; 0)                    /* constant term disappears */\n            r = attach(r, p-&gt;coef * p-&gt;exp, p-&gt;exp - 1);\n    return r;\n}</code></pre><p>P(2) = 6·16 − 2·4 + 7 = 96 − 8 + 7 = <b>95</b>. Derivative: (24, 3) → (−4, 1), i.e. $24x^3 - 4x$ (the constant term gives no node).</p>\n<p>Marks: (a) 2, (b) 2, results 1.</p>"}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var frames = [], fi = 0;
  function parse(s) {
    var re = /([+-])(\d*)(x(\^(\d+))?)?/g, m, pos = 0, t = {}, out = [], e, c, k;
    s = String(s).replace(/\s+/g, '').replace(/\*/g, '');
    if (!s) return null;
    if (s.charAt(0) !== '+' && s.charAt(0) !== '-') s = '+' + s;
    while (pos < s.length) {
      re.lastIndex = pos;
      m = re.exec(s);
      if (!m || m.index !== pos || (!m[2] && !m[3])) return null;
      pos = re.lastIndex;
      c = m[2] ? parseInt(m[2], 10) : 1;
      if (m[1] === '-') c = -c;
      e = m[3] ? (m[5] ? parseInt(m[5], 10) : 1) : 0;
      if (e > 20) return null;
      t[e] = (t[e] || 0) + c;
    }
    for (k in t) if (t[k] !== 0) out.push({c: t[k], e: parseInt(k, 10)});
    out.sort(function (a, b) { return b.e - a.e; });
    return out.length > 8 ? null : out;
  }
  function term(t, first) {
    var c = t.c, s = '', a = Math.abs(c);
    s = first ? (c < 0 ? '−' : '') : (c < 0 ? ' − ' : ' + ');
    if (t.e === 0) return s + a;
    return s + (a === 1 ? '' : a) + 'x' + (t.e === 1 ? '' : '^' + t.e);
  }
  function par(c) { return c < 0 ? '(' + c + ')' : String(c); }
  function str(p) { if (!p.length) return '0'; return p.map(function (t, i) { return term(t, i === 0); }).join(''); }
  function svg(P, Q, R, ip, iq, nr) {
    var CW = 34, EW = 26, LW = 18, W = CW + EW + LW, GAP = 30, X0 = 40, rows = [[P, ip, 'P'], [Q, iq, 'Q'], [R, -2, 'R']];
    var n = Math.max(P.length, Q.length, R.length, 1), width = X0 + n * (W + GAP) + 40, s = [];
    rows.forEach(function (row, r) {
      var y = 34 + r * 78, list = row[0];
      s.push('<text x="4" y="' + (y + 19) + '" fill="currentColor" font-size="13">' + row[2] + '</text>');
      if (!list.length) s.push('<text x="' + X0 + '" y="' + (y + 19) + '" fill="currentColor" font-size="12">NULL</text>');
      list.forEach(function (t, i) {
        var x = X0 + i * (W + GAP), d = (r === 2 && i === nr) ? ' stroke-dasharray="4 3"' : '';
        s.push('<rect x="' + x + '" y="' + y + '" width="' + W + '" height="30" fill="none" stroke="currentColor"' + d + '/>');
        s.push('<line x1="' + (x + CW) + '" y1="' + y + '" x2="' + (x + CW) + '" y2="' + (y + 30) + '" stroke="currentColor"/>');
        s.push('<line x1="' + (x + CW + EW) + '" y1="' + y + '" x2="' + (x + CW + EW) + '" y2="' + (y + 30) + '" stroke="currentColor"/>');
        s.push('<text x="' + (x + CW / 2) + '" y="' + (y + 19) + '" text-anchor="middle" fill="currentColor" font-size="12">' + t.c + '</text>');
        s.push('<text x="' + (x + CW + EW / 2) + '" y="' + (y + 19) + '" text-anchor="middle" fill="currentColor" font-size="12">' + t.e + '</text>');
        if (i + 1 < list.length) {
          var x1 = x + CW + EW + LW / 2, x2 = x + W + GAP;
          s.push('<circle cx="' + x1 + '" cy="' + (y + 15) + '" r="2.5" fill="currentColor"/><line x1="' + x1 + '" y1="' + (y + 15) + '" x2="' + (x2 - 6) + '" y2="' + (y + 15) + '" stroke="currentColor"/><polygon fill="currentColor" points="' + x2 + ',' + (y + 15) + ' ' + (x2 - 7) + ',' + (y + 11.5) + ' ' + (x2 - 7) + ',' + (y + 18.5) + '"/>');
        } else s.push('<line x1="' + (x + CW + EW + 3) + '" y1="' + (y + 27) + '" x2="' + (x + W - 3) + '" y2="' + (y + 3) + '" stroke="currentColor"/>');
        if (i === row[1]) {
          var cx = x + W / 2;
          s.push('<text x="' + cx + '" y="' + (y - 18) + '" text-anchor="middle" fill="currentColor" font-size="11">' + row[2].toLowerCase() + '</text><line x1="' + cx + '" y1="' + (y - 14) + '" x2="' + cx + '" y2="' + (y - 6) + '" stroke="currentColor"/><polygon fill="currentColor" points="' + cx + ',' + (y - 1) + ' ' + (cx - 3.5) + ',' + (y - 8) + ' ' + (cx + 3.5) + ',' + (y - 8) + '"/>');
        }
      });
      if (row[1] === list.length && r < 2) s.push('<text x="' + (X0 + list.length * (W + GAP)) + '" y="' + (y + 19) + '" fill="currentColor" font-size="11">' + row[2].toLowerCase() + ' = NULL</text>');
    });
    return '<svg viewBox="0 0 ' + width + ' 250" class="fig" role="img" aria-label="Lists P, Q and result R; each node holds coefficient, exponent and link" style="max-width:' + width + 'px">' + s.join('') + '</svg>';
  }
  function build(P, Q) {
    var R = [], i = 0, j = 0, fr = [], sum;
    function snap(m, nr) { fr.push({pic: svg(P, Q, R.slice(), i, j, nr), msg: m}); }
    snap('p := START of P, q := START of Q, R := NULL. Each node: COEF | EXP | NEXT.', -1);
    while (i < P.length && j < Q.length) {
      if (P[i].e > Q[j].e) { R.push({c: P[i].c, e: P[i].e}); i++; snap('EXP[p] = ' + P[i - 1].e + ' > EXP[q] = ' + Q[j].e + ': attach (' + P[i - 1].c + ', ' + P[i - 1].e + ') to R; p := NEXT[p].', R.length - 1); }
      else if (P[i].e < Q[j].e) { R.push({c: Q[j].c, e: Q[j].e}); j++; snap('EXP[p] = ' + P[i].e + ' < EXP[q] = ' + Q[j - 1].e + ': attach (' + Q[j - 1].c + ', ' + Q[j - 1].e + ') to R; q := NEXT[q].', R.length - 1); }
      else {
        sum = P[i].c + Q[j].c; i++; j++;
        if (sum !== 0) { R.push({c: sum, e: P[i - 1].e}); snap('Equal exponents ' + P[i - 1].e + ': COEF = ' + P[i - 1].c + ' + ' + par(Q[j - 1].c) + ' = ' + sum + '; attach (' + sum + ', ' + P[i - 1].e + '); advance both p and q.', R.length - 1); }
        else snap('Equal exponents ' + P[i - 1].e + ': ' + P[i - 1].c + ' + ' + par(Q[j - 1].c) + ' = 0, so no node is attached; advance both p and q.', -1);
      }
    }
    while (i < P.length) { R.push({c: P[i].c, e: P[i].e}); i++; snap('q = NULL: copy the rest of P, term (' + P[i - 1].c + ', ' + P[i - 1].e + ').', R.length - 1); }
    while (j < Q.length) { R.push({c: Q[j].c, e: Q[j].e}); j++; snap('p = NULL: copy the rest of Q, term (' + Q[j - 1].c + ', ' + Q[j - 1].e + ').', R.length - 1); }
    snap('Done. R = ' + str(R) + '  (' + R.length + ' nodes; at most m + n = ' + (P.length + Q.length) + ' steps, so O(m + n)).', -1);
    return fr;
  }
  function show() {
    var i, li, ol = document.createElement('ol');
    q('pic').innerHTML = frames[fi].pic;
    for (i = 0; i <= fi; i++) { li = document.createElement('li'); li.textContent = frames[i].msg; ol.appendChild(li); }
    q('log').innerHTML = ''; q('log').appendChild(ol);
    q('cnt').textContent = 'Step ' + (fi + 1) + ' of ' + frames.length;
  }
  function start() {
    var P = parse(q('p').value), Q = parse(q('q').value);
    if (!P || !Q) { q('log').textContent = 'Could not read a polynomial. Write terms like 5x^4 + 3x^2 - 2x + 7 (whole-number coefficients, powers up to 20, at most 8 terms).'; q('pic').innerHTML = ''; q('cnt').textContent = ''; return; }
    q('log').textContent = '';
    frames = build(P, Q); fi = 0; show();
    frames[0].msg = 'P = ' + str(P) + ', Q = ' + str(Q) + '. ' + frames[0].msg; show();
  }
  q('go').addEventListener('click', start);
  q('nx').addEventListener('click', function () { if (fi < frames.length - 1) { fi++; show(); } });
  q('all').addEventListener('click', function () { if (frames.length) { fi = frames.length - 1; show(); } });
  start();
})(root); }
});

COURSE.lessons.push({
  id: 'm2-9',
  mod: 2,
  title: 'Sparse matrices: triplet (array) and linked representations',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A sparse matrix is mostly zeros. Storing every zero wastes memory and time, so we store only the non-zero entries: as (row, column, value) triplets in an array, or as nodes in linked lists.</p>

<h2>1. What is a sparse matrix?</h2>
<div class="box def"><p class="t">Definition</p>
<p>A matrix is <b>sparse</b> when most of its elements are zero (a common working rule: more than half, and in practice far more). The opposite is a <b>dense</b> matrix.</p>
$$\text{sparsity} = \frac{\text{number of zero elements}}{m \times n}$$
<p>Triplet (3-tuple) storage needs $3(t+1)$ integers for $t$ non-zero elements, against $m \times n$ for the full matrix, so it saves space when $3(t+1) &lt; mn$.</p></div>
<p>Example, a $5 \times 6$ matrix with 5 non-zero elements:</p>
$$A = \begin{bmatrix} 0&0&3&0&0&0\\ 0&0&0&0&0&9\\ 0&5&0&0&0&0\\ 0&0&0&0&0&0\\ 8&0&0&2&0&0 \end{bmatrix}$$
<p>Zeros: $30 - 5 = 25$, so sparsity $= 25/30 \approx 83.3\%$. Special sparse shapes (lower/upper triangular, tridiagonal, diagonal) can even be stored by formula, but here we treat the general case.</p>

<h2>2. Array (triplet) representation</h2>
<p>Use a 2-D array with 3 columns. Row 0 is a header holding (number of rows, number of columns, number of non-zero elements). Rows 1 to $t$ hold (row, column, value), in row-major order (sorted by row, then column). Indices start at 0 here, as in C.</p>
<div class="tw"><table>
<tr><th></th><th>Row</th><th>Col</th><th>Value</th></tr>
<tr><td>[0] header</td><td>5</td><td>6</td><td>5</td></tr>
<tr><td>[1]</td><td>0</td><td>2</td><td>3</td></tr>
<tr><td>[2]</td><td>1</td><td>5</td><td>9</td></tr>
<tr><td>[3]</td><td>2</td><td>1</td><td>5</td></tr>
<tr><td>[4]</td><td>4</td><td>0</td><td>8</td></tr>
<tr><td>[5]</td><td>4</td><td>3</td><td>2</td></tr>
</table></div>
<p>Space: $6 \times 3 = 18$ integers instead of 30.</p>
<pre><code>Algorithm TRIPLET(A, M, N, T)
1. Set K := 1.
2. Repeat for I := 0 to M − 1:
3.     Repeat for J := 0 to N − 1:
4.         If A[I][J] ≠ 0, then:
               Set T[K][0] := I, T[K][1] := J, T[K][2] := A[I][J] and K := K + 1.
   [End of loops]
5. Set T[0][0] := M, T[0][1] := N and T[0][2] := K − 1.
6. Exit.</code></pre>
<pre><code>/* t[0] = {rows, cols, count}; t[1..count] = {row, col, value} */
int to_triplet(int a[R][C], int t[][3]) {
    int i, j, k = 1;
    for (i = 0; i &lt; R; i++)
        for (j = 0; j &lt; C; j++)
            if (a[i][j] != 0) {          /* store only non-zero entries */
                t[k][0] = i;
                t[k][1] = j;
                t[k][2] = a[i][j];
                k++;
            }
    t[0][0] = R;
    t[0][1] = C;
    t[0][2] = k - 1;                     /* number of non-zero terms */
    return k - 1;
}

void print_triplet(int t[][3]) {
    int k;
    printf("Row Col Val\n");
    for (k = 0; k &lt;= t[0][2]; k++)
        printf("%3d %3d %3d\n", t[k][0], t[k][1], t[k][2]);
}</code></pre>
<p>Conversion scans every element: $O(mn)$.</p>

<h3>Transpose of a sparse matrix in triplet form</h3>
<p>Transposing swaps row and column of every triplet. To keep the result in row-major order, collect the terms column by column: first every term in column 0, then column 1, and so on.</p>
<pre><code>Algorithm TRANSPOSE(T, B)
1. Set B[0][0] := T[0][1], B[0][1] := T[0][0], B[0][2] := T[0][2] and Q := 1.
2. Repeat for COL := 0 to T[0][1] − 1:            [each column of A]
3.     Repeat for K := 1 to T[0][2]:              [scan all terms]
4.         If T[K][1] = COL, then:
               Set B[Q][0] := T[K][1], B[Q][1] := T[K][0],
                   B[Q][2] := T[K][2] and Q := Q + 1.
   [End of loops]
5. Exit.</code></pre>
<pre><code>void transpose(int t[][3], int b[][3]) {   /* simple transpose */
    int n = t[0][2], col, k, q = 1;
    b[0][0] = t[0][1];                   /* rows and columns swap */
    b[0][1] = t[0][0];
    b[0][2] = n;
    for (col = 0; col &lt; t[0][1]; col++)  /* for every column of A ... */
        for (k = 1; k &lt;= n; k++)         /* ... pick its terms in row order */
            if (t[k][1] == col) {
                b[q][0] = t[k][1];
                b[q][1] = t[k][0];
                b[q][2] = t[k][2];
                q++;
            }
}</code></pre>
<p>Time $O(n \cdot t)$ for $n$ columns and $t$ terms. (The "fast transpose" first counts the terms in each column, works out where each column's terms start in B, and places every term directly: $O(n + t)$.)</p>
<div class="tw"><table>
<tr><th>Transpose B</th><th>Row</th><th>Col</th><th>Value</th></tr>
<tr><td>[0]</td><td>6</td><td>5</td><td>5</td></tr>
<tr><td>[1]</td><td>0</td><td>4</td><td>8</td></tr>
<tr><td>[2]</td><td>1</td><td>2</td><td>5</td></tr>
<tr><td>[3]</td><td>2</td><td>0</td><td>3</td></tr>
<tr><td>[4]</td><td>3</td><td>4</td><td>2</td></tr>
<tr><td>[5]</td><td>5</td><td>1</td><td>9</td></tr>
</table></div>

<h2>3. Linked representations</h2>
<p>A triplet array has a fixed size; inserting a new non-zero element in the middle means shifting rows. Linked lists avoid that.</p>
<h3>(a) One list of triplet nodes</h3>
<p>Each node holds ROW, COL, VALUE and NEXT, in row-major order.</p>
<svg viewBox="0 0 707 46" class="fig" role="img" aria-label="Single linked list of nodes (row, col, value) for matrix A" style="max-width:707px"><text x="6" y="25" class="t-amber" font-weight="bold" font-size="12">START</text><line x1="46" y1="21" x2="58.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="61.5,21 54.5,24.5 54.5,17.5"/><rect x="61.5" y="6" width="98" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="74.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">0</text><line x1="87.5" y1="6" x2="87.5" y2="36" stroke="currentColor"/><text x="100.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="113.5" y1="6" x2="113.5" y2="36" stroke="currentColor"/><text x="126.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="139.5" y1="6" x2="139.5" y2="36" stroke="currentColor"/><circle cx="149.5" cy="21" r="2.5" fill="currentColor"/><line x1="149.5" y1="21" x2="190.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="193.5,21 186.5,24.5 186.5,17.5"/><rect x="193.5" y="6" width="98" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="206.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="219.5" y1="6" x2="219.5" y2="36" stroke="currentColor"/><text x="232.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="245.5" y1="6" x2="245.5" y2="36" stroke="currentColor"/><text x="258.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">9</text><line x1="271.5" y1="6" x2="271.5" y2="36" stroke="currentColor"/><circle cx="281.5" cy="21" r="2.5" fill="currentColor"/><line x1="281.5" y1="21" x2="322.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="325.5,21 318.5,24.5 318.5,17.5"/><rect x="325.5" y="6" width="98" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="338.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="351.5" y1="6" x2="351.5" y2="36" stroke="currentColor"/><text x="364.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="377.5" y1="6" x2="377.5" y2="36" stroke="currentColor"/><text x="390.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="403.5" y1="6" x2="403.5" y2="36" stroke="currentColor"/><circle cx="413.5" cy="21" r="2.5" fill="currentColor"/><line x1="413.5" y1="21" x2="454.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="457.5,21 450.5,24.5 450.5,17.5"/><rect x="457.5" y="6" width="98" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="470.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="483.5" y1="6" x2="483.5" y2="36" stroke="currentColor"/><text x="496.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">0</text><line x1="509.5" y1="6" x2="509.5" y2="36" stroke="currentColor"/><text x="522.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">8</text><line x1="535.5" y1="6" x2="535.5" y2="36" stroke="currentColor"/><circle cx="545.5" cy="21" r="2.5" fill="currentColor"/><line x1="545.5" y1="21" x2="586.5" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="589.5,21 582.5,24.5 582.5,17.5"/><rect x="589.5" y="6" width="98" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="602.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">4</text><line x1="615.5" y1="6" x2="615.5" y2="36" stroke="currentColor"/><text x="628.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="641.5" y1="6" x2="641.5" y2="36" stroke="currentColor"/><text x="654.5" y="25" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="667.5" y1="6" x2="667.5" y2="36" stroke="currentColor"/><line x1="670.5" y1="33" x2="684.5" y2="9" stroke="currentColor"/></svg>
<pre><code>struct snode {
    int row, col, val;
    struct snode *next;
};

/* one linked list of non-zero terms in row-major order */
struct snode *to_linked(int a[R][C]) {
    struct snode *start = NULL, *last = NULL, *newp;
    int i, j;
    for (i = 0; i &lt; R; i++)
        for (j = 0; j &lt; C; j++)
            if (a[i][j] != 0) {
                newp = (struct snode *) malloc(sizeof(struct snode));
                if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
                newp-&gt;row = i; newp-&gt;col = j; newp-&gt;val = a[i][j];
                newp-&gt;next = NULL;
                if (start == NULL) start = newp;
                else last-&gt;next = newp;
                last = newp;             /* keep a tail pointer: O(1) append */
            }
    return start;
}

void print_linked(struct snode *p) {
    for (; p != NULL; p = p-&gt;next)
        printf("(%d,%d,%d) -&gt; ", p-&gt;row, p-&gt;col, p-&gt;val);
    printf("NULL\n");
}</code></pre>
<h3>(b) Array of row lists</h3>
<p>Keep an array of $m$ row-head pointers; row $i$'s list holds (COL, VALUE) nodes for that row. Reaching a row is $O(1)$ and the row number need not be stored in the nodes.</p>
<svg viewBox="0 0 267 222" class="fig" role="img" aria-label="Row lists for A: row 0 has (2,3); row 1 has (5,9); row 2 has (1,5); row 3 is empty; row 4 has (0,8) then (3,2)" style="max-width:267px"><text x="6" y="25" fill="currentColor" font-size="12">row[0]</text><line x1="53.2" y1="21" x2="66" y2="21" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="69,21 62,24.5 62,17.5"/><rect x="69" y="6" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="82" y="25" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="95" y1="6" x2="95" y2="36" stroke="currentColor"/><text x="108" y="25" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="121" y1="6" x2="121" y2="36" stroke="currentColor"/><line x1="124" y1="33" x2="138" y2="9" stroke="currentColor"/><text x="6" y="69" fill="currentColor" font-size="12">row[1]</text><line x1="53.2" y1="65" x2="66" y2="65" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="69,65 62,68.5 62,61.5"/><rect x="69" y="50" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="82" y="69" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="95" y1="50" x2="95" y2="80" stroke="currentColor"/><text x="108" y="69" fill="currentColor" font-size="12" text-anchor="middle">9</text><line x1="121" y1="50" x2="121" y2="80" stroke="currentColor"/><line x1="124" y1="77" x2="138" y2="53" stroke="currentColor"/><text x="6" y="113" fill="currentColor" font-size="12">row[2]</text><line x1="53.2" y1="109" x2="66" y2="109" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="69,109 62,112.5 62,105.5"/><rect x="69" y="94" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="82" y="113" fill="currentColor" font-size="12" text-anchor="middle">1</text><line x1="95" y1="94" x2="95" y2="124" stroke="currentColor"/><text x="108" y="113" fill="currentColor" font-size="12" text-anchor="middle">5</text><line x1="121" y1="94" x2="121" y2="124" stroke="currentColor"/><line x1="124" y1="121" x2="138" y2="97" stroke="currentColor"/><text x="6" y="157" fill="currentColor" font-size="12">row[3]</text><text x="69" y="157" class="t-red" font-size="12">NULL</text><text x="6" y="201" fill="currentColor" font-size="12">row[4]</text><line x1="53.2" y1="197" x2="66" y2="197" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="69,197 62,200.5 62,193.5"/><rect x="69" y="182" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="82" y="201" fill="currentColor" font-size="12" text-anchor="middle">0</text><line x1="95" y1="182" x2="95" y2="212" stroke="currentColor"/><text x="108" y="201" fill="currentColor" font-size="12" text-anchor="middle">8</text><line x1="121" y1="182" x2="121" y2="212" stroke="currentColor"/><circle cx="131" cy="197" r="2.5" fill="currentColor"/><line x1="131" y1="197" x2="172" y2="197" stroke="currentColor"/><polygon fill="currentColor" stroke="none" points="175,197 168,200.5 168,193.5"/><rect x="175" y="182" width="72" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="188" y="201" fill="currentColor" font-size="12" text-anchor="middle">3</text><line x1="201" y1="182" x2="201" y2="212" stroke="currentColor"/><text x="214" y="201" fill="currentColor" font-size="12" text-anchor="middle">2</text><line x1="227" y1="182" x2="227" y2="212" stroke="currentColor"/><line x1="230" y1="209" x2="244" y2="185" stroke="currentColor"/></svg>
<h3>(c) Multilinked (orthogonal) representation</h3>
<p>Each node has five fields: ROW, COL, VALUE, RIGHT (next non-zero in the same row) and DOWN (next non-zero in the same column). There are header nodes for every row and every column, usually circular. A whole row or a whole column can then be walked directly, which helps in matrix multiplication and transpose. Node of A[4][3] = 2 is on row 4's list after (4,0,8) and on column 3's list as its only node.</p>
<div class="tw"><table>
<tr><th class="l">Representation</th><th class="l">Space for t non-zeros</th><th class="l">Insert a new non-zero</th><th class="l">Best for</th></tr>
<tr><td class="l">2-D array</td><td class="l">$mn$</td><td class="l">$O(1)$</td><td class="l">dense matrices</td></tr>
<tr><td class="l">Triplet array</td><td class="l">$3(t+1)$</td><td class="l">$O(t)$ shifting</td><td class="l">fixed matrices, transpose</td></tr>
<tr><td class="l">Linked (triplet nodes)</td><td class="l">$t$ nodes (3 values + 1 pointer each)</td><td class="l">$O(t)$ search, no shifting</td><td class="l">changing matrices</td></tr>
<tr><td class="l">Orthogonal list</td><td class="l">$t$ nodes (5 fields) + headers</td><td class="l">walk one row and one column</td><td class="l">row and column operations</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">For matrix A above, compute the memory needed (int = 4 bytes, pointer = 8 bytes, 64-bit) by the full array, the triplet array and the single linked list of triplet nodes.</p>
<p class="sol">Solution</p>
<ol><li>Full array: $5 \times 6 = 30$ ints $= 120$ bytes.</li>
<li>Triplet: $(5+1) \times 3 = 18$ ints $= 72$ bytes.</li>
<li>Linked list: each node has 3 ints + 1 pointer = 12 + 4 (padding) + 8 = 24 bytes (sizeof checked with gcc); $5 \times 24 = 120$ bytes, plus 8 for START.</li></ol>
<p class="ans">Answer: 120, 72 and 128 bytes. For so small a matrix the triplet array wins; linked forms pay off when the matrix is large and keeps changing.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A triplet array is (3, 4, 4), (0, 1, 7), (1, 3, −2), (2, 0, 4), (2, 2, 6). Write the matrix and its transpose in triplet form.</p>
<p class="sol">Solution</p>
<ol><li>Header: 3 rows, 4 columns, 4 non-zeros. Place 7 at [0][1], −2 at [1][3], 4 at [2][0], 6 at [2][2].</li>
<li>Matrix: $\begin{bmatrix}0&7&0&0\\0&0&0&-2\\4&0&6&0\end{bmatrix}$.</li>
<li>Transpose, column by column: column 0 gives (0, 2, 4); column 1 gives (1, 0, 7); column 2 gives (2, 2, 6); column 3 gives (3, 1, −2).</li></ol>
<p class="ans">Answer: transpose = (4, 3, 4), (0, 2, 4), (1, 0, 7), (2, 2, 6), (3, 1, −2).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Up to how many non-zero elements does the triplet form of a $10 \times 10$ matrix save space?</p>
<p class="sol">Solution</p>
<ol><li>Need $3(t+1) &lt; 100$, i.e. $t + 1 &lt; 33.3$, so $t \le 32$.</li>
<li>At $t = 32$: $3 \times 33 = 99 &lt; 100$. At $t = 33$: $102 &gt; 100$.</li></ol>
<p class="ans">Answer: at most 32 non-zero elements (sparsity at least 68%).</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Your slides use the 4 × 5 matrix below. Represent it (a) with the slides' array of three rows named Row, Column, Value and (b) as a linked list whose nodes have the four fields Row, Column, Value, Next node. Use 0-based indices as the slides do.</p>
<pre><code>0 0 3 0 4
0 0 5 7 0
0 0 0 0 0
0 2 6 0 0</code></pre>
<p class="sol">Solution</p>
<ol><li>Scan row by row: non-zeros 3 at (0,2), 4 at (0,4), 5 at (1,2), 7 at (1,3), 2 at (3,1), 6 at (3,2). That is 6 non-zeros out of 20, so 14 zeros (70% sparse).</li>
<li>(a) Array with three rows and one column per non-zero (3 × 6):
<div class="tw"><table><tr><th>Row</th><td>0</td><td>0</td><td>1</td><td>1</td><td>3</td><td>3</td></tr><tr><th>Column</th><td>2</td><td>4</td><td>2</td><td>3</td><td>1</td><td>2</td></tr><tr><th>Value</th><td>3</td><td>4</td><td>5</td><td>7</td><td>2</td><td>6</td></tr></table></div></li>
<li>(b) Linked list (row-major order): START → [0|2|3|•] → [0|4|4|•] → [1|2|5|•] → [1|3|7|•] → [3|1|2|•] → [3|2|6|NULL].</li>
<li>Storage: full matrix 20 values; triplet array 18 values; linked list 6 nodes of 3 values + 1 pointer. Row 2 is all zero, so it has no entry at all.</li></ol>
<p class="ans">Answer: 6 triplets (0,2,3), (0,4,4), (1,2,5), (1,3,7), (3,1,2), (3,2,6), stored either as a 3 × 6 array or as 6 linked nodes. (Many textbooks write the same triplets as rows of a t × 3 table, with an extra first row 4, 5, 6 for rows, columns and count; both layouts hold the same information.)</p></div>

<div class="box formula"><p class="t">Formula: space and sparsity</p><p>Full array: $mn$ values. Triplet array: $3(t+1)$ integers. Linked triplet nodes: $t$ nodes of 3 values + 1 pointer. Sparsity $= \frac{mn - t}{mn}$. Triplet is smaller when $3(t+1) &lt; mn$.</p></div>
<h2>4. Fast transpose (O(n + t))</h2>
<svg viewBox="0 0 480 200" class="fig" role="img" aria-label="Matrix A (5 by 6) with its 5 non-zero cells coloured, and its transpose (6 by 5) with the same colours: each value moves from (i, j) to (j, i)" style="max-width:480px"><text x="118" y="14" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">A (5 × 6)</text><text x="38" y="36" class="t-mute" font-size="10" text-anchor="middle">0</text><text x="70" y="36" class="t-mute" font-size="10" text-anchor="middle">1</text><text x="102" y="36" class="t-mute" font-size="10" text-anchor="middle">2</text><text x="134" y="36" class="t-mute" font-size="10" text-anchor="middle">3</text><text x="166" y="36" class="t-mute" font-size="10" text-anchor="middle">4</text><text x="198" y="36" class="t-mute" font-size="10" text-anchor="middle">5</text><text x="12" y="62" class="t-mute" font-size="10" text-anchor="middle">0</text><rect x="23" y="43" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="38" y="62" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="55" y="43" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="70" y="62" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="87" y="43" width="30" height="28" rx="2" class="s-blue f-blue" stroke-width="1.2"/><text x="102" y="62" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">3</text><rect x="119" y="43" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="134" y="62" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="151" y="43" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="166" y="62" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="183" y="43" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="198" y="62" class="t-mute" font-size="12" text-anchor="middle">0</text><text x="12" y="92" class="t-mute" font-size="10" text-anchor="middle">1</text><rect x="23" y="73" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="38" y="92" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="55" y="73" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="70" y="92" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="87" y="73" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="102" y="92" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="119" y="73" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="134" y="92" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="151" y="73" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="166" y="92" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="183" y="73" width="30" height="28" rx="2" class="s-purple f-purple" stroke-width="1.2"/><text x="198" y="92" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">9</text><text x="12" y="122" class="t-mute" font-size="10" text-anchor="middle">2</text><rect x="23" y="103" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="38" y="122" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="55" y="103" width="30" height="28" rx="2" class="s-green f-green" stroke-width="1.2"/><text x="70" y="122" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">5</text><rect x="87" y="103" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="102" y="122" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="119" y="103" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="134" y="122" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="151" y="103" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="166" y="122" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="183" y="103" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="198" y="122" class="t-mute" font-size="12" text-anchor="middle">0</text><text x="12" y="152" class="t-mute" font-size="10" text-anchor="middle">3</text><rect x="23" y="133" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="38" y="152" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="55" y="133" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="70" y="152" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="87" y="133" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="102" y="152" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="119" y="133" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="134" y="152" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="151" y="133" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="166" y="152" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="183" y="133" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="198" y="152" class="t-mute" font-size="12" text-anchor="middle">0</text><text x="12" y="182" class="t-mute" font-size="10" text-anchor="middle">4</text><rect x="23" y="163" width="30" height="28" rx="2" class="s-red f-red" stroke-width="1.2"/><text x="38" y="182" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">8</text><rect x="55" y="163" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="70" y="182" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="87" y="163" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="102" y="182" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="119" y="163" width="30" height="28" rx="2" class="s-amber f-amber" stroke-width="1.2"/><text x="134" y="182" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">2</text><rect x="151" y="163" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="166" y="182" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="183" y="163" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="198" y="182" class="t-mute" font-size="12" text-anchor="middle">0</text><text x="330" y="-2" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold"></text><text x="266" y="20" class="t-mute" font-size="10" text-anchor="middle">0</text><text x="298" y="20" class="t-mute" font-size="10" text-anchor="middle">1</text><text x="330" y="20" class="t-mute" font-size="10" text-anchor="middle">2</text><text x="362" y="20" class="t-mute" font-size="10" text-anchor="middle">3</text><text x="394" y="20" class="t-mute" font-size="10" text-anchor="middle">4</text><text x="240" y="46" class="t-mute" font-size="10" text-anchor="middle">0</text><rect x="251" y="27" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="266" y="46" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="283" y="27" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="298" y="46" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="315" y="27" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="330" y="46" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="347" y="27" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="362" y="46" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="379" y="27" width="30" height="28" rx="2" class="s-red f-red" stroke-width="1.2"/><text x="394" y="46" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">8</text><text x="240" y="76" class="t-mute" font-size="10" text-anchor="middle">1</text><rect x="251" y="57" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="266" y="76" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="283" y="57" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="298" y="76" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="315" y="57" width="30" height="28" rx="2" class="s-green f-green" stroke-width="1.2"/><text x="330" y="76" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">5</text><rect x="347" y="57" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="362" y="76" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="379" y="57" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="394" y="76" class="t-mute" font-size="12" text-anchor="middle">0</text><text x="240" y="106" class="t-mute" font-size="10" text-anchor="middle">2</text><rect x="251" y="87" width="30" height="28" rx="2" class="s-blue f-blue" stroke-width="1.2"/><text x="266" y="106" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">3</text><rect x="283" y="87" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="298" y="106" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="315" y="87" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="330" y="106" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="347" y="87" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="362" y="106" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="379" y="87" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="394" y="106" class="t-mute" font-size="12" text-anchor="middle">0</text><text x="240" y="136" class="t-mute" font-size="10" text-anchor="middle">3</text><rect x="251" y="117" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="266" y="136" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="283" y="117" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="298" y="136" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="315" y="117" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="330" y="136" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="347" y="117" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="362" y="136" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="379" y="117" width="30" height="28" rx="2" class="s-amber f-amber" stroke-width="1.2"/><text x="394" y="136" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">2</text><text x="240" y="166" class="t-mute" font-size="10" text-anchor="middle">4</text><rect x="251" y="147" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="266" y="166" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="283" y="147" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="298" y="166" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="315" y="147" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="330" y="166" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="347" y="147" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="362" y="166" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="379" y="147" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="394" y="166" class="t-mute" font-size="12" text-anchor="middle">0</text><text x="240" y="196" class="t-mute" font-size="10" text-anchor="middle">5</text><rect x="251" y="177" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="266" y="196" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="283" y="177" width="30" height="28" rx="2" class="s-purple f-purple" stroke-width="1.2"/><text x="298" y="196" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">9</text><rect x="315" y="177" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="330" y="196" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="347" y="177" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="362" y="196" class="t-mute" font-size="12" text-anchor="middle">0</text><rect x="379" y="177" width="30" height="28" rx="2" class="s-gray" fill="none" stroke-width="0.6"/><text x="394" y="196" class="t-mute" font-size="12" text-anchor="middle">0</text><text x="330" y="196" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">Aᵀ (6 × 5)</text></svg>
<p>The simple transpose scans all $t$ terms once for every column: $O(n \cdot t)$. The fast transpose does three short passes: count the terms in each column of A, turn the counts into starting positions in B, then drop every term straight into its place.</p>
<svg viewBox="0 0 480 130" class="fig" role="img" aria-label="Fast transpose of A: terms per column 1, 1, 1, 1, 0, 1 and start positions in B 1, 2, 3, 4, 5, 5" style="max-width:480px"><text x="70" y="34" class="t-mute" font-size="11" text-anchor="end">column of A</text><text x="70" y="64" class="t-blue" font-size="11" text-anchor="end">terms</text><text x="70" y="94" class="t-green" font-size="11" text-anchor="end">start in B</text><text x="111" y="34" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">0</text><rect x="86" y="48" width="50" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="111" y="65" fill="currentColor" font-size="12" text-anchor="middle">1</text><rect x="86" y="78" width="50" height="24" rx="3" class="s-green f-green" stroke-width="1.5"/><text x="111" y="95" fill="currentColor" font-size="12" text-anchor="middle">1</text><text x="173" y="34" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">1</text><rect x="148" y="48" width="50" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="173" y="65" fill="currentColor" font-size="12" text-anchor="middle">1</text><rect x="148" y="78" width="50" height="24" rx="3" class="s-green f-green" stroke-width="1.5"/><text x="173" y="95" fill="currentColor" font-size="12" text-anchor="middle">2</text><text x="235" y="34" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">2</text><rect x="210" y="48" width="50" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="235" y="65" fill="currentColor" font-size="12" text-anchor="middle">1</text><rect x="210" y="78" width="50" height="24" rx="3" class="s-green f-green" stroke-width="1.5"/><text x="235" y="95" fill="currentColor" font-size="12" text-anchor="middle">3</text><text x="297" y="34" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">3</text><rect x="272" y="48" width="50" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="297" y="65" fill="currentColor" font-size="12" text-anchor="middle">1</text><rect x="272" y="78" width="50" height="24" rx="3" class="s-green f-green" stroke-width="1.5"/><text x="297" y="95" fill="currentColor" font-size="12" text-anchor="middle">4</text><text x="359" y="34" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">4</text><rect x="334" y="48" width="50" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="359" y="65" fill="currentColor" font-size="12" text-anchor="middle">0</text><rect x="334" y="78" width="50" height="24" rx="3" class="s-green f-green" stroke-width="1.5"/><text x="359" y="95" fill="currentColor" font-size="12" text-anchor="middle">5</text><text x="421" y="34" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">5</text><rect x="396" y="48" width="50" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="421" y="65" fill="currentColor" font-size="12" text-anchor="middle">1</text><rect x="396" y="78" width="50" height="24" rx="3" class="s-green f-green" stroke-width="1.5"/><text x="421" y="95" fill="currentColor" font-size="12" text-anchor="middle">5</text><text x="260" y="122" class="t-mute" font-size="11" text-anchor="middle">start[j] = start[j − 1] + terms[j − 1], with start[0] = 1</text></svg><pre><code>void fast_transpose(int t[][3], int b[][3]) {
    int rowterms[MAXT], startpos[MAXT];
    int ncols = t[0][1], n = t[0][2], i, j;
    b[0][0] = ncols; b[0][1] = t[0][0]; b[0][2] = n;
    if (n == 0) return;
    for (i = 0; i &lt; ncols; i++) rowterms[i] = 0;
    for (i = 1; i &lt;= n; i++) rowterms[t[i][1]]++;      /* terms in each column of A */
    startpos[0] = 1;
    for (i = 1; i &lt; ncols; i++)                         /* where each column starts in B */
        startpos[i] = startpos[i - 1] + rowterms[i - 1];
    for (i = 1; i &lt;= n; i++) {                          /* place every term directly */
        j = startpos[t[i][1]]++;
        b[j][0] = t[i][1];
        b[j][1] = t[i][0];
        b[j][2] = t[i][2];
    }
}</code></pre>
<h3>Click through: fast transpose of A</h3>
<div class="steps">
<div class="st">Header of B: (6, 5, 5): rows and columns swap, count stays 5.</div>
<div class="st">Count terms per column of A: col 0: 1 (8), col 1: 1 (5), col 2: 1 (3), col 3: 1 (2), col 4: 0, col 5: 1 (9).</div>
<div class="st">Starting positions: start[0] = 1, start[1] = 2, start[2] = 3, start[3] = 4, start[4] = 5, start[5] = 5 + 0 = 5.</div>
<div class="st">Term (0, 2, 3): column 2 starts at 3, so B[3] = (2, 0, 3); start[2] becomes 4. Term (1, 5, 9): B[5] = (5, 1, 9).</div>
<div class="st">Term (2, 1, 5): B[2] = (1, 2, 5). Term (4, 0, 8): B[1] = (0, 4, 8). Term (4, 3, 2): B[4] = (3, 4, 2).</div>
<div class="st">B = (6,5,5), (0,4,8), (1,2,5), (2,0,3), (3,4,2), (5,1,9): the same as the simple transpose, already in row-major order (compiled check).</div>
</div>

<h2>5. Adding two sparse matrices in triplet form</h2>
<p>Exactly the polynomial-addition merge of m2-8, with the key (row, col) in row-major order instead of the exponent: copy the term that comes first, add the values when the positions are equal, and drop a sum of 0.</p>
<pre><code>/* C = A + B, both in triplet form, same size, terms in row-major order */
int sparse_add(int a[][3], int b[][3], int c[][3]) {
    int i = 1, j = 1, k = 1, na = a[0][2], nb = b[0][2], s;
    while (i &lt;= na &amp;&amp; j &lt;= nb) {
        long ka = a[i][0] * 1000L + a[i][1];     /* row-major key of A's term */
        long kb = b[j][0] * 1000L + b[j][1];
        if (ka &lt; kb) {                           /* A's term comes first */
            c[k][0] = a[i][0]; c[k][1] = a[i][1]; c[k][2] = a[i][2]; k++; i++;
        } else if (kb &lt; ka) {                    /* B's term comes first */
            c[k][0] = b[j][0]; c[k][1] = b[j][1]; c[k][2] = b[j][2]; k++; j++;
        } else {                                 /* same position: add */
            s = a[i][2] + b[j][2];
            if (s != 0) { c[k][0] = a[i][0]; c[k][1] = a[i][1]; c[k][2] = s; k++; }
            i++; j++;
        }
    }
    for (; i &lt;= na; i++, k++) { c[k][0] = a[i][0]; c[k][1] = a[i][1]; c[k][2] = a[i][2]; }
    for (; j &lt;= nb; j++, k++) { c[k][0] = b[j][0]; c[k][1] = b[j][1]; c[k][2] = b[j][2]; }
    c[0][0] = a[0][0]; c[0][1] = a[0][1]; c[0][2] = k - 1;
    return k - 1;
}</code></pre>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Add A (above) and D, a 5 × 6 matrix with triplets (0, 2, −3), (1, 1, 4), (3, 5, 7), (4, 3, 6).</p>
<p class="sol">Solution</p>
<ol><li>(0,2): both have it, 3 + (−3) = 0: no term.</li>
<li>Next keys: A (1,5) vs D (1,1): (1,1) comes first, copy (1,1,4). Then A's (1,5,9) vs D's (3,5): copy (1,5,9), then (2,1,5).</li>
<li>A (4,0) vs D (3,5): copy (3,5,7). A (4,0,8) vs D (4,3): copy (4,0,8). Then (4,3): 2 + 6 = 8.</li></ol>
<p class="ans">Answer: header (5, 6, 6); terms (1,1,4), (1,5,9), (2,1,5), (3,5,7), (4,0,8), (4,3,8). Time $O(t_A + t_D)$. (Compiled check.)</p></div>
<div class="tw"><table><tr><th class="l">Operation on triplets (t terms, n columns)</th><th>Time</th></tr>
<tr><td class="l">Matrix → triplet (scan m × n)</td><td class="y">O(mn)</td></tr>
<tr><td class="l">Simple transpose</td><td class="r">O(n · t)</td></tr>
<tr><td class="l">Fast transpose</td><td class="g">O(n + t)</td></tr>
<tr><td class="l">Addition (merge)</td><td class="g">O(t_A + t_B)</td></tr>
<tr><td class="l">Access element (i, j)</td><td class="y">O(t) search (O(log t) by binary search on the sorted keys)</td></tr></table></div>
<div class="box tip"><p class="t">Exam tip</p><p>Always write the header row (rows, cols, count) and keep the triplets in row-major order; say so in one line. In a transpose answer, swap the header's first two numbers and show that the output is again row-major.</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Show answer: a 6 × 7 matrix has 9 non-zero elements. Is the triplet form smaller?</button><div hidden><p>Full: 42 integers. Triplet: $3(9 + 1) = 30$ integers. Yes, smaller. Break-even: $3(t + 1) &lt; 42 \Rightarrow t \le 12$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: why is the transpose of a row-major triplet list not just "swap row and col in each line"?</button><div hidden><p>Swapping alone gives the right terms in the wrong order (sorted by the old row = new column). B must be row-major in its own rows, so the terms have to be regrouped by A's column: that is what both transpose algorithms do.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: start positions for column counts 2, 0, 3, 1?</button><div hidden><p>1, 3, 3, 6 (each start = previous start + previous count).</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting the header row (rows, columns, count) of the triplet table.</li>
<li>Transposing by only swapping row and column of each triplet: the result is no longer in row-major order. Collect by column (or use fast transpose).</li>
<li>Writing the header of the transpose unchanged: rows and columns must swap.</li>
<li>Mixing 0-based and 1-based indices within one answer; state which you use.</li>
<li>Saying triplet form always saves space; it does only when $3(t+1) &lt; mn$.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Sparse matrix</div><div class="bk">Most elements are zero; store only the non-zeros.</div></div>
<div class="flip"><div class="fr">Triplet header row</div><div class="bk">(number of rows, number of columns, number of non-zeros).</div></div>
<div class="flip"><div class="fr">Triplet space for t non-zeros</div><div class="bk">3(t + 1) integers; saves space when 3(t + 1) &lt; mn.</div></div>
<div class="flip"><div class="fr">Simple vs fast transpose</div><div class="bk">O(n·t) vs O(n + t).</div></div>
<div class="flip"><div class="fr">Fast transpose: two helper arrays</div><div class="bk">terms per column and starting position of each column in B.</div></div>
<div class="flip"><div class="fr">Adding triplet matrices</div><div class="bk">Merge in row-major order; add equal positions; drop zero sums.</div></div>
<div class="flip"><div class="fr">Orthogonal list node fields</div><div class="bk">ROW, COL, VALUE, RIGHT, DOWN.</div></div>
<div class="flip"><div class="fr">Sparsity of A (5 × 6, 5 non-zeros)</div><div class="bk">25/30 ≈ 83.3%.</div></div>
</div>

`,
  quiz: [
    {q: 'The first row of a triplet (3-tuple) representation stores:', o: ['The first non-zero element', 'Number of rows, number of columns, number of non-zero elements', 'The largest element', 'Zero, zero, zero'], a: 1, w: 'Row 0 is a header describing the whole matrix.'},
    {q: 'A 5 x 6 matrix with 5 non-zero elements needs how many integers in triplet form?', o: ['15', '18', '30', '36'], a: 1, w: '(t + 1) x 3 = 6 x 3 = 18.'},
    {q: 'Triplet form saves space when:', o: ['t > mn', '3(t + 1) < mn', 't = m + n', 'Always'], a: 1, w: 'It stores 3 numbers per non-zero plus a header row.'},
    {q: 'In the transpose of a triplet matrix, the header (m, n, t) becomes:', o: ['(m, n, t)', '(n, m, t)', '(t, n, m)', '(n, m, 0)'], a: 1, w: 'Rows and columns swap; the count of non-zeros is the same.'},
    {q: 'In the orthogonal (multilinked) representation each node has:', o: ['DATA and NEXT', 'ROW, COL, VALUE, RIGHT and DOWN', 'COEF and EXP', 'PREV and NEXT only'], a: 1, w: 'RIGHT links along the row, DOWN along the column.'},
    {q: 'Sparsity of a 5 x 6 matrix with 5 non-zero elements is about:', o: ['16.7%', '50%', '83.3%', '100%'], a: 2, w: '25 zeros out of 30 elements.'},
    {q: "Fast transpose of a sparse matrix with n columns and t non-zero terms takes:", o: ["O(n·t)", "O(n + t)", "O(n²)", "O(t log t)"], a: 1, w: "It counts terms per column (O(t)), builds start positions (O(n)) and places each term once (O(t)). O(n·t) is the simple transpose."},
    {q: "Column counts of A are 1, 1, 1, 1, 0, 1. The starting positions in B (1-based terms) are:", o: ["1, 2, 3, 4, 5, 5", "0, 1, 2, 3, 4, 4", "1, 2, 3, 4, 4, 5", "1, 1, 1, 1, 0, 1"], a: 0, w: "start[0] = 1 and start[j] = start[j−1] + count[j−1]: 1, 2, 3, 4, 5, 5+0 = 5. The 0-based list forgets that row 0 is the header."},
    {q: "Adding triplets (2, 3, 4) of A and (2, 3, −4) of B gives:", o: ["(2, 3, 0)", "No term in C", "(2, 3, 8)", "(4, 6, 0)"], a: 1, w: "Equal positions are added; a zero sum is not stored, otherwise C would not be a valid sparse representation."},
    {q: "In a row-major triplet list, which term comes first: (1, 5) or (2, 0)?", o: ["(1, 5)", "(2, 0)", "Either", "The one with the bigger value"], a: 0, w: "Row-major order sorts by row first, then by column, so every row-1 term precedes every row-2 term."},
    {q: "A 6 × 7 matrix: up to how many non-zero elements is the triplet form strictly smaller than the full array?", o: ["12", "13", "14", "21"], a: 0, w: "3(t + 1) < 42 gives t + 1 < 14, so t ≤ 12. With t = 13, 3 × 14 = 42 is equal, not smaller."},
    {q: "Header (5, 6, 5) of A. The header of its transpose is:", o: ["(5, 6, 5)", "(6, 5, 5)", "(5, 5, 6)", "(6, 6, 5)"], a: 1, w: "Rows and columns swap; the number of non-zero terms stays the same."},
    {q: "Why is sparse-matrix addition in triplet form O(t_A + t_B) and not O(mn)?", o: ["It uses binary search", "It merges the two sorted term lists, touching each term once", "It skips the header", "It uses the transpose"], a: 1, w: "Like polynomial addition, two pointers walk the row-major lists; the zeros are never visited."}
  ],
  exam: [
    {q: 'What is a sparse matrix? Represent the given 5 x 6 matrix A in triplet form, write a C function to convert a matrix to triplet form and a function to transpose it. Show the transpose. (10 marks)', m: 10, ans: String.raw`<p>A sparse matrix has most elements zero; storing only non-zero elements saves space and time.</p>
<p>A (rows 0 to 4): row 0: 0 0 3 0 0 0; row 1: 0 0 0 0 0 9; row 2: 0 5 0 0 0 0; row 3: all zero; row 4: 8 0 0 2 0 0.</p>
<p><b>Triplet:</b> (5,6,5), (0,2,3), (1,5,9), (2,1,5), (4,0,8), (4,3,2).</p>
<pre><code>/* t[0] = {rows, cols, count}; t[1..count] = {row, col, value} */
int to_triplet(int a[R][C], int t[][3]) {
    int i, j, k = 1;
    for (i = 0; i &lt; R; i++)
        for (j = 0; j &lt; C; j++)
            if (a[i][j] != 0) {          /* store only non-zero entries */
                t[k][0] = i;
                t[k][1] = j;
                t[k][2] = a[i][j];
                k++;
            }
    t[0][0] = R;
    t[0][1] = C;
    t[0][2] = k - 1;                     /* number of non-zero terms */
    return k - 1;
}

void print_triplet(int t[][3]) {
    int k;
    printf("Row Col Val\n");
    for (k = 0; k &lt;= t[0][2]; k++)
        printf("%3d %3d %3d\n", t[k][0], t[k][1], t[k][2]);
}

void transpose(int t[][3], int b[][3]) {   /* simple transpose */
    int n = t[0][2], col, k, q = 1;
    b[0][0] = t[0][1];                   /* rows and columns swap */
    b[0][1] = t[0][0];
    b[0][2] = n;
    for (col = 0; col &lt; t[0][1]; col++)  /* for every column of A ... */
        for (k = 1; k &lt;= n; k++)         /* ... pick its terms in row order */
            if (t[k][1] == col) {
                b[q][0] = t[k][1];
                b[q][1] = t[k][0];
                b[q][2] = t[k][2];
                q++;
            }
}</code></pre>
<p><b>Transpose:</b> (6,5,5), (0,4,8), (1,2,5), (2,0,3), (3,4,2), (5,1,9). Conversion is $O(mn)$; this transpose is $O(n t)$ (fast transpose $O(n + t)$). Space: 18 integers instead of 30.</p>`},
    {q: 'Explain the linked list representations of a sparse matrix with diagrams for matrix A. Compare them with the triplet array. (8 marks)', m: 8, ans: String.raw`<p><b>(a) Single list of triplet nodes</b> (ROW, COL, VALUE, NEXT) in row-major order: (0,2,3) → (1,5,9) → (2,1,5) → (4,0,8) → (4,3,2) → NULL.</p>
<pre><code>struct snode {
    int row, col, val;
    struct snode *next;
};

/* one linked list of non-zero terms in row-major order */
struct snode *to_linked(int a[R][C]) {
    struct snode *start = NULL, *last = NULL, *newp;
    int i, j;
    for (i = 0; i &lt; R; i++)
        for (j = 0; j &lt; C; j++)
            if (a[i][j] != 0) {
                newp = (struct snode *) malloc(sizeof(struct snode));
                if (newp == NULL) { printf("OVERFLOW\n"); exit(1); }
                newp-&gt;row = i; newp-&gt;col = j; newp-&gt;val = a[i][j];
                newp-&gt;next = NULL;
                if (start == NULL) start = newp;
                else last-&gt;next = newp;
                last = newp;             /* keep a tail pointer: O(1) append */
            }
    return start;
}

void print_linked(struct snode *p) {
    for (; p != NULL; p = p-&gt;next)
        printf("(%d,%d,%d) -&gt; ", p-&gt;row, p-&gt;col, p-&gt;val);
    printf("NULL\n");
}</code></pre>
<p><b>(b) Array of row lists:</b> row[0] → (2,3); row[1] → (5,9); row[2] → (1,5); row[3] = NULL; row[4] → (0,8) → (3,2).</p>
<p><b>(c) Orthogonal list:</b> node fields ROW, COL, VALUE, RIGHT, DOWN; circular header nodes for each row and column; each non-zero element is on one row list and one column list.</p>
<p><b>Comparison:</b> the triplet array is compact ($3(t+1)$ integers) but fixed in size and needs shifting to insert; linked forms grow and shrink, insert without shifting, and (orthogonal) give direct row and column access, at the cost of pointer fields.</p>`},
    {q: 'A 10 x 10 matrix has 12 non-zero elements. How many integers do the full and triplet forms need? Up to how many non-zero elements is the triplet form smaller? (4 marks)', m: 4, ans: String.raw`<p>Full: $10 \times 10 = 100$. Triplet: $3 \times (12 + 1) = 39$. Triplet is smaller while $3(t+1) &lt; 100$, i.e. $t \le 32$ (at $t = 32$, 99 integers; at $t = 33$, 102).</p>`},
    {q: "Explain the fast transpose algorithm for a sparse matrix in triplet form. Write it in C and apply it to the 4 × 4 matrix with triplets (0,1,7), (0,3,1), (1,1,2), (2,0,4), (3,1,9), (3,3,5), showing the column counts, the starting positions and the result. Compare its complexity with the simple transpose. (10 marks)", m: 10, ans: "<pre><code>void fast_transpose(int t[][3], int b[][3]) {\n    int rowterms[MAXT], startpos[MAXT];\n    int ncols = t[0][1], n = t[0][2], i, j;\n    b[0][0] = ncols; b[0][1] = t[0][0]; b[0][2] = n;\n    if (n == 0) return;\n    for (i = 0; i &lt; ncols; i++) rowterms[i] = 0;\n    for (i = 1; i &lt;= n; i++) rowterms[t[i][1]]++;      /* terms in each column of A */\n    startpos[0] = 1;\n    for (i = 1; i &lt; ncols; i++)                         /* where each column starts in B */\n        startpos[i] = startpos[i - 1] + rowterms[i - 1];\n    for (i = 1; i &lt;= n; i++) {                          /* place every term directly */\n        j = startpos[t[i][1]]++;\n        b[j][0] = t[i][1];\n        b[j][1] = t[i][0];\n        b[j][2] = t[i][2];\n    }\n}</code></pre><p><b>Counts per column:</b> col 0: 1, col 1: 3, col 2: 0, col 3: 2. <b>Start positions:</b> 1, 2, 5, 5.</p>\n<p><b>Placing:</b> (0,1,7) → B[2] = (1,0,7); (0,3,1) → B[5] = (3,0,1); (1,1,2) → B[3] = (1,1,2); (2,0,4) → B[1] = (0,2,4); (3,1,9) → B[4] = (1,3,9); (3,3,5) → B[6] = (3,3,5).</p>\n<p><b>Result:</b> header (4, 4, 6); (0,2,4), (1,0,7), (1,1,2), (1,3,9), (3,0,1), (3,3,5) (compiled check).</p>\n<p><b>Complexity:</b> fast $O(n + t)$ against simple $O(n \\cdot t)$; the fast version needs two extra arrays of size n.</p>\n<p>Marks: explanation 2, code 4, trace 3, comparison 1.</p>"},
    {q: "Write a C function to add two sparse matrices stored in triplet form. Add A = {(5,6,5); (0,2,3), (1,5,9), (2,1,5), (4,0,8), (4,3,2)} and D = {(5,6,4); (0,2,−3), (1,1,4), (3,5,7), (4,3,6)}. (8 marks)", m: 8, ans: "<pre><code>/* C = A + B, both in triplet form, same size, terms in row-major order */\nint sparse_add(int a[][3], int b[][3], int c[][3]) {\n    int i = 1, j = 1, k = 1, na = a[0][2], nb = b[0][2], s;\n    while (i &lt;= na &amp;&amp; j &lt;= nb) {\n        long ka = a[i][0] * 1000L + a[i][1];     /* row-major key of A's term */\n        long kb = b[j][0] * 1000L + b[j][1];\n        if (ka &lt; kb) {                           /* A's term comes first */\n            c[k][0] = a[i][0]; c[k][1] = a[i][1]; c[k][2] = a[i][2]; k++; i++;\n        } else if (kb &lt; ka) {                    /* B's term comes first */\n            c[k][0] = b[j][0]; c[k][1] = b[j][1]; c[k][2] = b[j][2]; k++; j++;\n        } else {                                 /* same position: add */\n            s = a[i][2] + b[j][2];\n            if (s != 0) { c[k][0] = a[i][0]; c[k][1] = a[i][1]; c[k][2] = s; k++; }\n            i++; j++;\n        }\n    }\n    for (; i &lt;= na; i++, k++) { c[k][0] = a[i][0]; c[k][1] = a[i][1]; c[k][2] = a[i][2]; }\n    for (; j &lt;= nb; j++, k++) { c[k][0] = b[j][0]; c[k][1] = b[j][1]; c[k][2] = b[j][2]; }\n    c[0][0] = a[0][0]; c[0][1] = a[0][1]; c[0][2] = k - 1;\n    return k - 1;\n}</code></pre><p><b>Merge:</b> (0,2): 3 − 3 = 0, dropped; (1,1,4) from D; (1,5,9), (2,1,5) from A; (3,5,7) from D; (4,0,8) from A; (4,3): 2 + 6 = 8.</p>\n<p><b>C</b> = header (5, 6, 6); (1,1,4), (1,5,9), (2,1,5), (3,5,7), (4,0,8), (4,3,8).</p>\n<p>Time $O(t_A + t_D)$. Marks: code 5, trace 3.</p>"},
    {q: "Define a sparse matrix and its sparsity. For a 10 × 10 matrix with 12 non-zero elements, compare the memory needed by (a) the 2-D array, (b) the triplet array and (c) a linked list of triplet nodes on a 64-bit machine (int 4 bytes, pointer 8 bytes). (5 marks)", m: 5, ans: "<p><b>Definition:</b> a matrix in which most elements are zero; sparsity = zeros / total = 88/100 = 88%.</p>\n<p><b>(a)</b> 100 ints = 400 bytes. <b>(b)</b> $3(12 + 1) = 39$ ints = 156 bytes. <b>(c)</b> node {row, col, value, next}: 4 + 4 + 4 + 4 padding + 8 = 24 bytes; 12 nodes = 288 bytes (plus the head pointer).</p>\n<p>The triplet array is the most compact for a fixed matrix; the linked form costs more per term but allows insertions and deletions without shifting.</p>\n<p>Marks: definition 1, (a) 1, (b) 1, (c) 2.</p>"}
  ]
});

COURSE.lessons.push({
  id: 'm2-10',
  mod: 2,
  title: 'Arrays vs linked lists, applications, complexities and practice programs',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">This lesson ties Module 2 together: when a linked list beats an array (and when it does not), a single table of every operation's cost, the standard applications, and the short "write a function" programs that CAT and FAT papers like.</p>

<h2>1. Arrays versus linked lists</h2>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Array</th><th class="l">Linked list</th></tr>
<tr><td class="l">Memory allocation</td><td class="l">contiguous block, usually at compile time (static)</td><td class="l">nodes anywhere, allocated at run time (dynamic)</td></tr>
<tr><td class="l">Size</td><td class="l">fixed; overflow or wasted slots</td><td class="l">grows and shrinks; limited only by free memory</td></tr>
<tr><td class="l">Access to the k-th element</td><td class="l">direct (random) access, $O(1)$: a[k]</td><td class="l">sequential access, $O(k)$: walk from START</td></tr>
<tr><td class="l">Insertion / deletion at the front</td><td class="l">$O(n)$ shifting</td><td class="l">$O(1)$</td></tr>
<tr><td class="l">Insertion / deletion in the middle</td><td class="l">$O(n)$ shifting</td><td class="l">$O(1)$ link changes once the position is reached</td></tr>
<tr><td class="l">Search (unsorted / sorted)</td><td class="l">$O(n)$ / $O(\log n)$ binary search</td><td class="l">$O(n)$ / still $O(n)$ (no binary search)</td></tr>
<tr><td class="l">Memory per element</td><td class="l">data only</td><td class="l">data + pointer(s) (16 vs 4 bytes for int on 64-bit)</td></tr>
<tr><td class="l">Cache behaviour</td><td class="l">excellent: neighbours are adjacent in memory</td><td class="l">poor: nodes are scattered</td></tr>
<tr><td class="l">Traversing backwards</td><td class="l">easy (i--)</td><td class="l">only in a doubly linked list</td></tr>
<tr><td class="l">Ease of programming</td><td class="l">simple</td><td class="l">pointer bugs: leaks, dangling pointers, lost lists</td></tr>
</table></div>
<div class="box tip"><p class="t">Key idea: choosing</p>
<p>Use an <b>array</b> when the size is known and you need fast indexing, binary search or sorting. Use a <b>linked list</b> when the number of items changes a lot and insertions and deletions (especially at the front or in the middle) are frequent, or when you need to join and split lists cheaply.</p></div>

<h2>2. Complexity summary</h2>
<div class="tw"><table>
<tr><th class="l">Operation</th><th>Array</th><th>Singly (START)</th><th>Singly + tail</th><th>Doubly (START, LAST)</th><th>Circular doubly + header</th></tr>
<tr><td class="l">Access k-th</td><td class="g">$O(1)$</td><td class="y">$O(k)$</td><td class="y">$O(k)$</td><td class="y">$O(k)$</td><td class="y">$O(k)$</td></tr>
<tr><td class="l">Insert at front</td><td class="r">$O(n)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td></tr>
<tr><td class="l">Insert at end</td><td class="g">$O(1)$*</td><td class="r">$O(n)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td></tr>
<tr><td class="l">Delete front</td><td class="r">$O(n)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td></tr>
<tr><td class="l">Delete end</td><td class="g">$O(1)$</td><td class="r">$O(n)$</td><td class="r">$O(n)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td></tr>
<tr><td class="l">Insert after a known node</td><td class="r">$O(n)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td></tr>
<tr><td class="l">Delete a known node</td><td class="r">$O(n)$</td><td class="r">$O(n)$ (find predecessor)</td><td class="r">$O(n)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td></tr>
<tr><td class="l">Search</td><td class="y">$O(n)$; sorted $O(\log n)$</td><td class="r">$O(n)$</td><td class="r">$O(n)$</td><td class="r">$O(n)$</td><td class="r">$O(n)$</td></tr>
<tr><td class="l">Traverse / count / reverse</td><td class="r">$O(n)$</td><td class="r">$O(n)$</td><td class="r">$O(n)$</td><td class="r">$O(n)$</td><td class="r">$O(n)$</td></tr>
<tr><td class="l">Concatenate</td><td class="r">$O(n_1+n_2)$ copy</td><td class="y">$O(n_1)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td><td class="g">$O(1)$</td></tr>
</table></div>
<p>* if there is a free slot. Linked stack and linked queue: every operation $O(1)$. Polynomial addition: $O(m+n)$. Sparse triplet transpose: $O(n \cdot t)$, fast transpose $O(n+t)$.</p>

<h2>3. Applications of linked lists</h2>
<ul>
<li><b>Implementing other structures:</b> stacks, queues, deques, priority queues (m2-7); adjacency lists of graphs; chaining in hash tables; trees are "linked lists with more links" (Module 3 onwards).</li>
<li><b>Polynomial arithmetic</b> (m2-8) and <b>sparse matrices</b> (m2-9).</li>
<li><b>Memory management:</b> the operating system's free-storage list (AVAIL) and lists of used and free memory blocks.</li>
<li><b>Large-number arithmetic:</b> one digit (or group of digits) per node, so numbers of any length can be added.</li>
<li><b>Everyday software:</b> browser back/forward and undo/redo (doubly), music playlists on repeat and round-robin scheduling (circular), image viewer next/previous.</li>
<li><b>Symbol tables</b> in compilers and editors' text buffers.</li>
</ul>

<h2>4. Practice programs (frequently asked)</h2>
<h3>Merge two sorted lists into one sorted list</h3>
<pre><code>struct node *merge(struct node *a, struct node *b) {  /* both ascending */
    struct node *start = NULL, *last = NULL, *pick;
    while (a != NULL &amp;&amp; b != NULL) {
        if (a-&gt;data &lt;= b-&gt;data) { pick = a; a = a-&gt;next; }
        else                    { pick = b; b = b-&gt;next; }
        if (start == NULL) start = pick;     /* first node of result */
        else last-&gt;next = pick;
        last = pick;
    }
    if (start == NULL) return (a != NULL) ? a : b;
    last-&gt;next = (a != NULL) ? a : b;        /* join the leftover part */
    return start;
}</code></pre>
<p>Like polynomial addition: compare the fronts, take the smaller, advance. No new nodes; $O(n_1 + n_2)$.</p>
<h3>Remove duplicates from a sorted list</h3>
<pre><code>void remove_duplicates(struct node *start) {  /* sorted list */
    struct node *ptr = start, *dup;
    if (ptr == NULL) return;
    while (ptr-&gt;next != NULL) {
        if (ptr-&gt;data == ptr-&gt;next-&gt;data) {
            dup = ptr-&gt;next;
            ptr-&gt;next = dup-&gt;next;           /* bypass the duplicate */
            free(dup);
        } else
            ptr = ptr-&gt;next;                 /* move only when different */
    }
}</code></pre>
<h3>Find the middle node (slow and fast pointers)</h3>
<pre><code>struct node *middle(struct node *start) {
    struct node *slow = start, *fast = start;
    while (fast != NULL &amp;&amp; fast-&gt;next != NULL) {
        slow = slow-&gt;next;                   /* one step  */
        fast = fast-&gt;next-&gt;next;             /* two steps */
    }
    return slow;
}</code></pre>
<p>FAST moves two nodes for every one of SLOW, so when FAST reaches the end SLOW is in the middle: one pass, $O(n)$. For an even number of nodes this returns the second of the two middle nodes. The same two-speed idea (Floyd's method) detects a loop: if FAST ever equals SLOW, the list has a cycle.</p>
<h3>Delete alternate nodes and copy a list</h3>
<pre><code>void delete_alternate(struct node *start) {   /* delete 2nd, 4th, 6th ... */
    struct node *ptr = start, *del;
    while (ptr != NULL &amp;&amp; ptr-&gt;next != NULL) {
        del = ptr-&gt;next;
        ptr-&gt;next = del-&gt;next;
        free(del);
        ptr = ptr-&gt;next;
    }
}

struct node *copy_list(struct node *start) {
    struct node *nstart = NULL, *last = NULL, *newp;
    for (; start != NULL; start = start-&gt;next) {
        newp = getnode(start-&gt;data);
        if (nstart == NULL) nstart = newp; else last-&gt;next = newp;
        last = newp;
    }
    return nstart;
}</code></pre>

<h3>Intersection of two lists (an application in your slides)</h3>
<p>The intersection holds the values present in both lists. If both lists are <b>sorted</b>, walk them together like a merge: advance the pointer with the smaller value; on equal values copy the value and advance both: $O(m + n)$. If they are <b>unsorted</b>, search the second list for every node of the first: $O(mn)$. Compiled with gcc.</p>
<pre><code>/* intersection of two SORTED lists: new list of common values */
struct node *intersect_sorted(struct node *a, struct node *b) {
    struct node *start = NULL, *last = NULL, *newp;
    while (a != NULL &amp;&amp; b != NULL) {
        if (a-&gt;data &lt; b-&gt;data) a = a-&gt;next;
        else if (a-&gt;data &gt; b-&gt;data) b = b-&gt;next;
        else {                               /* common value */
            newp = getnode(a-&gt;data);
            if (start == NULL) start = newp; else last-&gt;next = newp;
            last = newp;
            a = a-&gt;next; b = b-&gt;next;
        }
    }
    return start;
}

/* intersection of two UNSORTED lists: for each node of a, search b */
struct node *intersect_unsorted(struct node *a, struct node *b) {
    struct node *start = NULL, *last = NULL, *newp, *q;
    for (; a != NULL; a = a-&gt;next)
        for (q = b; q != NULL; q = q-&gt;next)
            if (q-&gt;data == a-&gt;data) {
                newp = getnode(a-&gt;data);
                if (start == NULL) start = newp; else last-&gt;next = newp;
                last = newp;
                break;                       /* count each value of a once */
            }
    return start;
}</code></pre>



<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Merge L1 = 3 → 8 → 15 → 20 and L2 = 1 → 8 → 9 → 25 → 30, then remove duplicates and find the middle node.</p>
<p class="sol">Solution</p>
<ol><li>Compare 3 and 1: take 1 (L2). Then 3 vs 8: take 3. 8 vs 8: take L1's 8 (≤ takes L1 first). 15 vs 8: take L2's 8. 15 vs 9: take 9. 15 vs 25: take 15. 20 vs 25: take 20. L1 empty: join 25 → 30.</li>
<li>Merged: 1 3 8 8 9 15 20 25 30.</li>
<li>remove_duplicates bypasses the second 8: 1 3 8 9 15 20 25 30 (8 nodes).</li>
<li>middle: SLOW moves 4 times (FAST goes 1 → 8 → 15 → 25 → past the end), so SLOW is at the 5th node.</li></ol>
<p class="ans">Answer: 1 → 3 → 8 → 9 → 15 → 20 → 25 → 30; middle node 15 (the compiled program prints "middle 15").</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Which structure would you choose, and why? (a) Marks of 60 students, looked up by roll number. (b) A text editor's undo/redo history. (c) Jobs arriving and leaving a printer queue whose length is unknown. (d) $x^{500} - 3x^2 + 1$.</p>
<p class="sol">Solution</p>
<ol><li>(a) Array: fixed size, direct access by index in $O(1)$.</li>
<li>(b) Doubly linked list: move back (undo) and forward (redo); or two linked stacks.</li>
<li>(c) Linked queue with FRONT and REAR: no size limit, $O(1)$ enqueue and dequeue.</li>
<li>(d) Linked list of (COEF, EXP) nodes: 3 nodes instead of a 501-slot array.</li></ol>
<p class="ans">Answer: array, doubly linked list, linked queue, polynomial linked list.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">An array holds 1000 sorted elements and so does a sorted singly linked list. Compare the worst-case cost of (i) searching for a value, (ii) inserting a new value at the front.</p>
<p class="sol">Solution</p>
<ol><li>(i) Array: binary search, at most $\lceil \log_2 1001 \rceil = 10$ comparisons. List: linear walk, up to 1000 comparisons.</li>
<li>(ii) Array: shift all 1000 elements right, 1000 moves. List: 2 pointer assignments.</li></ol>
<p class="ans">Answer: the array wins search (10 vs 1000 comparisons); the list wins front insertion (2 link changes vs 1000 moves).</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Your slides list four applications of linked lists: polynomial addition, sparse matrix, merging two sorted lists and intersection of two lists. Find the intersection of L1 = 2 → 5 → 8 → 12 → 15 → 20 and L2 = 1 → 5 → 9 → 12 → 20 → 25 with the sorted method, and of U1 = 7 → 3 → 9 → 4 and U2 = 4 → 1 → 7 → 8 with the unsorted method.</p>
<p class="sol">Solution</p>
<ol><li>Sorted: 2 vs 1: advance L2. 2 vs 5: advance L1. 5 = 5: copy 5. 8 vs 9: advance L1. 12 vs 9: advance L2. 12 = 12: copy 12. 15 vs 20: advance L1. 20 = 20: copy 20. L1 ends.</li>
<li>Unsorted: 7 is found in U2 (copy), 3 is not, 9 is not, 4 is found (copy).</li></ol>
<p class="ans">Answer: 5 → 12 → 20 → NULL (8 comparison steps in one pass) and 7 → 4 → NULL (the compiled functions print the same).</p></div>

<div class="box def"><p class="t">Definitions: static and dynamic allocation</p><p><b>Static allocation:</b> the amount of memory is fixed before the program runs (an array declared as <code>int a[100]</code>). <b>Dynamic allocation:</b> memory is requested while the program runs (<code>malloc</code>) and returned when no longer needed (<code>free</code>); linked lists are built this way.</p></div>
<div class="box formula"><p class="t">Formula: memory for n elements (64-bit, int data)</p><p>Array: $4n$ bytes (plus unused slots up to MAX). Singly list: $16n$ bytes. Doubly list: $24n$ bytes. Overhead per node = pointer size × number of links (+ padding).</p></div>
<h2>5. Memory picture: why the two behave so differently</h2>
<svg viewBox="0 0 480 170" class="fig" role="img" aria-label="An array keeps 10, 20, 30, 40 in adjacent cells 1000 to 1012; a linked list keeps them in scattered nodes joined by addresses" style="max-width:480px"><text x="6" y="18" class="t-blue" font-size="12" text-anchor="start" font-weight="bold">Array: contiguous, A[i] at 1000 + 4i</text><rect x="20" y="28" width="60" height="30" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="50" y="48" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">10</text><text x="50" y="72" class="t-mute" font-size="10" text-anchor="middle">1000</text><rect x="80" y="28" width="60" height="30" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="110" y="48" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">20</text><text x="110" y="72" class="t-mute" font-size="10" text-anchor="middle">1004</text><rect x="140" y="28" width="60" height="30" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="170" y="48" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">30</text><text x="170" y="72" class="t-mute" font-size="10" text-anchor="middle">1008</text><rect x="200" y="28" width="60" height="30" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="230" y="48" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">40</text><text x="230" y="72" class="t-mute" font-size="10" text-anchor="middle">1012</text><text x="6" y="98" class="t-purple" font-size="12" text-anchor="start" font-weight="bold">Linked list: nodes anywhere, each holds the next address</text><rect x="20" y="112" width="80" height="26" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="54" y1="112" x2="54" y2="138" stroke="currentColor" stroke-width="1.2"/><text x="37" y="129" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">10</text><text x="77" y="129" class="t-purple" font-size="10" text-anchor="middle">2016</text><text x="60" y="150" class="t-mute" font-size="10" text-anchor="middle">3080</text><line x1="100" y1="125" x2="135.4" y2="139.1" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="140.0,141.0 132.2,141.6 134.8,135.2"/><rect x="140" y="128" width="80" height="26" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="174" y1="128" x2="174" y2="154" stroke="currentColor" stroke-width="1.2"/><text x="157" y="145" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">20</text><text x="197" y="145" class="t-purple" font-size="10" text-anchor="middle">5200</text><text x="180" y="124" class="t-mute" font-size="10" text-anchor="middle">2016</text><line x1="220" y1="141" x2="255.4" y2="126.9" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="260.0,125.0 254.8,130.8 252.2,124.4"/><rect x="260" y="112" width="80" height="26" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="294" y1="112" x2="294" y2="138" stroke="currentColor" stroke-width="1.2"/><text x="277" y="129" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">30</text><text x="317" y="129" class="t-purple" font-size="10" text-anchor="middle">4112</text><text x="300" y="150" class="t-mute" font-size="10" text-anchor="middle">5200</text><line x1="340" y1="125" x2="375.4" y2="139.1" stroke="currentColor" stroke-width="1.2"/><polygon fill="currentColor" stroke="none" points="380.0,141.0 372.2,141.6 374.8,135.2"/><rect x="380" y="128" width="80" height="26" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="414" y1="128" x2="414" y2="154" stroke="currentColor" stroke-width="1.2"/><text x="397" y="145" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">40</text><text x="437" y="145" class="t-purple" font-size="10" text-anchor="middle">NULL</text><text x="420" y="124" class="t-mute" font-size="10" text-anchor="middle">4112</text></svg>
<div class="cards"><div class="card2 blue"><b>Choose an array when…</b>the size is known, you need A[i] in O(1), binary search, sorting, or tight memory and fast cache-friendly loops.</div><div class="card2 purple"><b>Choose a linked list when…</b>the size changes a lot, you insert or delete at the front or middle often, or you must splice and join lists without copying.</div><div class="card2 amber"><b>Either works…</b>for stacks and queues (both O(1)); the linked version has no MAX, the array version uses less memory per item.</div></div>
<div class="box exam"><p class="t">Asked in CAT-1 E1+TE1 2025-26 (Q4 (iii))</p><p>"Compare a singly linked list with an array: give two advantages that justify linked lists for dynamic memory management" (2 marks). Write: (1) the size grows and shrinks at run time, with no fixed MAX and no wasted slots; (2) insertion and deletion only change links, with no shifting of elements.</p></div>

<h2>6. More practice programs</h2>
<h3>Merge, step by step</h3>
<svg viewBox="0 0 480 165" class="fig" role="img" aria-label="Merging 2, 9, 14 with 4, 5, 20 by relinking existing nodes: the green links give 2, 4, 5, 9, 14, 20" style="max-width:480px"><rect x="30" y="30" width="50" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="60" y1="30" x2="60" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="45.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">2</text><circle cx="70" cy="45.0" r="2.5" fill="currentColor"/><rect x="200" y="30" width="50" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="230" y1="30" x2="230" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="215.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">9</text><circle cx="240" cy="45.0" r="2.5" fill="currentColor"/><rect x="290" y="30" width="50" height="30" rx="3" class="s-blue f-blue" stroke-width="1.5"/><line x1="320" y1="30" x2="320" y2="60" stroke="currentColor" stroke-width="1.2"/><text x="305.0" y="49.0" fill="currentColor" font-size="12" text-anchor="middle">14</text><circle cx="330" cy="45.0" r="2.5" fill="currentColor"/><rect x="90" y="110" width="50" height="30" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="120" y1="110" x2="120" y2="140" stroke="currentColor" stroke-width="1.2"/><text x="105.0" y="129.0" fill="currentColor" font-size="12" text-anchor="middle">4</text><circle cx="130" cy="125.0" r="2.5" fill="currentColor"/><rect x="145" y="110" width="50" height="30" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="175" y1="110" x2="175" y2="140" stroke="currentColor" stroke-width="1.2"/><text x="160.0" y="129.0" fill="currentColor" font-size="12" text-anchor="middle">5</text><circle cx="185" cy="125.0" r="2.5" fill="currentColor"/><rect x="380" y="110" width="50" height="30" rx="3" class="s-purple f-purple" stroke-width="1.5"/><line x1="410" y1="110" x2="410" y2="140" stroke="currentColor" stroke-width="1.2"/><text x="395.0" y="129.0" fill="currentColor" font-size="12" text-anchor="middle">20</text><line x1="413" y1="137" x2="427" y2="113" stroke="currentColor" stroke-width="1.2"/><line x1="70" y1="49.0" x2="104.4" y2="105.7" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="107.0,110.0 100.4,105.8 106.4,102.2"/><line x1="130" y1="125.0" x2="140.0" y2="125.0" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="145.0,125.0 138.0,128.5 138.0,121.5"/><line x1="185" y1="121.0" x2="214.7" y2="64.4" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="217.0,60.0 216.8,67.8 210.6,64.6"/><line x1="240" y1="45.0" x2="285.0" y2="45.0" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="290.0,45.0 283.0,48.5 283.0,41.5"/><line x1="330" y1="49.0" x2="393.3" y2="106.6" class="s-green" stroke-width="1.2"/><polygon class="d-green" stroke="none" points="397.0,110.0 389.5,107.9 394.2,102.7"/><text x="16" y="22" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">A</text><text x="16" y="102" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">B</text><text x="240" y="158" class="t-mute" font-size="11" text-anchor="middle">5 comparisons; after 14 the rest of B (20) is joined without comparing</text></svg><div class="steps">
<div class="st">A = 2 → 9 → 14, B = 4 → 5 → 20. Compare 2 and 4: take <b>2</b> (from A).</div>
<div class="st">Compare 9 and 4: take <b>4</b> (from B).</div>
<div class="st">Compare 9 and 5: take <b>5</b> (from B).</div>
<div class="st">Compare 9 and 20: take <b>9</b>. Compare 14 and 20: take <b>14</b>. A is now empty.</div>
<div class="st">Join the leftover of B: last→next = node 20. Result 2 → 4 → 5 → 9 → 14 → 20 after 5 comparisons; no node was created or freed (compiled check).</div>
</div>

<h3>Is the list a palindrome?</h3>
<pre><code>struct node *rev(struct node *p) {           /* in-place reversal (m2-4) */
    struct node *prev = NULL, *nxt;
    while (p != NULL) { nxt = p-&gt;next; p-&gt;next = prev; prev = p; p = nxt; }
    return prev;
}
int is_palindrome(struct node *start) {
    struct node *slow = start, *fast = start, *second, *p, *q;
    int ok = 1;
    if (start == NULL || start-&gt;next == NULL) return 1;
    while (fast-&gt;next != NULL &amp;&amp; fast-&gt;next-&gt;next != NULL) {
        slow = slow-&gt;next;                 /* slow ends at the end of half 1 */
        fast = fast-&gt;next-&gt;next;
    }
    second = rev(slow-&gt;next);              /* reverse the second half */
    for (p = start, q = second; q != NULL; p = p-&gt;next, q = q-&gt;next)
        if (p-&gt;data != q-&gt;data) { ok = 0; break; }
    slow-&gt;next = rev(second);              /* restore the list */
    return ok;
}</code></pre>
<p>Find the middle (slow/fast), reverse the second half, compare the halves, and reverse it back so the caller's list is unchanged. $O(n)$ time, $O(1)$ extra space. Compiled: 1 2 3 2 1 → yes (and the list is intact afterwards), 1 2 2 1 → yes, 1 2 3 1 → no.</p>
<h3>Sort a linked list (bubble sort by swapping data)</h3>
<pre><code>void bubble_sort_list(struct node *start) {   /* swaps DATA, not links */
    struct node *p, *end = NULL;              /* end: first node already sorted */
    int t, swapped;
    if (start == NULL) return;
    do {
        swapped = 0;
        for (p = start; p-&gt;next != end; p = p-&gt;next)
            if (p-&gt;data &gt; p-&gt;next-&gt;data) {
                t = p-&gt;data; p-&gt;data = p-&gt;next-&gt;data; p-&gt;next-&gt;data = t;
                swapped = 1;
            }
        end = p;                              /* largest of this pass is at p */
    } while (swapped);
}</code></pre>
<p>Each pass carries the largest remaining value to the end, and <code>end</code> marks where the sorted tail starts. 30 10 50 20 40 → after pass 1: 10 30 20 40 50; pass 2: 10 20 30 40 50; pass 3 makes no swap and stops. $O(n^2)$ comparisons, like bubble sort on an array (Module 3).</p>
<h3>Split by odd and even values (relinking, no new nodes)</h3>
<pre><code>/* move the nodes of one list into an odd-value list and an even-value list,
   keeping their order; no new nodes are created */
void split_odd_even(struct node *start, struct node **odd, struct node **even) {
    struct node oh, eh, *ot = &amp;oh, *et = &amp;eh;   /* dummy heads */
    for (; start != NULL; start = start-&gt;next)
        if (start-&gt;data % 2 != 0) { ot-&gt;next = start; ot = start; }
        else                      { et-&gt;next = start; et = start; }
    ot-&gt;next = NULL; et-&gt;next = NULL;
    *odd = oh.next; *even = eh.next;
}</code></pre>
<p>A dummy head node for each output list removes the "first node" special case: 7 4 9 12 3 8 → odd 7 9 3, even 4 12 8.</p>
<div class="box tip"><p class="t">Exam tip: the dummy-head trick</p><p>Building a result list with a local <code>struct node head</code> and a tail pointer means every node, including the first, is attached the same way (<code>tail-&gt;next = p; tail = p;</code>); return <code>head.next</code>. It shortens merge, split and copy functions and removes the most common bug (forgetting the empty-result case).</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Show answer: maximum comparisons to merge sorted lists of lengths m and n?</button><div hidden><p>$m + n - 1$: each comparison places one node, and the last node is placed without a comparison. For 4 and 5: 8.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: why reverse the second half back in is_palindrome?</button><div hidden><p>The function is a test; it must not change its input. Without the second reversal, the caller's list would end at the middle node.</p></div></div>
<div class="reveal"><button type="button" class="btn">Show answer: should a linked-list sort swap data or relink nodes?</button><div hidden><p>Swapping data is simpler and fine for small records. Relinking is better when each node carries a large record (no copying), and it keeps outside pointers to nodes pointing at the same values.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing "linked lists are faster than arrays" without saying for which operation. Access and search are slower; insertion and deletion are faster.</li>
<li>Claiming linked lists save memory. Per element they use more (the pointer); they only avoid unused slots.</li>
<li>In merge, forgetting to join the leftover part of the longer list.</li>
<li>In remove_duplicates, advancing PTR after deleting: then three equal values in a row leave one duplicate behind.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Array access vs list access</div><div class="bk">A[k]: O(1). List: O(k) walk from START.</div></div>
<div class="flip"><div class="fr">Two advantages of linked lists (CAT answer)</div><div class="bk">Dynamic size; insertion and deletion without shifting.</div></div>
<div class="flip"><div class="fr">Two disadvantages of linked lists</div><div class="bk">Extra memory per node; no random access (no binary search).</div></div>
<div class="flip"><div class="fr">Merge two sorted lists: cost</div><div class="bk">O(m + n), at most m + n − 1 comparisons, no new nodes.</div></div>
<div class="flip"><div class="fr">Palindrome test in O(1) space</div><div class="bk">Middle by slow/fast, reverse 2nd half, compare, reverse back.</div></div>
<div class="flip"><div class="fr">Dummy head node trick</div><div class="bk">Local head node + tail pointer; return head.next.</div></div>
<div class="flip"><div class="fr">Applications of circular lists</div><div class="bk">Round-robin scheduling, Josephus, circular buffers, polynomial with header.</div></div>
<div class="flip"><div class="fr">Which list deletes a known node in O(1)?</div><div class="bk">Doubly linked (PREV gives the predecessor).</div></div>
</div>

`,
  quiz: [
    {q: 'Which operation is faster on an array than on a linked list?', o: ['Insertion at the front', 'Access to the k-th element', 'Deletion of the first element', 'Concatenation'], a: 1, w: 'Arrays allow direct (random) access in O(1); a list must walk k nodes.'},
    {q: 'Which is NOT an advantage of linked lists over arrays?', o: ['Dynamic size', 'No shifting on insertion', 'Less memory per element', 'Cheap deletion from the front'], a: 2, w: 'Every node stores at least one extra pointer, so memory per element is higher.'},
    {q: 'Deleting a node whose address is known is O(1) in:', o: ['A singly linked list', 'A doubly linked list', 'An array', 'A sorted singly linked list'], a: 1, w: 'PREV gives the predecessor directly; a singly list must search for it.'},
    {q: 'The slow/fast pointer method finds the middle of a list in:', o: ['Two passes', 'One pass, O(n)', 'O(log n)', 'O(1)'], a: 1, w: 'FAST moves two steps per SLOW step; when FAST ends, SLOW is in the middle.'},
    {q: 'Merging two sorted lists of lengths 4 and 5 needs at most how many comparisons?', o: ['4', '5', '8', '20'], a: 2, w: 'Each comparison places one node; the last node is joined without comparing: at most n1 + n2 - 1 = 8.'},
    {q: 'Which application uses a circular linked list?', o: ['Binary search', 'Round-robin CPU scheduling', 'Matrix multiplication with arrays', 'Indexing student marks'], a: 1, w: 'Processes are visited in a repeating cycle.'},
    {q: 'Insertion at the end of a singly linked list with a tail pointer is:', o: ['O(1)', 'O(n)', 'O(log n)', 'Impossible'], a: 0, w: 'NEXT[LAST] := NEW; LAST := NEW.'},
    {q: 'Deleting the last node of a singly linked list that has a tail pointer is O(n) because:', o: ['The tail pointer is wrong', 'The new last node (second-last) must be found by walking from START', 'free() is slow', 'The list must be reversed'], a: 1, w: 'A singly list has no backward link from the last node.'},
    {q: "Merging sorted lists 2 → 9 → 14 and 4 → 5 → 20 needs how many comparisons?", o: ["3", "5", "6", "9"], a: 1, w: "2|4, 9|4, 9|5, 9|20, 14|20: five; then A is empty and 20 is joined without comparing. 6 would compare the last node too."},
    {q: "In is_palindrome (O(1) extra space), the second half of the list is:", o: ["Copied to an array", "Reversed in place, compared, then reversed back", "Pushed on a stack", "Sorted"], a: 1, w: "Reversing the second half lets it be compared with the first half using two pointers; reversing it back restores the input. An array or stack would need O(n) space."},
    {q: "Bubble sort on 30 → 10 → 50 → 20 → 40 (swapping data). After the first pass the list is:", o: ["10 → 30 → 20 → 40 → 50", "10 → 20 → 30 → 40 → 50", "10 → 30 → 50 → 20 → 40", "30 → 10 → 20 → 40 → 50"], a: 0, w: "Swaps: (30,10), (50,20), (50,40); 50 bubbles to the end. Fully sorted only after pass 2."},
    {q: "A list node in a 64-bit program stores one int. Compared with an int array of the same length, the list uses about:", o: ["The same memory", "Twice the memory", "Four times the memory", "Half the memory"], a: 2, w: "Node = 4 (int) + 4 (padding) + 8 (pointer) = 16 bytes against 4 bytes per array element."},
    {q: "The main reason a dummy head node simplifies list-building functions is:", o: ["It stores the length", "The first node is attached like any other node", "It makes the list circular", "It saves memory"], a: 1, w: "With head.next as the start, tail->next = p works for the first node too, so there is no START == NULL special case."},
    {q: "Which job is better done with an array than a linked list?", o: ["Repeated insertion at the front", "Binary search on sorted data", "Joining two lists", "Unknown, changing number of items"], a: 1, w: "Binary search needs O(1) access to the middle element, which only an array gives. The other three favour linked lists."}
  ],
  exam: [
    {q: 'Compare arrays and linked lists with respect to memory allocation, size, access, insertion, deletion, searching and memory usage. Give one situation where each is preferable. (10 marks)', m: 10, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Array</th><th class="l">Linked list</th></tr>
<tr><td class="l">Allocation</td><td class="l">contiguous, static (compile time)</td><td class="l">scattered nodes, dynamic (malloc at run time)</td></tr>
<tr><td class="l">Size</td><td class="l">fixed: overflow or wasted space</td><td class="l">grows/shrinks as needed</td></tr>
<tr><td class="l">Access</td><td class="l">random, $O(1)$</td><td class="l">sequential, $O(n)$</td></tr>
<tr><td class="l">Insertion</td><td class="l">$O(n)$ shifting</td><td class="l">$O(1)$ after reaching the place</td></tr>
<tr><td class="l">Deletion</td><td class="l">$O(n)$ shifting</td><td class="l">$O(1)$ after reaching the place</td></tr>
<tr><td class="l">Search</td><td class="l">linear $O(n)$, binary $O(\log n)$ if sorted</td><td class="l">linear only, $O(n)$</td></tr>
<tr><td class="l">Memory per element</td><td class="l">data only</td><td class="l">data + pointer</td></tr>
<tr><td class="l">Locality</td><td class="l">good cache use</td><td class="l">poor</td></tr></table></div>
<p><b>Array preferred:</b> a fixed number of records accessed by index (marks of 60 students by roll number), or when binary search is needed. <b>Linked list preferred:</b> a collection with frequent insertions and deletions and unknown size (job queue, polynomial terms, undo history).</p>`},
    {q: 'Write a C function to merge two sorted singly linked lists into a single sorted list without creating new nodes. Trace it for 3, 8, 15, 20 and 1, 8, 9, 25, 30. (8 marks)', m: 8, ans: String.raw`<pre><code>struct node *merge(struct node *a, struct node *b) {  /* both ascending */
    struct node *start = NULL, *last = NULL, *pick;
    while (a != NULL &amp;&amp; b != NULL) {
        if (a-&gt;data &lt;= b-&gt;data) { pick = a; a = a-&gt;next; }
        else                    { pick = b; b = b-&gt;next; }
        if (start == NULL) start = pick;     /* first node of result */
        else last-&gt;next = pick;
        last = pick;
    }
    if (start == NULL) return (a != NULL) ? a : b;
    last-&gt;next = (a != NULL) ? a : b;        /* join the leftover part */
    return start;
}</code></pre>
<p><b>Trace:</b> 1 (from L2), 3, 8 (L1), 8 (L2), 9, 15, 20; L1 is exhausted, so 25 → 30 is joined. Result 1 → 3 → 8 → 8 → 9 → 15 → 20 → 25 → 30. Time $O(n_1 + n_2)$, extra space $O(1)$.</p>`},
    {q: 'Write C functions to (a) remove duplicate elements from a sorted linked list and (b) find the middle node of a list in a single pass. (6 marks)', m: 6, ans: String.raw`<pre><code>void remove_duplicates(struct node *start) {  /* sorted list */
    struct node *ptr = start, *dup;
    if (ptr == NULL) return;
    while (ptr-&gt;next != NULL) {
        if (ptr-&gt;data == ptr-&gt;next-&gt;data) {
            dup = ptr-&gt;next;
            ptr-&gt;next = dup-&gt;next;           /* bypass the duplicate */
            free(dup);
        } else
            ptr = ptr-&gt;next;                 /* move only when different */
    }
}

struct node *middle(struct node *start) {
    struct node *slow = start, *fast = start;
    while (fast != NULL &amp;&amp; fast-&gt;next != NULL) {
        slow = slow-&gt;next;                   /* one step  */
        fast = fast-&gt;next-&gt;next;             /* two steps */
    }
    return slow;
}</code></pre>
<p>(a) Compare each node with its successor; if equal, bypass and free the successor but stay on the same node. 1 3 8 8 9 → 1 3 8 9. (b) SLOW advances 1, FAST 2; when FAST reaches the end, SLOW is the middle (for 1..6 it returns 4, the second middle). Both $O(n)$.</p>`},
    {q: 'Write a C function to delete every alternate node (2nd, 4th, ...) of a singly linked list. Show the result for 10 → 20 → 30 → 40 → 50. (5 marks)', m: 5, ans: String.raw`<pre><code>void delete_alternate(struct node *start) {   /* delete 2nd, 4th, 6th ... */
    struct node *ptr = start, *del;
    while (ptr != NULL &amp;&amp; ptr-&gt;next != NULL) {
        del = ptr-&gt;next;
        ptr-&gt;next = del-&gt;next;
        free(del);
        ptr = ptr-&gt;next;
    }
}</code></pre>
<p>PTR at 10: delete 20, PTR moves to 30; delete 40, PTR moves to 50; 50 has no successor, stop. Result 10 → 30 → 50. $O(n)$.</p>`},
    {q: 'List six applications of linked lists, naming the type of list used in each. (5 marks)', m: 5, ans: String.raw`<ol><li>Linked stack and queue (singly; queue with FRONT and REAR).</li><li>Polynomial representation and arithmetic (singly or circular header list with COEF, EXP).</li><li>Sparse matrix storage (triplet nodes or orthogonal multilinked lists).</li><li>Free-storage list AVAIL / OS memory management (singly).</li><li>Browser back/forward, undo/redo, deque (doubly).</li><li>Round-robin scheduling, playlists on repeat, Josephus problem (circular).</li><li>Graph adjacency lists and hash table chaining (singly lists of neighbours/keys).</li></ol>`},
    {q: "Write a C function that checks whether a singly linked list of integers is a palindrome using O(1) extra space, leaving the list unchanged. Trace it on 1 → 2 → 3 → 2 → 1 and on 1 → 2 → 3 → 1. (8 marks)", m: 8, ans: "<pre><code>struct node *rev(struct node *p) {           /* in-place reversal (m2-4) */\n    struct node *prev = NULL, *nxt;\n    while (p != NULL) { nxt = p-&gt;next; p-&gt;next = prev; prev = p; p = nxt; }\n    return prev;\n}\nint is_palindrome(struct node *start) {\n    struct node *slow = start, *fast = start, *second, *p, *q;\n    int ok = 1;\n    if (start == NULL || start-&gt;next == NULL) return 1;\n    while (fast-&gt;next != NULL &amp;&amp; fast-&gt;next-&gt;next != NULL) {\n        slow = slow-&gt;next;                 /* slow ends at the end of half 1 */\n        fast = fast-&gt;next-&gt;next;\n    }\n    second = rev(slow-&gt;next);              /* reverse the second half */\n    for (p = start, q = second; q != NULL; p = p-&gt;next, q = q-&gt;next)\n        if (p-&gt;data != q-&gt;data) { ok = 0; break; }\n    slow-&gt;next = rev(second);              /* restore the list */\n    return ok;\n}</code></pre><p><b>Trace 1 → 2 → 3 → 2 → 1:</b> slow/fast: (1,1) → (2,3) → (3,1-last): stop, slow = 3. Second half 2 → 1 reversed to 1 → 2. Compare 1=1, 2=2: palindrome. Reverse back: list again 1 2 3 2 1.</p>\n<p><b>Trace 1 → 2 → 3 → 1:</b> slow stops at 2 (fast at 3, fast→next→next = NULL). Second half 3 → 1 reversed to 1 → 3. Compare 1 = 1, then 2 ≠ 3: not a palindrome.</p>\n<p>Time $O(n)$, space $O(1)$. Marks: code 5, traces 3.</p>"},
    {q: "Write a C function to sort a singly linked list in ascending order using bubble sort (swap the data fields). Show the list after every pass for 30 → 10 → 50 → 20 → 40 and give the complexity. When would you relink nodes instead of swapping data? (6 marks)", m: 6, ans: "<pre><code>void bubble_sort_list(struct node *start) {   /* swaps DATA, not links */\n    struct node *p, *end = NULL;              /* end: first node already sorted */\n    int t, swapped;\n    if (start == NULL) return;\n    do {\n        swapped = 0;\n        for (p = start; p-&gt;next != end; p = p-&gt;next)\n            if (p-&gt;data &gt; p-&gt;next-&gt;data) {\n                t = p-&gt;data; p-&gt;data = p-&gt;next-&gt;data; p-&gt;next-&gt;data = t;\n                swapped = 1;\n            }\n        end = p;                              /* largest of this pass is at p */\n    } while (swapped);\n}</code></pre><p><b>Passes:</b> 1: 10 30 20 40 50; 2: 10 20 30 40 50; 3: no swap, stop.</p>\n<p><b>Complexity:</b> $O(n^2)$ comparisons in the worst case, $O(n)$ if already sorted (one pass, no swap); $O(1)$ extra space.</p>\n<p><b>Relink instead</b> when each node holds a large record (copying is costly) or other pointers refer to particular nodes.</p>\n<p>Marks: code 3, passes 2, complexity and remark 1.</p>"}
  ]
});
