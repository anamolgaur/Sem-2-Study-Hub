/* BACSE104 Module 3: Introduction to Object Oriented Programming (C++) */
COURSE.lessons.push({
  id: 'm3-1',
  mod: 3,
  title: 'OOP features, classes and objects',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">C (Modules 1-2) organises a program around functions. C++ adds classes, which bundle data with the functions that work on it. This lesson gives you the vocabulary of OOP and the syntax for your first class.</p>

<h2>1. Procedure-oriented vs object-oriented</h2>
<p>In a procedural program (C), data is usually global or passed around, and any function can change it. As programs grow, it becomes hard to know who changed what. Object-oriented programming (OOP) groups the data and the functions that are allowed to touch it into one unit called a <b>class</b>. A variable of a class type is an <b>object</b>.</p>
<div class="tw"><table>
<tr><th class="l">Procedure-oriented (C)</th><th class="l">Object-oriented (C++)</th></tr>
<tr><td class="l">Program is divided into functions</td><td class="l">Program is divided into objects</td></tr>
<tr><td class="l">Emphasis on the steps (algorithm)</td><td class="l">Emphasis on the data and its behaviour</td></tr>
<tr><td class="l">Data moves freely between functions; mostly global</td><td class="l">Data is hidden; only member functions can reach it</td></tr>
<tr><td class="l">Top-down design</td><td class="l">Bottom-up design (build classes, then combine)</td></tr>
<tr><td class="l">Adding new data means changing many functions</td><td class="l">New data and functions are added by new classes or inheritance</td></tr>
<tr><td class="l">Examples: C, Pascal, FORTRAN</td><td class="l">Examples: C++, Java, Python, C#</td></tr>
</table></div>

<h3>Object-based vs object-oriented languages (from your class slides)</h3>
<p>Your slides split languages into two groups by the features they support:</p>
<div class="box formula"><p class="t">Two equations to remember</p>
<p><b>Object-based language</b> = Encapsulation + Object identity &nbsp; (example: Ada)</p>
<p><b>Object-oriented language</b> = Object-based features + Inheritance + Polymorphism &nbsp; (examples: C++, Java, C#, Smalltalk, Eiffel)</p></div>
<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Nested boxes: the outer object-oriented box contains inheritance and polymorphism plus an inner object-based box with encapsulation and object identity">
<rect x="10" y="10" width="440" height="170" rx="12" class="s-purple f-purple" stroke-width="2"/>
<text x="230" y="32" text-anchor="middle" font-size="14" class="t-purple">Object-oriented (C++, Java, C#, Smalltalk)</text>
<rect x="30" y="48" width="230" height="118" rx="10" class="s-blue f-blue" stroke-width="2"/>
<text x="145" y="70" text-anchor="middle" font-size="13" class="t-blue">Object-based (Ada)</text>
<rect x="45" y="84" width="200" height="30" rx="6" class="s-teal f-bg" stroke-width="1.5"/>
<text x="145" y="104" text-anchor="middle" font-size="12" class="t-teal">Encapsulation</text>
<rect x="45" y="124" width="200" height="30" rx="6" class="s-teal f-bg" stroke-width="1.5"/>
<text x="145" y="144" text-anchor="middle" font-size="12" class="t-teal">Object identity</text>
<rect x="280" y="62" width="150" height="40" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="355" y="87" text-anchor="middle" font-size="13" class="t-green">+ Inheritance</text>
<rect x="280" y="116" width="150" height="40" rx="8" class="s-amber f-amber" stroke-width="2"/>
<text x="355" y="141" text-anchor="middle" font-size="13" class="t-amber">+ Polymorphism</text>
</svg>
<p>Your slides also list the <b>features of OOP</b>: an improvement over structured programming; emphasis on data rather than algorithm; data is hidden and cannot be reached by external functions; objects communicate through functions; new data and functions are easily added; bottom-up program design.</p>

<h2>2. The features (pillars) of OOP</h2>
<div class="box def"><p class="t">Definition: eight terms to define in an exam</p>
<ol>
<li><b>Class</b>: a user-defined type; a blueprint that lists data members and member functions. No memory for data is used until an object is made.</li>
<li><b>Object</b>: an instance of a class; a real variable with its own copy of the data members. Objects are the run-time entities.</li>
<li><b>Encapsulation</b>: wrapping data and functions into one unit (the class). The data is reachable only through the class's functions, which gives <b>data hiding</b>.</li>
<li><b>Data abstraction</b>: showing only the essential features (what an object does) and hiding the details (how it does it). Example: you call <code>sort()</code> without knowing the algorithm inside.</li>
<li><b>Inheritance</b>: a new class (derived) acquires the properties of an existing class (base), so code is reused. Example: <code>Car</code> is a <code>Vehicle</code>.</li>
<li><b>Polymorphism</b>: "many forms": one name, different behaviour. Compile-time (function and operator overloading) and run-time (virtual functions).</li>
<li><b>Dynamic binding</b>: the code linked to a function call is decided at run time (virtual functions, Module 4).</li>
<li><b>Message passing</b>: objects communicate by calling each other's member functions, for example <code>account.deposit(500)</code> sends the message "deposit" with data 500.</li>
</ol></div>
<svg viewBox="0 0 520 230" class="fig" role="img" aria-label="Temple diagram: a roof labelled object-oriented programming resting on four pillars encapsulation, abstraction, inheritance and polymorphism, standing on a base of classes and objects with message passing">
<polygon points="20,62 260,12 500,62" class="s-acc f-acc" stroke-width="2"/>
<text x="260" y="50" text-anchor="middle" font-size="14" class="t-acc">Object-Oriented Programming</text>
<rect x="40" y="72" width="95" height="110" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="87" y="112" text-anchor="middle" font-size="12" class="t-blue">Encap-</text>
<text x="87" y="128" text-anchor="middle" font-size="12" class="t-blue">sulation</text>
<text x="87" y="160" text-anchor="middle" font-size="10" class="t-mute">data + functions</text>
<rect x="155" y="72" width="95" height="110" rx="6" class="s-teal f-teal" stroke-width="2"/>
<text x="202" y="112" text-anchor="middle" font-size="12" class="t-teal">Abstraction</text>
<text x="202" y="160" text-anchor="middle" font-size="10" class="t-mute">what, not how</text>
<rect x="270" y="72" width="95" height="110" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="317" y="112" text-anchor="middle" font-size="12" class="t-green">Inheritance</text>
<text x="317" y="160" text-anchor="middle" font-size="10" class="t-mute">reuse (Mod 4)</text>
<rect x="385" y="72" width="95" height="110" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="432" y="112" text-anchor="middle" font-size="12" class="t-amber">Polymor-</text>
<text x="432" y="128" text-anchor="middle" font-size="12" class="t-amber">phism</text>
<text x="432" y="160" text-anchor="middle" font-size="10" class="t-mute">many forms</text>
<rect x="20" y="190" width="480" height="32" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="260" y="211" text-anchor="middle" font-size="12" class="t-purple">Base: classes, objects, message passing (ob.add(50)), dynamic binding</text>
</svg>
<p><b>Benefits (advantages of OOP, from your slides):</b> inheritance removes redundant code and extends existing classes; data hiding gives security; many objects of one class can coexist; work in a project is easy to partition by objects; systems scale from small to large; objects communicate by message passing; code is reused.</p>
<p><b>Applications of OOP and C++ (slides):</b> real-time systems, simulation and modelling, object-oriented databases, hypertext and hypermedia, AI and expert systems, neural networks and parallel programming, office automation, CIM/CAM/CAD systems.</p>
<div class="reveal"><button type="button" class="btn">Try it first: which pillar is each line?</button><div hidden>
<p>(a) <code>balance</code> is private and changed only by <code>deposit()</code>. (b) A driver uses <code>brake()</code> without knowing the hydraulics. (c) <code>Car</code> gets <code>speed</code> from <code>Vehicle</code>. (d) <code>area(r)</code> and <code>area(l, b)</code> share one name.</p>
<p><b>Answers:</b> (a) encapsulation / data hiding, (b) abstraction, (c) inheritance, (d) polymorphism (compile-time, by overloading).</p></div></div>

<h3>A little history (slides)</h3>
<p>C++ was developed by <b>Bjarne Stroustrup</b> at AT&amp;T Bell Laboratories starting in 1979-80, first called "C with Classes"; the name C++ (Rick Mascitti) came in 1983. It borrowed comments from BCPL, classes, derived classes and virtual functions from Simula 67, operator overloading from Algol 68, and templates from Ada. Standards: C++98, C++11, C++14, C++17, C++20, C++23.</p>
<div class="box danger"><p class="t">Slide check</p>
<p>Your slides spell the name "Stroutstrup", write "Algol 108" and say C++23 was "published in October 2024". The correct forms are <b>Stroustrup</b> and <b>Algol 68</b>. C++23 was technically finalised in 2023 and the ISO document was formally published in late 2024, so either year can appear; write "C++23" and you are safe.</p></div>

<h2>3. C++ in five minutes (for C programmers)</h2>
<div class="tw"><table>
<tr><th class="l">C</th><th class="l">C++</th></tr>
<tr><td class="l"><code>#include &lt;stdio.h&gt;</code></td><td class="l"><code>#include &lt;iostream&gt;</code> and <code>using namespace std;</code></td></tr>
<tr><td class="l"><code>printf("%d", x);</code></td><td class="l"><code>cout &lt;&lt; x;</code> (insertion operator, no format codes)</td></tr>
<tr><td class="l"><code>scanf("%d", &amp;x);</code></td><td class="l"><code>cin &gt;&gt; x;</code> (extraction operator, no &amp;)</td></tr>
<tr><td class="l"><code>"\n"</code></td><td class="l"><code>endl</code> or <code>"\n"</code></td></tr>
<tr><td class="l"><code>char name[20];</code></td><td class="l"><code>string name;</code> (from <code>&lt;string&gt;</code>)</td></tr>
<tr><td class="l"><code>malloc</code> / <code>free</code></td><td class="l"><code>new</code> / <code>delete</code> (they also call constructors and destructors)</td></tr>
<tr><td class="l">no <code>bool</code> without a header</td><td class="l"><code>bool</code> with <code>true</code>/<code>false</code> built in (prints as 1/0)</td></tr>
</table></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    int a, b;
    string city;
    cin &gt;&gt; a &gt;&gt; b &gt;&gt; city;           // &gt;&gt; skips spaces and newlines
    cout &lt;&lt; "Sum = " &lt;&lt; a + b &lt;&lt; endl;
    cout &lt;&lt; "Hello from " &lt;&lt; city &lt;&lt; "!" &lt;&lt; endl;
    bool ok = (a &lt; b);
    cout &lt;&lt; "a &lt; b ? " &lt;&lt; ok &lt;&lt; endl;          // bool prints as 1 or 0
    return 0;
}</code></pre>
<p>Input <code>12 30 Vellore</code> gives:</p>
<pre><code>Sum = 42
Hello from Vellore!
a &lt; b ? 1</code></pre>

<h3>Structure of a C++ program (from your class slides)</h3>
<svg viewBox="0 0 400 200" class="fig" role="img" aria-label="Four stacked sections of a C++ program: include files, class declaration, member function definitions, main function">
<rect x="60" y="10" width="280" height="40" rx="6" class="s-gray f-gray" stroke-width="2"/>
<text x="200" y="35" text-anchor="middle" font-size="13" fill="currentColor">1. Include files (#include &lt;iostream&gt;)</text>
<rect x="60" y="58" width="280" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="200" y="83" text-anchor="middle" font-size="13" class="t-blue">2. Class declaration</text>
<rect x="60" y="106" width="280" height="40" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="200" y="131" text-anchor="middle" font-size="13" class="t-purple">3. Member function definitions</text>
<rect x="60" y="154" width="280" height="40" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="200" y="179" text-anchor="middle" font-size="13" class="t-green">4. main() function program</text>
</svg>
<pre><code>// hello.cpp : structure of a C++ program (from your class slides)
#include &lt;iostream&gt;             // 1. include files (preprocessor directives)
#include &lt;string&gt;
using namespace std;

class Greeter {                 // 2. class declaration
    string msg;
public:
    void set(string m);
    void show();
};

void Greeter::set(string m) { msg = m; }               // 3. member function definitions
void Greeter::show() { cout &lt;&lt; msg &lt;&lt; endl; }

int main() {                    // 4. main function program
    cout &lt;&lt; "Welcome to C++" &lt;&lt; endl;
    Greeter g;
    g.set("This is my First CPP program");
    g.show();
    return 0;
}</code></pre>
<pre><code>Welcome to C++
This is my First CPP program</code></pre>
<p>Compile and run with the GNU compiler: <code>g++ hello.cpp -o hello</code> then <code>./hello</code> (Turbo C++ used <code>tcc</code>, Borland <code>bcc</code>).</p>
<div class="box danger"><p class="t">Slide check</p>
<p>Many slide programs write <code>void main()</code> and call <code>getch()</code>. Standard C++ requires <code>int main()</code>; g++ rejects <code>void main()</code>, and <code>getch()</code> needs the non-standard <code>conio.h</code>. In the exam write <code>int main()</code> and <code>return 0;</code>. Also, curly quotes like “ ” copied from slides are not valid in code; use plain " quotes.</p></div>
<h2>4. Defining a class and creating objects</h2>
<div class="box formula"><p class="t">Syntax</p>
<pre><code>class ClassName {
private:            // optional word: members are private by default
    data members;
public:
    member functions;
};                  // the semicolon is required

ClassName obj1, obj2;        // objects
obj1.memberFunction();      // dot operator
ClassName *p = &amp;obj1;
p-&gt;memberFunction();        // arrow operator through a pointer</code></pre></div>
<svg viewBox="0 0 420 150" class="fig" role="img" aria-label="One class Rectangle used as a blueprint for two objects r1 and r2, each with its own length and breadth">
<rect x="140" y="8" width="140" height="52" rx="6" class="s-blue f-blue" stroke-width="2" stroke-dasharray="5 3"/>
<text x="210" y="29" text-anchor="middle" class="t-blue" font-size="12">class Rectangle (type)</text>
<text x="210" y="48" text-anchor="middle" class="t-mute" font-size="11">length, breadth, area()</text>
<line x1="190" y1="60" x2="110" y2="95" class="s-gray" stroke-width="1.5"/>
<line x1="230" y1="60" x2="310" y2="95" class="s-gray" stroke-width="1.5"/>
<rect x="40" y="95" width="140" height="45" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="110" y="113" text-anchor="middle" class="t-green" font-size="12">object r1 (memory)</text>
<text x="110" y="130" text-anchor="middle" fill="currentColor" font-size="11">length=4, breadth=3</text>
<rect x="240" y="95" width="140" height="45" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="310" y="113" text-anchor="middle" class="t-green" font-size="12">object r2 (memory)</text>
<text x="310" y="130" text-anchor="middle" fill="currentColor" font-size="11">length=2.5, breadth=2</text>
</svg>
<p>Each object gets its <b>own copy of the data members</b>. The member functions exist only once in memory and are shared by all objects (the function knows which object called it through the hidden <code>this</code> pointer, lesson m3-4).</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write a class Rectangle with a function to set the sides and functions for area and perimeter. Create two objects.</p>
<p class="sol">Solution</p>
<ol><li>Keep length and breadth private; give public functions set(), area() and perimeter().</li>
<li>Create r1 and r2; each call works on the calling object's own data.</li>
<li>r1: 4 x 3 = 12, perimeter 2(4+3) = 14. r2: 2.5 x 2 = 5, perimeter 2(4.5) = 9.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Rectangle {
    double length, breadth;          // data members (private by default)
public:
    void set(double l, double b) {   // member function
        length = l;
        breadth = b;
    }
    double area() { return length * breadth; }
    double perimeter() { return 2 * (length + breadth); }
};

int main() {
    Rectangle r1, r2;                // two objects of the same class
    r1.set(4, 3);
    r2.set(2.5, 2);
    cout &lt;&lt; "r1: area = " &lt;&lt; r1.area() &lt;&lt; ", perimeter = " &lt;&lt; r1.perimeter() &lt;&lt; endl;
    cout &lt;&lt; "r2: area = " &lt;&lt; r2.area() &lt;&lt; ", perimeter = " &lt;&lt; r2.perimeter() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>r1: area = 12, perimeter = 14
r2: area = 5, perimeter = 9</code></pre>
<p class="ans">Answer: output shown above. Note that cout prints 5 and 9 without decimals because the values are whole numbers.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Read n students (roll, name, marks) into an array of objects and print the topper.</p>
<p class="sol">Solution</p>
<ol><li>An array of objects is declared like any array: Student s[10]; each element is an object.</li>
<li>Call s[i].read() in a loop; marks are private, so expose them through getMarks().</li>
<li>Track the index of the maximum, starting at 0.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Student {
    int roll;
    string name;
    float marks;
public:
    void read() { cin &gt;&gt; roll &gt;&gt; name &gt;&gt; marks; }
    void show() { cout &lt;&lt; roll &lt;&lt; "  " &lt;&lt; name &lt;&lt; "  " &lt;&lt; marks &lt;&lt; endl; }
    float getMarks() { return marks; }
};

int main() {
    int n;
    cin &gt;&gt; n;
    Student s[10];                   // array of objects
    for (int i = 0; i &lt; n; i++) s[i].read();

    int top = 0;
    for (int i = 1; i &lt; n; i++)
        if (s[i].getMarks() &gt; s[top].getMarks()) top = i;

    cout &lt;&lt; "All students:" &lt;&lt; endl;
    for (int i = 0; i &lt; n; i++) s[i].show();
    cout &lt;&lt; "Topper: ";
    s[top].show();
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>3
101 Asha 88.5
102 Ravi 91
103 Meera 79.25</code></pre>
<p>Output:</p>
<pre><code>All students:
101  Asha  88.5
102  Ravi  91
103  Meera  79.25
Topper: 102  Ravi  91</code></pre>
<p class="ans">Answer: Ravi (91) is the topper.</p></div>

<p>Click through how the topper loop runs on that input:</p>
<div class="steps">
<div class="st"><b>Start.</b> top = 0, so the best so far is s[0] = Asha, 88.5.</div>
<div class="st"><b>i = 1:</b> s[1].getMarks() = 91. Is 91 &gt; 88.5? <span class="hl-g">Yes</span>, so top = 1 (Ravi).</div>
<div class="st"><b>i = 2:</b> s[2].getMarks() = 79.25. Is 79.25 &gt; 91? <span class="hl-r">No</span>, top stays 1.</div>
<div class="st"><b>End.</b> Loop stops at i = 3 = n. s[top].show() prints <b>102 Ravi 91</b>. Note that main never touched marks directly: it asked the object through getMarks() (message passing).</div>
</div>
<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Use a pointer to an object. What does sizeof(Box) give for a class with three int members and two member functions?</p>
<p class="sol">Solution</p>
<ol><li>p-&gt;f() is shorthand for (*p).f(); the parentheses are needed because . binds tighter than *.</li>
<li>Only data members take space in each object: 3 ints x 4 bytes = 12 bytes on a typical compiler. Member functions add nothing.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Box {
    int l, b, h;
public:
    void set(int x, int y, int z) { l = x; b = y; h = z; }
    int volume() { return l * b * h; }
};

int main() {
    Box b1;
    Box *p = &amp;b1;                    // pointer to an object
    p-&gt;set(2, 3, 4);                 // arrow operator = (*p).set(2,3,4)
    cout &lt;&lt; "Volume via p-&gt;  : " &lt;&lt; p-&gt;volume() &lt;&lt; endl;
    cout &lt;&lt; "Volume via (*p). : " &lt;&lt; (*p).volume() &lt;&lt; endl;
    cout &lt;&lt; "sizeof(Box) = " &lt;&lt; sizeof(Box) &lt;&lt; " bytes" &lt;&lt; endl;   // 3 ints, functions not stored
    return 0;
}</code></pre>
<pre><code>Volume via p-&gt;  : 24
Volume via (*p). : 24
sizeof(Box) = 12 bytes</code></pre>
<p class="ans">Answer: volume 24 both ways; sizeof(Box) = 12 (with 4-byte int; an empty class has size 1).</p></div>

<div class="wex"><p class="lab">Worked example 4 (CAT-2 E1 2025-26, Q2)</p>
<p class="q">A smart-home company wants a class Device that stores the device name, power status (ON/OFF) and energy consumption, with member functions to switch the device ON or OFF and display its status and energy usage. Create several devices and show how the program manages them. Explain how OOP gives modularity and data protection.</p>
<p class="sol">Solution</p>
<ol><li>Data (name, on, watts, energy) is private: nobody outside can set energy to a fake value. This is encapsulation and data hiding.</li>
<li>The public functions switchOn(), switchOff(), run(hours) and display() are the only interface (abstraction). run() adds energy only while the device is ON.</li>
<li>Energy in kWh = watts x hours / 1000. Light: 60 x 5 / 1000 = 0.3; Fan: 75 x 8 / 1000 = 0.6; AC was OFF for 3 h (not counted), then 1500 x 2 / 1000 = 3. Total 3.9 kWh.</li>
<li>Three objects of one class: each keeps its own data (modularity: one class, many independent devices).</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Device {
    string name;          // encapsulated data: private by default
    bool on;
    double watts;         // power rating
    double energy;        // energy used so far, in kWh
public:
    void setup(string n, double w) { name = n; watts = w; on = false; energy = 0; }
    void switchOn()  { on = true; }
    void switchOff() { on = false; }
    void run(double hours) {                 // energy only counts while ON
        if (on) energy += watts * hours / 1000;
    }
    void display() {
        cout &lt;&lt; name &lt;&lt; "\t" &lt;&lt; (on ? "ON " : "OFF") &lt;&lt; "\t" &lt;&lt; energy &lt;&lt; " kWh" &lt;&lt; endl;
    }
    double getEnergy() { return energy; }
};

int main() {
    Device d[3];                              // multiple objects
    d[0].setup("Light", 60);
    d[1].setup("Fan", 75);
    d[2].setup("AC", 1500);

    d[0].switchOn(); d[0].run(5);             // 60 W x 5 h  = 0.3 kWh
    d[1].switchOn(); d[1].run(8); d[1].switchOff();   // 75 W x 8 h = 0.6 kWh
    d[2].run(3);                              // AC is OFF: nothing counted
    d[2].switchOn(); d[2].run(2);             // 1500 W x 2 h = 3 kWh

    double total = 0;
    cout &lt;&lt; "Device\tStatus\tEnergy" &lt;&lt; endl;
    for (int i = 0; i &lt; 3; i++) { d[i].display(); total += d[i].getEnergy(); }
    cout &lt;&lt; "Total energy = " &lt;&lt; total &lt;&lt; " kWh" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Device	Status	Energy
Light	ON 	0.3 kWh
Fan	OFF	0.6 kWh
AC	ON 	3 kWh
Total energy = 3.9 kWh</code></pre>
<p class="ans">Answer: as shown. Modularity: Device is a self-contained unit that can be reused for any appliance. Data protection: energy can change only through run(), never by direct assignment from main.</p></div>
<div class="box exam"><p class="t">Asked in CAT-2 E1 2025-26 (Q2, 10 marks)</p><p>The smart-home Device class above. CAT-2 Mar 2026 Q5 (Chennai) also asked for an array of Employee objects; see the const version in lesson m3-4.</p></div>

<h3>Nested classes and container classes (from your class slides)</h3>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Nested class</b>: a class declared inside another class (slides: class date inside class member). Its name belongs to the outer class's scope: outside it is written <code>Outer::Inner</code>.</li>
<li><b>Container class</b>: a class that has an object of another class as a data member (HAS-A relationship). The class whose object is stored is the <b>contained class</b>.</li>
<li><b>Empty class</b>: a class with neither data nor code, e.g. <code>class test { };</code>. Its objects still have size 1 so that two objects have different addresses.</li></ul></div>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Container class Member holds a name, a Date object dob and a nested Card object">
<rect x="10" y="10" width="300" height="130" rx="10" class="s-purple f-purple" stroke-width="2"/>
<text x="160" y="30" text-anchor="middle" font-size="13" class="t-purple">object m1 of class Member (container)</text>
<rect x="25" y="42" width="120" height="34" rx="6" class="s-gray f-bg" stroke-width="1.5"/>
<text x="85" y="64" text-anchor="middle" font-size="12" fill="currentColor">name "Kavya"</text>
<rect x="160" y="42" width="135" height="84" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="227" y="62" text-anchor="middle" font-size="12" class="t-blue">dob : Date</text>
<text x="227" y="82" text-anchor="middle" font-size="11" fill="currentColor">d=14 m=8</text>
<text x="227" y="98" text-anchor="middle" font-size="11" fill="currentColor">y=2007</text>
<rect x="25" y="90" width="120" height="36" rx="6" class="s-teal f-teal" stroke-width="1.5"/>
<text x="85" y="113" text-anchor="middle" font-size="12" class="t-teal">card : Card</text>
<text x="390" y="60" text-anchor="middle" font-size="12" class="t-blue">Date = contained</text>
<text x="390" y="78" text-anchor="middle" font-size="12" class="t-blue">class (HAS-A)</text>
<text x="390" y="108" text-anchor="middle" font-size="12" class="t-teal">Card = nested</text>
<text x="390" y="126" text-anchor="middle" font-size="12" class="t-teal">class</text>
</svg>
<div class="wex"><p class="lab">Worked example 5 (from your class slides, corrected)</p>
<p class="q">A Member has a name and a date of birth. Write Date as a separate class and store a Date object inside Member (container class). Also nest a small Card class inside Member.</p>
<p class="sol">Solution</p>
<ol><li>Date keeps d, m, y private with public set() and show().</li>
<li>Member has a data member <code>Date dob;</code>. Member's functions can call only Date's public functions: dob.set(...), dob.show(). Being a container gives no special access to Date's private data.</li>
<li>Card is declared inside Member, so its full name is Member::Card.</li>
<li>sizeof(Date) = 3 ints x 4 bytes = 12.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Date {                        // contained class
    int d, m, y;
public:
    void set(int dd, int mm, int yy) { d = dd; m = mm; y = yy; }
    void show() { cout &lt;&lt; d &lt;&lt; "/" &lt;&lt; m &lt;&lt; "/" &lt;&lt; y; }
};

class Member {                      // container class: HAS-A Date
    string name;
    Date dob;                       // object of another class as a data member
    class Card {                    // nested class: declared inside Member
    public:
        int number;
    } card;
public:
    void set(string n, int dd, int mm, int yy, int c) {
        name = n;
        dob.set(dd, mm, yy);        // Member can use only Date's PUBLIC members
        card.number = c;
    }
    void show() {
        cout &lt;&lt; name &lt;&lt; ", born ";
        dob.show();
        cout &lt;&lt; ", card no. " &lt;&lt; card.number &lt;&lt; endl;
    }
};

int main() {
    Member m1;
    m1.set("Kavya", 14, 8, 2007, 2041);
    m1.show();
    cout &lt;&lt; "sizeof(Date) = " &lt;&lt; sizeof(Date) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Kavya, born 14/8/2007, card no. 2041
sizeof(Date) = 12</code></pre>
<p class="ans">Answer: as shown. The slide version had typos (cin &gt;&gt; nmae, char name[0], Class/Public with capitals); the program above is the corrected form.</p></div>
<h2>5. class vs struct in C++</h2>
<p>In C++ a <code>struct</code> can also have member functions, constructors and access specifiers. The only difference: members of a <code>class</code> are <b>private</b> by default, members of a <code>struct</code> are <b>public</b> by default (and the same default applies to inheritance). By convention, use struct for plain data bundles and class when you want hiding.</p>
<div class="tw"><table>
<tr><th class="l">Point</th><th>C struct</th><th>C++ struct</th><th>C++ class</th></tr>
<tr><td class="l">Member functions</td><td class="r">No</td><td class="g">Yes</td><td class="g">Yes</td></tr>
<tr><td class="l">Default access</td><td>all public (no specifiers)</td><td class="y">public</td><td class="b">private</td></tr>
<tr><td class="l">Constructors / destructors</td><td class="r">No</td><td class="g">Yes</td><td class="g">Yes</td></tr>
<tr><td class="l">Inheritance</td><td class="r">No</td><td class="g">Yes (public by default)</td><td class="g">Yes (private by default)</td></tr>
<tr><td class="l">Declaring a variable</td><td><code>struct S v;</code></td><td><code>S v;</code></td><td><code>C v;</code></td></tr>
</table></div>
<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Predict the output: sizes of an empty class, a class with only a function, and a class with two chars.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Empty { };                      // neither data nor code
class OnlyFunc { public: void f() { } };
class TwoChars { char a, b; };

int main() {
    Empty e1, e2;
    cout &lt;&lt; sizeof(Empty) &lt;&lt; " " &lt;&lt; sizeof(OnlyFunc) &lt;&lt; " " &lt;&lt; sizeof(TwoChars) &lt;&lt; endl;
    cout &lt;&lt; (&amp;e1 != &amp;e2) &lt;&lt; endl;       // distinct objects need distinct addresses
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>An empty class still gets size 1 so that e1 and e2 have different addresses.</li>
<li>Member functions take no space in objects, so OnlyFunc also has size 1.</li>
<li>Two chars take 2 bytes. &amp;e1 != &amp;e2 is true, printed as 1.</li></ol>
<pre><code>1 1 2
1</code></pre>
<p class="ans">Answer: 1 1 2, then 1.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: what does the compiler say?</button><div hidden>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Student {
    int roll;
public:
    void set(int r) { roll = r; }
};
int main() {
    Student s;
    s.roll = 101;
    return 0;
}</code></pre>
<p>g++ refuses to compile it:</p>
<pre><code>prog.cpp:10:7: error: ‘int Student::roll’ is private within this context</code></pre>
<p>roll is private (the default in a class). Fix: call <code>s.set(101);</code>, or (bad design) move roll under public.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting the semicolon after the closing brace of a class: <code>};</code></li>
<li>Accessing a private member from main (<code>r1.length = 4;</code>): compile error. Use a public member function.</li>
<li>Writing <code>p.area()</code> when p is a pointer; it must be <code>p-&gt;area()</code>.</li>
<li>Thinking each object stores its own copy of the member functions. Only data is per object.</li>
<li>Saying "a class occupies memory". A class is a type; objects occupy memory.</li>
<li>Calling Ada object-oriented. It is object-based: encapsulation and object identity, but (in the classic version on your slides) no inheritance or polymorphism.</li>
<li>Thinking a container class can read the private data of the object it contains. It uses only the public interface, like everyone else.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For "explain the features of OOP" (10 marks): define each term in one line, give a one-line C++ example for each, draw the pillar diagram, then add the POP vs OOP table. That structure scores full marks far more reliably than a long essay.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Class vs object</div><div class="bk">Class = user-defined type (blueprint), no data memory. Object = instance with its own copy of the data members.</div></div>
<div class="flip"><div class="fr">Encapsulation</div><div class="bk">Wrapping data and functions into one unit (class); leads to data hiding.</div></div>
<div class="flip"><div class="fr">Abstraction</div><div class="bk">Representing essential features without background details: the user knows what, not how.</div></div>
<div class="flip"><div class="fr">Message passing</div><div class="bk">Invoking an operation on an object: ob.add(50) sends message add with data 50.</div></div>
<div class="flip"><div class="fr">Object-based vs object-oriented</div><div class="bk">Object-based = encapsulation + object identity (Ada). Object-oriented adds inheritance + polymorphism (C++, Java).</div></div>
<div class="flip"><div class="fr">Structure of a C++ program</div><div class="bk">Include files, class declaration, member function definitions, main().</div></div>
<div class="flip"><div class="fr">sizeof an empty class</div><div class="bk">1 byte, so that distinct objects have distinct addresses. Member functions never add to object size.</div></div>
<div class="flip"><div class="fr">Container vs nested class</div><div class="bk">Container: has an object of another class as a member (HAS-A). Nested: a class declared inside another class (Outer::Inner).</div></div>
</div>
`,
  quiz: [
    {q: "By default, members of a C++ class are", o: ["public", "private", "protected", "static"], a: 1, w: "Class members are private unless an access specifier says otherwise; struct members default to public. Protected must be written explicitly, and static is not an access level."},
    {q: "Which feature means wrapping data and functions into a single unit?", o: ["Inheritance", "Polymorphism", "Encapsulation", "Dynamic binding"], a: 2, w: "Encapsulation bundles data with the functions that operate on it, and leads to data hiding. Inheritance reuses a base class, polymorphism gives one name many forms, and dynamic binding picks a function at run time."},
    {q: "A class Box has three int data members and five member functions. With 4-byte int, sizeof(Box) is", o: ["12", "32", "20", "8"], a: 0, w: "Member functions are not stored inside objects; only the 3 ints (12 bytes) are. 32 or 20 wrongly count the functions; 8 counts only two ints."},
    {q: "If p is a pointer to an object, which call is WRONG?", o: ["p->show()", "(*p).show()", "p.show()", "All are correct"], a: 2, w: "The dot operator needs an object, not a pointer. Use p->show() or (*p).show(). The first two forms are equivalent and both correct, so 'all are correct' is false."},
    {q: "Showing only essential features and hiding the implementation details is called", o: ["Abstraction", "Inheritance", "Message passing", "Overloading"], a: 0, w: "Data abstraction: the user knows what an object does, not how. Inheritance is reuse, message passing is calling an object's function, overloading is one name with several parameter lists."},
    {q: "Which approach is bottom-up?", o: ["Procedure-oriented", "Object-oriented", "Both", "Neither"], a: 1, w: "OOP builds classes first and combines them into the program; procedural design breaks the main task down top-down. So the two approaches are opposite, not both or neither."},
    {q: "The only difference between struct and class in C++ is", o: ["struct cannot have functions", "default access (public vs private)", "struct cannot have constructors", "class cannot be used in arrays"], a: 1, w: "A C++ struct can have functions, constructors and specifiers; only the default access differs."},
    {q: "According to your slides, an object-based language supports", o: ["encapsulation and object identity only", "inheritance and polymorphism only", "all OOP features", "only functions and structures"], a: 0, w: "Object-based = encapsulation + object identity (e.g. Ada). Adding inheritance and polymorphism makes a language object-oriented; plain functions/structures describe a procedural language."},
    {q: "Calling ob.add(50); is an example of", o: ["inheritance", "message passing", "dynamic binding", "data hiding"], a: 1, w: "Message passing is invoking an operation on an object. Inheritance is about deriving classes, dynamic binding about run-time selection of a virtual function, data hiding about private members."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class Counter {
    int n;
public:
    void set(int v) { n = v; }
    void inc() { n++; }
    int get() { return n; }
};
int main() {
    Counter a, b;
    a.set(5); b = a;
    a.inc(); a.inc(); b.inc();
    cout &lt;&lt; a.get() &lt;&lt; " " &lt;&lt; b.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["7 6", "7 7", "6 6", "8 6"], a: 0, w: "b = a copies the data (5) into b's own storage. Then a is incremented twice (7) and b once (6). The objects are independent, so they do not share n."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
struct P { int x; void show() { cout &lt;&lt; x; } };
class Q { int x; public: void set(int v) { x = v; } int get() { return x * 2; } };
int main() {
    P p; p.x = 7;
    Q q; q.set(7);
    p.show(); cout &lt;&lt; " " &lt;&lt; q.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["7 14", "compile error: x is private in P", "7 7", "compile error: q.set is private"], a: 0, w: "P is a struct, so x and show() are public and p.x = 7 is legal. Q's x is private but set() and get() are public; get() returns 7 * 2 = 14."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class Box {
public:
    int v;
    void twice() { v = v * 2; }
};
int main() {
    Box b[3];
    for (int i = 0; i &lt; 3; i++) b[i].v = i + 1;
    Box *p = b;
    p-&gt;twice();
    (p + 2)-&gt;twice();
    cout &lt;&lt; b[0].v &lt;&lt; b[1].v &lt;&lt; b[2].v &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["226", "246", "123", "223"], a: 0, w: "b holds 1, 2, 3. p points to b[0], so p->twice() makes it 2; (p + 2) points to b[2], which becomes 6. b[1] is untouched: prints 2, 2, 6 with no spaces."},
    {q: "sizeof an object of an empty class (class E { };) is", o: ["0", "1", "4", "undefined"], a: 1, w: "C++ gives an empty class size 1 so that every object has a unique address; 0 would make two objects share an address, 4 is just the size of an int."},
    {q: "A class Member has a data member Date dob; This makes Member a", o: ["derived class of Date", "friend of Date", "container class", "nested class"], a: 2, w: "Holding an object of another class is containment (HAS-A). It is not inheritance (IS-A), gives no friend access, and Date is not declared inside Member, so it is not nested."},
    {q: "Who developed C++ (originally called C with Classes)?", o: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Niklaus Wirth"], a: 1, w: "Stroustrup at AT&amp;T Bell Labs. Ritchie created C, Gosling Java, Wirth Pascal."},
    {q: "Which order matches the structure of a C++ program in your slides?", o: ["main, class declaration, include files, member definitions", "include files, class declaration, member function definitions, main", "class declaration, include files, main, member definitions", "include files, main, class declaration, member definitions"], a: 1, w: "Headers come first so names like cout are known; the class must be declared before its members are defined and before main uses it."}
  ],
  exam: [
    {q: 'Explain the basic features of object-oriented programming with suitable examples. How is OOP different from procedure-oriented programming?', m: 10, ans: String.raw`
<p><b>Features</b> (2-3 lines each with an example):</p>
<ol>
<li><b>Class</b>: user-defined blueprint containing data members and member functions, e.g. <code>class Student { int roll; float marks; public: void read(); void show(); };</code></li>
<li><b>Object</b>: instance of a class with its own data, e.g. <code>Student s1, s2;</code></li>
<li><b>Encapsulation and data hiding</b>: data and functions in one unit; private data reachable only through member functions, e.g. balance of an Account can change only via deposit()/withdraw().</li>
<li><b>Abstraction</b>: user sees the interface (deposit, withdraw), not the implementation.</li>
<li><b>Inheritance</b>: class Car : public Vehicle reuses Vehicle's members.</li>
<li><b>Polymorphism</b>: one name, many forms; area(r) and area(l, b) (overloading); virtual draw() in Shape (overriding).</li>
<li><b>Dynamic binding</b>: function body chosen at run time through virtual functions.</li>
<li><b>Message passing</b>: objects call each other's functions, e.g. acc.deposit(500).</li>
</ol>
<p><b>Difference from POP</b>: write the six-row table from section 1 (division into functions vs objects, focus on algorithm vs data, global data vs hidden data, top-down vs bottom-up, harder vs easier extension, C vs C++/Java).</p>
<p><b>Benefits</b>: reusability, security, maintainability, modelling real-world entities, team development.</p>`},
    {q: 'Define a class Employee with data members id, name and salary and member functions to read and display the details. Write a main() that reads n employees into an array of objects and displays only the employees earning more than 50000.', m: 10, ans: String.raw`
<p>Data members private; read(), display() and an accessor getSalary() public. Array of objects in main.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Employee {
    int id;
    string name;
    double salary;
public:
    void read() { cin &gt;&gt; id &gt;&gt; name &gt;&gt; salary; }
    void display() { cout &lt;&lt; id &lt;&lt; "\t" &lt;&lt; name &lt;&lt; "\t" &lt;&lt; salary &lt;&lt; endl; }
    double getSalary() { return salary; }
};

int main() {
    int n;
    cout &lt;&lt; "How many employees? ";
    cin &gt;&gt; n;
    Employee e[50];
    for (int i = 0; i &lt; n; i++) e[i].read();

    cout &lt;&lt; "\nEmployees earning more than 50000:" &lt;&lt; endl;
    int found = 0;
    for (int i = 0; i &lt; n; i++) {
        if (e[i].getSalary() &gt; 50000) { e[i].display(); found++; }
    }
    if (found == 0) cout &lt;&lt; "None" &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Sample input:</p>
<pre><code>4
1 Anil 45000
2 Divya 62000
3 Farah 51000
4 Gopal 50000</code></pre>
<p>Output:</p>
<pre><code>How many employees? 
Employees earning more than 50000:
2	Divya	62000
3	Farah	51000</code></pre>
<p>Gopal (exactly 50000) is not shown because the condition is strictly greater than 50000.</p>`},
    {q: 'Differentiate between (a) a class and an object, (b) a structure and a class in C++. Give the syntax to access members through an object and through a pointer to an object.', m: 6, ans: String.raw`
<p><b>(a)</b> A class is a type (a blueprint); it defines members but no data memory is allocated for it. An object is a variable of that type, created at run time, holding its own copy of data members. One class, many objects.</p>
<p><b>(b)</b> In C++ both may contain data, functions, constructors and access specifiers. Members and base classes of a struct are public by default; those of a class are private by default. Conventionally struct is used for passive data records.</p>
<p><b>Access</b>: <code>obj.member</code> through an object; <code>ptr-&gt;member</code> or <code>(*ptr).member</code> through a pointer.</p>`},
    {q: 'A smart home company is developing a C++ application to manage electronic devices such as lights, fans and air conditioners. Each device must store its name, power status (ON/OFF) and energy consumption. Design a class Device that encapsulates these details and provides member functions to switch it ON/OFF and display its status and energy usage. Create multiple objects and explain how the program uses OOP concepts to achieve modularity and data protection. (CAT-2 E1 2025-26, Q2)', m: 10, ans: String.raw`
<p><b>Design (2 marks)</b>: private data name, on, watts, energy; public switchOn(), switchOff(), run(hours), display(), getEnergy(). Energy in kWh = watts x hours / 1000, added only while ON.</p>
<p><b>Program (5 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Device {
    string name;          // encapsulated data: private by default
    bool on;
    double watts;         // power rating
    double energy;        // energy used so far, in kWh
public:
    void setup(string n, double w) { name = n; watts = w; on = false; energy = 0; }
    void switchOn()  { on = true; }
    void switchOff() { on = false; }
    void run(double hours) {                 // energy only counts while ON
        if (on) energy += watts * hours / 1000;
    }
    void display() {
        cout &lt;&lt; name &lt;&lt; "\t" &lt;&lt; (on ? "ON " : "OFF") &lt;&lt; "\t" &lt;&lt; energy &lt;&lt; " kWh" &lt;&lt; endl;
    }
    double getEnergy() { return energy; }
};

int main() {
    Device d[3];                              // multiple objects
    d[0].setup("Light", 60);
    d[1].setup("Fan", 75);
    d[2].setup("AC", 1500);

    d[0].switchOn(); d[0].run(5);             // 60 W x 5 h  = 0.3 kWh
    d[1].switchOn(); d[1].run(8); d[1].switchOff();   // 75 W x 8 h = 0.6 kWh
    d[2].run(3);                              // AC is OFF: nothing counted
    d[2].switchOn(); d[2].run(2);             // 1500 W x 2 h = 3 kWh

    double total = 0;
    cout &lt;&lt; "Device\tStatus\tEnergy" &lt;&lt; endl;
    for (int i = 0; i &lt; 3; i++) { d[i].display(); total += d[i].getEnergy(); }
    cout &lt;&lt; "Total energy = " &lt;&lt; total &lt;&lt; " kWh" &lt;&lt; endl;
    return 0;
}</code></pre>
<p><b>Output</b>:</p>
<pre><code>Device	Status	Energy
Light	ON 	0.3 kWh
Fan	OFF	0.6 kWh
AC	ON 	3 kWh
Total energy = 3.9 kWh</code></pre>
<p><b>Explanation (3 marks)</b>: <i>Class and objects</i>: one class, three independent objects d[0..2]. <i>Encapsulation</i>: data and the functions that change it are in one unit. <i>Data hiding</i>: energy is private, so main cannot write d[2].energy = 0; it can only call run(). <i>Abstraction</i>: the user calls switchOn()/run() without knowing how energy is computed. <i>Modularity</i>: a new appliance is one more object; changing the energy formula touches only Device::run().</p>`},
    {q: 'Distinguish between object-based and object-oriented programming languages with examples. List any four advantages and four applications of OOP.', m: 5, ans: String.raw`
<p><b>Object-based</b> (1.5 marks): supports encapsulation and object identity but not inheritance or polymorphism. Example: Ada (classic). Object-based = encapsulation + object identity.</p>
<p><b>Object-oriented</b> (1.5 marks): all object-based features plus inheritance and polymorphism (and message communication). Examples: C++, Java, C#, Smalltalk, Eiffel. Object-oriented = object-based + inheritance + polymorphism.</p>
<p><b>Advantages</b> (1 mark, any four): inheritance removes redundant code; data hiding gives security; multiple objects coexist; work partitions easily by objects; easy upgrade from small to large systems; code reuse.</p>
<p><b>Applications</b> (1 mark, any four): real-time systems, simulation and modelling, object-oriented databases, AI and expert systems, neural networks and parallel programming, CAD/CAM/CIM, office automation, hypertext/hypermedia.</p>`},
    {q: 'What are nested classes and container classes? Write a program in which a class Member contains an object of class Date (date of birth) and a nested class, and display a member\'s details. Can Member access the private data of Date? Justify.', m: 10, ans: String.raw`
<p><b>Definitions (3 marks)</b>: a nested class is declared inside another class and its name is in the outer class's scope (Outer::Inner). A container class holds an object of another (contained) class as a data member, a HAS-A relationship.</p>
<p><b>Program (5 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Date {                        // contained class
    int d, m, y;
public:
    void set(int dd, int mm, int yy) { d = dd; m = mm; y = yy; }
    void show() { cout &lt;&lt; d &lt;&lt; "/" &lt;&lt; m &lt;&lt; "/" &lt;&lt; y; }
};

class Member {                      // container class: HAS-A Date
    string name;
    Date dob;                       // object of another class as a data member
    class Card {                    // nested class: declared inside Member
    public:
        int number;
    } card;
public:
    void set(string n, int dd, int mm, int yy, int c) {
        name = n;
        dob.set(dd, mm, yy);        // Member can use only Date's PUBLIC members
        card.number = c;
    }
    void show() {
        cout &lt;&lt; name &lt;&lt; ", born ";
        dob.show();
        cout &lt;&lt; ", card no. " &lt;&lt; card.number &lt;&lt; endl;
    }
};

int main() {
    Member m1;
    m1.set("Kavya", 14, 8, 2007, 2041);
    m1.show();
    cout &lt;&lt; "sizeof(Date) = " &lt;&lt; sizeof(Date) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Kavya, born 14/8/2007, card no. 2041
sizeof(Date) = 12</code></pre>
<p><b>Access (2 marks)</b>: No. Containment gives no special rights: Member's functions use only Date's public functions (dob.set, dob.show). Access to Date's private members would need friendship (lesson m3-6).</p>`},
    {q: 'Find the errors in the following program, give the compiler messages you expect, and rewrite it correctly.<pre><code>#include &lt;iostream&gt;\nusing namespace std;\nclass Student {\n    int roll;\npublic:\n    void set(int r) { roll = r; }\n}\nvoid main() {\n    Student s;\n    s.roll = 101;\n    s.show();\n}</code></pre>', m: 5, ans: String.raw`
<ol><li>Missing semicolon after the class: <code>};</code></li>
<li><code>void main()</code> must be <code>int main()</code> returning 0 (g++: "'::main' must return 'int'").</li>
<li><code>s.roll = 101;</code>: roll is private by default in a class. g++ says:</li></ol>
<pre><code>prog.cpp:10:7: error: ‘int Student::roll’ is private within this context</code></pre>
<ol start="4"><li><code>s.show()</code>: Student has no member show; add one.</li></ol>
<p><b>Corrected program</b>:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Student {
    int roll;
public:
    void set(int r) { roll = r; }
    void show() { cout &lt;&lt; "Roll: " &lt;&lt; roll &lt;&lt; endl; }
};
int main() {
    Student s;
    s.set(101);
    s.show();          // prints Roll: 101
    return 0;
}</code></pre>`}
  ]
});

COURSE.lessons.push({
  id: 'm3-2',
  mod: 3,
  title: 'Access specifiers, member functions, :: and inline',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Access specifiers decide who may touch a member. The scope resolution operator :: lets you define member functions outside the class and reach hidden names. Inline functions remove the cost of small function calls.</p>

<h2>1. Access specifiers</h2>
<div class="tw"><table>
<tr><th class="l">Specifier</th><th class="l">Accessible from member functions and friends</th><th class="l">From derived classes</th><th class="l">From outside (main, other functions)</th></tr>
<tr><td class="l"><code>private</code> (default in class)</td><td class="g">Yes</td><td class="r">No</td><td class="r">No</td></tr>
<tr><td class="l"><code>protected</code></td><td class="g">Yes</td><td class="g">Yes</td><td class="r">No</td></tr>
<tr><td class="l"><code>public</code> (default in struct)</td><td class="g">Yes</td><td class="g">Yes</td><td class="g">Yes</td></tr>
</table></div>
<p>The usual design: data members <b>private</b>, the functions that form the interface <b>public</b>. Protected matters only with inheritance (Module 4). A specifier stays in force until the next one; a class may use each specifier several times in any order.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Account {
    double balance;                  // private
public:
    void setBalance(double b) { balance = b; }
};

int main() {
    Account a;
    a.balance = 5000;                // ERROR: balance is private
    return 0;
}</code></pre>
<p>Compiler message (g++):</p>
<pre><code>error: ‘double Account::balance’ is private within this context</code></pre>
<p>Access is checked at <b>compile time</b>, and it is per class, not per object: a member function of Account can read the private balance of <em>another</em> Account object passed to it.</p>

<svg viewBox="0 0 500 220" class="fig" role="img" aria-label="Three nested zones: the innermost zone of member functions and friends can see private, protected and public members; the middle zone of derived classes sees protected and public; the outer zone of main and other functions sees only public">
<rect x="10" y="10" width="480" height="200" rx="14" class="s-green f-green" stroke-width="2"/>
<text x="250" y="32" text-anchor="middle" font-size="13" class="t-green">Outside world: main(), other functions, other classes</text>
<text x="250" y="50" text-anchor="middle" font-size="11" class="t-mute">sees public only</text>
<rect x="50" y="62" width="400" height="138" rx="12" class="s-amber f-amber" stroke-width="2"/>
<text x="250" y="82" text-anchor="middle" font-size="13" class="t-amber">Derived classes (Module 4)</text>
<text x="250" y="98" text-anchor="middle" font-size="11" class="t-mute">see protected + public</text>
<rect x="100" y="110" width="300" height="80" rx="10" class="s-red f-red" stroke-width="2"/>
<text x="250" y="133" text-anchor="middle" font-size="13" class="t-red">Member functions and friends</text>
<text x="250" y="152" text-anchor="middle" font-size="11" class="t-mute">see private + protected + public</text>
<text x="250" y="176" text-anchor="middle" font-size="12" fill="currentColor">private data lives here</text>
</svg>
<div class="wex"><p class="lab">Worked example A (from your class slides: data hiding)</p>
<p class="q">The slide class part keeps model number, part number and cost private and offers setpart() and showpart(). Write it and give the output for p1.setpart(1996, 23, 1250.55) and p2.setpart(2000, 234, 4580).</p>
<p class="sol">Solution</p>
<ol><li>Data hiding: modelnum, partnum and cost are under private, so main can reach them only through setpart() and showpart().</li>
<li>cout prints a float with up to 6 significant digits and no trailing zeros: 1250.55 and 4580.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class part {                      // data hiding: data is private
private:
    int modelnum;
    int partnum;
    float cost;
public:
    void setpart(int mn, int pn, float c) {
        modelnum = mn;
        partnum = pn;
        cost = c;
    }
    void showpart() {
        cout &lt;&lt; "Model: " &lt;&lt; modelnum &lt;&lt; endl;
        cout &lt;&lt; "Number: " &lt;&lt; partnum &lt;&lt; endl;
        cout &lt;&lt; "Cost: " &lt;&lt; cost &lt;&lt; endl;
    }
};

int main() {
    part p1, p2;
    p1.setpart(1996, 23, 1250.55);
    p2.setpart(2000, 234, 4580);
    p1.showpart();
    p2.showpart();
    return 0;
}</code></pre>
<pre><code>Model: 1996
Number: 23
Cost: 1250.55
Model: 2000
Number: 234
Cost: 4580</code></pre>
<p class="ans">Answer: as shown (int main replaces the slide's void main and getch).</p></div>
<div class="wex"><p class="lab">Worked example B: access is per class, not per object</p>
<p class="q">Can Account::transferTo() change the private balance of a different Account object? Trace the program.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Account {
    int number;
    double balance;
public:
    void open(int n, double b) { number = n; balance = b; }
    // a member function may read the PRIVATE data of ANOTHER Account object
    bool richerThan(Account other) { return balance &gt; other.balance; }
    void transferTo(Account &amp;other, double amt) {
        if (amt &gt; balance) { cout &lt;&lt; "Transfer of " &lt;&lt; amt &lt;&lt; " refused" &lt;&lt; endl; return; }
        balance -= amt;
        other.balance += amt;            // private member of the other object
    }
    void show() { cout &lt;&lt; "A/c " &lt;&lt; number &lt;&lt; ": " &lt;&lt; balance &lt;&lt; endl; }
};

int main() {
    Account a, b;
    a.open(101, 5000);
    b.open(102, 1200);
    cout &lt;&lt; "a richer than b? " &lt;&lt; a.richerThan(b) &lt;&lt; endl;
    a.transferTo(b, 2000);
    a.transferTo(b, 9000);
    a.show();
    b.show();
    cout &lt;&lt; "a richer than b? " &lt;&lt; a.richerThan(b) &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>a = 5000, b = 1200, so a.richerThan(b) is 1 (true).</li>
<li>transferTo(b, 2000): 2000 &lt;= 5000, so a = 3000 and b = 3200. The member function wrote other.balance, a private member of b: allowed, because the code belongs to class Account.</li>
<li>transferTo(b, 9000): 9000 &gt; 3000, refused.</li>
<li>Now 3000 &gt; 3200 is false: prints 0.</li></ol>
<pre><code>a richer than b? 1
Transfer of 9000 refused
A/c 101: 3000
A/c 102: 3200
a richer than b? 0</code></pre>
<p class="ans">Answer: yes. Private means "private to the class's code", not "private to one object".</p></div>
<h2>2. Defining member functions: inside or outside</h2>
<div class="box formula"><p class="t">Key idea</p>
<ul>
<li><b>Inside the class</b>: the body is written in the class. Such functions are automatically treated as <b>inline</b>.</li>
<li><b>Outside the class</b>: declare the prototype inside, then define it outside with the <b>scope resolution operator</b>:
<pre><code>return_type ClassName::functionName(parameters) { body }</code></pre>
The label <code>ClassName::</code> tells the compiler the function belongs to that class, so it may use the private members directly. Two classes may then have functions with the same name.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write a class Time with h and m private. set() validates and addMinutes() wraps past midnight; both are defined outside the class. show() is defined inside.</p>
<p class="sol">Solution</p>
<ol><li>Declare set and addMinutes inside; define them as void Time::set(...) and void Time::addMinutes(...).</li>
<li>For addMinutes convert to total minutes: 9*60 + 45 + 30 = 615; 615/60 = 10 h, 615 % 60 = 15 min.</li>
<li>Invalid input (25 h) is rejected and the time is set to 0:00.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Time {
private:
    int h, m;
public:
    void set(int hh, int mm);        // declared only (defined outside)
    void show() {                    // defined inside: implicitly inline
        cout &lt;&lt; h &lt;&lt; ":" &lt;&lt; (m &lt; 10 ? "0" : "") &lt;&lt; m &lt;&lt; endl;
    }
    void addMinutes(int x);
};

void Time::set(int hh, int mm) {     // :: says "set belongs to Time"
    if (hh &lt; 0 || hh &gt; 23 || mm &lt; 0 || mm &gt; 59) {
        cout &lt;&lt; "Invalid time, set to 0:00" &lt;&lt; endl;
        h = 0; m = 0;
    } else {
        h = hh; m = mm;
    }
}

void Time::addMinutes(int x) {
    int total = h * 60 + m + x;
    h = (total / 60) % 24;
    m = total % 60;
}

int main() {
    Time t;
    t.set(9, 45);
    t.show();
    t.addMinutes(30);
    t.show();
    t.set(25, 10);
    t.show();
    return 0;
}</code></pre>
<pre><code>9:45
10:15
Invalid time, set to 0:00
0:00</code></pre>
<p class="ans">Answer: 9:45, then 10:15, then the invalid message and 0:00.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: why does this not compile?</button><div hidden>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Time {
    int h;
public:
    void set(int hh);
};
void set(int hh) {      // Time:: forgotten
    h = hh;
}
int main() {
    Time t;
    t.set(5);
    return 0;
}</code></pre>
<pre><code>prog.cpp:9:5: error: ‘h’ was not declared in this scope; did you mean ‘hh’?</code></pre>
<p>Without <code>Time::</code> the definition creates a brand-new global function set(), unrelated to the class, so h is unknown inside it. Write <code>void Time::set(int hh)</code>. (Had it compiled, the linker would also complain that Time::set is never defined.)</p></div></div>
<h2>3. The scope resolution operator ::</h2>
<div class="box def"><p class="t">Uses of :: (learn the list)</p>
<ol>
<li>Define a member function outside its class: <code>void Time::set(int, int)</code>.</li>
<li>Reach a <b>global variable</b> hidden by a local one of the same name: <code>::x</code> (unary form).</li>
<li>Access <b>static members</b>: <code>Car::count</code>, <code>Car::getCount()</code> (lesson m3-5).</li>
<li>Name something inside a <b>namespace</b>: <code>std::cout</code>, <code>std::string</code>.</li>
<li>Pick a <b>base-class member</b> in inheritance or remove ambiguity: <code>obj.A::show()</code> (Module 4).</li>
<li>Name a nested class or enum: <code>Outer::Inner</code>.</li>
</ol></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict the output (global and local variables with the same name).</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int x = 100;                         // global x

int main() {
    int x = 10;                      // local x hides the global x
    cout &lt;&lt; "local x  = " &lt;&lt; x &lt;&lt; endl;
    cout &lt;&lt; "global x = " &lt;&lt; ::x &lt;&lt; endl;   // unary :: reaches the global
    {
        int x = 1;                   // inner block hides main's x
        cout &lt;&lt; "inner x  = " &lt;&lt; x &lt;&lt; ", global x = " &lt;&lt; ::x &lt;&lt; endl;
    }
    ::x = ::x + x;                   // 100 + 10
    cout &lt;&lt; "global x now = " &lt;&lt; ::x &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>Inside main, x means the local x = 10; ::x always means the global x = 100.</li>
<li>In the inner block x is 1, but ::x still skips every local and reaches the global.</li>
<li>After the block, x is main's x again: ::x = 100 + 10 = 110.</li></ol>
<pre><code>local x  = 10
global x = 100
inner x  = 1, global x = 100
global x now = 110</code></pre>
<p class="ans">Answer: as shown. Note: :: cannot reach main's x from inside the inner block; it only reaches global (file) scope.</p></div>

<svg viewBox="0 0 470 170" class="fig" role="img" aria-label="Scopes as nested boxes: global x equals 100 outside, main's x equals 10 inside, inner block x equals 1 innermost; the plain name x finds the nearest box while colon colon x jumps straight to the global box">
<rect x="10" y="10" width="450" height="150" rx="10" class="s-blue f-blue" stroke-width="2"/>
<text x="20" y="30" font-size="13" class="t-blue">global scope: int x = 100</text>
<rect x="40" y="42" width="400" height="108" rx="10" class="s-purple f-purple" stroke-width="2"/>
<text x="50" y="62" font-size="13" class="t-purple">main(): int x = 10</text>
<rect x="70" y="74" width="190" height="64" rx="8" class="s-amber f-amber" stroke-width="2"/>
<text x="80" y="94" font-size="13" class="t-amber">inner block: int x = 1</text>
<text x="80" y="114" font-size="12" fill="currentColor">x   gives 1 (nearest)</text>
<text x="80" y="130" font-size="12" fill="currentColor">::x gives 100</text>
<path d="M265 125 C 330 125, 360 40, 300 26" fill="none" class="s-red" stroke-width="2" stroke-dasharray="5 3"/>
<circle cx="300" cy="26" r="4" class="d-red"/>
<text x="330" y="110" font-size="12" class="t-red">::x skips every</text>
<text x="330" y="126" font-size="12" class="t-red">local scope</text>
</svg>
<p>Click through how the compiler resolves each name in worked example 2:</p>
<div class="steps">
<div class="st"><b>Line <code>cout &lt;&lt; x</code> in main:</b> search main's block first: found x = 10. Stop.</div>
<div class="st"><b><code>::x</code> anywhere:</b> unary :: means "start the search at global scope": x = 100.</div>
<div class="st"><b>Inside the inner block, <code>x</code>:</b> the inner block's own x = 1 hides main's x and the global x.</div>
<div class="st"><b>Inside the inner block, <code>::x</code>:</b> still 100. There is no syntax to reach main's hidden x from the inner block.</div>
<div class="st"><b><code>::x = ::x + x;</code> after the block:</b> 100 + 10 = 110 stored in the global. Output line 4: global x now = 110.</div>
</div>
<h2>4. Inline functions</h2>
<p>A normal function call costs time: arguments are copied, control jumps, the result returns. For a tiny function this overhead can be bigger than the work. An <b>inline</b> function asks the compiler to paste the body at the place of the call.</p>
<svg viewBox="0 0 500 170" class="fig" role="img" aria-label="Left: a normal call jumps from main to the function body and back. Right: an inline call has the body copied into main at each call site">
<text x="120" y="18" text-anchor="middle" font-size="13" class="t-blue">Normal call</text>
<rect x="20" y="28" width="90" height="120" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="65" y="50" text-anchor="middle" font-size="11" fill="currentColor">main()</text>
<text x="65" y="80" text-anchor="middle" font-size="11" fill="currentColor">sq(4)</text>
<text x="65" y="120" text-anchor="middle" font-size="11" fill="currentColor">sq(7)</text>
<rect x="150" y="60" width="90" height="50" rx="6" class="s-gray f-gray" stroke-width="2"/>
<text x="195" y="82" text-anchor="middle" font-size="11" fill="currentColor">sq body</text>
<text x="195" y="98" text-anchor="middle" font-size="11" fill="currentColor">(one copy)</text>
<path d="M95 76 L150 76" class="s-red" stroke-width="2"/><path d="M150 96 L95 116" class="s-red" stroke-width="2"/>
<text x="122" y="150" text-anchor="middle" font-size="10" class="t-red">jump + return each time</text>
<text x="380" y="18" text-anchor="middle" font-size="13" class="t-green">inline</text>
<rect x="300" y="28" width="170" height="120" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="385" y="50" text-anchor="middle" font-size="11" fill="currentColor">main()</text>
<rect x="315" y="62" width="140" height="28" rx="4" class="s-purple f-purple" stroke-width="1.5"/>
<text x="385" y="81" text-anchor="middle" font-size="11" class="t-purple">4 * 4 pasted here</text>
<rect x="315" y="104" width="140" height="28" rx="4" class="s-purple f-purple" stroke-width="1.5"/>
<text x="385" y="123" text-anchor="middle" font-size="11" class="t-purple">7 * 7 pasted here</text>
<text x="385" y="162" text-anchor="middle" font-size="10" class="t-mute">no jump, but code grows</text>
</svg>
<div class="box formula"><p class="t">Key idea</p>
<pre><code>inline return_type name(parameters) { body }</code></pre>
<ul>
<li><code>inline</code> is a <b>request</b>, not a command. The compiler may ignore it, typically when the function contains loops, switch or goto, is recursive, has static variables, or is large.</li>
<li>Functions defined inside a class body are inline automatically.</li>
<li>Advantages: no call overhead, faster for small functions, type-checked (unlike macros).</li>
<li>Disadvantages: larger executable (code bloat) if the function is big or called in many places; every change requires recompiling all callers.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Why do SQ(2+3) and square(2+3) give different answers?</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

#define SQ(a) a * a                  // macro: plain text substitution

inline int square(int a) { return a * a; }   // inline function

int main() {
    cout &lt;&lt; "SQ(2+3)     = " &lt;&lt; SQ(2 + 3) &lt;&lt; endl;      // becomes 2+3*2+3
    cout &lt;&lt; "square(2+3) = " &lt;&lt; square(2 + 3) &lt;&lt; endl;  // argument evaluated first
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>A macro is text replacement by the preprocessor: SQ(2 + 3) becomes 2 + 3 * 2 + 3 = 2 + 6 + 3 = 11.</li>
<li>An inline function is a real function: the argument 2+3 is evaluated to 5 first, then 5*5 = 25.</li></ol>
<pre><code>SQ(2+3)     = 11
square(2+3) = 25</code></pre>
<p class="ans">Answer: 11 and 25. Inline functions are the safe replacement for function-like macros.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Make one member function inline outside the class and one inside, for a Circle of radius 3.</p>
<p class="sol">Solution</p>
<ol><li>Outside: write inline in front of the definition: inline double Circle::area() { ... }.</li>
<li>Area = 3.14159 x 9 = 28.2743; circumference = 2 x 3.14159 x 3 = 18.8495 (cout shows 6 significant digits).</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

const double PI = 3.14159;

class Circle {
    double r;
public:
    void setRadius(double x);
    double area();
    double circumference() { return 2 * PI * r; }   // implicitly inline
};

void Circle::setRadius(double x) { r = (x &gt;= 0) ? x : 0; }
inline double Circle::area() { return PI * r * r; }  // explicitly inline, outside

int main() {
    Circle c;
    c.setRadius(3);
    cout &lt;&lt; "Area = " &lt;&lt; c.area() &lt;&lt; endl;
    cout &lt;&lt; "Circumference = " &lt;&lt; c.circumference() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Area = 28.2743
Circumference = 18.8495</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: inline member functions)</p>
<p class="q">The slide class sample declares getdata() and display() as inline and defines them outside the class. Run it with input 42.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class sample {
    int x;
public:
    inline void getdata();          // inline requested in the declaration
    inline void display();
};

inline void sample::getdata() {     // defined outside with ::
    cout &lt;&lt; "enter a number" &lt;&lt; endl;
    cin &gt;&gt; x;
}
inline void sample::display() {
    cout &lt;&lt; "entered number is = " &lt;&lt; x &lt;&lt; endl;
}

int main() {
    sample ob;
    ob.getdata();
    ob.display();
    return 0;
}</code></pre>
<p>Input <code>42</code>, output:</p>
<pre><code>enter a number
entered number is = 42</code></pre>
<p class="ans">Answer: as shown. Note the class definition must end with <code>};</code> (the slide omits the semicolon). Writing inline in either the declaration or the outside definition is enough.</p></div>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Macro (#define)</th><th class="l">Inline function</th><th class="l">Normal function</th></tr>
<tr><td class="l">Handled by</td><td class="l y">preprocessor (text)</td><td class="l g">compiler</td><td class="l g">compiler</td></tr>
<tr><td class="l">Type checking</td><td class="l r">none</td><td class="l g">yes</td><td class="l g">yes</td></tr>
<tr><td class="l">Argument evaluated</td><td class="l r">pasted as text, maybe many times</td><td class="l g">once</td><td class="l g">once</td></tr>
<tr><td class="l">Call overhead</td><td class="l g">none</td><td class="l g">none (if expanded)</td><td class="l r">jump + return</td></tr>
<tr><td class="l">Access to private members</td><td class="l r">no</td><td class="l g">yes, if a member</td><td class="l g">yes, if a member</td></tr>
<tr><td class="l">Code size</td><td class="l y">grows</td><td class="l y">grows</td><td class="l g">one copy</td></tr>
</table></div>
<div class="box exam"><p class="t">Asked in CAT-2 Mar 2026 (Chennai) Q4</p><p>"Define an inline member function displayStudent() that displays the student name and course name", together with a static counter. The full solution is in lesson m3-5.</p></div>
<div class="tool"><p class="tt">Access checker <span>choose where the member is declared and where the code that uses it sits</span></p>
<div class="row"><label>Member is declared <select data-x="sec"><option value="0">private</option><option value="1">protected</option><option value="2">public</option></select></label></div>
<div class="row"><label>Used from <select data-x="loc"><option value="mem">a member function of the same class</option><option value="other">a member function, on another object of the same class</option><option value="friend">a friend function of the class</option><option value="derived">a member function of a publicly derived class</option><option value="outside">main() or any other non-member function</option></select></label>
<button type="button" class="btn p" data-x="go">Check</button></div>
<div class="out" data-x="out">Pick a combination and press Check.</div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Defining a member outside without the class name: <code>void set(int h, int m) {...}</code> creates a separate global function that cannot see h and m.</li>
<li>Writing the return type after :: (<code>Time::void set</code>). The return type comes first.</li>
<li>Saying "inline always makes code faster". It is only a request, and large inline functions bloat the program.</li>
<li>Thinking :: can reach an enclosing local variable. Unary :: reaches only the global scope.</li>
<li>Expecting protected to behave differently from private outside the class: from main both are inaccessible.</li>
<li>Believing private data of one object is hidden from other objects of the same class. Access is per class: a member function may use other.balance.</li>
<li>Using a macro for something like MUL(a, b) a * b: MUL(2+1, 3+1) is 2+1*3+1 = 6, not 12.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>When a question says "with appropriate access specifiers", state the rule in one line: data members private (data hiding), interface functions public, members needed by derived classes protected. Examiners give a mark just for that sentence.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">private</div><div class="bk">Accessible only to the class's own member functions and its friends. Default in a class.</div></div>
<div class="flip"><div class="fr">protected</div><div class="bk">Like private for the outside world, but visible in derived classes.</div></div>
<div class="flip"><div class="fr">public</div><div class="bk">Accessible from anywhere. Default in a struct.</div></div>
<div class="flip"><div class="fr">Member defined outside</div><div class="bk">return_type ClassName::func(params) { ... } after declaring the prototype inside.</div></div>
<div class="flip"><div class="fr">Unary ::x</div><div class="bk">Reaches the global x even when a local x hides it. Cannot reach an enclosing local.</div></div>
<div class="flip"><div class="fr">inline</div><div class="bk">A request to paste the body at the call site. Ignored for loops, recursion, static locals, big bodies.</div></div>
<div class="flip"><div class="fr">Implicitly inline</div><div class="bk">Any member function whose body is written inside the class.</div></div>
<div class="flip"><div class="fr">Macro vs inline</div><div class="bk">Macro = text substitution, no type check (SQ(2+3) = 11). Inline = real function (25).</div></div>
</div>
`,
  quiz: [
    {q: "A member declared protected can be accessed from", o: ["anywhere", "member functions and derived classes only", "main only", "nowhere"], a: 1, w: "Protected is private to the outside world but visible in derived classes (and to friends)."},
    {q: "Which correctly defines show() of class Book outside the class?", o: ["void show::Book()", "Book::void show()", "void Book::show()", "void Book.show()"], a: 2, w: "Return type, then ClassName::functionName. show::Book reverses the names, Book::void puts the return type in the wrong place, and the dot is never used in a definition."},
    {q: "Global int x = 5; inside main, int x = 2; then x = ::x * x; The value of the local x becomes", o: ["4", "10", "25", "7"], a: 1, w: "::x is the global 5, x is the local 2, so 5 * 2 = 10 is stored in the local x. 4 or 25 would square one of them, and 7 adds instead of multiplying."},
    {q: "Member functions defined inside the class body are", o: ["static", "virtual", "implicitly inline", "friends"], a: 2, w: "The compiler treats in-class definitions as inline requests. Static, virtual and friend must be written explicitly; none is implied by defining the body in the class."},
    {q: "The compiler is most likely to ignore an inline request for a function that", o: ["returns int", "contains a loop or is recursive", "has two parameters", "is a member function"], a: 1, w: "Loops, recursion, static variables, switch/goto and large bodies usually make the compiler ignore inline. Return type, parameter count and membership have no effect on inlining."},
    {q: "With #define CUBE(a) a*a*a, the value of CUBE(1+1) is", o: ["8", "4", "6", "3"], a: 1, w: "It expands to 1+1*1+1*1+1 = 1+1+1+1 = 4. An inline function would give 8. 6 and 3 come from wrong expansions."},
    {q: "Access specifiers are checked", o: ["at run time", "at compile time", "by the linker", "only in debug mode"], a: 1, w: "Accessing a private member from outside is a compile-time error. The linker only joins compiled pieces, and nothing is checked at run time or only in debug builds."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
int a = 10;
void f() {
    int a = 20;
    cout &lt;&lt; a + ::a &lt;&lt; " ";
}
int main() {
    int a = 30;
    f();
    ::a = ::a + 5;
    cout &lt;&lt; ::a - a &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["30 -15", "50 -20", "30 -20", "40 -15"], a: 0, w: "In f(), a is the local 20 and ::a the global 10: 30. Back in main, ::a becomes 15 and a is main's 30: 15 - 30 = -15. 50 would wrongly use main's a inside f; -20 forgets the +5."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
#define MUL(a, b) a * b
inline int mul(int a, int b) { return a * b; }
int main() {
    cout &lt;&lt; MUL(2 + 1, 3 + 1) &lt;&lt; " " &lt;&lt; mul(2 + 1, 3 + 1) &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["6 12", "12 12", "12 6", "6 6"], a: 0, w: "The macro pastes text: 2 + 1 * 3 + 1 = 6. The inline function evaluates 3 and 4 first, giving 12."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class T {
public:
    int a;
private:
    int b;
public:
    void set() { a = 4; b = 6; }
    int get() { return a * b; }
};
int main() {
    T t;
    t.set();
    t.a = 5;
    cout &lt;&lt; t.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["30", "24", "compile error", "20"], a: 0, w: "Specifiers can repeat; a is public, so t.a = 5 is legal and overwrites 4. b stays 6: 5 * 6 = 30. 24 ignores the reassignment; there is no error because b is never touched from main."},
    {q: String.raw`What happens when this is compiled?<pre><code>#include &lt;iostream&gt;
using namespace std;
class Shape {
protected:
    int sides;
public:
    void set(int s) { sides = s; }
};
int main() {
    Shape s;
    s.set(3);
    cout &lt;&lt; s.sides &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["prints 3", "compile error: sides is protected within this context", "prints garbage", "runtime error"], a: 1, w: "From main a protected member is as inaccessible as a private one. Protected opens access only to derived classes (and friends)."},
    {q: "A member function of class Account receives another Account object other. Can it read other.balance (private)?", o: ["No, private data belongs to one object", "Yes, access control is per class", "Only if other is passed by reference", "Only if balance is static"], a: 1, w: "Access rules are checked per class: any Account member function may use the private members of any Account object, however it is passed."},
    {q: "Which is NOT a use of the scope resolution operator?", o: ["Defining a member function outside the class", "Reaching a global variable hidden by a local", "Accessing a member through a pointer to an object", "Calling a static member function with the class name"], a: 2, w: "Access through a pointer uses ->. The other three are standard uses of :: (definition outside, unary ::x, Class::staticFn())."},
    {q: "In your slides' class sample, getdata() is declared inline inside the class and defined outside as inline void sample::getdata(). Which statement is true?", o: ["inline must appear in both places", "inline in either place is enough; the compiler may still ignore it", "functions defined outside can never be inline", "inline makes getdata static"], a: 1, w: "One inline keyword suffices, and it is only a request. Outside definitions can be inline; inline has nothing to do with static."},
    {q: "Which member function is a poor candidate for inline expansion?", o: ["int get() { return x; }", "void set(int v) { x = v; }", "a function containing a for loop over 1000 items", "bool empty() { return n == 0; }"], a: 2, w: "Loops make the body large relative to the call overhead, so compilers usually refuse to expand them; one-line getters and setters are ideal inline candidates."}
  ],
  exam: [
    {q: 'Explain the different uses of the scope resolution operator in C++ with code fragments. Write a program that uses :: both to define member functions outside a class and to access a global variable.', m: 10, ans: String.raw`
<p>List the uses: (1) defining members outside the class; (2) unary :: for a global variable hidden by a local; (3) static data members and static functions (Class::member); (4) namespace members (std::cout); (5) base-class member selection and ambiguity resolution in inheritance (obj.Base::f()); (6) nested types.</p>
<p>Program part 1 (global variable):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int x = 100;                         // global x

int main() {
    int x = 10;                      // local x hides the global x
    cout &lt;&lt; "local x  = " &lt;&lt; x &lt;&lt; endl;
    cout &lt;&lt; "global x = " &lt;&lt; ::x &lt;&lt; endl;   // unary :: reaches the global
    {
        int x = 1;                   // inner block hides main's x
        cout &lt;&lt; "inner x  = " &lt;&lt; x &lt;&lt; ", global x = " &lt;&lt; ::x &lt;&lt; endl;
    }
    ::x = ::x + x;                   // 100 + 10
    cout &lt;&lt; "global x now = " &lt;&lt; ::x &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>local x  = 10
global x = 100
inner x  = 1, global x = 100
global x now = 110</code></pre>
<p>Program part 2 (members outside the class) is the Time class of worked example 1:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Time {
private:
    int h, m;
public:
    void set(int hh, int mm);        // declared only (defined outside)
    void show() {                    // defined inside: implicitly inline
        cout &lt;&lt; h &lt;&lt; ":" &lt;&lt; (m &lt; 10 ? "0" : "") &lt;&lt; m &lt;&lt; endl;
    }
    void addMinutes(int x);
};

void Time::set(int hh, int mm) {     // :: says "set belongs to Time"
    if (hh &lt; 0 || hh &gt; 23 || mm &lt; 0 || mm &gt; 59) {
        cout &lt;&lt; "Invalid time, set to 0:00" &lt;&lt; endl;
        h = 0; m = 0;
    } else {
        h = hh; m = mm;
    }
}

void Time::addMinutes(int x) {
    int total = h * 60 + m + x;
    h = (total / 60) % 24;
    m = total % 60;
}

int main() {
    Time t;
    t.set(9, 45);
    t.show();
    t.addMinutes(30);
    t.show();
    t.set(25, 10);
    t.show();
    return 0;
}</code></pre>
<pre><code>9:45
10:15
Invalid time, set to 0:00
0:00</code></pre>`},
    {q: 'Define a class Temperature that keeps the Celsius value as a private member. Provide a set() function that rejects values below absolute zero (-273.15) and functions to convert to Fahrenheit and Kelvin, defined outside the class as inline functions. Test with 37, -40, -300 and 100.', m: 10, ans: String.raw`
<p>F = C x 9/5 + 32 and K = C + 273.15. set() returns false on invalid input so main can skip printing.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Temperature {
    double celsius;                      // hidden data
public:
    bool set(double c);                  // member functions declared here,
    double toFahrenheit();               // defined outside with ::
    double toKelvin();
    double get() { return celsius; }     // defined inside: inline
};

bool Temperature::set(double c) {
    if (c &lt; -273.15) {                   // below absolute zero is impossible
        cout &lt;&lt; c &lt;&lt; " C rejected" &lt;&lt; endl;
        return false;
    }
    celsius = c;
    return true;
}

inline double Temperature::toFahrenheit() { return celsius * 9 / 5 + 32; }
inline double Temperature::toKelvin() { return celsius + 273.15; }

int main() {
    Temperature t;
    double readings[] = {37, -40, -300, 100};
    for (double r : readings) {
        if (t.set(r))
            cout &lt;&lt; t.get() &lt;&lt; " C = " &lt;&lt; t.toFahrenheit() &lt;&lt; " F = " &lt;&lt; t.toKelvin() &lt;&lt; " K" &lt;&lt; endl;
    }
    return 0;
}</code></pre>
<pre><code>37 C = 98.6 F = 310.15 K
-40 C = -40 F = 233.15 K
-300 C rejected
100 C = 212 F = 373.15 K</code></pre>
<p>Check: 37 x 1.8 + 32 = 98.6; -40 x 1.8 + 32 = -40 (the two scales meet at -40); 100 C = 212 F = 373.15 K.</p>`},
    {q: 'What is an inline function? State its advantages and disadvantages, the situations where the compiler may not expand it, and compare it with a macro.', m: 6, ans: String.raw`
<p><b>Definition</b>: a function whose body the compiler substitutes at each call site instead of performing a call, requested with the keyword inline (or by defining a member function inside its class).</p>
<p><b>Advantages</b>: removes call/return overhead, faster for small functions, type-safe, arguments evaluated once.</p>
<p><b>Disadvantages</b>: larger executable when the function is big or called often; changes force recompilation; too many inline functions can hurt instruction-cache performance.</p>
<p><b>Not expanded when</b>: the function has a loop, switch or goto; is recursive; contains static variables; is too large; its address is taken (an out-of-line copy is then also kept). inline is only a request.</p>
<p><b>vs macro</b>: a macro is text substitution by the preprocessor, with no type checking and with surprising results such as SQ(2+3) = 11; an inline function is a real function, type checked, evaluates its argument first (square(2+3) = 25), and can access class members.</p>`},
    {q: 'Explain the three access specifiers of C++ with a single program. Show which statements in main compile and which give errors, and state the compiler message for each error.', m: 6, ans: String.raw`
<p><b>Rules (2 marks)</b>: private: only member functions and friends (default in class); protected: also derived classes; public: everyone (default in struct). Access is checked at compile time and is per class.</p>
<p><b>Program (2 marks)</b>:</p>
<pre><code>class Shape {
    int id;              // private (default)
protected:
    int sides;
public:
    string name;
    void set(int i, int s, string n) { id = i; sides = s; name = n; }  // OK: member
};
int main() {
    Shape s;
    s.set(1, 3, "triangle");   // OK: public function
    s.name = "tri";            // OK: public data
    s.sides = 4;               // ERROR
    s.id = 7;                  // ERROR
}</code></pre>
<p><b>Errors (2 marks)</b>: g++ reports "'int Shape::sides' is protected within this context" and "'int Shape::id' is private within this context". The full table: private Yes/No/No, protected Yes/Yes/No, public Yes/Yes/Yes for (member and friends / derived / outside).</p>`},
    {q: 'Define a class Product with private data id, name, price and quantity. Declare read(), total() and display() inside the class and define them outside using the scope resolution operator, making total() inline. Read 3 products and print a table with each product\'s total and the grand total.', m: 10, ans: String.raw`
<p><b>Class with :: definitions (6 marks)</b>, <b>main and output (4 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Product {
    int id;
    string name;
    double price;
    int qty;
public:
    void read();
    double total();                 // inline, defined outside
    void display();
};

void Product::read() {
    cin &gt;&gt; id &gt;&gt; name &gt;&gt; price &gt;&gt; qty;
}
inline double Product::total() { return price * qty; }
void Product::display() {
    cout &lt;&lt; id &lt;&lt; "\t" &lt;&lt; name &lt;&lt; "\t" &lt;&lt; price &lt;&lt; "\t" &lt;&lt; qty &lt;&lt; "\t" &lt;&lt; total() &lt;&lt; endl;
}

int main() {
    Product p[3];
    double grand = 0;
    for (int i = 0; i &lt; 3; i++) p[i].read();
    cout &lt;&lt; "ID\tName\tPrice\tQty\tTotal" &lt;&lt; endl;
    for (int i = 0; i &lt; 3; i++) {
        p[i].display();
        grand += p[i].total();
    }
    cout &lt;&lt; "Grand total = " &lt;&lt; grand &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>1 Pen 12.5 10
2 Notebook 45 4
3 Bag 799 1</code></pre>
<p>Output:</p>
<pre><code>ID	Name	Price	Qty	Total
1	Pen	12.5	10	125
2	Notebook	45	4	180
3	Bag	799	1	799
Grand total = 1104</code></pre>
<p>Check: 12.5 x 10 = 125, 45 x 4 = 180, 799 x 1 = 799; 125 + 180 + 799 = 1104.</p>`},
    {q: String.raw`Predict the output of the following program and explain each line.<pre><code>#include &lt;iostream&gt;
using namespace std;
int a = 10;
void f() {
    int a = 20;
    cout &lt;&lt; a + ::a &lt;&lt; " ";
}
int main() {
    int a = 30;
    f();
    ::a = ::a + 5;
    cout &lt;&lt; ::a - a &lt;&lt; endl;
    return 0;
}</code></pre>`, m: 4, ans: String.raw`
<pre><code>30 -15</code></pre>
<p>f() is called first: inside f, a is f's local 20 and ::a is the global 10, so it prints 30 (2 marks). Back in main, ::a = 10 + 5 = 15 and a is main's local 30, so 15 - 30 = -15 (2 marks). main's a is never visible inside f: scope is lexical.</p>`},
    {q: 'Why is data hiding needed? Using a BankAccount example, show the problem when balance is public and how a private balance with a validating member function solves it.', m: 5, ans: String.raw`
<p><b>Need (1 mark)</b>: to stop outside code from putting an object into an invalid state and to allow the implementation to change without breaking users.</p>
<p><b>Problem (2 marks)</b>: with <code>public: double balance;</code> any code can write <code>acc.balance = -50000;</code> and the class cannot prevent it.</p>
<p><b>Solution (2 marks)</b>:</p>
<pre><code>class BankAccount {
    double balance;                         // hidden
public:
    void open(double b) { balance = (b &gt;= 0) ? b : 0; }
    bool withdraw(double amt) {
        if (amt &lt;= 0 || amt &gt; balance) return false;   // rule enforced in one place
        balance -= amt;
        return true;
    }
    double getBalance() { return balance; }
};</code></pre>
<p>Now <code>acc.balance = -50000;</code> is a compile error ("is private within this context"), and every change passes through withdraw(), which enforces the rules.</p>`}
  ],
  init: function (root) {
    var sec = root.querySelector('[data-x="sec"]'), loc = root.querySelector('[data-x="loc"]'),
        go = root.querySelector('[data-x="go"]'), out = root.querySelector('[data-x="out"]');
    if (!sec || !loc || !go || !out) return;
    var names = ['private', 'protected', 'public'];
    var why = {
      mem: 'code of the class itself can use every member.',
      other: 'access is checked per class, not per object, so another object of the same class is fine.',
      friend: 'a friend is granted the same access as a member function.',
      derived: 'a derived class sees the protected and public members it inherited, never the private ones.',
      outside: 'outside code sees only the public interface.'
    };
    function check() {
      var s = +sec.value, l = loc.value, ok;
      if (s === 2) ok = true;
      else if (l === 'mem' || l === 'other' || l === 'friend') ok = true;
      else if (l === 'derived') ok = (s === 1);
      else ok = false;
      out.textContent = (ok ? 'Compiles: ' : 'Compile error ("int X::m is ' + names[s] + ' within this context"): ') + why[l];
    }
    go.addEventListener('click', check);
    sec.addEventListener('change', check);
    loc.addEventListener('change', check);
  }
});

COURSE.lessons.push({
  id: 'm3-3',
  mod: 3,
  title: 'Constructors and destructors',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A constructor initialises an object automatically when it is created; a destructor cleans up automatically when it dies. Predicting the order of these calls is a favourite CAT-2 question.</p>

<h2>1. Constructor</h2>
<div class="box def"><p class="t">Definition (slides): a constructor is a special member function for automatic initialization of an object</p>
<ul>
<li>Same name as the class; <b>no return type</b>, not even void.</li>
<li>Called automatically when an object is created (once per object).</li>
<li>Should be public (otherwise objects cannot be created from outside).</li>
<li>Can be overloaded and can have default arguments.</li>
<li>Cannot be virtual, static, const or inherited; its address cannot be taken.</li>
<li>If you write no constructor, the compiler supplies a default one (and a copy constructor). Once you write <em>any</em> constructor, the free default constructor is no longer generated.</li>
</ul></div>
<div class="box danger"><p class="t">Slide check</p><p>Your slides say a constructor "should have public or protected access". Protected constructors are allowed, but then objects can be created only by derived classes, friends or members, never from main. For exam programs, make constructors <b>public</b>.</p></div>
<svg viewBox="0 0 540 170" class="fig" role="img" aria-label="Tree: constructor branches into default, parameterized, copy, default arguments, dynamic and overloaded constructors">
<rect x="210" y="8" width="120" height="34" rx="8" class="s-acc f-acc" stroke-width="2"/>
<text x="270" y="30" text-anchor="middle" font-size="13" class="t-acc">Constructor</text>
<path d="M270 42 L50 92 M270 42 L140 92 M270 42 L230 92 M270 42 L320 92 M270 42 L410 92 M270 42 L495 92" class="s-gray" stroke-width="1.5" fill="none"/>
<rect x="8" y="92" width="84" height="56" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="50" y="114" text-anchor="middle" font-size="12" class="t-blue">Default</text>
<text x="50" y="134" text-anchor="middle" font-size="10" fill="currentColor">Point()</text>
<rect x="98" y="92" width="84" height="56" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="140" y="114" text-anchor="middle" font-size="12" class="t-green">Param.</text>
<text x="140" y="134" text-anchor="middle" font-size="10" fill="currentColor">Point(int,int)</text>
<rect x="188" y="92" width="84" height="56" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="230" y="114" text-anchor="middle" font-size="12" class="t-purple">Copy</text>
<text x="230" y="134" text-anchor="middle" font-size="10" fill="currentColor">Point(Point&amp;)</text>
<rect x="278" y="92" width="84" height="56" rx="6" class="s-teal f-teal" stroke-width="2"/>
<text x="320" y="114" text-anchor="middle" font-size="12" class="t-teal">Default args</text>
<text x="320" y="134" text-anchor="middle" font-size="10" fill="currentColor">A(int n, int b=0)</text>
<rect x="368" y="92" width="84" height="56" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="410" y="114" text-anchor="middle" font-size="12" class="t-amber">Dynamic</text>
<text x="410" y="134" text-anchor="middle" font-size="10" fill="currentColor">uses new</text>
<rect x="458" y="92" width="76" height="56" rx="6" class="s-pink f-pink" stroke-width="2"/>
<text x="496" y="114" text-anchor="middle" font-size="12" class="t-pink">Overloaded</text>
<text x="496" y="134" text-anchor="middle" font-size="10" fill="currentColor">many in 1 class</text>
<text x="270" y="166" text-anchor="middle" font-size="11" class="t-mute">your slides name the first three: default, parameterized, copy</text>
</svg>
<h3>Types of constructors</h3>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">Form</th><th class="l">Called by</th></tr>
<tr><td class="l">Default</td><td class="l"><code>Point()</code></td><td class="l"><code>Point p;</code> (no brackets! <code>Point p();</code> declares a function)</td></tr>
<tr><td class="l">Parameterized</td><td class="l"><code>Point(int a, int b)</code></td><td class="l"><code>Point p(3,4);</code> or <code>Point p = Point(3,4);</code></td></tr>
<tr><td class="l">Copy</td><td class="l"><code>Point(const Point &amp;p)</code></td><td class="l"><code>Point q(p);</code>, <code>Point q = p;</code>, passing by value</td></tr>
<tr><td class="l">With default arguments</td><td class="l"><code>Account(int n, double b = 0)</code></td><td class="l"><code>Account a(1);</code> or <code>Account a(1, 500);</code></td></tr>
<tr><td class="l">Dynamic</td><td class="l">allocates memory with <code>new</code> inside</td><td class="l">any of the above</td></tr>
<tr><td class="l">Overloaded</td><td class="l">several constructors in one class</td><td class="l">the one whose parameters match</td></tr>
</table></div>
<p><b>Why must the copy constructor take a reference?</b> If it took <code>Point p</code> by value, passing the argument would itself need a copy, which calls the copy constructor again, forever. The reference avoids the copy; <code>const</code> lets it accept const objects.</p>
<div class="wex"><p class="lab">Worked example 0 (from your class slides: Fibonacci with a constructor)</p>
<p class="q">The constructor sets f0 = 0, f1 = 1, fib = 1. Each increment() shifts the window. What does the loop print for i = 0 to 10?</p>
<pre><code>// generation of the Fibonacci series using a constructor (from your class slides)
#include &lt;iostream&gt;
using namespace std;

class test {
    unsigned long int f0, f1, fib;
public:
    test() {                  // constructor: sets the first state
        f0 = 0;
        f1 = 1;
        fib = f0 + f1;
    }
    void increment() {
        f0 = f1;
        f1 = fib;
        fib = f0 + f1;
    }
    void display() { cout &lt;&lt; fib &lt;&lt; '\t'; }
};

int main() {
    test t;                   // constructor runs here, automatically
    for (int i = 0; i &lt;= 10; i++) {
        t.display();
        t.increment();
    }
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Click through the first iterations:</p>
<div class="steps">
<div class="st"><b>Constructor:</b> f0 = 0, f1 = 1, fib = 0 + 1 = 1.</div>
<div class="st"><b>i = 0:</b> display prints <b>1</b>. increment: f0 = 1, f1 = 1, fib = 2.</div>
<div class="st"><b>i = 1:</b> prints <b>2</b>. increment: f0 = 1, f1 = 2, fib = 3.</div>
<div class="st"><b>i = 2:</b> prints <b>3</b>. increment: f0 = 2, f1 = 3, fib = 5.</div>
<div class="st"><b>i = 3 to 10:</b> 5, 8, 13, 21, 34, 55, 89, 144. Eleven numbers in all (i = 0..10). Note the series starts at 1, 2: the constructor's first fib already skips 0 and the first 1.</div>
</div>
<pre><code>1	2	3	5	8	13	21	34	55	89	144	</code></pre>
<p class="ans">Answer: 1 2 3 5 8 13 21 34 55 89 144 (tab separated). The slide version has void main, getch() inside the loop and a missing closing brace; the version above is corrected.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Predict the output: default, parameterized and copy constructors with a destructor.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Point {
    int x, y;
public:
    Point() {                                  // default constructor
        x = 0; y = 0;
        cout &lt;&lt; "Default ctor (0,0)" &lt;&lt; endl;
    }
    Point(int a, int b) {                      // parameterized constructor
        x = a; y = b;
        cout &lt;&lt; "Param ctor (" &lt;&lt; x &lt;&lt; "," &lt;&lt; y &lt;&lt; ")" &lt;&lt; endl;
    }
    Point(const Point &amp;p) {                    // copy constructor
        x = p.x; y = p.y;
        cout &lt;&lt; "Copy ctor (" &lt;&lt; x &lt;&lt; "," &lt;&lt; y &lt;&lt; ")" &lt;&lt; endl;
    }
    ~Point() {                                 // destructor
        cout &lt;&lt; "Dtor (" &lt;&lt; x &lt;&lt; "," &lt;&lt; y &lt;&lt; ")" &lt;&lt; endl;
    }
};

int main() {
    Point p1;              // default
    Point p2(3, 4);        // parameterized (implicit call)
    Point p3 = Point(5, 6);// parameterized (explicit call)
    Point p4(p2);          // copy
    Point p5 = p3;         // copy (this is initialization, not assignment)
    cout &lt;&lt; "--- end of main ---" &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>Objects are built in the order of their definitions: p1 (default), p2 (param 3,4), p3 (param 5,6), p4 (copy of p2), p5 (copy of p3).</li>
<li>Point p5 = p3; is initialization, so the copy constructor runs, not assignment.</li>
<li>At the closing brace of main, local objects are destroyed in <b>reverse</b> order: p5, p4, p3, p2, p1.</li></ol>
<pre><code>Default ctor (0,0)
Param ctor (3,4)
Param ctor (5,6)
Copy ctor (3,4)
Copy ctor (5,6)
--- end of main ---
Dtor (5,6)
Dtor (3,4)
Dtor (5,6)
Dtor (3,4)
Dtor (0,0)</code></pre>
<p class="ans">Answer: as shown. Reverse destruction is like a stack: last made, first destroyed.</p></div>

<h2>2. Constructor initializer list</h2>
<div class="box formula"><p class="t">Syntax to memorise</p>
<pre><code>ClassName(params) : member1(value1), member2(value2) { body }   // initializer list
ClassName::ClassName(ClassName &amp;p) { ... }                       // copy constructor (slides)
ClassName::~ClassName() { ... }                                   // destructor</code></pre></div>
<p>Members are initialised <b>before</b> the body runs. An initializer list is <b>required</b> for const data members, reference members, member objects without a default constructor, and base classes that need arguments (Module 4). Members are always initialised in the order they are <b>declared in the class</b>, not the order written in the list.</p>
<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Initialise a const id and a reference to an outside stock variable.</p>
<p class="sol">Solution</p>
<ol><li>id is const, stockRef is a reference: both must go in the initializer list; assigning them inside the body is an error.</li>
<li>sell(8) changes stockRef, which is the same variable as stock in main: 50 - 8 = 42.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Item {
    const int id;          // const member: must be initialized, cannot be assigned
    int &amp;stockRef;         // reference member: must be initialized
    double price;
public:
    Item(int i, int &amp;s, double p) : id(i), stockRef(s), price(p) { }
    void sell(int n) { stockRef -= n; }
    void show() {
        cout &lt;&lt; "Item " &lt;&lt; id &lt;&lt; ", price " &lt;&lt; price &lt;&lt; ", stock " &lt;&lt; stockRef &lt;&lt; endl;
    }
};

int main() {
    int stock = 50;
    Item pen(7, stock, 12.5);
    pen.sell(8);
    pen.show();
    cout &lt;&lt; "stock variable in main = " &lt;&lt; stock &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Item 7, price 12.5, stock 42
stock variable in main = 42</code></pre>
<p class="ans">Answer: both lines show 42.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Replace three overloaded constructors with one constructor that has default arguments.</p>
<p class="sol">Solution</p>
<ol><li>Default arguments must be the rightmost parameters: Account(int n, double b = 0.0, double r = 3.5).</li>
<li>Account a1(101) uses both defaults; a2 overrides the balance; a3 overrides both.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Account {
    int number;
    double balance;
    double rate;
public:
    // one constructor with default arguments replaces three overloads
    Account(int n, double b = 0.0, double r = 3.5) : number(n), balance(b), rate(r) { }
    void show() {
        cout &lt;&lt; "Acc " &lt;&lt; number &lt;&lt; ": balance " &lt;&lt; balance &lt;&lt; ", rate " &lt;&lt; rate &lt;&lt; "%" &lt;&lt; endl;
    }
};

int main() {
    Account a1(101);
    Account a2(102, 5000);
    Account a3(103, 8000, 4.25);
    a1.show();
    a2.show();
    a3.show();
    return 0;
}</code></pre>
<pre><code>Acc 101: balance 0, rate 3.5%
Acc 102: balance 5000, rate 3.5%
Acc 103: balance 8000, rate 4.25%</code></pre>
<p class="ans">Answer: as shown. Do not also write Account(int) as a separate constructor: the call Account a(101) would then be ambiguous.</p></div>

<h2>3. Destructor</h2>
<div class="box def"><p class="t">Definition (slides): a destructor is a function that automatically executes when an object is destroyed</p>
<ul>
<li>Name is the class name with a tilde: <code>~ClassName()</code>. No return type, <b>no arguments</b>, so it <b>cannot be overloaded</b>: exactly one per class.</li>
<li>Called automatically when the object goes out of scope, when <code>delete</code> is applied, or after main ends (for global and static objects).</li>
<li>Objects are destroyed in the <b>reverse order of construction</b>.</li>
<li>Used to release resources: memory from new, files, network connections.</li>
<li>Can be virtual (needed in polymorphic base classes, Module 4).</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Trace the order for a global object, locals, an inner block and a heap object.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Demo {
    string name;
public:
    Demo(string n) : name(n) { cout &lt;&lt; "Construct " &lt;&lt; name &lt;&lt; endl; }
    ~Demo() { cout &lt;&lt; "Destroy " &lt;&lt; name &lt;&lt; endl; }
};

Demo g("G (global)");

int main() {
    cout &lt;&lt; "main starts" &lt;&lt; endl;
    Demo a("A");
    {
        Demo b("B (inner block)");
        Demo c("C (inner block)");
        cout &lt;&lt; "inner block ends" &lt;&lt; endl;
    }
    Demo *p = new Demo("D (heap)");
    Demo e("E");
    delete p;
    cout &lt;&lt; "main ends" &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>The global G is constructed before main starts.</li>
<li>A is built; the inner block builds B then C and destroys them in reverse (C, B) at its closing brace.</li>
<li>D is built by new; it lives until delete, which happens after E is built.</li>
<li>When main returns, E then A are destroyed (reverse order); G dies last, after main.</li></ol>
<pre><code>Construct G (global)
main starts
Construct A
Construct B (inner block)
Construct C (inner block)
inner block ends
Destroy C (inner block)
Destroy B (inner block)
Construct D (heap)
Construct E
Destroy D (heap)
main ends
Destroy E
Destroy A
Destroy G (global)</code></pre>
<p class="ans">Answer: as shown. A heap object without delete would never print its destructor line (a memory leak).</p></div>

<div class="wex"><p class="lab">Worked example 4b (from your class slides: destructor)</p>
<p class="q">Three objects t1, t2, t3 of a class whose destructor prints "Object Destroyed". What is printed?</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class test {
public:
    int a, b;
    test() { a = 0; b = 0; }
    ~test() { cout &lt;&lt; "Object Destroyed" &lt;&lt; endl; }
};

int main() {
    test t1;
    test t2;
    test t3;
    cout &lt;&lt; "end of main" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>end of main
Object Destroyed
Object Destroyed
Object Destroyed</code></pre>
<p class="ans">Answer: three lines after "end of main", one per object, in the order t3, t2, t1 (the messages are identical, so add an id to see the order). The slide prints without endl, so its output runs together as Object DestroyedObject DestroyedObject Destroyed.</p></div>

<h3>Four ways of creating objects (CAT-2 D2 2025-26, Q4A)</h3>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="Timeline: the global object lives from before main to after main; the static local is built on the first call of f and lives until after main; non-static and const locals live only during each call of f">
<line x1="20" y1="180" x2="540" y2="180" stroke="currentColor" stroke-width="1.5"/>
<text x="60" y="196" text-anchor="middle" font-size="11" class="t-mute">before main</text>
<text x="200" y="196" text-anchor="middle" font-size="11" class="t-mute">f(1)</text>
<text x="330" y="196" text-anchor="middle" font-size="11" class="t-mute">f(2)</text>
<text x="480" y="196" text-anchor="middle" font-size="11" class="t-mute">after main</text>
<rect x="30" y="20" width="500" height="28" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="280" y="39" text-anchor="middle" font-size="12" class="t-blue">(i) global object g: built first, destroyed last</text>
<rect x="160" y="60" width="345" height="28" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="332" y="79" text-anchor="middle" font-size="12" class="t-purple">(ii) static local: built on first call only, dies after main</text>
<rect x="160" y="100" width="90" height="28" rx="6" class="s-green f-green" stroke-width="2"/>
<rect x="290" y="100" width="90" height="28" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="205" y="119" text-anchor="middle" font-size="11" class="t-green">(iii) local</text>
<text x="335" y="119" text-anchor="middle" font-size="11" class="t-green">(iii) local</text>
<rect x="175" y="138" width="75" height="28" rx="6" class="s-amber f-amber" stroke-width="2"/>
<rect x="305" y="138" width="75" height="28" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="212" y="157" text-anchor="middle" font-size="11" class="t-amber">(iv) const</text>
<text x="342" y="157" text-anchor="middle" font-size="11" class="t-amber">(iv) const</text>
</svg>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Obj {
    string name;
public:
    Obj(string n) : name(n) { cout &lt;&lt; "  ctor " &lt;&lt; name &lt;&lt; endl; }
    ~Obj() { cout &lt;&lt; "  dtor " &lt;&lt; name &lt;&lt; endl; }
    void show() const { cout &lt;&lt; "  using " &lt;&lt; name &lt;&lt; endl; }
};

Obj g("global");                       // (i) global object

void f(int call) {
    cout &lt;&lt; "f() call " &lt;&lt; call &lt;&lt; endl;
    static Obj s("static local");      // (ii) local static: built on first call only
    Obj n("non-static local");          // (iii) local non-static: every call
    const Obj c("const local");         // (iv) const object: only const functions
    c.show();
}

int main() {
    cout &lt;&lt; "main starts" &lt;&lt; endl;
    f(1);
    f(2);
    cout &lt;&lt; "main ends" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>  ctor global
main starts
f() call 1
  ctor static local
  ctor non-static local
  ctor const local
  using const local
  dtor const local
  dtor non-static local
f() call 2
  ctor non-static local
  ctor const local
  using const local
  dtor const local
  dtor non-static local
main ends
  dtor static local
  dtor global</code></pre>
<div class="tw"><table>
<tr><th class="l">Kind</th><th class="l">Constructor runs</th><th class="l">Destructor runs</th><th class="l">Lifetime</th><th class="l">Scope (visibility)</th></tr>
<tr><td class="l b">(i) Global</td><td class="l">before main starts</td><td class="l">after main ends (last)</td><td class="l">whole program</td><td class="l">whole file (and other files via extern)</td></tr>
<tr><td class="l p">(ii) Local static</td><td class="l">first time control reaches it, only once</td><td class="l">after main ends, before earlier-built globals</td><td class="l">from first call to program end</td><td class="l">only inside the function</td></tr>
<tr><td class="l g">(iii) Local non-static</td><td class="l">every time its definition is reached</td><td class="l">at the end of its block, reverse order</td><td class="l">one call / one block</td><td class="l">only inside the block</td></tr>
<tr><td class="l y">(iv) const object</td><td class="l">like any object of its kind (here a local)</td><td class="l">like any object of its kind</td><td class="l">same as (iii) here</td><td class="l">same; and only const member functions may be called</td></tr>
</table></div>
<div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26 (Q4A, 6 marks)</p><p>"Consider the 4 ways of creating C++ objects: (i) globally, (ii) locally as static, (iii) locally as non-static, and (iv) const object. Compare them based on the order of constructor and destructor invocations, lifetime, and scope." The program, output and table above are a full answer.</p></div>
<div class="tool"><p class="tt">Object lifetime stepper <span>predict the next line, then reveal it</span></p>
<div class="row"><select data-x="sc"><option value="order">Global, block and heap objects</option><option value="arr">Array of objects and new[]</option><option value="byval">Pass by value vs by reference</option><option value="types">Default, param and copy constructors</option></select>
<button class="btn" data-x="next">Reveal next line</button><button class="btn" data-x="all">Show all</button><button class="btn" data-x="reset">Reset</button></div>
<pre><code data-x="code"></code></pre>
<div class="out" data-x="out"></div>
</div>

<div class="box danger"><p class="t">Slide check: the copy constructor example</p>
<p>The slide's copy-constructor demo writes <code>test t2; t2 = t1;</code>. That is <b>assignment</b> to an already-built object: the default constructor builds t2, then the compiler's assignment operator copies the members. The copy constructor is <b>not</b> called. To call it, initialise: <code>test t2 = t1;</code> or <code>test t2(t1);</code>. Proof:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class test {
    int a, b;
public:
    test() { a = 2; b = 4; cout &lt;&lt; "default ctor" &lt;&lt; endl; }
    test(test &amp;p) {                       // copy constructor (slide form)
        a = p.a; b = p.b;
        cout &lt;&lt; "copy ctor" &lt;&lt; endl;
    }
    void display() { cout &lt;&lt; "a=" &lt;&lt; a &lt;&lt; " b=" &lt;&lt; b &lt;&lt; endl; }
};

int main() {
    test t1;            // default ctor
    test t2;            // default ctor again
    t2 = t1;            // ASSIGNMENT: copy ctor is NOT called
    t2.display();
    test t3 = t1;       // initialization: copy ctor
    test t4(t1);        // copy ctor
    t3.display();
    t4.display();
    return 0;
}</code></pre>
<pre><code>default ctor
default ctor
a=2 b=4
copy ctor
copy ctor
a=2 b=4
a=2 b=4</code></pre>
<p>Only t3 and t4 print "copy ctor".</p></div>
<h2>4. Copy constructor and pass-by-value</h2>
<p>The copy constructor runs when (1) an object is initialised from another (<code>Num b = a;</code>, <code>Num b(a);</code>), (2) an object is passed <b>by value</b> to a function, (3) an object is returned by value (compilers usually skip this copy; since C++17 it is guaranteed to be skipped when returning a temporary such as <code>return Num(5);</code>).</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Num {
    int v;
public:
    Num(int x) : v(x) { cout &lt;&lt; "ctor " &lt;&lt; v &lt;&lt; endl; }
    Num(const Num &amp;o) : v(o.v) { cout &lt;&lt; "copy " &lt;&lt; v &lt;&lt; endl; }
    ~Num() { cout &lt;&lt; "dtor " &lt;&lt; v &lt;&lt; endl; }
    int get() const { return v; }
};

void byValue(Num n) { cout &lt;&lt; "in byValue: " &lt;&lt; n.get() &lt;&lt; endl; }
void byRef(const Num &amp;n) { cout &lt;&lt; "in byRef: " &lt;&lt; n.get() &lt;&lt; endl; }

int main() {
    Num a(5);
    byValue(a);          // copy constructor runs; the copy dies when the function returns
    byRef(a);            // no copy
    cout &lt;&lt; "end" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>ctor 5
copy 5
in byValue: 5
dtor 5
in byRef: 5
end
dtor 5</code></pre>
<p>The copy made for byValue is destroyed when byValue returns, so "dtor 5" appears before "in byRef". The original a is destroyed at the end of main.</p>

<h2>5. Dynamic constructor</h2>
<p>A constructor that allocates memory with <code>new</code> is called a dynamic constructor. The destructor must free it with <code>delete[]</code>.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
using namespace std;

class Text {
    char *s;
    int len;
public:
    Text(const char *src) {                  // dynamic constructor: allocates with new
        len = strlen(src);
        s = new char[len + 1];
        strcpy(s, src);
        cout &lt;&lt; "Allocated " &lt;&lt; len + 1 &lt;&lt; " bytes for \"" &lt;&lt; s &lt;&lt; "\"" &lt;&lt; endl;
    }
    ~Text() {                                 // destructor releases the memory
        cout &lt;&lt; "Freeing \"" &lt;&lt; s &lt;&lt; "\"" &lt;&lt; endl;
        delete[] s;
    }
    void show() { cout &lt;&lt; s &lt;&lt; " (length " &lt;&lt; len &lt;&lt; ")" &lt;&lt; endl; }
};

int main() {
    Text t1("VIT");
    Text t2("Vellore");
    t1.show();
    t2.show();
    return 0;
}</code></pre>
<pre><code>Allocated 4 bytes for "VIT"
Allocated 8 bytes for "Vellore"
VIT (length 3)
Vellore (length 7)
Freeing "Vellore"
Freeing "VIT"</code></pre>
<p>If such a class is copied with the compiler-generated copy constructor, both objects point to the same memory and both destructors free it (a crash). Write your own copy constructor that allocates fresh memory (a <b>deep copy</b>), as in the exam answer below.</p>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing a return type (even void) on a constructor or destructor.</li>
<li><code>Point p();</code> does not create an object; it declares a function returning Point. Write <code>Point p;</code>.</li>
<li>Copy constructor parameter by value: <code>Point(Point p)</code> is illegal (infinite recursion).</li>
<li>Adding a parameterized constructor and then writing <code>Point p;</code> when there is no default constructor: compile error.</li>
<li>Destroying objects in creation order. It is always reverse order within a scope.</li>
<li>Forgetting that a static or global object dies after main, so its destructor message appears after "main ends".</li>
</ul></div>

<svg viewBox="0 0 520 190" class="fig" role="img" aria-label="Shallow copy: two objects whose pointers point to the same heap buffer, marked danger. Deep copy: each object points to its own buffer">
<text x="130" y="18" text-anchor="middle" font-size="13" class="t-red">Shallow copy (default)</text>
<rect x="20" y="30" width="90" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="65" y="55" text-anchor="middle" font-size="12" class="t-blue">s1.p</text>
<rect x="20" y="110" width="90" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="65" y="135" text-anchor="middle" font-size="12" class="t-blue">s2.p</text>
<rect x="160" y="70" width="90" height="40" rx="6" class="s-red f-red" stroke-width="2"/><text x="205" y="95" text-anchor="middle" font-size="12" class="t-red">"VIT\0"</text>
<path d="M110 50 L160 82" class="s-red" stroke-width="2"/><circle cx="160" cy="82" r="4" class="d-red"/>
<path d="M110 130 L160 100" class="s-red" stroke-width="2"/><circle cx="160" cy="100" r="4" class="d-red"/>
<text x="130" y="178" text-anchor="middle" font-size="11" class="t-red">both destructors delete[] it: crash</text>
<text x="390" y="18" text-anchor="middle" font-size="13" class="t-green">Deep copy (your copy ctor)</text>
<rect x="290" y="30" width="90" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="335" y="55" text-anchor="middle" font-size="12" class="t-blue">s1.p</text>
<rect x="290" y="110" width="90" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="335" y="135" text-anchor="middle" font-size="12" class="t-blue">s2.p</text>
<rect x="420" y="30" width="90" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="465" y="55" text-anchor="middle" font-size="12" class="t-green">"VIT\0"</text>
<rect x="420" y="110" width="90" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="465" y="135" text-anchor="middle" font-size="12" class="t-green">"VIT\0"</text>
<path d="M380 50 L420 50" class="s-green" stroke-width="2"/><circle cx="420" cy="50" r="4" class="d-green"/>
<path d="M380 130 L420 130" class="s-green" stroke-width="2"/><circle cx="420" cy="130" r="4" class="d-green"/>
<text x="400" y="178" text-anchor="middle" font-size="11" class="t-green">each object frees its own buffer</text>
</svg>
<div class="wex"><p class="lab">Worked example 6 (FAT D2 April 2026, Q5)</p>
<p class="q">A course registration system stores course ID, course name, number of credits and fee per credit. Write a class Course with a default constructor (default values), a parameterized constructor (user values) and a copy constructor. calculateFee() returns credits x fee per credit; applyDiscount() gives 10% off when credits are 4 or more; display() shows details, total fee and final fee. In main create one object with each constructor and display all.</p>
<p class="sol">Solution</p>
<ol><li>Three constructors overload the name Course; the compiler picks by the arguments: Course c1; / Course c2(id, name, cr, f); / Course c3(c2);.</li>
<li>Input BACSE104 SOOP 4 2500: total = 4 x 2500 = 10000; credits &gt;= 4 so final = 10000 - 1000 = 9000.</li>
<li>c4 (3 credits x 1500 = 4500) shows the no-discount case.</li>
<li>The copy constructor prints a line when c3 is made, proving it ran.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Course {
    string id, name;
    int credits;
    double feePerCredit;
public:
    Course() {                                    // default constructor
        id = "NA"; name = "Not assigned"; credits = 0; feePerCredit = 0;
    }
    Course(string i, string n, int c, double f) { // parameterized constructor
        id = i; name = n; credits = c; feePerCredit = f;
    }
    Course(const Course &amp;o) {                     // copy constructor
        id = o.id; name = o.name; credits = o.credits; feePerCredit = o.feePerCredit;
        cout &lt;&lt; "(copy constructor called for " &lt;&lt; id &lt;&lt; ")" &lt;&lt; endl;
    }
    double calculateFee() { return credits * feePerCredit; }
    double applyDiscount() {                      // 10% off if credits &gt;= 4
        double fee = calculateFee();
        if (credits &gt;= 4) fee = fee - 0.10 * fee;
        return fee;
    }
    void display() {
        cout &lt;&lt; id &lt;&lt; " | " &lt;&lt; name &lt;&lt; " | credits " &lt;&lt; credits
             &lt;&lt; " | fee/credit " &lt;&lt; feePerCredit &lt;&lt; endl;
        cout &lt;&lt; "   Total fee = " &lt;&lt; calculateFee()
             &lt;&lt; ", final fee = " &lt;&lt; applyDiscount() &lt;&lt; endl;
    }
};

int main() {
    string id, name;
    int cr;
    double f;
    cout &lt;&lt; "Enter course ID, name, credits, fee per credit: ";
    cin &gt;&gt; id &gt;&gt; name &gt;&gt; cr &gt;&gt; f;
    cout &lt;&lt; endl;

    Course c1;                      // default
    Course c2(id, name, cr, f);     // parameterized
    Course c3(c2);                  // copy
    Course c4("BMAT102", "Calculus", 3, 1500);

    c1.display();
    c2.display();
    c3.display();
    c4.display();
    return 0;
}</code></pre>
<p>Input: <code>BACSE104 SOOP 4 2500</code>. Output:</p>
<pre><code>Enter course ID, name, credits, fee per credit: 
(copy constructor called for BACSE104)
NA | Not assigned | credits 0 | fee/credit 0
   Total fee = 0, final fee = 0
BACSE104 | SOOP | credits 4 | fee/credit 2500
   Total fee = 10000, final fee = 9000
BACSE104 | SOOP | credits 4 | fee/credit 2500
   Total fee = 10000, final fee = 9000
BMAT102 | Calculus | credits 3 | fee/credit 1500
   Total fee = 4500, final fee = 4500</code></pre>
<p class="ans">Answer: as shown. Marks usually split: 3 constructors (4), fee and discount functions (3), main with three objects and output (3).</p></div>
<div class="box exam"><p class="t">Asked in FAT D2 April 2026 (Q5, 10 marks)</p><p>The Course class above. FAT D1 April 2026 Q5 (BankAccount with constructor and destructor) and CAT-2 E1 2025-26 Q3 (Book with default, parameterized and copy constructors, destructor and a static count) are solved in lesson m3-5.</p></div>
<h3>Try yourself</h3>
<p>In the array program in the stepper (option 2), which object is destroyed first when main ends, and why does "dtor 5" come before "dtor 4"?</p>
<details class="ans"><summary>Show answer</summary><p>arr[2] (id 3) is destroyed first at the end of main, because array elements are destroyed from the last index down. delete[] p also destroys its two heap objects in reverse order, so id 5 before id 4.</p></details>
<div class="reveal"><button type="button" class="btn">Try it first: why does Point p2; fail here?</button><div hidden>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Point {
    int x, y;
public:
    Point(int a, int b) { x = a; y = b; }
};
int main() {
    Point p1(3, 4);
    Point p2;
    return 0;
}</code></pre>
<pre><code>prog.cpp:10:11: error: no matching function for call to ‘Point::Point()’</code></pre>
<p>Once you write any constructor, the compiler stops generating the default one. Fix: add <code>Point() { x = y = 0; }</code>, or give defaults: <code>Point(int a = 0, int b = 0)</code>.</p></div></div>
<div class="cards">
<div class="card2 blue"><b>Constructor</b>Same name as class, no return type, may take arguments, can be overloaded, many per class, runs at creation.</div>
<div class="card2 red"><b>Destructor</b>~ClassName, no return type, no arguments, cannot be overloaded, exactly one per class, runs at destruction (reverse order).</div>
</div>
<div class="box tip"><p class="t">Exam tip</p><p>For any "predict the order" question, draw two columns, "built" and "destroyed", and process the program top to bottom: push each construction on a stack, pop at each closing brace or delete, and pop the globals/statics last. You will not miss a line.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Constructor rules</div><div class="bk">Class name, no return type, automatic at creation, overloadable, default args allowed, not virtual/static/inherited.</div></div>
<div class="flip"><div class="fr">Destructor rules</div><div class="bk">~ClassName(), no args, no return, one per class, called at end of scope or delete, reverse order.</div></div>
<div class="flip"><div class="fr">When is the copy constructor called?</div><div class="bk">T b = a; T b(a); passing by value; returning by value (often elided). NOT for b = a; (assignment).</div></div>
<div class="flip"><div class="fr">Why a reference in the copy ctor?</div><div class="bk">Pass by value would need a copy, which calls the copy ctor again: infinite recursion.</div></div>
<div class="flip"><div class="fr">Initializer list is required for</div><div class="bk">const members, reference members, member objects without default ctor, base classes needing arguments.</div></div>
<div class="flip"><div class="fr">Static local object</div><div class="bk">Constructed the first time control reaches it, destroyed after main ends.</div></div>
<div class="flip"><div class="fr">Dynamic constructor</div><div class="bk">Allocates with new; needs a destructor with delete[] and a deep-copy copy constructor.</div></div>
<div class="flip"><div class="fr">Point p();</div><div class="bk">Declares a function, not an object! Write Point p;</div></div>
</div>
`,
  quiz: [
    {q: "Which statement about constructors is FALSE?", o: ["They have the same name as the class", "They can be overloaded", "They return void", "They are called automatically"], a: 2, w: "Constructors have no return type at all, not even void. The other three statements are true: same name, overloadable, called automatically."},
    {q: "Three local objects x, y, z are created in that order in main. Their destructors run in the order", o: ["x, y, z", "z, y, x", "y, x, z", "unspecified"], a: 1, w: "Within a scope, destruction is the reverse of construction. The order is fully specified, never creation order or arbitrary."},
    {q: "Why is the copy constructor parameter a reference?", o: ["For speed only", "Passing by value would call the copy constructor recursively forever", "References are required for all constructors", "To allow overloading"], a: 1, w: "Pass by value needs a copy, which needs the copy constructor, and so on. Speed is a side benefit only; other constructors take parameters by value freely; overloading is unrelated."},
    {q: "Point q = p; (where p is an existing Point) calls", o: ["the assignment operator", "the default constructor", "the copy constructor", "no function"], a: 2, w: "This is initialization of a new object, so the copy constructor runs. Assignment happens only when the left object already exists; the default constructor is not involved."},
    {q: "How many destructors can a class have?", o: ["One", "Two", "As many as constructors", "None"], a: 0, w: "A destructor takes no arguments, so it cannot be overloaded: exactly one. A class can never have zero: if you write none, the compiler supplies one."},
    {q: "A function f(Num n) is called once with an existing object. How many extra constructor and destructor calls does the call cause?", o: ["None", "One copy constructor and one destructor", "One default constructor only", "Two copy constructors"], a: 1, w: "The parameter is a copy (copy constructor) and it is destroyed when f returns. A default constructor is never used for the copy, and only one copy is made."},
    {q: "A const data member must be initialised", o: ["inside the constructor body", "in the constructor initializer list", "in main", "it cannot be a member"], a: 1, w: "A const cannot be assigned, only initialised, and the initializer list initialises members before the body. Assigning in the body or in main is too late; const members are perfectly legal."},
    {q: "A global object's destructor runs", o: ["before main", "at the start of main", "after main finishes", "never"], a: 2, w: "Global and static objects are destroyed after main returns, in reverse order of construction."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class X {
    char c;
public:
    X(char ch) { c = ch; cout &lt;&lt; c; }
    ~X() { cout &lt;&lt; (char)(c - 32); }
};
int main() {
    X a('a');
    {
        X b('b');
        X c('c');
    }
    X d('d');
    return 0;
}</code></pre>`, o: ["abcCBdDA", "abcBCdAD", "abcCBdAD", "abcdDCBA"], a: 0, w: "c - 32 turns a lowercase letter into uppercase. b and c die at the inner brace in reverse (C then B). d is built next; at the end of main d dies before a (D then A). abcdDCBA wrongly keeps b and c alive till the end."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class N {
public:
    N() { cout &lt;&lt; "C"; }
    N(const N &amp;) { cout &lt;&lt; "K"; }
    ~N() { cout &lt;&lt; "D"; }
};
void byVal(N n) { cout &lt;&lt; "v"; }
void byRef(N &amp;n) { cout &lt;&lt; "r"; }
int main() {
    N a;
    byVal(a);
    byRef(a);
    cout &lt;&lt; "|";
    return 0;
}</code></pre>`, o: ["CKvDr|D", "CvrD|D", "CKvr|DD", "CKvDrD|"], a: 0, w: "Passing by value copy-constructs the parameter (K); it is destroyed when byVal returns (D). byRef makes no copy. a itself dies after the | is printed."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class Acc {
    int no;
    double bal;
public:
    Acc(int n = 1, double b = 100) { no = n; bal = b; }
    void show() { cout &lt;&lt; no &lt;&lt; ":" &lt;&lt; bal &lt;&lt; " "; }
};
int main() {
    Acc a, b(7), c(8, 250);
    a.show(); b.show(); c.show();
    cout &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["1:100 7:100 8:250", "0:0 7:0 8:250", "compile error: no default constructor", "1:100 7:250 8:250"], a: 0, w: "One constructor with default arguments serves all three: a uses both defaults, b(7) uses b = 100, c(8, 250) overrides both. It also acts as the default constructor, so there is no error."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class T {
    int id;
public:
    T(int i) : id(i) { cout &lt;&lt; "+" &lt;&lt; id; }
    ~T() { cout &lt;&lt; "-" &lt;&lt; id; }
};
T g(0);
int main() {
    T *p = new T(1);
    T a(2);
    delete p;
    T b(3);
    return 0;
}</code></pre>`, o: ["+0+1+2-1+3-3-2-0", "+0+1+2+3-3-2-1-0", "+1+2-1+3-3-2", "+0+1+2-1+3-2-3-0"], a: 0, w: "The global g is built first and destroyed last. delete p destroys 1 at that point (not at the end). Then b(3) is built; at the end of main b dies before a: -3-2, then the global -0."},
    {q: "In the slides, test t2; t2 = t1; is used to demonstrate the copy constructor. What actually runs for the line t2 = t1;?", o: ["the copy constructor", "the assignment operator", "the default constructor", "the destructor"], a: 1, w: "t2 already exists, so this is assignment. The copy constructor runs only when a new object is initialised from another: test t2 = t1; or test t2(t1);."},
    {q: "A class has only Point(int a, int b). Which declaration compiles?", o: ["Point p;", "Point p(3, 4);", "Point p[5];", "Point *p = new Point;"], a: 1, w: "Writing any constructor removes the implicit default one, so Point p;, an array without initialisers and new Point all need a default constructor. Only p(3, 4) matches."},
    {q: "The slide Fibonacci class sets f0 = 0, f1 = 1, fib = 1 in its constructor and the loop runs for i = 0..10 printing fib then calling increment(). The last number printed is", o: ["89", "144", "55", "233"], a: 1, w: "The printed series is 1 2 3 5 8 13 21 34 55 89 144: eleven values, the last being 144. 89 is the tenth, 233 would need a twelfth iteration."},
    {q: "Which statement about destructors is TRUE?", o: ["A class can have one destructor per constructor", "A destructor can take a parameter saying how to clean up", "A destructor cannot be overloaded because it takes no arguments", "A destructor must be called explicitly before main returns"], a: 2, w: "With no parameters there is nothing to overload on, so a class has exactly one destructor. It is called automatically; calling it by hand for a local object leads to double destruction."}
  ],
  exam: [
    {q: 'What is a constructor? Explain default, parameterized and copy constructors with a single program on a class Complex that also adds two complex numbers. Show the output, including the destructor calls.', m: 10, ans: String.raw`
<p><b>Constructor</b>: special member function with the class name and no return type, called automatically when an object is created, used to initialise it. Properties: public, can be overloaded, can have default arguments, not inherited, not virtual. <b>Default</b> takes no arguments; <b>parameterized</b> takes values; <b>copy</b> takes a const reference to an object of the same class and builds a duplicate.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Complex {
    double re, im;
public:
    Complex() : re(0), im(0) { cout &lt;&lt; "default ctor" &lt;&lt; endl; }
    Complex(double r, double i) : re(r), im(i) { cout &lt;&lt; "parameterized ctor" &lt;&lt; endl; }
    Complex(const Complex &amp;c) : re(c.re), im(c.im) { cout &lt;&lt; "copy ctor" &lt;&lt; endl; }
    ~Complex() { cout &lt;&lt; "destructor for " &lt;&lt; re &lt;&lt; (im &lt; 0 ? "" : "+") &lt;&lt; im &lt;&lt; "i" &lt;&lt; endl; }

    Complex add(const Complex &amp;c) const {          // returns a new object
        return Complex(re + c.re, im + c.im);
    }
    void show() const { cout &lt;&lt; re &lt;&lt; (im &lt; 0 ? "" : "+") &lt;&lt; im &lt;&lt; "i" &lt;&lt; endl; }
};

int main() {
    Complex c1(2, 3), c2(4, -5);
    Complex c3 = c1;                 // copy
    Complex c4;                      // default
    c1.show(); c2.show(); c3.show(); c4.show();
    Complex sum = c1.add(c2);        // C++17: returned object built directly in sum
    cout &lt;&lt; "Sum = "; sum.show();
    return 0;
}</code></pre>
<pre><code>parameterized ctor
parameterized ctor
copy ctor
default ctor
2+3i
4-5i
2+3i
0+0i
parameterized ctor
Sum = 6-2i
destructor for 6-2i
destructor for 0+0i
destructor for 2+3i
destructor for 4-5i
destructor for 2+3i</code></pre>
<p>Explanation: c1, c2 parameterized; c3 copy; c4 default. In add, Complex(re + c.re, im + c.im) builds the result directly in sum (C++17 guaranteed copy elision), so only one "parameterized ctor" line appears for it. Destruction is reverse: sum, c4, c3, c2, c1.</p>`},
    {q: 'With the help of a program, explain the order in which constructors and destructors are invoked for global objects, local objects, objects in an inner block, and objects created with new.', m: 10, ans: String.raw`
<p>Rules: global objects are constructed before main and destroyed after main; local objects are constructed when their definition is reached and destroyed at the end of their block in reverse order; a heap object is constructed by new and destroyed only by delete.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Demo {
    string name;
public:
    Demo(string n) : name(n) { cout &lt;&lt; "Construct " &lt;&lt; name &lt;&lt; endl; }
    ~Demo() { cout &lt;&lt; "Destroy " &lt;&lt; name &lt;&lt; endl; }
};

Demo g("G (global)");

int main() {
    cout &lt;&lt; "main starts" &lt;&lt; endl;
    Demo a("A");
    {
        Demo b("B (inner block)");
        Demo c("C (inner block)");
        cout &lt;&lt; "inner block ends" &lt;&lt; endl;
    }
    Demo *p = new Demo("D (heap)");
    Demo e("E");
    delete p;
    cout &lt;&lt; "main ends" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Construct G (global)
main starts
Construct A
Construct B (inner block)
Construct C (inner block)
inner block ends
Destroy C (inner block)
Destroy B (inner block)
Construct D (heap)
Construct E
Destroy D (heap)
main ends
Destroy E
Destroy A
Destroy G (global)</code></pre>
<p>Explain each line using the rules above (see worked example 4).</p>`},
    {q: 'Write a class String that allocates memory dynamically for its characters. Include a default constructor, a constructor taking a C-string, a copy constructor that performs a deep copy, a destructor, and a member function join() that concatenates two String objects.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
using namespace std;

class String {
    char *p;
    int len;
public:
    String() { len = 0; p = new char[1]; p[0] = '\0'; }
    String(const char *s) {                    // dynamic constructor
        len = strlen(s);
        p = new char[len + 1];
        strcpy(p, s);
    }
    String(const String &amp;o) {                  // deep copy: own memory, not a shared pointer
        len = o.len;
        p = new char[len + 1];
        strcpy(p, o.p);
    }
    ~String() { delete[] p; }

    void join(const String &amp;a, const String &amp;b) {
        delete[] p;                            // release old memory first
        len = a.len + b.len;
        p = new char[len + 1];
        strcpy(p, a.p);
        strcat(p, b.p);
    }
    void show() const { cout &lt;&lt; p &lt;&lt; " (" &lt;&lt; len &lt;&lt; " chars)" &lt;&lt; endl; }
};

int main() {
    String first("Object "), second("Oriented"), result;
    result.join(first, second);
    result.show();
    String copy = result;                      // deep copy
    copy.show();
    return 0;
}</code></pre>
<pre><code>Object Oriented (15 chars)
Object Oriented (15 chars)</code></pre>
<p>Points for full marks: new char[len + 1] (one extra byte for the null character), delete[] in the destructor, the copy constructor allocates its own buffer (deep copy) so the two destructors never free the same memory, and join() frees the old buffer before allocating a new one. "Object " has 7 characters and "Oriented" has 8, total 15.</p>`},
    {q: 'A university course registration system maintains course ID, course name, number of credits and fee per credit. Write a C++ program to create a class Course with a default constructor (default values), a parameterized constructor (user values) and a copy constructor. Implement calculateFee() (Total Fee = Credits x Fee per Credit), applyDiscount() giving a 10% discount when credits are 4 or more, and display() showing details, total fee and final fee. In main() create one object using each constructor and display all. (FAT D2 April 2026, Q5)', m: 10, ans: String.raw`
<p><b>Constructors (4 marks), fee functions (3 marks), main and output (3 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Course {
    string id, name;
    int credits;
    double feePerCredit;
public:
    Course() {                                    // default constructor
        id = "NA"; name = "Not assigned"; credits = 0; feePerCredit = 0;
    }
    Course(string i, string n, int c, double f) { // parameterized constructor
        id = i; name = n; credits = c; feePerCredit = f;
    }
    Course(const Course &amp;o) {                     // copy constructor
        id = o.id; name = o.name; credits = o.credits; feePerCredit = o.feePerCredit;
        cout &lt;&lt; "(copy constructor called for " &lt;&lt; id &lt;&lt; ")" &lt;&lt; endl;
    }
    double calculateFee() { return credits * feePerCredit; }
    double applyDiscount() {                      // 10% off if credits &gt;= 4
        double fee = calculateFee();
        if (credits &gt;= 4) fee = fee - 0.10 * fee;
        return fee;
    }
    void display() {
        cout &lt;&lt; id &lt;&lt; " | " &lt;&lt; name &lt;&lt; " | credits " &lt;&lt; credits
             &lt;&lt; " | fee/credit " &lt;&lt; feePerCredit &lt;&lt; endl;
        cout &lt;&lt; "   Total fee = " &lt;&lt; calculateFee()
             &lt;&lt; ", final fee = " &lt;&lt; applyDiscount() &lt;&lt; endl;
    }
};

int main() {
    string id, name;
    int cr;
    double f;
    cout &lt;&lt; "Enter course ID, name, credits, fee per credit: ";
    cin &gt;&gt; id &gt;&gt; name &gt;&gt; cr &gt;&gt; f;
    cout &lt;&lt; endl;

    Course c1;                      // default
    Course c2(id, name, cr, f);     // parameterized
    Course c3(c2);                  // copy
    Course c4("BMAT102", "Calculus", 3, 1500);

    c1.display();
    c2.display();
    c3.display();
    c4.display();
    return 0;
}</code></pre>
<p>Input <code>BACSE104 SOOP 4 2500</code>; output:</p>
<pre><code>Enter course ID, name, credits, fee per credit: 
(copy constructor called for BACSE104)
NA | Not assigned | credits 0 | fee/credit 0
   Total fee = 0, final fee = 0
BACSE104 | SOOP | credits 4 | fee/credit 2500
   Total fee = 10000, final fee = 9000
BACSE104 | SOOP | credits 4 | fee/credit 2500
   Total fee = 10000, final fee = 9000
BMAT102 | Calculus | credits 3 | fee/credit 1500
   Total fee = 4500, final fee = 4500</code></pre>
<p>Check: 4 x 2500 = 10000, minus 10% = 9000; 3 x 1500 = 4500 with no discount because 3 &lt; 4.</p>`},
    {q: 'Consider the four ways of creating C++ objects: (i) globally, (ii) locally as static, (iii) locally as non-static and (iv) const object. With appropriate examples, compare them based on the order of constructor and destructor invocations, lifetime and scope. (CAT-2 D2 2025-26, Q4A)', m: 6, ans: String.raw`
<p><b>Program (2 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Obj {
    string name;
public:
    Obj(string n) : name(n) { cout &lt;&lt; "  ctor " &lt;&lt; name &lt;&lt; endl; }
    ~Obj() { cout &lt;&lt; "  dtor " &lt;&lt; name &lt;&lt; endl; }
    void show() const { cout &lt;&lt; "  using " &lt;&lt; name &lt;&lt; endl; }
};

Obj g("global");                       // (i) global object

void f(int call) {
    cout &lt;&lt; "f() call " &lt;&lt; call &lt;&lt; endl;
    static Obj s("static local");      // (ii) local static: built on first call only
    Obj n("non-static local");          // (iii) local non-static: every call
    const Obj c("const local");         // (iv) const object: only const functions
    c.show();
}

int main() {
    cout &lt;&lt; "main starts" &lt;&lt; endl;
    f(1);
    f(2);
    cout &lt;&lt; "main ends" &lt;&lt; endl;
    return 0;
}</code></pre>
<p><b>Output (2 marks)</b>:</p>
<pre><code>  ctor global
main starts
f() call 1
  ctor static local
  ctor non-static local
  ctor const local
  using const local
  dtor const local
  dtor non-static local
f() call 2
  ctor non-static local
  ctor const local
  using const local
  dtor const local
  dtor non-static local
main ends
  dtor static local
  dtor global</code></pre>
<p><b>Comparison (2 marks)</b>: (i) global: constructed before main, destroyed after main, lifetime = whole program, scope = file. (ii) local static: constructed once, on the first call; destroyed after main (in reverse order of construction, so before the global); lifetime to program end, scope only the function. (iii) local non-static: constructed every call when the definition is reached, destroyed at the end of the block in reverse order; lifetime and scope = the block. (iv) const object: same timing as its storage kind (here local), but it may call only const member functions and its data cannot change.</p>`},
    {q: 'The following code is given in many notes as a demonstration of the copy constructor. Explain why the copy constructor is never called, and correct the program so that it is called twice.<pre><code>test t1;\ntest t2;\nt2 = t1;\nt2.display();</code></pre>', m: 5, ans: String.raw`
<p><b>Why (2 marks)</b>: <code>test t2;</code> already constructs t2 with the default constructor. <code>t2 = t1;</code> then assigns to an existing object using the (compiler-generated) copy assignment operator. A copy constructor runs only when a <i>new</i> object is initialised from an existing one.</p>
<p><b>Correction (3 marks)</b>: write <code>test t3 = t1;</code> and <code>test t4(t1);</code>:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class test {
    int a, b;
public:
    test() { a = 2; b = 4; cout &lt;&lt; "default ctor" &lt;&lt; endl; }
    test(test &amp;p) {                       // copy constructor (slide form)
        a = p.a; b = p.b;
        cout &lt;&lt; "copy ctor" &lt;&lt; endl;
    }
    void display() { cout &lt;&lt; "a=" &lt;&lt; a &lt;&lt; " b=" &lt;&lt; b &lt;&lt; endl; }
};

int main() {
    test t1;            // default ctor
    test t2;            // default ctor again
    t2 = t1;            // ASSIGNMENT: copy ctor is NOT called
    t2.display();
    test t3 = t1;       // initialization: copy ctor
    test t4(t1);        // copy ctor
    t3.display();
    t4.display();
    return 0;
}</code></pre>
<pre><code>default ctor
default ctor
a=2 b=4
copy ctor
copy ctor
a=2 b=4
a=2 b=4</code></pre>`},
    {q: 'Compare constructors and destructors (at least six points). Why can a class have many constructors but only one destructor? Can a constructor be virtual, static or const? Justify.', m: 6, ans: String.raw`
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Constructor</th><th class="l">Destructor</th></tr>
<tr><td class="l">Name</td><td class="l">ClassName</td><td class="l">~ClassName</td></tr>
<tr><td class="l">Purpose</td><td class="l">initialise the object</td><td class="l">release resources</td></tr>
<tr><td class="l">Arguments</td><td class="l">may take any</td><td class="l">none</td></tr>
<tr><td class="l">Overloading</td><td class="l">yes (default, parameterized, copy)</td><td class="l">no: exactly one</td></tr>
<tr><td class="l">When called</td><td class="l">at creation</td><td class="l">end of scope, delete, after main</td></tr>
<tr><td class="l">Order</td><td class="l">order of definition</td><td class="l">reverse order</td></tr>
<tr><td class="l">virtual</td><td class="l">not allowed</td><td class="l">allowed (needed in polymorphic bases)</td></tr>
</table></div>
<p><b>One destructor (2 marks)</b>: overloading needs different parameter lists; a destructor has no parameters, so only one signature exists.</p>
<p><b>virtual/static/const (1 mark)</b>: not virtual, because the object's type is not yet known while it is being built; not static, because it initialises a particular object (needs this); not const, because it must write the members. A const object can still be constructed by an ordinary constructor.</p>`}
  ],
  init: function (root) {
    var S = {
      order: {code: "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Demo {\n    string name;\npublic:\n    Demo(string n) : name(n) { cout << \"Construct \" << name << endl; }\n    ~Demo() { cout << \"Destroy \" << name << endl; }\n};\n\nDemo g(\"G (global)\");\n\nint main() {\n    cout << \"main starts\" << endl;\n    Demo a(\"A\");\n    {\n        Demo b(\"B (inner block)\");\n        Demo c(\"C (inner block)\");\n        cout << \"inner block ends\" << endl;\n    }\n    Demo *p = new Demo(\"D (heap)\");\n    Demo e(\"E\");\n    delete p;\n    cout << \"main ends\" << endl;\n    return 0;\n}", out: ["Construct G (global)", "main starts", "Construct A", "Construct B (inner block)", "Construct C (inner block)", "inner block ends", "Destroy C (inner block)", "Destroy B (inner block)", "Construct D (heap)", "Construct E", "Destroy D (heap)", "main ends", "Destroy E", "Destroy A", "Destroy G (global)"]},
      arr: {code: "#include <iostream>\nusing namespace std;\n\nclass T {\n    int id;\npublic:\n    T() { static int next = 1; id = next++; cout << \"ctor \" << id << endl; }\n    ~T() { cout << \"dtor \" << id << endl; }\n};\n\nint main() {\n    T arr[3];                        // 3 default constructions, index 0 first\n    T *p = new T[2];                 // 2 more on the heap\n    delete[] p;                      // delete[] destroys BOTH heap objects (last first)\n    cout << \"end of main\" << endl;\n    return 0;                        // arr[2], arr[1], arr[0] destroyed\n}", out: ["ctor 1", "ctor 2", "ctor 3", "ctor 4", "ctor 5", "dtor 5", "dtor 4", "end of main", "dtor 3", "dtor 2", "dtor 1"]},
      byval: {code: "#include <iostream>\nusing namespace std;\n\nclass Num {\n    int v;\npublic:\n    Num(int x) : v(x) { cout << \"ctor \" << v << endl; }\n    Num(const Num &o) : v(o.v) { cout << \"copy \" << v << endl; }\n    ~Num() { cout << \"dtor \" << v << endl; }\n    int get() const { return v; }\n};\n\nvoid byValue(Num n) { cout << \"in byValue: \" << n.get() << endl; }\nvoid byRef(const Num &n) { cout << \"in byRef: \" << n.get() << endl; }\n\nint main() {\n    Num a(5);\n    byValue(a);          // copy constructor runs; the copy dies when the function returns\n    byRef(a);            // no copy\n    cout << \"end\" << endl;\n    return 0;\n}", out: ["ctor 5", "copy 5", "in byValue: 5", "dtor 5", "in byRef: 5", "end", "dtor 5"]},
      types: {code: "#include <iostream>\nusing namespace std;\n\nclass Point {\n    int x, y;\npublic:\n    Point() {                                  // default constructor\n        x = 0; y = 0;\n        cout << \"Default ctor (0,0)\" << endl;\n    }\n    Point(int a, int b) {                      // parameterized constructor\n        x = a; y = b;\n        cout << \"Param ctor (\" << x << \",\" << y << \")\" << endl;\n    }\n    Point(const Point &p) {                    // copy constructor\n        x = p.x; y = p.y;\n        cout << \"Copy ctor (\" << x << \",\" << y << \")\" << endl;\n    }\n    ~Point() {                                 // destructor\n        cout << \"Dtor (\" << x << \",\" << y << \")\" << endl;\n    }\n};\n\nint main() {\n    Point p1;              // default\n    Point p2(3, 4);        // parameterized (implicit call)\n    Point p3 = Point(5, 6);// parameterized (explicit call)\n    Point p4(p2);          // copy\n    Point p5 = p3;         // copy (this is initialization, not assignment)\n    cout << \"--- end of main ---\" << endl;\n    return 0;\n}", out: ["Default ctor (0,0)", "Param ctor (3,4)", "Param ctor (5,6)", "Copy ctor (3,4)", "Copy ctor (5,6)", "--- end of main ---", "Dtor (5,6)", "Dtor (3,4)", "Dtor (5,6)", "Dtor (3,4)", "Dtor (0,0)"]}
    };
    var sel = root.querySelector('[data-x=sc]'), codeEl = root.querySelector('[data-x=code]'), outEl = root.querySelector('[data-x=out]');
    var k = 0;
    function draw() {
      var s = S[sel.value];
      var lines = s.out.slice(0, k);
      outEl.textContent = (lines.length ? lines.join('\n') : '(no output yet)') + '\n' + (k < s.out.length ? '... ' + (s.out.length - k) + ' more line(s)' : '(program finished)');
      outEl.style.whiteSpace = 'pre';
    }
    function load() { codeEl.textContent = S[sel.value].code; k = 0; draw(); }
    sel.addEventListener('change', load);
    root.querySelector('[data-x=next]').addEventListener('click', function () { if (k < S[sel.value].out.length) k++; draw(); });
    root.querySelector('[data-x=all]').addEventListener('click', function () { k = S[sel.value].out.length; draw(); });
    root.querySelector('[data-x=reset]').addEventListener('click', function () { k = 0; draw(); });
    load();
  }
});

COURSE.lessons.push({
  id: 'm3-4',
  mod: 3,
  title: 'this pointer, const member functions and const objects',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Every non-static member function receives a hidden pointer called this that points to the object that called it. const member functions promise not to change that object.</p>

<h2>1. The this pointer</h2>
<svg viewBox="0 0 520 200" class="fig" role="img" aria-label="Three objects s1, s2, s3 at different addresses each have their own x, while one shared copy of display() receives this equal to the address of whichever object called it">
<rect x="10" y="20" width="130" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="75" y="38" text-anchor="middle" font-size="12" class="t-blue">s1 @ 0x...3c</text><text x="75" y="56" text-anchor="middle" font-size="11" fill="currentColor">x</text>
<rect x="10" y="78" width="130" height="44" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="75" y="96" text-anchor="middle" font-size="12" class="t-green">s2 @ 0x...40</text><text x="75" y="114" text-anchor="middle" font-size="11" fill="currentColor">x</text>
<rect x="10" y="136" width="130" height="44" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="75" y="154" text-anchor="middle" font-size="12" class="t-amber">s3 @ 0x...44</text><text x="75" y="172" text-anchor="middle" font-size="11" fill="currentColor">x</text>
<rect x="300" y="60" width="210" height="80" rx="8" class="s-purple f-purple" stroke-width="2"/>
<text x="405" y="84" text-anchor="middle" font-size="12" class="t-purple">sample::display()</text>
<text x="405" y="104" text-anchor="middle" font-size="11" fill="currentColor">ONE shared copy of the code</text>
<text x="405" y="124" text-anchor="middle" font-size="11" fill="currentColor">uses this-&gt;x</text>
<path d="M140 42 L300 80" class="s-blue" stroke-width="2" fill="none"/>
<path d="M140 100 L300 100" class="s-green" stroke-width="2" fill="none"/>
<path d="M140 158 L300 120" class="s-amber" stroke-width="2" fill="none"/>
<text x="215" y="52" font-size="11" class="t-blue">s1.display(): this = &amp;s1</text>
<text x="200" y="95" font-size="11" class="t-green">this = &amp;s2</text>
<text x="200" y="160" font-size="11" class="t-amber">this = &amp;s3</text>
</svg>
<p>When you write <code>a.set(21, 8.7)</code>, the compiler actually passes the address of a as a hidden argument. Inside set, that address is available as <code>this</code>. When the function uses a member such as roll, it really means <code>this-&gt;roll</code>.</p>
<div class="box def"><p class="t">Definition</p>
<ul>
<li><code>this</code> is a pointer to the invoking object; its type in class X is <code>X* const</code> (in a const member function, <code>const X* const</code>). You cannot make this point elsewhere.</li>
<li><code>*this</code> is the object itself.</li>
<li>Static member functions and friend functions have <b>no</b> this pointer.</li>
<li>Uses: (1) resolve a clash between a parameter and a member with the same name; (2) return <code>*this</code> to allow chained calls; (3) return the calling object from a comparison; (4) check whether two objects are the same object (<code>this == &amp;other</code>), e.g. in assignment operators.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">The parameters of set() have the same names as the data members. Use this to store them, and test whether two pointers refer to the same object.</p>
<p class="sol">Solution</p>
<ol><li>Inside set, the plain name roll means the parameter (the inner scope wins). this-&gt;roll means the member.</li>
<li>Writing roll = roll; would assign the parameter to itself and leave the member uninitialised.</li>
<li>isSame compares the address held in this with the address passed in.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Student {
    int roll;
    float cgpa;
public:
    void set(int roll, float cgpa) {     // parameters have the SAME names as members
        this-&gt;roll = roll;               // this-&gt;roll is the member, roll is the parameter
        this-&gt;cgpa = cgpa;
    }
    void show() { cout &lt;&lt; "Roll " &lt;&lt; roll &lt;&lt; ", CGPA " &lt;&lt; cgpa &lt;&lt; endl; }
    bool isSame(Student *other) { return this == other; }
};

int main() {
    Student a, b;
    a.set(21, 8.7f);
    b.set(22, 9.1f);
    a.show();
    b.show();
    cout &lt;&lt; "a.isSame(&amp;a): " &lt;&lt; a.isSame(&amp;a) &lt;&lt; endl;
    cout &lt;&lt; "a.isSame(&amp;b): " &lt;&lt; a.isSame(&amp;b) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Roll 21, CGPA 8.7
Roll 22, CGPA 9.1
a.isSame(&amp;a): 1
a.isSame(&amp;b): 0</code></pre>
<p class="ans">Answer: as shown (true prints as 1, false as 0).</p></div>

<div class="wex"><p class="lab">Worked example 1b (from your class slides: printing this)</p>
<p class="q">Print the address held by this for s1, s2 and s3, then use this-&gt;x explicitly.</p>
<pre><code>// this pointer holds the address of the invoking object (from your class slides)
#include &lt;iostream&gt;
using namespace std;

class sample {
    int x;
public:
    void display() {
        cout &lt;&lt; "Object's address = " &lt;&lt; this &lt;&lt; endl;
    }
    void setshow() {
        this-&gt;x = 20;                       // same as x = 20
        cout &lt;&lt; "content of x = " &lt;&lt; this-&gt;x &lt;&lt; endl;
    }
};

int main() {
    sample s1, s2, s3;
    s1.display();
    s2.display();
    s3.display();
    cout &lt;&lt; "&amp;s1 = " &lt;&lt; &amp;s1 &lt;&lt; " (same as the first line)" &lt;&lt; endl;
    s1.setshow();
    return 0;
}</code></pre>
<p>One real run (addresses change from run to run and machine to machine):</p>
<pre><code>Object's address = 0x7ffed6d7e6dc
Object's address = 0x7ffed6d7e6e0
Object's address = 0x7ffed6d7e6e4
&amp;s1 = 0x7ffed6d7e6dc (same as the first line)
content of x = 20</code></pre>
<p class="ans">Answer: three different addresses, each 4 bytes apart here because sizeof(sample) = 4 (one int), and the first equals &amp;s1. this-&gt;x = 20 is the same as x = 20. The slide's reveal() is missing braces around its body; the program above is corrected.</p></div>
<div class="wex"><p class="lab">Worked example 2</p>
<svg viewBox="0 0 540 110" class="fig" role="img" aria-label="Chain c.add(5).times(3).add(2): each call returns a reference to the same object c, whose value goes 0, 5, 15, 17">
<rect x="10" y="35" width="80" height="40" rx="6" class="s-gray f-gray" stroke-width="2"/><text x="50" y="60" text-anchor="middle" font-size="12" fill="currentColor">c = 0</text>
<rect x="150" y="35" width="90" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="195" y="60" text-anchor="middle" font-size="12" class="t-blue">c = 5</text>
<rect x="300" y="35" width="90" height="40" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="345" y="60" text-anchor="middle" font-size="12" class="t-purple">c = 15</text>
<rect x="450" y="35" width="80" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="490" y="60" text-anchor="middle" font-size="12" class="t-green">c = 17</text>
<path d="M90 55 L150 55 M240 55 L300 55 M390 55 L450 55" class="s-acc" stroke-width="2" fill="none"/>
<text x="120" y="28" text-anchor="middle" font-size="11" class="t-acc">add(5)</text>
<text x="270" y="28" text-anchor="middle" font-size="11" class="t-acc">times(3)</text>
<text x="420" y="28" text-anchor="middle" font-size="11" class="t-acc">add(2)</text>
<text x="270" y="100" text-anchor="middle" font-size="11" class="t-mute">each call returns *this by reference, so the next call works on the same c</text>
</svg>
<p class="q">Make add() and times() chainable so that c.add(5).times(3).add(2) works.</p>
<p class="sol">Solution</p>
<ol><li>Return the object by reference: Counter&amp; add(int n) { value += n; return *this; }.</li>
<li>The calls run left to right on the same object: 0 + 5 = 5, 5 x 3 = 15, 15 + 2 = 17.</li>
<li>The next statement continues from 17: 17 + 1 = 18.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Counter {
    int value;
public:
    Counter() : value(0) { }
    Counter&amp; add(int n) { value += n; return *this; }   // return the object itself
    Counter&amp; times(int n) { value *= n; return *this; }
    void show() const { cout &lt;&lt; "value = " &lt;&lt; value &lt;&lt; endl; }
};

int main() {
    Counter c;
    c.add(5).times(3).add(2).show();     // ((0+5)*3)+2
    c.add(1).show();
    return 0;
}</code></pre>
<pre><code>value = 17
value = 18</code></pre>
<p class="ans">Answer: 17 then 18. If add returned Counter (by value), each call would work on a temporary copy and c would end at 5 after the first statement.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Write bigger() that returns the box with the larger volume: either the calling object or the argument.</p>
<p class="sol">Solution</p>
<ol><li>Volumes: b1 = 2 x 3 x 4 = 24, b2 = 3 x 3 x 3 = 27.</li>
<li>bigger returns *this if its own volume is larger, else the argument. Here it returns b2 (by reference, so no copy).</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Box {
    int l, b, h;
public:
    Box(int x, int y, int z) : l(x), b(y), h(z) { }
    int volume() const { return l * b * h; }
    const Box&amp; bigger(const Box &amp;other) const {
        return (volume() &gt;= other.volume()) ? *this : other;
    }
};

int main() {
    Box b1(2, 3, 4), b2(3, 3, 3);
    const Box &amp;big = b1.bigger(b2);
    cout &lt;&lt; "Bigger volume = " &lt;&lt; big.volume() &lt;&lt; endl;
    cout &lt;&lt; "Is it b2? " &lt;&lt; (&amp;big == &amp;b2) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Bigger volume = 27
Is it b2? 1</code></pre>
<p class="ans">Answer: 27, and the returned reference is b2 itself.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: return by value vs by reference</button><div hidden>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class C {
    int v;
public:
    C() : v(1) {}
    C add(int n)  { v += n; return *this; }    // returns a COPY
    C&amp; mul(int n) { v *= n; return *this; }    // returns the object itself
    int get() const { return v; }
};
int main() {
    C a, b;
    a.add(2).add(3);
    b.mul(2).mul(3);
    cout &lt;&lt; a.get() &lt;&lt; " " &lt;&lt; b.get() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>3 6</code></pre>
<p>a.add(2) changes a to 3 but returns a <b>copy</b>; .add(3) changes only that temporary copy, so a stays 3. mul returns C&amp;, so both multiplications hit b: 1 x 2 x 3 = 6.</p></div></div>

<h2>2. const member functions</h2>
<div class="box formula"><p class="t">Rule</p>
<pre><code>return_type name(parameters) const { ... }   // const after the parameter list</code></pre>
<ul>
<li>A const member function <b>cannot modify</b> any data member (compile error) and can call only other const member functions.</li>
<li>Write const on every function that only reads: getters, display(), area().</li>
<li>If the function is defined outside, const appears in both places: <code>double Box::volume() const { ... }</code>.</li>
<li>A <b>mutable</b> data member may be changed even inside a const function (used for counters, caches).</li>
</ul></div>
<h2>3. const objects</h2>
<p><code>const Product p1(11, 250.0);</code> creates an object whose data cannot change after construction. A const object can call <b>only const member functions</b> (constructors and the destructor still run normally).</p>
<div class="tw"><table>
<tr><th class="l">Call</th><th>non-const function</th><th>const function</th></tr>
<tr><td class="l">on a non-const object</td><td class="g">allowed</td><td class="g">allowed</td></tr>
<tr><td class="l">on a const object</td><td class="r">error</td><td class="g">allowed</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Use a const object, const getters and a mutable view counter.</p>
<p class="sol">Solution</p>
<ol><li>p1 is const, so only getPrice, getViews and show (all const) may be called on it.</li>
<li>getPrice is const yet increments views, which is allowed only because views is mutable. Two calls make views = 2.</li>
<li>p2 is not const, so setPrice works on it.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Product {
    int code;
    double price;
    mutable int views;                       // may change even inside const functions
public:
    Product(int c, double p) : code(c), price(p), views(0) { }
    double getPrice() const { views++; return price; }   // const member function
    int getViews() const { return views; }
    void setPrice(double p) { price = p; }               // non-const
    void show() const { cout &lt;&lt; "Code " &lt;&lt; code &lt;&lt; ", price " &lt;&lt; price &lt;&lt; endl; }
};

int main() {
    const Product p1(11, 250.0);   // const object: only const functions may be called
    Product p2(12, 99.5);
    cout &lt;&lt; p1.getPrice() &lt;&lt; " " &lt;&lt; p1.getPrice() &lt;&lt; endl;
    cout &lt;&lt; "p1 viewed " &lt;&lt; p1.getViews() &lt;&lt; " times" &lt;&lt; endl;
    p2.setPrice(120);              // fine: p2 is not const
    p2.show();
    p1.show();
    // p1.setPrice(300);           // ERROR if uncommented: setPrice is not const
    return 0;
}</code></pre>
<pre><code>250 250
p1 viewed 2 times
Code 12, price 120
Code 11, price 250</code></pre>
<p class="ans">Answer: as shown.</p></div>
<div class="wex"><p class="lab">Worked example 4b (from your class slides: constant member function)</p>
<p class="q">The slide's display() is const and declares a local const int a = 2. Which commented lines would fail, and why?</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class test {
    int count = 0;
public:
    void display() const {        // const member function (slides)
        const int a = 2;
        cout &lt;&lt; "a=" &lt;&lt; a &lt;&lt; endl;
        // a = 4;       error: a is a const local
        // ++count;     error: count is a member and display() is const
    }
};

int main() {
    test t;
    t.display();
    const test ct;                // a const object may call display()
    ct.display();
    return 0;
}</code></pre>
<pre><code>a=2
a=2</code></pre>
<p class="ans">Answer: a = 4 fails because a is a const local; ++count fails because display() is const, so this is a pointer to const and no member may change. The const object ct can call display() because it is const.</p></div>
<svg viewBox="0 0 500 150" class="fig" role="img" aria-label="A const object can call only const member functions; a non-const object can call both kinds">
<rect x="10" y="20" width="140" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="80" y="47" text-anchor="middle" font-size="12" class="t-blue">Box b (non-const)</text>
<rect x="10" y="90" width="140" height="44" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="80" y="117" text-anchor="middle" font-size="12" class="t-amber">const Box cb</text>
<rect x="320" y="20" width="170" height="44" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="405" y="40" text-anchor="middle" font-size="12" class="t-purple">grow() (non-const)</text><text x="405" y="56" text-anchor="middle" font-size="10" fill="currentColor">may change data</text>
<rect x="320" y="90" width="170" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="405" y="110" text-anchor="middle" font-size="12" class="t-green">get() const</text><text x="405" y="126" text-anchor="middle" font-size="10" fill="currentColor">read-only</text>
<path d="M150 42 L320 42" class="s-green" stroke-width="2"/><path d="M150 48 L320 108" class="s-green" stroke-width="2"/>
<path d="M150 112 L320 112" class="s-green" stroke-width="2"/>
<path d="M150 106 L320 48" class="s-red" stroke-width="2" stroke-dasharray="6 4"/>
<text x="235" y="80" text-anchor="middle" font-size="12" class="t-red">X error</text>
</svg>
<p>The two errors you get when the rules are broken:</p>
<pre><code>class Product {
    double price;
public:
    Product(double p) : price(p) { }
    void setPrice(double p) { price = p; }
    double getPrice() const {
        price = price * 1.1;         // ERROR: cannot modify a member in a const function
        return price;
    }
};

int main() {
    Product p(10);
    return 0;
}</code></pre>
<pre><code>error: assignment of member ‘Product::price’ in read-only object</code></pre>
<pre><code>class Product {
    double price;
public:
    Product(double p) : price(p) { }
    void setPrice(double p) { price = p; }
};

int main() {
    const Product p(10);
    p.setPrice(20);                  // ERROR: non-const function on a const object
    return 0;
}</code></pre>
<pre><code>error: passing ‘const Product’ as ‘this’ argument discards qualifiers [-fpermissive]</code></pre>
<p>The second message means: setPrice needs a non-const this, but p is const.</p>

<div class="wex"><p class="lab">Worked example 5 (CAT-2 Mar 2026 Chennai, Q5)</p>
<p class="q">Manage N employees: class Employee with private empId, name, department, salary; a constructor to initialise all members; displayDetails() const; other functions as needed. In main create an array of Employee objects initialised through the constructor, then (1) calculate the average salary, (2) display employees earning more than the average, (3) use displayDetails() to print the information.</p>
<p class="sol">Solution</p>
<ol><li>A constructor with default arguments doubles as the default constructor, so Employee e[50]; compiles; each element is then set with e[i] = Employee(id, name, dept, sal).</li>
<li>displayDetails() and getSalary() only read data, so both are const.</li>
<li>Sample data: 72000 + 48000 + 65000 + 51000 = 236000; average = 236000 / 4 = 59000.</li>
<li>Above 59000: Asha (72000) and Meena (65000).</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Employee {
    int empId;
    string name, department;
    double salary;
public:
    Employee(int id = 0, string n = "", string d = "", double s = 0) {   // constructor
        empId = id; name = n; department = d; salary = s;
    }
    void displayDetails() const {                // const: only reads
        cout &lt;&lt; empId &lt;&lt; "\t" &lt;&lt; name &lt;&lt; "\t" &lt;&lt; department &lt;&lt; "\t" &lt;&lt; salary &lt;&lt; endl;
    }
    double getSalary() const { return salary; }
};

int main() {
    int n;
    cout &lt;&lt; "Number of employees: ";
    cin &gt;&gt; n;
    cout &lt;&lt; endl;
    Employee e[50];                              // array of objects (default args)
    for (int i = 0; i &lt; n; i++) {
        int id; string nm, dept; double sal;
        cin &gt;&gt; id &gt;&gt; nm &gt;&gt; dept &gt;&gt; sal;
        e[i] = Employee(id, nm, dept, sal);      // initialised through the constructor
    }
    double sum = 0;
    for (int i = 0; i &lt; n; i++) sum += e[i].getSalary();
    double avg = sum / n;

    cout &lt;&lt; "All employees:" &lt;&lt; endl;
    for (int i = 0; i &lt; n; i++) e[i].displayDetails();
    cout &lt;&lt; "Average salary = " &lt;&lt; avg &lt;&lt; endl;
    cout &lt;&lt; "Earning more than the average:" &lt;&lt; endl;
    for (int i = 0; i &lt; n; i++)
        if (e[i].getSalary() &gt; avg) e[i].displayDetails();
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>4
201 Asha IT 72000
202 Ravi HR 48000
203 Meena IT 65000
204 John Sales 51000</code></pre>
<p>Output:</p>
<pre><code>Number of employees: 
All employees:
201	Asha	IT	72000
202	Ravi	HR	48000
203	Meena	IT	65000
204	John	Sales	51000
Average salary = 59000
Earning more than the average:
201	Asha	IT	72000
203	Meena	IT	65000</code></pre>
<p class="ans">Answer: average 59000; Asha and Meena are listed. Marks in the paper: average (3), above-average list (3), displayDetails() use (4).</p></div>
<div class="box exam"><p class="t">Asked in CAT-2 Mar 2026 Chennai (Q5, 10 marks)</p><p>The Employee array with a constructor and <code>displayDetails() const</code>, as solved above. FAT D1 April 2026 Q5 asks to "demonstrate the use of this pointer inside the member functions" in a BankAccount class: see lesson m3-5.</p></div>
<div class="steps">
<div class="st"><b>Call <code>b.get()</code> where get() is const.</b> The compiler passes &amp;b as this, of type const Box*. Reading l is fine.</div>
<div class="st"><b>Inside get(), <code>l = l + 1;</code></b> means this-&gt;l = ..., a write through a pointer to const: "assignment of member 'Box::l' in read-only object".</div>
<div class="st"><b>Call <code>cb.grow()</code> on const Box cb.</b> grow() expects a non-const Box* this, but &amp;cb is const Box*: "passing 'const Box' as 'this' argument discards qualifiers".</div>
<div class="st"><b>Fix:</b> remove the write from get(), and do not call grow() on a const object (or make the object non-const).</div>
</div>
<pre><code>prog.cpp:6:25: error: assignment of member ‘Box::l’ in read-only object
prog.cpp:10:11: error: passing ‘const Box’ as ‘this’ argument discards qualifiers [-fpermissive]</code></pre>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing <code>this.roll</code>. this is a pointer: use <code>this-&gt;roll</code> or <code>(*this).roll</code>.</li>
<li>Using this inside a static member function. Static functions have no object, so no this.</li>
<li>Returning *this by value when you want chaining on the original object. Return a reference.</li>
<li>Putting const before the return type (<code>const int get()</code>) and thinking it makes the function const. That makes the <em>return value</em> const; the member-function const goes after the parameter list.</li>
<li>Forgetting const on display(), then being unable to display a const object.</li>
<li>Writing <code>roll = roll;</code> in set(int roll): the parameter is assigned to itself and the member is untouched.</li>
<li>Comparing objects with <code>this == &amp;o</code> when you mean equal values: that tests identity (same address), not equal data.</li>
</ul></div>
<div class="cards">
<div class="card2 blue"><b>this</b>Hidden pointer to the calling object. Type X* const. Absent in static and friend functions.</div>
<div class="card2 green"><b>const member function</b>void f() const; cannot change members; callable on const objects.</div>
<div class="card2 amber"><b>const object</b>const X o(...); data fixed after construction; may call only const functions.</div>
<div class="card2 purple"><b>mutable</b>A member that may change even inside a const function (counters, caches).</div>
</div>
<div class="box tip"><p class="t">Exam tip</p><p>In any class you write in the exam, add const to every display/get function. It costs nothing, examiners notice it, and it lets the class work with const objects (often asked as a follow-up).</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">this</div><div class="bk">Implicit pointer, in every non-static member function, to the object that invoked it.</div></div>
<div class="flip"><div class="fr">Type of this in class X</div><div class="bk">X* const (const X* const inside a const member function).</div></div>
<div class="flip"><div class="fr">Three uses of this</div><div class="bk">Resolve name clash (this-&gt;x = x), chaining (return *this by reference), return or compare the calling object.</div></div>
<div class="flip"><div class="fr">Functions with no this</div><div class="bk">Static member functions and friend functions.</div></div>
<div class="flip"><div class="fr">const member function syntax</div><div class="bk">int get() const; and int X::get() const { ... } (const after the parameter list, in both places).</div></div>
<div class="flip"><div class="fr">const object may call</div><div class="bk">Only const member functions (plus constructor and destructor, automatically).</div></div>
<div class="flip"><div class="fr">mutable</div><div class="bk">Lets one member change inside const functions and in const objects.</div></div>
</div>
`,
  quiz: [
    {q: "Inside a member function of class Box, the type of this is", o: ["Box", "Box*", "Box* const", "const Box"], a: 2, w: "this is a constant pointer to the invoking object (in a const function, const Box* const). Box and const Box are objects, not pointers; plain Box* would let this be re-pointed."},
    {q: "Which function has NO this pointer?", o: ["A constructor", "A const member function", "A static member function", "A virtual function"], a: 2, w: "Static member functions are not called on an object. Constructors, const and virtual functions are all called for an object and so receive this."},
    {q: "c.add(2).add(3) leaves c.value = 5 only if add returns", o: ["void", "Counter (by value)", "Counter&amp; (returning *this)", "int"], a: 2, w: "Returning *this by reference makes every call in the chain act on the same object. void and int cannot be chained, and returning by value makes later calls work on a temporary copy."},
    {q: "A const object can call", o: ["any member function", "only const member functions", "only static functions", "no member functions"], a: 1, w: "Calling a non-const function would allow modification, so it is rejected. Static functions are callable without any object, so 'only static' is wrong too."},
    {q: "A const member function may modify a data member only if the member is declared", o: ["static", "mutable", "volatile", "public"], a: 1, w: "mutable members are exempt from const restrictions. static members are shared but still not writable through a const this; volatile and public do not lift const."},
    {q: "In void set(int roll) { roll = roll; }, the data member roll", o: ["gets the parameter value", "is unchanged", "becomes 0", "causes a compile error"], a: 1, w: "Both names refer to the parameter, which shadows the member; use this->roll = roll. The member keeps whatever it had, and there is no compile error (only perhaps a warning)."},
    {q: "Where is const written for a const member function defined outside the class?", o: ["Only in the class", "Only in the definition", "In both the declaration and the definition, after the parameter list", "Before the return type"], a: 2, w: "const is part of the function signature and must match in both places. const before the return type would make the returned value const instead."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class R {
    int l = 1, b = 1;
public:
    R&amp; L(int x) { l = x; return *this; }
    R  B(int x) { b = x; return *this; }
    int area() const { return l * b; }
};
int main() {
    R r;
    r.L(4).B(5).L(6);
    cout &lt;&lt; r.area() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["20", "30", "24", "6"], a: 0, w: "L returns a reference, so B(5) runs on r itself: l = 4, b = 5. B returns a copy, so the final L(6) changes only that temporary. r.area() = 4 x 5 = 20; 30 would need L(6) to reach r."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class P {
    int x;
public:
    P(int x) { this-&gt;x = x; }
    bool same(const P &amp;o) const { return this == &amp;o; }
    bool equal(const P &amp;o) const { return x == o.x; }
};
int main() {
    P a(5), b(5);
    P &amp;r = a;
    cout &lt;&lt; a.same(b) &lt;&lt; a.equal(b) &lt;&lt; a.same(r) &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["011", "111", "010", "001"], a: 0, w: "a and b are different objects (same()=0) with equal x (equal()=1); r is another name for a, so this == &r (1). Identity and equality are different questions."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class Item {
    int price;
    mutable int reads;
public:
    Item(int p) : price(p), reads(0) {}
    int getPrice() const { reads++; return price; }
    int getReads() const { return reads; }
};
int main() {
    const Item it(40);
    int total = it.getPrice() + it.getPrice() + it.getPrice();
    cout &lt;&lt; total &lt;&lt; " " &lt;&lt; it.getReads() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["120 3", "120 0", "compile error: getPrice modifies a const object", "40 1"], a: 0, w: "reads is mutable, so getPrice() may change it even on the const object it. Three calls: total 3 x 40 = 120 and reads = 3."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class S {
    int roll;
public:
    void set(int roll) { roll = roll; }
    void set2(int roll) { this-&gt;roll = roll; }
    int get() const { return roll; }
};
int main() {
    S s;
    s.set2(7);
    s.set(9);
    cout &lt;&lt; s.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["7", "9", "0", "garbage"], a: 0, w: "set2(7) uses this->roll, storing 7. In set(), roll = roll assigns the parameter to itself, so the member is unchanged: 7 is printed."},
    {q: String.raw`Which error does g++ report for the marked line?<pre><code>int get() const { l = l + 1; return l; }</code></pre>`, o: ["assignment of member 'Box::l' in read-only object", "l was not declared in this scope", "discards qualifiers", "no error"], a: 0, w: "Inside a const member function this points to const, so writing a member is assignment in a read-only object. 'Discards qualifiers' is the message for calling a non-const function on a const object."},
    {q: "Three objects s1, s2, s3 of a class with one int member are created in that order in main and each prints this. Which statement is true?", o: ["All three print the same address", "Each prints its own object's address", "this prints the address of the member function", "this is NULL in main"], a: 1, w: "this holds the address of the invoking object, so each call prints a different address. The function code is shared, but this differs per call."},
    {q: "Inside a static member function, the expression this->count", o: ["works like count", "is a compile error", "returns 0", "refers to the last object created"], a: 1, w: "Static member functions are not called on an object, so they have no this; use count or ClassName::count instead."},
    {q: "Which declaration makes show() a const member function?", o: ["const void show();", "void const show();", "void show() const;", "void show(const);"], a: 2, w: "const after the parameter list qualifies the function (its this). const before the return type qualifies the returned value; (const) alone is not valid syntax."}
  ],
  exam: [
    {q: 'What is the this pointer? Explain any three uses of it with suitable C++ code.', m: 8, ans: String.raw`
<p><b>Definition</b>: an implicit pointer available in every non-static member function, holding the address of the object that invoked the function. Type X* const in class X. Not available in static or friend functions.</p>
<p><b>Use 1: name clash</b> (worked example 1): this-&gt;roll = roll;</p>
<p><b>Use 2: chaining</b> by returning *this as a reference (worked example 2):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Counter {
    int value;
public:
    Counter() : value(0) { }
    Counter&amp; add(int n) { value += n; return *this; }   // return the object itself
    Counter&amp; times(int n) { value *= n; return *this; }
    void show() const { cout &lt;&lt; "value = " &lt;&lt; value &lt;&lt; endl; }
};

int main() {
    Counter c;
    c.add(5).times(3).add(2).show();     // ((0+5)*3)+2
    c.add(1).show();
    return 0;
}</code></pre>
<pre><code>value = 17
value = 18</code></pre>
<p><b>Use 3: returning the invoking object</b> from a comparison such as bigger() (worked example 3), and <b>Use 4</b>: self-check if (this == &amp;other) in an assignment operator.</p>`},
    {q: 'Define a class Point with private x and y. Write a constructor with default arguments that uses this, a const member function distance() that returns the distance to another point, a chainable move() and a const display(). In main, create a const origin and test the functions.', m: 10, ans: String.raw`
<p>Distance formula: $d=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}$.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;cmath&gt;
using namespace std;

class Point {
    double x, y;
public:
    Point(double x = 0, double y = 0) { this-&gt;x = x; this-&gt;y = y; }   // this resolves name clash
    double distance(const Point &amp;p) const {                          // const: reads only
        return sqrt((x - p.x) * (x - p.x) + (y - p.y) * (y - p.y));
    }
    Point&amp; move(double dx, double dy) { x += dx; y += dy; return *this; }   // chainable
    void display() const { cout &lt;&lt; "(" &lt;&lt; x &lt;&lt; ", " &lt;&lt; y &lt;&lt; ")" &lt;&lt; endl; }
};

int main() {
    const Point origin;                  // const object: only const functions allowed
    Point p(3, 4);
    cout &lt;&lt; "Distance from origin = " &lt;&lt; p.distance(origin) &lt;&lt; endl;
    p.move(1, 1).move(2, -2);            // (3,4) -&gt; (4,5) -&gt; (6,3)
    p.display();
    cout &lt;&lt; "New distance = " &lt;&lt; origin.distance(p) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Distance from origin = 5
(6, 3)
New distance = 6.7082</code></pre>
<p>Check: distance from (3,4) to (0,0) is 5; after moves the point is (6,3); $\sqrt{36+9}=\sqrt{45}\approx 6.7082$. origin.distance(p) is legal because distance is const.</p>`},
    {q: 'Distinguish between a const member function, a const object and a mutable data member, with an example of each and the compiler error that occurs when the rules are broken.', m: 6, ans: String.raw`
<p><b>const member function</b>: declared with const after the parameter list; cannot change data members or call non-const members. Error if it assigns a member: "assignment of member ... in read-only object".</p>
<p><b>const object</b>: const Product p(10); its data cannot change after construction; it may call only const member functions. Error: "passing const Product as this argument discards qualifiers".</p>
<p><b>mutable member</b>: mutable int views; can be modified even in a const function or on a const object; used for counters and caches that do not change the object's logical state.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Product {
    int code;
    double price;
    mutable int views;                       // may change even inside const functions
public:
    Product(int c, double p) : code(c), price(p), views(0) { }
    double getPrice() const { views++; return price; }   // const member function
    int getViews() const { return views; }
    void setPrice(double p) { price = p; }               // non-const
    void show() const { cout &lt;&lt; "Code " &lt;&lt; code &lt;&lt; ", price " &lt;&lt; price &lt;&lt; endl; }
};

int main() {
    const Product p1(11, 250.0);   // const object: only const functions may be called
    Product p2(12, 99.5);
    cout &lt;&lt; p1.getPrice() &lt;&lt; " " &lt;&lt; p1.getPrice() &lt;&lt; endl;
    cout &lt;&lt; "p1 viewed " &lt;&lt; p1.getViews() &lt;&lt; " times" &lt;&lt; endl;
    p2.setPrice(120);              // fine: p2 is not const
    p2.show();
    p1.show();
    // p1.setPrice(300);           // ERROR if uncommented: setPrice is not const
    return 0;
}</code></pre>
<pre><code>250 250
p1 viewed 2 times
Code 12, price 120
Code 11, price 250</code></pre>`},
    {q: 'Write a C++ program to manage the details of N employees. Create a class Employee with private data members empId, name, department and salary, a constructor to initialize all data members and displayDetails() const. In main() create an array of Employee objects initialised using the constructor and (1) calculate the average salary, (2) display the employees whose salary is greater than the average, (3) use displayDetails() to print the information. (CAT-2 Mar 2026 Chennai, Q5)', m: 10, ans: String.raw`
<p><b>Class with constructor and const display (4 marks), average (3 marks), above-average list (3 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Employee {
    int empId;
    string name, department;
    double salary;
public:
    Employee(int id = 0, string n = "", string d = "", double s = 0) {   // constructor
        empId = id; name = n; department = d; salary = s;
    }
    void displayDetails() const {                // const: only reads
        cout &lt;&lt; empId &lt;&lt; "\t" &lt;&lt; name &lt;&lt; "\t" &lt;&lt; department &lt;&lt; "\t" &lt;&lt; salary &lt;&lt; endl;
    }
    double getSalary() const { return salary; }
};

int main() {
    int n;
    cout &lt;&lt; "Number of employees: ";
    cin &gt;&gt; n;
    cout &lt;&lt; endl;
    Employee e[50];                              // array of objects (default args)
    for (int i = 0; i &lt; n; i++) {
        int id; string nm, dept; double sal;
        cin &gt;&gt; id &gt;&gt; nm &gt;&gt; dept &gt;&gt; sal;
        e[i] = Employee(id, nm, dept, sal);      // initialised through the constructor
    }
    double sum = 0;
    for (int i = 0; i &lt; n; i++) sum += e[i].getSalary();
    double avg = sum / n;

    cout &lt;&lt; "All employees:" &lt;&lt; endl;
    for (int i = 0; i &lt; n; i++) e[i].displayDetails();
    cout &lt;&lt; "Average salary = " &lt;&lt; avg &lt;&lt; endl;
    cout &lt;&lt; "Earning more than the average:" &lt;&lt; endl;
    for (int i = 0; i &lt; n; i++)
        if (e[i].getSalary() &gt; avg) e[i].displayDetails();
    return 0;
}</code></pre>
<p>Input: 4, then 201 Asha IT 72000 / 202 Ravi HR 48000 / 203 Meena IT 65000 / 204 John Sales 51000. Output:</p>
<pre><code>Number of employees: 
All employees:
201	Asha	IT	72000
202	Ravi	HR	48000
203	Meena	IT	65000
204	John	Sales	51000
Average salary = 59000
Earning more than the average:
201	Asha	IT	72000
203	Meena	IT	65000</code></pre>
<p>Check: sum 236000, average 59000; only 72000 and 65000 exceed it. displayDetails() is const because it only reads data, so it would also work on a const Employee.</p>`},
    {q: String.raw`Predict the output and explain why the two objects end with different values.<pre><code>#include &lt;iostream&gt;
using namespace std;
class C {
    int v;
public:
    C() : v(1) {}
    C add(int n)  { v += n; return *this; }    // returns a COPY
    C&amp; mul(int n) { v *= n; return *this; }    // returns the object itself
    int get() const { return v; }
};
int main() {
    C a, b;
    a.add(2).add(3);
    b.mul(2).mul(3);
    cout &lt;&lt; a.get() &lt;&lt; " " &lt;&lt; b.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, m: 5, ans: String.raw`
<pre><code>3 6</code></pre>
<p><b>a (2.5 marks)</b>: add() returns C by value. a.add(2) makes a = 3 and returns a temporary copy; .add(3) modifies only the copy (which becomes 6 and is destroyed). a stays 3.</p>
<p><b>b (2.5 marks)</b>: mul() returns C&amp;, i.e. *this by reference, so .mul(3) is called on b itself: 1 x 2 = 2, 2 x 3 = 6. Rule: to chain calls on the same object, return *this by reference.</p>`},
    {q: 'Explain, with the program from your slides that prints this for three objects s1, s2, s3, what the this pointer contains. Why are the three addresses different although display() exists only once in memory?', m: 4, ans: String.raw`
<pre><code>// this pointer holds the address of the invoking object (from your class slides)
#include &lt;iostream&gt;
using namespace std;

class sample {
    int x;
public:
    void display() {
        cout &lt;&lt; "Object's address = " &lt;&lt; this &lt;&lt; endl;
    }
    void setshow() {
        this-&gt;x = 20;                       // same as x = 20
        cout &lt;&lt; "content of x = " &lt;&lt; this-&gt;x &lt;&lt; endl;
    }
};

int main() {
    sample s1, s2, s3;
    s1.display();
    s2.display();
    s3.display();
    cout &lt;&lt; "&amp;s1 = " &lt;&lt; &amp;s1 &lt;&lt; " (same as the first line)" &lt;&lt; endl;
    s1.setshow();
    return 0;
}</code></pre>
<p>Sample output (addresses differ per run):</p>
<pre><code>Object's address = 0x7ffed6d7e6dc
Object's address = 0x7ffed6d7e6e0
Object's address = 0x7ffed6d7e6e4
&amp;s1 = 0x7ffed6d7e6dc (same as the first line)
content of x = 20</code></pre>
<p>Member function code is stored once and shared (1 mark). On each call the compiler passes the address of the calling object as the hidden argument this (1 mark): s1.display() is really display(&amp;s1). So this = &amp;s1, then &amp;s2, then &amp;s3 (1 mark). The addresses differ by sizeof(sample) = 4 because the three locals were placed next to each other; every member name x inside the function means this-&gt;x (1 mark).</p>`},
    {q: String.raw`Find and explain the errors, give the compiler messages, and correct the code.<pre><code>class Box {
    int l;
public:
    Box(int x) : l(x) {}
    void grow() { l++; }
    int get() const { l = l + 1; return l; }
};
int main() {
    const Box b(3);
    b.grow();
    return b.get();
}</code></pre>`, m: 5, ans: String.raw`
<pre><code>prog.cpp:6:25: error: assignment of member ‘Box::l’ in read-only object
prog.cpp:10:11: error: passing ‘const Box’ as ‘this’ argument discards qualifiers [-fpermissive]</code></pre>
<p><b>Error 1 (2 marks)</b>: get() is const, so this is const Box*; l = l + 1 writes a member: "assignment of member 'Box::l' in read-only object". Fix: <code>int get() const { return l; }</code> (or declare l mutable if the change is a cache/counter, not real state).</p>
<p><b>Error 2 (2 marks)</b>: b is a const object; grow() is not const, so calling it would let it modify b: "passing 'const Box' as 'this' argument discards qualifiers". Fix: make b non-const (<code>Box b(3);</code>) or do not call grow() on it.</p>
<p><b>Rule (1 mark)</b>: const objects call only const member functions; const member functions cannot modify non-mutable members.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm3-5',
  mod: 3,
  title: 'Static data members, static member functions, static objects',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">A static data member belongs to the class, not to any one object: all objects share one copy. Static member functions work with that shared data without needing an object. Counting objects is the classic exam program.</p>

<h2>1. Static data members</h2>
<div class="box def"><p class="t">Definition and rules</p>
<pre><code>class Car {
    static int count;          // declaration inside the class
};
int Car::count = 0;            // definition outside: allocates the memory</code></pre>
<ul>
<li>Only <b>one copy</b> exists, shared by all objects of the class, whatever the number of objects (even zero).</li>
<li>It must be <b>defined outside the class</b> (once, usually in the .cpp file) with the class name and ::. Without this definition the linker reports "undefined reference". (C++17 also allows <code>inline static int count = 0;</code> inside the class, and a <code>static const int</code> can be initialised in the class.)</li>
<li>If no initial value is given in the definition, it is zero-initialised.</li>
<li>Its lifetime is the whole program; it exists before any object is created.</li>
<li>It is <b>not</b> part of sizeof(object).</li>
<li>Access: <code>Car::count</code> (preferred) or through any object, <code>a.count</code>, if it is accessible.</li>
<li>Uses: counting objects, generating unique IDs, a shared rate of interest, a shared total.</li>
</ul></div>
<svg viewBox="0 0 420 140" class="fig" role="img" aria-label="Three objects a, b and c each have their own id field but all point to one shared static variable count">
<rect x="20" y="20" width="100" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="70" y="45" text-anchor="middle" class="t-blue" font-size="12">a: id = 1</text>
<rect x="160" y="20" width="100" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="210" y="45" text-anchor="middle" class="t-blue" font-size="12">b: id = 2</text>
<rect x="300" y="20" width="100" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="350" y="45" text-anchor="middle" class="t-blue" font-size="12">c: id = 3</text>
<rect x="140" y="95" width="140" height="35" rx="6" class="s-purple f-purple" stroke-width="2" stroke-dasharray="5 3"/><text x="210" y="117" text-anchor="middle" class="t-purple" font-size="12">Car::count = 3</text>
<line x1="70" y1="60" x2="170" y2="95" class="s-purple" stroke-width="1.5"/><line x1="210" y1="60" x2="210" y2="95" class="s-purple" stroke-width="1.5"/><line x1="350" y1="60" x2="250" y2="95" class="s-purple" stroke-width="1.5"/>
</svg>

<svg viewBox="0 0 520 170" class="fig" role="img" aria-label="Memory map: the static member count sits once in the static data area for the whole program, while objects a and b on the stack hold only their own id">
<rect x="10" y="10" width="230" height="150" rx="10" class="s-gray f-gray" stroke-width="2"/>
<text x="125" y="32" text-anchor="middle" font-size="13" fill="currentColor">Stack (local objects)</text>
<rect x="30" y="48" width="190" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="125" y="73" text-anchor="middle" font-size="12" class="t-blue">a { id } : sizeof = 4</text>
<rect x="30" y="100" width="190" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="125" y="125" text-anchor="middle" font-size="12" class="t-blue">b { id } : sizeof = 4</text>
<rect x="280" y="10" width="230" height="150" rx="10" class="s-purple f-purple" stroke-width="2"/>
<text x="395" y="32" text-anchor="middle" font-size="13" class="t-purple">Static data area</text>
<rect x="300" y="60" width="190" height="44" rx="6" class="s-purple f-bg" stroke-width="2"/><text x="395" y="87" text-anchor="middle" font-size="12" class="t-purple">Car::count (one copy)</text>
<text x="395" y="132" text-anchor="middle" font-size="11" class="t-mute">exists before any object,</text>
<text x="395" y="148" text-anchor="middle" font-size="11" class="t-mute">lives until the program ends</text>
</svg>
<div class="wex"><p class="lab">Worked example 0 (from your class slides: static data member)</p>
<p class="q">The slide defines <code>int sample::a;</code> with no initial value and displays it. What is printed?</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class sample {
private:
    static int a;               // declaration inside the class
public:
    void display();
};
int sample::a;                  // definition outside: zero-initialised
void sample::display() {
    cout &lt;&lt; "content of the static data member = " &lt;&lt; a &lt;&lt; endl;
}
int main() {
    sample s;
    s.display();
    return 0;
}</code></pre>
<pre><code>content of the static data member = 0</code></pre>
<p class="ans">Answer: 0, because a static member defined without an initialiser is zero-initialised (an ordinary local int would hold garbage).</p></div>
<h2>2. Static member functions</h2>
<div class="box formula"><p class="t">Rules (slides: a static member function can access only other static members; call it as class_name::function_name())</p>
<ul>
<li>Declared with static inside the class; called as <code>ClassName::f()</code> without any object (an object call also works).</li>
<li>Has <b>no this pointer</b>, so it can access only static data members and other static member functions directly.</li>
<li>Cannot be const or virtual.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Count the objects that currently exist, using a static counter updated by the constructor and destructor.</p>
<p class="sol">Solution</p>
<ol><li>count starts at 0; Car::getCount() works before any object exists.</li>
<li>a and b raise the count to 2; c inside the block raises it to 3.</li>
<li>At the end of the block c is destroyed: count 2. At the end of main b then a are destroyed (reverse order).</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Car {
    static int count;                  // declaration: ONE copy shared by all Car objects
    int id;
public:
    Car() { count++; id = count; cout &lt;&lt; "Car " &lt;&lt; id &lt;&lt; " built, count = " &lt;&lt; count &lt;&lt; endl; }
    ~Car() { count--; cout &lt;&lt; "Car " &lt;&lt; id &lt;&lt; " scrapped, count = " &lt;&lt; count &lt;&lt; endl; }
    static int getCount() { return count; }   // static member function
};

int Car::count = 0;                    // definition (memory) outside the class

int main() {
    cout &lt;&lt; "Initially: " &lt;&lt; Car::getCount() &lt;&lt; endl;   // works before any object exists
    Car a, b;
    {
        Car c;
        cout &lt;&lt; "Inside block: " &lt;&lt; Car::getCount() &lt;&lt; endl;
    }
    cout &lt;&lt; "After block: " &lt;&lt; a.getCount() &lt;&lt; endl;    // can also call through an object
    return 0;
}</code></pre>
<pre><code>Initially: 0
Car 1 built, count = 1
Car 2 built, count = 2
Car 3 built, count = 3
Inside block: 3
Car 3 scrapped, count = 2
After block: 2
Car 2 scrapped, count = 1
Car 1 scrapped, count = 0</code></pre>
<p class="ans">Answer: as shown. Note that id is an ordinary member, so each car remembers its own number.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict the output: one static and one ordinary member.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Item {
public:
    static int s;                      // shared
    int n;                             // one per object
};
int Item::s;                           // static data is zero-initialized if not given a value

int main() {
    Item a, b;
    a.n = 1;  b.n = 2;
    a.s = 10;                          // same variable as Item::s
    b.s = b.s + 5;                     // 10 + 5
    cout &lt;&lt; a.n &lt;&lt; " " &lt;&lt; b.n &lt;&lt; " " &lt;&lt; a.s &lt;&lt; " " &lt;&lt; b.s &lt;&lt; " " &lt;&lt; Item::s &lt;&lt; endl;
    cout &lt;&lt; "sizeof(Item) = " &lt;&lt; sizeof(Item) &lt;&lt; " (static s is not inside the object)" &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>a.n = 1 and b.n = 2 are separate.</li>
<li>Item::s is zero-initialised, a.s = 10 sets the shared copy, b.s = b.s + 5 makes it 15. a.s, b.s and Item::s are the same variable.</li>
<li>sizeof(Item) counts only n (4 bytes).</li></ol>
<pre><code>1 2 15 15 15
sizeof(Item) = 4 (static s is not inside the object)</code></pre>
<p class="ans">Answer: 1 2 15 15 15, and sizeof 4.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Give each Employee an automatic ID starting at 1001 and compute the average salary with a static function.</p>
<p class="sol">Solution</p>
<ol><li>static int nextId = 1001 is shared; the constructor takes nextId++ (use the value, then increment).</li>
<li>static double totalSalary accumulates every salary; average = (40000 + 52000 + 45500) / 3 = 137500 / 3 = 45833.33.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Employee {
    static int nextId;                 // shared counter used to hand out IDs
    static double totalSalary;
    int id;
    string name;
    double salary;
public:
    Employee(string n, double s) : id(nextId++), name(n), salary(s) { totalSalary += s; }
    void show() const { cout &lt;&lt; "E" &lt;&lt; id &lt;&lt; " " &lt;&lt; name &lt;&lt; " " &lt;&lt; salary &lt;&lt; endl; }
    static double average(int n) { return totalSalary / n; }
};

int Employee::nextId = 1001;
double Employee::totalSalary = 0;

int main() {
    Employee e[3] = { Employee("Arun", 40000), Employee("Bina", 52000), Employee("Chen", 45500) };
    for (int i = 0; i &lt; 3; i++) e[i].show();
    cout &lt;&lt; "Average salary = " &lt;&lt; Employee::average(3) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>E1001 Arun 40000
E1002 Bina 52000
E1003 Chen 45500
Average salary = 45833.3</code></pre>
<p class="ans">Answer: IDs 1001 to 1003 and average 45833.3 (cout shows 6 significant digits).</p></div>

<p>Error when a static function uses an ordinary member:</p>
<pre><code>class Car {
    static int count;
    int id;
public:
    static int getId() { return id; }   // ERROR: static function has no this, so no id
};
int Car::count = 0;
int main() { return 0; }</code></pre>
<pre><code>error: invalid use of member ‘Car::id’ in static member function</code></pre>

<div class="wex"><p class="lab">Worked example 3b (from your class slides: static member function)</p>
<p class="q">a starts at 5 and the constructor does ++a. display() is static. Predict the output.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class sample {
private:
    static int a;
public:
    sample();
    static void display();
};
int sample::a = 5;              // defined and initialised outside
sample::sample() { ++a; }       // every object adds 1 to the SHARED a
void sample::display() { cout &lt;&lt; "Value = " &lt;&lt; a &lt;&lt; endl; }

int main() {
    sample::display();          // no object needed
    sample s1, s2, s3;
    sample::display();
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><b>Before main:</b> sample::a = 5 (static storage, exists with no objects).</div>
<div class="st"><b>sample::display();</b> called through the class name, no object exists yet: prints <b>Value = 5</b>.</div>
<div class="st"><b>sample s1, s2, s3;</b> three constructor calls on the one shared a: 6, 7, 8.</div>
<div class="st"><b>sample::display();</b> prints <b>Value = 8</b>.</div>
</div>
<pre><code>Value = 5
Value = 8</code></pre>
<p class="ans">Answer: Value = 5, then Value = 8.</p></div>
<div class="wex"><p class="lab">Worked example 3c (CAT-2 Mar 2026 Chennai, Q4)</p>
<p class="q">An online learning platform tracks enrolments. Each Student object stores studentName and courseName; a static data member totalStudents counts all students. The constructor initialises the names and increments totalStudents; a static getTotalStudents() returns the count; an inline member function displayStudent() shows the names. Create at least three students, display each, then display the total using the static function.</p>
<p class="sol">Solution</p>
<ol><li>static int totalStudents is declared inside, defined once outside: int Student::totalStudents = 0;</li>
<li>The constructor runs once per object, so after three objects the count is 3.</li>
<li>displayStudent() is marked inline (any function defined inside the class already is).</li>
<li>getTotalStudents() is static: called as Student::getTotalStudents(), with no object.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Student {
    string studentName, courseName;
    static int totalStudents;                 // shared by all objects
public:
    Student(string s, string c) {
        studentName = s;
        courseName = c;
        totalStudents++;                       // one more enrolment
    }
    inline void displayStudent() {             // inline member function
        cout &lt;&lt; studentName &lt;&lt; " - " &lt;&lt; courseName &lt;&lt; endl;
    }
    static int getTotalStudents() { return totalStudents; }
};
int Student::totalStudents = 0;

int main() {
    Student s1("Anu", "SOOP"), s2("Bala", "SOOP"), s3("Chitra", "SOOP");
    s1.displayStudent();
    s2.displayStudent();
    s3.displayStudent();
    cout &lt;&lt; "Total enrolled = " &lt;&lt; Student::getTotalStudents() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Anu - SOOP
Bala - SOOP
Chitra - SOOP
Total enrolled = 3</code></pre>
<p class="ans">Answer: as shown. Marks in the paper: class with static member, constructor and static function (5), inline display and main (5).</p></div>
<div class="box exam"><p class="t">Asked in CAT-2 Mar 2026 Chennai (Q4, 10 marks), CAT-2 D2 2025-26 (Q4B), CAT-2 E1 2025-26 (Q3) and FAT D1 April 2026 (Q5)</p><p>Static members appear in almost every CAT-2 and FAT. All four questions are solved in this lesson (worked examples and the exam bank below).</p></div>
<h2>3. Static objects (and static local variables)</h2>
<p>A local variable or object declared <code>static</code> inside a function is created the <b>first time</b> control passes through its definition, keeps its value between calls, and is destroyed <b>after main ends</b>. A static local int is initialised only once.</p>
<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Predict the output: a static object and an automatic object inside a function called twice.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Logger {
    string tag;
public:
    Logger(string t) : tag(t) { cout &lt;&lt; "Logger " &lt;&lt; tag &lt;&lt; " created" &lt;&lt; endl; }
    ~Logger() { cout &lt;&lt; "Logger " &lt;&lt; tag &lt;&lt; " destroyed" &lt;&lt; endl; }
};

void work(int i) {
    static Logger s("S");            // static object: built on the FIRST call only
    Logger local("L" + to_string(i));// automatic object: built and destroyed every call
    cout &lt;&lt; "work(" &lt;&lt; i &lt;&lt; ") done" &lt;&lt; endl;
}

int main() {
    cout &lt;&lt; "main starts" &lt;&lt; endl;
    work(1);
    work(2);
    cout &lt;&lt; "main ends" &lt;&lt; endl;
    return 0;                        // static object S is destroyed after main returns
}</code></pre>
<p class="sol">Solution</p>
<ol><li>First call: S is created (first time only), then L1; at the end of the call L1 is destroyed, S survives.</li>
<li>Second call: S already exists, so only L2 is created and destroyed.</li>
<li>S is destroyed after "main ends", when the program finishes.</li></ol>
<pre><code>main starts
Logger S created
Logger L1 created
work(1) done
Logger L1 destroyed
Logger L2 created
work(2) done
Logger L2 destroyed
main ends
Logger S destroyed</code></pre>
<p class="ans">Answer: as shown. "Logger S created" appears once.</p></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Ordinary data member</th><th class="l">Static data member</th></tr>
<tr><td class="l">Copies</td><td class="l">one per object</td><td class="l">one per class</td></tr>
<tr><td class="l">Created</td><td class="l">with each object</td><td class="l">at program start</td></tr>
<tr><td class="l">Initialised</td><td class="l">by the constructor</td><td class="l">in its definition outside the class (default 0)</td></tr>
<tr><td class="l">Accessed by</td><td class="l">obj.member</td><td class="l">Class::member or obj.member</td></tr>
<tr><td class="l">Usable in static functions</td><td class="l">no</td><td class="l">yes</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 5 (CAT-2 D2 2025-26, Q4B: correct all the errors)</p>
<p class="q">Rewrite the program after correcting all errors, without changing the access specifiers or adding member functions.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Student
{ int rollNo;
public:
    static int count;
    Student(int rollNo) { rollNo = rollNo; count++; }
    void display() { cout &lt;&lt; rollNo &lt;&lt; endl; }
};
int main()
{ Student s1;
    s1.rollNo = 101;
    s1.display();
    cout&lt;&lt;count;
    return 0;
}</code></pre>
<p>g++ reports:</p>
<pre><code>prog.cpp:11:11: error: no matching function for call to ‘Student::Student()’
prog.cpp:12:8: error: ‘int Student::rollNo’ is private within this context
prog.cpp:14:11: error: ‘count’ was not declared in this scope</code></pre>
<p class="sol">Solution</p>
<ol><li><code>rollNo = rollNo;</code> assigns the parameter to itself (no error message, but a logic bug): write <code>this-&gt;rollNo = rollNo;</code>.</li>
<li>The static member is only declared: add <code>int Student::count = 0;</code> outside the class (otherwise the linker reports "undefined reference to Student::count").</li>
<li><code>Student s1;</code> needs a default constructor, which does not exist: write <code>Student s1(101);</code>.</li>
<li><code>s1.rollNo = 101;</code> touches a private member: delete it (the constructor now sets rollNo; we may not change access or add a setter).</li>
<li><code>cout &lt;&lt; count;</code>: count is in class scope: write <code>Student::count</code>.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Student
{ int rollNo;
public:
    static int count;
    Student(int rollNo) { this-&gt;rollNo = rollNo; count++; }   // fix 1: this-&gt;
    void display() { cout &lt;&lt; rollNo &lt;&lt; endl; }
};
int Student::count = 0;                                      // fix 2: define static
int main()
{ Student s1(101);                                           // fix 3 + 4: use the constructor
    s1.display();
    cout &lt;&lt; Student::count &lt;&lt; endl;                          // fix 5: class scope
    return 0;
}</code></pre>
<pre><code>101
1</code></pre>
<p class="ans">Answer: five fixes as listed; output 101 and 1.</p></div>
<div class="tool"><p class="tt">Static counter simulator <span>create and destroy Car objects; watch the one shared count</span></p>
<div class="row"><button type="button" class="btn p" data-x="mk">Create a Car</button><button type="button" class="btn" data-x="rm">Destroy newest</button><button type="button" class="btn" data-x="rs">Reset</button></div>
<div class="out" data-x="out">No objects yet. Car::count = 0 (the static member exists even with no objects).</div></div>
<div class="reveal"><button type="button" class="btn">Try it first: why does this static function not compile?</button><div hidden>
<pre><code>class Car {
    int id;
    static int count;
public:
    static int getId() { return id; }
};
int Car::count = 0;
int main() { return Car::getId(); }</code></pre>
<pre><code>prog.cpp:5:33: error: invalid use of member ‘Car::id’ in static member function</code></pre>
<p>getId() is static, so it has no this and no object whose id it could read. Either make getId() non-static or give it an object parameter: <code>static int getId(const Car &amp;c) { return c.id; }</code>.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting <code>int Car::count = 0;</code> outside the class: linker error "undefined reference to Car::count".</li>
<li>Writing static again in the outside definition: <code>static int Car::count = 0;</code> is an error.</li>
<li>Initialising the counter in the constructor (<code>count = 0;</code>): every new object would reset it.</li>
<li>Using an ordinary member or this inside a static function.</li>
<li>Saying a static local object is destroyed when the function returns. It lives until the program ends.</li>
<li>Printing a public static member as plain <code>count</code> from main: it lives in class scope, so write <code>Student::count</code>.</li>
<li>Using static data where each object needs its own value: one shared variable cannot track individual objects (a limitation asked in CAT-2 E1).</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>Every "count the objects" answer needs four lines the examiner looks for: <code>static int count;</code> inside, <code>int X::count = 0;</code> outside, <code>count++</code> in every constructor (and <code>count--</code> in the destructor if it counts live objects), and a <code>static</code> getter called as <code>X::getCount()</code>.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Static data member</div><div class="bk">One copy per class, shared by all objects; defined once outside the class; zero by default; not in sizeof(object).</div></div>
<div class="flip"><div class="fr">Definition syntax</div><div class="bk">int Car::count = 0;  (no static keyword outside).</div></div>
<div class="flip"><div class="fr">Static member function</div><div class="bk">No this; uses only static members; called as Car::getCount(); cannot be const or virtual.</div></div>
<div class="flip"><div class="fr">Static local object</div><div class="bk">Built on the first call only; keeps state; destroyed after main.</div></div>
<div class="flip"><div class="fr">Missing outside definition</div><div class="bk">Linker error: undefined reference to Car::count.</div></div>
<div class="flip"><div class="fr">Uses of static members</div><div class="bk">Counting objects, auto IDs, shared rate/total, issued-today counters.</div></div>
<div class="flip"><div class="fr">Limitations (CAT-2 E1)</div><div class="bk">Static functions cannot touch non-static data; one shared value cannot describe individual objects; overuse acts like global data.</div></div>
</div>
`,
  quiz: [
    {q: "How many copies of a static data member exist when 5 objects of the class are alive?", o: ["5", "1", "0", "6"], a: 1, w: "One copy per class, shared by all objects. Five or six copies would be ordinary members; zero is wrong because the static exists even with no objects."},
    {q: "Where must a non-inline static data member be defined?", o: ["Inside the constructor", "Outside the class, using ClassName::", "In main", "It need not be defined"], a: 1, w: "The class body only declares it; the definition allocates storage, e.g. int Car::count = 0; Initialising in the constructor would reset it for every object, and main is the wrong scope."},
    {q: "A static member function can directly access", o: ["only static members", "only non-static members", "all members", "no members"], a: 0, w: "It has no this pointer, so it has no object whose ordinary members it could use. It can still reach non-static members through an object passed to it."},
    {q: "A static int member with no initial value in its definition starts at", o: ["garbage", "0", "1", "-1"], a: 1, w: "Static storage is zero-initialised. Garbage values belong to automatic locals; 1 and -1 have no basis."},
    {q: "Function f() contains a static local object S and is called 3 times. S's constructor runs", o: ["3 times", "once", "never", "only at the end"], a: 1, w: "A static local object is built the first time control reaches it. Later calls reuse the same object, so it is not built 3 times, and it is built at the first call, not at the end."},
    {q: "A class has int n and static int s. With 4-byte int, sizeof the class is", o: ["4", "8", "0", "depends on the number of objects"], a: 0, w: "Static members are stored outside objects. So the size is just the one int, regardless of how many objects exist."},
    {q: "Which call is valid with no object of class Car existing?", o: ["Car.getCount()", "Car::getCount() if getCount is static", "this->getCount()", "getCount(Car)"], a: 1, w: "Static member functions are called through the class name. Car.getCount() uses a dot on a type, this does not exist outside members, and getCount(Car) passes a type as an argument."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
int next() {
    static int n = 10;
    int m = 10;
    n++; m++;
    return n + m;
}
int main() {
    cout &lt;&lt; next() &lt;&lt; " ";
    cout &lt;&lt; next() &lt;&lt; " ";
    cout &lt;&lt; next() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["22 23 24", "22 22 22", "21 22 23", "22 24 26"], a: 0, w: "n is a static local: initialised once and keeps its value (11, 12, 13). m is re-created as 10 on every call and becomes 11. So 22, 23, 24."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class A {
public:
    static int s;
    int k;
    A() { s += 2; k = s; }
};
int A::s = 1;
int main() {
    A x, y, z;
    cout &lt;&lt; x.k &lt;&lt; y.k &lt;&lt; z.k &lt;&lt; A::s &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["3577", "3333", "7777", "1357"], a: 0, w: "s starts at 1 and each constructor adds 2 before copying it into its own k: x.k = 3, y.k = 5, z.k = 7, and the shared s ends at 7."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class T {
    static int live;
public:
    T() { live++; }
    ~T() { live--; }
    static int get() { return live; }
};
int T::live = 0;
void f() { T a, b; cout &lt;&lt; T::get(); }
int main() {
    T x;
    f();
    cout &lt;&lt; T::get();
    T *p = new T;
    cout &lt;&lt; T::get();
    delete p;
    cout &lt;&lt; T::get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["3121", "3131", "1121", "3221"], a: 0, w: "x makes live 1; inside f, a and b make 3 (printed); they die on return: 1 (printed); new makes 2 (printed); delete brings it back to 1."},
    {q: "Your slides define int sample::a; with no initial value and print it. The output is", o: ["garbage", "0", "1", "a compile error"], a: 1, w: "Static storage is zero-initialised. Only automatic (local, non-static) variables start with garbage. The definition without a value is legal."},
    {q: "In the slide program, int sample::a = 5; the constructor does ++a; main calls sample::display() (prints a), then creates s1, s2, s3 and calls display() again. The two values printed are", o: ["5 and 5", "5 and 8", "6 and 8", "0 and 3"], a: 1, w: "The first call happens before any object exists: 5. Three constructors increment the one shared copy: 8."},
    {q: "Which line correctly defines the static member declared as static int count; inside class Student?", o: ["static int Student::count = 0;", "int Student::count = 0;", "int count = 0;", "Student::static int count = 0;"], a: 1, w: "The outside definition repeats the type and the class name with ::, but NOT the word static. Plain int count would be an unrelated global."},
    {q: "A static member function getIssued() of class Book tries to return the non-static member id. The result is", o: ["the id of the last Book created", "0", "compile error: invalid use of member in static member function", "a linker error"], a: 2, w: "A static function has no this, so there is no object whose id could be used; the compiler rejects it."},
    {q: "Which is a genuine limitation of static data members?", o: ["They cannot be private", "They are copied into every object, wasting memory", "Every object sees the same value, so per-object behaviour cannot be tracked with them", "They cannot be changed after initialisation"], a: 2, w: "One shared copy is the point of static, and also its limit: it cannot record per-object data. Static members can be private, are not stored in objects, and can be modified freely."}
  ],
  exam: [
    {q: 'Explain static data members, static member functions and static objects in C++. Write a program for a bus ticket counter: a class Ticket with static members seatsLeft (3 initially) and booked, a constructor that books a seat if available, and a static function status() that prints the counts.', m: 10, ans: String.raw`
<p><b>Theory</b>: static data member: one copy per class, defined outside the class, zero-initialised by default, lives for the whole program. Static member function: called with Class::f(), no this, uses only static members. Static object: created the first time its definition runs and destroyed after main.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Ticket {
    static int seatsLeft;            // shared by every Ticket object
    static int booked;
    string passenger;
    int seatNo;
public:
    Ticket(string name) : passenger(name), seatNo(0) {
        if (seatsLeft &gt; 0) {
            seatsLeft--;
            booked++;
            seatNo = booked;
            cout &lt;&lt; passenger &lt;&lt; " got seat " &lt;&lt; seatNo &lt;&lt; endl;
        } else {
            cout &lt;&lt; passenger &lt;&lt; ": sorry, bus is full" &lt;&lt; endl;
        }
    }
    static void status() {           // static: uses only static data
        cout &lt;&lt; "Booked " &lt;&lt; booked &lt;&lt; ", seats left " &lt;&lt; seatsLeft &lt;&lt; endl;
    }
};

int Ticket::seatsLeft = 3;
int Ticket::booked = 0;

int main() {
    Ticket::status();
    Ticket t1("Hari"), t2("Isha");
    Ticket::status();
    Ticket t3("Jai"), t4("Kavya");
    Ticket::status();
    return 0;
}</code></pre>
<pre><code>Booked 0, seats left 3
Hari got seat 1
Isha got seat 2
Booked 2, seats left 1
Jai got seat 3
Kavya: sorry, bus is full
Booked 3, seats left 0</code></pre>
<p>Kavya's object is still created (the constructor runs) but gets no seat, because seatsLeft is already 0.</p>`},
    {q: 'Write a C++ program to count the number of objects of a class that are currently alive, using a static data member and a static member function. Show the output when objects are created in main and in an inner block.', m: 8, ans: String.raw`
<p>The constructor increments the shared counter and the destructor decrements it; getCount() is static so it can be called before any object exists.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Car {
    static int count;                  // declaration: ONE copy shared by all Car objects
    int id;
public:
    Car() { count++; id = count; cout &lt;&lt; "Car " &lt;&lt; id &lt;&lt; " built, count = " &lt;&lt; count &lt;&lt; endl; }
    ~Car() { count--; cout &lt;&lt; "Car " &lt;&lt; id &lt;&lt; " scrapped, count = " &lt;&lt; count &lt;&lt; endl; }
    static int getCount() { return count; }   // static member function
};

int Car::count = 0;                    // definition (memory) outside the class

int main() {
    cout &lt;&lt; "Initially: " &lt;&lt; Car::getCount() &lt;&lt; endl;   // works before any object exists
    Car a, b;
    {
        Car c;
        cout &lt;&lt; "Inside block: " &lt;&lt; Car::getCount() &lt;&lt; endl;
    }
    cout &lt;&lt; "After block: " &lt;&lt; a.getCount() &lt;&lt; endl;    // can also call through an object
    return 0;
}</code></pre>
<pre><code>Initially: 0
Car 1 built, count = 1
Car 2 built, count = 2
Car 3 built, count = 3
Inside block: 3
Car 3 scrapped, count = 2
After block: 2
Car 2 scrapped, count = 1
Car 1 scrapped, count = 0</code></pre>`},
    {q: 'Differentiate between an ordinary data member and a static data member. Why can a static member function not access ordinary data members?', m: 6, ans: String.raw`
<p>Use the comparison table in section 3: copies (per object vs per class), creation time, initialisation, access syntax, memory (inside vs outside the object, not counted in sizeof).</p>
<p>A static member function is not called through an object and so receives no this pointer. Ordinary members exist separately in each object; without this, the function has no way to know whose member to use. It can still use ordinary members of an object passed to it as a parameter, for example obj.id.</p>`}
,
    {q: 'An online learning platform tracks how many students enroll in a course. Each student object stores the student name and course name, while the total number of enrolled students is shared among all objects. Write a class Student with studentName, courseName and a static data member totalStudents; a constructor that initialises the names and increments totalStudents; a static member function getTotalStudents(); and an inline member function displayStudent(). Create at least three Student objects, display each student and finally the total using the static function. (CAT-2 Mar 2026 Chennai, Q4)', m: 10, ans: String.raw`
<p><b>Class, static member and constructor (5 marks)</b>; <b>inline function and main (5 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Student {
    string studentName, courseName;
    static int totalStudents;                 // shared by all objects
public:
    Student(string s, string c) {
        studentName = s;
        courseName = c;
        totalStudents++;                       // one more enrolment
    }
    inline void displayStudent() {             // inline member function
        cout &lt;&lt; studentName &lt;&lt; " - " &lt;&lt; courseName &lt;&lt; endl;
    }
    static int getTotalStudents() { return totalStudents; }
};
int Student::totalStudents = 0;

int main() {
    Student s1("Anu", "SOOP"), s2("Bala", "SOOP"), s3("Chitra", "SOOP");
    s1.displayStudent();
    s2.displayStudent();
    s3.displayStudent();
    cout &lt;&lt; "Total enrolled = " &lt;&lt; Student::getTotalStudents() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Anu - SOOP
Bala - SOOP
Chitra - SOOP
Total enrolled = 3</code></pre>
<p>Key points: totalStudents is declared static inside and defined once outside (int Student::totalStudents = 0;); it is incremented in the constructor, so it equals the number of objects made; getTotalStudents() is static and is called with the class name; displayStudent() is inline (explicitly, and also because it is defined inside the class).</p>`},
    {q: 'Write a C++ program to design a class BankAccount that stores account number, account holder name and balance as private members, with public functions to deposit, withdraw (after checking sufficient balance) and display. Use a constructor to initialise the account and a destructor that displays a message when the object is destroyed. Demonstrate the this pointer inside the member functions. Also include a static data member for the total number of accounts and a static member function to display this count. Create multiple objects in main and demonstrate all operations. (FAT D1 April 2026, Q5)', m: 10, ans: String.raw`
<p><b>Class with constructor/destructor (3), deposit/withdraw/display with this (3), static count and function (2), main and output (2)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class BankAccount {
    long accNo;
    string holder;
    double balance;
    static int totalAccounts;                       // shared count
public:
    BankAccount(long accNo, string holder, double balance) {
        this-&gt;accNo = accNo;                        // this resolves the name clash
        this-&gt;holder = holder;
        this-&gt;balance = balance;
        totalAccounts++;
        cout &lt;&lt; "Account " &lt;&lt; this-&gt;accNo &lt;&lt; " opened" &lt;&lt; endl;
    }
    ~BankAccount() {
        cout &lt;&lt; "Account " &lt;&lt; accNo &lt;&lt; " closed" &lt;&lt; endl;
        totalAccounts--;
    }
    BankAccount&amp; deposit(double amt) {
        if (amt &gt; 0) this-&gt;balance += amt;
        return *this;                               // allows chaining
    }
    BankAccount&amp; withdraw(double amt) {
        if (amt &gt; this-&gt;balance)
            cout &lt;&lt; "Insufficient balance in " &lt;&lt; accNo &lt;&lt; " for " &lt;&lt; amt &lt;&lt; endl;
        else
            this-&gt;balance -= amt;
        return *this;
    }
    void display() const {
        cout &lt;&lt; accNo &lt;&lt; "  " &lt;&lt; holder &lt;&lt; "  balance = " &lt;&lt; balance &lt;&lt; endl;
    }
    static void showCount() { cout &lt;&lt; "Total accounts = " &lt;&lt; totalAccounts &lt;&lt; endl; }
};
int BankAccount::totalAccounts = 0;

int main() {
    BankAccount::showCount();
    BankAccount a(1001, "Ishaan", 5000), b(1002, "Fatima", 2000);
    BankAccount::showCount();
    a.deposit(1500).withdraw(3000);                 // 5000 + 1500 - 3000 = 3500
    b.withdraw(2500);                               // refused
    b.deposit(500);
    a.display();
    b.display();
    {
        BankAccount c(1003, "Gokul", 100);
        BankAccount::showCount();
    }
    BankAccount::showCount();
    return 0;
}</code></pre>
<pre><code>Total accounts = 0
Account 1001 opened
Account 1002 opened
Total accounts = 2
Insufficient balance in 1002 for 2500
1001  Ishaan  balance = 3500
1002  Fatima  balance = 2500
Account 1003 opened
Total accounts = 3
Account 1003 closed
Total accounts = 2
Account 1002 closed
Account 1001 closed</code></pre>
<p>Trace: a = 5000 + 1500 - 3000 = 3500 (deposit returns *this, so withdraw is chained on a). b: 2500 &gt; 2000 is refused, then +500 = 2500. c is created in a block, so the count rises to 3 and falls back to 2 when c's destructor runs at the closing brace. a and b are destroyed at the end of main in reverse order (1002 then 1001).</p>`},
    {q: 'A library management system maintains book details and tracks the total number of books issued in a day using a static data member shared by all Book objects, while default, parameterized and copy constructors initialise book ID, title and author, and a destructor displays a message when a book object is removed. Write the program, and analyse the limitations of static members, constructors and destructors in object-oriented design. (CAT-2 E1 2025-26, Q3)', m: 10, ans: String.raw`
<p><b>Program (6 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Book {
    int id;
    string title, author;
    static int issuedToday;                         // shared by all Book objects
public:
    Book() : id(0), title("Untitled"), author("Unknown") {               // default
        cout &lt;&lt; "Default ctor: " &lt;&lt; title &lt;&lt; endl;
    }
    Book(int i, string t, string a) : id(i), title(t), author(a) {        // parameterized
        cout &lt;&lt; "Param ctor: " &lt;&lt; title &lt;&lt; endl;
    }
    Book(const Book &amp;b) : id(b.id + 1000), title(b.title), author(b.author) {   // copy
        cout &lt;&lt; "Copy ctor: " &lt;&lt; title &lt;&lt; " (copy id " &lt;&lt; id &lt;&lt; ")" &lt;&lt; endl;
    }
    ~Book() { cout &lt;&lt; "Destructor: book " &lt;&lt; id &lt;&lt; " removed" &lt;&lt; endl; }
    void issue() { issuedToday++; cout &lt;&lt; "Issued " &lt;&lt; title &lt;&lt; endl; }
    void show() const { cout &lt;&lt; id &lt;&lt; " | " &lt;&lt; title &lt;&lt; " | " &lt;&lt; author &lt;&lt; endl; }
    static int getIssued() {
        // return id;   ERROR: a static function cannot use non-static members
        return issuedToday;
    }
};
int Book::issuedToday = 0;

int main() {
    Book b1;
    Book b2(101, "Let_Us_C", "Kanetkar");
    Book b3(b2);
    b2.issue();
    b3.issue();
    b1.show(); b2.show(); b3.show();
    cout &lt;&lt; "Books issued today = " &lt;&lt; Book::getIssued() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Default ctor: Untitled
Param ctor: Let_Us_C
Copy ctor: Let_Us_C (copy id 1101)
Issued Let_Us_C
Issued Let_Us_C
0 | Untitled | Unknown
101 | Let_Us_C | Kanetkar
1101 | Let_Us_C | Kanetkar
Books issued today = 2
Destructor: book 1101 removed
Destructor: book 101 removed
Destructor: book 0 removed</code></pre>
<p>(The copy gets id + 1000 only to make it visible which object is which.)</p>
<p><b>Limitations (4 marks)</b>:</p>
<ul>
<li><b>Static members</b>: a static function has no this, so it cannot read non-static members (the commented return id; fails: "invalid use of member in static member function"). All objects share one value, so per-object behaviour (which book was issued how often) cannot be tracked with it; overuse makes static data act like global variables and couples objects.</li>
<li><b>Constructors</b>: cannot return a value (so failure must be reported another way, e.g. exceptions, Module 5), are not inherited, and cannot be virtual.</li>
<li><b>Destructors</b>: take no parameters, so they cannot be overloaded; exactly one per class. For automatic objects the time of destruction is fixed by scope (end of block, reverse order); for heap objects it depends on delete, and a forgotten delete means the destructor never runs.</li>
</ul>`},
    {q: String.raw`Rewrite the following C++ program after correcting all the errors. Do not modify the existing access specifiers or introduce new member functions. (CAT-2 D2 2025-26, Q4B)<pre><code>#include &lt;iostream&gt;
using namespace std;
class Student
{ int rollNo;
public:
    static int count;
    Student(int rollNo) { rollNo = rollNo; count++; }
    void display() { cout &lt;&lt; rollNo &lt;&lt; endl; }
};
int main()
{ Student s1;
    s1.rollNo = 101;
    s1.display();
    cout&lt;&lt;count;
    return 0;
}</code></pre>`, m: 4, ans: String.raw`
<p>Compiler errors:</p>
<pre><code>prog.cpp:11:11: error: no matching function for call to ‘Student::Student()’
prog.cpp:12:8: error: ‘int Student::rollNo’ is private within this context
prog.cpp:14:11: error: ‘count’ was not declared in this scope</code></pre>
<p>Fixes (1 mark each for any four): this-&gt;rollNo = rollNo; define int Student::count = 0; outside the class; create the object with the constructor Student s1(101); remove s1.rollNo = 101 (private); print Student::count.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Student
{ int rollNo;
public:
    static int count;
    Student(int rollNo) { this-&gt;rollNo = rollNo; count++; }   // fix 1: this-&gt;
    void display() { cout &lt;&lt; rollNo &lt;&lt; endl; }
};
int Student::count = 0;                                      // fix 2: define static
int main()
{ Student s1(101);                                           // fix 3 + 4: use the constructor
    s1.display();
    cout &lt;&lt; Student::count &lt;&lt; endl;                          // fix 5: class scope
    return 0;
}</code></pre>
<pre><code>101
1</code></pre>`}
  ],
  init: function (root) {
    var mk = root.querySelector('[data-x="mk"]'), rm = root.querySelector('[data-x="rm"]'),
        rs = root.querySelector('[data-x="rs"]'), out = root.querySelector('[data-x="out"]');
    if (!mk || !rm || !rs || !out) return;
    var live = [], nextId = 1;
    function show(msg) {
      var objs = live.length ? live.map(function (i) { return '[Car ' + i + ']'; }).join(' ') : '(none)';
      out.textContent = msg + '\nObjects alive: ' + objs + '\nCar::count = ' + live.length + '   (one shared copy)\nnext id = ' + nextId + '   (static, never goes back)';
      out.style.whiteSpace = 'pre-line';
    }
    mk.addEventListener('click', function () {
      if (live.length >= 8) { show('Limit of 8 objects in this demo.'); return; }
      live.push(nextId); nextId++;
      show('Constructor ran for Car ' + live[live.length - 1] + ': count++');
    });
    rm.addEventListener('click', function () {
      if (!live.length) { show('Nothing to destroy.'); return; }
      var id = live.pop();
      show('Destructor ran for Car ' + id + ' (newest first, like the end of a block): count--');
    });
    rs.addEventListener('click', function () { live = []; nextId = 1; show('Program restarted.'); });
  }
});

COURSE.lessons.push({
  id: 'm3-6',
  mod: 3,
  title: 'Friend functions and friend classes',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">A friend is a non-member function, or another class, that the class allows to read its private and protected members. Friends are useful when one function needs the private data of two different classes.</p>

<h2>1. Friend function</h2>
<p>Your slides list the problem friends solve: (1) only member functions can access private data; (2) non-member functions cannot; (3) making the data public would break data hiding; (4) a friend is a special mechanism that lets a chosen non-member function access private data; (5) it may be declared or defined inside the class; (6) the keyword friend tells the compiler it is not a member.</p>
<div class="box formula"><p class="t">Syntax (slides)</p>
<pre><code>class second;                                   // forward declaration if needed
class first {
    ...
    friend returntype functionname(parameters);  // friend function
    friend class second;                         // friend class
    friend void Report::print(first);            // friend member function
};
returntype functionname(parameters) { ... }       // defined like a normal function</code></pre></div>
<svg viewBox="0 0 520 170" class="fig" role="img" aria-label="Two classes Alpha and Beta each grant friendship to one function maxOf, which reaches into both private sections">
<rect x="10" y="10" width="170" height="110" rx="10" class="s-blue f-blue" stroke-width="2"/>
<text x="95" y="32" text-anchor="middle" font-size="13" class="t-blue">class Alpha</text>
<rect x="25" y="44" width="140" height="30" rx="6" class="s-red f-red" stroke-width="1.5"/><text x="95" y="64" text-anchor="middle" font-size="12" class="t-red">private: a</text>
<text x="95" y="96" text-anchor="middle" font-size="11" fill="currentColor">friend int maxOf(...)</text>
<rect x="340" y="10" width="170" height="110" rx="10" class="s-green f-green" stroke-width="2"/>
<text x="425" y="32" text-anchor="middle" font-size="13" class="t-green">class Beta</text>
<rect x="355" y="44" width="140" height="30" rx="6" class="s-red f-red" stroke-width="1.5"/><text x="425" y="64" text-anchor="middle" font-size="12" class="t-red">private: b</text>
<text x="425" y="96" text-anchor="middle" font-size="11" fill="currentColor">friend int maxOf(...)</text>
<rect x="185" y="125" width="150" height="38" rx="8" class="s-purple f-purple" stroke-width="2"/>
<text x="260" y="149" text-anchor="middle" font-size="12" class="t-purple">maxOf(Alpha, Beta)</text>
<path d="M210 125 L150 74" class="s-purple" stroke-width="2" fill="none"/><circle cx="150" cy="74" r="4" class="d-purple"/>
<path d="M310 125 L370 74" class="s-purple" stroke-width="2" fill="none"/><circle cx="370" cy="74" r="4" class="d-purple"/>
<text x="260" y="100" text-anchor="middle" font-size="11" class="t-mute">non-member, no this,</text>
<text x="260" y="114" text-anchor="middle" font-size="11" class="t-mute">called as maxOf(x, y)</text>
</svg>
<div class="box def"><p class="t">Definition and properties (learn these for "list the key characteristics")</p>
<pre><code>class A {
    int x;
    friend void show(A obj);   // declaration with the keyword friend, anywhere in the class
};
void show(A obj) { cout &lt;&lt; obj.x; }   // defined like an ordinary function</code></pre>
<ul>
<li>It is <b>not a member</b>: no this pointer, no <code>A::</code> in its definition, called like a normal function: <code>show(a)</code>, not <code>a.show()</code>.</li>
<li>It accesses members through an object (usually passed as an argument): <code>obj.x</code>.</li>
<li>The friend declaration may be in the private or public section; it makes no difference.</li>
<li>A function may be a friend of several classes (needs a <b>forward declaration</b> of the later class).</li>
<li>Friendship is <b>granted</b>, not taken; it is <b>not inherited</b>, <b>not transitive</b> (a friend of my friend is not my friend) and <b>not mutual</b> (A friend of B does not make B a friend of A).</li>
<li>Main use: functions that operate on two classes, and operator overloading where the left operand is not an object (cout &lt;&lt; obj, 2 * obj; Module 4).</li>
<li>Drawback: it weakens encapsulation, so use it sparingly.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Find the larger of the private values of two objects of different classes using one friend function.</p>
<p class="sol">Solution</p>
<ol><li>maxOf must be a friend of both Alpha and Beta.</li>
<li>Alpha's friend declaration mentions Beta before Beta is defined, so write class Beta; (forward declaration) at the top.</li>
<li>Define maxOf after both classes, without friend and without any class name.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Beta;                          // forward declaration: Alpha's friend needs the name Beta

class Alpha {
    int a;
public:
    Alpha(int x) : a(x) { }
    friend int maxOf(const Alpha &amp;p, const Beta &amp;q);
};

class Beta {
    int b;
public:
    Beta(int y) : b(y) { }
    friend int maxOf(const Alpha &amp;p, const Beta &amp;q);
};

int maxOf(const Alpha &amp;p, const Beta &amp;q) {   // no 'friend', no 'Alpha::' here
    return (p.a &gt; q.b) ? p.a : q.b;          // may read both private members
}

int main() {
    Alpha x(42);
    Beta y(57);
    cout &lt;&lt; "Larger value = " &lt;&lt; maxOf(x, y) &lt;&lt; endl;   // called like an ordinary function
    return 0;
}</code></pre>
<pre><code>Larger value = 57</code></pre>
<p class="ans">Answer: 57.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Exchange the private values of objects of two different classes with a friend function.</p>
<p class="sol">Solution</p>
<ol><li>Pass both objects by reference (A &amp;x, B &amp;y); by value would swap copies and leave a and b unchanged.</li>
<li>Use a temporary: t = 10, x.val = 20, y.val = 10.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class B;

class A {
    int val;
public:
    A(int v) : val(v) { }
    void show() const { cout &lt;&lt; "A.val = " &lt;&lt; val &lt;&lt; endl; }
    friend void exchange(A &amp;x, B &amp;y);
};

class B {
    int val;
public:
    B(int v) : val(v) { }
    void show() const { cout &lt;&lt; "B.val = " &lt;&lt; val &lt;&lt; endl; }
    friend void exchange(A &amp;x, B &amp;y);
};

void exchange(A &amp;x, B &amp;y) {          // references, so the real objects change
    int t = x.val;
    x.val = y.val;
    y.val = t;
}

int main() {
    A a(10);
    B b(20);
    exchange(a, b);
    a.show();
    b.show();
    return 0;
}</code></pre>
<pre><code>A.val = 20
B.val = 10</code></pre>
<p class="ans">Answer: A.val = 20, B.val = 10.</p></div>

<div class="wex"><p class="lab">Worked example 2b (from your class slides: friend function display)</p>
<p class="q">The slide class sample has a private x and declares <code>friend void display(sample);</code>. Run it with input 25.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class sample {
private:
    int x;
public:
    void getdata();
    friend void display(sample);       // friend declaration
};
void sample::getdata() {
    cout &lt;&lt; "Enter a value for x" &lt;&lt; endl;
    cin &gt;&gt; x;
}
void display(sample s) {               // no sample::, no friend keyword here
    cout &lt;&lt; "Entered number: " &lt;&lt; s.x &lt;&lt; endl;   // private x through the object
}
int main() {
    sample ob;
    ob.getdata();
    cout &lt;&lt; "Accessing the private data by non-member function" &lt;&lt; endl;
    display(ob);                       // called like a normal function
    return 0;
}</code></pre>
<pre><code>Enter a value for x
Accessing the private data by non-member function
Entered number: 25</code></pre>
<p class="ans">Answer: display reaches s.x although it is not a member. The slide's second version marks getdata() and display() inline ("friend function with inline substitution"): the output is identical; inline only affects how the call is compiled.</p></div>
<div class="wex"><p class="lab">Worked example 2c (from your class slides: two classes having the same friend)</p>
<p class="q">first has private x, second has private y; int sum(first, second) is a friend of both. Input 10 and 20.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class second;                          // forward declaration
class first {
private:
    int x;
public:
    void getdata() { cout &lt;&lt; "enter a value for x" &lt;&lt; endl; cin &gt;&gt; x; }
    void display() { cout &lt;&lt; "entered number is (x) = " &lt;&lt; x &lt;&lt; endl; }
    friend int sum(first, second);
};
class second {
private:
    int y;
public:
    void getdata() { cout &lt;&lt; "enter a value for y" &lt;&lt; endl; cin &gt;&gt; y; }
    void display() { cout &lt;&lt; "entered number is (y) = " &lt;&lt; y &lt;&lt; endl; }
    friend int sum(first, second);
};
int sum(first one, second two) {       // friend of BOTH classes
    return one.x + two.y;
}
int main() {
    first f;
    second s;
    f.getdata();
    s.getdata();
    f.display();
    s.display();
    cout &lt;&lt; "Sum of the two private data variables (x+y) = " &lt;&lt; sum(f, s) &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><b>Line 3, <code>class second;</code></b> Forward declaration: tells the compiler "second is a class" so that the friend declaration inside first may mention it.</div>
<div class="st"><b>Inside first:</b> <code>friend int sum(first, second);</code> grants sum access to x.</div>
<div class="st"><b>Inside second:</b> the same declaration grants sum access to y. Both classes must grant it; one grant alone would give a "y is private" error.</div>
<div class="st"><b>Definition of sum:</b> after both classes, so both are complete. No friend keyword, no class name: <code>int sum(first one, second two)</code>.</div>
<div class="st"><b>Run:</b> x = 10, y = 20, sum(f, s) returns 30.</div>
</div>
<pre><code>enter a value for x
enter a value for y
entered number is (x) = 10
entered number is (y) = 20
Sum of the two private data variables (x+y) = 30</code></pre>
<p class="ans">Answer: 30.</p></div>
<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A friend of one class: compute the mean of two private numbers.</p>
<p class="sol">Solution</p>
<ol><li>The object is passed to mean() because a friend has no this pointer.</li>
<li>(25 + 40) / 2.0 = 32.5. Dividing by 2 (int) would give 32.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Sample {
    int a, b;
public:
    void set(int x, int y) { a = x; b = y; }
    friend float mean(Sample s);     // friend of one class, takes the object as argument
};

float mean(Sample s) { return (s.a + s.b) / 2.0f; }

int main() {
    Sample s;
    s.set(25, 40);
    cout &lt;&lt; "Mean = " &lt;&lt; mean(s) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Mean = 32.5</code></pre>
<p class="ans">Answer: 32.5.</p></div>

<h2>2. Friend class</h2>
<p><code>friend class Auditor;</code> inside Account makes <b>every</b> member function of Auditor a friend of Account. Account cannot automatically see Auditor's private members (not mutual).</p>
<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Let an Auditor class read and update the private balance of an Account.</p>
<p class="sol">Solution</p>
<ol><li>Declare friend class Auditor; inside Account.</li>
<li>inspect prints 20000; addInterest adds 5 percent: 20000 + 1000 = 21000.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Account {
    string owner;
    double balance;
    friend class Auditor;            // every member function of Auditor is a friend
public:
    Account(string o, double b) : owner(o), balance(b) { }
};

class Auditor {
public:
    void inspect(const Account &amp;a) {
        cout &lt;&lt; a.owner &lt;&lt; " has " &lt;&lt; a.balance &lt;&lt; endl;   // private access allowed
    }
    void addInterest(Account &amp;a, double pct) { a.balance += a.balance * pct / 100; }
};

int main() {
    Account acc("Nila", 20000);
    Auditor au;
    au.inspect(acc);
    au.addInterest(acc, 5);
    au.inspect(acc);
    return 0;
}</code></pre>
<pre><code>Nila has 20000
Nila has 21000</code></pre>
<p class="ans">Answer: 20000 then 21000.</p></div>

<div class="wex"><p class="lab">Worked example 4b (from your class slides: friend class)</p>
<p class="q">class first grants friendship to class second; second::disp(first) prints first's private x. Input 7.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class first {
    friend class second;          // second may use first's private members
private:
    int x;
public:
    void getdata();
};
class second {
public:
    void disp(first temp);
};
inline void first::getdata() {
    cout &lt;&lt; "enter a number:" &lt;&lt; endl;
    cin &gt;&gt; x;
}
inline void second::disp(first temp) {
    cout &lt;&lt; "entered number is = " &lt;&lt; temp.x &lt;&lt; endl;
}
int main() {
    first f;
    second s;
    f.getdata();
    s.disp(f);
    return 0;
}</code></pre>
<pre><code>enter a number:
entered number is = 7</code></pre>
<p class="ans">Answer: entered number is = 7. As the slide stresses, the public members of second can use the private members of first, but first's functions cannot access second's private members: friendship is one-way.</p></div>
<div class="wex"><p class="lab">Worked example 4c (CAT-2 Mar 2026 Chennai, Q2: secure banking system)</p>
<p class="q">Class Account keeps accountNumber and balance private. The Audit Department needs a friend class Auditor with auditAccount() to display them, and a friend function performTransaction() must update the balance with a deposit. Implement it and evaluate how friends give controlled access while keeping security.</p>
<p class="sol">Solution</p>
<ol><li>Access specifiers: accountNumber and balance private (2 marks).</li>
<li>Declarations: <code>friend void performTransaction(Account &amp;, double);</code> and <code>friend class Auditor;</code> inside Account (2 marks). Pass Account by reference so the deposit changes the real object.</li>
<li>Implementation (3 marks): 12000 + 3500 = 15500; a negative deposit is rejected.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Auditor;                                   // forward declaration

class Account {
private:                                         // hidden from other classes
    long accountNumber;
    double balance;
public:
    Account(long no, double bal) : accountNumber(no), balance(bal) {}
    friend void performTransaction(Account &amp;a, double deposit);   // friend function
    friend class Auditor;                                         // friend class
};

void performTransaction(Account &amp;a, double deposit) {
    if (deposit &lt;= 0) { cout &lt;&lt; "Invalid deposit" &lt;&lt; endl; return; }
    a.balance += deposit;                        // updates the private balance
    cout &lt;&lt; "Deposited " &lt;&lt; deposit &lt;&lt; " into " &lt;&lt; a.accountNumber &lt;&lt; endl;
}

class Auditor {
public:
    void auditAccount(const Account &amp;a) {
        cout &lt;&lt; "AUDIT: account " &lt;&lt; a.accountNumber
             &lt;&lt; ", balance " &lt;&lt; a.balance &lt;&lt; endl;
    }
};

int main() {
    Account acc(50012345, 12000);
    Auditor aud;
    aud.auditAccount(acc);
    performTransaction(acc, 3500);
    performTransaction(acc, -10);
    aud.auditAccount(acc);
    // acc.balance = 0;   ERROR: still private for everyone else
    return 0;
}</code></pre>
<pre><code>AUDIT: account 50012345, balance 12000
Deposited 3500 into 50012345
Invalid deposit
AUDIT: account 50012345, balance 15500</code></pre>
<p class="ans">Evaluation (3 marks): only the two named parties get access, and only because Account itself granted it; every other class and main still get "is private within this context". The friend function validates the deposit, so the rule lives in one place. The cost: Account's privacy now depends on Auditor and performTransaction being correct, so friendship should be granted sparingly.</p></div>
<div class="box exam"><p class="t">Friend questions in your past papers</p><p>CAT-2 Mar 2026 Chennai Q2 (above), CAT-2 D2 2025-26 Q3 (compare stock of two Inventory objects), CAT-2 E1 2025-26 Q4 (AuditSystem friend class, compareAccounts() friend function and security drawbacks), FAT D2 April 2026 Q6 (friend accessing private and protected members, characteristics) and FAT D1 April 2026 Q6 (Inventory, Sales, friend function and Report friend class). All are solved in the exam bank of this lesson.</p></div>
<h2>3. A member function of another class as friend</h2>
<p>Instead of the whole class, one member function can be made a friend: <code>friend void Report::print(const Marks &amp;m);</code>. The order matters: Report must be fully defined (so the compiler knows print exists) before Marks names it, and print's body must come after Marks is complete.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Marks;                         // forward declaration

class Report {
public:
    void print(const Marks &amp;m);      // declared, defined after Marks is complete
};

class Marks {
    int theory, lab;
public:
    Marks(int t, int l) : theory(t), lab(l) { }
    friend void Report::print(const Marks &amp;m);   // only this ONE function is a friend
};

void Report::print(const Marks &amp;m) {
    cout &lt;&lt; "Theory " &lt;&lt; m.theory &lt;&lt; " + Lab " &lt;&lt; m.lab &lt;&lt; " = " &lt;&lt; m.theory + m.lab &lt;&lt; endl;
}

int main() {
    Marks m(68, 24);
    Report r;
    r.print(m);
    return 0;
}</code></pre>
<pre><code>Theory 68 + Lab 24 = 92</code></pre>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Member function</th><th class="l">Friend function</th></tr>
<tr><td class="l">Belongs to the class</td><td class="l">yes</td><td class="l">no</td></tr>
<tr><td class="l">this pointer</td><td class="l">yes</td><td class="l">no</td></tr>
<tr><td class="l">Called as</td><td class="l">obj.f()</td><td class="l">f(obj)</td></tr>
<tr><td class="l">Defined outside with</td><td class="l">Class::f</td><td class="l">just f</td></tr>
<tr><td class="l">Inherited</td><td class="l">yes</td><td class="l">no</td></tr>
<tr><td class="l">Can serve two classes</td><td class="l">no</td><td class="l">yes</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing <code>friend</code> or <code>Alpha::</code> in the definition outside the class.</li>
<li>Calling a friend through an object: <code>x.maxOf(x, y)</code>. It is not a member.</li>
<li>Using private members directly inside a friend (<code>return a;</code>) instead of through an object (<code>p.a</code>).</li>
<li>Missing forward declaration when a friend function takes an object of a class defined later.</li>
<li>Claiming friendship is mutual or inherited.</li>
<li>Passing the object by value to a friend that must change it: the change hits a copy. Use a reference.</li>
</ul></div>
<svg viewBox="0 0 520 150" class="fig" role="img" aria-label="Friendship rules: A grants friendship to B, B grants to C; B can see A, but A cannot see B (not mutual) and C cannot see A (not transitive); a class D derived from B gets nothing (not inherited)">
<rect x="10" y="50" width="90" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="55" y="75" text-anchor="middle" font-size="13" class="t-blue">A</text>
<rect x="200" y="50" width="90" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="245" y="75" text-anchor="middle" font-size="13" class="t-green">B</text>
<rect x="400" y="50" width="90" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="445" y="75" text-anchor="middle" font-size="13" class="t-amber">C</text>
<rect x="200" y="110" width="90" height="34" rx="6" class="s-gray f-gray" stroke-width="2"/><text x="245" y="132" text-anchor="middle" font-size="12" fill="currentColor">D : B</text>
<path d="M200 62 L100 62" class="s-green" stroke-width="2"/><circle cx="100" cy="62" r="4" class="d-green"/>
<text x="150" y="54" text-anchor="middle" font-size="11" class="t-green">B sees A</text>
<path d="M100 80 L200 80" class="s-red" stroke-width="2" stroke-dasharray="5 3"/>
<text x="150" y="98" text-anchor="middle" font-size="11" class="t-red">A cannot see B</text>
<path d="M400 62 L290 62" class="s-green" stroke-width="2"/><circle cx="290" cy="62" r="4" class="d-green"/>
<text x="345" y="54" text-anchor="middle" font-size="11" class="t-green">C sees B</text>
<path d="M445 50 C 400 5, 110 5, 60 48" fill="none" class="s-red" stroke-width="2" stroke-dasharray="5 3"/>
<text x="250" y="20" text-anchor="middle" font-size="11" class="t-red">C cannot see A (not transitive)</text>
<text x="380" y="132" text-anchor="middle" font-size="11" class="t-red">D gets no access to A</text>
<text x="380" y="146" text-anchor="middle" font-size="11" class="t-red">(not inherited)</text>
</svg>
<div class="reveal"><button type="button" class="btn">Try it first: which peek() fails?</button><div hidden>
<pre><code>class A {
    int x = 1;
    friend class B;
};
class B {
    int y = 2;
public:
    int peek(A a) { return a.x; }
};
class C {
public:
    int peek(A a) { return a.x; }
};
int main() { return 0; }</code></pre>
<pre><code>prog.cpp:12:30: error: ‘int A::x’ is private within this context</code></pre>
<p>B::peek compiles because A named B as a friend. C::peek fails: C was never granted friendship. Being in the same file, or being a friend of a friend, gives nothing.</p></div></div>
<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">Friend function</th><th class="l">Friend class</th><th class="l">Friend member function</th></tr>
<tr><td class="l">Declared as</td><td class="l">friend int f(A);</td><td class="l">friend class B;</td><td class="l">friend void R::print(A);</td></tr>
<tr><td class="l">Who gets access</td><td class="l b">one free function</td><td class="l y">every member of B</td><td class="l g">one member of R</td></tr>
<tr><td class="l">Breadth of access</td><td class="l g">narrow</td><td class="l r">widest</td><td class="l g">narrowest</td></tr>
<tr><td class="l">Ordering need</td><td class="l">forward declaration if it takes a later class</td><td class="l">none</td><td class="l">R fully defined before A</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip</p><p>"Analyse the security drawbacks of friendship" (CAT-2 E1) is worth 3-4 marks: say (1) it breaks encapsulation by exposing private data to outside code; (2) the class must trust the friend's correctness; (3) a friend class exposes everything to all its members, so prefer a single friend function or friend member function; (4) friends are not inherited or transitive, which limits but does not remove the risk; (5) changes to private data now affect friends too (tighter coupling).</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Friend function</div><div class="bk">A non-member function granted access to private and protected members by the class itself.</div></div>
<div class="flip"><div class="fr">How is a friend called?</div><div class="bk">Like a normal function: display(ob), not ob.display(). It has no this pointer.</div></div>
<div class="flip"><div class="fr">Forward declaration</div><div class="bk">class second; written before class first when first's friend declaration mentions second.</div></div>
<div class="flip"><div class="fr">Friend class</div><div class="bk">friend class B; inside A: every member function of B can use A's private members (not the reverse).</div></div>
<div class="flip"><div class="fr">Three NOTs of friendship</div><div class="bk">Not mutual, not transitive, not inherited.</div></div>
<div class="flip"><div class="fr">Where to write the friend declaration?</div><div class="bk">Anywhere in the class; private/public makes no difference.</div></div>
<div class="flip"><div class="fr">Main drawback</div><div class="bk">Weakens encapsulation and couples the friend to the class's private layout.</div></div>
<div class="flip"><div class="fr">Typical uses</div><div class="bk">Functions needing two classes' private data; operators like cout &lt;&lt; obj (Module 4).</div></div>
</div>
`,
  quiz: [
    {q: "A friend function of class A is", o: ["a member of A", "not a member of A but can access its private members", "a static member of A", "a member of every class"], a: 1, w: "Friends are non-members granted access. A friend is not a member, static or otherwise, and friendship applies only to the class that grants it."},
    {q: "If class B is a friend of class A, then", o: ["A can access B's private members", "B's member functions can access A's private members", "both can access each other", "derived classes of B are also friends of A"], a: 1, w: "Friendship is one-way and not inherited. A gets nothing from B, the relationship is not mutual, and B's derived classes are not friends of A."},
    {q: "Why is class Beta; written before class Alpha in a program with a friend function of both?", o: ["To define Beta early", "Forward declaration so Beta can be named in Alpha's friend declaration", "To make Beta abstract", "It is optional style"], a: 1, w: "The friend prototype mentions Beta, which must at least be declared. It does not define Beta, has nothing to do with abstract classes, and omitting it is a compile error."},
    {q: "A friend function is invoked as", o: ["obj.f()", "f(obj)", "A::f()", "this->f()"], a: 1, w: "Like an ordinary function, usually with the object as an argument. obj.f(), A::f() and this->f() are member-call forms, but a friend is not a member."},
    {q: "Does a friend function have a this pointer?", o: ["Yes", "No", "Only if it is inline", "Only for const objects"], a: 1, w: "this exists only in non-static member functions. Being inline or working on const objects does not create a this pointer."},
    {q: "Placing the friend declaration in the private section of the class", o: ["makes it a private friend that cannot be called", "has no effect on its meaning", "is a compile error", "makes it static"], a: 1, w: "Access specifiers do not apply to friend declarations. It is neither an error nor a way to hide or make the friend static."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class N {
    int v;
public:
    N(int x) : v(x) {}
    friend void dbl(N n);
    friend void dblRef(N &amp;n);
    int get() const { return v; }
};
void dbl(N n)     { n.v *= 2; }
void dblRef(N &amp;n) { n.v *= 2; }
int main() {
    N a(5);
    dbl(a);
    cout &lt;&lt; a.get() &lt;&lt; " ";
    dblRef(a);
    dblRef(a);
    cout &lt;&lt; a.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["5 20", "10 40", "5 10", "10 20"], a: 0, w: "dbl takes the object by value, so it doubles a copy: a stays 5. dblRef works on a itself twice: 5 x 2 x 2 = 20."},
    {q: String.raw`What does g++ say about this code?<pre><code>#include &lt;iostream&gt;
using namespace std;
class sample {
    int x = 4;
public:
    friend void display(sample s);
};
void display(sample s) { cout &lt;&lt; s.x; }
int main() {
    sample ob;
    ob.display();
    return 0;
}</code></pre>`, o: ["prints 4", "error: 'class sample' has no member named 'display'", "error: display is private", "prints garbage"], a: 1, w: "A friend is not a member, so it cannot be called with the dot operator. Write display(ob)."},
    {q: String.raw`In the slide program, class first contains friend class second; Which access is ALLOWED?`, o: ["second's member functions read first's private x", "first's member functions read second's private members", "main reads first's private x", "a class derived from second reads first's x"], a: 0, w: "Friendship is granted one way (first trusts second), is not mutual, does not extend to main and is not inherited by second's derived classes."},
    {q: "Why is class second; written before class first in the slide program with friend int sum(first, second)?", o: ["To make second a friend of first", "So that the name second is known when first's friend declaration uses it", "To create an object of second", "It is optional style only"], a: 1, w: "A forward declaration introduces the class name. Without it, the compiler meets an unknown type second inside first and reports an error. It grants no friendship and creates no object."},
    {q: "A friend function of class Student wants to read a protected member grade. It", o: ["cannot, friends see only private members", "can, friends get the same access as members (private and protected)", "can only if Student is a struct", "can only through a public getter"], a: 1, w: "Friendship grants access to every non-public member, private and protected alike (FAT D2 Q6)."},
    {q: "If A is a friend of B and B is a friend of C, then A can access C's private members", o: ["Yes, friendship is transitive", "No, friendship is not transitive", "Only through B's objects", "Only if C is derived from B"], a: 1, w: "A friend of a friend is not a friend. C must name A explicitly; inheritance does not create friendship either."},
    {q: "Which situation most justifies a friend function?", o: ["A getter for one private member", "A function that must read the private data of objects of two different classes", "Any function that prints an object", "Making a class faster"], a: 1, w: "A single member function cannot belong to two classes, so a friend of both is the natural fix. For one class a member function or getter is better; friends do not speed anything up."},
    {q: "Which statement about friend functions is FALSE?", o: ["It is declared with the keyword friend inside the class", "Its definition outside the class repeats the friend keyword and the class name", "It can be a friend of more than one class", "It has no this pointer"], a: 1, w: "The outside definition is written like an ordinary function, without friend and without ClassName::. The other three statements are true."},
    {q: "In CAT-2 Mar 2026, performTransaction() must update an Account's private balance. Its best parameter type is", o: ["Account a", "Account &a", "const Account &a", "Account *a = nullptr only"], a: 1, w: "A non-const reference lets the friend change the caller's real object. By value changes a copy; const forbids changes; a pointer works but nullptr-only makes no sense."}
  ],
  exam: [
    {q: 'Create two classes DM and DB that store distances in metres-centimetres and feet-inches respectively. Write a friend function that adds one object of DM and one object of DB and returns the result as a DM object. Display the result.', m: 10, ans: String.raw`
<p>Plan: convert both to centimetres (1 inch = 2.54 cm, 1 foot = 12 inches), add, then convert back to metres and centimetres. The function must be a friend of both classes; forward-declare DB.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class DB;                                    // forward declaration

class DM {                                   // metres and centimetres
    int m;
    double cm;
public:
    DM(int a = 0, double b = 0) : m(a), cm(b) { }
    void show() const { cout &lt;&lt; m &lt;&lt; " m " &lt;&lt; cm &lt;&lt; " cm" &lt;&lt; endl; }
    friend DM add(const DM &amp;d1, const DB &amp;d2);
};

class DB {                                   // feet and inches
    int ft;
    double in;
public:
    DB(int a = 0, double b = 0) : ft(a), in(b) { }
    void show() const { cout &lt;&lt; ft &lt;&lt; " ft " &lt;&lt; in &lt;&lt; " in" &lt;&lt; endl; }
    friend DM add(const DM &amp;d1, const DB &amp;d2);
};

DM add(const DM &amp;d1, const DB &amp;d2) {
    double cm1 = d1.m * 100 + d1.cm;                  // DM in centimetres
    double cm2 = (d2.ft * 12 + d2.in) * 2.54;         // DB in centimetres (1 in = 2.54 cm)
    double total = cm1 + cm2;
    int metres = (int)(total / 100);
    return DM(metres, total - metres * 100);
}

int main() {
    DM a(2, 50);                             // 250 cm
    DB b(3, 4);                              // 40 in = 101.6 cm
    cout &lt;&lt; "First : "; a.show();
    cout &lt;&lt; "Second: "; b.show();
    DM sum = add(a, b);
    cout &lt;&lt; "Sum   : "; sum.show();          // 351.6 cm = 3 m 51.6 cm
    return 0;
}</code></pre>
<pre><code>First : 2 m 50 cm
Second: 3 ft 4 in
Sum   : 3 m 51.6 cm</code></pre>
<p>Check: 2 m 50 cm = 250 cm; 3 ft 4 in = 40 in = 101.6 cm; total 351.6 cm = 3 m 51.6 cm.</p>`},
    {q: 'What is a friend function? List its characteristics. Write a program in which a single friend function finds the larger of the private data of two different classes.', m: 8, ans: String.raw`
<p><b>Definition</b>: a non-member function declared with the keyword friend inside a class, giving it access to that class's private and protected members.</p>
<p><b>Characteristics</b>: not in the class's scope; no this; cannot be called using an object; usually takes objects as arguments and uses the dot operator; can be declared in any section; can be a friend of more than one class; friendship is not inherited, not mutual, not transitive.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Beta;                          // forward declaration: Alpha's friend needs the name Beta

class Alpha {
    int a;
public:
    Alpha(int x) : a(x) { }
    friend int maxOf(const Alpha &amp;p, const Beta &amp;q);
};

class Beta {
    int b;
public:
    Beta(int y) : b(y) { }
    friend int maxOf(const Alpha &amp;p, const Beta &amp;q);
};

int maxOf(const Alpha &amp;p, const Beta &amp;q) {   // no 'friend', no 'Alpha::' here
    return (p.a &gt; q.b) ? p.a : q.b;          // may read both private members
}

int main() {
    Alpha x(42);
    Beta y(57);
    cout &lt;&lt; "Larger value = " &lt;&lt; maxOf(x, y) &lt;&lt; endl;   // called like an ordinary function
    return 0;
}</code></pre>
<pre><code>Larger value = 57</code></pre>`},
    {q: 'Explain friend classes and friend member functions with programs. Compare a friend function with a member function.', m: 8, ans: String.raw`
<p><b>Friend class</b>: friend class Auditor; inside Account gives all of Auditor's functions access to Account's private members.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Account {
    string owner;
    double balance;
    friend class Auditor;            // every member function of Auditor is a friend
public:
    Account(string o, double b) : owner(o), balance(b) { }
};

class Auditor {
public:
    void inspect(const Account &amp;a) {
        cout &lt;&lt; a.owner &lt;&lt; " has " &lt;&lt; a.balance &lt;&lt; endl;   // private access allowed
    }
    void addInterest(Account &amp;a, double pct) { a.balance += a.balance * pct / 100; }
};

int main() {
    Account acc("Nila", 20000);
    Auditor au;
    au.inspect(acc);
    au.addInterest(acc, 5);
    au.inspect(acc);
    return 0;
}</code></pre>
<pre><code>Nila has 20000
Nila has 21000</code></pre>
<p><b>Friend member function</b>: only one function of another class, e.g. friend void Report::print(const Marks &amp;); (see section 3; Report must be defined first).</p>
<p><b>Comparison</b>: the six-row table in section 3.</p>`},
    {q: 'A banking software company is developing a secure system to manage customer accounts. Class Account stores accountNumber and balance, which must not be accessed directly by other classes. The Audit Department needs special access to verify balances, and a transaction function must update the balance. (1) Create class Account with appropriate access specifiers. (2) Declare a friend function performTransaction() that modifies the balance and a friend class Auditor that can display the account details. (3) Implement performTransaction() to update the balance with a deposit and Auditor::auditAccount() to display the account number and balance. (4) Evaluate how friend functions and friend classes give controlled access while maintaining security. (CAT-2 Mar 2026 Chennai, Q2)', m: 10, ans: String.raw`
<p><b>(1) and (2), 4 marks; (3), 3 marks</b>:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Auditor;                                   // forward declaration

class Account {
private:                                         // hidden from other classes
    long accountNumber;
    double balance;
public:
    Account(long no, double bal) : accountNumber(no), balance(bal) {}
    friend void performTransaction(Account &amp;a, double deposit);   // friend function
    friend class Auditor;                                         // friend class
};

void performTransaction(Account &amp;a, double deposit) {
    if (deposit &lt;= 0) { cout &lt;&lt; "Invalid deposit" &lt;&lt; endl; return; }
    a.balance += deposit;                        // updates the private balance
    cout &lt;&lt; "Deposited " &lt;&lt; deposit &lt;&lt; " into " &lt;&lt; a.accountNumber &lt;&lt; endl;
}

class Auditor {
public:
    void auditAccount(const Account &amp;a) {
        cout &lt;&lt; "AUDIT: account " &lt;&lt; a.accountNumber
             &lt;&lt; ", balance " &lt;&lt; a.balance &lt;&lt; endl;
    }
};

int main() {
    Account acc(50012345, 12000);
    Auditor aud;
    aud.auditAccount(acc);
    performTransaction(acc, 3500);
    performTransaction(acc, -10);
    aud.auditAccount(acc);
    // acc.balance = 0;   ERROR: still private for everyone else
    return 0;
}</code></pre>
<pre><code>AUDIT: account 50012345, balance 12000
Deposited 3500 into 50012345
Invalid deposit
AUDIT: account 50012345, balance 15500</code></pre>
<p><b>(4) Evaluation, 3 marks</b>: access is granted by Account itself to exactly two named parties; all other code still gets "is private within this context", so the data stays hidden from the rest of the program. performTransaction validates the amount, so balance can change only through checked code. Auditor only reads (it takes a const reference). Risk: the friend and friend class can bypass the interface, so they must be trusted and kept small; friendship is not inherited or transitive, which stops it from spreading.</p>`},
    {q: 'Show how a friend function can access the private and protected members of a class with an example program. Also list the key characteristics of a friend function. (FAT D2 April 2026, Q6)', m: 10, ans: String.raw`
<p><b>Program (5 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Student {
private:
    int marks;
protected:
    string grade;
public:
    Student(int m) : marks(m) { grade = (m &gt;= 90) ? "S" : (m &gt;= 80) ? "A" : "B"; }
    friend void report(const Student &amp;s);     // friend of Student
};

void report(const Student &amp;s) {
    // a friend can use BOTH private and protected members
    cout &lt;&lt; "Marks (private) = " &lt;&lt; s.marks &lt;&lt; ", grade (protected) = " &lt;&lt; s.grade &lt;&lt; endl;
}

int main() {
    Student a(93), b(84);
    report(a);
    report(b);
    return 0;
}</code></pre>
<pre><code>Marks (private) = 93, grade (protected) = S
Marks (private) = 84, grade (protected) = A</code></pre>
<p><b>Characteristics (5 marks, any eight)</b>: (1) declared inside the class with the keyword friend, defined outside like a normal function (no friend, no ::); (2) not a member, so not in the class's scope; (3) has no this pointer, so it reaches members through an object argument (s.marks); (4) called like a normal function: report(a); (5) can access private and protected members; (6) the declaration may appear in any section, private or public; (7) can be a friend of several classes (needs forward declarations); (8) friendship is granted, not taken; not inherited, not transitive, not mutual; (9) may be declared inline; (10) weakens encapsulation, so use sparingly.</p>`},
    {q: 'Write a C++ program with two classes Inventory (product name, available quantity, unit price) and Sales (quantity sold), with private data and member functions to read and display. Define a friend function that calculates the total sales amount from the quantity sold and unit price and also determines the remaining stock after the sale. Create another class Report declared as a friend class of both Inventory and Sales to display a complete sales summary. Demonstrate both in main(). (FAT D1 April 2026, Q6)', m: 10, ans: String.raw`
<p><b>Classes (3), friend function (3), friend class Report (2), main and output (2)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Sales;                                  // forward declaration
class Report;

class Inventory {
    string product;
    int quantity;
    double unitPrice;
public:
    void read() { cin &gt;&gt; product &gt;&gt; quantity &gt;&gt; unitPrice; }
    void display() const {
        cout &lt;&lt; "Product " &lt;&lt; product &lt;&lt; ", stock " &lt;&lt; quantity &lt;&lt; ", price " &lt;&lt; unitPrice &lt;&lt; endl;
    }
    friend double processSale(Inventory &amp;inv, const Sales &amp;s);
    friend class Report;
};

class Sales {
    int qtySold;
public:
    void read() { cin &gt;&gt; qtySold; }
    void display() const { cout &lt;&lt; "Quantity sold " &lt;&lt; qtySold &lt;&lt; endl; }
    friend double processSale(Inventory &amp;inv, const Sales &amp;s);
    friend class Report;
};

// friend of both: total sale amount, and stock reduced
double processSale(Inventory &amp;inv, const Sales &amp;s) {
    if (s.qtySold &gt; inv.quantity) {
        cout &lt;&lt; "Not enough stock" &lt;&lt; endl;
        return 0;
    }
    inv.quantity -= s.qtySold;
    return s.qtySold * inv.unitPrice;
}

class Report {                                // friend class of both
public:
    void summary(const Inventory &amp;inv, const Sales &amp;s, double amount) {
        cout &lt;&lt; "--- Sales summary ---" &lt;&lt; endl;
        cout &lt;&lt; "Item: " &lt;&lt; inv.product &lt;&lt; endl;
        cout &lt;&lt; "Sold: " &lt;&lt; s.qtySold &lt;&lt; " x " &lt;&lt; inv.unitPrice &lt;&lt; " = " &lt;&lt; amount &lt;&lt; endl;
        cout &lt;&lt; "Remaining stock: " &lt;&lt; inv.quantity &lt;&lt; endl;
    }
};

int main() {
    Inventory inv;
    Sales s;
    inv.read();
    s.read();
    inv.display();
    s.display();
    double amount = processSale(inv, s);
    Report r;
    r.summary(inv, s, amount);
    return 0;
}</code></pre>
<p>Input <code>Notebook 120 45.5 30</code>. Output:</p>
<pre><code>Product Notebook, stock 120, price 45.5
Quantity sold 30
--- Sales summary ---
Item: Notebook
Sold: 30 x 45.5 = 1365
Remaining stock: 90</code></pre>
<p>Check: 30 x 45.5 = 1365; 120 - 30 = 90. processSale takes Inventory by reference because it changes the stock, and Sales by const reference because it only reads. Both classes need forward declarations of Sales and Report because Inventory's friend declarations mention them first.</p>`},
    {q: 'A Merchandise Management System uses three classes: Product (product ID, name, base price), Inventory (quantity available, declared private) and SalesRecord (total revenue from units sold and price). (a) Explain why a friend function is required to compare the stock quantities of two products. (b) Write the class definitions with appropriate members. (c) Implement a friend function that compares the stock of two Inventory objects and displays which product has greater stock. Relevant code snippets with justification are enough. (CAT-2 D2 2025-26, Q3)', m: 10, ans: String.raw`
<p><b>(a) Why a friend (3 marks)</b>: quantity is private to Inventory. A comparison needs the quantity of two objects at once and is not naturally an action of either one; a non-member function cannot see private data unless Inventory grants friendship. A friend keeps quantity hidden from everyone else (no public setter or getter needed) while allowing this one trusted comparison.</p>
<p><b>(b) and (c) (7 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Product {
public:
    int id;
    string name;
    double basePrice;
    Product(int i, string n, double p) : id(i), name(n), basePrice(p) {}
};

class Inventory {
    int quantity;                                  // private, as required
public:
    Product item;
    Inventory(Product p, int q) : quantity(q), item(p) {}
    void sell(int units) { if (units &lt;= quantity) quantity -= units; }
    friend void compareStock(const Inventory &amp;a, const Inventory &amp;b);
};

class SalesRecord {
    int unitsSold;
    double revenue;
public:
    SalesRecord(const Product &amp;p, int units) : unitsSold(units), revenue(units * p.basePrice) {}
    void show() const { cout &lt;&lt; "Units sold " &lt;&lt; unitsSold &lt;&lt; ", revenue " &lt;&lt; revenue &lt;&lt; endl; }
};

void compareStock(const Inventory &amp;a, const Inventory &amp;b) {   // reads private quantity of both
    cout &lt;&lt; a.item.name &lt;&lt; ": " &lt;&lt; a.quantity &lt;&lt; ", " &lt;&lt; b.item.name &lt;&lt; ": " &lt;&lt; b.quantity &lt;&lt; endl;
    if (a.quantity &gt; b.quantity)      cout &lt;&lt; a.item.name &lt;&lt; " has greater stock" &lt;&lt; endl;
    else if (b.quantity &gt; a.quantity) cout &lt;&lt; b.item.name &lt;&lt; " has greater stock" &lt;&lt; endl;
    else                              cout &lt;&lt; "Equal stock" &lt;&lt; endl;
}

int main() {
    Product p1(1, "Kettle", 1200), p2(2, "Toaster", 1800);
    Inventory i1(p1, 40), i2(p2, 35);
    SalesRecord r1(p1, 12);
    i1.sell(12);
    r1.show();
    compareStock(i1, i2);
    return 0;
}</code></pre>
<pre><code>Units sold 12, revenue 14400
Kettle: 28, Toaster: 35
Toaster has greater stock</code></pre>
<p>Check: Kettle stock 40 - 12 = 28; revenue 12 x 1200 = 14400; 35 &gt; 28, so the Toaster has greater stock.</p>`},
    {q: 'A financial auditing company keeps account balance and transaction history as private members of class Account. Class AuditSystem must occasionally read the private transaction data, and a separate function compareAccounts() must compare the balances of two accounts to detect suspicious activity. Explain how friend functions and friend classes can be implemented for this system, and analyse the potential design and security drawbacks of friendship. (CAT-2 E1 2025-26, Q4)', m: 10, ans: String.raw`
<p><b>Implementation (6 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Account {
    int id;
    double balance;
    double history[10];                // private transaction history
    int n = 0;
public:
    Account(int i, double b) : id(i), balance(b) {}
    void transact(double amt) {        // + deposit, - withdrawal
        if (balance + amt &lt; 0 || n == 10) return;
        balance += amt;
        history[n++] = amt;
    }
    friend class AuditSystem;                                  // whole class trusted
    friend void compareAccounts(const Account &amp;a, const Account &amp;b);
};

class AuditSystem {
public:
    void report(const Account &amp;a) {
        cout &lt;&lt; "Account " &lt;&lt; a.id &lt;&lt; ": balance " &lt;&lt; a.balance &lt;&lt; ", transactions:";
        for (int i = 0; i &lt; a.n; i++) cout &lt;&lt; " " &lt;&lt; a.history[i];
        cout &lt;&lt; endl;
    }
};

void compareAccounts(const Account &amp;a, const Account &amp;b) {
    double diff = a.balance - b.balance;
    if (diff &lt; 0) diff = -diff;
    cout &lt;&lt; "Difference in balances = " &lt;&lt; diff;
    cout &lt;&lt; (diff &gt; 50000 ? "  -&gt; flag for review" : "  -&gt; normal") &lt;&lt; endl;
}

int main() {
    Account x(1, 20000), y(2, 90000);
    x.transact(5000); x.transact(-2000);
    y.transact(-15000); y.transact(30000);
    AuditSystem audit;
    audit.report(x);
    audit.report(y);
    compareAccounts(x, y);
    return 0;
}</code></pre>
<pre><code>Account 1: balance 23000, transactions: 5000 -2000
Account 2: balance 105000, transactions: -15000 30000
Difference in balances = 82000  -&gt; flag for review</code></pre>
<p>Check: x = 20000 + 5000 - 2000 = 23000; y = 90000 - 15000 + 30000 = 105000; difference 82000 &gt; 50000, so it is flagged.</p>
<p><b>Drawbacks (4 marks)</b>: (1) encapsulation is weakened: AuditSystem can read and could even modify history and balance; (2) a friend class exposes all private members to all of its member functions, more than auditing needs; prefer a friend member function (friend void AuditSystem::report(const Account&amp;);) or const references; (3) tight coupling: renaming balance breaks the friends; (4) the class must trust code it does not control, and a bug in a friend can corrupt sensitive data; (5) friendship is not inherited or transitive, so it does not spread, but each grant must be reviewed in security audits.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm3-7',
  mod: 3,
  title: 'Lambda expressions',
  min: 30,
  html: String.raw`
<p class="lead">A lambda expression is an unnamed function written right where it is needed. It is most useful as a small comparison or test passed to STL algorithms such as sort and count_if.</p>

<h2>1. Syntax</h2>
<p>A lambda expression (C++11) is an <b>anonymous function object</b> written right where it is needed, typically as an argument to an algorithm such as sort, count_if or for_each. The compiler turns it into a small unnamed class with an operator(); captured variables become its data members.</p>
<div class="box formula"><p class="t">General form</p>
<pre><code>[capture-list] (parameters) mutable -&gt; return_type { body }</code></pre></div>
<svg viewBox="0 0 560 130" class="fig" role="img" aria-label="Anatomy of a lambda: capture list in blue, parameters in green, optional mutable in amber, optional return type in purple, body in teal">
<rect x="10" y="20" width="80" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="50" y="45" text-anchor="middle" font-size="14" class="t-blue">[x, &amp;y]</text>
<rect x="100" y="20" width="90" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="145" y="45" text-anchor="middle" font-size="14" class="t-green">(int n)</text>
<rect x="200" y="20" width="80" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="240" y="45" text-anchor="middle" font-size="14" class="t-amber">mutable</text>
<rect x="290" y="20" width="90" height="40" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="335" y="45" text-anchor="middle" font-size="14" class="t-purple">-&gt; int</text>
<rect x="390" y="20" width="160" height="40" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="470" y="45" text-anchor="middle" font-size="14" class="t-teal">{ return x+n; }</text>
<text x="50" y="82" text-anchor="middle" font-size="11" class="t-blue">capture list</text>
<text x="50" y="97" text-anchor="middle" font-size="11" class="t-mute">outside locals</text>
<text x="145" y="82" text-anchor="middle" font-size="11" class="t-green">parameters</text>
<text x="240" y="82" text-anchor="middle" font-size="11" class="t-amber">optional</text>
<text x="240" y="97" text-anchor="middle" font-size="11" class="t-mute">edit copies</text>
<text x="335" y="82" text-anchor="middle" font-size="11" class="t-purple">optional</text>
<text x="335" y="97" text-anchor="middle" font-size="11" class="t-mute">return type</text>
<text x="470" y="82" text-anchor="middle" font-size="11" class="t-teal">body</text>
<text x="280" y="122" text-anchor="middle" font-size="11" class="t-mute">only [ ] and { } are compulsory: [] { } is a valid (useless) lambda</text>
</svg>
<div class="box def"><p class="t">The parts</p>
<pre><code>[capture-list] (parameters) mutable -&gt; return_type { body }</code></pre>
<ul>
<li><b>[ ]</b> capture list: which outside local variables the body may use.</li>
<li><b>( )</b> parameters, like a normal function (can be omitted if empty).</li>
<li><b>mutable</b> (optional): allows the body to modify its own copies of variables captured by value.</li>
<li><b>-&gt; type</b> (optional): return type; usually deduced from the return statement.</li>
<li>A lambda can be stored in an <code>auto</code> variable, called immediately, or passed to a function.</li>
</ul></div>
<div class="tw"><table>
<tr><th class="l">Capture</th><th class="l">Meaning</th></tr>
<tr><td class="l"><code>[]</code></td><td class="l">capture nothing</td></tr>
<tr><td class="l"><code>[x]</code></td><td class="l">x by value: a copy made when the lambda is <b>created</b>; read-only unless mutable</td></tr>
<tr><td class="l"><code>[&amp;x]</code></td><td class="l">x by reference: sees later changes and can modify x</td></tr>
<tr><td class="l"><code>[=]</code></td><td class="l">every used local by value</td></tr>
<tr><td class="l"><code>[&amp;]</code></td><td class="l">every used local by reference</td></tr>
<tr><td class="l"><code>[=, &amp;y]</code></td><td class="l">all by value except y by reference</td></tr>
<tr><td class="l"><code>[this]</code></td><td class="l">inside a member function: use the object's members</td></tr>
</table></div>
<p>Globals and static variables can be used without capturing.</p>
<svg viewBox="0 0 520 170" class="fig" role="img" aria-label="Capture by value copies x equals 10 into the lambda when it is created, so a later change of x to 100 is not seen; capture by reference stores a link to x and sees 100">
<rect x="190" y="10" width="140" height="44" rx="8" class="s-gray f-gray" stroke-width="2"/>
<text x="260" y="30" text-anchor="middle" font-size="12" fill="currentColor">int x in main</text>
<text x="260" y="47" text-anchor="middle" font-size="12" class="t-red">10, later 100</text>
<rect x="20" y="100" width="190" height="56" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="115" y="122" text-anchor="middle" font-size="12" class="t-blue">byVal = [x]</text>
<text x="115" y="142" text-anchor="middle" font-size="12" fill="currentColor">own copy x = 10</text>
<rect x="310" y="100" width="190" height="56" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="405" y="122" text-anchor="middle" font-size="12" class="t-green">byRef = [&amp;x]</text>
<text x="405" y="142" text-anchor="middle" font-size="12" fill="currentColor">link to main's x</text>
<path d="M220 54 L130 100" class="s-blue" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
<text x="140" y="74" text-anchor="middle" font-size="11" class="t-blue">copied once, at creation</text>
<path d="M405 100 L300 54" class="s-green" stroke-width="2" fill="none"/><circle cx="300" cy="54" r="4" class="d-green"/>
<text x="400" y="74" text-anchor="middle" font-size="11" class="t-green">always reads the live x</text>
</svg>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write lambdas stored in variables, one with an explicit return type, and one called immediately.</p>
<p class="sol">Solution</p>
<ol><li>add is called like a function: add(3, 4) = 7.</li>
<li>half has -&gt; double, so half(7) is 3.5 (7 is converted to double).</li>
<li>Putting (9) right after the closing brace calls the lambda at once: 81.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    auto add = [](int a, int b) { return a + b; };          // stored in a variable
    auto half = [](double x) -&gt; double { return x / 2; };   // explicit return type
    cout &lt;&lt; add(3, 4) &lt;&lt; endl;
    cout &lt;&lt; half(7) &lt;&lt; endl;
    cout &lt;&lt; [](int n) { return n * n; }(9) &lt;&lt; endl;          // called immediately
    return 0;
}</code></pre>
<pre><code>7
3.5
81</code></pre>
<p class="ans">Answer: 7, 3.5, 81.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict the output: capture by value vs by reference.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int x = 10, y = 20;
    auto byVal = [x]() { return x; };      // copies x NOW (x = 10)
    auto byRef = [&amp;y]() { return y; };     // refers to y itself
    auto all   = [=]() { return x + y; };  // copies every used variable now: 10 + 20
    x = 100;
    y = 200;
    cout &lt;&lt; byVal() &lt;&lt; " " &lt;&lt; byRef() &lt;&lt; " " &lt;&lt; all() &lt;&lt; endl;

    auto inc = [&amp;]() { x++; y++; };        // everything by reference: can modify
    inc();
    cout &lt;&lt; x &lt;&lt; " " &lt;&lt; y &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>byVal copied x = 10 when it was created; the later x = 100 does not affect the copy: 10.</li>
<li>byRef refers to y itself, so it sees 200.</li>
<li>all copied both when created: 10 + 20 = 30.</li>
<li>inc captures everything by reference and increments the real x and y: 101 and 201.</li></ol>
<pre><code>10 200 30
101 201</code></pre>
<p class="ans">Answer: "10 200 30" then "101 201".</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Predict the output of a mutable lambda.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int n = 5;
    auto counter = [n]() mutable { n++; return n; };   // changes its OWN copy of n
    cout &lt;&lt; counter() &lt;&lt; " ";
    cout &lt;&lt; counter() &lt;&lt; " ";
    cout &lt;&lt; counter() &lt;&lt; endl;
    cout &lt;&lt; "outer n is still " &lt;&lt; n &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>The lambda has its own copy of n (5), kept between calls.</li>
<li>Calls return 6, 7, 8. Without mutable, n++ would be a compile error.</li>
<li>The outer n was never touched: 5.</li></ol>
<pre><code>6 7 8
outer n is still 5</code></pre>
<p class="ans">Answer: 6 7 8, outer n is still 5.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: why does this not compile?</button><div hidden>
<pre><code>int main() {
    int x = 5;
    auto f = [x]() { x++; return x; };
    return f();
}</code></pre>
<pre><code>prog.cpp:3:22: error: increment of read-only variable ‘x’</code></pre>
<p>x was captured by value, and a lambda's call operator is const by default, so its copy is read-only. Add mutable (<code>[x]() mutable { x++; return x; }</code>), which changes only the lambda's copy, or capture by reference <code>[&amp;x]</code> to change main's x.</p></div></div>
<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Sort students by marks in descending order and count those with at least 80, using lambdas.</p>
<p class="sol">Solution</p>
<ol><li>sort takes a comparison that returns true when a should come before b: a.marks &gt; b.marks gives descending order.</li>
<li>count_if takes a test; the cutoff is captured by value.</li>
<li>Marks 91 and 85 are at least 80: count 2.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
#include &lt;algorithm&gt;
using namespace std;

struct Student {
    string name;
    int marks;
};

int main() {
    vector&lt;Student&gt; v = { {"Asha", 78}, {"Ravi", 91}, {"Meera", 64}, {"John", 85} };

    sort(v.begin(), v.end(), [](const Student &amp;a, const Student &amp;b) {
        return a.marks &gt; b.marks;           // descending by marks
    });
    for (const auto &amp;s : v) cout &lt;&lt; s.name &lt;&lt; " " &lt;&lt; s.marks &lt;&lt; endl;

    int cutoff = 80;
    int above = count_if(v.begin(), v.end(), [cutoff](const Student &amp;s) { return s.marks &gt;= cutoff; });
    cout &lt;&lt; above &lt;&lt; " students scored at least " &lt;&lt; cutoff &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Ravi 91
John 85
Asha 78
Meera 64
2 students scored at least 80</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h3>Capturing this inside a class</h3>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
using namespace std;

class Scaler {
    int factor;
public:
    Scaler(int f) : factor(f) { }
    void apply(vector&lt;int&gt; &amp;v) {
        for_each(v.begin(), v.end(), [this](int &amp;e) { e *= factor; });  // [this] gives member access
    }
};

int main() {
    vector&lt;int&gt; v = {1, 2, 3, 4};
    Scaler s(3);
    s.apply(v);
    for (int e : v) cout &lt;&lt; e &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>3 6 9 12 </code></pre>
<p>The parameter int &amp;e is a reference, so each element of the vector is multiplied in place.</p>

<div class="wex"><p class="lab">Worked example 5: lambdas inside a class with [this]</p>
<p class="q">A Marks class stores marks and a pass mark. Use a lambda with [this] to count passes, and a lambda capturing [this, g] to add grace marks of g only to students who would then pass.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
using namespace std;

class Marks {
    vector&lt;int&gt; m;
    int passMark;
public:
    Marks(vector&lt;int&gt; v, int p) : m(v), passMark(p) {}
    int countPass() const {
        // [this] lets the lambda use the member passMark
        return count_if(m.begin(), m.end(), [this](int x) { return x &gt;= passMark; });
    }
    void addGrace(int g) {
        // [g] captures the parameter, [this] the object; both together
        for_each(m.begin(), m.end(), [this, g](int &amp;x) { if (x &lt; passMark &amp;&amp; x + g &gt;= passMark) x += g; });
    }
    void show() const {
        for_each(m.begin(), m.end(), [](int x) { cout &lt;&lt; x &lt;&lt; " "; });
        cout &lt;&lt; endl;
    }
};

int main() {
    Marks s({72, 38, 55, 39, 91, 36}, 40);
    s.show();
    cout &lt;&lt; "Passed: " &lt;&lt; s.countPass() &lt;&lt; endl;
    s.addGrace(2);
    s.show();
    cout &lt;&lt; "Passed after grace: " &lt;&lt; s.countPass() &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><b>countPass():</b> count_if calls the lambda for each mark; [this] makes passMark (40) usable. 72, 55, 91 pass: <b>3</b>.</div>
<div class="st"><b>addGrace(2):</b> the lambda takes int &amp;x, so it edits the vector in place. 38 &lt; 40 and 38 + 2 = 40 &gt;= 40: becomes 40.</div>
<div class="st">39 + 2 = 41: becomes 41. 36 + 2 = 38 &lt; 40: unchanged (grace only if it makes them pass).</div>
<div class="st"><b>countPass() again:</b> 72, 40, 55, 41, 91 pass: <b>5</b>.</div>
</div>
<pre><code>72 38 55 39 91 36 
Passed: 3
72 40 55 41 91 36 
Passed after grace: 5</code></pre>
<p class="ans">Answer: 3 before, 5 after. Without [this] the compiler reports that 'this' was not captured for the lambda.</p></div>
<div class="wex"><p class="lab">Worked example 6: one vector, five algorithms</p>
<p class="q">For the keywords of this module, use lambdas to (i) count words of at least 6 letters, (ii) sort by length then alphabetically, (iii) find the first word starting with c, (iv) total the letters, (v) capitalise every word.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
#include &lt;algorithm&gt;
#include &lt;cctype&gt;
using namespace std;

int main() {
    vector&lt;string&gt; w = {"class", "object", "this", "friend", "static", "const", "lambda"};
    int minLen = 6;

    // (i) count words with at least minLen letters: capture minLen by value
    int longCount = count_if(w.begin(), w.end(), [minLen](const string &amp;s) { return (int)s.size() &gt;= minLen; });
    cout &lt;&lt; "Words with &gt;= " &lt;&lt; minLen &lt;&lt; " letters: " &lt;&lt; longCount &lt;&lt; endl;

    // (ii) sort by length, then alphabetically for equal lengths
    sort(w.begin(), w.end(), [](const string &amp;a, const string &amp;b) {
        if (a.size() != b.size()) return a.size() &lt; b.size();
        return a &lt; b;
    });
    for (const string &amp;s : w) cout &lt;&lt; s &lt;&lt; " ";
    cout &lt;&lt; endl;

    // (iii) first word starting with 'c'
    auto it = find_if(w.begin(), w.end(), [](const string &amp;s) { return s[0] == 'c'; });
    if (it != w.end()) cout &lt;&lt; "First starting with c: " &lt;&lt; *it &lt;&lt; endl;

    // (iv) total letters using a reference capture
    int total = 0;
    for_each(w.begin(), w.end(), [&amp;total](const string &amp;s) { total += s.size(); });
    cout &lt;&lt; "Total letters: " &lt;&lt; total &lt;&lt; endl;

    // (v) capitalise the first letter of every word in place
    for_each(w.begin(), w.end(), [](string &amp;s) { s[0] = toupper(s[0]); });
    for (const string &amp;s : w) cout &lt;&lt; s &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Words with &gt;= 6 letters: 4
this class const friend lambda object static 
First starting with c: class
Total letters: 38
This Class Const Friend Lambda Object Static </code></pre>
<p class="ans">Check: lengths class 5, object 6, this 4, friend 6, static 6, const 5, lambda 6; four have 6 letters; total 5+6+4+6+6+5+6 = 38. The comparator returns true when a must come before b.</p></div>
<div class="wex"><p class="lab">Worked example 7: generic lambdas and init-capture (C++14)</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    auto add = [](auto a, auto b) { return a + b; };     // generic lambda (C++14)
    cout &lt;&lt; add(2, 3) &lt;&lt; endl;
    cout &lt;&lt; add(2.5, 1) &lt;&lt; endl;
    cout &lt;&lt; add(string("Object "), string("Oriented")) &lt;&lt; endl;

    auto counter = [n = 0]() mutable { return ++n; };   // init-capture (C++14)
    auto other = counter;                                // a copy with its own n
    cout &lt;&lt; counter() &lt;&lt; counter() &lt;&lt; counter() &lt;&lt; " " &lt;&lt; other() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>5
3.5
Object Oriented
123 1</code></pre>
<p class="ans">auto parameters make one lambda work for int, double and string. [n = 0] creates a member n inside the lambda; mutable lets each call change it. other is a copy taken when n was still 0, so its first call returns 1.</p></div>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Lambda</th><th class="l">Normal function</th><th class="l">Inline function</th></tr>
<tr><td class="l">Name</td><td class="l y">anonymous (store in auto)</td><td class="l g">named</td><td class="l g">named</td></tr>
<tr><td class="l">Where defined</td><td class="l g">at the point of use, even inside a function</td><td class="l r">outside other functions only</td><td class="l r">outside other functions only</td></tr>
<tr><td class="l">Can use caller's locals</td><td class="l g">yes, through captures</td><td class="l r">only via parameters</td><td class="l r">only via parameters</td></tr>
<tr><td class="l">Typical use</td><td class="l b">short callbacks for sort, count_if, for_each</td><td class="l b">reusable logic</td><td class="l b">tiny, frequently called functions</td></tr>
<tr><td class="l">Can be recursive easily</td><td class="l r">no (needs tricks)</td><td class="l g">yes</td><td class="l y">yes, but then not expanded</td></tr>
</table></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Expecting a by-value capture to see later changes. The copy is taken when the lambda is created.</li>
<li>Modifying a by-value capture without mutable: compile error "assignment of read-only variable".</li>
<li>Forgetting the semicolon after a lambda stored in a variable: <code>auto f = [](int a){ return a; };</code></li>
<li>Using a local variable in the body without capturing it: error "not captured".</li>
<li>Returning a lambda that captured a local by reference after that local has died (dangling reference).</li>
<li>Using a member inside a lambda in a member function without [this] (or [=]/[&amp;], which capture this implicitly).</li>
<li>Writing a sort comparator with &lt;= instead of &lt;: it must be a strict "comes before" test.</li>
</ul></div>
<div class="box exam"><p class="t">In your past papers</p><p>Lambda expressions are in the Module 3 syllabus but are not asked in any of the supplied papers (CAT-2 Mar 2026 Chennai, CAT-2 D2 and E1 2025-26, FAT D1 and D2 April 2026). Expect them as short predict-the-output items or a 5-mark "explain the syntax and capture modes" question; the exam bank below covers both.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>For a 10-mark lambda question: (1) write the general form; (2) the capture table; (3) one short program that shows [x], [&amp;x] and mutable with its output; (4) one STL use (sort or count_if). Always show the output: lambda questions are usually marked on the predicted values.</p></div>
<div class="box note"><p class="t">Beyond the syllabus</p><p>A lambda with an empty capture list converts to an ordinary function pointer, so it can be passed to C-style APIs such as qsort. std::function&lt;int(int)&gt; can store any lambda with a matching signature.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Lambda expression</div><div class="bk">An anonymous function object written in place: [capture](params) mutable -&gt; ret { body }.</div></div>
<div class="flip"><div class="fr">[x] vs [&amp;x]</div><div class="bk">[x]: copy taken at creation, read-only. [&amp;x]: refers to the live variable, can modify it.</div></div>
<div class="flip"><div class="fr">[=] and [&amp;]</div><div class="bk">Capture every used local by value / by reference.</div></div>
<div class="flip"><div class="fr">mutable</div><div class="bk">Lets the lambda change its own by-value copies; the original is unaffected.</div></div>
<div class="flip"><div class="fr">[this]</div><div class="bk">Inside a member function: lets the body use the object's data members.</div></div>
<div class="flip"><div class="fr">Immediately invoked</div><div class="bk">[](int n){ return n*n; }(9) evaluates to 81 at once.</div></div>
<div class="flip"><div class="fr">Sort comparator</div><div class="bk">Return true if a should come before b: descending = return a &gt; b;</div></div>
<div class="flip"><div class="fr">Generic lambda</div><div class="bk">[](auto a, auto b){ return a + b; } works for any types with + (C++14).</div></div>
</div>
`,
  quiz: [
    {q: "int a = 1; auto f = [a]() { return a; }; a = 5; What does f() return?", o: ["1", "5", "6", "compile error"], a: 0, w: "By-value capture copies a when the lambda is created. The later a = 5 does not reach the copy, so 5 and 6 are wrong, and the code is valid."},
    {q: "int a = 1; auto f = [&amp;a]() { return a; }; a = 5; What does f() return?", o: ["1", "5", "0", "compile error"], a: 1, w: "By-reference capture reads the current value of a. The copy-time value 1 is what [a] would give; 0 has no basis; the code is valid."},
    {q: "Which capture list means all used locals by reference?", o: ["[=]", "[&amp;]", "[]", "[this]"], a: 1, w: "[&amp;] captures by reference, [=] by value. [] captures nothing and [this] captures only the object pointer."},
    {q: "The keyword mutable in a lambda allows", o: ["changing captured-by-reference variables", "changing its own copies of by-value captures", "changing global variables", "recursion"], a: 1, w: "By-value captures are const inside the body unless the lambda is mutable. By-reference captures and globals can already be changed without mutable, and mutable has nothing to do with recursion."},
    {q: "What does [](int n) { return n + 1; }(4) evaluate to?", o: ["4", "5", "a lambda object", "error"], a: 1, w: "The trailing (4) invokes the lambda immediately. So the expression is the returned value 5, not a lambda object; 4 forgets the + 1."},
    {q: "To sort a vector v in descending order, the comparison lambda for sort should return", o: ["a less than b", "a greater than b", "a equals b", "always true"], a: 1, w: "sort places a before b when the comparison returns true. a less than b gives ascending order, a equals b is not a strict ordering, and always true breaks sort."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
int main() {
    int x = 3;
    auto f = [x]() mutable { x += 2; return x; };
    int a = f();
    int b = f();
    cout &lt;&lt; a &lt;&lt; b &lt;&lt; x &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["573", "553", "577", "57 then error"], a: 0, w: "mutable lets the lambda change its own copy of x, which persists between calls: 5, then 7. main's x is untouched: 3."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
int main() {
    int a = 1, b = 2;
    auto g = [=, &amp;b]() { b = a + b; return a * 10; };
    a = 5;
    int r = g();
    cout &lt;&lt; r &lt;&lt; " " &lt;&lt; b &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["10 3", "50 7", "10 7", "50 3"], a: 0, w: "[=, &b] copies a (1) at creation and refers to b. The later a = 5 is not seen: returns 1 x 10 = 10 and sets b = 1 + 2 = 3."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
#include &lt;cstdlib&gt;
using namespace std;
int main() {
    vector&lt;int&gt; v = {-7, 3, -1, 5, -4};
    sort(v.begin(), v.end(), [](int p, int q) { return abs(p) &lt; abs(q); });
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["-1 3 -4 5 -7", "-7 -4 -1 3 5", "5 3 -1 -4 -7", "-1 -4 -7 3 5"], a: 0, w: "The comparator orders by absolute value: 1, 3, 4, 5, 7, keeping each number's sign. -7 -4 -1 3 5 would be plain ascending order."},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
int main() {
    int s = 0;
    auto add = [&amp;](int k) { s += k; };
    for (int i = 1; i &lt;= 4; i++) add(i * i);
    auto twice = [s]() { return 2 * s; };
    s = 1;
    cout &lt;&lt; s &lt;&lt; " " &lt;&lt; twice() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ["1 60", "1 2", "30 60", "1 30"], a: 0, w: "add captures s by reference: s = 1 + 4 + 9 + 16 = 30. twice copies s = 30 at creation, so 2 x 30 = 60 even after s = 1."},
    {q: String.raw`Why does this fail to compile?<pre><code>int main() {
    int x = 5;
    auto f = [x]() { x++; return x; };
    return f();
}</code></pre>`, o: ["x is not captured", "by-value captures are read-only unless the lambda is mutable", "lambdas cannot return values", "auto cannot hold a lambda"], a: 1, w: "g++ says increment of read-only variable 'x'. x is captured, lambdas can return values, and auto is the normal way to store one; add mutable or capture by reference."},
    {q: "Inside a member function, a lambda must read the data member passMark. The capture list should contain", o: ["passMark", "&amp;passMark", "this", "nothing; members are always visible"], a: 2, w: "Members are reached through the object pointer, so capture this ([this], or implicitly via [=]/[&amp;]). A data member cannot be named directly in the capture list."},
    {q: "auto add = [](auto a, auto b) { return a + b; }; add(2.5, 1) returns", o: ["3", "3.5", "compile error: types differ", "2.5"], a: 1, w: "This generic lambda deduces a as double and b as int; 2.5 + 1 = 3.5. Different argument types are fine."},
    {q: "Which part of a lambda is compulsory?", o: ["the parameter list ( )", "the return type -> T", "the capture list [ ] and the body { }", "the keyword mutable"], a: 2, w: "[]{} is the smallest valid lambda. Empty parentheses may be omitted; the return type is usually deduced; mutable is optional."}
  ],
  exam: [
    {q: 'Explain the syntax of a lambda expression in C++ and the different capture modes. Illustrate capture by value, capture by reference and the mutable keyword with a program and its output.', m: 10, ans: String.raw`
<p><b>Syntax</b>: [capture](parameters) mutable -&gt; return_type { body }. Explain each part (section 1) and the capture table.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int x = 10, y = 20;
    auto byVal = [x]() { return x; };      // copies x NOW (x = 10)
    auto byRef = [&amp;y]() { return y; };     // refers to y itself
    auto all   = [=]() { return x + y; };  // copies every used variable now: 10 + 20
    x = 100;
    y = 200;
    cout &lt;&lt; byVal() &lt;&lt; " " &lt;&lt; byRef() &lt;&lt; " " &lt;&lt; all() &lt;&lt; endl;

    auto inc = [&amp;]() { x++; y++; };        // everything by reference: can modify
    inc();
    cout &lt;&lt; x &lt;&lt; " " &lt;&lt; y &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>10 200 30
101 201</code></pre>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    int n = 5;
    auto counter = [n]() mutable { n++; return n; };   // changes its OWN copy of n
    cout &lt;&lt; counter() &lt;&lt; " ";
    cout &lt;&lt; counter() &lt;&lt; " ";
    cout &lt;&lt; counter() &lt;&lt; endl;
    cout &lt;&lt; "outer n is still " &lt;&lt; n &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>6 7 8
outer n is still 5</code></pre>
<p>Explain: by-value copies are taken at creation (10 and 30 ignore later changes), by-reference sees and changes the original (200, then 101 201), mutable lets the lambda change its private copy (6 7 8) while the outer n stays 5.</p>`},
    {q: 'Given a vector of integers, write a program that uses lambda expressions to (i) count the even numbers, (ii) print the square of each element, (iii) find the sum using a variable captured by reference, (iv) sort in descending order, and (v) find the first element below a limit captured by value.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {12, 7, 25, 4, 18, 9};

    auto isEven = [](int n) { return n % 2 == 0; };
    cout &lt;&lt; "Even count: " &lt;&lt; count_if(v.begin(), v.end(), isEven) &lt;&lt; endl;

    cout &lt;&lt; "Squares: ";
    for_each(v.begin(), v.end(), [](int n) { cout &lt;&lt; n * n &lt;&lt; " "; });
    cout &lt;&lt; endl;

    int sum = 0;
    for_each(v.begin(), v.end(), [&amp;sum](int n) { sum += n; });   // capture by reference
    cout &lt;&lt; "Sum: " &lt;&lt; sum &lt;&lt; endl;

    sort(v.begin(), v.end(), [](int a, int b) { return a &gt; b; });
    cout &lt;&lt; "Descending: ";
    for (int n : v) cout &lt;&lt; n &lt;&lt; " ";
    cout &lt;&lt; endl;

    int limit = 10;
    auto firstBig = find_if(v.begin(), v.end(), [limit](int n) { return n &lt; limit; });
    cout &lt;&lt; "First value below " &lt;&lt; limit &lt;&lt; " after sorting: " &lt;&lt; *firstBig &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Even count: 3
Squares: 144 49 625 16 324 81 
Sum: 75
Descending: 25 18 12 9 7 4 
First value below 10 after sorting: 9</code></pre>
<p>Check: evens are 12, 4, 18 (3); sum 12+7+25+4+18+9 = 75; descending 25 18 12 9 7 4; the first value below 10 is 9.</p>`},
    {q: 'Write a class Marks that stores a vector of marks and a pass mark. Using lambda expressions inside member functions, (i) count the students who passed and (ii) add grace marks g only to those who would pass after adding them. Explain why [this] is needed.', m: 10, ans: String.raw`
<p><b>Class with lambdas (6 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
using namespace std;

class Marks {
    vector&lt;int&gt; m;
    int passMark;
public:
    Marks(vector&lt;int&gt; v, int p) : m(v), passMark(p) {}
    int countPass() const {
        // [this] lets the lambda use the member passMark
        return count_if(m.begin(), m.end(), [this](int x) { return x &gt;= passMark; });
    }
    void addGrace(int g) {
        // [g] captures the parameter, [this] the object; both together
        for_each(m.begin(), m.end(), [this, g](int &amp;x) { if (x &lt; passMark &amp;&amp; x + g &gt;= passMark) x += g; });
    }
    void show() const {
        for_each(m.begin(), m.end(), [](int x) { cout &lt;&lt; x &lt;&lt; " "; });
        cout &lt;&lt; endl;
    }
};

int main() {
    Marks s({72, 38, 55, 39, 91, 36}, 40);
    s.show();
    cout &lt;&lt; "Passed: " &lt;&lt; s.countPass() &lt;&lt; endl;
    s.addGrace(2);
    s.show();
    cout &lt;&lt; "Passed after grace: " &lt;&lt; s.countPass() &lt;&lt; endl;
    return 0;
}</code></pre>
<p><b>Output (2 marks)</b>:</p>
<pre><code>72 38 55 39 91 36 
Passed: 3
72 40 55 41 91 36 
Passed after grace: 5</code></pre>
<p><b>Explanation (2 marks)</b>: passMark is a data member, reached as this-&gt;passMark. A lambda sees only what it captures, so [this] (or [=]/[&amp;]) is required; g is a parameter, a local, so it must be captured too ([this, g]). The grace lambda takes int &amp;x so it can modify the vector in place.</p>`},
    {q: String.raw`Predict the output of each program and justify.<pre><code>#include &lt;iostream&gt;
using namespace std;
int main() {
    int x = 3;
    auto f = [x]() mutable { x += 2; return x; };
    int a = f();
    int b = f();
    cout &lt;&lt; a &lt;&lt; b &lt;&lt; x &lt;&lt; endl;
    return 0;
}</code></pre><pre><code>#include &lt;iostream&gt;
using namespace std;
int main() {
    int s = 0;
    auto add = [&amp;](int k) { s += k; };
    for (int i = 1; i &lt;= 4; i++) add(i * i);
    auto twice = [s]() { return 2 * s; };
    s = 1;
    cout &lt;&lt; s &lt;&lt; " " &lt;&lt; twice() &lt;&lt; endl;
    return 0;
}</code></pre>`, m: 6, ans: String.raw`
<p>Program 1:</p>
<pre><code>573</code></pre>
<p>[x] copies 3 into the lambda; mutable allows the copy to change and it persists across calls: 5 then 7; main's x is still 3 (3 marks).</p>
<p>Program 2:</p>
<pre><code>1 60</code></pre>
<p>add captures by reference, so s becomes 1 + 4 + 9 + 16 = 30. twice captures s by value at that moment (30), so it returns 60 even though s is then set to 1 (3 marks).</p>`},
    {q: 'Given a vector of words, write a program using lambda expressions to (i) count the words with at least 6 letters, (ii) sort the words by length and alphabetically for equal lengths, (iii) find the first word starting with c, (iv) find the total number of letters and (v) capitalise the first letter of every word.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
#include &lt;algorithm&gt;
#include &lt;cctype&gt;
using namespace std;

int main() {
    vector&lt;string&gt; w = {"class", "object", "this", "friend", "static", "const", "lambda"};
    int minLen = 6;

    // (i) count words with at least minLen letters: capture minLen by value
    int longCount = count_if(w.begin(), w.end(), [minLen](const string &amp;s) { return (int)s.size() &gt;= minLen; });
    cout &lt;&lt; "Words with &gt;= " &lt;&lt; minLen &lt;&lt; " letters: " &lt;&lt; longCount &lt;&lt; endl;

    // (ii) sort by length, then alphabetically for equal lengths
    sort(w.begin(), w.end(), [](const string &amp;a, const string &amp;b) {
        if (a.size() != b.size()) return a.size() &lt; b.size();
        return a &lt; b;
    });
    for (const string &amp;s : w) cout &lt;&lt; s &lt;&lt; " ";
    cout &lt;&lt; endl;

    // (iii) first word starting with 'c'
    auto it = find_if(w.begin(), w.end(), [](const string &amp;s) { return s[0] == 'c'; });
    if (it != w.end()) cout &lt;&lt; "First starting with c: " &lt;&lt; *it &lt;&lt; endl;

    // (iv) total letters using a reference capture
    int total = 0;
    for_each(w.begin(), w.end(), [&amp;total](const string &amp;s) { total += s.size(); });
    cout &lt;&lt; "Total letters: " &lt;&lt; total &lt;&lt; endl;

    // (v) capitalise the first letter of every word in place
    for_each(w.begin(), w.end(), [](string &amp;s) { s[0] = toupper(s[0]); });
    for (const string &amp;s : w) cout &lt;&lt; s &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Words with &gt;= 6 letters: 4
this class const friend lambda object static 
First starting with c: class
Total letters: 38
This Class Const Friend Lambda Object Static </code></pre>
<p>Marks: 2 each part. Points examiners look for: the right capture for each lambda ([minLen] by value, [&amp;total] by reference, [] when nothing is needed), a strict comparator returning true when a comes before b, and string &amp; in for_each when the words must be changed.</p>`},
    {q: 'Compare lambda expressions with normal functions and inline functions. When would you prefer a lambda? Give one example where a capture by reference is essential.', m: 5, ans: String.raw`
<p><b>Comparison (3 marks)</b>: a lambda is anonymous and written at the point of use, can be defined inside another function and can capture the caller's local variables; a normal function is named, defined at namespace or class level and sees only its parameters and globals; an inline function is a normal function whose calls the compiler may expand, useful for tiny frequently called functions.</p>
<p><b>Prefer a lambda (1 mark)</b>: for short one-off logic passed to an algorithm (sort comparator, count_if condition, for_each action) where defining a named function elsewhere would scatter the code.</p>
<p><b>Reference capture example (1 mark)</b>: accumulating a total, <code>int total = 0; for_each(v.begin(), v.end(), [&amp;total](int x) { total += x; });</code>. With [total] the lambda would get a read-only copy and main's total would stay 0.</p>`}
  ]
});
