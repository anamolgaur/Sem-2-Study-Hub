/* SOOP Module 6: IIT and BITS-style challenge set (original questions in their style, linked to the hub lessons) */
COURSE.lessons.push({
  id: 'm6-10',
  mod: 6,
  title: "IIT and BITS-style challenge set: tracing, memory and OOP design",
  min: 75,
  hy: true,
  html: String.raw`
<p class="lead">Questions written in the style of IIT Kharagpur's Programming and Data Structures class tests, IIT Kanpur's ESC101 labs and BITS Pilani's CS F213 (Object Oriented Programming). They test the same C and C++ you study, but they push harder on tracing code exactly, on memory, and on designing classes. Every output below was produced by compiling the code with gcc or g++.</p>
<div class="box tip"><p class="t">Where these questions come from</p><ul><li><b>IIT Kharagpur, Programming and Data Structures (PDS)</b>: Class tests built from output prediction, expression evaluation, array addresses, loop rewriting and fill-in-the-blank programs.</li><li><b>IIT Kanpur, ESC101 Fundamentals of Computing</b>: Weekly lab problems marked against hidden test cases, the same way the Code lab marks you.</li><li><b>BITS Pilani, CS F213 Object Oriented Programming</b>: Object-oriented design, constructor and destructor order, polymorphism and design patterns. BITS uses Java; the questions here are rewritten in C++.</li></ul><p>The questions are written fresh in the style of those courses, not copied from their papers. Each one is tied to the lesson in this hub that teaches it, and the answers use the same methods and notation as your own course.</p></div>
<h2>How this fits your course</h2><p>Each question below starts with a link to the lesson it builds on. If a question feels hard, open that lesson first, then come back.</p><div class="tw"><table><tr><th class="l">Your module</th><th class="l">Lessons these questions use</th></tr><tr><td class="l">1. Fundamentals of C programming</td><td class="l"><a href="#m1-3">1.3 Operators, precedence and associativity</a>, <a href="#m1-4">1.4 Type conversions: implicit, explicit and the traps</a>, <a href="#m1-5">1.5 Control structures: decisions and loops</a>, <a href="#m1-6">1.6 Arrays: one- and two-dimensional</a>, <a href="#m1-8">1.8 Functions: call by value, call by reference, recursion</a></td></tr><tr><td class="l">2. Pointers, structures and file handling in C</td><td class="l"><a href="#m2-2">2.2 Pointer arithmetic and pointers with arrays</a></td></tr><tr><td class="l">3. Introduction to object-oriented programming</td><td class="l"><a href="#m3-3">3.3 Constructors and destructors</a></td></tr><tr><td class="l">4. Inheritance and polymorphism in C++</td><td class="l"><a href="#m4-3">4.3 Constructors and destructors under inheritance</a>, <a href="#m4-6">4.6 Overriding, virtual functions and virtual destructors</a>, <a href="#m4-7">4.7 Pure virtual functions and abstract classes</a></td></tr></table></div>
<div class="box warn"><p class="t">What IIT and BITS ask that your course touches only lightly</p><ul><li><b>Exact tracing under pressure.</b> IIT tests give 6 to 8 short snippets and expect exact output, spaces included. Practise writing a table of variable values after every line.</li><li><b>Undefined behaviour.</b> They never ask for the output of <code>i = i++ + ++i;</code>, because C does not define it. If a question looks like that, say "undefined behaviour" and explain why.</li><li><b>Object slicing.</b> Passing a derived object by value to a function that takes the base class cuts off the derived part, so virtual calls go to the base version. Your syllabus covers virtual functions but rarely shows this trap.</li><li><b>Rule of three.</b> If a class needs its own destructor, it almost always needs its own copy constructor and copy assignment too. BITS asks why.</li></ul></div>
<h2>Module 1: Fundamentals of C programming</h2>
<div class="box exam"><p class="t">Q1. Integer division and casts (3 marks) <span class="tag">IIT KGP PDS class test</span></p><p>What does this print?</p><pre><code>int a = 7, b = 2;
float x = a / b;
float y = (float)a / b;
printf("%.2f %.2f %d\n", x, y, a % b);</code></pre><p><small>Learn it first: <a href="#m1-4">1.4 Type conversions: implicit, explicit and the traps</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li><code>a / b</code> is <code>int / int</code>, so the result is 3 (the .5 is dropped). Only then is 3 stored in a float, giving 3.00.</li><li><code>(float)a</code> turns 7 into 7.0 first. Now it is <code>float / int</code>, so b is converted too and the result is 3.5.</li><li><code>a % b</code> is the remainder of 7 ÷ 2, which is 1.</li></ol><p class="ans">Answer: <code>3.00 3.50 1</code></p></div></div></div>
<div class="box exam"><p class="t">Q2. Evaluating expressions with negatives and logic (5 marks) <span class="tag">IIT KGP PDS class test</span></p><p>With <code>int x = 10, y = 3;</code> what does this print?</p><pre><code>printf("%d %d %d %d %d\n", x / y * y, x % y, -x / y, -x % y,
       x &gt; y &amp;&amp; y &gt; 5 || !0);</code></pre><p><small>Learn it first: <a href="#m1-3">1.3 Operators, precedence and associativity</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li><code>x / y * y</code>: / and * have the same precedence and go left to right. 10 / 3 = 3, then 3 × 3 = 9.</li><li><code>x % y</code> = 1.</li><li><code>-x / y</code>: unary minus binds tightest, so this is −10 / 3. C rounds toward zero, giving −3 (not −4).</li><li><code>-x % y</code>: the remainder takes the sign of the left operand, so −10 % 3 = −1. Check: (−3)(3) + (−1) = −10.</li><li><code>&amp;&amp;</code> binds tighter than <code>||</code>. <code>x &gt; y &amp;&amp; y &gt; 5</code> is 1 &amp;&amp; 0 = 0. Then <code>0 || !0</code> is 0 || 1 = 1.</li></ol><p class="ans">Answer: <code>9 1 -3 -1 1</code></p></div></div></div>
<div class="box exam"><p class="t">Q3. Address of a 2D array element (4 marks) <span class="tag">IIT KGP PDS class test</span></p><p><code>int a[5][4];</code> is stored in row-major order starting at address 1000, and an <code>int</code> takes 4 bytes. (a) What is the address of <code>a[3][2]</code>? (b) Which element is at address 1076?</p><p><small>Learn it first: <a href="#m1-6">1.6 Arrays: one- and two-dimensional</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Row-major means row 0 is stored first (4 elements), then row 1, and so on.</li><li>Elements before <code>a[i][j]</code>: $i \times 4 + j$. For <code>a[3][2]</code>: $3 \times 4 + 2 = 14$.</li><li>Address = base + 14 × 4 = 1000 + 56 = 1056.</li><li>For (b): $(1076 - 1000) / 4 = 19$ elements from the start.</li><li>$19 = 4 \times 4 + 3$, so row 4, column 3.</li></ol><p class="ans">Answer: (a) 1056 (b) <code>a[4][3]</code></p></div></div></div>
<div class="box exam"><p class="t">Q4. The dangling else (3 marks) <span class="tag">IIT KGP PDS class test</span></p><p>What is printed for the inputs <code>1 -1</code>, <code>-1 1</code> and <code>1 1</code>?</p><pre><code>int x, y;
scanf("%d %d", &amp;x, &amp;y);
if (x &gt; 0)
    if (y &gt; 0)
        printf("A\n");
else
    printf("B\n");</code></pre><p><small>Learn it first: <a href="#m1-5">1.5 Control structures: decisions and loops</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>An <code>else</code> always belongs to the nearest unmatched <code>if</code>, whatever the indentation says. Here that is <code>if (y &gt; 0)</code>.</li><li>So the code really means: if x &gt; 0, then (if y &gt; 0 print A, else print B). When x ≤ 0 nothing happens.</li><li><code>1 -1</code>: x &gt; 0, y is not &gt; 0, so B.</li><li><code>-1 1</code>: x is not &gt; 0, so nothing is printed.</li><li><code>1 1</code>: A.</li></ol><p class="ans">Answer: <code>B</code>, nothing, <code>A</code>. Use braces to make the else belong to the outer if.</p></div></div></div>
<div class="box exam"><p class="t">Q5. switch with fall-through inside a loop (4 marks) <span class="tag">IIT KGP PDS class test</span></p><p>What does this print?</p><pre><code>for (int i = 0; i &lt; 5; i++) {
    switch (i % 3) {
        case 0: i++;
        case 1: printf("%d ", i); break;
        default: printf("x ");
    }
}</code></pre><p><small>Learn it first: <a href="#m1-5">1.5 Control structures: decisions and loops</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>i = 0: 0 % 3 = 0, so <code>i++</code> makes i = 1. There is no break, so it falls into case 1 and prints <code>1</code>.</li><li>The loop adds 1: i = 2. 2 % 3 = 2 goes to default and prints <code>x</code>.</li><li>i = 3: 3 % 3 = 0, i becomes 4, falls through, prints <code>4</code>.</li><li>The loop adds 1: i = 5, and 5 &lt; 5 is false, so the loop ends.</li></ol><p class="ans">Answer: <code>1 x 4 </code></p></div></div></div>
<div class="box exam"><p class="t">Q6. A loop with side effects in the condition (3 marks) <span class="tag">IIT KGP PDS class test</span></p><p>What does this print? Note the semicolon after the while.</p><pre><code>int i = 0, j = 5;
while (i++ &lt; j--);
printf("%d %d\n", i, j);</code></pre><p><small>Learn it first: <a href="#m1-5">1.5 Control structures: decisions and loops</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>The loop body is empty (the <code>;</code>). All the work is in the condition, which compares the old values and then changes both.</li><li>0 &lt; 5 true, then i = 1, j = 4.</li><li>1 &lt; 4 true, then i = 2, j = 3.</li><li>2 &lt; 3 true, then i = 3, j = 2.</li><li>3 &lt; 2 false, but the ++ and −− still happen: i = 4, j = 1.</li></ol><p class="ans">Answer: <code>4 1</code></p></div></div></div>
<div class="box exam"><p class="t">Q7. Counting recursive calls (4 marks) <span class="tag">IIT Kanpur ESC101 quiz</span></p><p>What does this print?</p><pre><code>int calls = 0;
int f(int n) {
    calls++;
    if (n &lt;= 1) return 1;
    return f(n - 1) + f(n - 2);
}
/* in main: */
int r = f(5);
printf("%d %d\n", r, calls);</code></pre><p><small>Learn it first: <a href="#m1-8">1.8 Functions: call by value, call by reference, recursion</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Let $C(n)$ be the number of calls made by <code>f(n)</code>. $C(0) = C(1) = 1$ and $C(n) = 1 + C(n-1) + C(n-2)$.</li><li>$C(2) = 3$, $C(3) = 5$, $C(4) = 9$, $C(5) = 15$.</li><li>Values: f(0) = f(1) = 1, f(2) = 2, f(3) = 3, f(4) = 5, f(5) = 8.</li></ol><p class="ans">Answer: <code>8 15</code>. The call count grows exponentially, which is why memoisation (DSA Module 5) helps.</p></div></div></div>
<div class="box exam"><p class="t">Q8. Rewrite a for loop as a while loop, and count its steps (4 marks) <span class="tag">IIT KGP PDS class test</span></p><p>(a) Rewrite this with <code>while</code> loops only. (b) What is printed?</p><pre><code>int n = 16, count = 0;
for (int i = 1; i &lt;= n; i *= 2)
    for (int j = 1; j &lt;= i; j++)
        count++;
printf("%d\n", count);</code></pre><p><small>Learn it first: <a href="#m1-5">1.5 Control structures: decisions and loops</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) Move the start before the loop and the update to the end of the body:<pre><code>int i = 1;
while (i &lt;= n) {
    int j = 1;
    while (j &lt;= i) {
        count++;
        j++;
    }
    i *= 2;
}</code></pre></li><li>(b) i takes the values 1, 2, 4, 8, 16. The inner loop runs i times each time.</li><li>count = 1 + 2 + 4 + 8 + 16 = 31.</li></ol><p class="ans">Answer: <code>31</code></p></div></div></div>
<div class="box exam"><p class="t">Q9. Fill in the blanks: longest increasing run (5 marks) <span class="tag">IIT KGP PDS fill-in-the-blank</span></p><p>The program reads n numbers and prints the length of the longest run of strictly increasing neighbours. For <code>1 2 2 3 4 5 1 9</code> the answer is 4 (2 3 4 5). Fill in the four blanks.</p><pre><code>int n, i, x, prev = 0, len = 0, best = 0;
scanf("%d", &amp;n);
for (i = 0; i &lt; n; i++) {
    scanf("%d", &amp;x);
    if (i &gt; 0 &amp;&amp; ____(1)____)
        len++;
    else
        ____(2)____;
    if (____(3)____)
        best = len;
    ____(4)____;
}
printf("%d\n", best);</code></pre><p><small>Learn it first: <a href="#m1-6">1.6 Arrays: one- and two-dimensional</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(1) The run continues when this number is bigger than the one before: <code>x &gt; prev</code>.</li><li>(2) Otherwise a new run starts with just this number: <code>len = 1</code>.</li><li>(3) Keep the longest run seen so far: <code>len &gt; best</code>.</li><li>(4) Remember this number for the next pass: <code>prev = x</code>.</li><li>Try it in the Code lab problem "Longest increasing run", which checks it against hidden tests.</li></ol><p class="ans">Answer: (1) <code>x &gt; prev</code> (2) <code>len = 1</code> (3) <code>len &gt; best</code> (4) <code>prev = x</code></p></div></div></div>
<h2>Module 2: Pointers, structures and file handling in C</h2>
<div class="box exam"><p class="t">Q10. Pointer increments (3 marks) <span class="tag">IIT KGP PDS class test</span></p><p>What does this print?</p><pre><code>int a[] = {10, 20, 30};
int *p = a;
printf("%d ", *p++);
printf("%d ", *++p);
printf("%d\n", ++*p);</code></pre><p><small>Learn it first: <a href="#m2-2">2.2 Pointer arithmetic and pointers with arrays</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li><code>*p++</code> means <code>*(p++)</code>: use the old p (a[0] = 10), then move p to a[1].</li><li><code>*++p</code>: move p first (now a[2]), then read 30.</li><li><code>++*p</code> means <code>++(*p)</code>: add 1 to the value p points at. a[2] becomes 31 and that is printed.</li></ol><p class="ans">Answer: <code>10 30 31</code></p></div></div></div>
<h2>Module 3: Introduction to object-oriented programming</h2>
<div class="box exam"><p class="t">Q11. Copy constructor or assignment? (4 marks) <span class="tag">BITS CS F213 style</span></p><p>What does this print?</p><pre><code>struct A {
    static int made, copied, assigned;
    A()                     { made++; }
    A(const A &amp;)            { copied++; }
    A &amp;operator=(const A &amp;) { assigned++; return *this; }
};
int A::made = 0, A::copied = 0, A::assigned = 0;
/* in main: */
A a;
A b = a;
A c;
c = a;
cout &lt;&lt; A::made &lt;&lt; " " &lt;&lt; A::copied &lt;&lt; " " &lt;&lt; A::assigned &lt;&lt; endl;</code></pre><p><small>Learn it first: <a href="#m3-3">3.3 Constructors and destructors</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li><code>A a;</code> uses the default constructor: made = 1.</li><li><code>A b = a;</code> creates a new object, so it is the copy constructor, even though it uses =: copied = 1.</li><li><code>A c;</code>: made = 2.</li><li><code>c = a;</code> changes an object that already exists, so it is assignment: assigned = 1.</li></ol><p class="ans">Answer: <code>2 1 1</code></p></div></div></div>
<h2>Module 4: Inheritance and polymorphism in C++</h2>
<div class="box exam"><p class="t">Q12. Constructor and destructor order with a member object (4 marks) <span class="tag">BITS CS F213 style</span></p><p>What does this print?</p><pre><code>struct M { M() { cout &lt;&lt; "M "; } ~M() { cout &lt;&lt; "~M "; } };
struct B { B() { cout &lt;&lt; "B "; } virtual ~B() { cout &lt;&lt; "~B "; } };
struct D : B {
    M m;
    D() { cout &lt;&lt; "D "; }
    ~D() { cout &lt;&lt; "~D "; }
};
/* in main: */
{ D d; }
cout &lt;&lt; endl;</code></pre><p><small>Learn it first: <a href="#m4-3">4.3 Constructors and destructors under inheritance</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Building a D goes from the outside in: base class first (B), then the members in the order they are declared (m, so M), then D's own constructor body (D).</li><li>Destruction is the exact reverse: D's destructor body, then members (~M), then the base (~B).</li><li>The block <code>{ D d; }</code> ends straight away, so the destructors run before <code>endl</code>.</li></ol><p class="ans">Answer: <code>B M D ~D ~M ~B</code></p></div></div></div>
<div class="box exam"><p class="t">Q13. Virtual, non-virtual and object slicing (5 marks) <span class="tag">BITS CS F213 style</span></p><p>What does this print?</p><pre><code>struct Shape {
    virtual string name() const { return "shape"; }
    string kind() const { return "plain"; }
};
struct Circle : Shape {
    string name() const override { return "circle"; }
    string kind() const { return "round"; }
};
void byValue(Shape s)        { cout &lt;&lt; s.name() &lt;&lt; " "; }
void byRef(const Shape &amp;s)   { cout &lt;&lt; s.name() &lt;&lt; " "; }
/* in main: */
Circle c;
Shape *p = &amp;c;
cout &lt;&lt; p-&gt;name() &lt;&lt; " " &lt;&lt; p-&gt;kind() &lt;&lt; " ";
byValue(c);
byRef(c);</code></pre><p><small>Learn it first: <a href="#m4-6">4.6 Overriding, virtual functions and virtual destructors</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li><code>p-&gt;name()</code>: name is virtual, so the call goes to the real object, a Circle: <code>circle</code>.</li><li><code>p-&gt;kind()</code>: kind is not virtual, so the pointer's type (Shape*) decides: <code>plain</code>.</li><li><code>byValue(c)</code> copies only the Shape part of c into s. This is object slicing: s really is a Shape, so <code>shape</code>.</li><li><code>byRef(c)</code> refers to the original Circle, so the virtual call gives <code>circle</code>.</li></ol><p class="ans">Answer: <code>circle plain shape circle</code></p></div></div></div>
<div class="box exam"><p class="t">Q14. Design question: a library system (8 marks) <span class="tag">BITS CS F213 design question</span></p><p>A library lends books and DVDs. Every item has an ID and a title. A book can be borrowed for 14 days and a DVD for 3. The late fine is ₹2 a day for books and ₹10 a day for DVDs. Design the classes: which class is abstract, which functions are virtual, and where each piece of data lives. Then show how a function can print the fine for any item without knowing its type.</p><p><small>Learn it first: <a href="#m4-7">4.7 Pure virtual functions and abstract classes</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Put what every item shares in an abstract base class <code>Item</code>: <code>id</code>, <code>title</code>, and pure virtual <code>loanDays()</code> and <code>finePerDay()</code>. Give it a virtual destructor.</li><li>A normal (non-virtual) member <code>fine(int daysLate)</code> in Item returns <code>daysLate * finePerDay()</code>. It works for every item because it calls the virtual function.</li><li><code>Book</code> and <code>DVD</code> inherit publicly and override the two functions (14 and 2; 3 and 10).</li><li>Keep the data <code>private</code> or <code>protected</code> and set it through a constructor, which is encapsulation.</li><li><pre><code>class Item {
protected:
    int id; string title;
public:
    Item(int i, string t) : id(i), title(t) {}
    virtual int loanDays() const = 0;
    virtual int finePerDay() const = 0;
    int fine(int late) const { return late * finePerDay(); }
    virtual ~Item() {}
};
class Book : public Item {
public:
    using Item::Item;
    int loanDays() const override { return 14; }
    int finePerDay() const override { return 2; }
};
void report(const Item &amp;it, int late) { cout &lt;&lt; it.fine(late); }</code></pre></li><li>Adding a Magazine later means writing one new class; <code>report</code> does not change. That is the point of polymorphism (BITS calls it the open-closed principle).</li></ol><p class="ans">Answer: Abstract <code>Item</code> with two pure virtual functions and a virtual destructor; <code>Book</code> and <code>DVD</code> override them; one non-virtual <code>fine()</code> in the base works for all.</p></div></div></div>
<h2>Code lab challenges</h2><p>Lab problems in the style of IIT Kanpur's ESC101 and BITS labs: your program is run against several hidden test cases, including edge cases like a single element or all-equal values. Press <b>Submit</b> in the Code lab to check.</p><div class="tw"><table><tr><th class="l">Problem</th><th class="l">Style</th><th class="l">Open</th></tr>
<tr><td class="l"><b>Longest increasing run</b><br>Read <code>n</code>, then <code>n</code> integers. Print the length of the longest run of neighbours where each number is strictly bigger than the one before.</td><td class="l">IIT KGP PDS</td><td class="l"><a class="btn" href="../code.html#prob=ib-run">✎ Solve</a></td></tr>
<tr><td class="l"><b>Total set bits from 1 to n</b><br>Read <code>n</code>. Print the total number of 1 bits in the binary forms of 1, 2, …, n. (For 5: 1, 10, 11, 100, 101 have 7 ones.)</td><td class="l">IIT Kanpur ESC101</td><td class="l"><a class="btn" href="../code.html#prob=ib-bits">✎ Solve</a></td></tr>
<tr><td class="l"><b>Spiral order of a matrix</b><br>Read <code>r c</code> (at most 20 each) and an r × c matrix. Print its elements in clockwise spiral order from the top-left, separated by spaces.</td><td class="l">IIT Kanpur ESC101</td><td class="l"><a class="btn" href="../code.html#prob=ib-spiral">✎ Solve</a></td></tr>
<tr><td class="l"><b>Bank account with exceptions</b><br>C++. Read a starting balance and <code>q</code> operations <code>D x</code> (deposit) or <code>W x</code> (withdraw). After each, print the balance. If x ≤ 0 print <code>Invalid amount</code>; if a withdrawal is too big print <code>Insufficient funds</code>. Throw exceptions in the class and catch them in main.</td><td class="l">BITS CS F213</td><td class="l"><a class="btn" href="../code.html#prob=ib-bank">✎ Solve</a></td></tr>
<tr><td class="l"><b>Shapes through an abstract class</b><br>C++. Read <code>n</code> shapes: <code>C r</code> (circle, use π = 3.14159) or <code>R w h</code>. Store them as <code>Shape*</code> with a pure virtual <code>area()</code>. Print <code>Total: </code> and <code>Largest: </code> with the shape name and area, 2 decimals.</td><td class="l">BITS CS F213</td><td class="l"><a class="btn" href="../code.html#prob=ib-shapes">✎ Solve</a></td></tr>
</table></div>
<div class="box note"><p class="t">Next step</p><p>Do the quiz below, then try the exam questions with a timer: about 1.5 minutes per mark, as in your CATs. They also appear in the Practice centre under the lessons they test.</p></div>
`,
  quiz: [
 {
  "q": "What is <code>-7 / 2</code> and <code>-7 % 2</code> in C?",
  "o": [
   "-4 and -1",
   "-3 and 1",
   "-3 and -1",
   "-4 and 1"
  ],
  "a": 2,
  "w": "Division rounds toward zero (−3) and the remainder takes the sign of the left operand (−1), so (−3)(2) + (−1) = −7."
 },
 {
  "q": "<code>int a[3][5];</code> starts at 2000 and an int is 4 bytes. Where is <code>a[2][1]</code>?",
  "o": [
   "2036",
   "2048",
   "2028",
   "2044"
  ],
  "a": 3,
  "w": "2 × 5 + 1 = 11 elements before it, and 2000 + 11 × 4 = 2044."
 },
 {
  "q": "An <code>else</code> belongs to which <code>if</code>?",
  "o": [
   "The if it is indented under",
   "The outermost if",
   "The first if in the function",
   "The nearest unmatched if above it"
  ],
  "a": 3,
  "w": "C ignores indentation. Braces are the only way to attach the else to an outer if."
 },
 {
  "q": "After <code>int i = 0, j = 5; while (i++ &lt; j--);</code> what are i and j?",
  "o": [
   "4 and 2",
   "3 and 2",
   "3 and 1",
   "4 and 1"
  ],
  "a": 3,
  "w": "The test that fails (3 &lt; 2) still runs both ++ and −−, so i = 4, j = 1."
 },
 {
  "q": "<code>int a[] = {1, 2, 3}; int *p = a + 1;</code> What is <code>++*p</code>, and what is <code>a[1]</code> afterwards?",
  "o": [
   "3 and 3",
   "3 and 2",
   "4 and 3",
   "2 and 3"
  ],
  "a": 0,
  "w": "<code>++*p</code> adds 1 to the int p points at (a[1]), so it becomes 3 and 3 is the value of the expression."
 },
 {
  "q": "Class D derives from B and has a member object M. In what order do the constructors run?",
  "o": [
   "M, then B, then D",
   "B, then D, then M",
   "B, then M, then D",
   "D, then M, then B"
  ],
  "a": 2,
  "w": "Base first, then members in declaration order, then the class's own body. Destructors run in the reverse order."
 },
 {
  "q": "A function takes <code>Shape s</code> by value and you pass a Circle. <code>s.name()</code> is virtual. Which version runs?",
  "o": [
   "Neither: it does not compile",
   "Shape::name, because the Circle part was sliced off",
   "Circle::name, because name is virtual",
   "It depends on the compiler"
  ],
  "a": 1,
  "w": "Passing by value copies only the base part, so s is a real Shape. Use a reference or pointer to keep polymorphism."
 },
 {
  "q": "Which line calls the copy constructor?",
  "o": [
   "<code>A *p = &amp;a;</code>",
   "<code>b = a;</code> where b already exists",
   "<code>A b = a;</code>",
   "<code>A b;</code>"
  ],
  "a": 2,
  "w": "Creating a new object from an old one is copy construction, even with =. Assigning to an existing object calls operator=."
 },
 {
  "q": "A recursive Fibonacci with base cases f(0) = f(1) = 1 is called as f(5). How many calls are made in total?",
  "o": [
   "9",
   "8",
   "15",
   "5"
  ],
  "a": 2,
  "w": "C(n) = 1 + C(n−1) + C(n−2) with C(0) = C(1) = 1 gives 1, 1, 3, 5, 9, 15."
 },
 {
  "q": "Why should a base class with virtual functions have a virtual destructor?",
  "o": [
   "So that deleting a derived object through a base pointer runs the derived destructor too",
   "So that the constructor can be virtual",
   "So that the class becomes abstract",
   "So that objects cannot be copied"
  ],
  "a": 0,
  "w": "Without it, <code>delete basePtr;</code> only runs the base destructor, and anything the derived class owns leaks."
 }
],
  exam: [
 {
  "q": "Trace and give the exact output (5 marks):<pre><code>int x = 10, y = 3;\nprintf(\"%d %d %d %d %d\\n\", x / y * y, x % y, -x / y, -x % y,\n       x &gt; y &amp;&amp; y &gt; 5 || !0);</code></pre>",
  "m": 5,
  "ans": "<p><code>9 1 -3 -1 1</code></p><p>10/3·3 = 9 (left to right), 10 % 3 = 1, −10/3 rounds toward zero to −3, −10 % 3 takes the sign of −10 so −1, and (1 &amp;&amp; 0) || 1 = 1 because &amp;&amp; binds tighter than ||.</p>"
 },
 {
  "q": "<code>double d[4][6];</code> is stored row-major from address 5000 and a double is 8 bytes. Find the address of <code>d[2][5]</code>, and the element stored at 5104. (4 marks)",
  "m": 4,
  "ans": "<p>Elements before d[2][5]: 2 × 6 + 5 = 17, so the address is 5000 + 17 × 8 = 5136.</p><p>For 5104: (5104 − 5000) / 8 = 13 elements, and 13 = 2 × 6 + 1, so it is d[2][1].</p>"
 },
 {
  "q": "Write a C program that reads n integers and prints the length of the longest run of strictly increasing neighbours. Input <code>8</code> then <code>1 2 2 3 4 5 1 9</code> prints <code>4</code>. (6 marks)",
  "m": 6,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int n, i, x, prev = 0, len = 0, best = 0;\n    scanf(\"%d\", &amp;n);\n    for (i = 0; i &lt; n; i++)\n    {\n        scanf(\"%d\", &amp;x);\n        if (i &gt; 0 &amp;&amp; x &gt; prev)\n            len++;          /* the run continues */\n        else\n            len = 1;        /* a new run starts here */\n        if (len &gt; best)\n            best = len;\n        prev = x;\n    }\n    printf(\"%d\\n\", best);\n    return 0;\n}</code></pre><p>One pass, O(n) time and O(1) extra space: no array is needed.</p>"
 },
 {
  "q": "Explain object slicing with a short C++ example, and show two ways to avoid it. (5 marks)",
  "m": 5,
  "ans": "<p>When a derived object is copied into a base-class object (passing by value, or <code>Base b = derived;</code>), only the base part is copied. The derived data is lost and the copy's virtual functions are the base versions.</p><pre><code>void show(Shape s) { cout &lt;&lt; s.name(); }  // prints \"shape\" for a Circle\nvoid show(const Shape &amp;s) { cout &lt;&lt; s.name(); }  // prints \"circle\"\nvoid show(const Shape *s) { cout &lt;&lt; s-&gt;name(); }  // prints \"circle\"</code></pre><p>Avoid it by passing a reference or a pointer. Making the base class abstract also helps, because then <code>Shape s</code> by value does not compile.</p>"
 },
 {
  "q": "Design classes for a library that lends books (14 days, ₹2 a day late fine) and DVDs (3 days, ₹10 a day). Write the abstract base class and one derived class, and a function that prints the fine for any item. (8 marks)",
  "m": 8,
  "ans": "<pre><code>class Item {\nprotected:\n    int id; string title;\npublic:\n    Item(int i, string t) : id(i), title(t) {}\n    virtual int loanDays() const = 0;\n    virtual int finePerDay() const = 0;\n    int fine(int late) const { return late * finePerDay(); }\n    virtual ~Item() {}\n};\nclass DVD : public Item {\npublic:\n    DVD(int i, string t) : Item(i, t) {}\n    int loanDays() const override { return 3; }\n    int finePerDay() const override { return 10; }\n};\nvoid report(const Item &amp;it, int late) { cout &lt;&lt; it.fine(late) &lt;&lt; endl; }</code></pre><p>Marks: abstract base with pure virtual functions (2), virtual destructor (1), derived class overriding both (2), polymorphic function taking a reference (2), encapsulated data set by constructor (1).</p>"
 }
]
});
