/* BACSE104 Module 5: Exceptions, Templates and STL in C++ */
COURSE.lessons.push({
  id: 'm5-1',
  mod: 5,
  title: 'Exception handling: try, throw, catch',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">An exception is a run-time error (bad input, division by zero, missing file, out-of-range index) that a program can detect and recover from. C++ separates the code that <b>detects</b> the problem (<code>throw</code>) from the code that <b>handles</b> it (<code>catch</code>), so the program can report the problem and keep running.</p>

<h2>1. Why exceptions?</h2>
<div class="box def"><p class="t">Definition (from your class slides)</p>
<p>Programs have three kinds of errors: <b>syntactic errors</b> (caught by the compiler), <b>logic errors</b> (wrong answer, found by testing) and <b>run-time errors</b> (the program meets a situation it cannot continue in). Run-time anomalies are called <b>exceptions</b>. They come in two types:</p>
<ul>
<li><b>Synchronous exceptions</b>: caused by the program's own statements, e.g. "out-of-range index", "overflow", division by zero that you test for. <span class="tag green">handled by try/catch</span></li>
<li><b>Asynchronous exceptions</b>: caused by events outside the program's control, e.g. keyboard interrupts. <span class="tag red">not handled by C++ exceptions</span></li>
</ul>
<p>The C++ mechanism is <b>only for synchronous exceptions</b>.</p></div>

<div class="box"><p class="t">The 4 tasks of exception handling (slides)</p>
<ol><li><b>Find</b> the problem (hit the exception).</li>
<li><b>Inform</b> that an error has occurred (<b>throw</b> the exception).</li>
<li><b>Receive</b> the error information (<b>catch</b> the exception).</li>
<li><b>Take corrective action</b> (<b>handle</b> the exception).</li></ol></div>

<div class="cards">
<div class="card2 amber"><b>Error codes (C style)</b>Every call returns -1 / 0 / NULL; the caller must remember to check every return value. Easy to ignore; error handling is mixed into normal code.</div>
<div class="card2 green"><b>Exceptions (C++ style)</b>The error jumps straight to the code that can handle it, through any number of function calls. It cannot be silently ignored (an uncaught exception ends the program). Normal code stays clean.</div>
</div>

<h2>2. The three keywords</h2>
<div class="box formula"><p class="t">Syntax to memorise</p>
<pre><code>try {
    // code that might fail
    if (problem) throw value;     // throw any type: int, double, string, object
    // statements after throw are skipped
}
catch (type1 e) { /* handles type1 */ }
catch (type2 e) { /* handles type2 */ }
catch (...)     { /* handles anything; must be last */ }
// execution continues here after a handler finishes (or if nothing was thrown)</code></pre>
<p>Three throwing forms (slides): <code>throw(exception);</code> &nbsp; <code>throw exception;</code> &nbsp; <code>throw;</code> (the last one re-throws the current exception from inside a catch block: see lesson 2).</p></div>
<ol>
<li><b>try</b> block: encloses statements that may throw (directly or inside functions they call).</li>
<li><b>throw</b>: raises an exception; control leaves the current block and function immediately.</li>
<li><b>catch</b>: handlers are tried <b>in order</b>; the <b>first</b> whose parameter type matches runs. Only one handler runs.</li>
<li>Matching is strict: no int-to-double style conversions. Only derived-to-base (for class types, by reference or pointer) and pointer adjustments are allowed.</li>
<li>If no handler matches anywhere, <code>std::terminate()</code> ends the program.</li>
<li>While leaving functions, destructors of all fully built local objects run: <b>stack unwinding</b>.</li>
</ol>

<svg viewBox="0 0 520 190" class="fig" role="img" aria-label="Flow of control: the try block either throws, jumping to the first matching catch block, or finishes normally and skips all catch blocks; both paths continue at the statement after the last catch">
<defs>
<marker id="m5a1r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-red"/></marker>
<marker id="m5a1g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-green"/></marker>
<marker id="m5a1y" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-gray"/></marker>
</defs>
<rect x="10" y="70" width="120" height="50" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="70" y="92" text-anchor="middle" font-size="13" class="t-blue">try block</text>
<text x="70" y="108" text-anchor="middle" font-size="11" class="t-mute">detects problem</text>
<rect x="200" y="12" width="140" height="50" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="270" y="34" text-anchor="middle" font-size="13" class="t-green">first matching</text>
<text x="270" y="50" text-anchor="middle" font-size="13" class="t-green">catch block</text>
<rect x="200" y="128" width="140" height="50" rx="8" class="s-gray f-gray" stroke-width="2"/>
<text x="270" y="150" text-anchor="middle" font-size="12" class="t-mute">no throw:</text>
<text x="270" y="166" text-anchor="middle" font-size="12" class="t-mute">all catches skipped</text>
<rect x="400" y="70" width="110" height="50" rx="8" class="s-teal f-teal" stroke-width="2"/>
<text x="455" y="92" text-anchor="middle" font-size="12" class="t-teal">statement after</text>
<text x="455" y="108" text-anchor="middle" font-size="12" class="t-teal">last catch</text>
<path d="M130,82 L198,42" class="s-red" stroke-width="2" fill="none" marker-end="url(#m5a1r)"/>
<text x="150" y="52" font-size="12" class="t-red">throw</text>
<path d="M130,108 L198,148" class="s-gray" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#m5a1y)"/>
<path d="M340,37 L398,82" class="s-green" stroke-width="2" fill="none" marker-end="url(#m5a1g)"/>
<path d="M340,153 L398,110" class="s-gray" stroke-width="2" fill="none" marker-end="url(#m5a1y)"/>
<text x="350" y="78" font-size="11" class="t-green">handled</text>
</svg>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">Read a and b, compute x = a - b and print a/x. If x is 0, throw x and catch it as an int.</p>
<p class="sol">Solution</p>
<ol><li>The slide writes <code>void main()</code> and curly quotes; standard C++ needs <code>int main()</code> and straight quotes. Otherwise the logic is the same.</li>
<li>Run 1: a = 20, b = 15, so x = 5 and a/x = 20/5 = 4. Nothing is thrown, the catch block is skipped, then "End".</li>
<li>Run 2: a = 10, b = 10, so x = 0. The else branch throws the int 0; catch(int i) matches and prints the message; then "End".</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {                          // slide uses void main(): not valid standard C++
    int a, b;
    cout &lt;&lt; "Enter values of a and b: ";
    cin &gt;&gt; a &gt;&gt; b;
    int x = a - b;
    try {
        if (x != 0) {
            cout &lt;&lt; "Result (a/x) = " &lt;&lt; a / x &lt;&lt; endl;
        }
        else {
            throw(x);                 // throw an int whose value is 0
        }
    }
    catch (int i) {
        cout &lt;&lt; "Exception caught: x = " &lt;&lt; x &lt;&lt; endl;
    }
    cout &lt;&lt; "End" &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Run 1 (input <code>20 15</code>):</p>
<pre><code>Enter values of a and b: Result (a/x) = 4
End</code></pre>
<p>Run 2 (input <code>10 10</code>):</p>
<pre><code>Enter values of a and b: Exception caught: x = 0
End</code></pre>
<p class="ans">Answer: 4 for the first input; "Exception caught: x = 0" for the second. Both runs print End: the program does not crash.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide uses <code>void main()</code> and <code>&lt;iostream.h&gt;</code>-era style. g++ rejects <code>void main()</code> ("'::main' must return 'int'"). In the exam write <code>int main()</code> and <code>return 0;</code>. The input is not echoed in the output above because it came from a file; on a keyboard you would see what you typed after the prompt.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides: multiple catch statements)</p>
<p class="q">test(x) throws an int when x == 1, a char when x == 0 and a double when x == -1. main calls test(1), test(0), test(-1), test(2). Predict the output.</p>
<p class="sol">Solution</p>
<ol><li>test(1): throw x (int). The handlers are checked in order: catch(char) no, catch(int) yes. "End of try block" is skipped.</li>
<li>test(0): throw 'x' (char): the first handler, catch(char), matches.</li>
<li>test(-1): throw 1.0 (double): catch(char) no, catch(int) no, catch(double) yes.</li>
<li>test(2): nothing is thrown, so "End of try block" prints and all handlers are skipped.</li>
<li>Every call ends with "End of try-catch system", because execution continues after the last handler.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

void test(int x) {
    try {
        if (x == 1) throw x;            // int
        else if (x == 0) throw 'x';     // char
        else if (x == -1) throw 1.0;    // double
        cout &lt;&lt; "End of try block" &lt;&lt; endl;
    }
    catch (char c)   { cout &lt;&lt; "Caught a character" &lt;&lt; endl; }
    catch (int m)    { cout &lt;&lt; "Caught an integer" &lt;&lt; endl; }
    catch (double d) { cout &lt;&lt; "Caught a double" &lt;&lt; endl; }
    cout &lt;&lt; "End of try-catch system" &lt;&lt; endl;
}

int main() {
    cout &lt;&lt; "Testing multiple catches" &lt;&lt; endl;
    cout &lt;&lt; "x == 1" &lt;&lt; endl;  test(1);
    cout &lt;&lt; "x == 0" &lt;&lt; endl;  test(0);
    cout &lt;&lt; "x == -1" &lt;&lt; endl; test(-1);
    cout &lt;&lt; "x == 2" &lt;&lt; endl;  test(2);
    return 0;
}</code></pre>
<pre><code>Testing multiple catches
x == 1
Caught an integer
End of try-catch system
x == 0
Caught a character
End of try-catch system
x == -1
Caught a double
End of try-catch system
x == 2
End of try block
End of try-catch system</code></pre>
<p class="ans">Answer: as shown. (The slide's line <code>if(x= =-1 throw 1.0;</code> is missing a closing bracket and has a space inside ==; fixed above.)</p></div>

<div class="steps">
<div class="st"><b>Step 1.</b> <code>test(1)</code>: inside try, <code>x == 1</code> is true, so <code>throw x;</code> throws an <span class="hl-b">int</span> with value 1. The cout of "End of try block" is skipped.</div>
<div class="st"><b>Step 2.</b> Handler search, top to bottom: <code>catch(char)</code> <span class="tag red">no</span> (int is not converted to char), <code>catch(int)</code> <span class="tag green">match</span>. Print "Caught an integer". <code>catch(double)</code> is not even looked at.</div>
<div class="st"><b>Step 3.</b> After the handler, control continues with the statement after the last catch: print "End of try-catch system". test returns normally to main.</div>
<div class="st"><b>Step 4.</b> <code>test(0)</code> throws the char 'x'. First handler <code>catch(char)</code> matches at once.</div>
<div class="st"><b>Step 5.</b> <code>test(-1)</code> throws 1.0, a <span class="hl-p">double</span>. char no, int no, double <span class="tag green">match</span>.</div>
<div class="st"><b>Step 6.</b> <code>test(2)</code>: no condition is true, no throw. "End of try block" prints, all three handlers are skipped, then "End of try-catch system".</div>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Divide pairs of numbers; throw when the divisor is 0 and keep going with the next pair.</p>
<p class="sol">Solution</p>
<ol><li>divide() checks b and throws the int 0. Integer division by zero is undefined behaviour in C++ (often a crash), not an exception, so you must test and throw yourself.</li>
<li>For 7 0: "7 / 0 = " is already printed, divide throws, the cout of q is skipped, catch(int) prints the message.</li>
<li>The loop continues with 9 3.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

double divide(int a, int b) {
    if (b == 0)
        throw b;                       // throw an int: control leaves divide() immediately
    return (double)a / b;
}

int main() {
    int a, b;
    for (int i = 0; i &lt; 3; i++) {
        cin &gt;&gt; a &gt;&gt; b;
        try {
            cout &lt;&lt; a &lt;&lt; " / " &lt;&lt; b &lt;&lt; " = ";
            double q = divide(a, b);
            cout &lt;&lt; q &lt;&lt; endl;         // skipped if divide() threw
        }
        catch (int x) {
            cout &lt;&lt; "error: division by " &lt;&lt; x &lt;&lt; endl;
        }
    }
    cout &lt;&lt; "Program continues normally" &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>10 4
7 0
9 3</code></pre>
<p>Output:</p>
<pre><code>10 / 4 = 2.5
7 / 0 = error: division by 0
9 / 3 = 3
Program continues normally</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 4 (multiple catch blocks and catch-all)</p>
<p class="q">A function throws an int, a double, a string or a char depending on its argument. Which handler runs each time?</p>
<p class="sol">Solution</p>
<ol><li>404 is an int: catch(int). 2.5 is a double: catch(double). string("disk full"): catch(const string&amp;).</li>
<li>'x' is a char. catch(int) does NOT accept it (no promotion in catch matching), so it falls to catch(...).</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

void test(int code) {
    if (code == 1) throw 404;                       // int
    if (code == 2) throw 2.5;                       // double
    if (code == 3) throw string("disk full");       // std::string
    if (code == 4) throw 'x';                       // char (no matching handler below)
    cout &lt;&lt; "code " &lt;&lt; code &lt;&lt; ": no problem" &lt;&lt; endl;
}

int main() {
    for (int c = 0; c &lt;= 4; c++) {
        try {
            test(c);
        }
        catch (int e)            { cout &lt;&lt; "int caught: " &lt;&lt; e &lt;&lt; endl; }
        catch (double e)         { cout &lt;&lt; "double caught: " &lt;&lt; e &lt;&lt; endl; }
        catch (const string &amp;e)  { cout &lt;&lt; "string caught: " &lt;&lt; e &lt;&lt; endl; }
        catch (...)              { cout &lt;&lt; "catch-all: unknown exception" &lt;&lt; endl; }   // must be last
    }
    return 0;
}</code></pre>
<pre><code>code 0: no problem
int caught: 404
double caught: 2.5
string caught: disk full
catch-all: unknown exception</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h2>3. How a handler is chosen</h2>
<div class="tw"><table>
<tr><th class="l">Thrown expression</th><th class="l">Its type</th><th class="l">Handler</th><th>Matches?</th></tr>
<tr><td class="l"><code>throw 1;</code></td><td class="l">int</td><td class="l"><code>catch(int)</code></td><td class="g">yes</td></tr>
<tr><td class="l"><code>throw 1;</code></td><td class="l">int</td><td class="l"><code>catch(double)</code></td><td class="r">no (no arithmetic conversion)</td></tr>
<tr><td class="l"><code>throw 'x';</code></td><td class="l">char</td><td class="l"><code>catch(int)</code></td><td class="r">no (no promotion)</td></tr>
<tr><td class="l"><code>throw 2.5f;</code></td><td class="l">float</td><td class="l"><code>catch(double)</code></td><td class="r">no</td></tr>
<tr><td class="l"><code>throw "oops";</code></td><td class="l">const char*</td><td class="l"><code>catch(const string&amp;)</code></td><td class="r">no (no constructor call)</td></tr>
<tr><td class="l"><code>throw "oops";</code></td><td class="l">const char*</td><td class="l"><code>catch(const char*)</code></td><td class="g">yes</td></tr>
<tr><td class="l"><code>throw Derived();</code></td><td class="l">Derived</td><td class="l"><code>catch(Base&amp;)</code></td><td class="g">yes (derived to base)</td></tr>
<tr><td class="l">anything</td><td class="l">any</td><td class="l"><code>catch(...)</code></td><td class="g">yes, always</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 5 (a string literal is not a std::string)</p>
<p class="q">Which handler catches <code>throw "file not found";</code>?</p>
<p class="sol">Solution</p>
<ol><li>A string literal decays to <code>const char*</code>. Catch matching never calls a constructor, so <code>catch(const string&amp;)</code> is skipped.</li>
<li>The second try throws a real <code>std::string</code>, so the first handler matches.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    try {
        throw "file not found";          // type is const char*, NOT std::string
    }
    catch (const string &amp;s) { cout &lt;&lt; "string handler: " &lt;&lt; s &lt;&lt; endl; }
    catch (const char *p)   { cout &lt;&lt; "const char* handler: " &lt;&lt; p &lt;&lt; endl; }

    try {
        throw string("file not found");  // now it really is a std::string
    }
    catch (const string &amp;s) { cout &lt;&lt; "string handler: " &lt;&lt; s &lt;&lt; endl; }
    catch (const char *p)   { cout &lt;&lt; "const char* handler: " &lt;&lt; p &lt;&lt; endl; }
    return 0;
}</code></pre>
<pre><code>const char* handler: file not found
string handler: file not found</code></pre>
<p class="ans">Answer: the first throw reaches the const char* handler; the second reaches the string handler.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: what happens here?</button><div hidden>
<p>Predict the output before revealing the run:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    cout &lt;&lt; "before" &lt;&lt; endl;
    try {
        throw 2.5;                       // a double
    }
    catch (int i) { cout &lt;&lt; "int " &lt;&lt; i &lt;&lt; endl; }   // does not match a double
    cout &lt;&lt; "after" &lt;&lt; endl;            // never reached
    return 0;
}</code></pre>
<p>No handler accepts a double, so the exception leaves main and <code>std::terminate()</code> is called. "after" never prints. Real run (g++ on Linux; the shell then reports "Aborted"):</p>
<pre><code>before
terminate called after throwing an instance of 'double'</code></pre>
</div></div>

<h2>4. Handling common run-time errors with the standard exceptions</h2>
<p>Standard exceptions are defined in <code>&lt;exception&gt;</code> and <code>&lt;stdexcept&gt;</code> (slides). Library functions throw them for you:</p>
<div class="tw"><table>
<tr><th class="l">Situation</th><th class="l">What throws</th><th class="l">Exception class (header)</th></tr>
<tr><td class="l">Index outside a vector or string</td><td class="l"><code>v.at(i)</code> (not <code>v[i]</code>)</td><td class="l b">out_of_range (stdexcept)</td></tr>
<tr><td class="l">Text that is not a number</td><td class="l"><code>stoi</code>, <code>stod</code></td><td class="l b">invalid_argument</td></tr>
<tr><td class="l">Not enough memory</td><td class="l"><code>new</code></td><td class="l p">bad_alloc (new)</td></tr>
<tr><td class="l">Failed dynamic_cast to a reference</td><td class="l"><code>dynamic_cast</code></td><td class="l p">bad_cast</td></tr>
<tr><td class="l">Your own run-time problems</td><td class="l"><code>throw runtime_error("msg")</code></td><td class="l y">runtime_error, overflow_error, underflow_error, range_error</td></tr>
<tr><td class="l">Your own logic problems</td><td class="l"><code>throw logic_error("msg")</code></td><td class="l b">logic_error, invalid_argument, domain_error, length_error, out_of_range</td></tr>
</table></div>
<p>All of these derive from <code>std::exception</code>, whose virtual function <code>what()</code> returns a message. Catching <code>const exception &amp;e</code> therefore catches all of them.</p>
<svg viewBox="0 0 520 150" class="fig" role="img" aria-label="Class hierarchy: std exception at the top; logic_error, runtime_error, bad_alloc and bad_cast below it; invalid_argument and out_of_range under logic_error; overflow_error and underflow_error under runtime_error">
<g stroke-width="1.5" fill="none" stroke="currentColor" opacity="0.6">
<line x1="260" y1="34" x2="90" y2="62"/><line x1="260" y1="34" x2="260" y2="62"/><line x1="260" y1="34" x2="382" y2="62"/><line x1="260" y1="34" x2="467" y2="62"/>
<line x1="90" y1="86" x2="55" y2="114"/><line x1="90" y1="86" x2="152" y2="114"/><line x1="260" y1="86" x2="252" y2="114"/><line x1="260" y1="86" x2="357" y2="114"/>
</g>
<rect x="200" y="10" width="120" height="24" rx="6" class="s-acc f-acc" stroke-width="2"/>
<rect x="40" y="62" width="100" height="24" rx="6" class="s-blue f-blue" stroke-width="2"/>
<rect x="200" y="62" width="120" height="24" rx="6" class="s-amber f-amber" stroke-width="2"/>
<rect x="345" y="62" width="75" height="24" rx="6" class="s-purple f-purple" stroke-width="2"/>
<rect x="430" y="62" width="75" height="24" rx="6" class="s-purple f-purple" stroke-width="2"/>
<rect x="3" y="114" width="104" height="24" rx="6" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="110" y="114" width="85" height="24" rx="6" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="203" y="114" width="98" height="24" rx="6" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="305" y="114" width="105" height="24" rx="6" class="s-amber f-amber" stroke-width="1.5"/>
<g font-size="11" text-anchor="middle">
<text x="260" y="26" class="t-acc">std::exception</text>
<text x="90" y="78" class="t-blue">logic_error</text><text x="260" y="78" class="t-amber">runtime_error</text><text x="382" y="78" class="t-purple">bad_alloc</text><text x="467" y="78" class="t-purple">bad_cast</text>
<text x="55" y="130" class="t-blue">invalid_argument</text><text x="152" y="130" class="t-blue">out_of_range</text><text x="252" y="130" class="t-amber">overflow_error</text><text x="357" y="130" class="t-amber">underflow_error</text>
</g></svg>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Trigger and catch out_of_range, invalid_argument, bad_alloc and a runtime_error.</p>
<p class="sol">Solution</p>
<ol><li>v.at(1) prints 20; v.at(5) throws out_of_range (v[5] would silently read garbage).</li>
<li>stoi("42abc") reads the leading digits (42); stoi("abc") has no digits and throws invalid_argument.</li>
<li>Asking new for about 4.6 x 10^18 bytes throws bad_alloc.</li>
<li>The last handler catches a runtime_error through its base class exception and prints what().</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
#include &lt;stdexcept&gt;
#include &lt;new&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {10, 20, 30};

    try {
        cout &lt;&lt; v.at(1) &lt;&lt; endl;        // fine
        cout &lt;&lt; v.at(5) &lt;&lt; endl;        // at() checks the index and throws out_of_range
    }
    catch (const out_of_range &amp;e) { cout &lt;&lt; "out_of_range caught" &lt;&lt; endl; }

    try {
        int n = stoi("42abc");          // reads the leading 42
        cout &lt;&lt; "stoi gave " &lt;&lt; n &lt;&lt; endl;
        n = stoi("abc");                // no digits: throws invalid_argument
    }
    catch (const invalid_argument &amp;e) { cout &lt;&lt; "invalid_argument caught" &lt;&lt; endl; }

    try {
        long long huge = 1LL &lt;&lt; 62;
        char *p = new char[huge];       // far too much memory: throws bad_alloc
        delete[] p;
    }
    catch (const bad_alloc &amp;e) { cout &lt;&lt; "bad_alloc caught" &lt;&lt; endl; }

    try {
        throw runtime_error("sensor offline");      // what() returns this message
    }
    catch (const exception &amp;e) { cout &lt;&lt; "exception: " &lt;&lt; e.what() &lt;&lt; endl; }  // base class catches all std exceptions
    return 0;
}</code></pre>
<pre><code>20
out_of_range caught
stoi gave 42
invalid_argument caught
bad_alloc caught
exception: sensor offline</code></pre>
<p class="ans">Answer: as shown. The exact text of what() for library exceptions differs between compilers, so this program prints its own labels.</p></div>

<h2>5. Stack unwinding</h2>
<div class="box def"><p class="t">Definition</p><p><b>Stack unwinding</b> is the process of removing function frames from the call stack, one by one, while an exception travels from the throw point to its handler. Every local object that was fully constructed in those frames is destroyed (its destructor runs), in reverse order of construction, <b>before</b> the handler body runs.</p></div>
<p>This is why resources (files, memory, locks) should be owned by objects with destructors rather than by raw pointers: the destructor releases them even when an exception passes through.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Guard {
    string name;
public:
    Guard(string n) : name(n) { cout &lt;&lt; "  acquire " &lt;&lt; name &lt;&lt; endl; }
    ~Guard() { cout &lt;&lt; "  release " &lt;&lt; name &lt;&lt; endl; }
};

void level2() {
    Guard g2("G2");
    cout &lt;&lt; "  level2 throws" &lt;&lt; endl;
    throw 99;
    cout &lt;&lt; "  never printed" &lt;&lt; endl;
}

void level1() {
    Guard g1("G1");
    level2();
    cout &lt;&lt; "  never printed either" &lt;&lt; endl;
}

int main() {
    Guard g0("G0");
    try {
        level1();
    }
    catch (int e) {
        cout &lt;&lt; "main caught " &lt;&lt; e &lt;&lt; endl;    // G2 and G1 were already released
    }
    cout &lt;&lt; "main ends" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>  acquire G0
  acquire G1
  acquire G2
  level2 throws
  release G2
  release G1
main caught 99
main ends
  release G0</code></pre>

<svg viewBox="0 0 520 230" class="fig" role="img" aria-label="Call stack diagram: main holds G0 and calls level1 which holds G1 and calls level2 which holds G2 and throws 99. The level2 and level1 frames are popped, releasing G2 then G1, and control lands in main's catch block. G0 is released only when main ends.">
<defs>
<marker id="m5a2r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-red"/></marker>
<marker id="m5a2g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-green"/></marker>
</defs>
<text x="100" y="16" text-anchor="middle" font-size="12" class="t-mute">call stack at the throw</text>
<rect x="20" y="28" width="160" height="50" rx="6" class="s-red f-red" stroke-width="2"/>
<text x="100" y="48" text-anchor="middle" font-size="12" class="t-red">level2(): local G2</text>
<text x="100" y="66" text-anchor="middle" font-size="12" class="t-red">throw 99;</text>
<rect x="20" y="86" width="160" height="50" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="100" y="106" text-anchor="middle" font-size="12" class="t-amber">level1(): local G1</text>
<text x="100" y="124" text-anchor="middle" font-size="11" class="t-mute">waiting in level2()</text>
<rect x="20" y="144" width="160" height="70" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="100" y="164" text-anchor="middle" font-size="12" class="t-green">main(): local G0</text>
<text x="100" y="182" text-anchor="middle" font-size="12" class="t-green">try { level1(); }</text>
<text x="100" y="200" text-anchor="middle" font-size="12" class="t-green">catch (int e)</text>
<path d="M182,53 C230,53 230,100 260,100" class="s-red" stroke-width="2" fill="none" marker-end="url(#m5a2r)"/>
<text x="270" y="60" font-size="12" class="t-red">1. pop level2: ~G2() runs</text>
<path d="M182,111 C230,111 230,150 260,150" class="s-red" stroke-width="2" fill="none" marker-end="url(#m5a2r)"/>
<text x="270" y="118" font-size="12" class="t-red">2. pop level1: ~G1() runs</text>
<path d="M262,170 C240,190 210,195 184,195" class="s-green" stroke-width="2" fill="none" marker-end="url(#m5a2g)"/>
<text x="270" y="176" font-size="12" class="t-green">3. handler in main runs</text>
<text x="270" y="200" font-size="12" class="t-mute">4. G0 lives on until main ends</text>
</svg>

<div class="steps">
<div class="st"><b>Step 1.</b> main builds g0: <code>acquire G0</code>. Inside try it calls level1.</div>
<div class="st"><b>Step 2.</b> level1 builds g1: <code>acquire G1</code>, then calls level2, which builds g2: <code>acquire G2</code>.</div>
<div class="st"><b>Step 3.</b> level2 prints <code>level2 throws</code> and executes <code>throw 99;</code>. No handler in level2 (no try there), so its frame must be removed.</div>
<div class="st"><b>Step 4.</b> <span class="hl-r">Unwinding level2</span>: g2 is destroyed: <code>release G2</code>. The line "never printed" is skipped.</div>
<div class="st"><b>Step 5.</b> No handler in level1 either. <span class="hl-r">Unwinding level1</span>: <code>release G1</code>. "never printed either" is skipped.</div>
<div class="st"><b>Step 6.</b> The call level1() is inside main's try, so <code>catch(int e)</code> matches: <code>main caught 99</code>.</div>
<div class="st"><b>Step 7.</b> Execution continues after the handler: <code>main ends</code>. Only now, when main returns, g0 is destroyed: <code>release G0</code>.</div>
</div>

<h2>6. A complete scenario: bank withdrawal</h2>
<div class="box exam"><p class="t">Asked in FAT D2 April 2026 (Q9, 10 marks)</p><p>"A banking system needs to perform withdrawal transactions for its customers. If a customer tries to withdraw an amount greater than the available balance, the system should generate an exception and display an appropriate error message without terminating the program." The model answer below uses built-in types; lesson 2 shows the same scenario with a custom exception class, which is the stronger answer.</p></div>
<div class="wex"><p class="lab">Worked example 7 (FAT-style)</p>
<p class="q">Account has a balance of 5000. Process the requests 1500, 4000, -20 and 3500. Throw a double (the shortfall) when the amount exceeds the balance and a string when the amount is not positive.</p>
<p class="sol">Solution</p>
<ol><li>1500 &lt;= 5000: balance 5000 - 1500 = 3500.</li>
<li>4000 &gt; 3500: throw 4000 - 3500 = 500 (a double). catch(double) prints the shortfall; the balance stays 3500.</li>
<li>-20 is not positive: throw a string; catch(const string&amp;) runs.</li>
<li>3500 &lt;= 3500: balance becomes 0. The loop ends and the program finishes normally.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Account {
    string holder;
    double balance;
public:
    Account(string h, double b) : holder(h), balance(b) {}
    void withdraw(double amt) {
        if (amt &lt;= 0)
            throw string("amount must be positive");
        if (amt &gt; balance)
            throw amt - balance;             // double: how much is missing
        balance -= amt;
        cout &lt;&lt; "Withdrawn " &lt;&lt; amt &lt;&lt; ", balance now " &lt;&lt; balance &lt;&lt; endl;
    }
};

int main() {
    Account acc("Anu", 5000);
    double req[] = {1500, 4000, -20, 3500};
    for (double r : req) {
        try {
            cout &lt;&lt; "Request " &lt;&lt; r &lt;&lt; ": ";
            acc.withdraw(r);
        }
        catch (double shortBy) {
            cout &lt;&lt; "Insufficient balance (short by " &lt;&lt; shortBy &lt;&lt; ")" &lt;&lt; endl;
        }
        catch (const string &amp;msg) {
            cout &lt;&lt; "Invalid request: " &lt;&lt; msg &lt;&lt; endl;
        }
    }
    cout &lt;&lt; "Bank session closed normally" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Request 1500: Withdrawn 1500, balance now 3500
Request 4000: Insufficient balance (short by 500)
Request -20: Invalid request: amount must be positive
Request 3500: Withdrawn 3500, balance now 0
Bank session closed normally</code></pre>
<p class="ans">Answer: as shown; the error is reported and the session continues.</p></div>

<div class="box tip"><p class="t">Exam tip: scoring a 10-mark exception program</p>
<ul>
<li>2 marks: explain try, throw, catch (and the flow diagram) in 4-5 lines.</li>
<li>5 marks: a complete program: the check, the throw, at least one specific catch, preferably a catch(...) last.</li>
<li>2 marks: sample input and output, showing one normal case and one exception case, and that the program continues.</li>
<li>1 mark: one line on why the program does not terminate (control goes to the handler, then to the statement after it).</li>
</ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Expecting integer division by zero to throw by itself. It does not; check and throw.</li>
<li>Expecting <code>v[i]</code> to throw. Only <code>v.at(i)</code> checks the bounds.</li>
<li>Putting <code>catch(...)</code> before other handlers (compile error: it must be last).</li>
<li>Expecting catch(double) to catch throw 1 (an int), or catch(int) to catch a char. No conversions in catch matching.</li>
<li>Throwing a string literal and catching <code>string</code>: the literal is a <code>const char*</code>.</li>
<li>Writing code after throw in the same block and expecting it to run.</li>
<li>Thinking the program ends after a catch. It continues with the statement after the last catch block.</li>
<li>Thinking control goes back to the throw point after the handler. It never does.</li>
</ul></div>

<div class="reveal"><button type="button" class="btn">Try it first: predict the output</button><div hidden>
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    cout &lt;&lt; "A" &lt;&lt; endl;
    try {
        cout &lt;&lt; "B" &lt;&lt; endl;
        throw 1;
        cout &lt;&lt; "C" &lt;&lt; endl;             // never runs
    }
    catch (double d) { cout &lt;&lt; "D" &lt;&lt; endl; }   // no conversion int -&gt; double for catch
    catch (int i)    { cout &lt;&lt; "E" &lt;&lt; endl; }
    cout &lt;&lt; "F" &lt;&lt; endl;
    try {
        cout &lt;&lt; "G" &lt;&lt; endl;             // no throw: catch blocks are skipped
    }
    catch (int i) { cout &lt;&lt; "H" &lt;&lt; endl; }
    cout &lt;&lt; "I" &lt;&lt; endl;
    return 0;
}</code></pre>
<p>A, B print; throw 1 skips C. catch(double) does not match an int; catch(int) does: E. Then F. The second try throws nothing: G, the handler is skipped, I.</p>
<pre><code>A
B
E
F
G
I</code></pre>
</div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Synchronous vs asynchronous exception?</div><div class="bk">Synchronous: caused by the program (out-of-range index, overflow). Asynchronous: outside events (keyboard interrupt). C++ try/catch handles only synchronous.</div></div>
<div class="flip"><div class="fr">The 4 steps of exception handling</div><div class="bk">Find the problem, throw (inform), catch (receive), handle (corrective action).</div></div>
<div class="flip"><div class="fr">After a catch block finishes, where does control go?</div><div class="bk">To the first statement after the last catch block of that try. Never back to the throw.</div></div>
<div class="flip"><div class="fr">throw 1; with catch(double) only?</div><div class="bk">Not caught: no int to double conversion. std::terminate ends the program.</div></div>
<div class="flip"><div class="fr">Where must catch(...) go?</div><div class="bk">Last, after all specific handlers.</div></div>
<div class="flip"><div class="fr">Stack unwinding</div><div class="bk">Popping frames between throw and handler, destroying their local objects in reverse order of construction.</div></div>
<div class="flip"><div class="fr">v[10] vs v.at(10) on a size-3 vector</div><div class="bk">v[10]: undefined behaviour, no check. v.at(10): throws std::out_of_range.</div></div>
<div class="flip"><div class="fr">Base class of all standard exceptions, and its message function</div><div class="bk">std::exception; virtual const char* what().</div></div>
</div>
`,
  quiz: [
    {q: "After a catch block finishes, execution continues", o: ["at the statement after the last catch block of that try","at the start of the try block","the program ends","at the statement after the throw"], a: 0, w: "Control never returns to the throw point (the classic trap). It does not restart the try block, and the program does not end because the exception was handled."},
    {q: "throw 5; is followed by catch(double) and then catch(int). Which runs?", o: ["catch(int)","catch(double)","both","neither"], a: 0, w: "No int-to-double conversion is done when matching handlers, so catch(double) is skipped. Only one handler ever runs, so 'both' is impossible."},
    {q: "Where must catch(...) be placed?", o: ["last","anywhere","inside the try block","first"], a: 0, w: "It catches everything, so a handler after it could never run; g++ gives an error if it is not last. Catch blocks never go inside the try block."},
    {q: "Which statement throws std::out_of_range for a vector v of size 3?", o: ["v.front()","v[5]","v.at(5)","v.size()"], a: 2, w: "at() checks the index; operator[] does not check (undefined behaviour). size() and front() on a non-empty vector are fine."},
    {q: "What happens if an exception is thrown and no handler matches?", o: ["std::terminate is called and the program ends","the default handler prints and continues","compile error","It is ignored"], a: 0, w: "An uncaught exception terminates the program. It is a run-time event, so the compiler cannot report it, and there is no default handler that continues."},
    {q: "During stack unwinding, the destructors of local objects", o: ["run only for global objects","are skipped","run in reverse order of construction","run in order of construction"], a: 2, w: "Every fully constructed local object is destroyed on the way out, last constructed first, exactly as on a normal return."},
    {q: "Integer division by zero in C++ (int a = 5 / x with x == 0)", o: ["is undefined behaviour and does not throw by itself","returns 0","throws std::runtime_error","throws int"], a: 0, w: "C++ does not turn hardware division faults into exceptions; you must test the divisor and throw yourself."},
    {q: "According to your slides, a keyboard interrupt is an example of", o: ["a syntactic error","a synchronous exception","an asynchronous exception","a logic error"], a: 2, w: "It is caused by an event outside the program, so it is asynchronous, and C++ try/catch does not handle it. Out-of-range index and overflow are the synchronous examples."},
    {q: "The four steps listed in the slides are: find the problem, ____, receive the error information, take corrective action.", o: ["inform that an error occurred (throw)","terminate the program","restart the try block","compile the program"], a: 0, w: "Step 2 is to throw the exception. Step 3 is catching it and step 4 is handling it. Termination and restarting are not part of the scheme."},
    {q: "throw 'x'; is followed by catch(int) then catch(...). Which runs?", o: ["catch(...)","catch(int), because char promotes to int","neither: compile error","both"], a: 0, w: "Catch matching does no integral promotion, so the char skips catch(int) and lands in the catch-all."},
    {q: "Which handler catches throw \"disk full\";?", o: ["catch(const string &amp;s)","catch(const char *p)","catch(char c)","none of these"], a: 1, w: "A string literal decays to const char*. Matching never builds a std::string from it, and it is not a single char."},
    {q: "In the slide program test(int x), what is printed for test(2)?", o: ["nothing","Caught an integer then End of try-catch system","End of try block then End of try-catch system","only End of try-catch system"], a: 2, w: "x == 2 matches no throw condition, so the try block runs to its end, all handlers are skipped and the line after them prints."},
    {q: "Spot the error: try { ... } cout &lt;&lt; \"x\"; catch(int e) { ... }", o: ["a catch must follow its try block immediately, with no statement between","catch needs a semicolon after it","try needs a type in brackets","nothing is wrong"], a: 0, w: "The handlers must come directly after the try block. A statement in between is a syntax error ('expected catch')."},
    {q: "Which header declares runtime_error, invalid_argument and out_of_range?", o: ["&lt;typeinfo&gt;","&lt;exception&gt;","&lt;stdexcept&gt;","&lt;new&gt;"], a: 2, w: "&lt;exception&gt; only has the base class std::exception; &lt;new&gt; has bad_alloc; &lt;typeinfo&gt; has bad_cast. The named classes are in &lt;stdexcept&gt;."}
  ],
  exam: [
    {q: 'Explain the exception handling mechanism in C++ using try, throw and catch, with a diagram. Write a program that reads pairs of integers and divides them, handling division by zero using an exception so that the program continues with the next pair.', m: 10, ans: String.raw`
<p><b>Explanation (3 marks).</b> Code that may fail goes in a <b>try</b> block. When a problem is detected the program executes <b>throw</b> with a value; control leaves the try block (and any functions in between) immediately. The <b>catch</b> blocks after the try are checked in order, the first whose type matches runs, and execution then continues after the last catch. If nothing is thrown, the catch blocks are skipped. Diagram: try block, throw arrow to matching catch, both paths to the next statement (as in section 2).</p>
<p><b>Program (5 marks).</b></p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

double divide(int a, int b) {
    if (b == 0)
        throw b;                       // throw an int: control leaves divide() immediately
    return (double)a / b;
}

int main() {
    int a, b;
    for (int i = 0; i &lt; 3; i++) {
        cin &gt;&gt; a &gt;&gt; b;
        try {
            cout &lt;&lt; a &lt;&lt; " / " &lt;&lt; b &lt;&lt; " = ";
            double q = divide(a, b);
            cout &lt;&lt; q &lt;&lt; endl;         // skipped if divide() threw
        }
        catch (int x) {
            cout &lt;&lt; "error: division by " &lt;&lt; x &lt;&lt; endl;
        }
    }
    cout &lt;&lt; "Program continues normally" &lt;&lt; endl;
    return 0;
}</code></pre>
<p><b>Input / output (2 marks).</b></p>
<pre><code>10 4
7 0
9 3</code></pre>
<pre><code>10 / 4 = 2.5
7 / 0 = error: division by 0
9 / 3 = 3
Program continues normally</code></pre>`},
    {q: 'Write a program in which a function throws exceptions of different types (int, double, string and an unexpected type) depending on its argument, and main() handles them with multiple catch blocks including a catch-all handler.', m: 8, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

void test(int code) {
    if (code == 1) throw 404;                       // int
    if (code == 2) throw 2.5;                       // double
    if (code == 3) throw string("disk full");       // std::string
    if (code == 4) throw 'x';                       // char (no matching handler below)
    cout &lt;&lt; "code " &lt;&lt; code &lt;&lt; ": no problem" &lt;&lt; endl;
}

int main() {
    for (int c = 0; c &lt;= 4; c++) {
        try {
            test(c);
        }
        catch (int e)            { cout &lt;&lt; "int caught: " &lt;&lt; e &lt;&lt; endl; }
        catch (double e)         { cout &lt;&lt; "double caught: " &lt;&lt; e &lt;&lt; endl; }
        catch (const string &amp;e)  { cout &lt;&lt; "string caught: " &lt;&lt; e &lt;&lt; endl; }
        catch (...)              { cout &lt;&lt; "catch-all: unknown exception" &lt;&lt; endl; }   // must be last
    }
    return 0;
}</code></pre>
<pre><code>code 0: no problem
int caught: 404
double caught: 2.5
string caught: disk full
catch-all: unknown exception</code></pre>
<p>Explain that handlers are checked in order, only the first match runs, a char is not converted to int for matching, and catch(...) catches anything left over and must be last.</p>`},
    {q: 'Define a class SafeArray of five integers whose member function get() throws std::out_of_range for an invalid index. Show how main() handles the exception and continues, using what() to print the message.', m: 6, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;

class SafeArray {
    int a[5];
public:
    SafeArray() { for (int i = 0; i &lt; 5; i++) a[i] = (i + 1) * 10; }
    int get(int i) const {
        if (i &lt; 0 || i &gt;= 5) throw out_of_range("index out of bounds");
        return a[i];
    }
};

int main() {
    SafeArray s;
    int idx[] = {2, 7, -1, 4};
    for (int i : idx) {
        try {
            int val = s.get(i);              // may throw: then the next line is skipped
            cout &lt;&lt; "s[" &lt;&lt; i &lt;&lt; "] = " &lt;&lt; val &lt;&lt; endl;
        }
        catch (const out_of_range &amp;e) {
            cout &lt;&lt; "index " &lt;&lt; i &lt;&lt; ": " &lt;&lt; e.what() &lt;&lt; endl;
        }
    }
    return 0;
}</code></pre>
<pre><code>s[2] = 30
index 7: index out of bounds
index -1: index out of bounds
s[4] = 50</code></pre>
<p>Note that the value is fetched before anything is printed, so for an invalid index the half-printed line never appears: the throw skips the rest of the try block.</p>`},
    {q: 'A banking system needs to perform withdrawal transactions for its customers. If a customer tries to withdraw an amount greater than the available balance, the system should generate an exception and display an appropriate error message without terminating the program. Write a C++ program using exception handling to implement this scenario. Explain the constructs used and display the output. (Asked in FAT D2 April 2026, Q9)', m: 10, ans: String.raw`
<p><b>Constructs (3 marks).</b> withdraw() checks the request. If it is not positive it throws a string; if it exceeds the balance it throws the shortfall (a double). The calls are inside a try block in main; catch(double) and catch(const string&amp;) handle the two cases. Because the exception is caught, the loop continues with the next request instead of terminating.</p>
<p><b>Program (5 marks).</b></p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Account {
    string holder;
    double balance;
public:
    Account(string h, double b) : holder(h), balance(b) {}
    void withdraw(double amt) {
        if (amt &lt;= 0)
            throw string("amount must be positive");
        if (amt &gt; balance)
            throw amt - balance;             // double: how much is missing
        balance -= amt;
        cout &lt;&lt; "Withdrawn " &lt;&lt; amt &lt;&lt; ", balance now " &lt;&lt; balance &lt;&lt; endl;
    }
};

int main() {
    Account acc("Anu", 5000);
    double req[] = {1500, 4000, -20, 3500};
    for (double r : req) {
        try {
            cout &lt;&lt; "Request " &lt;&lt; r &lt;&lt; ": ";
            acc.withdraw(r);
        }
        catch (double shortBy) {
            cout &lt;&lt; "Insufficient balance (short by " &lt;&lt; shortBy &lt;&lt; ")" &lt;&lt; endl;
        }
        catch (const string &amp;msg) {
            cout &lt;&lt; "Invalid request: " &lt;&lt; msg &lt;&lt; endl;
        }
    }
    cout &lt;&lt; "Bank session closed normally" &lt;&lt; endl;
    return 0;
}</code></pre>
<p><b>Output (2 marks).</b></p>
<pre><code>Request 1500: Withdrawn 1500, balance now 3500
Request 4000: Insufficient balance (short by 500)
Request -20: Invalid request: amount must be positive
Request 3500: Withdrawn 3500, balance now 0
Bank session closed normally</code></pre>
<p>A stronger answer uses a custom exception class InsufficientFunds derived from std::exception (lesson 2).</p>`},
    {q: 'Distinguish between synchronous and asynchronous exceptions with examples. List the four tasks performed by an exception-handling mechanism.', m: 5, ans: String.raw`
<div class="tw"><table><tr><th class="l">Synchronous</th><th class="l">Asynchronous</th></tr>
<tr><td class="l">Caused by the program's own statements</td><td class="l">Caused by events outside the program</td></tr>
<tr><td class="l">e.g. out-of-range index, overflow, division by zero</td><td class="l">e.g. keyboard interrupt, hardware signal</td></tr>
<tr><td class="l g">Handled by C++ try/throw/catch</td><td class="l r">Not handled by the C++ exception mechanism</td></tr></table></div>
<p>Four tasks (2 marks): (1) find the problem (hit the exception), (2) inform that an error has occurred (throw), (3) receive the error information (catch), (4) take corrective action (handle).</p>`},
    {q: 'What is stack unwinding? Illustrate with a program in which an exception thrown in a nested function call is caught in main(), and show the order in which constructors and destructors run.', m: 6, ans: String.raw`
<p><b>Definition (2 marks).</b> When an exception propagates out of functions, their frames are removed from the call stack and every fully constructed local object in them is destroyed, in reverse order of construction, before the handler runs.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Guard {
    string name;
public:
    Guard(string n) : name(n) { cout &lt;&lt; "  acquire " &lt;&lt; name &lt;&lt; endl; }
    ~Guard() { cout &lt;&lt; "  release " &lt;&lt; name &lt;&lt; endl; }
};

void level2() {
    Guard g2("G2");
    cout &lt;&lt; "  level2 throws" &lt;&lt; endl;
    throw 99;
    cout &lt;&lt; "  never printed" &lt;&lt; endl;
}

void level1() {
    Guard g1("G1");
    level2();
    cout &lt;&lt; "  never printed either" &lt;&lt; endl;
}

int main() {
    Guard g0("G0");
    try {
        level1();
    }
    catch (int e) {
        cout &lt;&lt; "main caught " &lt;&lt; e &lt;&lt; endl;    // G2 and G1 were already released
    }
    cout &lt;&lt; "main ends" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>  acquire G0
  acquire G1
  acquire G2
  level2 throws
  release G2
  release G1
main caught 99
main ends
  release G0</code></pre>
<p><b>Explanation.</b> G2 and G1 are released before "main caught 99" prints; G0 belongs to main, which is still running, so it is released only when main ends.</p>`},
    {q: 'Predict the output of the following program and justify each line. (A program with cout of A, B; throw 1; cout of C; catch(double) printing D; catch(int) printing E; cout F; a second try printing G with catch(int) printing H; cout I.)', m: 5, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

int main() {
    cout &lt;&lt; "A" &lt;&lt; endl;
    try {
        cout &lt;&lt; "B" &lt;&lt; endl;
        throw 1;
        cout &lt;&lt; "C" &lt;&lt; endl;             // never runs
    }
    catch (double d) { cout &lt;&lt; "D" &lt;&lt; endl; }   // no conversion int -&gt; double for catch
    catch (int i)    { cout &lt;&lt; "E" &lt;&lt; endl; }
    cout &lt;&lt; "F" &lt;&lt; endl;
    try {
        cout &lt;&lt; "G" &lt;&lt; endl;             // no throw: catch blocks are skipped
    }
    catch (int i) { cout &lt;&lt; "H" &lt;&lt; endl; }
    cout &lt;&lt; "I" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>A
B
E
F
G
I</code></pre>
<p>C is skipped because it follows the throw. D is skipped because catch matching does no int-to-double conversion. H is skipped because nothing is thrown in the second try. Every other line runs in order.</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm5-2',
  mod: 5,
  title: 'Custom exceptions and re-throwing',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Real programs define their own exception classes so that a handler knows exactly what went wrong and gets extra data. Re-throwing lets each layer of a program do its part (log, clean up) and pass the error up to the layer that can decide: this is <b>hierarchical error management</b>, named in your syllabus.</p>

<h2>1. Custom (user-defined) exception classes</h2>
<div class="box def"><p class="t">Definition</p><p>A <b>custom exception</b> is a class you write to represent one kind of error in your program (InsufficientFunds, InvalidAge, InvalidTemperature). An object of it is thrown with <code>throw ClassName(args);</code> and caught with <code>catch (const ClassName &amp;e)</code>. Deriving it from <code>std::exception</code> lets it carry a message through the standard <code>what()</code> function.</p></div>
<div class="box formula"><p class="t">Pattern to memorise</p>
<pre><code>#include &lt;exception&gt;
#include &lt;stdexcept&gt;
#include &lt;string&gt;

class MyError : public std::exception {          // 1. derive from std::exception
    std::string msg;                              // 2. store the message (and any data)
public:
    MyError(const std::string &amp;m) : msg(m) { }    // 3. constructor fills it
    const char* what() const noexcept override {  // 4. override what()
        return msg.c_str();
    }
};

// shorter: derive from a standard class that already stores the message
class MyError2 : public std::runtime_error {
public:
    MyError2(const std::string &amp;m) : std::runtime_error(m) { }
};

// use:   throw MyError("details");                 (throw by value)
//        catch (const MyError &amp;e) { e.what(); }    (catch by const reference)</code></pre>
<ul>
<li>Any type can be thrown, but deriving from <code>std::exception</code> lets a generic <code>catch (const exception &amp;e)</code> handle it too.</li>
<li>Extra data members (amount short, file name, error code) travel with the exception.</li>
<li><b>Throw by value, catch by (const) reference</b>: no copy, no slicing, and virtual what() works.</li>
<li><code>noexcept</code> after what() promises it will not itself throw; <code>override</code> makes the compiler check that you really override.</li>
</ul></div>

<svg viewBox="0 0 520 200" class="fig" role="img" aria-label="Class diagram: std::exception at the top with virtual what(); runtime_error derives from it; custom classes InsufficientFunds and InvalidTemperature derive directly from exception; AppError derives from runtime_error, and FileError and NetworkError derive from AppError">
<g stroke-width="1.5" fill="none" stroke="currentColor" opacity="0.6">
<line x1="260" y1="44" x2="80" y2="76"/><line x1="260" y1="44" x2="260" y2="76"/><line x1="260" y1="44" x2="440" y2="76"/>
<line x1="260" y1="100" x2="260" y2="122"/>
<line x1="260" y1="146" x2="170" y2="166"/><line x1="260" y1="146" x2="350" y2="166"/>
</g>
<rect x="185" y="6" width="150" height="38" rx="6" class="s-acc f-acc" stroke-width="2"/>
<text x="260" y="22" text-anchor="middle" font-size="12" class="t-acc">std::exception</text>
<text x="260" y="38" text-anchor="middle" font-size="10" class="t-mute">virtual what() const noexcept</text>
<rect x="10" y="76" width="140" height="24" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="80" y="92" text-anchor="middle" font-size="11" class="t-green">InsufficientFunds</text>
<rect x="195" y="76" width="130" height="24" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="260" y="92" text-anchor="middle" font-size="11" class="t-amber">runtime_error</text>
<rect x="370" y="76" width="140" height="24" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="440" y="92" text-anchor="middle" font-size="11" class="t-green">InvalidTemperature</text>
<rect x="205" y="122" width="110" height="24" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="260" y="138" text-anchor="middle" font-size="11" class="t-purple">AppError</text>
<rect x="110" y="166" width="120" height="24" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="170" y="182" text-anchor="middle" font-size="11" class="t-blue">FileError</text>
<rect x="290" y="166" width="120" height="24" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="350" y="182" text-anchor="middle" font-size="11" class="t-blue">NetworkError</text>
<text x="10" y="130" font-size="11" class="t-green">green: our own classes</text>
<text x="10" y="146" font-size="11" class="t-blue">blue: most derived</text>
<text x="10" y="162" font-size="11" class="t-mute">(catch these first)</text>
</svg>

<div class="wex"><p class="lab">Worked example 1 (FAT-style: bank withdrawal with a custom exception)</p>
<p class="q">A bank account throws InsufficientFunds (carrying the shortfall) when a withdrawal exceeds the balance.</p>
<p class="sol">Solution</p>
<ol><li>5000 - 1200 = 3800. The next request 4500 exceeds 3800 by 700, so withdraw throws InsufficientFunds(700) and the balance is untouched.</li>
<li>The handler uses both what() and the extra function shortBy().</li>
<li>800 then succeeds: 3800 - 800 = 3000.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
#include &lt;exception&gt;
using namespace std;

class InsufficientFunds : public exception {      // custom exception class
    double needed;
    string msg;
public:
    InsufficientFunds(double n) : needed(n) {
        msg = "insufficient funds: short by " + to_string((int)n);
    }
    const char* what() const noexcept override { return msg.c_str(); }
    double shortBy() const { return needed; }
};

class Account {
    double balance;
public:
    Account(double b) : balance(b) { }
    void withdraw(double amt) {
        if (amt &gt; balance) throw InsufficientFunds(amt - balance);
        balance -= amt;
        cout &lt;&lt; "withdrew " &lt;&lt; amt &lt;&lt; ", balance " &lt;&lt; balance &lt;&lt; endl;
    }
};

int main() {
    Account acc(5000);
    double requests[] = {1200, 4500, 800};
    for (double r : requests) {
        try {
            acc.withdraw(r);
        }
        catch (const InsufficientFunds &amp;e) {
            cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; " (need " &lt;&lt; e.shortBy() &lt;&lt; " more)" &lt;&lt; endl;
        }
    }
    return 0;
}</code></pre>
<pre><code>withdrew 1200, balance 3800
Error: insufficient funds: short by 700 (need 700 more)
withdrew 800, balance 3000</code></pre>
<p class="ans">Answer: as shown. This is the strongest answer to FAT D2 April 2026 Q9 (bank withdrawal).</p></div>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026 (Q10a)</p><p>"Write a C++ program to design a class named TemperatureConverter that converts temperature values from Celsius to Fahrenheit. Create a user-defined exception named InvalidTemperature that is thrown whenever the entered temperature is below absolute zero (-273.15 C). Write a code to handle this exception." Formula given: F = (9/5)C + 32.</p></div>
<div class="wex"><p class="lab">Worked example 2 (FAT D1 April 2026, Q10a)</p>
<p class="q">Implement TemperatureConverter and InvalidTemperature; convert 100, -40, -300 and 36.6.</p>
<p class="sol">Solution</p>
<ol><li>$F = \frac{9}{5}C + 32$. For 100: 180 + 32 = 212. For -40: -72 + 32 = -40 (the one temperature that is equal on both scales).</li>
<li>-300 &lt; -273.15, so toFahrenheit throws InvalidTemperature(-300) before any calculation.</li>
<li>For 36.6: 1.8 x 36.6 = 65.88; + 32 = 97.88.</li>
<li>Write <code>9.0 / 5.0</code>, not <code>9 / 5</code>: integer division gives 1, and every answer would be wrong.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;exception&gt;
#include &lt;string&gt;
#include &lt;sstream&gt;
using namespace std;

class InvalidTemperature : public exception {          // user-defined exception
    double value;
    string msg;
public:
    InvalidTemperature(double c) : value(c) {
        ostringstream os;
        os &lt;&lt; "Invalid temperature " &lt;&lt; c &lt;&lt; " C: below absolute zero (-273.15 C)";
        msg = os.str();
    }
    const char* what() const noexcept override { return msg.c_str(); }
    double getValue() const { return value; }
};

class TemperatureConverter {
public:
    double toFahrenheit(double c) {
        if (c &lt; -273.15)
            throw InvalidTemperature(c);               // detect and throw
        return (9.0 / 5.0) * c + 32;                   // F = (9/5)C + 32
    }
};

int main() {
    TemperatureConverter tc;
    int n;
    cin &gt;&gt; n;
    for (int i = 0; i &lt; n; i++) {
        double c;
        cin &gt;&gt; c;
        try {
            double f = tc.toFahrenheit(c);
            cout &lt;&lt; c &lt;&lt; " C = " &lt;&lt; f &lt;&lt; " F" &lt;&lt; endl;
        }
        catch (const InvalidTemperature &amp;e) {
            cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl;
        }
    }
    cout &lt;&lt; "Conversion finished" &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>4
100
-40
-300
36.6</code></pre>
<p>Output:</p>
<pre><code>100 C = 212 F
-40 C = -40 F
Error: Invalid temperature -300 C: below absolute zero (-273.15 C)
36.6 C = 97.88 F
Conversion finished</code></pre>
<p class="ans">Answer: as shown; the invalid value is reported and the remaining values are still converted.</p></div>

<div class="wex"><p class="lab">Worked example 3 (input validation in a constructor)</p>
<p class="q">A constructor rejects ages outside 18 to 60 by throwing InvalidAge.</p>
<p class="sol">Solution</p>
<ol><li>If a constructor throws, the object is never created (and its destructor does not run).</li>
<li>15 and 72 are rejected; 22 and 45 are registered.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
#include &lt;exception&gt;
using namespace std;

class InvalidAge : public exception {
    string msg;
public:
    InvalidAge(int a) : msg("invalid age " + to_string(a) + " (must be 18 to 60)") { }
    const char* what() const noexcept override { return msg.c_str(); }
};

class Applicant {
    string name;
    int age;
public:
    Applicant(string n, int a) : name(n) {
        if (a &lt; 18 || a &gt; 60) throw InvalidAge(a);   // constructor refuses bad data
        age = a;
        cout &lt;&lt; "Registered " &lt;&lt; name &lt;&lt; ", age " &lt;&lt; age &lt;&lt; endl;
    }
};

int main() {
    int n;
    cin &gt;&gt; n;
    for (int i = 0; i &lt; n; i++) {
        string name;
        int age;
        cin &gt;&gt; name &gt;&gt; age;
        try {
            Applicant a(name, age);
        }
        catch (const InvalidAge &amp;e) {
            cout &lt;&lt; name &lt;&lt; ": " &lt;&lt; e.what() &lt;&lt; endl;
        }
    }
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>4
Neha 22
Omar 15
Pooja 45
Qadir 72</code></pre>
<pre><code>Registered Neha, age 22
Omar: invalid age 15 (must be 18 to 60)
Registered Pooja, age 45
Qadir: invalid age 72 (must be 18 to 60)</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h2>2. Exception class hierarchies and the order of catch blocks</h2>
<p>A handler for a base class also catches every derived class (when caught by reference). Therefore <b>put the most derived handlers first</b> and the most general last. If a base handler comes first, the derived handlers below it can never run (g++ warns "exception of type ... will be caught by earlier handler").</p>
<div class="tw"><table>
<tr><th class="l">Handler order</th><th class="l">FileError thrown</th><th class="l">Verdict</th></tr>
<tr><td class="l">FileError, AppError, exception</td><td class="l">FileError handler</td><td class="g">correct: specific to general</td></tr>
<tr><td class="l">AppError, FileError, exception</td><td class="l">AppError handler</td><td class="r">FileError handler unreachable</td></tr>
<tr><td class="l">exception, ...anything</td><td class="l">exception handler</td><td class="r">everything below is dead code</td></tr>
<tr><td class="l">by value: catch(AppError e)</td><td class="l">AppError handler, copy</td><td class="y">works but slices the object</td></tr>
</table></div>
<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">AppError derives from runtime_error; FileError and NetworkError derive from AppError. Which handler runs for each k?</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
#include &lt;string&gt;
using namespace std;

class AppError : public runtime_error {                   // base of our own hierarchy
public:
    AppError(const string &amp;m) : runtime_error(m) { }
};
class FileError : public AppError {
public:
    FileError(const string &amp;f) : AppError("cannot open " + f) { }
};
class NetworkError : public AppError {
public:
    NetworkError(const string &amp;h) : AppError("no route to " + h) { }
};

void job(int k) {
    if (k == 1) throw FileError("marks.csv");
    if (k == 2) throw NetworkError("vtop server");
    if (k == 3) throw AppError("generic failure");
    if (k == 4) throw logic_error("bad logic");          // a std exception outside AppError
}

int main() {
    for (int k = 1; k &lt;= 4; k++) {
        try {
            job(k);
        }
        catch (const FileError &amp;e)    { cout &lt;&lt; "[file] " &lt;&lt; e.what() &lt;&lt; endl; }      // most derived first
        catch (const NetworkError &amp;e) { cout &lt;&lt; "[net] " &lt;&lt; e.what() &lt;&lt; endl; }
        catch (const AppError &amp;e)     { cout &lt;&lt; "[app] " &lt;&lt; e.what() &lt;&lt; endl; }       // then their base
        catch (const exception &amp;e)    { cout &lt;&lt; "[std] " &lt;&lt; e.what() &lt;&lt; endl; }       // most general last
    }
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>k = 1: FileError matches the first handler. k = 2: NetworkError skips the first, matches the second.</li>
<li>k = 3: a plain AppError matches neither derived handler but matches catch(const AppError&amp;).</li>
<li>k = 4: logic_error is not an AppError; it is caught by the general exception handler.</li></ol>
<pre><code>[file] cannot open marks.csv
[net] no route to vtop server
[app] generic failure
[std] bad logic</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h2>3. Re-throwing for hierarchical error management</h2>
<div class="box"><p class="t">Key idea</p>
<ul>
<li>Inside a catch block, <code>throw;</code> (with no operand) re-throws the <b>same</b> exception object to the next enclosing try/catch (usually in a calling function).</li>
<li>Typical layering: the low level <b>detects</b> and throws; the middle level <b>logs or cleans up</b> and re-throws; the top level <b>decides</b> (retry, skip, show a message, exit).</li>
<li><code>throw;</code> outside any handler calls terminate.</li>
<li><code>throw e;</code> is different: it throws a <b>new copy</b> of e's static type, which slices a derived exception caught as base.</li>
<li>A re-thrown exception is not caught again by the other handlers of the same try block; it goes outward.</li>
</ul></div>

<svg viewBox="0 0 520 210" class="fig" role="img" aria-label="Layered error handling: low level detects and throws; middle level catches, logs and rethrows; high level has a non-matching handler so the exception passes through; main catches and decides; program continues">
<defs>
<marker id="m5b1r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-red"/></marker>
<marker id="m5b1g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-green"/></marker>
</defs>
<rect x="10" y="150" width="110" height="46" rx="8" class="s-red f-red" stroke-width="2"/>
<text x="65" y="170" text-anchor="middle" font-size="12" class="t-red">low()</text>
<text x="65" y="186" text-anchor="middle" font-size="11" class="t-red">detect + throw</text>
<rect x="140" y="104" width="110" height="46" rx="8" class="s-amber f-amber" stroke-width="2"/>
<text x="195" y="124" text-anchor="middle" font-size="12" class="t-amber">mid()</text>
<text x="195" y="140" text-anchor="middle" font-size="11" class="t-amber">log + throw;</text>
<rect x="270" y="58" width="110" height="46" rx="8" class="s-gray f-gray" stroke-width="2"/>
<text x="325" y="78" text-anchor="middle" font-size="12" class="t-mute">high()</text>
<text x="325" y="94" text-anchor="middle" font-size="11" class="t-mute">wrong handler</text>
<rect x="400" y="12" width="110" height="46" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="455" y="32" text-anchor="middle" font-size="12" class="t-green">main()</text>
<text x="455" y="48" text-anchor="middle" font-size="11" class="t-green">decide, continue</text>
<path d="M120,160 L138,140" class="s-red" stroke-width="2" fill="none" marker-end="url(#m5b1r)"/>
<path d="M250,114 L268,94" class="s-red" stroke-width="2" fill="none" marker-end="url(#m5b1r)"/>
<path d="M380,68 L398,48" class="s-green" stroke-width="2" fill="none" marker-end="url(#m5b1g)"/>
<text x="10" y="20" font-size="11" class="t-mute">the same exception object climbs</text>
<text x="10" y="36" font-size="11" class="t-mute">up the call chain until a handler</text>
<text x="10" y="52" font-size="11" class="t-mute">decides what to do</text>
</svg>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Three levels: readSensor detects a negative id, average logs and re-throws, main skips the reading.</p>
<p class="sol">Solution</p>
<ol><li>Pair (3, 5): readings 30 and 50, average 40.</li>
<li>Pair (4, -2): readSensor(-2) throws invalid_argument; average's handler logs and executes throw;</li>
<li>main's handler (catching the base class exception) receives the same object and prints its message. The program continues.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;

int readSensor(int id) {                          // lowest level: detects the problem
    if (id &lt; 0) throw invalid_argument("negative sensor id");
    return id * 10;
}

int average(int a, int b) {                       // middle level: logs, then passes it up
    try {
        return (readSensor(a) + readSensor(b)) / 2;
    }
    catch (const invalid_argument &amp;e) {
        cout &lt;&lt; "average(): logging '" &lt;&lt; e.what() &lt;&lt; "', rethrowing" &lt;&lt; endl;
        throw;                                    // rethrow the SAME exception object
    }
}

int main() {                                      // top level: decides what to do
    int pairs[2][2] = { {3, 5}, {4, -2} };
    for (auto &amp;p : pairs) {
        try {
            int avg = average(p[0], p[1]);
            cout &lt;&lt; "average = " &lt;&lt; avg &lt;&lt; endl;
        }
        catch (const exception &amp;e) {
            cout &lt;&lt; "main(): reading skipped (" &lt;&lt; e.what() &lt;&lt; ")" &lt;&lt; endl;
        }
    }
    return 0;
}</code></pre>
<pre><code>average = 40
average(): logging 'negative sensor id', rethrowing
main(): reading skipped (negative sensor id)</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 6 (four levels: trace it)</p>
<p class="q">low throws runtime_error; mid logs and re-throws; high has only a logic_error handler; main catches exception. What prints?</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;

void low() {
    cout &lt;&lt; "low: start" &lt;&lt; endl;
    throw runtime_error("disk error");
}
void mid() {
    try {
        low();
    }
    catch (const runtime_error &amp;e) {
        cout &lt;&lt; "mid: caught '" &lt;&lt; e.what() &lt;&lt; "', cleaning up and rethrowing" &lt;&lt; endl;
        throw;
    }
    cout &lt;&lt; "mid: end (skipped)" &lt;&lt; endl;
}
void high() {
    try {
        mid();
    }
    catch (const logic_error &amp;e) {          // wrong type: does not match runtime_error
        cout &lt;&lt; "high: logic_error" &lt;&lt; endl;
    }
    cout &lt;&lt; "high: end (skipped)" &lt;&lt; endl;
}

int main() {
    try {
        high();
        cout &lt;&lt; "main: after high (skipped)" &lt;&lt; endl;
    }
    catch (const exception &amp;e) {
        cout &lt;&lt; "main: final handler got '" &lt;&lt; e.what() &lt;&lt; "'" &lt;&lt; endl;
    }
    cout &lt;&lt; "main: program continues" &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><b>Step 1.</b> main's try calls high; high's try calls mid; mid's try calls low. low prints <code>low: start</code> and throws <span class="hl-r">runtime_error("disk error")</span>.</div>
<div class="st"><b>Step 2.</b> low has no handler, so its frame is unwound. mid's handler <code>catch (const runtime_error &amp;e)</code> matches: it prints the cleaning-up line.</div>
<div class="st"><b>Step 3.</b> <code>throw;</code> re-throws the same object. "mid: end (skipped)" is skipped because the exception leaves mid.</div>
<div class="st"><b>Step 4.</b> high's handler is for <code>logic_error</code>. runtime_error is not a logic_error (they are siblings under exception), so <span class="tag red">no match</span>. "high: end (skipped)" is skipped too.</div>
<div class="st"><b>Step 5.</b> main's <code>catch (const exception &amp;e)</code> matches (base class). It prints the final handler line. "main: after high" was skipped.</div>
<div class="st"><b>Step 6.</b> Execution continues after main's handler: <code>main: program continues</code>.</div>
</div>
<pre><code>low: start
mid: caught 'disk error', cleaning up and rethrowing
main: final handler got 'disk error'
main: program continues</code></pre>
<p class="ans">Answer: four lines, as shown.</p></div>

<div class="wex"><p class="lab">Worked example 7 (catch(...) then throw;)</p>
<p class="q">A middle layer does not know which exception types may arrive, but must always clean up. Use catch(...) and re-throw.</p>
<p class="sol">Solution</p>
<ol><li>catch(...) catches anything; inside it you cannot name the object, but <code>throw;</code> still re-throws it with its original type.</li>
<li>So main can still tell the int 42 apart from the runtime_error.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;

void process(int k) {
    try {
        if (k == 1) throw 42;
        if (k == 2) throw runtime_error("timeout");
        cout &lt;&lt; "process " &lt;&lt; k &lt;&lt; " ok" &lt;&lt; endl;
    }
    catch (...) {                                   // do not know the type here
        cout &lt;&lt; "process: cleaning up after an error" &lt;&lt; endl;
        throw;                                      // pass the ORIGINAL exception upward
    }
}

int main() {
    for (int k = 0; k &lt;= 2; k++) {
        try {
            process(k);
        }
        catch (int e)                  { cout &lt;&lt; "main: int " &lt;&lt; e &lt;&lt; endl; }
        catch (const exception &amp;e)     { cout &lt;&lt; "main: " &lt;&lt; e.what() &lt;&lt; endl; }
    }
    return 0;
}</code></pre>
<pre><code>process 0 ok
process: cleaning up after an error
main: int 42
process: cleaning up after an error
main: timeout</code></pre>
<p class="ans">Answer: as shown: cleanup runs for every error, and the real type reaches main.</p></div>

<div class="wex"><p class="lab">Worked example 8 (translate a low-level error into a higher-level one)</p>
<p class="q">parseMark throws invalid_argument or out_of_range. total() catches them and throws a ReportError that adds which entry failed.</p>
<p class="sol">Solution</p>
<ol><li>Set a: 78 + 91 + 66 = 235.</li>
<li>Set b: entry 2 "abc" is not a number; total throws ReportError with the context "entry 2".</li>
<li>Set c: entry 2 is 120, outside 0..100. The total is never printed because the throw happens before the cout.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
#include &lt;string&gt;
using namespace std;

class ReportError : public runtime_error {          // higher-level error
public:
    ReportError(const string &amp;m) : runtime_error(m) {}
};

int parseMark(const string &amp;s) {                    // low level
    for (char ch : s)
        if (ch &lt; '0' || ch &gt; '9') throw invalid_argument("'" + s + "' is not a number");
    int m = stoi(s);
    if (m &lt; 0 || m &gt; 100) throw out_of_range("mark " + s + " outside 0..100");
    return m;
}

int total(const string marks[], int n) {           // middle level adds context
    int sum = 0;
    for (int i = 0; i &lt; n; i++) {
        try {
            sum += parseMark(marks[i]);
        }
        catch (const exception &amp;e) {
            throw ReportError("entry " + to_string(i + 1) + ": " + e.what());
        }
    }
    return sum;
}

int main() {
    string a[] = {"78", "91", "66"};
    string b[] = {"78", "abc", "66"};
    string c[] = {"78", "120", "66"};
    const string *sets[] = {a, b, c};
    for (int k = 0; k &lt; 3; k++) {
        try {
            int t = total(sets[k], 3);           // may throw ReportError
            cout &lt;&lt; "Total = " &lt;&lt; t &lt;&lt; endl;
        }
        catch (const ReportError &amp;e) {
            cout &lt;&lt; "Report rejected (" &lt;&lt; e.what() &lt;&lt; ")" &lt;&lt; endl;
        }
    }
    return 0;
}</code></pre>
<pre><code>Total = 235
Report rejected (entry 2: 'abc' is not a number)
Report rejected (entry 2: mark 120 outside 0..100)</code></pre>
<p class="ans">Answer: as shown. This is the other common style of hierarchical error management: each layer reports in its own terms.</p></div>

<div class="tool"><p class="tt">Exception flow stepper <span>predict each line before revealing it</span></p>
<div class="row"><select data-x="sc"><option value="levels">Four levels with rethrow and a non-matching handler</option><option value="rethrow">Detect, log and rethrow, decide</option><option value="unwind">Stack unwinding with destructors</option><option value="flow">Basic flow (A to I)</option><option value="slice">throw; vs throw e;</option></select>
<button class="btn" data-x="next">Reveal next line</button><button class="btn" data-x="all">Show all</button><button class="btn" data-x="reset">Reset</button></div>
<pre><code data-x="code"></code></pre>
<div class="out" data-x="out"></div>
</div>

<h2>4. throw; versus throw e;</h2>
<div class="cards">
<div class="card2 green"><b>throw;</b>Re-throws the <i>original</i> object, with its real (dynamic) type. No copy. Use this.</div>
<div class="card2 red"><b>throw e;</b>Throws a <i>new copy</i> made from e's declared type. If e is a Base&amp; bound to a Derived, the copy is only a Base: <b>slicing</b>.</div>
</div>
<div class="wex"><p class="lab">Worked example 9 (throw; vs throw e;)</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base { public: virtual const char* name() const { return "Base"; } virtual ~Base() { } };
class Derived : public Base { public: const char* name() const override { return "Derived"; } };

void inner(int mode) {
    try {
        throw Derived();
    }
    catch (Base &amp;e) {
        if (mode == 1) throw;          // rethrows the ORIGINAL Derived object
        else throw e;                  // throws a NEW copy of type Base (sliced)
    }
}

int main() {
    for (int mode = 1; mode &lt;= 2; mode++) {
        try { inner(mode); }
        catch (Base &amp;e) { cout &lt;&lt; "mode " &lt;&lt; mode &lt;&lt; ": caught " &lt;&lt; e.name() &lt;&lt; endl; }
    }
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>Mode 1: throw; sends the original Derived object onward, so the outer handler sees Derived.</li>
<li>Mode 2: throw e; copies e as its static type Base: the Derived part is sliced off.</li></ol>
<pre><code>mode 1: caught Derived
mode 2: caught Base</code></pre>
<p class="ans">Answer: always use throw; to re-throw.</p></div>

<div class="box note"><p class="t">Beyond the syllabus: exception specifications</p><p>Old textbooks show <code>void f() throw(int, double)</code> to list what a function may throw. These dynamic exception specifications were removed in C++17 (g++ -std=c++17 rejects them). Modern C++ only has <code>noexcept</code>, which states that a function throws nothing.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: predict the output (one line)</button><div hidden>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;

struct Log {
    char c;
    Log(char x) : c(x) { cout &lt;&lt; "+" &lt;&lt; c; }
    ~Log() { cout &lt;&lt; "-" &lt;&lt; c; }
};

void f() {
    Log a('a');
    try {
        Log b('b');
        throw logic_error("L");
    }
    catch (const logic_error &amp;e) {
        cout &lt;&lt; " f:" &lt;&lt; e.what();
        throw;
    }
}

int main() {
    try {
        Log m('m');
        f();
    }
    catch (const exception &amp;e) {
        cout &lt;&lt; " main:" &lt;&lt; e.what();
    }
    cout &lt;&lt; " end" &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Construct m, then a, then b. The throw leaves the inner try block, so b is destroyed <b>before</b> f's handler body runs: -b, then " f:L". throw; leaves f: a is destroyed (-a). Leaving main's try destroys m (-m). Then main's handler and " end".</p>
<pre><code>+m+a+b-b f:L-a-m main:L end</code></pre>
</div></div>

<div class="box tip"><p class="t">Exam tip</p>
<ul>
<li>For "user-defined exception" questions, the examiner looks for: a class (ideally derived from exception), a constructor storing the message or data, an overridden what(), <code>throw ClassName(...)</code>, and <code>catch (const ClassName &amp;e)</code>.</li>
<li>For "re-throwing" questions, show three levels and write the trace in words; say explicitly that <code>throw;</code> passes the same object.</li>
<li>Always show at least one valid and one invalid input in the output.</li>
</ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Catching the base class before the derived class.</li>
<li>Catching custom exceptions by value: copies and slices them.</li>
<li>Writing <code>throw e;</code> to re-throw instead of <code>throw;</code>.</li>
<li>Forgetting const and noexcept in the what() override, so it does not override std::exception::what (use override to catch this).</li>
<li>Returning a pointer to a local string from what(); store the message as a member.</li>
<li>Writing <code>9/5*c + 32</code>: integer 9/5 is 1. Use 9.0/5.0.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">4 parts of a good custom exception class</div><div class="bk">Derive from std::exception; store message/data; constructor; override const char* what() const noexcept.</div></div>
<div class="flip"><div class="fr">Throw by ___, catch by ___</div><div class="bk">Throw by value, catch by const reference.</div></div>
<div class="flip"><div class="fr">Order of handlers in a hierarchy</div><div class="bk">Most derived first, most general (exception, then ...) last.</div></div>
<div class="flip"><div class="fr">throw; does what?</div><div class="bk">Re-throws the current exception object, unchanged, to the next enclosing handler.</div></div>
<div class="flip"><div class="fr">throw; outside a handler?</div><div class="bk">No current exception: std::terminate is called.</div></div>
<div class="flip"><div class="fr">Constructor throws: does the destructor run?</div><div class="bk">No, the object was never fully constructed. Already-built members are destroyed.</div></div>
<div class="flip"><div class="fr">Hierarchical error management in 3 words</div><div class="bk">Detect (low), log/clean (middle), decide (top).</div></div>
</div>
`,
  quiz: [
    {q: "To re-throw the exception currently being handled, write", o: ["rethrow;","throw(e);","throw e;","throw;"], a: 3, w: "throw; re-throws the same object without copying or slicing. throw e; and throw(e); make a new copy of e's static type; rethrow is not a C++ keyword."},
    {q: "FileError derives from AppError. The first handler is catch(const AppError&amp;), the second catch(const FileError&amp;). A FileError is thrown. Which runs?", o: ["the FileError handler","the AppError handler","both","neither"], a: 1, w: "The first matching handler wins, and a base reference matches a derived object, so the FileError handler is unreachable. Only one handler ever runs."},
    {q: "A re-thrown exception is caught by", o: ["an enclosing try/catch (usually in a caller)","the same catch block again","a later catch block of the same try","nobody"], a: 0, w: "It propagates outward from the current handler; the sibling handlers of the same try are not tried again. If no outer handler matches, terminate is called."},
    {q: "The recommended way to catch an exception object is", o: ["by value","by const reference","by pointer","with catch(...) only"], a: 1, w: "No copy, no slicing, virtual what() still works. By value copies and slices; by pointer needs a matching throw new ... and manual delete; catch(...) loses the object."},
    {q: "The function a custom exception should override to provide its message is", o: ["error()","toString()","message()","what()"], a: 3, w: "std::exception declares virtual const char* what() const noexcept. The other names are not members of std::exception."},
    {q: "If a constructor throws, the object's destructor", o: ["runs normally","does not run, because the object was never fully created","runs twice","runs only for globals"], a: 1, w: "Only fully constructed members and bases are cleaned up; the object itself never existed."},
    {q: "Dynamic exception specifications such as throw(int) after a function header in C++17 are", o: ["the same as noexcept","only allowed on constructors","required","removed (rejected by the compiler)"], a: 3, w: "They were deprecated in C++11 and removed in C++17; only noexcept remains."},
    {q: "Inside catch(...), the exception object", o: ["is available as the variable e","cannot be named, but throw; still re-throws it with its original type","is converted to std::exception","is destroyed before the block runs"], a: 1, w: "catch(...) has no parameter, so you cannot use the object, yet throw; passes it on unchanged."},
    {q: "In the FAT question, what does the converter return for C = -40?", o: ["8","it throws InvalidTemperature","-72","-40"], a: 3, w: "(9/5)(-40) + 32 = -72 + 32 = -40. -40 is above -273.15, so nothing is thrown; -72 forgets the +32."},
    {q: "A student writes return 9/5*c + 32; in toFahrenheit (c is double). For c = 100 the result is", o: ["212","132","180","compile error"], a: 1, w: "9/5 is integer division = 1, so 1*100 + 32 = 132. Writing 9.0/5.0 gives the correct 212."},
    {q: "Which declaration correctly overrides what() in a class derived from std::exception?", o: ["virtual void what() const;","char* what() noexcept;","string what() { ... }","const char* what() const noexcept override { ... }"], a: 3, w: "The return type must be const char*, the function must be const, and it should be noexcept to match the base; the others change the signature and so do not override."},
    {q: "Code: try { Log b('b'); throw 1; } catch(int) { cout &lt;&lt; \"h\"; }. When is b destroyed?", o: ["after the handler prints h","before the handler body runs","never","at the end of main"], a: 1, w: "Leaving the try block (by the throw) destroys its locals first; then the handler runs. So -b appears before h."},
    {q: "Why derive a custom exception from std::exception rather than writing an unrelated class?", o: ["It makes the program faster","So it can be thrown by pointer","It is required by the compiler","So a generic catch (const exception &amp;e) can also handle it and what() works"], a: 3, w: "Any type can be thrown, but sharing the standard base lets general handlers catch it and print a message."},
    {q: "low() throws runtime_error; mid() catches runtime_error and does throw;. high() only has catch(const logic_error&amp;). Who handles it?", o: ["the next enclosing handler outside high (e.g. main)","mid","high","nobody: compile error"], a: 0, w: "runtime_error and logic_error are siblings, so high's handler does not match; the exception continues outward to main."}
  ],
  exam: [
    {q: 'How do you create a user-defined exception in C++? Write a program for a bank account in which withdraw() throws a custom exception InsufficientFunds that carries the shortfall amount, and main() handles it without terminating. (Scenario of FAT D2 April 2026, Q9)', m: 10, ans: String.raw`
<p><b>Steps (3 marks):</b> derive a class from std::exception (or runtime_error), store the message and any extra data, override what() as const noexcept, throw an object by value, catch by const reference.</p>
<p><b>Program (5 marks):</b></p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
#include &lt;exception&gt;
using namespace std;

class InsufficientFunds : public exception {      // custom exception class
    double needed;
    string msg;
public:
    InsufficientFunds(double n) : needed(n) {
        msg = "insufficient funds: short by " + to_string((int)n);
    }
    const char* what() const noexcept override { return msg.c_str(); }
    double shortBy() const { return needed; }
};

class Account {
    double balance;
public:
    Account(double b) : balance(b) { }
    void withdraw(double amt) {
        if (amt &gt; balance) throw InsufficientFunds(amt - balance);
        balance -= amt;
        cout &lt;&lt; "withdrew " &lt;&lt; amt &lt;&lt; ", balance " &lt;&lt; balance &lt;&lt; endl;
    }
};

int main() {
    Account acc(5000);
    double requests[] = {1200, 4500, 800};
    for (double r : requests) {
        try {
            acc.withdraw(r);
        }
        catch (const InsufficientFunds &amp;e) {
            cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; " (need " &lt;&lt; e.shortBy() &lt;&lt; " more)" &lt;&lt; endl;
        }
    }
    return 0;
}</code></pre>
<p><b>Output (2 marks):</b></p>
<pre><code>withdrew 1200, balance 3800
Error: insufficient funds: short by 700 (need 700 more)
withdrew 800, balance 3000</code></pre>`},
    {q: 'Write a C++ program to design a class named TemperatureConverter that converts temperature values from Celsius to Fahrenheit using F = (9/5)C + 32. Create a user-defined exception named InvalidTemperature that is thrown whenever the entered temperature is below absolute zero (-273.15 C), and write code to handle it. (Asked in FAT D1 April 2026, Q10a)', m: 10, ans: String.raw`
<p><b>Design (2 marks):</b> InvalidTemperature derives from exception, stores the bad value and a message, overrides what(). TemperatureConverter::toFahrenheit checks the lower limit and throws before converting.</p>
<p><b>Program (5 marks):</b></p>
<pre><code>#include &lt;iostream&gt;
#include &lt;exception&gt;
#include &lt;string&gt;
#include &lt;sstream&gt;
using namespace std;

class InvalidTemperature : public exception {          // user-defined exception
    double value;
    string msg;
public:
    InvalidTemperature(double c) : value(c) {
        ostringstream os;
        os &lt;&lt; "Invalid temperature " &lt;&lt; c &lt;&lt; " C: below absolute zero (-273.15 C)";
        msg = os.str();
    }
    const char* what() const noexcept override { return msg.c_str(); }
    double getValue() const { return value; }
};

class TemperatureConverter {
public:
    double toFahrenheit(double c) {
        if (c &lt; -273.15)
            throw InvalidTemperature(c);               // detect and throw
        return (9.0 / 5.0) * c + 32;                   // F = (9/5)C + 32
    }
};

int main() {
    TemperatureConverter tc;
    int n;
    cin &gt;&gt; n;
    for (int i = 0; i &lt; n; i++) {
        double c;
        cin &gt;&gt; c;
        try {
            double f = tc.toFahrenheit(c);
            cout &lt;&lt; c &lt;&lt; " C = " &lt;&lt; f &lt;&lt; " F" &lt;&lt; endl;
        }
        catch (const InvalidTemperature &amp;e) {
            cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl;
        }
    }
    cout &lt;&lt; "Conversion finished" &lt;&lt; endl;
    return 0;
}</code></pre>
<p><b>Input and output (3 marks):</b></p>
<pre><code>4
100
-40
-300
36.6</code></pre>
<pre><code>100 C = 212 F
-40 C = -40 F
Error: Invalid temperature -300 C: below absolute zero (-273.15 C)
36.6 C = 97.88 F
Conversion finished</code></pre>
<p>Check: 100 C gives 1.8 x 100 + 32 = 212 F; 36.6 C gives 97.88 F; -300 is rejected; the program continues to the end.</p>`},
    {q: 'Explain re-throwing of exceptions with a program showing how errors can be managed hierarchically: a low-level function detects an error, an intermediate function logs it and re-throws, and main() finally handles it.', m: 10, ans: String.raw`
<p><b>Theory (3 marks):</b> throw; inside a handler passes the same exception to the next outer handler; used for layered responsibility (detect, log/clean, decide); it differs from throw e; which copies and may slice.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;

void low() {
    cout &lt;&lt; "low: start" &lt;&lt; endl;
    throw runtime_error("disk error");
}
void mid() {
    try {
        low();
    }
    catch (const runtime_error &amp;e) {
        cout &lt;&lt; "mid: caught '" &lt;&lt; e.what() &lt;&lt; "', cleaning up and rethrowing" &lt;&lt; endl;
        throw;
    }
    cout &lt;&lt; "mid: end (skipped)" &lt;&lt; endl;
}
void high() {
    try {
        mid();
    }
    catch (const logic_error &amp;e) {          // wrong type: does not match runtime_error
        cout &lt;&lt; "high: logic_error" &lt;&lt; endl;
    }
    cout &lt;&lt; "high: end (skipped)" &lt;&lt; endl;
}

int main() {
    try {
        high();
        cout &lt;&lt; "main: after high (skipped)" &lt;&lt; endl;
    }
    catch (const exception &amp;e) {
        cout &lt;&lt; "main: final handler got '" &lt;&lt; e.what() &lt;&lt; "'" &lt;&lt; endl;
    }
    cout &lt;&lt; "main: program continues" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>low: start
mid: caught 'disk error', cleaning up and rethrowing
main: final handler got 'disk error'
main: program continues</code></pre>
<p><b>Trace (3 marks):</b> low throws runtime_error; mid's handler logs and re-throws; high's handler is for logic_error, which does not match, so the exception leaves high (its last line is skipped); main's handler for the base class exception finally catches it; the program continues.</p>`},
    {q: 'Create a class Applicant whose constructor throws a user-defined exception InvalidAge when the age is outside 18 to 60. Read n applicants from the keyboard and report each valid registration and each error.', m: 8, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
#include &lt;exception&gt;
using namespace std;

class InvalidAge : public exception {
    string msg;
public:
    InvalidAge(int a) : msg("invalid age " + to_string(a) + " (must be 18 to 60)") { }
    const char* what() const noexcept override { return msg.c_str(); }
};

class Applicant {
    string name;
    int age;
public:
    Applicant(string n, int a) : name(n) {
        if (a &lt; 18 || a &gt; 60) throw InvalidAge(a);   // constructor refuses bad data
        age = a;
        cout &lt;&lt; "Registered " &lt;&lt; name &lt;&lt; ", age " &lt;&lt; age &lt;&lt; endl;
    }
};

int main() {
    int n;
    cin &gt;&gt; n;
    for (int i = 0; i &lt; n; i++) {
        string name;
        int age;
        cin &gt;&gt; name &gt;&gt; age;
        try {
            Applicant a(name, age);
        }
        catch (const InvalidAge &amp;e) {
            cout &lt;&lt; name &lt;&lt; ": " &lt;&lt; e.what() &lt;&lt; endl;
        }
    }
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>4
Neha 22
Omar 15
Pooja 45
Qadir 72</code></pre>
<pre><code>Registered Neha, age 22
Omar: invalid age 15 (must be 18 to 60)
Registered Pooja, age 45
Qadir: invalid age 72 (must be 18 to 60)</code></pre>
<p>Note: when the constructor throws, the Applicant object is never created, so no destructor runs for it.</p>`},
    {q: 'Why must catch blocks for derived exception classes appear before those for their base classes? Illustrate with an exception class hierarchy.', m: 6, ans: String.raw`
<p>Handlers are tested top to bottom and the first match wins; a handler for a base class (by reference) matches all derived classes, so a later derived handler would be unreachable (g++ warns about it).</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
#include &lt;string&gt;
using namespace std;

class AppError : public runtime_error {                   // base of our own hierarchy
public:
    AppError(const string &amp;m) : runtime_error(m) { }
};
class FileError : public AppError {
public:
    FileError(const string &amp;f) : AppError("cannot open " + f) { }
};
class NetworkError : public AppError {
public:
    NetworkError(const string &amp;h) : AppError("no route to " + h) { }
};

void job(int k) {
    if (k == 1) throw FileError("marks.csv");
    if (k == 2) throw NetworkError("vtop server");
    if (k == 3) throw AppError("generic failure");
    if (k == 4) throw logic_error("bad logic");          // a std exception outside AppError
}

int main() {
    for (int k = 1; k &lt;= 4; k++) {
        try {
            job(k);
        }
        catch (const FileError &amp;e)    { cout &lt;&lt; "[file] " &lt;&lt; e.what() &lt;&lt; endl; }      // most derived first
        catch (const NetworkError &amp;e) { cout &lt;&lt; "[net] " &lt;&lt; e.what() &lt;&lt; endl; }
        catch (const AppError &amp;e)     { cout &lt;&lt; "[app] " &lt;&lt; e.what() &lt;&lt; endl; }       // then their base
        catch (const exception &amp;e)    { cout &lt;&lt; "[std] " &lt;&lt; e.what() &lt;&lt; endl; }       // most general last
    }
    return 0;
}</code></pre>
<pre><code>[file] cannot open marks.csv
[net] no route to vtop server
[app] generic failure
[std] bad logic</code></pre>`},
    {q: 'Differentiate between throw; and throw e; inside a catch block. Write a program that shows the difference in output.', m: 5, ans: String.raw`
<div class="tw"><table><tr><th class="l">throw;</th><th class="l">throw e;</th></tr>
<tr><td class="l g">re-throws the original object</td><td class="l r">throws a new copy</td></tr>
<tr><td class="l g">keeps the dynamic (real) type</td><td class="l r">uses e's static type: a Derived caught as Base&amp; is sliced to Base</td></tr></table></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base { public: virtual const char* name() const { return "Base"; } virtual ~Base() { } };
class Derived : public Base { public: const char* name() const override { return "Derived"; } };

void inner(int mode) {
    try {
        throw Derived();
    }
    catch (Base &amp;e) {
        if (mode == 1) throw;          // rethrows the ORIGINAL Derived object
        else throw e;                  // throws a NEW copy of type Base (sliced)
    }
}

int main() {
    for (int mode = 1; mode &lt;= 2; mode++) {
        try { inner(mode); }
        catch (Base &amp;e) { cout &lt;&lt; "mode " &lt;&lt; mode &lt;&lt; ": caught " &lt;&lt; e.name() &lt;&lt; endl; }
    }
    return 0;
}</code></pre>
<pre><code>mode 1: caught Derived
mode 2: caught Base</code></pre>`},
    {q: 'Predict the output of the following program and explain the order in which objects are destroyed. (Log prints +c on construction and -c on destruction; f() rethrows a logic_error.)', m: 5, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;

struct Log {
    char c;
    Log(char x) : c(x) { cout &lt;&lt; "+" &lt;&lt; c; }
    ~Log() { cout &lt;&lt; "-" &lt;&lt; c; }
};

void f() {
    Log a('a');
    try {
        Log b('b');
        throw logic_error("L");
    }
    catch (const logic_error &amp;e) {
        cout &lt;&lt; " f:" &lt;&lt; e.what();
        throw;
    }
}

int main() {
    try {
        Log m('m');
        f();
    }
    catch (const exception &amp;e) {
        cout &lt;&lt; " main:" &lt;&lt; e.what();
    }
    cout &lt;&lt; " end" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>+m+a+b-b f:L-a-m main:L end</code></pre>
<p>m, a, b are built in that order. The throw leaves the inner try block, so b is destroyed before f's handler body runs. f re-throws; leaving f destroys a; leaving main's try destroys m; then main's handler runs and finally " end".</p>`}
  ],
  init: function (root) {
    var S = {
      levels: {code: "#include <iostream>\n#include <stdexcept>\nusing namespace std;\n\nvoid low() {\n    cout << \"low: start\" << endl;\n    throw runtime_error(\"disk error\");\n}\nvoid mid() {\n    try {\n        low();\n    }\n    catch (const runtime_error &e) {\n        cout << \"mid: caught '\" << e.what() << \"', cleaning up and rethrowing\" << endl;\n        throw;\n    }\n    cout << \"mid: end (skipped)\" << endl;\n}\nvoid high() {\n    try {\n        mid();\n    }\n    catch (const logic_error &e) {          // wrong type: does not match runtime_error\n        cout << \"high: logic_error\" << endl;\n    }\n    cout << \"high: end (skipped)\" << endl;\n}\n\nint main() {\n    try {\n        high();\n        cout << \"main: after high (skipped)\" << endl;\n    }\n    catch (const exception &e) {\n        cout << \"main: final handler got '\" << e.what() << \"'\" << endl;\n    }\n    cout << \"main: program continues\" << endl;\n    return 0;\n}", out: ["low: start", "mid: caught 'disk error', cleaning up and rethrowing", "main: final handler got 'disk error'", "main: program continues"]},
      rethrow: {code: "#include <iostream>\n#include <stdexcept>\nusing namespace std;\n\nint readSensor(int id) {                          // lowest level: detects the problem\n    if (id < 0) throw invalid_argument(\"negative sensor id\");\n    return id * 10;\n}\n\nint average(int a, int b) {                       // middle level: logs, then passes it up\n    try {\n        return (readSensor(a) + readSensor(b)) / 2;\n    }\n    catch (const invalid_argument &e) {\n        cout << \"average(): logging '\" << e.what() << \"', rethrowing\" << endl;\n        throw;                                    // rethrow the SAME exception object\n    }\n}\n\nint main() {                                      // top level: decides what to do\n    int pairs[2][2] = { {3, 5}, {4, -2} };\n    for (auto &p : pairs) {\n        try {\n            int avg = average(p[0], p[1]);\n            cout << \"average = \" << avg << endl;\n        }\n        catch (const exception &e) {\n            cout << \"main(): reading skipped (\" << e.what() << \")\" << endl;\n        }\n    }\n    return 0;\n}", out: ["average = 40", "average(): logging 'negative sensor id', rethrowing", "main(): reading skipped (negative sensor id)"]},
      unwind: {code: "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Guard {\n    string name;\npublic:\n    Guard(string n) : name(n) { cout << \"  acquire \" << name << endl; }\n    ~Guard() { cout << \"  release \" << name << endl; }\n};\n\nvoid level2() {\n    Guard g2(\"G2\");\n    cout << \"  level2 throws\" << endl;\n    throw 99;\n    cout << \"  never printed\" << endl;\n}\n\nvoid level1() {\n    Guard g1(\"G1\");\n    level2();\n    cout << \"  never printed either\" << endl;\n}\n\nint main() {\n    try {\n        level1();\n    }\n    catch (int e) {\n        cout << \"main caught \" << e << endl;    // G2 and G1 were already released\n    }\n    return 0;\n}", out: ["  acquire G1", "  acquire G2", "  level2 throws", "  release G2", "  release G1", "main caught 99"]},
      flow: {code: "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"A\" << endl;\n    try {\n        cout << \"B\" << endl;\n        throw 1;\n        cout << \"C\" << endl;             // never runs\n    }\n    catch (double d) { cout << \"D\" << endl; }   // no conversion int -> double for catch\n    catch (int i)    { cout << \"E\" << endl; }\n    cout << \"F\" << endl;\n    try {\n        cout << \"G\" << endl;             // no throw: catch blocks are skipped\n    }\n    catch (int i) { cout << \"H\" << endl; }\n    cout << \"I\" << endl;\n    return 0;\n}", out: ["A", "B", "E", "F", "G", "I"]},
      slice: {code: "#include <iostream>\nusing namespace std;\n\nclass Base { public: virtual const char* name() const { return \"Base\"; } virtual ~Base() { } };\nclass Derived : public Base { public: const char* name() const override { return \"Derived\"; } };\n\nvoid inner(int mode) {\n    try {\n        throw Derived();\n    }\n    catch (Base &e) {\n        if (mode == 1) throw;          // rethrows the ORIGINAL Derived object\n        else throw e;                  // throws a NEW copy of type Base (sliced)\n    }\n}\n\nint main() {\n    for (int mode = 1; mode <= 2; mode++) {\n        try { inner(mode); }\n        catch (Base &e) { cout << \"mode \" << mode << \": caught \" << e.name() << endl; }\n    }\n    return 0;\n}", out: ["mode 1: caught Derived", "mode 2: caught Base"]}
    };
    var sel = root.querySelector('[data-x=sc]'), codeEl = root.querySelector('[data-x=code]'), outEl = root.querySelector('[data-x=out]');
    var k = 0;
    function draw() {
      var s = S[sel.value], lines = s.out.slice(0, k);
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
  id: 'm5-3',
  mod: 5,
  title: 'Function templates and type parameters',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Without templates you would write maxOf for int, again for double, again for string. A function template writes the logic once with a placeholder type; the compiler generates each version you use. This is <b>generic programming</b>.</p>

<h2>1. What is a template?</h2>
<div class="box def"><p class="t">Definition (from your class slides)</p>
<p>A <b>template</b> is a method for writing a single function or class for a family of similar functions or classes in a generic manner. There are two types: <b>function templates</b> and <b>class templates</b>. When a single function is written for a family of similar functions, it is called a <b>function template</b>; in it, at least one formal argument is generic.</p></div>

<div class="box formula"><p class="t">Syntax</p>
<pre><code>template &lt;typename T&gt;          // or: template &lt;class T&gt;  (same meaning here)
T maxOf(T a, T b) {
    return (a &gt; b) ? a : b;
}</code></pre>
<p>General form from the slides: <code>template&lt;class T&gt; T functionname(T formalarguments) { ... return (T); }</code></p></div>
<ul>
<li><b>T</b> is a <b>type parameter</b>: a name that stands for any type. typename and class are interchangeable in this position.</li>
<li>The template itself is not a function. When you call <code>maxOf(3, 9)</code>, the compiler <b>deduces</b> T = int and <b>instantiates</b> (generates) <code>int maxOf(int, int)</code>. Each distinct T gives a separate function, all at compile time.</li>
<li><b>Explicit template argument at the call</b>: <code>maxOf&lt;double&gt;(4, 6.5)</code> sets T yourself; then normal conversions apply to the arguments.</li>
<li>Deduction must be consistent: <code>maxOf(4, 6.5)</code> fails (T cannot be both int and double).</li>
<li>The type used must support every operation in the body (here operator &gt;). A class without &gt; fails to compile when instantiated.</li>
<li>Templates are a form of <b>compile-time polymorphism</b>.</li>
</ul>

<svg viewBox="0 0 520 200" class="fig" role="img" aria-label="Instantiation: one template maxOf with type parameter T is fed to the compiler; the calls maxOf(3,9), maxOf(2.5,1.75) and maxOf('p','k') make the compiler generate three separate functions for int, double and char">
<defs><marker id="m5c1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-acc"/></marker></defs>
<rect x="10" y="62" width="150" height="76" rx="8" class="s-purple f-purple" stroke-width="2"/>
<text x="85" y="84" text-anchor="middle" font-size="12" class="t-purple">template &lt;typename T&gt;</text>
<text x="85" y="102" text-anchor="middle" font-size="12" class="t-purple">T maxOf(T a, T b)</text>
<text x="85" y="124" text-anchor="middle" font-size="11" class="t-mute">written once</text>
<rect x="200" y="78" width="100" height="44" rx="22" class="s-acc f-acc" stroke-width="2"/>
<text x="250" y="98" text-anchor="middle" font-size="12" class="t-acc">compiler</text>
<text x="250" y="113" text-anchor="middle" font-size="10" class="t-mute">deduces T</text>
<path d="M160,100 L198,100" class="s-acc" stroke-width="2" fill="none" marker-end="url(#m5c1)"/>
<path d="M300,92 L338,40" class="s-acc" stroke-width="2" fill="none" marker-end="url(#m5c1)"/>
<path d="M300,100 L338,100" class="s-acc" stroke-width="2" fill="none" marker-end="url(#m5c1)"/>
<path d="M300,108 L338,160" class="s-acc" stroke-width="2" fill="none" marker-end="url(#m5c1)"/>
<rect x="340" y="18" width="172" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="426" y="35" text-anchor="middle" font-size="11" class="t-blue">int maxOf(int, int)</text>
<text x="426" y="50" text-anchor="middle" font-size="10" class="t-mute">from maxOf(3, 9)</text>
<rect x="340" y="80" width="172" height="40" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="426" y="97" text-anchor="middle" font-size="11" class="t-green">double maxOf(double, double)</text>
<text x="426" y="112" text-anchor="middle" font-size="10" class="t-mute">from maxOf(2.5, 1.75)</text>
<rect x="340" y="142" width="172" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="426" y="159" text-anchor="middle" font-size="11" class="t-amber">char maxOf(char, char)</text>
<text x="426" y="174" text-anchor="middle" font-size="10" class="t-mute">from maxOf('p', 'k')</text>
</svg>

<div class="cards">
<div class="card2 amber"><b>Function overloading</b>You write a separate body for each type. Same name, different code. Good when the logic differs by type.</div>
<div class="card2 purple"><b>Function template</b>You write one body; the compiler writes the copies. Good when the logic is identical for every type.</div>
<div class="card2 red"><b>Macro (#define)</b>Text substitution, no type checking, arguments may be evaluated twice. Templates replace this in C++.</div>
</div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">A template max(x, y) is called with (17, 19), (1.5, 6.7) and ('A', 'B'). Give the output.</p>
<p class="sol">Solution</p>
<ol><li>(17, 19): T = int, 19. (1.5, 6.7): T = double, 6.7. ('A', 'B'): T = char, 'B' (code 66 &gt; 65).</li>
<li>The slide names the template <code>max</code>. With <code>using namespace std;</code> g++ rejects <code>max(17, 19)</code>: "call of overloaded 'max(int, int)' is ambiguous", because std::max is also visible. Rename it (here maximum) or drop using namespace std.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
T maximum(T x, T y) {              // slide calls it max: renamed to avoid std::max
    return (x &gt; y) ? x : y;
}

int main() {
    cout &lt;&lt; maximum(17, 19) &lt;&lt; endl;     // T = int
    cout &lt;&lt; maximum(1.5, 6.7) &lt;&lt; endl;   // T = double
    cout &lt;&lt; maximum('A', 'B') &lt;&lt; endl;   // T = char
    return 0;
}</code></pre>
<pre><code>19
6.7
B</code></pre>
<p class="ans">Answer: 19, 6.7, B (the slide's output).</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slides name their templates <code>max</code> and <code>swap</code>, use <code>void main()</code>, and the swap template is declared <code>T swap(T &amp;first, T &amp;second)</code> with <code>return(0);</code>. In modern g++ with <code>using namespace std;</code> both names clash with std::max and std::swap (ambiguous call errors), and a swap has nothing to return. Use your own names (maximum, swapValues), a <code>void</code> return type and <code>int main()</code>.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Use one maxOf template for int, double, char and string, and once with an explicit type.</p>
<p class="sol">Solution</p>
<ol><li>maxOf(3, 9): T = int, 9. maxOf(2.5, 1.75): T = double, 2.5.</li>
<li>maxOf('p', 'k'): characters compare by code, 'p' (112) is greater than 'k' (107).</li>
<li>Strings compare alphabetically: "mango" comes after "apple".</li>
<li>maxOf&lt;double&gt;(4, 6.5): T is fixed as double, 4 becomes 4.0, result 6.5.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;typename T&gt;                 // T is a type parameter
T maxOf(T a, T b) {
    return (a &gt; b) ? a : b;
}

int main() {
    cout &lt;&lt; maxOf(3, 9) &lt;&lt; endl;                       // T = int (deduced)
    cout &lt;&lt; maxOf(2.5, 1.75) &lt;&lt; endl;                  // T = double
    cout &lt;&lt; maxOf('p', 'k') &lt;&lt; endl;                   // T = char
    cout &lt;&lt; maxOf(string("apple"), string("mango")) &lt;&lt; endl;   // T = string
    cout &lt;&lt; maxOf&lt;double&gt;(4, 6.5) &lt;&lt; endl;             // explicit: 4 converted to double
    // maxOf(4, 6.5);   // ERROR: T deduced as int AND double: conflict
    return 0;
}</code></pre>
<pre><code>9
2.5
p
mango
6.5</code></pre>
<p class="ans">Answer: 9, 2.5, p, mango, 6.5.</p></div>

<div class="steps">
<div class="st"><b>Step 1.</b> <code>maxOf(3, 9)</code>: both arguments are int, so T = <span class="hl-b">int</span>. The compiler writes <code>int maxOf(int a, int b)</code> and calls it.</div>
<div class="st"><b>Step 2.</b> <code>maxOf(2.5, 1.75)</code>: both double, T = <span class="hl-g">double</span>. A second, separate function is generated.</div>
<div class="st"><b>Step 3.</b> <code>maxOf(4, 6.5)</code> would give T = int from the first argument and T = double from the second: <span class="tag red">deduction conflict</span>, compile error. No automatic conversion happens during deduction.</div>
<div class="st"><b>Step 4.</b> <code>maxOf&lt;double&gt;(4, 6.5)</code>: T is given, nothing to deduce. Now 4 is converted to 4.0 like any normal function argument. Result 6.5.</div>
<div class="st"><b>Step 5.</b> <code>maxOf(Point, Point)</code> for a struct with no <code>&gt;</code>: deduction works (T = Point), but instantiation fails: "no match for 'operator&gt;'". The type must support every operation the body uses.</div>
</div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides: swapping)</p>
<p class="q">Write a function template to swap two items of type int and of type float.</p>
<p class="sol">Solution</p>
<ol><li>Parameters are references (T &amp;), so the caller's variables change. With pass by value nothing would be swapped.</li>
<li>The local temp has type T too.</li>
<li>Input 10 25 and 1.5 7.25: after swapping 25 10 and 7.25 1.5.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
void swapValues(T &amp;first, T &amp;second) {   // slide: T swap(T&amp;, T&amp;) ... return(0);
    T temp;
    temp = first;
    first = second;
    second = temp;
}

int main() {
    int x, y;
    float a, b;
    cout &lt;&lt; "Enter any two integers: ";
    cin &gt;&gt; x &gt;&gt; y;
    cout &lt;&lt; "Enter any two real numbers: ";
    cin &gt;&gt; a &gt;&gt; b;
    cout &lt;&lt; endl;
    swapValues(x, y);                     // T = int
    cout &lt;&lt; "After swapping: " &lt;&lt; x &lt;&lt; " " &lt;&lt; y &lt;&lt; endl;
    swapValues(a, b);                     // T = float
    cout &lt;&lt; "After swapping: " &lt;&lt; a &lt;&lt; " " &lt;&lt; b &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input: <code>10 25 1.5 7.25</code></p>
<pre><code>Enter any two integers: Enter any two real numbers: 
After swapping: 25 10
After swapping: 7.25 1.5</code></pre>
<p class="ans">Answer: 25 10 and 7.25 1.5 (input came from a file, so it is not echoed after the prompts).</p></div>

<div class="wex"><p class="lab">Worked example 4 (generic sort)</p>
<p class="q">Write template functions to bubble-sort and print an array of any type.</p>
<p class="sol">Solution</p>
<ol><li>T is used for the array element type and for the temporary in the swap.</li>
<li>The same code sorts ints, doubles and strings, because all three support &gt; and assignment.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;class T&gt;
void bubbleSort(T arr[], int n) {
    for (int i = 0; i &lt; n - 1; i++)
        for (int j = 0; j &lt; n - 1 - i; j++)
            if (arr[j] &gt; arr[j + 1]) {
                T temp = arr[j];               // T used for a local variable too
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
}

template &lt;class T&gt;
void print(const T arr[], int n) {
    for (int i = 0; i &lt; n; i++) cout &lt;&lt; arr[i] &lt;&lt; " ";
    cout &lt;&lt; endl;
}

int main() {
    int a[] = {42, 7, 19, 3, 25};
    double d[] = {3.3, -1.5, 2.25};
    string s[] = {"Ravi", "Anu", "Kumar", "Bala"};
    bubbleSort(a, 5);  print(a, 5);
    bubbleSort(d, 3);  print(d, 3);
    bubbleSort(s, 4);  print(s, 4);
    return 0;
}</code></pre>
<pre><code>3 7 19 25 42 
-1.5 2.25 3.3 
Anu Bala Kumar Ravi </code></pre>
<p class="ans">Answer: as shown.</p></div>

<h2>2. More than one parameter, and non-type parameters</h2>
<p>A template can have several type parameters, <code>template &lt;class T1, class T2&gt;</code>, and <b>non-type parameters</b>, which are compile-time constant values such as <code>int N</code>.</p>
<div class="wex"><p class="lab">Worked example 5 (from your class slides: function template with multiple parameters)</p>
<p class="q">good(x, y) prints its two arguments, which may have different types. Call good(456, "hello").</p>
<p class="sol">Solution</p>
<ol><li>T1 and T2 are deduced independently: T1 = int, T2 = const char*.</li>
<li>Two more calls show other combinations.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T1, class T2&gt;       // two type parameters
void good(T1 x, T2 y) {
    cout &lt;&lt; x &lt;&lt; " " &lt;&lt; y &lt;&lt; endl;
}

int main() {
    good(456, "hello");             // T1 = int, T2 = const char*
    good(3.5, 'Z');                 // T1 = double, T2 = char
    good("roll", 23);               // T1 = const char*, T2 = int
    return 0;
}</code></pre>
<pre><code>456 hello
3.5 Z
roll 23</code></pre>
<p class="ans">Answer: 456 hello (the slide's output), then 3.5 Z and roll 23.</p></div>

<div class="wex"><p class="lab">Worked example 6 (non-type parameter)</p>
<p class="q">Show a pair of values of different types, and sum an array whose length N is deduced by the compiler.</p>
<p class="sol">Solution</p>
<ol><li>showPair(1, 2.5): T1 = int, T2 = double. A bool prints as 1.</li>
<li>sumArray takes the array by reference, so N is deduced: 3 for marks (80 + 75 + 91 = 246) and 4 for prices (9.5 + 20.25 + 0.25 + 70 = 100).</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;typename T1, typename T2&gt;          // two type parameters
void showPair(T1 a, T2 b) {
    cout &lt;&lt; "(" &lt;&lt; a &lt;&lt; ", " &lt;&lt; b &lt;&lt; ")" &lt;&lt; endl;
}

template &lt;typename T, int N&gt;                 // non-type parameter N
T sumArray(const T (&amp;arr)[N]) {
    T s = 0;
    for (int i = 0; i &lt; N; i++) s += arr[i];
    return s;
}

int main() {
    showPair(1, 2.5);
    showPair(string("roll"), 23);
    showPair('A', true);
    int marks[] = {80, 75, 91};
    double prices[] = {9.5, 20.25, 0.25, 70};
    cout &lt;&lt; sumArray(marks) &lt;&lt; " " &lt;&lt; sumArray(prices) &lt;&lt; endl;   // N deduced as 3 and 4
    return 0;
}</code></pre>
<pre><code>(1, 2.5)
(roll, 23)
(A, 1)
246 100</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h2>3. Overloading function templates</h2>
<p>The slides: "The function template can also be overloaded with multiple declarations." Two templates with the same name but different parameter lists are chosen by the number and types of the arguments, exactly like ordinary overloading.</p>
<div class="wex"><p class="lab">Worked example 7 (from your class slides: overloaded function template)</p>
<p class="q">display(T a) prints a; display(T a, int x) prints a x times. Predict the output of display(1); display(1.5); display(120, 2); display("hello", 3);</p>
<p class="sol">Solution</p>
<ol><li>One argument: version 1. display(1) prints 1, display(1.5) prints 1.5.</li>
<li>Two arguments: version 2. 120 twice, hello three times.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
void display(T a) {                  // version 1: one argument
    cout &lt;&lt; a &lt;&lt; endl;
}

template &lt;class T&gt;
void display(T a, int x) {           // version 2: overloaded, prints a x times
    for (int i = 0; i &lt; x; i++)
        cout &lt;&lt; a &lt;&lt; endl;
}

int main() {
    display(1);                      // version 1, T = int
    display(1.5);                    // version 1, T = double
    display(120, 2);                 // version 2, T = int
    display("hello", 3);             // version 2, T = const char*
    return 0;
}</code></pre>
<pre><code>1
1.5
120
120
hello
hello
hello</code></pre>
<p class="ans">Answer: 1, 1.5, 120, 120, hello, hello, hello. (The slide prints "Hello" with a capital H; the program prints exactly the string passed, "hello".)</p></div>

<div class="box formula"><p class="t">Rule: which function is called?</p>
<ol>
<li>An ordinary (non-template) function that matches <b>exactly</b> is preferred over a template.</li>
<li>Otherwise the template that can match exactly is used (even if the ordinary function would match after a promotion or conversion).</li>
<li>Explicit template arguments (f&lt;int&gt;(x)) always select the template.</li>
<li>If still nothing fits, ordinary conversions on the non-template function are tried; otherwise compile error.</li>
</ol></div>
<svg viewBox="0 0 520 210" class="fig" role="img" aria-label="Decision flowchart for a call f(x): if explicit template arguments are given, use the template; else if an ordinary function matches exactly, use it; else if a template can match exactly, use the template; else try conversions on ordinary functions, otherwise compile error">
<defs><marker id="m5c2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-gray"/></marker></defs>
<rect x="10" y="10" width="200" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="110" y="31" text-anchor="middle" font-size="12" class="t-blue">explicit f&lt;int&gt;(x)?</text>
<rect x="10" y="64" width="200" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="110" y="85" text-anchor="middle" font-size="12" class="t-blue">ordinary f matches exactly?</text>
<rect x="10" y="118" width="200" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="110" y="139" text-anchor="middle" font-size="12" class="t-blue">template matches exactly?</text>
<rect x="10" y="172" width="200" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="110" y="193" text-anchor="middle" font-size="12" class="t-blue">ordinary f by conversion?</text>
<g class="s-gray" stroke-width="2" fill="none">
<path d="M110,44 L110,62" marker-end="url(#m5c2)"/><path d="M110,98 L110,116" marker-end="url(#m5c2)"/><path d="M110,152 L110,170" marker-end="url(#m5c2)"/>
<path d="M210,27 L298,27" marker-end="url(#m5c2)"/><path d="M210,81 L298,81" marker-end="url(#m5c2)"/><path d="M210,135 L298,135" marker-end="url(#m5c2)"/><path d="M210,189 L298,189" marker-end="url(#m5c2)"/>
</g>
<text x="118" y="58" font-size="10" class="t-mute">no</text><text x="118" y="112" font-size="10" class="t-mute">no</text><text x="118" y="166" font-size="10" class="t-mute">no</text>
<text x="240" y="22" font-size="10" class="t-mute">yes</text><text x="240" y="76" font-size="10" class="t-mute">yes</text><text x="240" y="130" font-size="10" class="t-mute">yes</text><text x="240" y="184" font-size="10" class="t-mute">yes / no</text>
<rect x="300" y="10" width="210" height="34" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="405" y="31" text-anchor="middle" font-size="12" class="t-purple">template (show&lt;int&gt;(10))</text>
<rect x="300" y="64" width="210" height="34" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="405" y="85" text-anchor="middle" font-size="12" class="t-green">ordinary (show(10))</text>
<rect x="300" y="118" width="210" height="34" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="405" y="139" text-anchor="middle" font-size="12" class="t-purple">template (show('z'), show(2.5))</text>
<rect x="300" y="172" width="210" height="34" rx="6" class="s-red f-red" stroke-width="2"/>
<text x="405" y="193" text-anchor="middle" font-size="12" class="t-red">ordinary, else compile error</text>
</svg>
<div class="wex"><p class="lab">Worked example 8 (template vs ordinary function)</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;typename T&gt;
void show(T x) { cout &lt;&lt; "template show: " &lt;&lt; x &lt;&lt; endl; }

void show(int x) { cout &lt;&lt; "ordinary show(int): " &lt;&lt; x &lt;&lt; endl; }

template &lt;typename T&gt;
void show(T x, T y) { cout &lt;&lt; "two-argument template: " &lt;&lt; x &lt;&lt; ", " &lt;&lt; y &lt;&lt; endl; }

int main() {
    show(10);          // exact match with the ordinary function: non-template preferred
    show(2.5);         // only the template matches exactly: T = double
    show('z');         // template with T = char is exact; show(int) would need a promotion
    show&lt;int&gt;(10);     // explicit template argument forces the template
    show(1, 2);        // the two-argument template
    return 0;
}</code></pre>
<pre><code>ordinary show(int): 10
template show: 2.5
template show: z
template show: 10
two-argument template: 1, 2</code></pre>
<p class="ans">Answer: as shown; compare each call with the flowchart.</p></div>

<h2>4. Explicit specialization of a function template</h2>
<p><b>Explicit (full) specialization</b> supplies a separate body for one particular type, written with <code>template &lt;&gt;</code>. The classic case: for C-strings the generic maxOf would compare <em>addresses</em>, not text. (Class template specialization is in the next lesson.)</p>
<div class="wex"><p class="lab">Worked example 9</p>
<p class="q">Specialize maxOf for const char* using strcmp.</p>
<p class="sol">Solution</p>
<ol><li>template &lt;&gt; const char* maxOf&lt;const char*&gt;(const char* a, const char* b) gives the special body.</li>
<li>strcmp("pear", "apple") is positive, so "pear" is returned. The generic version would compare two pointer values, which is meaningless.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
using namespace std;

template &lt;typename T&gt;
T maxOf(T a, T b) { return (a &gt; b) ? a : b; }

template &lt;&gt;                                   // explicit (full) specialization for C-strings
const char* maxOf&lt;const char*&gt;(const char* a, const char* b) {
    return (strcmp(a, b) &gt; 0) ? a : b;        // compare the TEXT, not the addresses
}

int main() {
    const char *x = "pear", *y = "apple";
    cout &lt;&lt; maxOf(12, 30) &lt;&lt; endl;            // generic version
    cout &lt;&lt; maxOf(x, y) &lt;&lt; endl;              // specialized version
    return 0;
}</code></pre>
<pre><code>30
pear</code></pre>
<p class="ans">Answer: 30 and pear.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: one static variable or three?</button><div hidden>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
void counter(T x) {
    static int c = 0;            // one static variable PER instantiation
    c++;
    cout &lt;&lt; x &lt;&lt; ":" &lt;&lt; c &lt;&lt; " ";
}

int main() {
    counter(1);      // counter&lt;int&gt;
    counter(2);      // counter&lt;int&gt; again
    counter(1.5);    // counter&lt;double&gt;: a different function
    counter('a');    // counter&lt;char&gt;
    counter(3);      // counter&lt;int&gt;
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Every instantiation is a separate function with its own static variable. counter&lt;int&gt; is called three times (1, 2, 3), counter&lt;double&gt; once and counter&lt;char&gt; once.</p>
<pre><code>1:1 2:2 1.5:1 a:1 3:3 </code></pre>
</div></div>

<div class="box exam"><p class="t">In your past papers</p><p>FAT D1 April 2026 Q10b (10 marks) asks for a generic stack written as a <b>class template</b> and tested with int and floating-point data: it needs exactly the template syntax of this lesson plus the class-template rules of the next lesson. The syllabus lab task (Digital Certificate Verification System) also asks for "function templates for comparing and searching", like linearSearch and maxOf here.</p></div>
<div class="box tip"><p class="t">Exam tip</p>
<ul>
<li>Always write the <code>template &lt;class T&gt;</code> line directly above <b>each</b> template function.</li>
<li>Show the template being used with at least two different types (int and double; add string for full marks).</li>
<li>One line on "advantages": code reuse, type safety, no run-time cost, easier maintenance.</li>
</ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling maxOf(4, 6.5) and expecting automatic conversion: deduction fails. Use maxOf&lt;double&gt;(4, 6.5).</li>
<li>Forgetting the template line before each separate template function (every template needs its own header).</li>
<li>Naming your template max or swap together with using namespace std: ambiguous with std::max / std::swap.</li>
<li>Passing by value in a swap template: the caller's variables are not changed.</li>
<li>Using a type that lacks the operators the template body needs.</li>
<li>Thinking templates are resolved at run time. All instantiation is done by the compiler.</li>
<li>Writing the specialization before the primary template, or forgetting the empty angle brackets in template &lt;&gt;.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Two types of templates</div><div class="bk">Function templates and class templates.</div></div>
<div class="flip"><div class="fr">What is instantiation?</div><div class="bk">The compiler generating a real function from the template for a specific T, e.g. int maxOf(int, int).</div></div>
<div class="flip"><div class="fr">maxOf(4, 6.5) with one T?</div><div class="bk">Compile error: T deduced as both int and double. Fix: maxOf&lt;double&gt;(4, 6.5).</div></div>
<div class="flip"><div class="fr">typename vs class in template &lt;...&gt;</div><div class="bk">Same meaning for a type parameter.</div></div>
<div class="flip"><div class="fr">Non-type template parameter</div><div class="bk">A compile-time constant value, e.g. template &lt;class T, int N&gt;.</div></div>
<div class="flip"><div class="fr">Ordinary show(int) and template show(T): show(10)?</div><div class="bk">The ordinary function: exact non-template match wins.</div></div>
<div class="flip"><div class="fr">Syntax of a full specialization</div><div class="bk">template &lt;&gt; const char* maxOf&lt;const char*&gt;(const char* a, const char* b) { ... }</div></div>
<div class="flip"><div class="fr">Templates give which kind of polymorphism?</div><div class="bk">Compile-time (static) polymorphism.</div></div>
</div>
`,
  quiz: [
    {q: "In template &lt;typename T&gt;, T is called", o: ["a template argument value","a type parameter","a macro","a namespace"], a: 1, w: "It stands for a type that is supplied or deduced at compile time. It is not a value, macro or namespace."},
    {q: "For template &lt;typename T&gt; T maxOf(T a, T b), the call maxOf(4, 6.5)", o: ["returns 4","returns 6.5","returns 6","is a compile error (conflicting deduction)"], a: 3, w: "T would have to be both int and double; deduction does no conversions, so the call does not compile."},
    {q: "maxOf&lt;double&gt;(4, 6.5) returns", o: ["6","6.5","error","4"], a: 1, w: "T is fixed as double and 4 is converted to 4.0; the larger is 6.5."},
    {q: "A template show(T) and an ordinary show(int) exist. show(10) calls", o: ["the template","the ordinary function","ambiguous","both"], a: 1, w: "An exact non-template match is preferred over an equally exact template."},
    {q: "Same functions as before. show('z') calls", o: ["show(int) by promotion","the template with T = char","ambiguous","error"], a: 1, w: "The template can match exactly (T = char), which beats the promotion char to int needed by show(int)."},
    {q: "Template functions are instantiated", o: ["only once for all types","at run time","by the linker","at compile time for each type used"], a: 3, w: "Each distinct set of template arguments produces separate code, generated by the compiler."},
    {q: "In template &lt;typename T, int N&gt;, N is", o: ["a second type parameter","a non-type parameter (a compile-time constant)","a default argument","illegal"], a: 1, w: "Non-type parameters are values such as array sizes, fixed at compile time."},
    {q: "According to the slides, in a function template", o: ["no argument is generic","the return type must be void","all arguments must be generic","at least one formal argument is generic"], a: 3, w: "The slide's definition: at least one formal argument is generic; others may be ordinary types like int x in display(T a, int x)."},
    {q: "What does the slide program print for display(\"hello\", 3) with template void display(T a, int x)?", o: ["hello once","hello three times on separate lines","3 then hello","compile error"], a: 1, w: "The two-argument version loops x = 3 times, printing a and endl each time."},
    {q: "With using namespace std; and your own template max(T, T), the call max(17, 19)", o: ["calls std::max silently","returns 19","returns 17","is an ambiguous call (compile error)"], a: 3, w: "Both your max and std::max are viable and equally good, so g++ reports an ambiguous call. Rename your template."},
    {q: "template &lt;class T&gt; void swapValues(T a, T b) { T t = a; a = b; b = t; } After int x = 1, y = 2; swapValues(x, y); x and y are", o: ["2 and 1","1 and 2","compile error","undefined"], a: 1, w: "Parameters are copies (pass by value), so only the copies are swapped. Use T &amp;a, T &amp;b."},
    {q: "template&lt;class T1, class T2&gt; void good(T1 x, T2 y). In good(456, \"hello\"), T2 is", o: ["char","int","string","const char*"], a: 3, w: "A string literal decays to const char*; deduction never builds a std::string."},
    {q: "Each instantiation of a template function that contains static int c = 0;", o: ["shares one c with all instantiations","has its own c","makes c a global","is a compile error"], a: 1, w: "counter&lt;int&gt; and counter&lt;double&gt; are different functions, each with its own static variable."},
    {q: "Spot the error: template &lt;class T&gt; T add(T a, T b); template T sub(T a, T b) { return a - b; }", o: ["templates cannot return T","sub must be inline","nothing","the second template is missing its &lt;class T&gt; parameter list"], a: 3, w: "Every template declaration needs its own template &lt;class T&gt; header; T is not known in the second function otherwise."}
  ],
  exam: [
    {q: 'What is a function template? Write a function template to sort an array of any type using bubble sort, and another to display an array. Test with arrays of int, double and string.', m: 10, ans: String.raw`
<p><b>Definition (2 marks)</b>: a generic function defined with template &lt;typename T&gt;; the compiler generates a type-specific version for each type used (instantiation), avoiding repeated code. Advantages: reuse, type safety, no run-time cost.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;class T&gt;
void bubbleSort(T arr[], int n) {
    for (int i = 0; i &lt; n - 1; i++)
        for (int j = 0; j &lt; n - 1 - i; j++)
            if (arr[j] &gt; arr[j + 1]) {
                T temp = arr[j];               // T used for a local variable too
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
}

template &lt;class T&gt;
void print(const T arr[], int n) {
    for (int i = 0; i &lt; n; i++) cout &lt;&lt; arr[i] &lt;&lt; " ";
    cout &lt;&lt; endl;
}

int main() {
    int a[] = {42, 7, 19, 3, 25};
    double d[] = {3.3, -1.5, 2.25};
    string s[] = {"Ravi", "Anu", "Kumar", "Bala"};
    bubbleSort(a, 5);  print(a, 5);
    bubbleSort(d, 3);  print(d, 3);
    bubbleSort(s, 4);  print(s, 4);
    return 0;
}</code></pre>
<pre><code>3 7 19 25 42 
-1.5 2.25 3.3 
Anu Bala Kumar Ravi </code></pre>`},
    {q: 'Write function templates to (i) search for a key in an array and return its index, and (ii) find the minimum and maximum of an array through reference parameters. Call them for int, double and string arrays.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;typename T&gt;
int linearSearch(const T arr[], int n, T key) {
    for (int i = 0; i &lt; n; i++)
        if (arr[i] == key) return i;
    return -1;
}

template &lt;typename T&gt;
void minMax(const T arr[], int n, T &amp;mn, T &amp;mx) {   // results through references
    mn = mx = arr[0];
    for (int i = 1; i &lt; n; i++) {
        if (arr[i] &lt; mn) mn = arr[i];
        if (arr[i] &gt; mx) mx = arr[i];
    }
}

int main() {
    int roll[] = {105, 112, 101, 130, 118};
    double temp[] = {31.5, 29.0, 35.25, 33.0};
    string city[] = {"Chennai", "Vellore", "Bhopal", "Amaravati"};

    cout &lt;&lt; "112 found at index " &lt;&lt; linearSearch(roll, 5, 112) &lt;&lt; endl;
    cout &lt;&lt; "29.5 found at index " &lt;&lt; linearSearch(temp, 4, 29.5) &lt;&lt; endl;
    cout &lt;&lt; "Vellore found at index " &lt;&lt; linearSearch(city, 4, string("Vellore")) &lt;&lt; endl;

    int a, b;  double c, d;  string e, f;
    minMax(roll, 5, a, b);  minMax(temp, 4, c, d);  minMax(city, 4, e, f);
    cout &lt;&lt; "int min/max: " &lt;&lt; a &lt;&lt; " " &lt;&lt; b &lt;&lt; endl;
    cout &lt;&lt; "double min/max: " &lt;&lt; c &lt;&lt; " " &lt;&lt; d &lt;&lt; endl;
    cout &lt;&lt; "string min/max: " &lt;&lt; e &lt;&lt; " " &lt;&lt; f &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>112 found at index 1
29.5 found at index -1
Vellore found at index 1
int min/max: 101 130
double min/max: 29 35.25
string min/max: Amaravati Vellore</code></pre>
<p>Note: 29.5 is not in the array, so -1. The string search passes string("Vellore") so that T is deduced as string for both the array and the key. Strings compare alphabetically, so the minimum is Amaravati and the maximum is Vellore.</p>`},
    {q: 'Explain (a) templates with multiple type parameters, (b) overloading of a function template with an ordinary function, and (c) explicit specialization of a function template, with a short program for each.', m: 8, ans: String.raw`
<p>(a) Two type parameters and a non-type parameter:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;typename T1, typename T2&gt;          // two type parameters
void showPair(T1 a, T2 b) {
    cout &lt;&lt; "(" &lt;&lt; a &lt;&lt; ", " &lt;&lt; b &lt;&lt; ")" &lt;&lt; endl;
}

template &lt;typename T, int N&gt;                 // non-type parameter N
T sumArray(const T (&amp;arr)[N]) {
    T s = 0;
    for (int i = 0; i &lt; N; i++) s += arr[i];
    return s;
}

int main() {
    showPair(1, 2.5);
    showPair(string("roll"), 23);
    showPair('A', true);
    int marks[] = {80, 75, 91};
    double prices[] = {9.5, 20.25, 0.25, 70};
    cout &lt;&lt; sumArray(marks) &lt;&lt; " " &lt;&lt; sumArray(prices) &lt;&lt; endl;   // N deduced as 3 and 4
    return 0;
}</code></pre>
<pre><code>(1, 2.5)
(roll, 23)
(A, 1)
246 100</code></pre>
<p>(b) Exact ordinary match preferred, otherwise exact template match:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;typename T&gt;
void show(T x) { cout &lt;&lt; "template show: " &lt;&lt; x &lt;&lt; endl; }

void show(int x) { cout &lt;&lt; "ordinary show(int): " &lt;&lt; x &lt;&lt; endl; }

template &lt;typename T&gt;
void show(T x, T y) { cout &lt;&lt; "two-argument template: " &lt;&lt; x &lt;&lt; ", " &lt;&lt; y &lt;&lt; endl; }

int main() {
    show(10);          // exact match with the ordinary function: non-template preferred
    show(2.5);         // only the template matches exactly: T = double
    show('z');         // template with T = char is exact; show(int) would need a promotion
    show&lt;int&gt;(10);     // explicit template argument forces the template
    show(1, 2);        // the two-argument template
    return 0;
}</code></pre>
<pre><code>ordinary show(int): 10
template show: 2.5
template show: z
template show: 10
two-argument template: 1, 2</code></pre>
<p>(c) Specialization for const char*:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
using namespace std;

template &lt;typename T&gt;
T maxOf(T a, T b) { return (a &gt; b) ? a : b; }

template &lt;&gt;                                   // explicit (full) specialization for C-strings
const char* maxOf&lt;const char*&gt;(const char* a, const char* b) {
    return (strcmp(a, b) &gt; 0) ? a : b;        // compare the TEXT, not the addresses
}

int main() {
    const char *x = "pear", *y = "apple";
    cout &lt;&lt; maxOf(12, 30) &lt;&lt; endl;            // generic version
    cout &lt;&lt; maxOf(x, y) &lt;&lt; endl;              // specialized version
    return 0;
}</code></pre>
<pre><code>30
pear</code></pre>`},
    {q: 'Write a function template to swap two values, and use it to swap a pair of integers and a pair of floating-point numbers read from the user. Why must the parameters be references?', m: 6, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
void swapValues(T &amp;first, T &amp;second) {   // slide: T swap(T&amp;, T&amp;) ... return(0);
    T temp;
    temp = first;
    first = second;
    second = temp;
}

int main() {
    int x, y;
    float a, b;
    cout &lt;&lt; "Enter any two integers: ";
    cin &gt;&gt; x &gt;&gt; y;
    cout &lt;&lt; "Enter any two real numbers: ";
    cin &gt;&gt; a &gt;&gt; b;
    cout &lt;&lt; endl;
    swapValues(x, y);                     // T = int
    cout &lt;&lt; "After swapping: " &lt;&lt; x &lt;&lt; " " &lt;&lt; y &lt;&lt; endl;
    swapValues(a, b);                     // T = float
    cout &lt;&lt; "After swapping: " &lt;&lt; a &lt;&lt; " " &lt;&lt; b &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input <code>10 25 1.5 7.25</code>:</p>
<pre><code>Enter any two integers: Enter any two real numbers: 
After swapping: 25 10
After swapping: 7.25 1.5</code></pre>
<p>With pass by value the function swaps its own copies and the caller's x, y are unchanged. References make first and second other names for x and y. (The slide's version returns T and is named swap; both cause problems in modern C++, see the slide check.)</p>`},
    {q: 'What is meant by overloading a function template? Predict the output of a program with template void display(T a) and template void display(T a, int x) called as display(1); display(1.5); display(120, 2); display("hello", 3);', m: 5, ans: String.raw`
<p>A function template can be overloaded by another template (or ordinary function) with the same name and a different parameter list; the call is resolved by the number and types of the arguments.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
void display(T a) {                  // version 1: one argument
    cout &lt;&lt; a &lt;&lt; endl;
}

template &lt;class T&gt;
void display(T a, int x) {           // version 2: overloaded, prints a x times
    for (int i = 0; i &lt; x; i++)
        cout &lt;&lt; a &lt;&lt; endl;
}

int main() {
    display(1);                      // version 1, T = int
    display(1.5);                    // version 1, T = double
    display(120, 2);                 // version 2, T = int
    display("hello", 3);             // version 2, T = const char*
    return 0;
}</code></pre>
<pre><code>1
1.5
120
120
hello
hello
hello</code></pre>`},
    {q: 'Define templates and list their two types. Compare a function template with function overloading and with a macro.', m: 5, ans: String.raw`
<p><b>Template</b>: a method for writing a single function or class for a family of similar functions or classes in a generic manner. Types: function template and class template.</p>
<div class="tw"><table><tr><th class="l">Feature</th><th class="l">Function template</th><th class="l">Overloading</th><th class="l">Macro</th></tr>
<tr><td class="l">Bodies written</td><td class="l g">one</td><td class="l y">one per type</td><td class="l">one (text)</td></tr>
<tr><td class="l">Type checking</td><td class="l g">yes</td><td class="l g">yes</td><td class="l r">no</td></tr>
<tr><td class="l">Different logic per type</td><td class="l y">only via specialization</td><td class="l g">yes</td><td class="l r">no</td></tr>
<tr><td class="l">Resolved</td><td class="l">compile time</td><td class="l">compile time</td><td class="l">preprocessing</td></tr></table></div>`},
    {q: 'Predict the output and explain: a template counter(T x) with a static int c that is incremented and printed, called as counter(1); counter(2); counter(1.5); counter(\'a\'); counter(3);', m: 4, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
void counter(T x) {
    static int c = 0;            // one static variable PER instantiation
    c++;
    cout &lt;&lt; x &lt;&lt; ":" &lt;&lt; c &lt;&lt; " ";
}

int main() {
    counter(1);      // counter&lt;int&gt;
    counter(2);      // counter&lt;int&gt; again
    counter(1.5);    // counter&lt;double&gt;: a different function
    counter('a');    // counter&lt;char&gt;
    counter(3);      // counter&lt;int&gt;
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>1:1 2:2 1.5:1 a:1 3:3 </code></pre>
<p>counter&lt;int&gt;, counter&lt;double&gt; and counter&lt;char&gt; are three separate functions generated by the compiler, each with its own static c. The int version is called three times, so its count reaches 3.</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm5-4',
  mod: 5,
  title: 'Class templates and template specialization',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">A class template is a blueprint for a family of classes: one Stack template gives you Stack of int, Stack of float, Stack of string and so on. The STL containers of the next lessons (vector, list, set, map) are exactly this.</p>

<h2>1. Syntax</h2>
<div class="box def"><p class="t">Definition</p><p>A <b>class template</b> is a class definition in which one or more types (or constant values) are left as parameters. Writing <code>ClassName&lt;actual type&gt;</code> makes the compiler generate a real class for that type (instantiation).</p></div>
<div class="box formula"><p class="t">Syntax to memorise</p>
<pre><code>#include &lt;string&gt;

template &lt;class T&gt;
class Box {
    T value;
public:
    Box(T v) : value(v) { }
    T get() const;
};

template &lt;class T&gt;                    // repeat the header for each member defined outside
T Box&lt;T&gt;::get() const { return value; }  // note Box&lt;T&gt;::, not Box::

Box&lt;int&gt; b1(5);                        // the type argument is written explicitly
Box&lt;std::string&gt; b2("hi");</code></pre>
<p>Slide rule: "A member function of a class template also contains the keyword <b>template</b> whenever it is declared outside the scope of a class definition." The form is <code>template &lt;class T&gt; ReturnType ClassName&lt;T&gt;::function(params) { ... }</code></p></div>
<ul>
<li>Inside the class, T can be used for data members, parameters, return types and locals.</li>
<li><code>Box</code> alone is not a type; <code>Box&lt;int&gt;</code> is. Each type argument creates a separate class.</li>
<li>Template parameters may have <b>defaults</b>: <code>template &lt;class T = int, int SIZE = 10&gt;</code>.</li>
<li>Non-type parameters (like SIZE) must be compile-time constants.</li>
<li>Template code is normally kept entirely in a header, because the compiler needs the full definition to instantiate it.</li>
</ul>

<svg viewBox="0 0 520 190" class="fig" role="img" aria-label="One class template Stack of T and SIZE generates two separate classes: Stack of int with 3 slots holding 10, 20, 30 and top equal 2, and Stack of string with 2 slots holding CAT-1 and CAT-2 and top equal 1">
<rect x="10" y="66" width="140" height="58" rx="8" class="s-purple f-purple" stroke-width="2"/>
<text x="80" y="88" text-anchor="middle" font-size="12" class="t-purple">template&lt;class T,</text>
<text x="80" y="104" text-anchor="middle" font-size="12" class="t-purple">int SIZE = 3&gt;</text>
<text x="80" y="118" text-anchor="middle" font-size="11" class="t-purple">class Stack</text>
<g class="s-acc" stroke-width="2" fill="none"><path d="M150,85 L196,48"/><path d="M150,105 L196,142"/></g>
<text x="200" y="22" font-size="12" class="t-blue">Stack&lt;int&gt; s1;  (SIZE = 3)</text>
<rect x="200" y="30" width="70" height="30" class="s-blue f-blue" stroke-width="1.5"/><rect x="270" y="30" width="70" height="30" class="s-blue f-blue" stroke-width="1.5"/><rect x="340" y="30" width="70" height="30" class="s-amber f-amber" stroke-width="2"/>
<text x="235" y="50" text-anchor="middle" font-size="12" class="t-blue">10</text><text x="305" y="50" text-anchor="middle" font-size="12" class="t-blue">20</text><text x="375" y="50" text-anchor="middle" font-size="12" class="t-amber">30</text>
<rect x="420" y="30" width="90" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5"/><text x="465" y="50" text-anchor="middle" font-size="12" class="t-mute">top = 2</text>
<text x="235" y="74" text-anchor="middle" font-size="10" class="t-mute">data[0]</text><text x="305" y="74" text-anchor="middle" font-size="10" class="t-mute">data[1]</text><text x="375" y="74" text-anchor="middle" font-size="10" class="t-amber">data[2] top</text>
<text x="200" y="118" font-size="12" class="t-green">Stack&lt;string, 2&gt; s2;</text>
<rect x="200" y="126" width="100" height="30" class="s-green f-green" stroke-width="1.5"/><rect x="300" y="126" width="100" height="30" class="s-amber f-amber" stroke-width="2"/>
<text x="250" y="146" text-anchor="middle" font-size="12" class="t-green">"CAT-1"</text><text x="350" y="146" text-anchor="middle" font-size="12" class="t-amber">"CAT-2"</text>
<rect x="420" y="126" width="90" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5"/><text x="465" y="146" text-anchor="middle" font-size="12" class="t-mute">top = 1</text>
<text x="200" y="176" font-size="11" class="t-red">push("FAT") now: top == SIZE-1, so overflow_error</text>
</svg>

<div class="wex"><p class="lab">Worked example 1 (from your class slides: class template sample)</p>
<p class="q">Class template sample&lt;T&gt; has data a, b, c and member functions getdata() and sum() defined outside the class. Create sample&lt;int&gt; and sample&lt;float&gt; objects.</p>
<p class="sol">Solution</p>
<ol><li>Each member defined outside starts with <code>template &lt;class T&gt;</code> and is named <code>sample&lt;T&gt;::getdata</code>.</li>
<li>Input 4 5: Sum = 9 (int). Input 2.5 3.25: Sum = 5.75 (float).</li>
<li>The slide's members return T and end with <code>return 0;</code>; nothing useful is returned, so they are written as void here. The slide also uses void main().</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
class sample {
private:
    T a, b, c;
public:
    void getdata();
    void sum();
};

template &lt;class T&gt;                      // keyword template again: defined outside the class
void sample&lt;T&gt;::getdata() {
    cin &gt;&gt; b &gt;&gt; c;
}

template &lt;class T&gt;
void sample&lt;T&gt;::sum() {
    a = b + c;
    cout &lt;&lt; "Sum = " &lt;&lt; a &lt;&lt; endl;
}

int main() {
    sample&lt;int&gt; ob1;                    // T = int
    sample&lt;float&gt; ob2;                  // T = float
    cout &lt;&lt; "Enter any two integers:" &lt;&lt; endl;
    ob1.getdata();
    ob1.sum();
    cout &lt;&lt; "Enter any two floating point numbers:" &lt;&lt; endl;
    ob2.getdata();
    ob2.sum();
    return 0;
}</code></pre>
<p>Input: <code>4 5 2.5 3.25</code></p>
<pre><code>Enter any two integers:
Sum = 9
Enter any two floating point numbers:
Sum = 5.75</code></pre>
<p class="ans">Answer: Sum = 9 and Sum = 5.75.</p></div>

<h2>2. A generic stack (FAT question)</h2>
<div class="box exam"><p class="t">Asked in FAT D1 April 2026 (Q10b, 10 marks)</p><p>"Write a C++ program to implement a generic stack using a class template. The stack should support basic operations such as push, pop, and display. The program should handle conditions such as stack overflow and stack underflow. In the main() function, demonstrate the working of the template stack by performing stack operations for integer and floating-point data types."</p></div>
<div class="wex"><p class="lab">Worked example 2 (FAT D1 April 2026, Q10b)</p>
<p class="q">Implement Stack&lt;T&gt; with a capacity given to the constructor, push, pop and display, throwing overflow_error and underflow_error.</p>
<p class="sol">Solution</p>
<ol><li>The array is allocated with new T[n] in the constructor and freed in the destructor.</li>
<li>Stack&lt;int&gt; of capacity 3: three pushes fill it (top = 2); the fourth push finds top == capacity - 1 and throws "Stack overflow".</li>
<li>Stack&lt;float&gt; of capacity 2: pushes 1.5 and 2.75, pops 2.75 then 1.5 (LIFO), then a pop on the empty stack throws "Stack underflow".</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;

template &lt;class T&gt;
class Stack {
    T *arr;
    int top, capacity;
public:
    Stack(int n) : top(-1), capacity(n) { arr = new T[n]; }
    ~Stack() { delete[] arr; }
    void push(T x) {
        if (top == capacity - 1) throw overflow_error("Stack overflow");
        arr[++top] = x;
        cout &lt;&lt; "Pushed " &lt;&lt; x &lt;&lt; endl;
    }
    T pop() {
        if (top == -1) throw underflow_error("Stack underflow");
        return arr[top--];
    }
    void display() const {
        if (top == -1) { cout &lt;&lt; "Stack is empty" &lt;&lt; endl; return; }
        cout &lt;&lt; "Stack (top to bottom):";
        for (int i = top; i &gt;= 0; i--) cout &lt;&lt; " " &lt;&lt; arr[i];
        cout &lt;&lt; endl;
    }
};

int main() {
    Stack&lt;int&gt; si(3);                       // integer stack of capacity 3
    try {
        si.push(10); si.push(20); si.push(30);
        si.display();
        si.push(40);                        // fourth push: overflow
    }
    catch (const overflow_error &amp;e) { cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl; }

    Stack&lt;float&gt; sf(2);                     // floating-point stack of capacity 2
    try {
        sf.push(1.5f); sf.push(2.75f);
        sf.display();
        cout &lt;&lt; "Popped " &lt;&lt; sf.pop() &lt;&lt; endl;
        cout &lt;&lt; "Popped " &lt;&lt; sf.pop() &lt;&lt; endl;
        sf.display();
        sf.pop();                           // pop on empty: underflow
    }
    catch (const underflow_error &amp;e) { cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl; }
    return 0;
}</code></pre>
<pre><code>Pushed 10
Pushed 20
Pushed 30
Stack (top to bottom): 30 20 10
Error: Stack overflow
Pushed 1.5
Pushed 2.75
Stack (top to bottom): 2.75 1.5
Popped 2.75
Popped 1.5
Stack is empty
Error: Stack underflow</code></pre>
<p class="ans">Answer: as shown. Marks: template class (3), push/pop/display (3), overflow/underflow handling (2), main with int and float plus output (2).</p></div>

<div class="steps">
<div class="st"><b>Step 1.</b> <code>Stack&lt;int&gt; si(3)</code>: arr = new int[3], top = -1 (empty).</div>
<div class="st"><b>Step 2.</b> push(10): top -1 is not 2, so top becomes 0 and arr[0] = 10. push(20): arr[1] = 20, top 1. push(30): arr[2] = 30, top 2.</div>
<div class="st"><b>Step 3.</b> display prints from top down to 0: <code>30 20 10</code>.</div>
<div class="st"><b>Step 4.</b> push(40): top == capacity - 1 = 2, so <span class="hl-r">throw overflow_error</span>. "Pushed 40" is not printed; the handler prints "Error: Stack overflow".</div>
<div class="st"><b>Step 5.</b> <code>Stack&lt;float&gt; sf(2)</code>: push 1.5 (top 0), push 2.75 (top 1). display: 2.75 1.5.</div>
<div class="st"><b>Step 6.</b> pop returns arr[1] = 2.75 then top = 0; pop returns 1.5, top = -1. display: "Stack is empty".</div>
<div class="st"><b>Step 7.</b> pop with top == -1: <span class="hl-r">throw underflow_error</span>, caught: "Error: Stack underflow". At the end of main both destructors free their arrays.</div>
</div>

<div class="wex"><p class="lab">Worked example 3 (stack size as a non-type parameter with a default)</p>
<p class="q">A Stack&lt;T, SIZE&gt; template whose push throws overflow_error when full and pop throws underflow_error when empty.</p>
<p class="sol">Solution</p>
<ol><li>Stack&lt;int&gt; uses the default SIZE 3; Stack&lt;string, 2&gt; holds 2 strings.</li>
<li>s1 pops 30 then 20 (last in, first out). In C++17 the operands of a chained cout are evaluated left to right, so this order is guaranteed.</li>
<li>The third push on s2 throws "stack full". Popping s2 gives CAT-2 then CAT-1; one more pop throws "stack empty".</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
#include &lt;stdexcept&gt;
using namespace std;

template &lt;class T, int SIZE = 3&gt;              // type parameter + non-type parameter with a default
class Stack {
    T data[SIZE];
    int top;
public:
    Stack() : top(-1) { }
    void push(const T &amp;x);
    T pop();
    bool empty() const { return top == -1; }
};

template &lt;class T, int SIZE&gt;                  // members defined outside need the template header
void Stack&lt;T, SIZE&gt;::push(const T &amp;x) {
    if (top == SIZE - 1) throw overflow_error("stack full");
    data[++top] = x;
}

template &lt;class T, int SIZE&gt;
T Stack&lt;T, SIZE&gt;::pop() {
    if (top == -1) throw underflow_error("stack empty");
    return data[top--];
}

int main() {
    Stack&lt;int&gt; s1;                 // SIZE defaults to 3
    Stack&lt;string, 2&gt; s2;           // a stack of strings with room for 2
    try {
        s1.push(10); s1.push(20); s1.push(30);
        cout &lt;&lt; s1.pop() &lt;&lt; " " &lt;&lt; s1.pop() &lt;&lt; endl;
        s2.push("CAT-1"); s2.push("CAT-2");
        s2.push("FAT");            // third push on a size-2 stack
    }
    catch (const overflow_error &amp;e) { cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl; }

    try {
        while (!s2.empty()) cout &lt;&lt; s2.pop() &lt;&lt; endl;
        s2.pop();                  // pop from an empty stack
    }
    catch (const underflow_error &amp;e) { cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl; }
    return 0;
}</code></pre>
<pre><code>30 20
Error: stack full
CAT-2
CAT-1
Error: stack empty</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="cards">
<div class="card2 blue"><b>Size as constructor argument</b>Stack&lt;int&gt; s(100); size chosen at run time; array on the heap; needs a destructor.</div>
<div class="card2 purple"><b>Size as template parameter</b>Stack&lt;int, 100&gt; s; size fixed at compile time; array inside the object; Stack&lt;int,3&gt; and Stack&lt;int,4&gt; are different types.</div>
</div>

<h2>3. More type parameters</h2>
<div class="wex"><p class="lab">Worked example 4 (two type parameters)</p>
<p class="q">A Pair&lt;K, V&gt; template with show() defined outside the class.</p>
<p class="sol">Solution</p>
<ol><li>The outside definition repeats template &lt;typename K, typename V&gt; and names the class as Pair&lt;K, V&gt;::show.</li>
<li>Three different classes are generated: Pair&lt;string,int&gt;, Pair&lt;int,double&gt; and Pair&lt;char,string&gt;.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;typename K, typename V&gt;
class Pair {
    K key;
    V value;
public:
    Pair(K k, V v) : key(k), value(v) { }
    K getKey() const { return key; }
    V getValue() const { return value; }
    void show() const;
};

template &lt;typename K, typename V&gt;
void Pair&lt;K, V&gt;::show() const { cout &lt;&lt; key &lt;&lt; " -&gt; " &lt;&lt; value &lt;&lt; endl; }

int main() {
    Pair&lt;string, int&gt; p1("Physics", 87);
    Pair&lt;int, double&gt; p2(26, 8.75);
    Pair&lt;char, string&gt; p3('A', "Excellent");
    p1.show(); p2.show(); p3.show();
    cout &lt;&lt; p1.getKey() &lt;&lt; " marks + 5 = " &lt;&lt; p1.getValue() + 5 &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Physics -&gt; 87
26 -&gt; 8.75
A -&gt; Excellent
Physics marks + 5 = 92</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 5 (calculator)</p>
<p class="q">A Calculator&lt;T&gt; with add, sub, mul and div, used with int and double. Why do the quotients differ?</p>
<p class="sol">Solution</p>
<ol><li>For Calculator&lt;int&gt; the expression a / b is integer division: 17 / 5 = 3.</li>
<li>For Calculator&lt;double&gt; the same code divides doubles: 3.4.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
class Calculator {
    T a, b;
public:
    Calculator(T x, T y) : a(x), b(y) { }
    T add() const { return a + b; }
    T sub() const { return a - b; }
    T mul() const { return a * b; }
    T div() const { return a / b; }
    void show() const {
        cout &lt;&lt; a &lt;&lt; " and " &lt;&lt; b &lt;&lt; ": sum " &lt;&lt; add() &lt;&lt; ", diff " &lt;&lt; sub()
             &lt;&lt; ", product " &lt;&lt; mul() &lt;&lt; ", quotient " &lt;&lt; div() &lt;&lt; endl;
    }
};

int main() {
    Calculator&lt;int&gt; ci(17, 5);
    Calculator&lt;double&gt; cd(17, 5);
    ci.show();            // integer division: 17 / 5 = 3
    cd.show();            // 17.0 / 5.0 = 3.4
    return 0;
}</code></pre>
<pre><code>17 and 5: sum 22, diff 12, product 85, quotient 3
17 and 5: sum 22, diff 12, product 85, quotient 3.4</code></pre>
<p class="ans">Answer: 3 for int, 3.4 for double. The same template code behaves according to T.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: how many counts?</button><div hidden>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
class Counter {
public:
    static int count;             // one per instantiated class
    Counter() { count++; }
};

template &lt;class T&gt;
int Counter&lt;T&gt;::count = 0;        // definition of the static member

int main() {
    Counter&lt;int&gt; a, b, c;
    Counter&lt;double&gt; d;
    Counter&lt;char&gt; e, f;
    cout &lt;&lt; Counter&lt;int&gt;::count &lt;&lt; " "
         &lt;&lt; Counter&lt;double&gt;::count &lt;&lt; " "
         &lt;&lt; Counter&lt;char&gt;::count &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Counter&lt;int&gt;, Counter&lt;double&gt; and Counter&lt;char&gt; are three distinct classes, so each has its own static count: 3 int objects, 1 double, 2 char.</p>
<pre><code>3 1 2</code></pre>
</div></div>

<h2>4. Template specialization</h2>
<div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Full (explicit) specialization</b>: a completely separate class body for one exact type argument, written <code>template &lt;&gt; class Printer&lt;bool&gt; { ... };</code></li>
<li><b>Member specialization</b>: only one member function gets a special body for one type: <code>template &lt;&gt; void Data&lt;char&gt;::show() { ... }</code></li>
<li><b>Partial specialization</b> (class templates only): a version for a whole group of types, such as every pointer type <code>template &lt;typename T&gt; class Printer&lt;T*&gt;</code>.</li>
</ul>
<p>The compiler picks the <b>most specialized</b> version that fits.</p></div>

<svg viewBox="0 0 520 170" class="fig" role="img" aria-label="Choosing a version of Printer: Printer of bool uses the full specialization; Printer of double pointer uses the partial specialization for T pointer; Printer of int and Printer of string use the primary template">
<rect x="10" y="10" width="160" height="40" rx="6" class="s-red f-red" stroke-width="2"/>
<text x="90" y="27" text-anchor="middle" font-size="12" class="t-red">full: Printer&lt;bool&gt;</text>
<text x="90" y="42" text-anchor="middle" font-size="10" class="t-mute">exact type, most special</text>
<rect x="10" y="64" width="160" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="90" y="81" text-anchor="middle" font-size="12" class="t-amber">partial: Printer&lt;T*&gt;</text>
<text x="90" y="96" text-anchor="middle" font-size="10" class="t-mute">any pointer type</text>
<rect x="10" y="118" width="160" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="90" y="135" text-anchor="middle" font-size="12" class="t-blue">primary: Printer&lt;T&gt;</text>
<text x="90" y="150" text-anchor="middle" font-size="10" class="t-mute">everything else</text>
<g class="s-gray" stroke-width="1.5" fill="none" stroke-dasharray="4 3">
<path d="M330,30 L172,30"/><path d="M330,84 L172,84"/><path d="M330,128 L172,138"/><path d="M330,150 L172,142"/></g>
<rect x="330" y="14" width="180" height="32" rx="6" class="s-gray f-gray" stroke-width="1.5"/>
<text x="420" y="35" text-anchor="middle" font-size="12" class="t-mute">Printer&lt;bool&gt; pb;</text>
<rect x="330" y="68" width="180" height="32" rx="6" class="s-gray f-gray" stroke-width="1.5"/>
<text x="420" y="89" text-anchor="middle" font-size="12" class="t-mute">Printer&lt;double*&gt; pp;</text>
<rect x="330" y="114" width="180" height="48" rx="6" class="s-gray f-gray" stroke-width="1.5"/>
<text x="420" y="134" text-anchor="middle" font-size="12" class="t-mute">Printer&lt;int&gt; pi;</text>
<text x="420" y="152" text-anchor="middle" font-size="12" class="t-mute">Printer&lt;string&gt; ps;</text>
</svg>

<div class="wex"><p class="lab">Worked example 6 (full and partial specialization)</p>
<p class="q">Which version of Printer is used for int, string, bool and double*?</p>
<p class="sol">Solution</p>
<ol><li>int and string: no specialization fits, so the primary template prints "value: ...".</li>
<li>bool: the full specialization Printer&lt;bool&gt; prints YES/NO.</li>
<li>double*: the partial specialization for T* fits (T = double) and dereferences the pointer.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;typename T&gt;                       // primary (general) template
class Printer {
public:
    void print(const T &amp;x) { cout &lt;&lt; "value: " &lt;&lt; x &lt;&lt; endl; }
};

template &lt;&gt;                                 // full specialization for bool
class Printer&lt;bool&gt; {
public:
    void print(bool b) { cout &lt;&lt; "flag: " &lt;&lt; (b ? "YES" : "NO") &lt;&lt; endl; }
};

template &lt;typename T&gt;                       // partial specialization: any pointer type
class Printer&lt;T*&gt; {
public:
    void print(T *p) { cout &lt;&lt; "pointer to " &lt;&lt; *p &lt;&lt; endl; }
};

int main() {
    Printer&lt;int&gt; pi;      pi.print(42);
    Printer&lt;string&gt; ps;   ps.print("hello");
    Printer&lt;bool&gt; pb;     pb.print(true);
    double d = 3.5;
    Printer&lt;double*&gt; pp;  pp.print(&amp;d);
    return 0;
}</code></pre>
<pre><code>value: 42
value: hello
flag: YES
pointer to 3.5</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 7 (basic specialization of one member function)</p>
<p class="q">Data&lt;T&gt;::show() prints the value. For char, show the character and its ASCII code instead, without rewriting the whole class.</p>
<p class="sol">Solution</p>
<ol><li>Write the general show() for all T.</li>
<li>Add <code>template &lt;&gt; void Data&lt;char&gt;::show()</code>: only this member changes for char; the constructor and data are shared.</li>
<li>'A' has code 65.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
class Data {
    T v;
public:
    Data(T x) : v(x) { }
    void show();
};

template &lt;class T&gt;                         // general version of show()
void Data&lt;T&gt;::show() { cout &lt;&lt; "Data: " &lt;&lt; v &lt;&lt; endl; }

template &lt;&gt;                                // specialize ONE member for T = char
void Data&lt;char&gt;::show() {
    cout &lt;&lt; "Char data: '" &lt;&lt; v &lt;&lt; "' (ASCII " &lt;&lt; int(v) &lt;&lt; ")" &lt;&lt; endl;
}

int main() {
    Data&lt;int&gt; a(25);
    Data&lt;double&gt; b(9.5);
    Data&lt;char&gt; c('A');
    a.show();
    b.show();
    c.show();
    return 0;
}</code></pre>
<pre><code>Data: 25
Data: 9.5
Char data: 'A' (ASCII 65)</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Function template</th><th class="l">Class template</th></tr>
<tr><td class="l">Generates</td><td class="l">functions</td><td class="l">classes</td></tr>
<tr><td class="l">Type argument</td><td class="l g">usually deduced from the call</td><td class="l y">written explicitly: Stack&lt;int&gt; (C++17 can deduce from constructor arguments)</td></tr>
<tr><td class="l">Partial specialization</td><td class="l r">not allowed (use overloading)</td><td class="l g">allowed</td></tr>
<tr><td class="l">Full specialization</td><td class="l g">template &lt;&gt; with the function</td><td class="l g">template &lt;&gt; with the class or one member</td></tr>
<tr><td class="l">Example in STL</td><td class="l">sort, find, max</td><td class="l">vector, list, set, map</td></tr>
</table></div>

<div class="box tip"><p class="t">Exam tip</p>
<ul>
<li>In a class-template program, examiners check three lines: the <code>template &lt;class T&gt;</code> header, the outside definitions with <code>ClassName&lt;T&gt;::</code>, and the object declarations with <code>&lt;int&gt;</code>, <code>&lt;float&gt;</code>.</li>
<li>For a stack, state the overflow test (top == capacity - 1) and underflow test (top == -1) in words as well as code.</li>
<li>Always test with two different types, as the FAT question demands.</li>
</ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing <code>Stack s;</code> without a type argument (and without a constructor to deduce from).</li>
<li>Defining a member outside as <code>void Stack::push(...)</code> without the template header and without &lt;T&gt;.</li>
<li>Using a non-constant variable as a non-type template argument: <code>int n = 5; Stack&lt;int, n&gt; s;</code> fails; use a constant.</li>
<li>Expecting one shared static member across Box&lt;int&gt; and Box&lt;double&gt;: they are different classes, each with its own statics.</li>
<li>Allocating with new T[n] and forgetting delete[] in the destructor.</li>
<li>Off-by-one in the overflow test: the stack is full when top == capacity - 1, not when top == capacity.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Is Box a type when Box is a class template?</div><div class="bk">No. Box&lt;int&gt; is a type; Box is a template.</div></div>
<div class="flip"><div class="fr">Outside definition of push for template &lt;class T&gt; class Stack</div><div class="bk">template &lt;class T&gt; void Stack&lt;T&gt;::push(T x) { ... }</div></div>
<div class="flip"><div class="fr">Overflow and underflow tests in an array stack</div><div class="bk">Overflow: top == capacity - 1. Underflow: top == -1.</div></div>
<div class="flip"><div class="fr">Full vs partial specialization</div><div class="bk">Full: one exact type, template &lt;&gt;. Partial: a family, e.g. all T*; classes only.</div></div>
<div class="flip"><div class="fr">Counter&lt;int&gt; and Counter&lt;double&gt; static count?</div><div class="bk">Separate: each instantiated class has its own static members.</div></div>
<div class="flip"><div class="fr">Default template arguments</div><div class="bk">template &lt;class T = int, int N = 10&gt;; Arr&lt;&gt; a; means Arr&lt;int, 10&gt;.</div></div>
<div class="flip"><div class="fr">Which STL parts are class templates?</div><div class="bk">The containers: vector, list, set, map (and iterators).</div></div>
</div>
`,
  quiz: [
    {q: "Given template &lt;class T&gt; class Box, which declaration is valid?", o: ["template Box b;","Box b;","Box&lt;int&gt; b;","Box(int) b;"], a: 2, w: "The type argument must be supplied in angle brackets (unless C++17 can deduce it from constructor arguments). The other forms are not valid syntax."},
    {q: "Correct outside definition of push for template &lt;class T&gt; class Stack is", o: ["template &lt;class T&gt; void Stack&lt;T&gt;::push(T x) {...}","void Stack&lt;T&gt;::push(T x) {...}","template void Stack::push(T x) {...}","void Stack::push(T x) {...}"], a: 0, w: "Repeat the template header (otherwise T is unknown) and qualify with Stack&lt;T&gt;:: (Stack alone is not a class)."},
    {q: "Calculator&lt;int&gt; c(17, 5); c.div() returns", o: ["error","3.4","3","4"], a: 2, w: "T is int, so 17 / 5 is integer division = 3. 3.4 would need T = double; nothing rounds up to 4."},
    {q: "template &lt;&gt; class Printer&lt;bool&gt; { ... }; is", o: ["a full (explicit) specialization","a syntax error","a default argument","a partial specialization"], a: 0, w: "The empty template parameter list marks a full specialization for exactly bool."},
    {q: "Partial specialization is allowed for", o: ["class templates only","function templates only","both","neither"], a: 0, w: "Function templates cannot be partially specialized; they use overloading instead."},
    {q: "Box&lt;int&gt; and Box&lt;double&gt; are", o: ["two distinct classes","base and derived classes","friends","the same class"], a: 0, w: "Each set of template arguments yields its own class; there is no inheritance between them."},
    {q: "template &lt;class T = int, int N = 10&gt; class Arr; Arr&lt;&gt; a; creates", o: ["Arr&lt;void, 0&gt;","Arr&lt;double, 10&gt;","Arr&lt;int, 10&gt;","an error"], a: 2, w: "Both defaults are used; the empty angle brackets are still required."},
    {q: "According to your slides, a member function of a class template defined outside the class must", o: ["contain the keyword template again","be static","be virtual","be declared inline"], a: 0, w: "The slide rule: the keyword template is repeated whenever the member is defined outside the class scope."},
    {q: "In the FAT stack, a Stack&lt;int&gt; of capacity 3 already holds 3 items. push(40)", o: ["throws underflow_error","overwrites the top","throws overflow_error","grows the array"], a: 2, w: "top == capacity - 1, so the push is refused with an overflow exception. A plain array never grows; underflow is for pop on empty."},
    {q: "After push(1.5), push(2.75) on a Stack&lt;float&gt;, the first pop() returns", o: ["2.75","4.25","throws","1.5"], a: 0, w: "A stack is LIFO: the last pushed value (2.75) comes out first."},
    {q: "Counter&lt;int&gt; a, b, c; Counter&lt;char&gt; d; where the constructor does count++ on a static member. Counter&lt;int&gt;::count is", o: ["0","4","3","1"], a: 2, w: "Counter&lt;char&gt; has its own static count, so only the three int objects are counted."},
    {q: "template &lt;&gt; void Data&lt;char&gt;::show() { ... } specializes", o: ["only the member show() for T = char","show() for every T","nothing: syntax error","the whole class Data for char"], a: 0, w: "This is a member specialization: the rest of Data&lt;char&gt; comes from the primary template."},
    {q: "int n = 5; Stack&lt;int, n&gt; s; (SIZE is a non-type parameter)", o: ["run-time error","creates a stack of 5","compile error: n is not a constant expression","creates a stack of size 0"], a: 2, w: "Template arguments are fixed at compile time; use const int n = 5 or constexpr."},
    {q: "Which version is chosen for Printer&lt;int*&gt; given a primary Printer&lt;T&gt;, a partial Printer&lt;T*&gt; and a full Printer&lt;bool&gt;?", o: ["partial Printer&lt;T*&gt; with T = int","full Printer&lt;bool&gt;","ambiguous","primary"], a: 0, w: "int* is not bool; the partial specialization for pointers is more specialized than the primary, so it wins."}
  ],
  exam: [
    {q: 'Write a C++ program to implement a generic stack using a class template. The stack should support push, pop and display, and handle stack overflow and stack underflow. In main(), demonstrate the template stack with integer and floating-point data. (Asked in FAT D1 April 2026, Q10b)', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;

template &lt;class T&gt;
class Stack {
    T *arr;
    int top, capacity;
public:
    Stack(int n) : top(-1), capacity(n) { arr = new T[n]; }
    ~Stack() { delete[] arr; }
    void push(T x) {
        if (top == capacity - 1) throw overflow_error("Stack overflow");
        arr[++top] = x;
        cout &lt;&lt; "Pushed " &lt;&lt; x &lt;&lt; endl;
    }
    T pop() {
        if (top == -1) throw underflow_error("Stack underflow");
        return arr[top--];
    }
    void display() const {
        if (top == -1) { cout &lt;&lt; "Stack is empty" &lt;&lt; endl; return; }
        cout &lt;&lt; "Stack (top to bottom):";
        for (int i = top; i &gt;= 0; i--) cout &lt;&lt; " " &lt;&lt; arr[i];
        cout &lt;&lt; endl;
    }
};

int main() {
    Stack&lt;int&gt; si(3);                       // integer stack of capacity 3
    try {
        si.push(10); si.push(20); si.push(30);
        si.display();
        si.push(40);                        // fourth push: overflow
    }
    catch (const overflow_error &amp;e) { cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl; }

    Stack&lt;float&gt; sf(2);                     // floating-point stack of capacity 2
    try {
        sf.push(1.5f); sf.push(2.75f);
        sf.display();
        cout &lt;&lt; "Popped " &lt;&lt; sf.pop() &lt;&lt; endl;
        cout &lt;&lt; "Popped " &lt;&lt; sf.pop() &lt;&lt; endl;
        sf.display();
        sf.pop();                           // pop on empty: underflow
    }
    catch (const underflow_error &amp;e) { cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl; }
    return 0;
}</code></pre>
<pre><code>Pushed 10
Pushed 20
Pushed 30
Stack (top to bottom): 30 20 10
Error: Stack overflow
Pushed 1.5
Pushed 2.75
Stack (top to bottom): 2.75 1.5
Popped 2.75
Popped 1.5
Stack is empty
Error: Stack underflow</code></pre>
<p><b>Explanation:</b> template &lt;class T&gt; makes the element type generic; Stack&lt;int&gt; and Stack&lt;float&gt; are generated by the compiler. push throws overflow_error when top == capacity - 1; pop throws underflow_error when top == -1; main catches both, so the program reports the error and continues. Marks: template class (3), operations (3), overflow/underflow (2), demonstration with output (2).</p>`},
    {q: 'What is a class template? Write a class template Stack with push(), pop() and empty(), with the stack size given as a non-type template parameter with a default value. Throw exceptions on overflow and underflow and test it with int and string.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
#include &lt;stdexcept&gt;
using namespace std;

template &lt;class T, int SIZE = 3&gt;              // type parameter + non-type parameter with a default
class Stack {
    T data[SIZE];
    int top;
public:
    Stack() : top(-1) { }
    void push(const T &amp;x);
    T pop();
    bool empty() const { return top == -1; }
};

template &lt;class T, int SIZE&gt;                  // members defined outside need the template header
void Stack&lt;T, SIZE&gt;::push(const T &amp;x) {
    if (top == SIZE - 1) throw overflow_error("stack full");
    data[++top] = x;
}

template &lt;class T, int SIZE&gt;
T Stack&lt;T, SIZE&gt;::pop() {
    if (top == -1) throw underflow_error("stack empty");
    return data[top--];
}

int main() {
    Stack&lt;int&gt; s1;                 // SIZE defaults to 3
    Stack&lt;string, 2&gt; s2;           // a stack of strings with room for 2
    try {
        s1.push(10); s1.push(20); s1.push(30);
        cout &lt;&lt; s1.pop() &lt;&lt; " " &lt;&lt; s1.pop() &lt;&lt; endl;
        s2.push("CAT-1"); s2.push("CAT-2");
        s2.push("FAT");            // third push on a size-2 stack
    }
    catch (const overflow_error &amp;e) { cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl; }

    try {
        while (!s2.empty()) cout &lt;&lt; s2.pop() &lt;&lt; endl;
        s2.pop();                  // pop from an empty stack
    }
    catch (const underflow_error &amp;e) { cout &lt;&lt; "Error: " &lt;&lt; e.what() &lt;&lt; endl; }
    return 0;
}</code></pre>
<pre><code>30 20
Error: stack full
CAT-2
CAT-1
Error: stack empty</code></pre>
<p>Points: template header with a type parameter and a non-type parameter with a default; members defined outside repeat the header and use Stack&lt;T, SIZE&gt;::; objects are created as Stack&lt;int&gt; and Stack&lt;string, 2&gt;; overflow_error and underflow_error come from &lt;stdexcept&gt;.</p>`},
    {q: 'Write a class template Array that allocates n elements dynamically and provides set(), sum(), largest() and sortAsc(). Instantiate it for int, double and string.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;class T&gt;
class Array {
    T *a;
    int n;
public:
    Array(int size) : n(size) { a = new T[n]; }
    ~Array() { delete[] a; }
    Array(const Array &amp;) = delete;            // forbid copying (would share the buffer)
    void set(int i, const T &amp;v) { a[i] = v; }
    T sum() const {
        T s = a[0];
        for (int i = 1; i &lt; n; i++) s = s + a[i];
        return s;
    }
    T largest() const {
        T m = a[0];
        for (int i = 1; i &lt; n; i++) if (a[i] &gt; m) m = a[i];
        return m;
    }
    void sortAsc() {                          // selection sort
        for (int i = 0; i &lt; n - 1; i++) {
            int k = i;
            for (int j = i + 1; j &lt; n; j++) if (a[j] &lt; a[k]) k = j;
            T t = a[i]; a[i] = a[k]; a[k] = t;
        }
    }
    void show() const { for (int i = 0; i &lt; n; i++) cout &lt;&lt; a[i] &lt;&lt; " "; cout &lt;&lt; endl; }
};

int main() {
    Array&lt;int&gt; x(5);
    int vals[] = {14, 3, 27, 8, 11};
    for (int i = 0; i &lt; 5; i++) x.set(i, vals[i]);
    cout &lt;&lt; "int sum " &lt;&lt; x.sum() &lt;&lt; ", largest " &lt;&lt; x.largest() &lt;&lt; ", sorted: ";
    x.sortAsc(); x.show();

    Array&lt;double&gt; y(3);
    y.set(0, 2.5); y.set(1, 9.75); y.set(2, 0.5);
    cout &lt;&lt; "double sum " &lt;&lt; y.sum() &lt;&lt; ", largest " &lt;&lt; y.largest() &lt;&lt; ", sorted: ";
    y.sortAsc(); y.show();

    Array&lt;string&gt; z(3);
    z.set(0, "C"); z.set(1, "++"); z.set(2, " rocks");
    cout &lt;&lt; "string 'sum' is concatenation: " &lt;&lt; z.sum() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>int sum 63, largest 27, sorted: 3 8 11 14 27 
double sum 12.75, largest 9.75, sorted: 0.5 2.5 9.75 
string 'sum' is concatenation: C++ rocks</code></pre>
<p>Check: 14 + 3 + 27 + 8 + 11 = 63; 2.5 + 9.75 + 0.5 = 12.75. For strings, + means concatenation, so the same sum() code joins them. Copying is deleted because two objects would otherwise share (and both delete) one buffer.</p>`},
    {q: 'Explain full and partial specialization of class templates with an example. How does the compiler choose between the primary template and its specializations?', m: 6, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

template &lt;typename T&gt;                       // primary (general) template
class Printer {
public:
    void print(const T &amp;x) { cout &lt;&lt; "value: " &lt;&lt; x &lt;&lt; endl; }
};

template &lt;&gt;                                 // full specialization for bool
class Printer&lt;bool&gt; {
public:
    void print(bool b) { cout &lt;&lt; "flag: " &lt;&lt; (b ? "YES" : "NO") &lt;&lt; endl; }
};

template &lt;typename T&gt;                       // partial specialization: any pointer type
class Printer&lt;T*&gt; {
public:
    void print(T *p) { cout &lt;&lt; "pointer to " &lt;&lt; *p &lt;&lt; endl; }
};

int main() {
    Printer&lt;int&gt; pi;      pi.print(42);
    Printer&lt;string&gt; ps;   ps.print("hello");
    Printer&lt;bool&gt; pb;     pb.print(true);
    double d = 3.5;
    Printer&lt;double*&gt; pp;  pp.print(&amp;d);
    return 0;
}</code></pre>
<pre><code>value: 42
value: hello
flag: YES
pointer to 3.5</code></pre>
<p>The compiler uses the most specialized template that matches the arguments: an exact full specialization (Printer&lt;bool&gt;) first, then a matching partial specialization (Printer&lt;T*&gt; for any pointer), otherwise the primary template.</p>`},
    {q: 'Write a class template with member functions getdata() and sum() defined outside the class. Create objects for int and float and find the sum of two numbers of each type. State the rule for defining member functions of a class template outside the class.', m: 6, ans: String.raw`
<p><b>Rule:</b> a member function of a class template defined outside the class must again be preceded by <code>template &lt;class T&gt;</code>, and the class is named with its parameter: <code>sample&lt;T&gt;::sum()</code>.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
class sample {
private:
    T a, b, c;
public:
    void getdata();
    void sum();
};

template &lt;class T&gt;                      // keyword template again: defined outside the class
void sample&lt;T&gt;::getdata() {
    cin &gt;&gt; b &gt;&gt; c;
}

template &lt;class T&gt;
void sample&lt;T&gt;::sum() {
    a = b + c;
    cout &lt;&lt; "Sum = " &lt;&lt; a &lt;&lt; endl;
}

int main() {
    sample&lt;int&gt; ob1;                    // T = int
    sample&lt;float&gt; ob2;                  // T = float
    cout &lt;&lt; "Enter any two integers:" &lt;&lt; endl;
    ob1.getdata();
    ob1.sum();
    cout &lt;&lt; "Enter any two floating point numbers:" &lt;&lt; endl;
    ob2.getdata();
    ob2.sum();
    return 0;
}</code></pre>
<p>Input <code>4 5 2.5 3.25</code>:</p>
<pre><code>Enter any two integers:
Sum = 9
Enter any two floating point numbers:
Sum = 5.75</code></pre>`},
    {q: 'What is meant by basic template specialization? Write a class template Data with a member show(), and specialize only show() for the char type so that it also prints the ASCII code.', m: 5, ans: String.raw`
<p>Template specialization provides a different implementation for one particular type argument while keeping the generic template for all others. Here only one member is specialized.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
class Data {
    T v;
public:
    Data(T x) : v(x) { }
    void show();
};

template &lt;class T&gt;                         // general version of show()
void Data&lt;T&gt;::show() { cout &lt;&lt; "Data: " &lt;&lt; v &lt;&lt; endl; }

template &lt;&gt;                                // specialize ONE member for T = char
void Data&lt;char&gt;::show() {
    cout &lt;&lt; "Char data: '" &lt;&lt; v &lt;&lt; "' (ASCII " &lt;&lt; int(v) &lt;&lt; ")" &lt;&lt; endl;
}

int main() {
    Data&lt;int&gt; a(25);
    Data&lt;double&gt; b(9.5);
    Data&lt;char&gt; c('A');
    a.show();
    b.show();
    c.show();
    return 0;
}</code></pre>
<pre><code>Data: 25
Data: 9.5
Char data: 'A' (ASCII 65)</code></pre>`},
    {q: 'Compare function templates and class templates (any four points). Predict the output of a program where a class template Counter has a static member count incremented in its constructor, with objects Counter&lt;int&gt; a, b, c; Counter&lt;double&gt; d; Counter&lt;char&gt; e, f;', m: 6, ans: String.raw`
<div class="tw"><table><tr><th class="l">Function template</th><th class="l">Class template</th></tr>
<tr><td class="l">generates functions</td><td class="l">generates classes</td></tr>
<tr><td class="l">T usually deduced from arguments</td><td class="l">T written explicitly, Stack&lt;int&gt;</td></tr>
<tr><td class="l">no partial specialization</td><td class="l">partial specialization allowed</td></tr>
<tr><td class="l">e.g. sort, find</td><td class="l">e.g. vector, map</td></tr></table></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;

template &lt;class T&gt;
class Counter {
public:
    static int count;             // one per instantiated class
    Counter() { count++; }
};

template &lt;class T&gt;
int Counter&lt;T&gt;::count = 0;        // definition of the static member

int main() {
    Counter&lt;int&gt; a, b, c;
    Counter&lt;double&gt; d;
    Counter&lt;char&gt; e, f;
    cout &lt;&lt; Counter&lt;int&gt;::count &lt;&lt; " "
         &lt;&lt; Counter&lt;double&gt;::count &lt;&lt; " "
         &lt;&lt; Counter&lt;char&gt;::count &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>3 1 2</code></pre>
<p>Each instantiation is a different class with its own static count.</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm5-5',
  mod: 5,
  title: 'STL overview; vector and list',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">The Standard Template Library (STL) is a collection of ready-made, tested class templates (containers) and function templates (algorithms) joined by iterators. Instead of writing your own dynamic array or linked list, you use vector or list.</p>

<h2>1. The three components</h2>
<div class="box def"><p class="t">Definition (from your class slides)</p><p>"In C++, the Standard Template Library (STL) provides a set of programming tools to implement algorithms and data structures like vectors, lists, queues, etc. STL implements these data structures and algorithms using general-purpose classes and functions." It has 3 major components: <b>containers</b>, <b>iterators</b> and <b>algorithms</b>.</p></div>
<ul>
<li><b>Containers</b> store data and organise it in a specific manner (class templates). Vectors store data of the same type in sequential order; maps store key-value pairs.</li>
<li><b>Iterators</b>: generalised pointers that move through a container (<code>*it</code>, <code>++it</code>). <code>begin()</code> points to the first element, <code>end()</code> one past the last.</li>
<li><b>Algorithms</b>: function templates in &lt;algorithm&gt; and &lt;numeric&gt; (sort, find, count, accumulate...) that work on any range given by two iterators (lesson 5.7).</li>
</ul>
<svg viewBox="0 0 520 120" class="fig" role="img" aria-label="Containers connect to algorithms through iterators: containers such as vector, list, set and map; iterators begin, end, plus plus and star; algorithms sort, find, count, accumulate">
<defs><marker id="m5e1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-acc"/></marker></defs>
<rect x="10" y="30" width="140" height="60" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="80" y="54" text-anchor="middle" font-size="13" class="t-blue">Containers</text>
<text x="80" y="72" text-anchor="middle" font-size="10" class="t-mute">vector, list, set, map</text>
<rect x="190" y="30" width="140" height="60" rx="8" class="s-amber f-amber" stroke-width="2"/>
<text x="260" y="54" text-anchor="middle" font-size="13" class="t-amber">Iterators</text>
<text x="260" y="72" text-anchor="middle" font-size="10" class="t-mute">begin(), end(), ++, *</text>
<rect x="370" y="30" width="140" height="60" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="440" y="54" text-anchor="middle" font-size="13" class="t-green">Algorithms</text>
<text x="440" y="72" text-anchor="middle" font-size="10" class="t-mute">sort, find, count</text>
<path d="M150,60 L188,60" class="s-acc" stroke-width="2" fill="none" marker-end="url(#m5e1)"/>
<path d="M330,60 L368,60" class="s-acc" stroke-width="2" fill="none" marker-end="url(#m5e1)"/>
<text x="260" y="112" text-anchor="middle" font-size="11" class="t-mute">algorithms never see the container, only an iterator range [begin, end)</text>
<text x="80" y="20" text-anchor="middle" font-size="11" class="t-mute">store</text><text x="260" y="20" text-anchor="middle" font-size="11" class="t-mute">connect</text><text x="440" y="20" text-anchor="middle" font-size="11" class="t-mute">process</text>
</svg>

<h3>Container categories (slides)</h3>
<div class="tw"><table>
<tr><th class="l">Category</th><th class="l">Containers</th><th class="l">Organisation</th></tr>
<tr><td class="l b">Sequence</td><td class="l">array, vector, deque, forward_list, list (queue in the slides is really an adaptor)</td><td class="l">elements kept in the order you insert them</td></tr>
<tr><td class="l p">Associative</td><td class="l">set, multiset, map, multimap</td><td class="l">kept sorted by key (balanced tree); lesson 5.6</td></tr>
<tr><td class="l y">Unordered associative</td><td class="l">unordered_set, unordered_multiset, unordered_map, unordered_multimap</td><td class="l">hash tables, no order, fast average lookup</td></tr>
<tr><td class="l g">Container adaptors</td><td class="l">stack, queue, priority_queue</td><td class="l">restricted interface built on top of another container</td></tr>
</table></div>
<p>Algorithms do not know about containers, and containers do not know about algorithms: iterators connect them. That is why one sort works for vectors, arrays and deques.</p>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026 (Q10, 10 marks)</p><p>"Illustrate the major components of the C++ Standard Template Library and provide an example of how each component can be used in a program." FAT D1 April 2026 Q8 asks about the list and set containers, their characteristics, and traversing them with iterators (see this lesson and the next two).</p></div>
<div class="wex"><p class="lab">Worked example 1 (FAT D2 April 2026, Q10: one program, all three components)</p>
<p class="q">Store marks in a vector, traverse it with an iterator, then sort, find, count and total it with algorithms.</p>
<p class="sol">Solution</p>
<ol><li><b>Container</b>: vector&lt;int&gt; marks.</li>
<li><b>Iterator</b>: vector&lt;int&gt;::iterator it from begin() to end(); *it gives each element.</li>
<li><b>Algorithms</b>: sort orders the range; find returns an iterator to 88 (index 4 after sorting); count finds two 45s; accumulate adds 72 + 45 + 91 + 60 + 45 + 88 = 401, average 401 / 6 = 66.8333.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;     // sort, find, count
#include &lt;numeric&gt;       // accumulate
using namespace std;

int main() {
    // 1. CONTAINER: a vector stores the marks
    vector&lt;int&gt; marks = {72, 45, 91, 60, 45, 88};

    // 2. ITERATOR: walk through the container
    cout &lt;&lt; "Marks:";
    for (vector&lt;int&gt;::iterator it = marks.begin(); it != marks.end(); ++it)
        cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl;

    // 3. ALGORITHMS: work on the range [begin, end)
    sort(marks.begin(), marks.end());
    cout &lt;&lt; "Sorted:";
    for (auto it = marks.begin(); it != marks.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl;

    auto pos = find(marks.begin(), marks.end(), 88);
    if (pos != marks.end())
        cout &lt;&lt; "88 found at index " &lt;&lt; (pos - marks.begin()) &lt;&lt; endl;
    cout &lt;&lt; "Count of 45: " &lt;&lt; count(marks.begin(), marks.end(), 45) &lt;&lt; endl;
    int total = accumulate(marks.begin(), marks.end(), 0);
    cout &lt;&lt; "Total " &lt;&lt; total &lt;&lt; ", average " &lt;&lt; total / (double)marks.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Marks: 72 45 91 60 45 88
Sorted: 45 45 60 72 88 91
88 found at index 4
Count of 45: 2
Total 401, average 66.8333</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h2>2. vector: a dynamic array</h2>
<p>"In C++, vectors are like resizable arrays; they store data of the same type in a sequence and their size can be changed during runtime as needed" (slides). <code>#include &lt;vector&gt;</code>. Elements are stored contiguously like an array, so access by index is instant. It grows automatically when you push_back; when it runs out of room it allocates a bigger block (capacity) and moves the elements.</p>
<div class="wex"><p class="lab">Worked example 2 (from your class slides)</p>
<p class="q">Create a vector of ints {1, 2, 3, 4, 5} and print it with a range-based for loop.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
using namespace std;

int main() {
    // create vector of int type
    vector&lt;int&gt; numbers {1, 2, 3, 4, 5};
    // print vector elements using ranged loop
    for (int number : numbers) {
        cout &lt;&lt; number &lt;&lt; " ";
    }
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>1 2 3 4 5 </code></pre>
<p class="ans">Answer: 1 2 3 4 5. The range-for <code>for (int number : numbers)</code> uses the vector's iterators behind the scenes.</p></div>

<div class="box formula"><p class="t">vector operations to memorise</p>
<div class="tw"><table>
<tr><th class="l">Operation</th><th class="l">Meaning</th><th class="l">Cost</th></tr>
<tr><td class="l"><code>vector&lt;int&gt; v;</code> / <code>v(n)</code> / <code>v(n, x)</code> / <code>v = {1,2,3}</code></td><td class="l">empty / n zeros / n copies of x / list</td><td class="l"></td></tr>
<tr><td class="l"><code>v.push_back(x)</code>, <code>v.pop_back()</code></td><td class="l">add / remove at the end</td><td class="l g">O(1) (amortised)</td></tr>
<tr><td class="l"><code>v[i]</code>, <code>v.at(i)</code></td><td class="l">access by index (at checks bounds and throws out_of_range)</td><td class="l g">O(1)</td></tr>
<tr><td class="l"><code>v.front()</code>, <code>v.back()</code></td><td class="l">first / last element</td><td class="l g">O(1)</td></tr>
<tr><td class="l"><code>v.insert(it, x)</code>, <code>v.erase(it)</code></td><td class="l">insert before / remove at an iterator position</td><td class="l r">O(n): later elements shift</td></tr>
<tr><td class="l"><code>v.size()</code>, <code>v.capacity()</code>, <code>v.empty()</code>, <code>v.clear()</code>, <code>v.reserve(n)</code></td><td class="l">count / allocated room / is empty / remove all / allocate room in advance</td><td class="l"></td></tr>
<tr><td class="l"><code>v.begin()</code>, <code>v.end()</code>, <code>v.rbegin()</code>, <code>v.rend()</code></td><td class="l">iterators (forward and reverse)</td><td class="l"></td></tr>
</table></div></div>

<svg viewBox="0 0 520 190" class="fig" role="img" aria-label="Memory layout of a vector: a small object holding three pointers (start, finish, end of storage) points to one contiguous heap block of capacity 8 with 5 used slots 10 to 50 and 3 spare slots. When the block is full, push_back allocates a bigger block (capacity 16), copies the elements and frees the old block">
<defs><marker id="m5e2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-blue"/></marker></defs>
<text x="10" y="16" font-size="12" class="t-mute">vector&lt;int&gt; v</text>
<rect x="10" y="24" width="120" height="66" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="20" y="44" font-size="11" class="t-blue">start</text><text x="20" y="62" font-size="11" class="t-blue">finish (size)</text><text x="20" y="80" font-size="11" class="t-blue">end of storage</text>
<text x="160" y="16" font-size="12" class="t-mute">heap block: size 5, capacity 8, contiguous</text>
<g stroke-width="1.5">
<rect x="160" y="30" width="42" height="30" class="s-green f-green"/><rect x="202" y="30" width="42" height="30" class="s-green f-green"/><rect x="244" y="30" width="42" height="30" class="s-green f-green"/><rect x="286" y="30" width="42" height="30" class="s-green f-green"/><rect x="328" y="30" width="42" height="30" class="s-green f-green"/>
<rect x="370" y="30" width="42" height="30" class="s-gray f-bg" stroke-dasharray="4 3"/><rect x="412" y="30" width="42" height="30" class="s-gray f-bg" stroke-dasharray="4 3"/><rect x="454" y="30" width="42" height="30" class="s-gray f-bg" stroke-dasharray="4 3"/>
</g>
<g font-size="12" text-anchor="middle" class="t-green"><text x="181" y="50">10</text><text x="223" y="50">20</text><text x="265" y="50">30</text><text x="307" y="50">40</text><text x="349" y="50">50</text></g>
<g font-size="10" text-anchor="middle" class="t-mute"><text x="181" y="74">[0]</text><text x="223" y="74">[1]</text><text x="265" y="74">[2]</text><text x="307" y="74">[3]</text><text x="349" y="74">[4]</text><text x="433" y="74">spare capacity</text></g>
<g class="s-blue" stroke-width="1.5" fill="none"><path d="M130,40 L158,40" marker-end="url(#m5e2)"/><path d="M130,58 C250,110 360,105 368,62" marker-end="url(#m5e2)"/><path d="M130,76 C300,120 480,110 494,62" marker-end="url(#m5e2)"/></g>
<rect x="10" y="126" width="500" height="56" rx="8" class="s-amber f-amber" stroke-width="1.5"/>
<text x="20" y="144" font-size="11" class="t-amber">Full? push_back allocates a bigger block (g++ doubles: 1, 2, 4, 8, 16),</text>
<text x="20" y="160" font-size="11" class="t-amber">moves every element across and frees the old block, so old</text>
<text x="20" y="176" font-size="11" class="t-amber">iterators and pointers into the vector become invalid.</text>
</svg>

<div class="wex"><p class="lab">Worked example 3 (size vs capacity, real g++ run)</p>
<p class="q">Print size and capacity after each of nine push_backs, then call reserve(20).</p>
<p class="sol">Solution</p>
<ol><li>size counts elements; capacity counts allocated slots. With g++'s library the capacity doubles: 1, 2, 4, 8, 16.</li>
<li>A reallocation happens only at pushes 1, 2, 3, 5 and 9; the other pushes just fill spare slots, which is why push_back is O(1) on average (amortised).</li>
<li>reserve(20) allocates room for 20 in one go. (Other compilers may grow by a different factor, for example 1.5.)</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v;
    cout &lt;&lt; "size " &lt;&lt; v.size() &lt;&lt; ", capacity " &lt;&lt; v.capacity() &lt;&lt; endl;
    for (int i = 1; i &lt;= 9; i++) {
        v.push_back(i * 10);
        cout &lt;&lt; "push_back(" &lt;&lt; i * 10 &lt;&lt; "): size " &lt;&lt; v.size()
             &lt;&lt; ", capacity " &lt;&lt; v.capacity() &lt;&lt; endl;
    }
    v.reserve(20);                         // ask for room in advance
    cout &lt;&lt; "after reserve(20): capacity " &lt;&lt; v.capacity() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>size 0, capacity 0
push_back(10): size 1, capacity 1
push_back(20): size 2, capacity 2
push_back(30): size 3, capacity 4
push_back(40): size 4, capacity 4
push_back(50): size 5, capacity 8
push_back(60): size 6, capacity 8
push_back(70): size 7, capacity 8
push_back(80): size 8, capacity 8
push_back(90): size 9, capacity 16
after reserve(20): capacity 20</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 4 (vector operations)</p>
<p class="q">Trace push_back, insert, erase, pop_back, indexing and clear on a vector.</p>
<p class="sol">Solution</p>
<ol><li>10 20 30. insert(v.begin() + 1, 15) puts 15 before position 1: 10 15 20 30.</li>
<li>erase(v.begin() + 2) removes the element at index 2, which is 20: 10 15 30. pop_back removes 30: 10 15.</li>
<li>v[1] = 99 gives 10 99. vector w(4, 7) is 7 7 7 7. capacity is always at least size (its exact value depends on the library).</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
using namespace std;

void show(const vector&lt;int&gt; &amp;v) {
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; "| size " &lt;&lt; v.size() &lt;&lt; endl;
}

int main() {
    vector&lt;int&gt; v;                    // empty
    v.push_back(10);                  // add at the end
    v.push_back(20);
    v.push_back(30);
    show(v);

    v.insert(v.begin() + 1, 15);      // insert before position 1
    show(v);
    v.erase(v.begin() + 2);           // erase the element at position 2 (20)
    show(v);
    v.pop_back();                     // remove the last element
    show(v);

    cout &lt;&lt; "v[0] = " &lt;&lt; v[0] &lt;&lt; ", front = " &lt;&lt; v.front() &lt;&lt; ", back = " &lt;&lt; v.back() &lt;&lt; endl;
    v[1] = 99;                        // random access, no bounds check
    show(v);

    vector&lt;int&gt; w(4, 7);              // four elements, each 7
    show(w);
    cout &lt;&lt; "capacity &gt;= size? " &lt;&lt; (w.capacity() &gt;= w.size()) &lt;&lt; endl;
    w.clear();
    cout &lt;&lt; "after clear, empty() = " &lt;&lt; w.empty() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>10 20 30 | size 3
10 15 20 30 | size 4
10 15 30 | size 3
10 15 | size 2
v[0] = 10, front = 10, back = 15
10 99 | size 2
7 7 7 7 | size 4
capacity &gt;= size? 1
after clear, empty() = 1</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 5 (vector of objects, CAT/FAT style)</p>
<p class="q">Read n students (name, marks) into a vector of structures; print the count, the average and the topper.</p>
<p class="sol">Solution</p>
<ol><li>No array size has to be fixed: push_back grows the vector.</li>
<li>Sum = 78 + 91 + 85 + 66 = 320; average 320 / 4 = 80. Highest marks: Ravi, 91.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
using namespace std;

struct Student {
    string name;
    int marks;
};

int main() {
    int n;
    cin &gt;&gt; n;
    vector&lt;Student&gt; v;                     // vector of objects
    for (int i = 0; i &lt; n; i++) {
        Student s;
        cin &gt;&gt; s.name &gt;&gt; s.marks;
        v.push_back(s);                    // grows as needed: no fixed size
    }
    int sum = 0;
    size_t best = 0;
    for (size_t i = 0; i &lt; v.size(); i++) {
        sum += v[i].marks;
        if (v[i].marks &gt; v[best].marks) best = i;
    }
    cout &lt;&lt; "Students: " &lt;&lt; v.size() &lt;&lt; endl;
    cout &lt;&lt; "Average: " &lt;&lt; (double)sum / v.size() &lt;&lt; endl;
    cout &lt;&lt; "Topper: " &lt;&lt; v[best].name &lt;&lt; " (" &lt;&lt; v[best].marks &lt;&lt; ")" &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>4
Anu 78
Ravi 91
Meena 85
Kiran 66</code></pre>
<pre><code>Students: 4
Average: 80
Topper: Ravi (91)</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h2>3. list: a doubly linked list</h2>
<p><code>#include &lt;list&gt;</code>. Each element is a separate node linked to its neighbours. Inserting or erasing anywhere (given an iterator) is O(1) and never moves other elements, but there is <b>no indexing</b>: to reach the 3rd element you must step from the beginning.</p>
<svg viewBox="0 0 520 150" class="fig" role="img" aria-label="Memory layout of a list: separate nodes scattered in memory, each with prev pointer, value and next pointer, linked both ways: 5, 30, 10, 50. Inserting 99 before 10 only changes four links">
<defs><marker id="m5e3" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" class="d-purple"/></marker></defs>
<g stroke-width="1.5">
<rect x="10" y="30" width="96" height="36" rx="5" class="s-purple f-purple"/><rect x="140" y="30" width="96" height="36" rx="5" class="s-purple f-purple"/><rect x="270" y="30" width="96" height="36" rx="5" class="s-purple f-purple"/><rect x="400" y="30" width="96" height="36" rx="5" class="s-purple f-purple"/>
</g>
<g stroke-width="1" class="s-purple" opacity="0.7"><line x1="36" y1="30" x2="36" y2="66"/><line x1="80" y1="30" x2="80" y2="66"/><line x1="166" y1="30" x2="166" y2="66"/><line x1="210" y1="30" x2="210" y2="66"/><line x1="296" y1="30" x2="296" y2="66"/><line x1="340" y1="30" x2="340" y2="66"/><line x1="426" y1="30" x2="426" y2="66"/><line x1="470" y1="30" x2="470" y2="66"/></g>
<g font-size="12" text-anchor="middle" class="t-purple"><text x="58" y="53">5</text><text x="188" y="53">30</text><text x="318" y="53">10</text><text x="448" y="53">50</text></g>
<g font-size="9" text-anchor="middle" class="t-mute"><text x="23" y="22">prev</text><text x="58" y="22">value</text><text x="93" y="22">next</text></g>
<g class="s-purple" stroke-width="1.5" fill="none"><path d="M93,42 L138,42" marker-end="url(#m5e3)"/><path d="M223,42 L268,42" marker-end="url(#m5e3)"/><path d="M353,42 L398,42" marker-end="url(#m5e3)"/>
<path d="M153,56 L108,56" marker-end="url(#m5e3)"/><path d="M283,56 L238,56" marker-end="url(#m5e3)"/><path d="M413,56 L368,56" marker-end="url(#m5e3)"/></g>
<rect x="245" y="96" width="96" height="36" rx="5" class="s-green f-green" stroke-width="2"/>
<text x="293" y="119" text-anchor="middle" font-size="12" class="t-green">99 (new)</text>
<path d="M236,66 L262,94" class="s-green" stroke-width="1.5" fill="none" stroke-dasharray="4 3"/><path d="M330,94 L318,68" class="s-green" stroke-width="1.5" fill="none" stroke-dasharray="4 3"/>
<text x="350" y="106" font-size="11" class="t-green">insert(it, 99): 4 links</text>
<text x="350" y="121" font-size="11" class="t-green">change, nothing moves:</text>
<text x="350" y="136" font-size="11" class="t-green">O(1)</text>
<text x="10" y="112" font-size="11" class="t-mute">nodes live anywhere in memory;</text>
<text x="10" y="127" font-size="11" class="t-mute">to reach the 3rd you follow links</text>
</svg>

<div class="box formula"><p class="t">list operations to memorise</p>
<div class="tw"><table>
<tr><th class="l">Operation</th><th class="l">Meaning</th></tr>
<tr><td class="l"><code>push_front</code>, <code>push_back</code>, <code>pop_front</code>, <code>pop_back</code></td><td class="l">O(1) at both ends</td></tr>
<tr><td class="l"><code>insert(it, x)</code>, <code>erase(it)</code></td><td class="l">O(1) at a known position</td></tr>
<tr><td class="l"><code>remove(x)</code>, <code>remove_if(pred)</code></td><td class="l">delete all elements equal to x / satisfying pred</td></tr>
<tr><td class="l"><code>sort()</code>, <code>reverse()</code>, <code>unique()</code>, <code>merge(other)</code></td><td class="l">member versions (std::sort cannot sort a list)</td></tr>
<tr><td class="l"><code>front()</code>, <code>back()</code>, <code>size()</code>, <code>empty()</code></td><td class="l">as for vector; no [] and no at()</td></tr>
</table></div></div>
<div class="wex"><p class="lab">Worked example 6 (list operations)</p>
<p class="q">Trace push_front, insert in the middle, remove, sort, reverse, unique and merge on a list.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;list&gt;
using namespace std;

void show(const list&lt;int&gt; &amp;l) {
    for (int x : l) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
}

int main() {
    list&lt;int&gt; l = {30, 10, 50};
    l.push_front(5);                  // O(1) at the front (vector has no push_front)
    l.push_back(20);
    show(l);                          // 5 30 10 50 20

    auto it = l.begin();
    ++it; ++it;                       // move to the 3rd element (no it + 2 for list)
    l.insert(it, 99);                 // insert before 10
    show(l);

    l.remove(30);                     // remove every element equal to 30
    show(l);
    l.sort();                         // member sort (std::sort needs random access)
    show(l);
    l.reverse();
    show(l);

    list&lt;int&gt; other = {1, 1, 2};
    other.unique();                   // removes CONSECUTIVE duplicates
    show(other);
    l.sort(); other.sort();
    l.merge(other);                   // both sorted: merged in order, other becomes empty
    show(l);
    cout &lt;&lt; "front " &lt;&lt; l.front() &lt;&lt; ", back " &lt;&lt; l.back() &lt;&lt; ", size " &lt;&lt; l.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><b>Step 1.</b> Start {30, 10, 50}. push_front(5), push_back(20): <code>5 30 10 50 20</code>.</div>
<div class="st"><b>Step 2.</b> it = begin() (at 5); ++it twice: it is at <span class="hl-y">10</span>. insert(it, 99) places 99 <b>before</b> 10: <code>5 30 99 10 50 20</code>.</div>
<div class="st"><b>Step 3.</b> remove(30) deletes every node equal to 30: <code>5 99 10 50 20</code>.</div>
<div class="st"><b>Step 4.</b> l.sort(): <code>5 10 20 50 99</code>. l.reverse(): <code>99 50 20 10 5</code>.</div>
<div class="st"><b>Step 5.</b> other = {1, 1, 2}; unique() removes the second, consecutive 1: <code>1 2</code>.</div>
<div class="st"><b>Step 6.</b> Both lists sorted, then l.merge(other) interleaves in order and empties other: <code>1 2 5 10 20 50 99</code>; front 1, back 99, size 7.</div>
</div>
<pre><code>5 30 10 50 20 
5 30 99 10 50 20 
5 99 10 50 20 
5 10 20 50 99 
99 50 20 10 5 
1 2 
1 2 5 10 20 50 99 
front 1, back 99, size 7</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h2>4. Traversing with iterators, and erasing safely</h2>
<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">Print a vector with an explicit iterator, print it backwards, then erase every odd number while looping.</p>
<p class="sol">Solution</p>
<ol><li>for (it = v.begin(); it != v.end(); ++it) and *it to read each element.</li>
<li>rbegin() starts at the last element and ++ moves backwards.</li>
<li>erase(it) invalidates it, so use the iterator erase() returns (the next element) and only ++it when nothing was erased. 9, 13 and 15 are removed.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {4, 9, 6, 13, 8, 15};

    cout &lt;&lt; "Using an iterator: ";
    for (vector&lt;int&gt;::iterator it = v.begin(); it != v.end(); ++it)
        cout &lt;&lt; *it &lt;&lt; " ";                       // *it is the element
    cout &lt;&lt; endl;

    cout &lt;&lt; "Reverse: ";
    for (auto it = v.rbegin(); it != v.rend(); ++it) cout &lt;&lt; *it &lt;&lt; " ";
    cout &lt;&lt; endl;

    // erase all odd numbers safely: erase() returns the iterator to the next element
    for (auto it = v.begin(); it != v.end(); ) {
        if (*it % 2 != 0) it = v.erase(it);
        else ++it;
    }
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Using an iterator: 4 9 6 13 8 15 
Reverse: 15 8 13 6 9 4 
4 6 8 </code></pre>
<p class="ans">Answer: 4 6 8 remain.</p></div>

<div class="wex"><p class="lab">Worked example 8 (list iterators both ways)</p>
<p class="q">Insert into a list of chars with advance(), traverse forwards and backwards, and erase using the returned iterator.</p>
<p class="sol">Solution</p>
<ol><li>advance(it, 1) moves the iterator one node (a list iterator has no it + 1).</li>
<li>Inserting B before C does not invalidate it: it still points to C (a list never moves nodes).</li>
<li>erase(it) removes C and returns an iterator to the next node, D.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;list&gt;
#include &lt;iterator&gt;      // advance, next
using namespace std;

int main() {
    list&lt;char&gt; l = {'A', 'C', 'D'};
    auto it = l.begin();
    advance(it, 1);                  // move to 'C' (no it + 1 for a list)
    l.insert(it, 'B');               // A B C D; it still points to C
    l.push_front('&lt;');
    l.push_back('&gt;');

    cout &lt;&lt; "forward: ";
    for (auto p = l.begin(); p != l.end(); ++p) cout &lt;&lt; *p &lt;&lt; " ";
    cout &lt;&lt; endl;
    cout &lt;&lt; "backward: ";
    for (auto p = l.rbegin(); p != l.rend(); ++p) cout &lt;&lt; *p &lt;&lt; " ";
    cout &lt;&lt; endl;

    it = l.erase(it);                // removes C, returns iterator to D
    cout &lt;&lt; "after erase, it points to " &lt;&lt; *it &lt;&lt; ", size " &lt;&lt; l.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>forward: &lt; A B C D &gt; 
backward: &gt; D C B A &lt; 
after erase, it points to D, size 5</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">vector</th><th class="l">list</th></tr>
<tr><td class="l">Structure</td><td class="l">contiguous dynamic array</td><td class="l">doubly linked list</td></tr>
<tr><td class="l">Random access [i]</td><td class="l g">yes, O(1)</td><td class="l r">no (step through, O(n))</td></tr>
<tr><td class="l">Insert/delete at end</td><td class="l g">O(1) amortised</td><td class="l g">O(1)</td></tr>
<tr><td class="l">Insert/delete at front or middle</td><td class="l r">O(n), elements shift</td><td class="l g">O(1) with an iterator</td></tr>
<tr><td class="l">Iterator type</td><td class="l">random access</td><td class="l">bidirectional</td></tr>
<tr><td class="l">Sorting</td><td class="l">std::sort(v.begin(), v.end())</td><td class="l">l.sort()</td></tr>
<tr><td class="l">Memory</td><td class="l g">compact, cache friendly</td><td class="l y">extra two pointers per element</td></tr>
<tr><td class="l">Iterators after insert</td><td class="l y">may be invalidated (reallocation)</td><td class="l g">stay valid</td></tr>
<tr><td class="l">Use when</td><td class="l">mostly appending and indexing</td><td class="l">frequent insertion/deletion in the middle</td></tr>
</table></div>

<div class="reveal"><button type="button" class="btn">Try it first: predict the output</button><div hidden>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v(3, 5);             // 5 5 5
    v.push_back(8);                  // 5 5 5 8
    v[0] = 1;                        // 1 5 5 8
    v.insert(v.end() - 1, 2);        // 1 5 5 2 8
    v.erase(v.begin() + 1);          // 1 5 2 8
    v.pop_back();                    // 1 5 2
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; "| " &lt;&lt; v.size() &lt;&lt; " " &lt;&lt; v.front() + v.back() &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Follow the comments: the final vector is 1 5 2, its size is 3, and front + back = 1 + 2 = 3.</p>
<pre><code>1 5 2 | 3 3</code></pre>
</div></div>

<div class="box tip"><p class="t">Exam tip: the STL 10-marker</p>
<ul>
<li>Draw the containers - iterators - algorithms diagram and name the four container categories with two examples each (4 marks).</li>
<li>One short program that uses a container, an iterator loop and two or three algorithms, with output (4 marks).</li>
<li>A vector vs list comparison table (2 marks).</li>
</ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using v[i] beyond size(): no error, undefined behaviour. Use at() when unsure.</li>
<li>Writing <code>l[2]</code> or <code>l.begin() + 2</code> for a list: neither compiles. Use advance or a loop.</li>
<li>Calling <code>sort(l.begin(), l.end())</code> on a list: compile error; use <code>l.sort()</code>.</li>
<li>Using an iterator after erase() without taking the returned iterator.</li>
<li>Confusing size (elements stored) with capacity (room allocated).</li>
<li>Expecting unique() to remove all duplicates from an unsorted list: it removes only consecutive ones; sort first.</li>
<li>Forgetting <code>#include &lt;vector&gt;</code> / <code>&lt;list&gt;</code>.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">3 components of the STL</div><div class="bk">Containers (store), iterators (connect), algorithms (process).</div></div>
<div class="flip"><div class="fr">4 container categories</div><div class="bk">Sequence (vector, list, deque), associative (set, map...), unordered (unordered_set, unordered_map...), adaptors (stack, queue, priority_queue).</div></div>
<div class="flip"><div class="fr">size vs capacity</div><div class="bk">size: elements stored. capacity: slots allocated (always at least size).</div></div>
<div class="flip"><div class="fr">v.end() points to?</div><div class="bk">One past the last element. Never dereference it.</div></div>
<div class="flip"><div class="fr">How does vector grow?</div><div class="bk">Allocates a bigger block (g++ doubles), copies elements, frees the old one; iterators become invalid.</div></div>
<div class="flip"><div class="fr">Why can't std::sort sort a list?</div><div class="bk">It needs random-access iterators; list has bidirectional ones. Use l.sort().</div></div>
<div class="flip"><div class="fr">list.unique() on 3 3 1 3?</div><div class="bk">3 1 3: only consecutive duplicates are removed.</div></div>
<div class="flip"><div class="fr">Safe erase in a loop</div><div class="bk">it = v.erase(it); else ++it;</div></div>
</div>
`,
  quiz: [
    {q: "The three main components of the STL are", o: ["classes, objects, functions","containers, iterators, algorithms","templates, macros, exceptions","streams, files, strings"], a: 1, w: "Containers store data, algorithms process it, iterators connect them. The other triples are general language features, not the STL's parts."},
    {q: "vector v = {10, 20, 30}; v.insert(v.begin() + 1, 5); v now holds", o: ["5 10 20 30","10 20 5 30","10 20 30 5","10 5 20 30"], a: 3, w: "insert places the value before the given position (index 1), shifting 20 and 30 right."},
    {q: "Which container does NOT support operator[]?", o: ["deque","list","array","vector"], a: 1, w: "list is a linked list with bidirectional iterators only; vector, deque and array give random access."},
    {q: "Inserting in the middle is O(1) (given an iterator) for", o: ["vector","list","both","neither"], a: 1, w: "A list just relinks nodes; a vector shifts every later element, which is O(n)."},
    {q: "list l = {3, 3, 1, 3}; l.unique(); l now holds", o: ["3 1","3 1 3","1 3","3 3 1 3"], a: 1, w: "Only consecutive duplicates are removed: the first pair of 3s becomes one 3; the last 3 is not next to another 3."},
    {q: "v.at(10) on a vector of size 3", o: ["returns garbage","resizes the vector","returns 0","throws std::out_of_range"], a: 3, w: "at() checks bounds and throws; [] does not check (undefined behaviour)."},
    {q: "To sort a std::list l you write", o: ["sort(l.begin(), l.end())","l.sort()","sort(l)","l.order()"], a: 1, w: "std::sort needs random-access iterators, so list provides its own member sort()."},
    {q: "v.end() refers to", o: ["the first element","NULL","the last element","one position past the last element"], a: 3, w: "Ranges are half-open: [begin, end). Dereferencing end() is undefined."},
    {q: "In the slides' classification, set and map are", o: ["sequence containers","associative containers","container adaptors","algorithms"], a: 1, w: "The slides list set, multiset, map and multimap as associative containers; vector and list are sequence containers."},
    {q: "With g++, a vector starts empty and you push_back 5 values. Its capacity is then", o: ["10","6","5","8"], a: 3, w: "g++ doubles: 1, 2, 4, then 8 at the 5th push. Capacity is the allocated room, not the count."},
    {q: "Why is push_back called O(1) amortised and not simply O(1)?", o: ["It is sometimes O(log n)","Occasionally it reallocates and copies all n elements, but averaged over many pushes the cost per push is constant","It sorts the vector","It uses a hash table"], a: 1, w: "Reallocations are rare (capacity doubles), so their total cost spread over all pushes is constant per push."},
    {q: "vector&lt;int&gt; v(3, 5); means", o: ["5 elements, each 3","elements 3 and 5","capacity 3, size 5","3 elements, each 5"], a: 3, w: "The (n, value) constructor makes n copies of value; braces {3, 5} would make the two elements 3 and 5."},
    {q: "Which header must be included to use accumulate?", o: ["&lt;algorithm&gt;","&lt;numeric&gt;","&lt;vector&gt;","&lt;iterator&gt;"], a: 1, w: "accumulate lives in &lt;numeric&gt;; sort, find and count are in &lt;algorithm&gt;."},
    {q: "Spot the error: list&lt;int&gt; l = {1, 2, 3}; cout &lt;&lt; l[1];", o: ["prints 1","throws out_of_range","nothing, prints 2","list has no operator[]: compile error"], a: 3, w: "A list cannot be indexed; step with an iterator, e.g. *next(l.begin(), 1)."}
  ],
  exam: [
    {q: 'Illustrate the major components of the C++ Standard Template Library and provide an example of how each component can be used in a program. (Asked in FAT D2 April 2026, Q10)', m: 10, ans: String.raw`
<p><b>Components (4 marks).</b> The STL has three major components (diagram: containers - iterators - algorithms).</p>
<ul><li><b>Containers</b> (class templates that store data): sequence (vector, list, deque, array, forward_list), associative (set, multiset, map, multimap), unordered associative (unordered_set, unordered_map...), adaptors (stack, queue, priority_queue).</li>
<li><b>Iterators</b>: objects that point to elements and move through a container: begin(), end(), *it, ++it. Kinds: input, output, forward, bidirectional (list, set, map), random access (vector, deque).</li>
<li><b>Algorithms</b>: function templates that work on a range [first, last): sort, find, count, reverse, accumulate, max_element.</li></ul>
<p><b>Program using all three (4 marks):</b></p>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;     // sort, find, count
#include &lt;numeric&gt;       // accumulate
using namespace std;

int main() {
    // 1. CONTAINER: a vector stores the marks
    vector&lt;int&gt; marks = {72, 45, 91, 60, 45, 88};

    // 2. ITERATOR: walk through the container
    cout &lt;&lt; "Marks:";
    for (vector&lt;int&gt;::iterator it = marks.begin(); it != marks.end(); ++it)
        cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl;

    // 3. ALGORITHMS: work on the range [begin, end)
    sort(marks.begin(), marks.end());
    cout &lt;&lt; "Sorted:";
    for (auto it = marks.begin(); it != marks.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl;

    auto pos = find(marks.begin(), marks.end(), 88);
    if (pos != marks.end())
        cout &lt;&lt; "88 found at index " &lt;&lt; (pos - marks.begin()) &lt;&lt; endl;
    cout &lt;&lt; "Count of 45: " &lt;&lt; count(marks.begin(), marks.end(), 45) &lt;&lt; endl;
    int total = accumulate(marks.begin(), marks.end(), 0);
    cout &lt;&lt; "Total " &lt;&lt; total &lt;&lt; ", average " &lt;&lt; total / (double)marks.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<p><b>Output (2 marks):</b></p>
<pre><code>Marks: 72 45 91 60 45 88
Sorted: 45 45 60 72 88 91
88 found at index 4
Count of 45: 2
Total 401, average 66.8333</code></pre>`},
    {q: 'What is the Standard Template Library? Explain the categories of containers. Compare vector and list (any six points).', m: 10, ans: String.raw`
<p><b>STL (2 marks):</b> a library of generic class templates (containers) and function templates (algorithms), connected by iterators, giving efficient, tested data structures and operations.</p>
<p><b>Categories (3 marks):</b> sequence (vector, list, deque: insertion order), associative (set, multiset, map, multimap: sorted by key, tree based), unordered (unordered_set, unordered_map: hash tables), adaptors (stack, queue, priority_queue: restricted interfaces).</p>
<p><b>Comparison (5 marks):</b></p>
<div class="tw"><table><tr><th class="l"></th><th class="l">vector</th><th class="l">list</th></tr>
<tr><td class="l">Structure</td><td class="l">contiguous dynamic array</td><td class="l">doubly linked list</td></tr>
<tr><td class="l">Random access</td><td class="l">v[i], O(1)</td><td class="l">none, O(n) stepping</td></tr>
<tr><td class="l">Insert/delete in middle</td><td class="l">O(n), shifting</td><td class="l">O(1) with an iterator</td></tr>
<tr><td class="l">Front insertion</td><td class="l">no push_front</td><td class="l">push_front O(1)</td></tr>
<tr><td class="l">Iterators</td><td class="l">random access</td><td class="l">bidirectional</td></tr>
<tr><td class="l">Sorting</td><td class="l">std::sort</td><td class="l">member l.sort()</td></tr>
<tr><td class="l">Memory</td><td class="l">compact</td><td class="l">two extra pointers per node</td></tr></table></div>`},
    {q: 'Write a program to demonstrate the following operations on a vector: push_back, insert at a position, erase, pop_back, front, back, indexing, size and clear.', m: 8, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
using namespace std;

void show(const vector&lt;int&gt; &amp;v) {
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; "| size " &lt;&lt; v.size() &lt;&lt; endl;
}

int main() {
    vector&lt;int&gt; v;                    // empty
    v.push_back(10);                  // add at the end
    v.push_back(20);
    v.push_back(30);
    show(v);

    v.insert(v.begin() + 1, 15);      // insert before position 1
    show(v);
    v.erase(v.begin() + 2);           // erase the element at position 2 (20)
    show(v);
    v.pop_back();                     // remove the last element
    show(v);

    cout &lt;&lt; "v[0] = " &lt;&lt; v[0] &lt;&lt; ", front = " &lt;&lt; v.front() &lt;&lt; ", back = " &lt;&lt; v.back() &lt;&lt; endl;
    v[1] = 99;                        // random access, no bounds check
    show(v);

    vector&lt;int&gt; w(4, 7);              // four elements, each 7
    show(w);
    cout &lt;&lt; "capacity &gt;= size? " &lt;&lt; (w.capacity() &gt;= w.size()) &lt;&lt; endl;
    w.clear();
    cout &lt;&lt; "after clear, empty() = " &lt;&lt; w.empty() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>10 20 30 | size 3
10 15 20 30 | size 4
10 15 30 | size 3
10 15 | size 2
v[0] = 10, front = 10, back = 15
10 99 | size 2
7 7 7 7 | size 4
capacity &gt;= size? 1
after clear, empty() = 1</code></pre>`},
    {q: 'Write a program using the list container to show push_front, push_back, insertion in the middle using an iterator, remove, sort, reverse, unique and merge. Explain why std::sort cannot be used on a list.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;list&gt;
using namespace std;

void show(const list&lt;int&gt; &amp;l) {
    for (int x : l) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
}

int main() {
    list&lt;int&gt; l = {30, 10, 50};
    l.push_front(5);                  // O(1) at the front (vector has no push_front)
    l.push_back(20);
    show(l);                          // 5 30 10 50 20

    auto it = l.begin();
    ++it; ++it;                       // move to the 3rd element (no it + 2 for list)
    l.insert(it, 99);                 // insert before 10
    show(l);

    l.remove(30);                     // remove every element equal to 30
    show(l);
    l.sort();                         // member sort (std::sort needs random access)
    show(l);
    l.reverse();
    show(l);

    list&lt;int&gt; other = {1, 1, 2};
    other.unique();                   // removes CONSECUTIVE duplicates
    show(other);
    l.sort(); other.sort();
    l.merge(other);                   // both sorted: merged in order, other becomes empty
    show(l);
    cout &lt;&lt; "front " &lt;&lt; l.front() &lt;&lt; ", back " &lt;&lt; l.back() &lt;&lt; ", size " &lt;&lt; l.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>5 30 10 50 20 
5 30 99 10 50 20 
5 99 10 50 20 
5 10 20 50 99 
99 50 20 10 5 
1 2 
1 2 5 10 20 50 99 
front 1, back 99, size 7</code></pre>
<p>std::sort needs random-access iterators (it jumps to positions such as the middle), while list provides only bidirectional iterators, so list has its own member sort() (a merge sort that just relinks nodes).</p>`},
    {q: 'Explain the difference between size and capacity of a vector. Write a program that shows how the capacity changes as elements are added with push_back, and state the effect of reserve().', m: 6, ans: String.raw`
<p>size() is the number of elements stored; capacity() is the number of slots allocated. When size would exceed capacity, the vector allocates a larger block (g++ doubles it), moves the elements and frees the old block. reserve(n) allocates room for n elements in advance, avoiding repeated reallocations.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v;
    cout &lt;&lt; "size " &lt;&lt; v.size() &lt;&lt; ", capacity " &lt;&lt; v.capacity() &lt;&lt; endl;
    for (int i = 1; i &lt;= 9; i++) {
        v.push_back(i * 10);
        cout &lt;&lt; "push_back(" &lt;&lt; i * 10 &lt;&lt; "): size " &lt;&lt; v.size()
             &lt;&lt; ", capacity " &lt;&lt; v.capacity() &lt;&lt; endl;
    }
    v.reserve(20);                         // ask for room in advance
    cout &lt;&lt; "after reserve(20): capacity " &lt;&lt; v.capacity() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>size 0, capacity 0
push_back(10): size 1, capacity 1
push_back(20): size 2, capacity 2
push_back(30): size 3, capacity 4
push_back(40): size 4, capacity 4
push_back(50): size 5, capacity 8
push_back(60): size 6, capacity 8
push_back(70): size 7, capacity 8
push_back(80): size 8, capacity 8
push_back(90): size 9, capacity 16
after reserve(20): capacity 20</code></pre>`},
    {q: 'Using a vector of structures, read the names and marks of n students and display the number of students, the class average and the topper.', m: 8, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
using namespace std;

struct Student {
    string name;
    int marks;
};

int main() {
    int n;
    cin &gt;&gt; n;
    vector&lt;Student&gt; v;                     // vector of objects
    for (int i = 0; i &lt; n; i++) {
        Student s;
        cin &gt;&gt; s.name &gt;&gt; s.marks;
        v.push_back(s);                    // grows as needed: no fixed size
    }
    int sum = 0;
    size_t best = 0;
    for (size_t i = 0; i &lt; v.size(); i++) {
        sum += v[i].marks;
        if (v[i].marks &gt; v[best].marks) best = i;
    }
    cout &lt;&lt; "Students: " &lt;&lt; v.size() &lt;&lt; endl;
    cout &lt;&lt; "Average: " &lt;&lt; (double)sum / v.size() &lt;&lt; endl;
    cout &lt;&lt; "Topper: " &lt;&lt; v[best].name &lt;&lt; " (" &lt;&lt; v[best].marks &lt;&lt; ")" &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>4
Anu 78
Ravi 91
Meena 85
Kiran 66</code></pre>
<pre><code>Students: 4
Average: 80
Topper: Ravi (91)</code></pre>
<p>Check: (78 + 91 + 85 + 66) / 4 = 320 / 4 = 80.</p>`},
    {q: 'Predict the output: vector&lt;int&gt; v(3, 5); v.push_back(8); v[0] = 1; v.insert(v.end() - 1, 2); v.erase(v.begin() + 1); v.pop_back(); then print the elements, the size and front() + back().', m: 4, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v(3, 5);             // 5 5 5
    v.push_back(8);                  // 5 5 5 8
    v[0] = 1;                        // 1 5 5 8
    v.insert(v.end() - 1, 2);        // 1 5 5 2 8
    v.erase(v.begin() + 1);          // 1 5 2 8
    v.pop_back();                    // 1 5 2
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; "| " &lt;&lt; v.size() &lt;&lt; " " &lt;&lt; v.front() + v.back() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>1 5 2 | 3 3</code></pre>
<p>5 5 5, then 5 5 5 8, then 1 5 5 8, insert before the last: 1 5 5 2 8, erase index 1: 1 5 2 8, pop_back: 1 5 2. Size 3, 1 + 2 = 3.</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm5-6',
  mod: 5,
  title: 'set, multiset, map and multimap',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Associative containers keep their elements sorted by key automatically, so searching is fast (O(log n)). A set stores unique keys; a map stores key-value pairs. Your slides list set, multiset, map and multimap as the <b>associative containers</b>.</p>

<h2>1. set and multiset</h2>
<div class="box def"><p class="t">Definition</p>
<p>A <b>set</b> (<code>#include &lt;set&gt;</code>) is an associative container that stores <b>unique</b> elements in <b>sorted (ascending) order</b>. Internally it is a balanced binary search tree (a red-black tree in g++). A <b>multiset</b> is the same but allows duplicates.</p></div>
<div class="box formula"><p class="t">Member functions to memorise</p>
<ul>
<li><code>insert(x)</code> returns a pair: <code>.second</code> is true if x was added, false if it was already present.</li>
<li><code>find(x)</code> returns an iterator (or end() if absent); <code>count(x)</code> is 0 or 1 (any number for multiset); <code>erase(x)</code> removes it.</li>
<li><code>lower_bound(x)</code>: first element not less than x; <code>upper_bound(x)</code>: first element greater than x.</li>
<li><code>begin()</code> is the smallest, <code>rbegin()</code> the largest. <code>size()</code>, <code>empty()</code>, <code>clear()</code>.</li>
<li>Elements cannot be modified in place (that would break the order); erase and insert instead.</li>
<li>insert, find, erase: O(log n). No indexing, no push_back.</li>
</ul></div>

<svg viewBox="0 0 520 200" class="fig" role="img" aria-label="A set of 10, 20, 30, 40, 50 stored as a balanced binary search tree with 30 at the root, 20 and 40 as children, 10 under 20 and 50 under 40. Smaller values go left, larger go right. An in-order walk, which is what ++ on a set iterator does, visits 10 20 30 40 50 in sorted order">
<g class="s-gray" stroke-width="1.5" fill="none"><line x1="150" y1="40" x2="95" y2="88"/><line x1="150" y1="40" x2="205" y2="88"/><line x1="95" y1="106" x2="55" y2="152"/><line x1="205" y1="106" x2="245" y2="152"/></g>
<circle cx="150" cy="30" r="18" class="s-acc f-acc" stroke-width="2"/><text x="150" y="35" text-anchor="middle" font-size="13" class="t-acc">30</text>
<circle cx="95" cy="98" r="18" class="s-blue f-blue" stroke-width="2"/><text x="95" y="103" text-anchor="middle" font-size="13" class="t-blue">20</text>
<circle cx="205" cy="98" r="18" class="s-blue f-blue" stroke-width="2"/><text x="205" y="103" text-anchor="middle" font-size="13" class="t-blue">40</text>
<circle cx="55" cy="162" r="18" class="s-green f-green" stroke-width="2"/><text x="55" y="167" text-anchor="middle" font-size="13" class="t-green">10</text>
<circle cx="245" cy="162" r="18" class="s-green f-green" stroke-width="2"/><text x="245" y="167" text-anchor="middle" font-size="13" class="t-green">50</text>
<text x="20" y="60" font-size="11" class="t-mute">smaller: left</text><text x="215" y="60" font-size="11" class="t-mute">larger: right</text>
<rect x="300" y="20" width="210" height="160" rx="8" class="s-purple f-purple" stroke-width="1.5"/>
<text x="315" y="42" font-size="12" class="t-purple">for (int x : s) / ++it</text>
<text x="315" y="60" font-size="12" class="t-purple">walks the tree in order:</text>
<g font-size="13" class="t-green"><text x="315" y="86">10</text><text x="350" y="86">20</text><text x="385" y="86">30</text><text x="420" y="86">40</text><text x="455" y="86">50</text></g>
<text x="315" y="112" font-size="11" class="t-mute">find / insert / erase follow one</text>
<text x="315" y="128" font-size="11" class="t-mute">root-to-leaf path: about log2(n)</text>
<text x="315" y="144" font-size="11" class="t-mute">steps, so O(log n).</text>
<text x="315" y="166" font-size="11" class="t-red">insert(30) again: not added</text>
</svg>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Build a set from {40, 10, 30, 10, 20, 40, 50} and try insert, count, find, erase and lower_bound. Compare with a multiset.</p>
<p class="sol">Solution</p>
<ol><li>Duplicates are dropped and the rest sorted: 10 20 30 40 50 (size 5).</li>
<li>insert(25) is new: added. insert(30) already exists: not added.</li>
<li>After erase(10): 20 25 30 40 50; smallest 20, largest 50 (via rbegin). lower_bound(26) is 30.</li>
<li>The multiset keeps all 7 values sorted; 40 appears twice.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;set&gt;
using namespace std;

int main() {
    int a[] = {40, 10, 30, 10, 20, 40, 50};
    set&lt;int&gt; s(a, a + 7);              // duplicates dropped, kept sorted
    for (int x : s) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; "| size " &lt;&lt; s.size() &lt;&lt; endl;

    auto r = s.insert(25);             // returns pair&lt;iterator, bool&gt;
    cout &lt;&lt; "insert 25: " &lt;&lt; (r.second ? "added" : "already there") &lt;&lt; endl;
    r = s.insert(30);
    cout &lt;&lt; "insert 30: " &lt;&lt; (r.second ? "added" : "already there") &lt;&lt; endl;

    cout &lt;&lt; "count(20) = " &lt;&lt; s.count(20) &lt;&lt; ", count(35) = " &lt;&lt; s.count(35) &lt;&lt; endl;
    if (s.find(50) != s.end()) cout &lt;&lt; "50 found" &lt;&lt; endl;
    s.erase(10);
    cout &lt;&lt; "after erase(10): ";
    for (int x : s) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
    cout &lt;&lt; "smallest " &lt;&lt; *s.begin() &lt;&lt; ", largest " &lt;&lt; *s.rbegin() &lt;&lt; endl;
    cout &lt;&lt; "first element &gt;= 26: " &lt;&lt; *s.lower_bound(26) &lt;&lt; endl;

    multiset&lt;int&gt; ms(a, a + 7);        // keeps duplicates, still sorted
    cout &lt;&lt; "multiset: ";
    for (int x : ms) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; "| count(40) = " &lt;&lt; ms.count(40) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>10 20 30 40 50 | size 5
insert 25: added
insert 30: already there
count(20) = 1, count(35) = 0
50 found
after erase(10): 20 25 30 40 50 
smallest 20, largest 50
first element &gt;= 26: 30
multiset: 10 10 20 30 40 40 50 | count(40) = 2</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 2 (ordering rules)</p>
<p class="q">Make a set that sorts in descending order, a set of names, and a set of vowels with a repeat.</p>
<p class="sol">Solution</p>
<ol><li><code>set&lt;int, greater&lt;int&gt;&gt;</code> uses &gt; instead of &lt;: 91 88 72 65 (the second 91 is dropped).</li>
<li>Strings compare by character codes, and capital letters (65-90) come before small letters (97-122): Anu, Kumar, bala, ravi.</li>
<li>The repeated 'a' is ignored: 5 vowels.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;set&gt;
#include &lt;string&gt;
#include &lt;functional&gt;     // greater
using namespace std;

int main() {
    set&lt;int, greater&lt;int&gt;&gt; marks = {72, 91, 65, 91, 88};   // descending order
    cout &lt;&lt; "Marks high to low:";
    for (int m : marks) cout &lt;&lt; " " &lt;&lt; m;
    cout &lt;&lt; endl;

    set&lt;string&gt; names = {"ravi", "Anu", "bala", "Kumar"};
    cout &lt;&lt; "Names:";
    for (const string &amp;n : names) cout &lt;&lt; " " &lt;&lt; n;           // capitals sort first
    cout &lt;&lt; endl;

    set&lt;char&gt; vowels = {'u', 'e', 'a', 'o', 'i', 'a'};
    cout &lt;&lt; "Vowels:";
    for (char c : vowels) cout &lt;&lt; " " &lt;&lt; c;
    cout &lt;&lt; " (" &lt;&lt; vowels.size() &lt;&lt; ")" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Marks high to low: 91 88 72 65
Names: Anu Kumar bala ravi
Vowels: a e i o u (5)</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026 (Q8, 10 marks)</p><p>"Explain the different Standard Template Library (STL) containers in C++ such as list and set. Discuss their characteristics. Also explain how iterators are used to traverse these containers and illustrate it with suitable examples."</p></div>
<div class="wex"><p class="lab">Worked example 3 (FAT D1 April 2026, Q8: list vs set with iterators)</p>
<p class="q">Store visited places in a list, build a set from it, and traverse both with iterators.</p>
<p class="sol">Solution</p>
<ol><li>The list keeps all 6 entries in insertion order, including the repeated Canteen; push_front and push_back work at both ends.</li>
<li>The set built from the list's range keeps 5 unique names, sorted.</li>
<li>Both have bidirectional iterators: ++ forward, rbegin()/rend() backward. Neither supports [i] or it + 2.</li>
<li>find on a set is O(log n); on a list you would need std::find, O(n).</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;list&gt;
#include &lt;set&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    // list: keeps insertion order, allows duplicates, insert anywhere
    list&lt;string&gt; visits = {"Library", "Canteen", "Lab", "Canteen"};
    visits.push_front("Gate");
    visits.push_back("Hostel");

    cout &lt;&lt; "list (insertion order):" &lt;&lt; endl;
    for (list&lt;string&gt;::iterator it = visits.begin(); it != visits.end(); ++it)
        cout &lt;&lt; "  " &lt;&lt; *it &lt;&lt; endl;

    // set: sorted, unique; built from the same data
    set&lt;string&gt; places(visits.begin(), visits.end());
    cout &lt;&lt; "set (sorted, no duplicates):" &lt;&lt; endl;
    for (set&lt;string&gt;::iterator it = places.begin(); it != places.end(); ++it)
        cout &lt;&lt; "  " &lt;&lt; *it &lt;&lt; endl;

    cout &lt;&lt; "list size " &lt;&lt; visits.size() &lt;&lt; ", set size " &lt;&lt; places.size() &lt;&lt; endl;

    // traversing backwards works for both (bidirectional iterators)
    cout &lt;&lt; "set in reverse:";
    for (auto it = places.rbegin(); it != places.rend(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl;

    // searching
    cout &lt;&lt; "Lab in set? " &lt;&lt; (places.find("Lab") != places.end() ? "yes" : "no") &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>list (insertion order):
  Gate
  Library
  Canteen
  Lab
  Canteen
  Hostel
set (sorted, no duplicates):
  Canteen
  Gate
  Hostel
  Lab
  Library
list size 6, set size 5
set in reverse: Library Lab Hostel Gate Canteen
Lab in set? yes</code></pre>
<p class="ans">Answer: as shown.</p></div>
<div class="tw"><table>
<tr><th class="l">Characteristic</th><th class="l">list</th><th class="l">set</th></tr>
<tr><td class="l">Category</td><td class="l b">sequence container</td><td class="l p">associative container</td></tr>
<tr><td class="l">Order</td><td class="l">insertion order</td><td class="l">always sorted</td></tr>
<tr><td class="l">Duplicates</td><td class="l g">allowed</td><td class="l r">not allowed (multiset allows)</td></tr>
<tr><td class="l">Implementation</td><td class="l">doubly linked list</td><td class="l">balanced BST (red-black tree)</td></tr>
<tr><td class="l">Insert</td><td class="l">anywhere, O(1) with iterator</td><td class="l">insert(x) finds the place, O(log n)</td></tr>
<tr><td class="l">Search</td><td class="l r">O(n)</td><td class="l g">O(log n)</td></tr>
<tr><td class="l">Modify element</td><td class="l g">*it = x allowed</td><td class="l r">read-only</td></tr>
<tr><td class="l">Iterator</td><td class="l">bidirectional</td><td class="l">bidirectional</td></tr>
</table></div>

<h2>2. map and multimap</h2>
<div class="box def"><p class="t">Definition</p><p>A <b>map&lt;Key, Value&gt;</b> (<code>#include &lt;map&gt;</code>) stores key-value pairs with <b>unique keys</b>, sorted by key. Each element is a <code>pair&lt;const Key, Value&gt;</code>: <code>it-&gt;first</code> is the key, <code>it-&gt;second</code> the value. A <b>multimap</b> allows repeated keys.</p></div>
<div class="box formula"><p class="t">map rules to memorise</p>
<ul>
<li><code>m[key]</code> returns the value for key; if the key is <b>missing it is inserted</b> with a default value (0 for numbers, "" for strings). So m[w]++ is the standard counting idiom.</li>
<li><code>m.at(key)</code> throws out_of_range if missing; <code>m.find(key)</code> and <code>m.count(key)</code> look up without inserting.</li>
<li><code>insert({k, v})</code> or <code>insert(make_pair(k, v))</code> does nothing if k already exists; <code>m[k] = v</code> overwrites.</li>
<li>A <b>multimap</b> has no [] operator; use <code>insert</code>, <code>count(k)</code> and <code>equal_range(k)</code>.</li>
</ul></div>

<svg viewBox="0 0 520 190" class="fig" role="img" aria-label="Memory layout of map of string to int after counting words: a tree of nodes, each holding a key and a value: cat 1 at the root, bird 1 and the 3 as children, and 2 under bird, dog 1 under the. Iterating goes and, bird, cat, dog, the">
<g class="s-gray" stroke-width="1.5" fill="none"><line x1="190" y1="44" x2="110" y2="86"/><line x1="190" y1="44" x2="290" y2="86"/><line x1="110" y1="114" x2="60" y2="146"/><line x1="290" y1="114" x2="240" y2="146"/></g>
<g stroke-width="2">
<rect x="150" y="16" width="80" height="28" rx="5" class="s-acc f-acc"/><rect x="70" y="86" width="80" height="28" rx="5" class="s-blue f-blue"/><rect x="250" y="86" width="80" height="28" rx="5" class="s-blue f-blue"/><rect x="20" y="146" width="80" height="28" rx="5" class="s-green f-green"/><rect x="200" y="146" width="80" height="28" rx="5" class="s-green f-green"/>
</g>
<g stroke-width="1" opacity="0.7"><line x1="200" y1="16" x2="200" y2="44" class="s-acc"/><line x1="120" y1="86" x2="120" y2="114" class="s-blue"/><line x1="300" y1="86" x2="300" y2="114" class="s-blue"/><line x1="70" y1="146" x2="70" y2="174" class="s-green"/><line x1="250" y1="146" x2="250" y2="174" class="s-green"/></g>
<g font-size="12" text-anchor="middle">
<text x="175" y="35" class="t-acc">cat</text><text x="215" y="35" class="t-acc">1</text>
<text x="95" y="105" class="t-blue">bird</text><text x="135" y="105" class="t-blue">1</text>
<text x="275" y="105" class="t-blue">the</text><text x="315" y="105" class="t-blue">3</text>
<text x="45" y="165" class="t-green">and</text><text x="85" y="165" class="t-green">2</text>
<text x="225" y="165" class="t-green">dog</text><text x="265" y="165" class="t-green">1</text></g>
<text x="250" y="12" font-size="10" class="t-mute">first | second</text>
<rect x="350" y="30" width="160" height="130" rx="8" class="s-purple f-purple" stroke-width="1.5"/>
<text x="362" y="52" font-size="12" class="t-purple">each node is a</text>
<text x="362" y="68" font-size="12" class="t-purple">pair&lt;const string, int&gt;</text>
<text x="362" y="92" font-size="11" class="t-mute">sorted by key only:</text>
<text x="362" y="110" font-size="11" class="t-green">and bird cat dog the</text>
<text x="362" y="134" font-size="11" class="t-mute">key is const: you can</text>
<text x="362" y="150" font-size="11" class="t-mute">change second, not first</text>
</svg>

<div class="wex"><p class="lab">Worked example 4 (word frequency)</p>
<p class="q">Count how many times each word appears in "the cat and the dog and the bird".</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
#include &lt;string&gt;
#include &lt;sstream&gt;
using namespace std;

int main() {
    string text = "the cat and the dog and the bird";
    map&lt;string, int&gt; freq;                       // key: word, value: count
    stringstream ss(text);
    string w;
    while (ss &gt;&gt; w) freq[w]++;                   // [] creates the key with 0 if missing

    for (const auto &amp;p : freq)                   // iterates in sorted key order
        cout &lt;&lt; p.first &lt;&lt; " : " &lt;&lt; p.second &lt;&lt; endl;
    cout &lt;&lt; "distinct words = " &lt;&lt; freq.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><b>Step 1.</b> "the": not in the map, so <code>freq["the"]</code> creates it with 0, then ++ makes 1. Map: {the:1}.</div>
<div class="st"><b>Step 2.</b> "cat" and "and" are new: {and:1, cat:1, the:1} (always kept sorted by key).</div>
<div class="st"><b>Step 3.</b> "the" again: exists, ++ gives the:2. "dog" new: {and:1, cat:1, dog:1, the:2}.</div>
<div class="st"><b>Step 4.</b> "and" again: and:2. "the" again: the:3. "bird" new: bird:1.</div>
<div class="st"><b>Step 5.</b> Printing iterates in key order: and 2, bird 1, cat 1, dog 1, the 3. size() = 5 distinct words.</div>
</div>
<pre><code>and : 2
bird : 1
cat : 1
dog : 1
the : 3
distinct words = 5</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 5 (phone book; [] vs find)</p>
<p class="q">Insert entries three ways, look up with find, erase, then see what book["Canteen"] does.</p>
<p class="sol">Solution</p>
<ol><li>book["Library"] = ... on an existing key overwrites it: 0416-311.</li>
<li>find("Canteen") does not insert: "not found", 3 entries.</li>
<li>Erasing "Hostel office" leaves 2 entries, listed in key order (H before L).</li>
<li>book["Canteen"] silently inserts Canteen with an empty string (size 0), so the count goes back up to 3.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    map&lt;string, string&gt; book;
    book["Hostel office"] = "0416-200";          // insert with []
    book.insert({"Library", "0416-310"});        // insert a pair
    book.insert(make_pair("Health centre", "0416-108"));
    book["Library"] = "0416-311";                // [] on an existing key: overwrite

    string queries[] = {"Library", "Canteen"};
    for (const string &amp;q : queries) {
        auto it = book.find(q);                  // find does NOT insert
        if (it != book.end()) cout &lt;&lt; q &lt;&lt; ": " &lt;&lt; it-&gt;second &lt;&lt; endl;
        else cout &lt;&lt; q &lt;&lt; ": not found" &lt;&lt; endl;
    }
    cout &lt;&lt; "Entries: " &lt;&lt; book.size() &lt;&lt; endl;
    book.erase("Hostel office");
    for (auto it = book.begin(); it != book.end(); ++it)
        cout &lt;&lt; it-&gt;first &lt;&lt; " =&gt; " &lt;&lt; it-&gt;second &lt;&lt; endl;

    cout &lt;&lt; "count(Canteen) = " &lt;&lt; book.count("Canteen") &lt;&lt; endl;
    cout &lt;&lt; book["Canteen"].size() &lt;&lt; " &lt;- size of the empty value [] just created" &lt;&lt; endl;
    cout &lt;&lt; "Entries now: " &lt;&lt; book.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Library: 0416-311
Canteen: not found
Entries: 3
Health centre =&gt; 0416-108
Library =&gt; 0416-311
count(Canteen) = 0
0 &lt;- size of the empty value [] just created
Entries now: 3</code></pre>
<p class="ans">Answer: as shown. Use find or count when you only want to check.</p></div>

<div class="wex"><p class="lab">Worked example 6 (student records in a map)</p>
<p class="q">Registration number as key, name and CGPA as value: display, update, delete, find the topper.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    map&lt;int, pair&lt;string, double&gt;&gt; db;           // reg no -&gt; (name, CGPA)
    db[2101] = {"Arjun", 8.4};
    db[2087] = {"Bhavya", 9.2};
    db[2150] = {"Charan", 7.6};
    db[2033] = {"Diya", 8.9};

    cout &lt;&lt; "All students (sorted by reg no):" &lt;&lt; endl;
    for (const auto &amp;e : db)
        cout &lt;&lt; e.first &lt;&lt; " " &lt;&lt; e.second.first &lt;&lt; " " &lt;&lt; e.second.second &lt;&lt; endl;

    int key = 2150;
    auto it = db.find(key);
    if (it != db.end()) {
        it-&gt;second.second = 7.9;                 // update CGPA in place
        cout &lt;&lt; "Updated " &lt;&lt; key &lt;&lt; ": " &lt;&lt; it-&gt;second.first &lt;&lt; " " &lt;&lt; it-&gt;second.second &lt;&lt; endl;
    }
    db.erase(2087);

    auto best = db.begin();
    for (auto i = db.begin(); i != db.end(); ++i)
        if (i-&gt;second.second &gt; best-&gt;second.second) best = i;
    cout &lt;&lt; "Topper now: " &lt;&lt; best-&gt;second.first &lt;&lt; " (" &lt;&lt; best-&gt;second.second &lt;&lt; ")" &lt;&lt; endl;
    cout &lt;&lt; "Total students: " &lt;&lt; db.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>All students (sorted by reg no):
2033 Diya 8.9
2087 Bhavya 9.2
2101 Arjun 8.4
2150 Charan 7.6
Updated 2150: Charan 7.9
Topper now: Diya (8.9)
Total students: 3</code></pre>
<p class="ans">Answer: Bhavya (9.2) was erased before the topper was computed, so Diya (8.9) is the topper.</p></div>

<div class="wex"><p class="lab">Worked example 7 (multimap)</p>
<p class="q">Store several marks per student and list Asha's marks.</p>
<p class="sol">Solution</p>
<ol><li>Keys may repeat; elements with equal keys stay in insertion order.</li>
<li>equal_range("Asha") gives the iterator range of all Asha entries: 78 92 81.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    multimap&lt;string, int&gt; marks;                 // a key may appear many times
    marks.insert({"Asha", 78});
    marks.insert({"Ravi", 65});
    marks.insert({"Asha", 92});
    marks.insert({"Ravi", 88});
    marks.insert({"Asha", 81});

    cout &lt;&lt; "Asha has " &lt;&lt; marks.count("Asha") &lt;&lt; " entries: ";
    auto range = marks.equal_range("Asha");      // all entries with key Asha
    for (auto it = range.first; it != range.second; ++it) cout &lt;&lt; it-&gt;second &lt;&lt; " ";
    cout &lt;&lt; endl;
    for (const auto &amp;p : marks) cout &lt;&lt; p.first &lt;&lt; "=" &lt;&lt; p.second &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Asha has 3 entries: 78 92 81 
Asha=78 Asha=92 Asha=81 Ravi=65 Ravi=88 </code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: how big is the map?</button><div hidden>
<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    map&lt;string, int&gt; m;
    m["b"] = 2;
    m["a"] = 1;
    m.insert({"b", 20});          // key b exists: nothing happens
    m["c"];                       // creates c with value 0
    if (m["d"] == 0)              // creates d too!
        cout &lt;&lt; "d is zero" &lt;&lt; endl;
    m["a"] += 5;
    for (auto &amp;p : m) cout &lt;&lt; p.first &lt;&lt; "=" &lt;&lt; p.second &lt;&lt; " ";
    cout &lt;&lt; "| size " &lt;&lt; m.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<p>insert does not overwrite b. <code>m["c"];</code> and the test <code>m["d"] == 0</code> both <b>create</b> keys with value 0. a becomes 1 + 5 = 6. Four keys, printed in order.</p>
<pre><code>d is zero
a=6 b=2 c=0 d=0 | size 4</code></pre>
</div></div>

<div class="tool"><p class="tt">STL container chooser <span>answer four questions</span></p>
<div class="row"><label>Store <select data-x="what"><option value="val">single values</option><option value="kv">key and value pairs</option></select></label>
<label>Duplicates <select data-x="dup"><option value="no">not allowed</option><option value="yes">allowed</option></select></label></div>
<div class="row"><label>Must stay sorted <select data-x="sorted"><option value="no">no</option><option value="yes">yes</option></select></label>
<label>Main operation <select data-x="op"><option value="end">add at the end and loop over all</option><option value="index">access by position (index)</option><option value="mid">insert or delete at the front or middle</option><option value="search">search for a value or key</option></select></label></div>
<div class="out" data-x="res"></div>
</div>

<h2>3. Choosing a container</h2>
<div class="tw"><table>
<tr><th class="l">Container</th><th class="l">Ordered?</th><th class="l">Duplicates</th><th class="l">Access</th><th class="l">Insert / erase</th><th class="l">Search</th></tr>
<tr><td class="l">vector</td><td class="l">insertion order</td><td class="l g">yes</td><td class="l g">[i] O(1)</td><td class="l y">end O(1), middle O(n)</td><td class="l r">O(n) (O(log n) if sorted + binary_search)</td></tr>
<tr><td class="l">list</td><td class="l">insertion order</td><td class="l g">yes</td><td class="l r">sequential only</td><td class="l g">anywhere O(1) with iterator</td><td class="l r">O(n)</td></tr>
<tr><td class="l">set</td><td class="l">sorted</td><td class="l r">no</td><td class="l">by value</td><td class="l">O(log n)</td><td class="l g">O(log n)</td></tr>
<tr><td class="l">multiset</td><td class="l">sorted</td><td class="l g">yes</td><td class="l">by value</td><td class="l">O(log n)</td><td class="l g">O(log n)</td></tr>
<tr><td class="l">map</td><td class="l">sorted by key</td><td class="l r">unique keys</td><td class="l">m[key]</td><td class="l">O(log n)</td><td class="l g">O(log n)</td></tr>
<tr><td class="l">multimap</td><td class="l">sorted by key</td><td class="l g">repeated keys</td><td class="l">equal_range</td><td class="l">O(log n)</td><td class="l g">O(log n)</td></tr>
</table></div>
<div class="box note"><p class="t">Beyond the syllabus</p><p><code>unordered_set</code> and <code>unordered_map</code> (in the slides' list of unordered associative containers) use hash tables: average O(1) lookup but no sorted order. Use them when order does not matter and speed does.</p></div>

<div class="box tip"><p class="t">Exam tip</p>
<ul>
<li>In a map program, always show both <code>it-&gt;first</code> and <code>it-&gt;second</code>, and say that output is in sorted key order.</li>
<li>Mention the [] insertion trap in one line: it earns the "explain" marks.</li>
<li>For "characteristics" questions, use a table (order, duplicates, implementation, complexity, iterator type).</li>
</ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using m[key] just to test for a key: it inserts the key. Use find or count.</li>
<li>Expecting a set to keep insertion order. It sorts.</li>
<li>Trying <code>*it = 5;</code> on a set element (read-only), or changing it-&gt;first in a map (the key is const).</li>
<li>Using [] with a multimap: not available.</li>
<li>Writing it.first instead of it-&gt;first (an iterator behaves like a pointer to the pair).</li>
<li>Thinking insert({k, v}) updates an existing key: it does nothing; use m[k] = v.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">set: order and duplicates?</div><div class="bk">Sorted ascending; duplicates ignored. multiset keeps duplicates.</div></div>
<div class="flip"><div class="fr">What does s.insert(x) return?</div><div class="bk">pair&lt;iterator, bool&gt;; .second is false if x was already there.</div></div>
<div class="flip"><div class="fr">How is a set/map stored?</div><div class="bk">Balanced binary search tree (red-black); in-order traversal gives sorted order.</div></div>
<div class="flip"><div class="fr">m[k] when k is missing</div><div class="bk">Inserts k with a default value (0 or "") and returns it.</div></div>
<div class="flip"><div class="fr">Look up without inserting</div><div class="bk">m.find(k) != m.end(), or m.count(k), or m.at(k) (throws if absent).</div></div>
<div class="flip"><div class="fr">Key and value through an iterator</div><div class="bk">it-&gt;first (key, const) and it-&gt;second (value).</div></div>
<div class="flip"><div class="fr">All values of one key in a multimap</div><div class="bk">equal_range(k) gives [first, last) of that key.</div></div>
<div class="flip"><div class="fr">Search cost in set/map</div><div class="bk">O(log n).</div></div>
</div>
`,
  quiz: [
    {q: "set&lt;int&gt; s = {5, 1, 5, 3}; Printing s gives", o: ["1 3 5 5","5 1 5 3","1 3 5","5 3 1"], a: 2, w: "A set is unique and sorted ascending. Insertion order is not kept, the default order is not descending, and keeping the duplicate 5 needs a multiset."},
    {q: "For a set, s.insert(x).second is false when", o: ["x was already present","the set is full","x is negative","x was added"], a: 0, w: "The bool tells whether insertion happened; a set has no fixed capacity and accepts negatives."},
    {q: "map&lt;string,int&gt; m; cout &lt;&lt; m[\"x\"]; prints", o: ["compile error","garbage","0, and inserts key x","nothing, throws"], a: 2, w: "[] inserts a missing key with a value-initialised value (0). Only at() throws."},
    {q: "Which lookup does NOT insert a missing key in a map?", o: ["m.find(k)","m[k]++","m[k] = 0","m[k]"], a: 0, w: "find and count only look; every use of [] creates the key if absent."},
    {q: "In a map, for an iterator it, the value part is", o: ["it[1]","it.second","it-&gt;second","*it.value"], a: 2, w: "*it is a pair; it-&gt;second (or (*it).second) is its value. it.second is wrong because it is an iterator, not a pair."},
    {q: "Which container allows repeated keys with associated values?", o: ["multimap","vector","map","set"], a: 0, w: "multimap is a map with duplicate keys. map keys are unique; set has no values; vector has no keys."},
    {q: "Searching for a key in a map of n elements takes", o: ["O(n log n)","O(1)","O(log n)","O(n)"], a: 2, w: "It is a balanced binary search tree, so a search follows one root-to-leaf path. O(1) average is unordered_map."},
    {q: "multiset&lt;int&gt; m = {4, 2, 4, 4}; m.count(4) is", o: ["3","4","1","2"], a: 0, w: "Duplicates are kept in a multiset, so all three 4s are counted."},
    {q: "In the slides' classification, which of these is NOT an associative container?", o: ["set","multimap","list","multiset"], a: 2, w: "list is a sequence container; set, multiset, map and multimap are the associative ones."},
    {q: "set&lt;int, greater&lt;int&gt;&gt; s = {3, 9, 1}; printing s gives", o: ["9 3 1","3 9 1","compile error","1 3 9"], a: 0, w: "greater&lt;int&gt; makes the set order by &gt;, i.e. descending."},
    {q: "set&lt;string&gt; s = {\"bala\", \"Anu\", \"ravi\"}; the first element is", o: ["depends on insertion","bala","Anu","ravi"], a: 2, w: "Strings compare by character codes; 'A' (65) is less than 'b' (98) and 'r'."},
    {q: "map m has key b with value 2. After m.insert({\"b\", 20}); m[\"b\"] is", o: ["2","22","the insert throws","20"], a: 0, w: "insert does nothing when the key exists; m[\"b\"] = 20 would overwrite."},
    {q: "Why can you not write *it = 7; for a set iterator it?", o: ["you can; it works","sets store only strings","set elements are read-only, since changing one could break the sorted order","it must be a reverse iterator"], a: 2, w: "Set iterators give const access. Erase the old value and insert the new one instead."},
    {q: "Which pair of containers both give bidirectional iterators and no operator[]?", o: ["list and set","vector and deque","map and vector","vector and list"], a: 0, w: "list and set both use bidirectional iterators and cannot be indexed. vector and deque are random access; map has [] by key."}
  ],
  exam: [
    {q: 'Explain the different Standard Template Library (STL) containers in C++ such as list and set. Discuss their characteristics. Also explain how iterators are used to traverse these containers and illustrate it with suitable examples. (Asked in FAT D1 April 2026, Q8)', m: 10, ans: String.raw`
<p><b>Containers (2 marks):</b> sequence (vector, list, deque), associative (set, multiset, map, multimap), unordered, adaptors.</p>
<p><b>Characteristics (3 marks):</b></p>
<div class="tw"><table><tr><th class="l"></th><th class="l">list</th><th class="l">set</th></tr>
<tr><td class="l">Type</td><td class="l">sequence, doubly linked list</td><td class="l">associative, balanced BST</td></tr>
<tr><td class="l">Order / duplicates</td><td class="l">insertion order, duplicates allowed</td><td class="l">sorted, unique</td></tr>
<tr><td class="l">Insert</td><td class="l">push_front, push_back, insert(it, x): O(1)</td><td class="l">insert(x): O(log n)</td></tr>
<tr><td class="l">Search</td><td class="l">O(n)</td><td class="l">find(x): O(log n)</td></tr></table></div>
<p><b>Iterators (2 marks):</b> begin() gives the first element, end() one past the last; *it reads the element, ++it moves forward, --it backward (both are bidirectional); rbegin()/rend() traverse in reverse.</p>
<p><b>Example (3 marks):</b></p>
<pre><code>#include &lt;iostream&gt;
#include &lt;list&gt;
#include &lt;set&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    // list: keeps insertion order, allows duplicates, insert anywhere
    list&lt;string&gt; visits = {"Library", "Canteen", "Lab", "Canteen"};
    visits.push_front("Gate");
    visits.push_back("Hostel");

    cout &lt;&lt; "list (insertion order):" &lt;&lt; endl;
    for (list&lt;string&gt;::iterator it = visits.begin(); it != visits.end(); ++it)
        cout &lt;&lt; "  " &lt;&lt; *it &lt;&lt; endl;

    // set: sorted, unique; built from the same data
    set&lt;string&gt; places(visits.begin(), visits.end());
    cout &lt;&lt; "set (sorted, no duplicates):" &lt;&lt; endl;
    for (set&lt;string&gt;::iterator it = places.begin(); it != places.end(); ++it)
        cout &lt;&lt; "  " &lt;&lt; *it &lt;&lt; endl;

    cout &lt;&lt; "list size " &lt;&lt; visits.size() &lt;&lt; ", set size " &lt;&lt; places.size() &lt;&lt; endl;

    // traversing backwards works for both (bidirectional iterators)
    cout &lt;&lt; "set in reverse:";
    for (auto it = places.rbegin(); it != places.rend(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl;

    // searching
    cout &lt;&lt; "Lab in set? " &lt;&lt; (places.find("Lab") != places.end() ? "yes" : "no") &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>list (insertion order):
  Gate
  Library
  Canteen
  Lab
  Canteen
  Hostel
set (sorted, no duplicates):
  Canteen
  Gate
  Hostel
  Lab
  Library
list size 6, set size 5
set in reverse: Library Lab Hostel Gate Canteen
Lab in set? yes</code></pre>`},
    {q: 'Write a C++ program using the map container to count the frequency of each character (ignoring spaces) in a line of text read from the keyboard, and use a set to list the characters that occur more than once.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
#include &lt;set&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    string s;
    getline(cin, s);

    map&lt;char, int&gt; freq;
    for (char c : s)
        if (c != ' ') freq[c]++;

    cout &lt;&lt; "Character frequencies:" &lt;&lt; endl;
    for (const auto &amp;p : freq) cout &lt;&lt; p.first &lt;&lt; " " &lt;&lt; p.second &lt;&lt; endl;

    set&lt;char&gt; repeated;
    for (const auto &amp;p : freq) if (p.second &gt; 1) repeated.insert(p.first);
    cout &lt;&lt; "Repeated characters: ";
    for (char c : repeated) cout &lt;&lt; c &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>hello world</code></pre>
<pre><code>Character frequencies:
d 1
e 1
h 1
l 3
o 2
r 1
w 1
Repeated characters: l o </code></pre>
<p>freq[c]++ inserts a new character with count 0 and increments it; the map and the set both iterate in sorted order.</p>`},
    {q: 'Write a program that stores student records (registration number as key, name and CGPA as value) in a map. Display all records in order of registration number, update one CGPA, delete one record, and display the topper.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    map&lt;int, pair&lt;string, double&gt;&gt; db;           // reg no -&gt; (name, CGPA)
    db[2101] = {"Arjun", 8.4};
    db[2087] = {"Bhavya", 9.2};
    db[2150] = {"Charan", 7.6};
    db[2033] = {"Diya", 8.9};

    cout &lt;&lt; "All students (sorted by reg no):" &lt;&lt; endl;
    for (const auto &amp;e : db)
        cout &lt;&lt; e.first &lt;&lt; " " &lt;&lt; e.second.first &lt;&lt; " " &lt;&lt; e.second.second &lt;&lt; endl;

    int key = 2150;
    auto it = db.find(key);
    if (it != db.end()) {
        it-&gt;second.second = 7.9;                 // update CGPA in place
        cout &lt;&lt; "Updated " &lt;&lt; key &lt;&lt; ": " &lt;&lt; it-&gt;second.first &lt;&lt; " " &lt;&lt; it-&gt;second.second &lt;&lt; endl;
    }
    db.erase(2087);

    auto best = db.begin();
    for (auto i = db.begin(); i != db.end(); ++i)
        if (i-&gt;second.second &gt; best-&gt;second.second) best = i;
    cout &lt;&lt; "Topper now: " &lt;&lt; best-&gt;second.first &lt;&lt; " (" &lt;&lt; best-&gt;second.second &lt;&lt; ")" &lt;&lt; endl;
    cout &lt;&lt; "Total students: " &lt;&lt; db.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>All students (sorted by reg no):
2033 Diya 8.9
2087 Bhavya 9.2
2101 Arjun 8.4
2150 Charan 7.6
Updated 2150: Charan 7.9
Topper now: Diya (8.9)
Total students: 3</code></pre>
<p>Bhavya (9.2) was erased before the topper was computed, so Diya (8.9) is the topper.</p>`},
    {q: 'Explain the set and multiset containers with their important member functions. Write a program that removes duplicates from an array using a set and shows insert, find, count, erase and lower_bound.', m: 8, ans: String.raw`
<p><b>Theory:</b> a set stores unique keys in sorted order (balanced BST); insert returns pair&lt;iterator, bool&gt;; find returns end() if absent; count is 0 or 1; erase removes by value; lower_bound(x) is the first element not less than x; elements are read-only; all operations O(log n). A multiset keeps duplicates.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;set&gt;
using namespace std;

int main() {
    int a[] = {40, 10, 30, 10, 20, 40, 50};
    set&lt;int&gt; s(a, a + 7);              // duplicates dropped, kept sorted
    for (int x : s) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; "| size " &lt;&lt; s.size() &lt;&lt; endl;

    auto r = s.insert(25);             // returns pair&lt;iterator, bool&gt;
    cout &lt;&lt; "insert 25: " &lt;&lt; (r.second ? "added" : "already there") &lt;&lt; endl;
    r = s.insert(30);
    cout &lt;&lt; "insert 30: " &lt;&lt; (r.second ? "added" : "already there") &lt;&lt; endl;

    cout &lt;&lt; "count(20) = " &lt;&lt; s.count(20) &lt;&lt; ", count(35) = " &lt;&lt; s.count(35) &lt;&lt; endl;
    if (s.find(50) != s.end()) cout &lt;&lt; "50 found" &lt;&lt; endl;
    s.erase(10);
    cout &lt;&lt; "after erase(10): ";
    for (int x : s) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
    cout &lt;&lt; "smallest " &lt;&lt; *s.begin() &lt;&lt; ", largest " &lt;&lt; *s.rbegin() &lt;&lt; endl;
    cout &lt;&lt; "first element &gt;= 26: " &lt;&lt; *s.lower_bound(26) &lt;&lt; endl;

    multiset&lt;int&gt; ms(a, a + 7);        // keeps duplicates, still sorted
    cout &lt;&lt; "multiset: ";
    for (int x : ms) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; "| count(40) = " &lt;&lt; ms.count(40) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>10 20 30 40 50 | size 5
insert 25: added
insert 30: already there
count(20) = 1, count(35) = 0
50 found
after erase(10): 20 25 30 40 50 
smallest 20, largest 50
first element &gt;= 26: 30
multiset: 10 10 20 30 40 40 50 | count(40) = 2</code></pre>`},
    {q: 'Write a telephone directory program using map that inserts entries, searches for a name, deletes an entry and displays the directory. Explain the difference between using [] and find() for searching.', m: 8, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    map&lt;string, string&gt; book;
    book["Hostel office"] = "0416-200";          // insert with []
    book.insert({"Library", "0416-310"});        // insert a pair
    book.insert(make_pair("Health centre", "0416-108"));
    book["Library"] = "0416-311";                // [] on an existing key: overwrite

    string queries[] = {"Library", "Canteen"};
    for (const string &amp;q : queries) {
        auto it = book.find(q);                  // find does NOT insert
        if (it != book.end()) cout &lt;&lt; q &lt;&lt; ": " &lt;&lt; it-&gt;second &lt;&lt; endl;
        else cout &lt;&lt; q &lt;&lt; ": not found" &lt;&lt; endl;
    }
    cout &lt;&lt; "Entries: " &lt;&lt; book.size() &lt;&lt; endl;
    book.erase("Hostel office");
    for (auto it = book.begin(); it != book.end(); ++it)
        cout &lt;&lt; it-&gt;first &lt;&lt; " =&gt; " &lt;&lt; it-&gt;second &lt;&lt; endl;

    cout &lt;&lt; "count(Canteen) = " &lt;&lt; book.count("Canteen") &lt;&lt; endl;
    cout &lt;&lt; book["Canteen"].size() &lt;&lt; " &lt;- size of the empty value [] just created" &lt;&lt; endl;
    cout &lt;&lt; "Entries now: " &lt;&lt; book.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Library: 0416-311
Canteen: not found
Entries: 3
Health centre =&gt; 0416-108
Library =&gt; 0416-311
count(Canteen) = 0
0 &lt;- size of the empty value [] just created
Entries now: 3</code></pre>
<p>[] inserts the key if it is missing (here Canteen with an empty number, so the size grows back to 3); find() only searches and returns end() if absent. Use find() or count() for lookups.</p>`},
    {q: 'Compare set, multiset, map and multimap (order, duplicates, element type, access, complexity).', m: 5, ans: String.raw`
<div class="tw"><table><tr><th class="l"></th><th class="l">set</th><th class="l">multiset</th><th class="l">map</th><th class="l">multimap</th></tr>
<tr><td class="l">Element</td><td class="l">key</td><td class="l">key</td><td class="l">pair key-value</td><td class="l">pair key-value</td></tr>
<tr><td class="l">Duplicates</td><td class="l r">no</td><td class="l g">yes</td><td class="l r">unique keys</td><td class="l g">repeated keys</td></tr>
<tr><td class="l">Order</td><td class="l" colspan="4">all sorted by key (balanced BST)</td></tr>
<tr><td class="l">Access</td><td class="l">find</td><td class="l">find, count, equal_range</td><td class="l">m[k], at, find</td><td class="l">equal_range, no []</td></tr>
<tr><td class="l">Insert/find/erase</td><td class="l" colspan="4">O(log n)</td></tr></table></div>`},
    {q: 'Predict the output: map&lt;string,int&gt; m; m["b"] = 2; m["a"] = 1; m.insert({"b", 20}); m["c"]; if (m["d"] == 0) cout &lt;&lt; "d is zero"; m["a"] += 5; then print every pair and the size.', m: 4, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    map&lt;string, int&gt; m;
    m["b"] = 2;
    m["a"] = 1;
    m.insert({"b", 20});          // key b exists: nothing happens
    m["c"];                       // creates c with value 0
    if (m["d"] == 0)              // creates d too!
        cout &lt;&lt; "d is zero" &lt;&lt; endl;
    m["a"] += 5;
    for (auto &amp;p : m) cout &lt;&lt; p.first &lt;&lt; "=" &lt;&lt; p.second &lt;&lt; " ";
    cout &lt;&lt; "| size " &lt;&lt; m.size() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>d is zero
a=6 b=2 c=0 d=0 | size 4</code></pre>
<p>insert keeps b = 2; m["c"] and the test m["d"] each create a key with 0; a = 6; four pairs in key order.</p>`}
  ],
  init: function (root) {
    var q = function (x) { return root.querySelector('[data-x=' + x + ']'); };
    var what = q('what'), dup = q('dup'), sorted = q('sorted'), op = q('op'), res = q('res');
    var info = {
      vector: ['vector<T> v;', 'Contiguous dynamic array: v[i] is O(1), push_back is O(1), insert/erase in the middle is O(n).'],
      list: ['list<T> l;', 'Doubly linked list: insert/erase anywhere is O(1) with an iterator, but no indexing.'],
      set: ['set<T> s;', 'Unique values kept sorted; insert, find, erase in O(log n).'],
      multiset: ['multiset<T> s;', 'Sorted values, duplicates kept; count(x) tells how many.'],
      map: ['map<K, V> m;', 'Unique keys sorted, each with a value; m[k], find(k) in O(log n).'],
      multimap: ['multimap<K, V> m;', 'Sorted keys that may repeat; use equal_range(k) to get all values for a key.']
    };
    function upd() {
      var c, why = [];
      if (what.value === 'kv') {
        c = dup.value === 'yes' ? 'multimap' : 'map';
        why.push('You store a value for each key.');
        if (sorted.value === 'no') why.push('Order not needed: unordered_' + c + ' (hash table) is also fine and gives O(1) average lookups.');
      } else if (sorted.value === 'yes' || op.value === 'search') {
        c = dup.value === 'yes' ? 'multiset' : 'set';
        why.push(sorted.value === 'yes' ? 'Values must stay sorted automatically.' : 'Fast search by value is the main need.');
        if (sorted.value === 'no') why.push('Order not needed: unordered_' + c + ' is also fine.');
      } else if (op.value === 'mid') {
        c = 'list';
        why.push('Frequent insertion and deletion away from the end.');
      } else {
        c = 'vector';
        why.push(op.value === 'index' ? 'Access by position needs random access.' : 'Appending and looping is what vector does best.');
      }
      if (dup.value === 'no' && (c === 'vector' || c === 'list')) why.push('vector and list do not prevent duplicates by themselves; check before inserting, or use a set if order does not matter.');
      res.textContent = 'Use: ' + c + '\nDeclaration: ' + info[c][0] + '\n' + info[c][1] + '\n' + why.join('\n');
      res.style.whiteSpace = 'pre-wrap';
    }
    [what, dup, sorted, op].forEach(function (e) { e.addEventListener('change', upd); });
    upd();
  }
});

COURSE.lessons.push({
  id: 'm5-7',
  mod: 5,
  title: 'Iterators and STL algorithms',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Iterators let one algorithm work on any container. With a dozen functions from &lt;algorithm&gt; and &lt;numeric&gt; you can sort, search, count, sum and transform data in one line each. Your syllabus calls this "iterators for traversing containers - application of standard STL algorithms".</p>

<h2>1. Iterators</h2>
<div class="box def"><p class="t">Definition</p><p>An <b>iterator</b> is an object that points to an element of a container and can move to the next one. It behaves like a pointer: <code>*it</code> reads the element, <code>++it</code> moves to the next, <code>it-&gt;member</code> reaches a member of the element. Every container provides <code>begin()</code> and <code>end()</code>.</p></div>
<div class="box formula"><p class="t">Rules to memorise</p>
<ul>
<li><code>c.begin()</code> is the first element; <code>c.end()</code> is <b>one past the last</b>. A range [begin, end) is half-open, so an empty container has begin() == end().</li>
<li><code>rbegin()</code>/<code>rend()</code>: reverse iterators. <code>cbegin()</code>/<code>cend()</code> or <code>const_iterator</code>: read-only.</li>
<li>Declaring: <code>vector&lt;int&gt;::iterator it = v.begin();</code> or simply <code>auto it = v.begin();</code></li>
<li>Standard loop: <code>for (it = c.begin(); it != c.end(); ++it) cout &lt;&lt; *it;</code></li>
</ul></div>

<svg viewBox="0 0 520 150" class="fig" role="img" aria-label="Half-open range: a vector of 10 20 30 40 50; begin points to 10, end points to the empty slot after 50; rbegin points to 50 and rend points before 10. The loop runs while it is not equal to end">
<defs>
<marker id="m5g1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-green"/></marker>
<marker id="m5g2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-red"/></marker>
<marker id="m5g3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-purple"/></marker>
</defs>
<rect x="40" y="55" width="70" height="36" class="s-blue f-blue" stroke-width="1.5"/><rect x="110" y="55" width="70" height="36" class="s-blue f-blue" stroke-width="1.5"/><rect x="180" y="55" width="70" height="36" class="s-blue f-blue" stroke-width="1.5"/><rect x="250" y="55" width="70" height="36" class="s-blue f-blue" stroke-width="1.5"/><rect x="320" y="55" width="70" height="36" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="390" y="55" width="70" height="36" class="s-gray f-bg" stroke-width="1.5" stroke-dasharray="4 3"/>
<g font-size="13" text-anchor="middle" class="t-blue"><text x="75" y="78">10</text><text x="145" y="78">20</text><text x="215" y="78">30</text><text x="285" y="78">40</text><text x="355" y="78">50</text></g>
<text x="425" y="78" text-anchor="middle" font-size="11" class="t-mute">(none)</text>
<path d="M75,22 L75,52" class="s-green" stroke-width="2" fill="none" marker-end="url(#m5g1)"/><text x="75" y="16" text-anchor="middle" font-size="12" class="t-green">begin()</text>
<path d="M425,22 L425,52" class="s-red" stroke-width="2" fill="none" marker-end="url(#m5g2)"/><text x="425" y="16" text-anchor="middle" font-size="12" class="t-red">end()</text>
<path d="M355,124 L355,94" class="s-purple" stroke-width="2" fill="none" marker-end="url(#m5g3)"/><text x="355" y="140" text-anchor="middle" font-size="12" class="t-purple">rbegin()</text>
<path d="M18,124 L18,94" class="s-purple" stroke-width="2" fill="none" marker-end="url(#m5g3)"/><text x="30" y="140" text-anchor="middle" font-size="12" class="t-purple">rend()</text>
<text x="150" y="122" font-size="11" class="t-mute">[begin, end): end is never dereferenced</text>
<text x="470" y="30" font-size="11" class="t-red">one past</text><text x="470" y="44" font-size="11" class="t-red">the last</text>
</svg>

<h3>Iterator categories</h3>
<div class="tw"><table>
<tr><th class="l">Category</th><th class="l">Can do</th><th class="l">Provided by</th></tr>
<tr><td class="l">Input</td><td class="l">read, ++ (single pass)</td><td class="l">istream_iterator</td></tr>
<tr><td class="l">Output</td><td class="l">write, ++ (single pass)</td><td class="l">ostream_iterator, back_inserter</td></tr>
<tr><td class="l">Forward</td><td class="l">read/write, ++, multi-pass</td><td class="l">forward_list, unordered containers</td></tr>
<tr class="hl"><td class="l">Bidirectional</td><td class="l">forward + --</td><td class="l p">list, set, multiset, map, multimap</td></tr>
<tr class="hl"><td class="l">Random access</td><td class="l">bidirectional + it + n, it - n, it[n], it2 - it1, &lt; and &gt;</td><td class="l b">vector, deque, arrays (pointers)</td></tr>
</table></div>
<svg viewBox="0 0 520 170" class="fig" role="img" aria-label="Nested boxes: random access iterators are also bidirectional, which are also forward, which are also input iterators. Containers: vector and deque give random access; list, set and map give bidirectional; forward_list gives forward">
<rect x="10" y="10" width="500" height="150" rx="10" class="s-gray f-gray" stroke-width="1.5"/>
<text x="22" y="30" font-size="12" class="t-mute">input / output: one pass (stream iterators)</text>
<rect x="30" y="40" width="460" height="110" rx="10" class="s-teal f-teal" stroke-width="1.5"/>
<text x="42" y="58" font-size="12" class="t-teal">forward: ++, many passes (forward_list, unordered_set/map)</text>
<rect x="50" y="68" width="420" height="74" rx="10" class="s-purple f-purple" stroke-width="1.5"/>
<text x="62" y="86" font-size="12" class="t-purple">bidirectional: ++ and -- (list, set, map, multiset, multimap)</text>
<rect x="70" y="96" width="380" height="38" rx="10" class="s-blue f-blue" stroke-width="2"/>
<text x="82" y="114" font-size="12" class="t-blue">random access: it + n, it[n], it2 - it1</text>
<text x="82" y="128" font-size="11" class="t-blue">vector, deque, arrays: needed by sort, binary_search</text>
</svg>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Show what a random-access iterator can do that a bidirectional one cannot.</p>
<p class="sol">Solution</p>
<ol><li>vector: begin() + 3 jumps straight to 40; vi[-1] reads the element before it, 30.</li>
<li>list: advance(li, 3) steps three times to 40; distance counts the steps (3); --li goes back to 30.</li>
<li>set iterators are read-only: elements define the order. A const_iterator also forbids writing.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;list&gt;
#include &lt;set&gt;
#include &lt;iterator&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {10, 20, 30, 40, 50};
    auto vi = v.begin();
    vi = vi + 3;                       // random access: jump directly
    cout &lt;&lt; "v: *(begin + 3) = " &lt;&lt; *vi &lt;&lt; ", vi[-1] = " &lt;&lt; vi[-1] &lt;&lt; endl;

    list&lt;int&gt; l = {10, 20, 30, 40, 50};
    auto li = l.begin();
    advance(li, 3);                    // bidirectional: must step (li + 3 would not compile)
    cout &lt;&lt; "list: after advance 3 = " &lt;&lt; *li &lt;&lt; ", distance from begin = " &lt;&lt; distance(l.begin(), li) &lt;&lt; endl;
    --li;                              // bidirectional can go back
    cout &lt;&lt; "list: one step back = " &lt;&lt; *li &lt;&lt; endl;

    set&lt;int&gt; s = {5, 1, 4};
    set&lt;int&gt;::const_iterator si = s.begin();
    // *si = 9;                        // ERROR: set elements are read-only (they define the order)
    cout &lt;&lt; "set first = " &lt;&lt; *si &lt;&lt; endl;

    vector&lt;int&gt;::const_iterator ci = v.cbegin();   // read-only iterator
    cout &lt;&lt; "const_iterator reads " &lt;&lt; *ci &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>v: *(begin + 3) = 40, vi[-1] = 30
list: after advance 3 = 40, distance from begin = 3
list: one step back = 30
set first = 1
const_iterator reads 10</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 2 (one loop shape for every container)</p>
<p class="q">Traverse a vector, a list, a set and a map with explicitly declared iterators.</p>
<p class="sol">Solution</p>
<ol><li>The loop is identical: it = c.begin(); it != c.end(); ++it; only the iterator type changes.</li>
<li>vector and list print in insertion order; the set prints sorted; the map prints pairs sorted by key, using it-&gt;first and it-&gt;second.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;list&gt;
#include &lt;set&gt;
#include &lt;map&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {3, 1, 2};
    list&lt;string&gt; l = {"x", "y"};
    set&lt;int&gt; s = {30, 10, 20};
    map&lt;string, int&gt; m = {{"pen", 10}, {"ink", 25}};

    cout &lt;&lt; "vector:";
    for (vector&lt;int&gt;::iterator it = v.begin(); it != v.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl &lt;&lt; "list:";
    for (list&lt;string&gt;::iterator it = l.begin(); it != l.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl &lt;&lt; "set:";
    for (set&lt;int&gt;::iterator it = s.begin(); it != s.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl &lt;&lt; "map:";
    for (map&lt;string, int&gt;::iterator it = m.begin(); it != m.end(); ++it)
        cout &lt;&lt; " " &lt;&lt; it-&gt;first &lt;&lt; "=" &lt;&lt; it-&gt;second;
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>vector: 3 1 2
list: x y
set: 10 20 30
map: ink=25 pen=10</code></pre>
<p class="ans">Answer: as shown. This is the core of every "use iterators to traverse" exam answer.</p></div>

<h2>2. The essential algorithms</h2>
<div class="box formula"><p class="t">Algorithm table (#include &lt;algorithm&gt;, accumulate in &lt;numeric&gt;)</p>
<div class="tw"><table>
<tr><th class="l">Algorithm</th><th class="l">What it does</th><th class="l">Returns</th></tr>
<tr><td class="l"><code>sort(b, e)</code>, <code>sort(b, e, comp)</code></td><td class="l">ascending sort (random access only); comp for other orders, e.g. greater&lt;int&gt;()</td><td class="l">nothing</td></tr>
<tr><td class="l"><code>reverse(b, e)</code></td><td class="l">reverse the range</td><td class="l">nothing</td></tr>
<tr><td class="l"><code>find(b, e, x)</code>, <code>find_if(b, e, pred)</code></td><td class="l">first element equal to x / satisfying pred</td><td class="l y">iterator (e if none)</td></tr>
<tr><td class="l"><code>count(b, e, x)</code>, <code>count_if(b, e, pred)</code></td><td class="l">how many equal x / satisfy pred</td><td class="l">a number</td></tr>
<tr><td class="l"><code>max_element</code>, <code>min_element</code></td><td class="l">position of the largest / smallest</td><td class="l y">iterator (use * for the value)</td></tr>
<tr><td class="l"><code>accumulate(b, e, init)</code></td><td class="l">init + sum of the elements</td><td class="l">a value of init's type</td></tr>
<tr><td class="l"><code>binary_search(b, e, x)</code></td><td class="l">is x present? (range must be sorted)</td><td class="l">bool</td></tr>
<tr><td class="l"><code>lower_bound(b, e, x)</code></td><td class="l">first element not less than x (sorted range)</td><td class="l y">iterator</td></tr>
<tr><td class="l"><code>for_each(b, e, f)</code></td><td class="l">call f on every element</td><td class="l">f</td></tr>
<tr><td class="l"><code>transform(b, e, out, f)</code></td><td class="l">write f(x) for each x into out</td><td class="l">iterator past the last written</td></tr>
<tr><td class="l"><code>remove(b, e, x)</code>, <code>remove_if</code>, <code>unique</code></td><td class="l">shift kept elements forward; do <b>not</b> change the size</td><td class="l r">new logical end (pass it to erase)</td></tr>
<tr><td class="l"><code>copy(b, e, out)</code></td><td class="l">copy a range</td><td class="l">iterator past the last written</td></tr>
</table></div>
<p>The position of an element found in a vector is <code>it - v.begin()</code>.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Apply count, find, max/min, accumulate, sort, binary_search, lower_bound, reverse, descending sort and unique to {34, 7, 23, 32, 5, 62, 23}.</p>
<p class="sol">Solution</p>
<ol><li>count(23) = 2; find(32) is at index 3; max 62, min 5; sum = 34 + 7 + 23 + 32 + 5 + 62 + 23 = 186.</li>
<li>Sorted: 5 7 23 23 32 34 62. binary_search finds 23 (1) but not 24 (0). lower_bound(30) is 32 at index 4.</li>
<li>reverse of the sorted vector and the descending sort give the same sequence here.</li>
<li>unique removes the adjacent second 23; erase then cuts the leftover tail.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
#include &lt;numeric&gt;
using namespace std;

void show(const char *label, const vector&lt;int&gt; &amp;v) {
    cout &lt;&lt; label;
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
}

int main() {
    vector&lt;int&gt; v = {34, 7, 23, 32, 5, 62, 23};
    show("original : ", v);

    cout &lt;&lt; "count(23) = " &lt;&lt; count(v.begin(), v.end(), 23) &lt;&lt; endl;
    auto f = find(v.begin(), v.end(), 32);
    cout &lt;&lt; "find(32) at index " &lt;&lt; (f - v.begin()) &lt;&lt; endl;
    cout &lt;&lt; "max = " &lt;&lt; *max_element(v.begin(), v.end())
         &lt;&lt; ", min = " &lt;&lt; *min_element(v.begin(), v.end()) &lt;&lt; endl;
    cout &lt;&lt; "sum = " &lt;&lt; accumulate(v.begin(), v.end(), 0) &lt;&lt; endl;

    sort(v.begin(), v.end());
    show("sorted   : ", v);
    cout &lt;&lt; "binary_search(23) = " &lt;&lt; binary_search(v.begin(), v.end(), 23)
         &lt;&lt; ", binary_search(24) = " &lt;&lt; binary_search(v.begin(), v.end(), 24) &lt;&lt; endl;
    auto lb = lower_bound(v.begin(), v.end(), 30);
    cout &lt;&lt; "first element &gt;= 30 is " &lt;&lt; *lb &lt;&lt; " at index " &lt;&lt; (lb - v.begin()) &lt;&lt; endl;

    reverse(v.begin(), v.end());
    show("reversed : ", v);

    sort(v.begin(), v.end(), greater&lt;int&gt;());
    show("desc     : ", v);

    v.erase(unique(v.begin(), v.end()), v.end());   // remove adjacent duplicates
    show("unique   : ", v);
    return 0;
}</code></pre>
<pre><code>original : 34 7 23 32 5 62 23 
count(23) = 2
find(32) at index 3
max = 62, min = 5
sum = 186
sorted   : 5 7 23 23 32 34 62 
binary_search(23) = 1, binary_search(24) = 0
first element &gt;= 30 is 32 at index 4
reversed : 62 34 32 23 23 7 5 
desc     : 62 34 32 23 23 7 5 
unique   : 62 34 32 23 7 5 </code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 4 (algorithms with lambdas, remove-erase)</p>
<p class="q">Use count_if, find_if, transform and for_each with lambdas, then delete all values below 7 with the remove-erase idiom.</p>
<p class="sol">Solution</p>
<ol><li>Evens in {3, 8, 15, 6, 11, 20, 4}: 8, 6, 20, 4, so 4. First value above 10: 15.</li>
<li>transform writes the squares into sq, which must already have room (sized v.size()).</li>
<li>remove_if moves the kept values (8 15 11 20) to the front and returns the new end; erase removes the rest.</li>
<li>find works on a list too; sorting the list uses l.sort().</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;list&gt;
#include &lt;algorithm&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {3, 8, 15, 6, 11, 20, 4};

    cout &lt;&lt; "evens: " &lt;&lt; count_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; }) &lt;&lt; endl;
    auto big = find_if(v.begin(), v.end(), [](int x) { return x &gt; 10; });
    cout &lt;&lt; "first &gt; 10: " &lt;&lt; *big &lt;&lt; endl;

    vector&lt;int&gt; sq(v.size());
    transform(v.begin(), v.end(), sq.begin(), [](int x) { return x * x; });
    cout &lt;&lt; "squares: ";
    for_each(sq.begin(), sq.end(), [](int x) { cout &lt;&lt; x &lt;&lt; " "; });
    cout &lt;&lt; endl;

    // remove-erase idiom: remove() only shifts the kept elements forward
    v.erase(remove_if(v.begin(), v.end(), [](int x) { return x &lt; 7; }), v.end());
    cout &lt;&lt; "after removing values below 7: ";
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;

    list&lt;int&gt; l(v.begin(), v.end());      // the same algorithms work on a list...
    auto it = find(l.begin(), l.end(), 11);
    cout &lt;&lt; "found in list: " &lt;&lt; *it &lt;&lt; endl;
    l.sort();                             // ...but sorting a list uses its member sort
    for (int x : l) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>evens: 4
first &gt; 10: 15
squares: 9 64 225 36 121 400 16 
after removing values below 7: 8 15 11 20 
found in list: 11
8 11 15 20 </code></pre>
<p class="ans">Answer: as shown.</p></div>
<div class="box note"><p class="t">Lambdas in one line</p><p><code>[](int x) { return x % 2 == 0; }</code> is an unnamed function written where it is needed: [] captures nothing, (int x) is the parameter, the body returns a bool. Any ordinary function name (like byName below) can be passed instead.</p></div>

<h3>remove-erase, step by step</h3>
<div class="steps">
<div class="st"><b>Step 1.</b> v = <code>3 8 15 6 11 20 4</code>. remove_if keeps a write position w = 0 and reads every element, dropping those &lt; 7.</div>
<div class="st"><b>Step 2.</b> 3 &lt; 7: <span class="tag red">skip</span>. 8: keep, write at w = 0 (w becomes 1). 15: keep, write at 1 (w = 2).</div>
<div class="st"><b>Step 3.</b> 6: <span class="tag red">skip</span>. 11: keep, write at 2. 20: keep, write at 3 (w = 4). 4: <span class="tag red">skip</span>.</div>
<div class="st"><b>Step 4.</b> remove_if returns begin() + 4, the <b>new logical end</b>. The vector still has size 7: <code>8 15 11 20 | ? ? ?</code> (the tail values are left over and unspecified).</div>
<div class="st"><b>Step 5.</b> <code>v.erase(newEnd, v.end())</code> really deletes the tail: size 4, <code>8 15 11 20</code>.</div>
</div>
<svg viewBox="0 0 520 150" class="fig" role="img" aria-label="Remove-erase: before, the vector holds 3 8 15 6 11 20 4. After remove_if, the kept values 8 15 11 20 sit at the front, followed by three leftover slots, and newEnd points to the first leftover. erase removes from newEnd to end, leaving size 4">
<text x="10" y="22" font-size="12" class="t-mute">before</text>
<g stroke-width="1.5"><rect x="80" y="8" width="56" height="26" class="s-red f-red"/><rect x="136" y="8" width="56" height="26" class="s-green f-green"/><rect x="192" y="8" width="56" height="26" class="s-green f-green"/><rect x="248" y="8" width="56" height="26" class="s-red f-red"/><rect x="304" y="8" width="56" height="26" class="s-green f-green"/><rect x="360" y="8" width="56" height="26" class="s-green f-green"/><rect x="416" y="8" width="56" height="26" class="s-red f-red"/></g>
<g font-size="12" text-anchor="middle"><text x="108" y="26" class="t-red">3</text><text x="164" y="26" class="t-green">8</text><text x="220" y="26" class="t-green">15</text><text x="276" y="26" class="t-red">6</text><text x="332" y="26" class="t-green">11</text><text x="388" y="26" class="t-green">20</text><text x="444" y="26" class="t-red">4</text></g>
<text x="10" y="70" font-size="12" class="t-mute">remove_if</text>
<g stroke-width="1.5"><rect x="80" y="56" width="56" height="26" class="s-green f-green"/><rect x="136" y="56" width="56" height="26" class="s-green f-green"/><rect x="192" y="56" width="56" height="26" class="s-green f-green"/><rect x="248" y="56" width="56" height="26" class="s-green f-green"/><rect x="304" y="56" width="56" height="26" class="s-gray f-gray"/><rect x="360" y="56" width="56" height="26" class="s-gray f-gray"/><rect x="416" y="56" width="56" height="26" class="s-gray f-gray"/></g>
<g font-size="12" text-anchor="middle"><text x="108" y="74" class="t-green">8</text><text x="164" y="74" class="t-green">15</text><text x="220" y="74" class="t-green">11</text><text x="276" y="74" class="t-green">20</text><text x="332" y="74" class="t-mute">?</text><text x="388" y="74" class="t-mute">?</text><text x="444" y="74" class="t-mute">?</text></g>
<path d="M304,98 L304,84" class="s-amber" stroke-width="2" fill="none"/><text x="304" y="110" text-anchor="middle" font-size="11" class="t-amber">newEnd (size still 7)</text>
<text x="10" y="138" font-size="12" class="t-mute">erase</text>
<g stroke-width="1.5"><rect x="80" y="124" width="56" height="24" class="s-green f-green"/><rect x="136" y="124" width="56" height="24" class="s-green f-green"/><rect x="192" y="124" width="56" height="24" class="s-green f-green"/><rect x="248" y="124" width="56" height="24" class="s-green f-green"/></g>
<g font-size="12" text-anchor="middle" class="t-green"><text x="108" y="141">8</text><text x="164" y="141">15</text><text x="220" y="141">11</text><text x="276" y="141">20</text></g>
<text x="320" y="141" font-size="11" class="t-mute">size 4</text>
</svg>

<div class="reveal"><button type="button" class="btn">Try it first: what is the size after remove?</button><div hidden>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {4, 0, 7, 0, 9};
    auto newEnd = remove(v.begin(), v.end(), 0);   // shifts 4 7 9 forward
    cout &lt;&lt; "size after remove: " &lt;&lt; v.size() &lt;&lt; endl;
    cout &lt;&lt; "kept part: ";
    for (auto it = v.begin(); it != newEnd; ++it) cout &lt;&lt; *it &lt;&lt; " ";
    cout &lt;&lt; endl;
    v.erase(newEnd, v.end());                      // now really shrink
    cout &lt;&lt; "size after erase: " &lt;&lt; v.size() &lt;&lt; endl;
    auto it = find(v.begin(), v.end(), 5);
    cout &lt;&lt; (it == v.end() ? "5 not found" : "5 found") &lt;&lt; endl;
    return 0;
}</code></pre>
<p>remove does not change the size (still 5); it only moves 4 7 9 to the front and returns the new logical end. erase shrinks it to 3. find returns end() when the value is absent.</p>
<pre><code>size after remove: 5
kept part: 4 7 9 
size after erase: 3
5 not found</code></pre>
</div></div>

<div class="wex"><p class="lab">Worked example 5 (sorting objects with a comparison function and a lambda)</p>
<p class="q">Sort student records by name, then by CGPA (descending); find the first student below 8 and count those above 8.5.</p>
<p class="sol">Solution</p>
<ol><li>sort with byName compares names alphabetically: Anu Kiran Meena Ravi.</li>
<li>The lambda returns a.cgpa &gt; b.cgpa, so larger CGPA comes first: 9.3, 8.8, 8.1, 7.4.</li>
<li>find_if scans in the new order; the first below 8 is Kiran. count_if above 8.5: Anu and Meena, 2.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
#include &lt;algorithm&gt;
using namespace std;

struct Student {
    string name;
    double cgpa;
};

bool byName(const Student &amp;a, const Student &amp;b) {   // comparison function
    return a.name &lt; b.name;
}

int main() {
    vector&lt;Student&gt; v = {{"Ravi", 8.1}, {"Anu", 9.3}, {"Kiran", 7.4}, {"Meena", 8.8}};

    sort(v.begin(), v.end(), byName);                // ascending by name
    cout &lt;&lt; "By name:";
    for (const auto &amp;s : v) cout &lt;&lt; " " &lt;&lt; s.name;
    cout &lt;&lt; endl;

    sort(v.begin(), v.end(), [](const Student &amp;a, const Student &amp;b) {
        return a.cgpa &gt; b.cgpa;                      // lambda: descending CGPA
    });
    cout &lt;&lt; "By CGPA:";
    for (const auto &amp;s : v) cout &lt;&lt; " " &lt;&lt; s.name &lt;&lt; "(" &lt;&lt; s.cgpa &lt;&lt; ")";
    cout &lt;&lt; endl;

    auto it = find_if(v.begin(), v.end(), [](const Student &amp;s) { return s.cgpa &lt; 8; });
    if (it != v.end()) cout &lt;&lt; "First below 8: " &lt;&lt; it-&gt;name &lt;&lt; endl;
    cout &lt;&lt; "Count above 8.5: "
         &lt;&lt; count_if(v.begin(), v.end(), [](const Student &amp;s) { return s.cgpa &gt; 8.5; }) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>By name: Anu Kiran Meena Ravi
By CGPA: Anu(9.3) Meena(8.8) Ravi(8.1) Kiran(7.4)
First below 8: Kiran
Count above 8.5: 2</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 6 (algorithms on a plain array)</p>
<p class="q">Use sort, find, reverse and max_element on an int array.</p>
<p class="sol">Solution</p>
<ol><li>A pointer is a random-access iterator: the range is [a, a + n).</li>
<li>After sorting, 40 is at index q - a = 3.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;algorithm&gt;
using namespace std;

int main() {
    int a[] = {50, 20, 40, 10, 30};
    int n = 5;
    sort(a, a + n);                      // plain pointers work as random-access iterators
    for (int *p = a; p != a + n; ++p) cout &lt;&lt; *p &lt;&lt; " ";
    cout &lt;&lt; endl;
    int *q = find(a, a + n, 40);
    cout &lt;&lt; "40 at index " &lt;&lt; (q - a) &lt;&lt; endl;
    reverse(a, a + n);
    cout &lt;&lt; "reversed: ";
    for (int x : a) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
    cout &lt;&lt; "max " &lt;&lt; *max_element(a, a + n) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>10 20 30 40 50 
40 at index 3
reversed: 50 40 30 20 10 
max 50</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h2>3. Putting it together: the syllabus lab task</h2>
<div class="box"><p class="t">From your syllabus (lab task 15: Digital Certificate Verification System)</p><p>"Use class templates to generalize the design, function templates for comparing and searching, and STL containers to store them dynamically." Class template Certificate&lt;T&gt; (recipientName, certificateID, categoryInfo of type T, issuedYear; display(), verifyYear(int)); function template compareCertificates() returning the one issued earlier, or by name; a vector of certificates; iterators to display all, search by issued year and filter by recipient name.</p></div>
<div class="wex"><p class="lab">Worked example 7 (capstone: templates + vector + iterators)</p>
<p class="q">Implement the certificate system described above with four certificates.</p>
<p class="sol">Solution</p>
<ol><li>Certificate&lt;string&gt; is a class generated from the template; the vector stores objects of it.</li>
<li>Three iterator loops: all, verifyYear(2024), and name == "Arun".</li>
<li>compareCertificates(c0, c1): 2023 &lt; 2024, so Arun's SP-207. compareCertificates(c2, c0): both 2024, so by name "Meera" &lt; "Zoya".</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
using namespace std;

template &lt;class T&gt;                        // T = type of achievement detail
class Certificate {
    string recipientName, certificateID;
    T categoryInfo;
    int issuedYear;
public:
    Certificate(string n, string id, T info, int y)
        : recipientName(n), certificateID(id), categoryInfo(info), issuedYear(y) {}
    void display() const {
        cout &lt;&lt; certificateID &lt;&lt; " | " &lt;&lt; recipientName &lt;&lt; " | "
             &lt;&lt; categoryInfo &lt;&lt; " | " &lt;&lt; issuedYear &lt;&lt; endl;
    }
    bool verifyYear(int y) const { return issuedYear == y; }
    int year() const { return issuedYear; }
    string name() const { return recipientName; }
};

template &lt;class C&gt;                        // function template: earlier year, else name
const C&amp; compareCertificates(const C &amp;a, const C &amp;b) {
    if (a.year() != b.year()) return (a.year() &lt; b.year()) ? a : b;
    return (a.name() &lt;= b.name()) ? a : b;
}

int main() {
    vector&lt;Certificate&lt;string&gt;&gt; certs;    // STL container of class-template objects
    certs.push_back(Certificate&lt;string&gt;("Meera", "AC-101", "CSE", 2024));
    certs.push_back(Certificate&lt;string&gt;("Arun",  "SP-207", "Basketball", 2023));
    certs.push_back(Certificate&lt;string&gt;("Zoya",  "CS-310", "Blood Donation", 2024));
    certs.push_back(Certificate&lt;string&gt;("Arun",  "AC-115", "IT", 2025));

    cout &lt;&lt; "All certificates:" &lt;&lt; endl;
    for (vector&lt;Certificate&lt;string&gt;&gt;::iterator it = certs.begin(); it != certs.end(); ++it)
        it-&gt;display();

    cout &lt;&lt; "Issued in 2024:" &lt;&lt; endl;
    for (auto it = certs.begin(); it != certs.end(); ++it)
        if (it-&gt;verifyYear(2024)) it-&gt;display();

    cout &lt;&lt; "Recipient Arun:" &lt;&lt; endl;
    for (auto it = certs.begin(); it != certs.end(); ++it)
        if (it-&gt;name() == "Arun") it-&gt;display();

    cout &lt;&lt; "Earlier of first two: ";
    compareCertificates(certs[0], certs[1]).display();
    cout &lt;&lt; "Same year, by name:   ";
    compareCertificates(certs[2], certs[0]).display();
    return 0;
}</code></pre>
<pre><code>All certificates:
AC-101 | Meera | CSE | 2024
SP-207 | Arun | Basketball | 2023
CS-310 | Zoya | Blood Donation | 2024
AC-115 | Arun | IT | 2025
Issued in 2024:
AC-101 | Meera | CSE | 2024
CS-310 | Zoya | Blood Donation | 2024
Recipient Arun:
SP-207 | Arun | Basketball | 2023
AC-115 | Arun | IT | 2025
Earlier of first two: SP-207 | Arun | Basketball | 2023
Same year, by name:   AC-101 | Meera | CSE | 2024</code></pre>
<p class="ans">Answer: as shown. One program revises the whole module except exceptions: add a throw for an invalid year to cover that too.</p></div>

<div class="box exam"><p class="t">In your past papers</p><p>FAT D1 April 2026 Q8 asks how iterators traverse containers such as list and set (worked examples 1 and 2 here, and lesson 5.6); FAT D2 April 2026 Q10 asks for the STL components with an example of each, where the algorithms of this lesson are the third component.</p></div>

<div class="box tip"><p class="t">Exam tip</p>
<ul>
<li>Write the iterator loop in full at least once (<code>vector&lt;int&gt;::iterator it</code>), not only range-for or auto: the question is usually about iterators.</li>
<li>For each algorithm you use, add a one-line comment saying what it returns (iterator, count, bool, nothing).</li>
<li>Check results against end() before dereferencing: examiners look for it.</li>
</ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Printing the iterator returned by max_element instead of the value: write <code>*max_element(...)</code>.</li>
<li>Calling binary_search or lower_bound on an unsorted range (wrong answers, no error).</li>
<li>Using remove without erase: the vector keeps its old size with leftover values at the end.</li>
<li>Dereferencing the result of find without checking it against end().</li>
<li>accumulate(v.begin(), v.end(), 0) on doubles: the int 0 makes the sum an int; use 0.0.</li>
<li>transform into an empty vector: there is no room; size it first or use back_inserter.</li>
<li>Using sort on a list or set: list has l.sort(); a set is always sorted.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">What is an iterator?</div><div class="bk">An object that points to a container element: *it reads, ++it moves. Like a generalised pointer.</div></div>
<div class="flip"><div class="fr">Five iterator categories</div><div class="bk">Input, output, forward, bidirectional (list, set, map), random access (vector, deque, arrays).</div></div>
<div class="flip"><div class="fr">Index of an element found by find in a vector</div><div class="bk">it - v.begin()</div></div>
<div class="flip"><div class="fr">accumulate(v.begin(), v.end(), 10) for {1,2,3}</div><div class="bk">16 (initial value + sum).</div></div>
<div class="flip"><div class="fr">remove-erase idiom</div><div class="bk">v.erase(remove(v.begin(), v.end(), x), v.end());</div></div>
<div class="flip"><div class="fr">Precondition of binary_search</div><div class="bk">The range must already be sorted.</div></div>
<div class="flip"><div class="fr">Descending sort</div><div class="bk">sort(b, e, greater&lt;int&gt;()) or a lambda returning a &gt; b.</div></div>
<div class="flip"><div class="fr">find returns what if not found?</div><div class="bk">The end iterator of the range.</div></div>
</div>
`,
  quiz: [
    {q: "Which iterator category do list iterators belong to?", o: ["forward only","output","random access","bidirectional"], a: 3, w: "list, set and map provide bidirectional iterators (++ and --), but not it + n."},
    {q: "For vector v and iterator it from find, the index of the found element is", o: ["*it","it - v.begin()","v.end() - it","it.index()"], a: 1, w: "Random-access iterators can be subtracted. *it is the value; v.end() - it counts from the back; there is no index() member."},
    {q: "accumulate(v.begin(), v.end(), 10) for v = {1, 2, 3} returns", o: ["10","60","6","16"], a: 3, w: "The initial value 10 plus 1 + 2 + 3 = 16. 6 ignores the initial value; 60 multiplies."},
    {q: "binary_search requires the range to be", o: ["unique","sorted","a list","non-empty"], a: 1, w: "It halves the range repeatedly, which only works on sorted data. Duplicates and empty ranges are fine."},
    {q: "After v.erase(remove(v.begin(), v.end(), 0), v.end()), the vector", o: ["is sorted","has only zeros","is unchanged","has all zeros removed and a smaller size"], a: 3, w: "remove shifts the kept elements forward; erase trims the tail. The order of kept elements is preserved, not sorted."},
    {q: "sort(v.begin(), v.end(), greater&lt;int&gt;()) sorts", o: ["ascending","descending","by absolute value","randomly"], a: 1, w: "greater puts a before b when a &gt; b, so the largest comes first."},
    {q: "max_element(v.begin(), v.end()) returns", o: ["its index","a bool","the largest value","an iterator to the largest element"], a: 3, w: "Dereference it (*max_element(...)) to get the value; subtract begin() to get the index."},
    {q: "v.end() for a vector of 5 elements points to", o: ["the 5th element","a position one past the 5th element","the 1st element","null"], a: 1, w: "end() is past-the-end and must not be dereferenced."},
    {q: "vector&lt;int&gt; v = {4, 0, 7, 0, 9}; after auto e = remove(v.begin(), v.end(), 0); v.size() is", o: ["2","0","3","5"], a: 3, w: "remove never changes the size; it returns the new logical end. Only erase shrinks the vector."},
    {q: "Which call does NOT compile for list&lt;int&gt; l?", o: ["find(l.begin(), l.end(), 3)","sort(l.begin(), l.end())","count(l.begin(), l.end(), 3)","l.sort()"], a: 1, w: "std::sort needs random-access iterators; find and count only need forward movement, and l.sort() is the member version."},
    {q: "auto it = find(v.begin(), v.end(), 99); with 99 absent. Then *it is", o: ["the last element","0","99","undefined behaviour (it equals end())"], a: 3, w: "find returns end() when nothing matches; always compare with end() before dereferencing."},
    {q: "count_if(v.begin(), v.end(), [](int x){ return x % 2 == 0; }) for {3, 8, 15, 6, 11, 20, 4} is", o: ["3","4","7","54"], a: 1, w: "The even values are 8, 6, 20 and 4. 54 would be their sum, not their count."},
    {q: "To traverse a map&lt;string,int&gt; m with an explicit iterator, the key and value are", o: ["*it.first and *it.second","m[it]","it.first and it.second","it-&gt;first and it-&gt;second"], a: 3, w: "The iterator points to a pair, so use -&gt; (or (*it).first). *it.first parses as *(it.first), which is wrong."},
    {q: "Which iterators allow it[n] and it1 &lt; it2?", o: ["forward","random access","output","bidirectional"], a: 1, w: "Only random-access iterators (vector, deque, pointers) support jumping and comparison by position."}
  ],
  exam: [
    {q: 'Write a program that reads n integers into a vector and, using STL algorithms and iterators, (i) sorts them in descending order, (ii) prints the sum and average, (iii) prints the largest and smallest, (iv) counts the even numbers and (v) searches for a key and prints its position.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
#include &lt;numeric&gt;
using namespace std;

int main() {
    int n;
    cin &gt;&gt; n;
    vector&lt;int&gt; v(n);
    for (int &amp;x : v) cin &gt;&gt; x;

    sort(v.begin(), v.end(), [](int a, int b) { return a &gt; b; });
    cout &lt;&lt; "Descending: ";
    for (auto it = v.begin(); it != v.end(); ++it) cout &lt;&lt; *it &lt;&lt; " ";
    cout &lt;&lt; endl;

    int sum = accumulate(v.begin(), v.end(), 0);
    cout &lt;&lt; "Sum = " &lt;&lt; sum &lt;&lt; ", Average = " &lt;&lt; (double)sum / n &lt;&lt; endl;
    cout &lt;&lt; "Largest = " &lt;&lt; *max_element(v.begin(), v.end())
         &lt;&lt; ", Smallest = " &lt;&lt; *min_element(v.begin(), v.end()) &lt;&lt; endl;
    cout &lt;&lt; "Even numbers = " &lt;&lt; count_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; }) &lt;&lt; endl;

    int key;
    cin &gt;&gt; key;
    auto pos = find(v.begin(), v.end(), key);
    if (pos != v.end()) cout &lt;&lt; key &lt;&lt; " found at position " &lt;&lt; (pos - v.begin()) + 1 &lt;&lt; endl;
    else cout &lt;&lt; key &lt;&lt; " not found" &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>6
45 12 78 33 12 90
33</code></pre>
<pre><code>Descending: 90 78 45 33 12 12 
Sum = 270, Average = 45
Largest = 90, Smallest = 12
Even numbers = 4
33 found at position 4</code></pre>
<p>Check: sum 45 + 12 + 78 + 33 + 12 + 90 = 270, average 45. Even numbers: 12, 78, 12, 90 (4). After sorting in descending order, 33 is the 4th element.</p>`},
    {q: 'What are iterators? Explain the categories of iterators, naming the containers that provide each, and illustrate the difference between random-access and bidirectional iterators with a program.', m: 8, ans: String.raw`
<p><b>Definition:</b> an iterator is an object that points to an element of a container and can move through it; *it reads, ++it advances; begin() and end() give the half-open range.</p>
<div class="tw"><table><tr><th class="l">Category</th><th class="l">Operations</th><th class="l">Containers</th></tr>
<tr><td class="l">Input / Output</td><td class="l">read or write, ++, one pass</td><td class="l">stream iterators</td></tr>
<tr><td class="l">Forward</td><td class="l">++, many passes</td><td class="l">forward_list, unordered containers</td></tr>
<tr><td class="l">Bidirectional</td><td class="l">++ and --</td><td class="l">list, set, map, multiset, multimap</td></tr>
<tr><td class="l">Random access</td><td class="l">+ n, - n, [n], difference, comparison</td><td class="l">vector, deque, arrays</td></tr></table></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;list&gt;
#include &lt;set&gt;
#include &lt;iterator&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {10, 20, 30, 40, 50};
    auto vi = v.begin();
    vi = vi + 3;                       // random access: jump directly
    cout &lt;&lt; "v: *(begin + 3) = " &lt;&lt; *vi &lt;&lt; ", vi[-1] = " &lt;&lt; vi[-1] &lt;&lt; endl;

    list&lt;int&gt; l = {10, 20, 30, 40, 50};
    auto li = l.begin();
    advance(li, 3);                    // bidirectional: must step (li + 3 would not compile)
    cout &lt;&lt; "list: after advance 3 = " &lt;&lt; *li &lt;&lt; ", distance from begin = " &lt;&lt; distance(l.begin(), li) &lt;&lt; endl;
    --li;                              // bidirectional can go back
    cout &lt;&lt; "list: one step back = " &lt;&lt; *li &lt;&lt; endl;

    set&lt;int&gt; s = {5, 1, 4};
    set&lt;int&gt;::const_iterator si = s.begin();
    // *si = 9;                        // ERROR: set elements are read-only (they define the order)
    cout &lt;&lt; "set first = " &lt;&lt; *si &lt;&lt; endl;

    vector&lt;int&gt;::const_iterator ci = v.cbegin();   // read-only iterator
    cout &lt;&lt; "const_iterator reads " &lt;&lt; *ci &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>v: *(begin + 3) = 40, vi[-1] = 30
list: after advance 3 = 40, distance from begin = 3
list: one step back = 30
set first = 1
const_iterator reads 10</code></pre>`},
    {q: 'Explain the following STL algorithms with one example each: sort, find, count_if, accumulate, binary_search, transform, and the remove-erase idiom.', m: 10, ans: String.raw`
<p>sort orders a random-access range; find returns an iterator to the first match (or end); count_if counts elements satisfying a predicate; accumulate adds a range to an initial value; binary_search tests membership in a sorted range; transform writes f(x) for each element; remove/remove_if shift kept elements and return the new end, which erase then trims.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
#include &lt;numeric&gt;
using namespace std;

void show(const char *label, const vector&lt;int&gt; &amp;v) {
    cout &lt;&lt; label;
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
}

int main() {
    vector&lt;int&gt; v = {34, 7, 23, 32, 5, 62, 23};
    show("original : ", v);

    cout &lt;&lt; "count(23) = " &lt;&lt; count(v.begin(), v.end(), 23) &lt;&lt; endl;
    auto f = find(v.begin(), v.end(), 32);
    cout &lt;&lt; "find(32) at index " &lt;&lt; (f - v.begin()) &lt;&lt; endl;
    cout &lt;&lt; "max = " &lt;&lt; *max_element(v.begin(), v.end())
         &lt;&lt; ", min = " &lt;&lt; *min_element(v.begin(), v.end()) &lt;&lt; endl;
    cout &lt;&lt; "sum = " &lt;&lt; accumulate(v.begin(), v.end(), 0) &lt;&lt; endl;

    sort(v.begin(), v.end());
    show("sorted   : ", v);
    cout &lt;&lt; "binary_search(23) = " &lt;&lt; binary_search(v.begin(), v.end(), 23)
         &lt;&lt; ", binary_search(24) = " &lt;&lt; binary_search(v.begin(), v.end(), 24) &lt;&lt; endl;
    auto lb = lower_bound(v.begin(), v.end(), 30);
    cout &lt;&lt; "first element &gt;= 30 is " &lt;&lt; *lb &lt;&lt; " at index " &lt;&lt; (lb - v.begin()) &lt;&lt; endl;

    reverse(v.begin(), v.end());
    show("reversed : ", v);

    sort(v.begin(), v.end(), greater&lt;int&gt;());
    show("desc     : ", v);

    v.erase(unique(v.begin(), v.end()), v.end());   // remove adjacent duplicates
    show("unique   : ", v);
    return 0;
}</code></pre>
<pre><code>original : 34 7 23 32 5 62 23 
count(23) = 2
find(32) at index 3
max = 62, min = 5
sum = 186
sorted   : 5 7 23 23 32 34 62 
binary_search(23) = 1, binary_search(24) = 0
first element &gt;= 30 is 32 at index 4
reversed : 62 34 32 23 23 7 5 
desc     : 62 34 32 23 23 7 5 
unique   : 62 34 32 23 7 5 </code></pre>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;list&gt;
#include &lt;algorithm&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {3, 8, 15, 6, 11, 20, 4};

    cout &lt;&lt; "evens: " &lt;&lt; count_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; }) &lt;&lt; endl;
    auto big = find_if(v.begin(), v.end(), [](int x) { return x &gt; 10; });
    cout &lt;&lt; "first &gt; 10: " &lt;&lt; *big &lt;&lt; endl;

    vector&lt;int&gt; sq(v.size());
    transform(v.begin(), v.end(), sq.begin(), [](int x) { return x * x; });
    cout &lt;&lt; "squares: ";
    for_each(sq.begin(), sq.end(), [](int x) { cout &lt;&lt; x &lt;&lt; " "; });
    cout &lt;&lt; endl;

    // remove-erase idiom: remove() only shifts the kept elements forward
    v.erase(remove_if(v.begin(), v.end(), [](int x) { return x &lt; 7; }), v.end());
    cout &lt;&lt; "after removing values below 7: ";
    for (int x : v) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;

    list&lt;int&gt; l(v.begin(), v.end());      // the same algorithms work on a list...
    auto it = find(l.begin(), l.end(), 11);
    cout &lt;&lt; "found in list: " &lt;&lt; *it &lt;&lt; endl;
    l.sort();                             // ...but sorting a list uses its member sort
    for (int x : l) cout &lt;&lt; x &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>evens: 4
first &gt; 10: 15
squares: 9 64 225 36 121 400 16 
after removing values below 7: 8 15 11 20 
found in list: 11
8 11 15 20 </code></pre>`},
    {q: 'Digital Certificate Verification System (syllabus lab task): write a class template Certificate&lt;T&gt; with recipient name, certificate ID, category information of type T and issued year, with display() and verifyYear(int); a function template compareCertificates() that returns the certificate issued earlier (or by name if the years are equal); store certificates in a vector and use iterators to display all, search by year and filter by recipient name.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
using namespace std;

template &lt;class T&gt;                        // T = type of achievement detail
class Certificate {
    string recipientName, certificateID;
    T categoryInfo;
    int issuedYear;
public:
    Certificate(string n, string id, T info, int y)
        : recipientName(n), certificateID(id), categoryInfo(info), issuedYear(y) {}
    void display() const {
        cout &lt;&lt; certificateID &lt;&lt; " | " &lt;&lt; recipientName &lt;&lt; " | "
             &lt;&lt; categoryInfo &lt;&lt; " | " &lt;&lt; issuedYear &lt;&lt; endl;
    }
    bool verifyYear(int y) const { return issuedYear == y; }
    int year() const { return issuedYear; }
    string name() const { return recipientName; }
};

template &lt;class C&gt;                        // function template: earlier year, else name
const C&amp; compareCertificates(const C &amp;a, const C &amp;b) {
    if (a.year() != b.year()) return (a.year() &lt; b.year()) ? a : b;
    return (a.name() &lt;= b.name()) ? a : b;
}

int main() {
    vector&lt;Certificate&lt;string&gt;&gt; certs;    // STL container of class-template objects
    certs.push_back(Certificate&lt;string&gt;("Meera", "AC-101", "CSE", 2024));
    certs.push_back(Certificate&lt;string&gt;("Arun",  "SP-207", "Basketball", 2023));
    certs.push_back(Certificate&lt;string&gt;("Zoya",  "CS-310", "Blood Donation", 2024));
    certs.push_back(Certificate&lt;string&gt;("Arun",  "AC-115", "IT", 2025));

    cout &lt;&lt; "All certificates:" &lt;&lt; endl;
    for (vector&lt;Certificate&lt;string&gt;&gt;::iterator it = certs.begin(); it != certs.end(); ++it)
        it-&gt;display();

    cout &lt;&lt; "Issued in 2024:" &lt;&lt; endl;
    for (auto it = certs.begin(); it != certs.end(); ++it)
        if (it-&gt;verifyYear(2024)) it-&gt;display();

    cout &lt;&lt; "Recipient Arun:" &lt;&lt; endl;
    for (auto it = certs.begin(); it != certs.end(); ++it)
        if (it-&gt;name() == "Arun") it-&gt;display();

    cout &lt;&lt; "Earlier of first two: ";
    compareCertificates(certs[0], certs[1]).display();
    cout &lt;&lt; "Same year, by name:   ";
    compareCertificates(certs[2], certs[0]).display();
    return 0;
}</code></pre>
<pre><code>All certificates:
AC-101 | Meera | CSE | 2024
SP-207 | Arun | Basketball | 2023
CS-310 | Zoya | Blood Donation | 2024
AC-115 | Arun | IT | 2025
Issued in 2024:
AC-101 | Meera | CSE | 2024
CS-310 | Zoya | Blood Donation | 2024
Recipient Arun:
SP-207 | Arun | Basketball | 2023
AC-115 | Arun | IT | 2025
Earlier of first two: SP-207 | Arun | Basketball | 2023
Same year, by name:   AC-101 | Meera | CSE | 2024</code></pre>
<p>Marks: class template with members (3), function template (2), vector storage (1), three iterator traversals (3), output (1).</p>`},
    {q: 'Write a program that stores student records (name, CGPA) in a vector and uses sort with (i) a comparison function to order them by name and (ii) a lambda to order them by CGPA in descending order. Also use find_if and count_if.', m: 8, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;
#include &lt;algorithm&gt;
using namespace std;

struct Student {
    string name;
    double cgpa;
};

bool byName(const Student &amp;a, const Student &amp;b) {   // comparison function
    return a.name &lt; b.name;
}

int main() {
    vector&lt;Student&gt; v = {{"Ravi", 8.1}, {"Anu", 9.3}, {"Kiran", 7.4}, {"Meena", 8.8}};

    sort(v.begin(), v.end(), byName);                // ascending by name
    cout &lt;&lt; "By name:";
    for (const auto &amp;s : v) cout &lt;&lt; " " &lt;&lt; s.name;
    cout &lt;&lt; endl;

    sort(v.begin(), v.end(), [](const Student &amp;a, const Student &amp;b) {
        return a.cgpa &gt; b.cgpa;                      // lambda: descending CGPA
    });
    cout &lt;&lt; "By CGPA:";
    for (const auto &amp;s : v) cout &lt;&lt; " " &lt;&lt; s.name &lt;&lt; "(" &lt;&lt; s.cgpa &lt;&lt; ")";
    cout &lt;&lt; endl;

    auto it = find_if(v.begin(), v.end(), [](const Student &amp;s) { return s.cgpa &lt; 8; });
    if (it != v.end()) cout &lt;&lt; "First below 8: " &lt;&lt; it-&gt;name &lt;&lt; endl;
    cout &lt;&lt; "Count above 8.5: "
         &lt;&lt; count_if(v.begin(), v.end(), [](const Student &amp;s) { return s.cgpa &gt; 8.5; }) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>By name: Anu Kiran Meena Ravi
By CGPA: Anu(9.3) Meena(8.8) Ravi(8.1) Kiran(7.4)
First below 8: Kiran
Count above 8.5: 2</code></pre>`},
    {q: 'Write a program that traverses a vector, a list, a set and a map using explicitly declared iterators, and explain why the outputs of the set and map are sorted.', m: 6, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;list&gt;
#include &lt;set&gt;
#include &lt;map&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {3, 1, 2};
    list&lt;string&gt; l = {"x", "y"};
    set&lt;int&gt; s = {30, 10, 20};
    map&lt;string, int&gt; m = {{"pen", 10}, {"ink", 25}};

    cout &lt;&lt; "vector:";
    for (vector&lt;int&gt;::iterator it = v.begin(); it != v.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl &lt;&lt; "list:";
    for (list&lt;string&gt;::iterator it = l.begin(); it != l.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl &lt;&lt; "set:";
    for (set&lt;int&gt;::iterator it = s.begin(); it != s.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl &lt;&lt; "map:";
    for (map&lt;string, int&gt;::iterator it = m.begin(); it != m.end(); ++it)
        cout &lt;&lt; " " &lt;&lt; it-&gt;first &lt;&lt; "=" &lt;&lt; it-&gt;second;
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>vector: 3 1 2
list: x y
set: 10 20 30
map: ink=25 pen=10</code></pre>
<p>vector and list keep insertion order. set and map are associative containers stored as balanced binary search trees; ++ on their iterators performs an in-order walk, which visits keys in ascending order (10 20 30; ink before pen).</p>`},
    {q: 'Explain why remove() alone does not delete elements from a vector. Predict the output of a program that calls remove on {4, 0, 7, 0, 9} for the value 0, prints the size, then erases and prints the size again.', m: 4, ans: String.raw`
<p>Algorithms work through iterators and cannot change a container's size; remove only moves the kept elements to the front and returns the new logical end. The container's own erase member must delete the tail.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
using namespace std;

int main() {
    vector&lt;int&gt; v = {4, 0, 7, 0, 9};
    auto newEnd = remove(v.begin(), v.end(), 0);   // shifts 4 7 9 forward
    cout &lt;&lt; "size after remove: " &lt;&lt; v.size() &lt;&lt; endl;
    cout &lt;&lt; "kept part: ";
    for (auto it = v.begin(); it != newEnd; ++it) cout &lt;&lt; *it &lt;&lt; " ";
    cout &lt;&lt; endl;
    v.erase(newEnd, v.end());                      // now really shrink
    cout &lt;&lt; "size after erase: " &lt;&lt; v.size() &lt;&lt; endl;
    auto it = find(v.begin(), v.end(), 5);
    cout &lt;&lt; (it == v.end() ? "5 not found" : "5 found") &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>size after remove: 5
kept part: 4 7 9 
size after erase: 3
5 not found</code></pre>`}
  ]
});
