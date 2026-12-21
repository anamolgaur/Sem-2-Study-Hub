/* BACSE104 Module 4: Inheritance and Polymorphism in C++ */
COURSE.lessons.push({
  id: 'm4-1',
  mod: 4,
  title: 'Inheritance: types and visibility modes',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Inheritance lets a new class (derived class) reuse and extend an existing class (base class). This lesson covers the syntax, the effect of public, protected and private inheritance, and the five types you must draw in an exam.</p>

<h2>1. Base and derived classes</h2>
<div class="box def"><p class="t">Definition (from your class slides)</p>
<p><b>Inheritance</b> is the process of creating a new class (derived / child class) from an existing class (base / parent class). The derived class has the base class methods and properties <b>plus</b> its own additional methods.</p>
<pre><code>class Derived : visibility-mode Base {
    // new members of Derived
};</code></pre>
<ul>
<li>The derived class gets all data members and member functions of the base (except constructors, destructor, assignment operator and friends, which are not inherited).</li>
<li>Inheritance models an <b>"is-a"</b> relationship: a Manager is an Employee, a Car is a Vehicle. (A Car <em>has an</em> Engine is composition: a member object, not inheritance.)</li>
<li>visibility-mode is public, protected or private. If omitted: private for class, public for struct.</li>
<li><b>Private members of the base are inherited but never directly accessible</b> in the derived class; use the base's public or protected functions, or make them protected.</li>
<li>Advantages: code reuse, extensibility, less redundancy, basis for run-time polymorphism.</li>
</ul></div>

<svg viewBox="0 0 640 210" class="fig" role="img" aria-label="Memory picture of a Manager object: the Employee part (name, basic, both protected) sits first, then Manager's own allowance. A private member of the base is inside the object but locked to the derived class.">
<rect x="20" y="20" width="200" height="150" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="120" y="42" text-anchor="middle" font-size="13" font-weight="600" class="t-blue">class Employee (base)</text>
<text x="40" y="72" font-size="12" class="t-blue">protected: name</text>
<text x="40" y="94" font-size="12" class="t-blue">protected: basic</text>
<text x="40" y="116" font-size="12" class="t-red">private: pin (locked)</text>
<text x="40" y="146" font-size="12" class="t-blue">public: setEmployee()</text>
<text x="40" y="162" font-size="12" class="t-blue">public: showEmployee()</text>
<line x1="230" y1="95" x2="300" y2="95" stroke="currentColor" stroke-width="1.5"/>
<path d="M300,88 L314,95 L300,102 z" class="d-acc"/>
<text x="265" y="85" text-anchor="middle" font-size="11" class="t-mute">reused</text>
<rect x="320" y="10" width="300" height="190" rx="8" class="s-green f-bg" stroke-width="2"/>
<text x="470" y="30" text-anchor="middle" font-size="13" font-weight="600" class="t-green">a Manager object</text>
<rect x="335" y="42" width="270" height="88" rx="6" class="s-blue f-blue" stroke-width="1.5"/>
<text x="345" y="60" font-size="12" class="t-blue">Employee part: name, basic</text>
<text x="345" y="80" font-size="12" class="t-red">pin: present, but NOT usable by name</text>
<text x="345" y="100" font-size="12" class="t-blue">setEmployee(), showEmployee()</text>
<text x="345" y="120" font-size="11" class="t-mute">built first by the Employee constructor</text>
<rect x="335" y="140" width="270" height="48" rx="6" class="s-green f-green" stroke-width="1.5"/>
<text x="345" y="160" font-size="12" class="t-green">Manager part: allowance</text>
<text x="345" y="178" font-size="12" class="t-green">setAllowance(), gross()</text>
</svg>
<div class="box tip"><p class="t">Exam tip: the is-a test</p><p>Before you inherit, say the sentence aloud: "a Manager <b>is an</b> Employee" (inherit) versus "a Car <b>has an</b> Engine" (make Engine a data member). Examiners award a mark for naming the relationship. A 2-mark "advantages of inheritance" answer: <span class="tag green">code reuse</span> <span class="tag blue">reliability (tested code is reused)</span> <span class="tag purple">code sharing</span> <span class="tag amber">extensibility</span> <span class="tag pink">enables run-time polymorphism</span>.</p></div>

<h2>2. Visibility (access) modes</h2>
<div class="tw"><table>
<tr><th class="l">Member in base</th><th>public inheritance</th><th>protected inheritance</th><th>private inheritance</th></tr>
<tr><td class="l"><b>public</b></td><td class="g">public</td><td class="y">protected</td><td class="p">private</td></tr>
<tr><td class="l"><b>protected</b></td><td class="y">protected</td><td class="y">protected</td><td class="p">private</td></tr>
<tr><td class="l"><b>private</b></td><td class="r">not accessible</td><td class="r">not accessible</td><td class="r">not accessible</td></tr>
</table></div>
<div class="box formula"><p class="t">Rule to memorise (the ceiling rule)</p>
<p>access of a base member inside Derived = the <b>more restrictive</b> of (its access in Base, the inheritance mode), with the order public &lt; protected &lt; private. Base-private members are never reachable by name.</p>
<p>Default mode: <code>class D : B</code> means <b>private</b> inheritance; <code>struct D : B</code> means <b>public</b>.</p></div>
<h3>Who can touch a member directly? (table from your class slides)</h3>
<div class="tw"><table>
<tr><th class="l">Function type</th><th>private</th><th>protected</th><th>public</th></tr>
<tr><td class="l">Member function of the same class</td><td class="g">yes</td><td class="g">yes</td><td class="g">yes</td></tr>
<tr><td class="l">Member function of a derived class</td><td class="r">no</td><td class="g">yes</td><td class="g">yes</td></tr>
<tr><td class="l">Friend function</td><td class="g">yes</td><td class="g">yes</td><td class="g">yes</td></tr>
<tr><td class="l">Member of a friend class</td><td class="g">yes</td><td class="g">yes</td><td class="g">yes</td></tr>
<tr><td class="l">Any other code (e.g. main)</td><td class="r">no</td><td class="r">no</td><td class="g">yes</td></tr>
</table></div>
<p>So <b>protected</b> is the "family only" level: hidden from main, visible to derived classes. That is why base data that a derived class must compute with (salary, distance, marks) is usually made protected.</p>
<p>Memory rule: the inheritance mode sets a <b>ceiling</b>. Members keep their own access level unless it is more open than the mode, in which case they drop to the mode. Private members stay locked in the base.</p>
<div class="tool"><p class="tt">Inheritance access calculator <span>pick a member and a mode</span></p>
<div class="row"><label>Member in Base: <select data-x="acc"><option>public</option><option>protected</option><option>private</option></select></label>
<label>class Derived : <select data-x="mode"><option>public</option><option>protected</option><option>private</option></select> Base</label></div>
<div class="out" data-x="res"></div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Show what public and private inheritance do to the protected and public members of a base class.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base {
private:   int pri = 1;
protected: int pro = 2;
public:    int pub = 3;
    int getPri() { return pri; }
};

class PubD : public Base {        // pro stays protected, pub stays public
public:
    void show() { cout &lt;&lt; "PubD sees pro=" &lt;&lt; pro &lt;&lt; " pub=" &lt;&lt; pub
                       &lt;&lt; " pri(via getPri)=" &lt;&lt; getPri() &lt;&lt; endl; }
};

class PriD : private Base {       // pro and pub both become private in PriD
public:
    void show() { cout &lt;&lt; "PriD sees pro=" &lt;&lt; pro &lt;&lt; " pub=" &lt;&lt; pub &lt;&lt; endl; }
};

int main() {
    PubD a;
    PriD b;
    a.show();
    b.show();
    cout &lt;&lt; "a.pub from main = " &lt;&lt; a.pub &lt;&lt; endl;   // OK: still public
    // cout &lt;&lt; b.pub;   // ERROR: pub is private in PriD
    // cout &lt;&lt; a.pro;   // ERROR: protected is not visible from main
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>Inside both derived classes, pro and pub are usable: protected and public members are always reachable from the derived class's own functions.</li>
<li>pri is never reachable by name in a derived class; PubD reads it through the public function getPri().</li>
<li>From main: a.pub works (public stays public under public inheritance); b.pub would fail because private inheritance turned it private; a.pro fails because protected is never visible from outside.</li></ol>
<pre><code>PubD sees pro=2 pub=3 pri(via getPri)=1
PriD sees pro=2 pub=3
a.pub from main = 3</code></pre>
<p class="ans">Answer: as shown. The commented lines would be compile errors.</p></div>
<pre><code>class Base {
    int secret = 42;          // private
};
class Derived : public Base {
public:
    int peek() { return secret; }   // ERROR: private members are not accessible in Derived
};
int main() { Derived d; return d.peek(); }</code></pre>
<pre><code>error: ‘int Base::secret’ is private within this context</code></pre>

<div class="wex"><p class="lab">Worked example 1b (from your class slides: private and protected modes)</p>
<p class="q">Your slides show two versions of class sample. In the first, test has a <b>protected</b> getdata() and sample inherits <b>privately</b>; main has the line <code>//t.getdata();</code> commented out. In the second, getdata() is <b>public</b> in test, sample inherits <b>protectedly</b>, and <code>//s.getdata();</code> is commented out. Explain both comments and run a corrected version.</p>
<p class="sol">Solution</p>
<ol><li>Slide 1: getdata() is protected in test, so main cannot call it even on a test object. Inside sample::getinfo() it is fine, because derived-class members may use protected base members (private inheritance only makes it private <em>in sample</em>).</li>
<li>Slide 2: getdata() is public in test, so <code>t.getdata()</code> on a test object is fine. But protected inheritance lowers it to protected inside sample, so <code>s.getdata()</code> from main is an error.</li>
<li>Rule in one line: the mode never stops the <b>derived class itself</b> from using public/protected base members; it controls what <b>outsiders</b> (main, further-derived classes) see through a derived object.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class test1 {                       // slide 13 version
protected:
    int x;
    void getdata() { x = 5; }       // protected: not callable from main
};
class sample1 : private test1 {     // private inheritance
public:
    int y;
    void getinfo() { getdata(); y = 7; }   // OK inside the derived class
    void display() { cout &lt;&lt; "x=" &lt;&lt; x &lt;&lt; " y=" &lt;&lt; y &lt;&lt; endl; }
};

class test2 {                       // slide 14 version
public:
    int x;
    void getdata() { x = 8; }       // public in test2
};
class sample2 : protected test2 {   // protected inheritance
public:
    int y;
    void getinfo() { getdata(); y = 9; }
    void display() { cout &lt;&lt; "x=" &lt;&lt; x &lt;&lt; " y=" &lt;&lt; y &lt;&lt; endl; }
};

int main() {
    test2 t;
    t.getdata();                    // fine: public member of a test2 object
    sample1 s1; s1.getinfo(); s1.display();
    sample2 s2; s2.getinfo(); s2.display();
    // s2.getdata();  ERROR: getdata is protected inside sample2
    cout &lt;&lt; "t.x=" &lt;&lt; t.x &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>x=5 y=7
x=8 y=9
t.x=8</code></pre>
<p>Un-commenting <code>s2.getdata();</code> gives:</p>
<pre><code>error: ‘void test2::getdata()’ is inaccessible within this context</code></pre>
<p class="ans">Answer: the commented lines are illegal because of access, not because of syntax. Private/protected inheritance changes the outside view only.</p></div>

<div class="box danger"><p class="t">Slide check: old Turbo C++ syntax</p><p>The class slides use <code>#include&lt;iostream.h&gt;</code>, <code>#include&lt;conio.h&gt;</code>, <code>void main()</code>, <code>clrscr()</code> and <code>getch()</code>. These are pre-standard Turbo C++ and do not compile with g++ (the compiler used in VIT labs). In an exam answer write <code>#include &lt;iostream&gt;</code>, <code>using namespace std;</code> and <code>int main()</code> with <code>return 0;</code>. Every slide program on this page has been rewritten that way and actually run.</p></div>

<div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26, Q5 (10 marks)</p><p>A UML diagram: MedicalRecord (private patientID, protected treatmentPlan, public getMedicalSummary()) and Insurance (private policyNumber and claimAmount, public providerName, protected getClaimAmount(), public getInsuranceDetails() and setClaimAmount()). SpecialistDoctor inherits MedicalRecord <b>publicly</b> and Insurance <b>protectedly</b>. Which members are directly accessible inside SpecialistDoctor? Write the classes with approveTreatment() and processClaim().</p></div>
<p>Click through the steps: apply the ceiling rule member by member.</p>
<div class="steps">
<div class="st"><b>Step 1.</b> Write the two modes: MedicalRecord with ceiling <span class="tag green">public</span>, Insurance with ceiling <span class="tag amber">protected</span>.</div>
<div class="st"><b>Step 2.</b> Private members first: patientID, policyNumber, claimAmount are base-private, so they are <span class="hl-r">not accessible</span> in SpecialistDoctor under any mode.</div>
<div class="st"><b>Step 3.</b> MedicalRecord through public: treatmentPlan stays <b>protected</b>, getMedicalSummary() stays <b>public</b>. Both usable inside; getMedicalSummary() also usable from main.</div>
<div class="st"><b>Step 4.</b> Insurance through protected: providerName (public) drops to <b>protected</b>; getClaimAmount() stays <b>protected</b>; getInsuranceDetails() and setClaimAmount() (public) drop to <b>protected</b>. All four usable inside SpecialistDoctor, <span class="hl-y">none</span> from main.</div>
<div class="st"><b>Step 5.</b> Answer list: accessible inside = treatmentPlan, getMedicalSummary(), providerName, getClaimAmount(), getInsuranceDetails(), setClaimAmount(). Not accessible = patientID, policyNumber, claimAmount (read it through getClaimAmount()).</div>
<div class="st"><b>Step 6.</b> Write the code. approveTreatment() prints treatmentPlan; processClaim() calls setClaimAmount() and getClaimAmount(). Output is below.</div>
</div>
<div class="wex"><p class="lab">Worked example 1c (CAT-2 D2 Q5, solved)</p>
<p class="q">Implement the UML above.</p>
<p class="sol">Solution</p>
<ol><li>Base list: <code>class SpecialistDoctor : public MedicalRecord, protected Insurance</code>. Each base gets its own mode.</li>
<li>approveTreatment() uses the protected treatmentPlan directly; processClaim() goes through the protected getter because claimAmount is private.</li>
<li>From main only the public part of MedicalRecord is visible: d.getMedicalSummary() works, d.getInsuranceDetails() does not.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class MedicalRecord {
private:   int patientID = 501;
protected: string treatmentPlan = "Physiotherapy, 6 weeks";
public:    string getMedicalSummary() { return "Patient " + to_string(patientID); }
};

class Insurance {
private:   string policyNumber = "POL-77";
           double claimAmount = 0;
public:    string providerName = "SafeCare";
protected: double getClaimAmount() { return claimAmount; }
public:    void getInsuranceDetails() { cout &lt;&lt; policyNumber &lt;&lt; " by " &lt;&lt; providerName &lt;&lt; endl; }
           void setClaimAmount(double c) { claimAmount = c; }
};

// public MedicalRecord, protected Insurance (as in the UML)
class SpecialistDoctor : public MedicalRecord, protected Insurance {
public:
    void approveTreatment() {
        cout &lt;&lt; getMedicalSummary() &lt;&lt; ": " &lt;&lt; treatmentPlan &lt;&lt; endl;   // protected: OK
    }
    void processClaim(double amt) {
        setClaimAmount(amt);                         // public -&gt; protected here: OK inside
        cout &lt;&lt; "Claim with " &lt;&lt; providerName        // public -&gt; protected: OK inside
             &lt;&lt; " = " &lt;&lt; getClaimAmount() &lt;&lt; endl;   // protected: OK inside
        // patientID, policyNumber, claimAmount: private, NOT accessible here
    }
};

int main() {
    SpecialistDoctor d;
    d.approveTreatment();
    d.processClaim(18500);
    cout &lt;&lt; d.getMedicalSummary() &lt;&lt; endl;   // still public (public inheritance)
    // d.getInsuranceDetails();  ERROR: protected in SpecialistDoctor
    return 0;
}</code></pre>
<pre><code>Patient 501: Physiotherapy, 6 weeks
Claim with SafeCare = 18500
Patient 501</code></pre>
<p class="ans">Answer: 6 members accessible inside (listed in step 5), 3 private ones not.</p></div>

<h2>3. Types of inheritance</h2>
<svg viewBox="0 0 660 215" class="fig" role="img" aria-label="Five inheritance shapes: single A to B; multilevel A to B to C; multiple A and B to C; hierarchical A to B, C and D; multipath A to B and C to D. Arrows point from derived class to base class. Blue = base, purple = intermediate, green = most derived.">
<defs><marker id="ar41" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<g stroke-width="2">
<rect x="22" y="20" width="36" height="24" rx="5" class="s-blue f-blue"/><rect x="22" y="110" width="36" height="24" rx="5" class="s-green f-green"/>
<rect x="132" y="10" width="36" height="24" rx="5" class="s-blue f-blue"/><rect x="132" y="70" width="36" height="24" rx="5" class="s-purple f-purple"/><rect x="132" y="130" width="36" height="24" rx="5" class="s-green f-green"/>
<rect x="232" y="20" width="36" height="24" rx="5" class="s-blue f-blue"/><rect x="282" y="20" width="36" height="24" rx="5" class="s-blue f-blue"/><rect x="257" y="110" width="36" height="24" rx="5" class="s-green f-green"/>
<rect x="397" y="20" width="36" height="24" rx="5" class="s-blue f-blue"/><rect x="355" y="110" width="36" height="24" rx="5" class="s-green f-green"/><rect x="397" y="110" width="36" height="24" rx="5" class="s-green f-green"/><rect x="439" y="110" width="36" height="24" rx="5" class="s-green f-green"/>
<rect x="557" y="10" width="36" height="24" rx="5" class="s-blue f-blue"/><rect x="512" y="70" width="36" height="24" rx="5" class="s-purple f-purple"/><rect x="602" y="70" width="36" height="24" rx="5" class="s-purple f-purple"/><rect x="557" y="130" width="36" height="24" rx="5" class="s-red f-red"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="110" x2="40" y2="46" marker-end="url(#ar41)"/>
<line x1="150" y1="70" x2="150" y2="36" marker-end="url(#ar41)"/><line x1="150" y1="130" x2="150" y2="96" marker-end="url(#ar41)"/>
<line x1="268" y1="110" x2="252" y2="46" marker-end="url(#ar41)"/><line x1="282" y1="110" x2="298" y2="46" marker-end="url(#ar41)"/>
<line x1="373" y1="110" x2="406" y2="46" marker-end="url(#ar41)"/><line x1="415" y1="110" x2="415" y2="46" marker-end="url(#ar41)"/><line x1="457" y1="110" x2="424" y2="46" marker-end="url(#ar41)"/>
<line x1="530" y1="70" x2="563" y2="36" marker-end="url(#ar41)"/><line x1="620" y1="70" x2="587" y2="36" marker-end="url(#ar41)"/><line x1="566" y1="130" x2="535" y2="96" marker-end="url(#ar41)"/><line x1="584" y1="130" x2="615" y2="96" marker-end="url(#ar41)"/>
</g>
<g font-size="13" text-anchor="middle" font-weight="600">
<text x="40" y="37" class="t-blue">A</text><text x="40" y="127" class="t-green">B</text>
<text x="150" y="27" class="t-blue">A</text><text x="150" y="87" class="t-purple">B</text><text x="150" y="147" class="t-green">C</text>
<text x="250" y="37" class="t-blue">A</text><text x="300" y="37" class="t-blue">B</text><text x="275" y="127" class="t-green">C</text>
<text x="415" y="37" class="t-blue">A</text><text x="373" y="127" class="t-green">B</text><text x="415" y="127" class="t-green">C</text><text x="457" y="127" class="t-green">D</text>
<text x="575" y="27" class="t-blue">A</text><text x="530" y="87" class="t-purple">B</text><text x="620" y="87" class="t-purple">C</text><text x="575" y="147" class="t-red">D</text>
</g>
<g font-size="12" text-anchor="middle" fill="currentColor">
<text x="40" y="182">Single</text><text x="150" y="182">Multilevel</text><text x="275" y="182">Multiple</text><text x="415" y="182">Hierarchical</text><text x="575" y="182">Multipath</text>
<text x="40" y="199" class="t-mute" font-size="11">1 base, 1 derived</text><text x="150" y="199" class="t-mute" font-size="11">a chain</text><text x="275" y="199" class="t-mute" font-size="11">2+ bases</text><text x="415" y="199" class="t-mute" font-size="11">1 base, many</text><text x="575" y="199" class="t-mute" font-size="11">D gets A twice</text>
</g></svg>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">Meaning</th><th class="l">Syntax</th></tr>
<tr><td class="l">Single</td><td class="l">one base, one derived</td><td class="l"><code>class B : public A</code></td></tr>
<tr><td class="l">Multilevel</td><td class="l">a chain: derived class becomes base of another</td><td class="l"><code>class B : public A</code>; <code>class C : public B</code></td></tr>
<tr><td class="l">Multiple</td><td class="l">one derived class, two or more bases</td><td class="l"><code>class C : public A, public B</code></td></tr>
<tr><td class="l">Hierarchical</td><td class="l">many derived classes from one base</td><td class="l"><code>class B : public A</code>; <code>class C : public A</code></td></tr>
<tr><td class="l">Hybrid</td><td class="l">a combination of two or more of the above</td><td class="l">e.g. multilevel + multiple</td></tr>
<tr><td class="l">Multipath</td><td class="l">a hybrid where D reaches A along two paths (B and C); creates duplicate copies of A (lesson m4-2)</td><td class="l"><code>class D : public B, public C</code>, both from A</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 2 (single)</p>
<p class="q">Manager inherits Employee and adds an allowance; gross = basic + allowance.</p>
<p class="sol">Solution</p>
<ol><li>basic is protected in Employee, so Manager::gross can use it directly.</li>
<li>m.setEmployee and m.showEmployee are inherited public functions, called on a Manager object.</li>
<li>60000 + 15000 = 75000.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Employee {                          // base class
protected:
    string name;                          // protected: visible in derived classes
    double basic;
public:
    void setEmployee(string n, double b) { name = n; basic = b; }
    void showEmployee() { cout &lt;&lt; "Name: " &lt;&lt; name &lt;&lt; ", Basic: " &lt;&lt; basic &lt;&lt; endl; }
};

class Manager : public Employee {         // single inheritance
    double allowance;
public:
    void setAllowance(double a) { allowance = a; }
    double gross() { return basic + allowance; }   // uses protected basic directly
};

int main() {
    Manager m;
    m.setEmployee("Priya", 60000);        // inherited public function
    m.setAllowance(15000);
    m.showEmployee();
    cout &lt;&lt; "Gross pay: " &lt;&lt; m.gross() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Name: Priya, Basic: 60000
Gross pay: 75000</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 3 (multilevel)</p>
<p class="q">Student, then Test (marks), then Result (total): the classic textbook chain.</p>
<p class="sol">Solution</p>
<ol><li>Result inherits from Test, which inherits from Student, so Result has roll, sub1 and sub2.</li>
<li>Total = 75.5 + 59 = 134.5.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Student {
protected:
    int roll;
public:
    void getRoll(int r) { roll = r; }
    void putRoll() { cout &lt;&lt; "Roll number: " &lt;&lt; roll &lt;&lt; endl; }
};

class Test : public Student {             // level 2
protected:
    float sub1, sub2;
public:
    void getMarks(float a, float b) { sub1 = a; sub2 = b; }
    void putMarks() { cout &lt;&lt; "Marks: " &lt;&lt; sub1 &lt;&lt; ", " &lt;&lt; sub2 &lt;&lt; endl; }
};

class Result : public Test {              // level 3: has members of Student AND Test
    float total;
public:
    void display() {
        total = sub1 + sub2;
        putRoll();
        putMarks();
        cout &lt;&lt; "Total: " &lt;&lt; total &lt;&lt; endl;
    }
};

int main() {
    Result r;
    r.getRoll(111);
    r.getMarks(75.5, 59);
    r.display();
    return 0;
}</code></pre>
<pre><code>Roll number: 111
Marks: 75.5, 59
Total: 134.5</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 4 (multiple and hierarchical)</p>
<p class="q">Result combines Academic and Sports; then Rectangle, Triangle and Square all derive from Shape.</p>
<p class="sol">Solution</p>
<ol><li>Multiple: the base list is comma separated and each base gets its own visibility mode: 420 + 45 = 465.</li>
<li>Hierarchical: each derived class adds its own area(): 6 x 4 = 24, half of that = 12, 5 x 5 = 25.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Academic {
protected:
    int marks;
public:
    void getMarks(int m) { marks = m; }
};

class Sports {
protected:
    int score;
public:
    void getScore(int s) { score = s; }
};

class Result : public Academic, public Sports {   // multiple inheritance
public:
    void display() {
        cout &lt;&lt; "Academic " &lt;&lt; marks &lt;&lt; " + Sports " &lt;&lt; score
             &lt;&lt; " = " &lt;&lt; marks + score &lt;&lt; endl;
    }
};

int main() {
    Result r;
    r.getMarks(420);
    r.getScore(45);
    r.display();
    return 0;
}</code></pre>
<pre><code>Academic 420 + Sports 45 = 465</code></pre>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Shape {
protected:
    double a, b;
public:
    void set(double x, double y = 0) { a = x; b = y; }
};

class Rectangle : public Shape {
public:
    double area() { return a * b; }
};

class Triangle : public Shape {
public:
    double area() { return 0.5 * a * b; }
};

class Square : public Shape {
public:
    double area() { return a * a; }
};

int main() {
    Rectangle r; Triangle t; Square s;     // three classes from one base: hierarchical
    r.set(6, 4);
    t.set(6, 4);
    s.set(5);
    cout &lt;&lt; "Rectangle " &lt;&lt; r.area() &lt;&lt; ", Triangle " &lt;&lt; t.area()
         &lt;&lt; ", Square " &lt;&lt; s.area() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Rectangle 24, Triangle 12, Square 25</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: single inheritance)</p>
<p class="q">class test has public a, b with getdata() and display(); class sample : public test adds x, y with getinfo(), dis() and sum() = a + b + x + y. Run it with a = 4, b = 6, x = 10, y = 20.</p>
<p class="sol">Solution</p>
<ol><li>s is a sample object, but s.getdata() and s.display() work because public members of test stay public in sample.</li>
<li>sample::sum() uses a and b directly: they are public in the base.</li>
<li>Sum = 4 + 6 + 10 + 20 = 40.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class test {                         // base class
public:
    int a, b;
    void getdata();
    void display();
};

class sample : public test {         // single inheritance
public:
    int x, y;
    void getinfo();
    void dis();
    void sum();
};

void test::getdata()   { cout &lt;&lt; "Enter a &amp; b: "; cin &gt;&gt; a &gt;&gt; b; cout &lt;&lt; endl; }
void test::display()   { cout &lt;&lt; "a=" &lt;&lt; a &lt;&lt; endl &lt;&lt; "b=" &lt;&lt; b &lt;&lt; endl; }
void sample::getinfo() { cout &lt;&lt; "Enter x &amp; y: "; cin &gt;&gt; x &gt;&gt; y; cout &lt;&lt; endl; }
void sample::dis()     { cout &lt;&lt; "x=" &lt;&lt; x &lt;&lt; endl &lt;&lt; "y=" &lt;&lt; y &lt;&lt; endl; }
void sample::sum()     { int s = a + b + x + y; cout &lt;&lt; "Sum=" &lt;&lt; s &lt;&lt; endl; }   // a, b inherited

int main() {
    sample s;
    s.getdata();      // inherited from test
    s.display();      // inherited from test
    s.getinfo();
    s.dis();
    s.sum();
    return 0;
}</code></pre>
<p>Output (the typed input 4 6 and 10 20 is not echoed):</p>
<pre><code>Enter a &amp; b: 
a=4
b=6
Enter x &amp; y: 
x=10
y=20
Sum=40</code></pre>
<p class="ans">Answer: Sum=40.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides: multilevel, a name hidden at two levels)</p>
<p class="q">publication (bookno, getdata, putdata) is inherited by author (aname, its own getdata), which is inherited by test (display). In main, <code>t.getdata()</code> is called on a test object. Which getdata() runs? Input: 501 and Balaguruswamy.</p>
<p class="sol">Solution</p>
<ol><li>Name lookup starts in test, finds no getdata, moves up to author and stops there: author::getdata() runs. It <b>hides</b> publication::getdata().</li>
<li>author::getdata() calls publication::getdata() explicitly with the scope resolution operator, so both the book number and the author name are read.</li>
<li>t.putdata() is found only in publication, so it prints 501; display() then prints both.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class publication {
public:
    int bookno;
    void getdata() { cout &lt;&lt; "Enter Book Number: "; cin &gt;&gt; bookno; cout &lt;&lt; endl; }
    void putdata() { cout &lt;&lt; bookno &lt;&lt; endl; }
};

class author : public publication {
public:
    char aname[20];
    void getdata() {                     // hides publication::getdata
        publication::getdata();          // call the base version explicitly
        cout &lt;&lt; "Enter author name: "; cin &gt;&gt; aname; cout &lt;&lt; endl;
    }
};

class test : public author {             // publication -&gt; author -&gt; test
public:
    void display() {
        cout &lt;&lt; "Book Number:" &lt;&lt; bookno &lt;&lt; endl;
        cout &lt;&lt; "Author Name:" &lt;&lt; aname &lt;&lt; endl;
    }
};

int main() {
    test t;
    t.getdata();             // which getdata? the nearest one: author::getdata
    t.putdata();
    t.display();
    return 0;
}</code></pre>
<pre><code>Enter Book Number: 
Enter author name: 
501
Book Number:501
Author Name:Balaguruswamy</code></pre>
<p class="ans">Answer: the nearest getdata() (author's) runs. The slide also calls <code>t.author::getdata()</code> a second time, which simply reads both values again.</p></div>
<div class="box warn"><p class="t">Slide check</p><p>The multilevel slide calls t.getdata() and then t.author::getdata() again, so the program asks for the book number and author name <b>twice</b>. That is legal, just repetitive; the second call is not needed.</p></div>

<h3>Hybrid inheritance (the slide example)</h3>
<svg viewBox="0 0 520 220" class="fig" role="img" aria-label="Hybrid inheritance from the class slides: lecturer is the base of department (multilevel), and student inherits from both department and marks (multiple).">
<defs><marker id="ar41b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="60" y="15" width="120" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="120" y="37" text-anchor="middle" font-size="13" class="t-blue">lecturer</text>
<rect x="60" y="95" width="120" height="34" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="120" y="117" text-anchor="middle" font-size="13" class="t-purple">department</text>
<rect x="300" y="95" width="120" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="360" y="117" text-anchor="middle" font-size="13" class="t-blue">marks</text>
<rect x="180" y="175" width="120" height="34" rx="6" class="s-green f-green" stroke-width="2"/><text x="240" y="197" text-anchor="middle" font-size="13" class="t-green">student</text>
<g stroke="currentColor" stroke-width="1.5" fill="none">
<line x1="120" y1="95" x2="120" y2="51" marker-end="url(#ar41b)"/>
<line x1="215" y1="175" x2="140" y2="131" marker-end="url(#ar41b)"/>
<line x1="265" y1="175" x2="340" y2="131" marker-end="url(#ar41b)"/>
</g>
<rect x="15" y="8" width="185" height="130" rx="10" class="s-purple" fill="none" stroke-dasharray="5 4"/>
<text x="300" y="40" font-size="12" class="t-purple">dashed box:</text><text x="300" y="56" font-size="12" class="t-purple">multilevel part</text>
<text x="330" y="168" font-size="12" class="t-green">student: multiple part</text>
</svg>
<div class="wex"><p class="lab">Worked example 7 (from your class slides: hybrid)</p>
<p class="q">lecturer to department is multilevel; student inherits department and marks (multiple). Every class has getdata() and putdata(). Show how student calls the right base versions. Input: Singh, IT, Anu 263, marks 78 85 91.</p>
<p class="sol">Solution</p>
<ol><li>student has two bases that both define getdata(), so student must define its own and call <code>department::getdata()</code> and <code>marks::getdata()</code> by name.</li>
<li>department::getdata() in turn calls lecturer::getdata(): the chain runs upward.</li>
<li>lecturer_name is private in lecturer, so only lecturer's own functions touch it; the derived classes call putdata() instead.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class lecturer {
    char lecturer_name[20];
public:
    void getdata() { cout &lt;&lt; "Enter Lecturer name: "; cin &gt;&gt; lecturer_name; cout &lt;&lt; endl; }
    void putdata() { cout &lt;&lt; "Lecturer name is " &lt;&lt; lecturer_name &lt;&lt; endl; }
};

class department : public lecturer {          // multilevel part
    char department_name[20];
public:
    void getdata() { lecturer::getdata(); cout &lt;&lt; "Enter Department name: "; cin &gt;&gt; department_name; cout &lt;&lt; endl; }
    void putdata() { lecturer::putdata(); cout &lt;&lt; "Department name is " &lt;&lt; department_name &lt;&lt; endl; }
};

class marks {
public:
    int mark1, mark2, mark3;
    void getdata() { cout &lt;&lt; "Enter the marks for 3 subjects: "; cin &gt;&gt; mark1 &gt;&gt; mark2 &gt;&gt; mark3; cout &lt;&lt; endl; }
    void putdata() { cout &lt;&lt; "Marks: " &lt;&lt; mark1 &lt;&lt; "\t" &lt;&lt; mark2 &lt;&lt; "\t" &lt;&lt; mark3 &lt;&lt; endl; }
};

class student : public department, public marks {   // multiple part
    int roll_no;
    char student_name[20];
public:
    void getdata() {
        department::getdata();
        cout &lt;&lt; "Enter the student name and roll no: "; cin &gt;&gt; student_name &gt;&gt; roll_no; cout &lt;&lt; endl;
        marks::getdata();
    }
    void putdata() {
        department::putdata();
        cout &lt;&lt; "Name &amp; roll no: " &lt;&lt; student_name &lt;&lt; "\t" &lt;&lt; roll_no &lt;&lt; endl;
        marks::putdata();
    }
};

int main() {
    student s;
    s.getdata();
    s.putdata();
    return 0;
}</code></pre>
<pre><code>Enter Lecturer name: 
Enter Department name: 
Enter the student name and roll no: 
Enter the marks for 3 subjects: 
Lecturer name is Singh
Department name is IT
Name &amp; roll no: Anu	263
Marks: 78	85	91</code></pre>
<p class="ans">Answer: hybrid = multilevel (lecturer, department, student) + multiple (department and marks into student).</p></div>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q7(a) (10 marks)</p><p>Base Vehicle (ID, name, distance); derived Bus (passengers, fare per passenger, revenue = passengers x fare) and Taxi (fare per km, revenue = distance x fare per km). Read, compute, display, and identify the type of inheritance.</p></div>
<div class="wex"><p class="lab">Worked example 8 (FAT D2 Q7(a), solved)</p>
<p class="q">Bus: 420 passengers at 25 each over 180 km. Taxi: 140 km at 18.5 per km.</p>
<p class="sol">Solution</p>
<ol><li>distance is protected in Vehicle so Taxi::revenue() can multiply it directly.</li>
<li>Bus revenue = 420 x 25 = 10500. Taxi revenue = 140 x 18.5 = 2590.</li>
<li>One base, two derived classes: hierarchical inheritance.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Vehicle {                                   // base class
protected:
    int vehicleID;
    string vehicleName;
    double distance;                              // km
public:
    void readVehicle(int id, string n, double d) { vehicleID = id; vehicleName = n; distance = d; }
    void showVehicle() {
        cout &lt;&lt; "ID " &lt;&lt; vehicleID &lt;&lt; ", " &lt;&lt; vehicleName &lt;&lt; ", " &lt;&lt; distance &lt;&lt; " km" &lt;&lt; endl;
    }
};

class Bus : public Vehicle {                      // Vehicle -&gt; Bus
    int passengers;
    double farePerPassenger;
public:
    void readBus(int p, double f) { passengers = p; farePerPassenger = f; }
    double revenue() { return passengers * farePerPassenger; }
    void display() { showVehicle(); cout &lt;&lt; "Bus revenue = " &lt;&lt; revenue() &lt;&lt; endl; }
};

class Taxi : public Vehicle {                     // Vehicle -&gt; Taxi
    double farePerKm;
public:
    void readTaxi(double f) { farePerKm = f; }
    double revenue() { return distance * farePerKm; }   // uses protected distance
    void display() { showVehicle(); cout &lt;&lt; "Taxi revenue = " &lt;&lt; revenue() &lt;&lt; endl; }
};

int main() {
    Bus b;  b.readVehicle(101, "City Bus 21G", 180); b.readBus(420, 25);
    Taxi t; t.readVehicle(202, "Taxi TN-09", 140);    t.readTaxi(18.5);
    b.display();
    t.display();
    cout &lt;&lt; "Type: hierarchical inheritance (one base, two derived classes)" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>ID 101, City Bus 21G, 180 km
Bus revenue = 10500
ID 202, Taxi TN-09, 140 km
Taxi revenue = 2590
Type: hierarchical inheritance (one base, two derived classes)</code></pre>
<p class="ans">Answer: 10500 and 2590; hierarchical inheritance.</p></div>

<h2>4. Predict the output</h2>
<p>Try each one before you open it. These are the "write the output" questions CAT-2 likes.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class A {
protected: int v = 1;
public:    void show() { cout &lt;&lt; "A:" &lt;&lt; v &lt;&lt; endl; }
};
class B : public A {
public: void inc() { v += 10; }
};
class C : public B {
public: void show() { cout &lt;&lt; "C:" &lt;&lt; v * 2 &lt;&lt; endl; }
};
int main() {
    C c;
    c.inc();
    c.show();
    c.A::show();
    c.B::show();
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>C:22
A:11
A:11</code></pre>
<p>c.inc() changes the single inherited v from 1 to 11. c.show() finds C::show first (C hides A::show): 11 x 2 = 22. c.A::show() names A's version: 11. c.B::show(): B has no show of its own, so lookup continues up to A: 11 again.</p></div></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Base { private: int secret = 1; protected: int p = 2; };
class Derived : public Base { int own = 3; };
int main() {
    cout &lt;&lt; "sizeof(Base) = " &lt;&lt; sizeof(Base) &lt;&lt; endl;
    cout &lt;&lt; "sizeof(Derived) = " &lt;&lt; sizeof(Derived) &lt;&lt; endl;   // secret is inside too
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>sizeof(Base) = 8
sizeof(Derived) = 12</code></pre>
<p>Base holds two ints (8 bytes on this machine). Derived holds Base's two ints <b>including the private secret</b> plus its own int: 12 bytes. This proves private members are inherited (they occupy space) even though Derived cannot name them.</p></div></div>
<details class="ans"><summary>Quick check: class C : public A, B { }; what is B's mode?</summary><p>Private. The mode does not carry over the comma; each base needs its own keyword.</p></details>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing <code>class C : public A, B</code>: B is then inherited <b>privately</b> (default for class). Repeat public for each base.</li>
<li>Saying private members are "not inherited". They are inherited (they take space in the object) but not accessible by name.</li>
<li>Confusing protected inheritance with protected members.</li>
<li>Drawing the inheritance arrow the wrong way in diagrams: the arrow points from the derived class to the base class (as in UML). Label your diagram if unsure.</li>
<li>Calling a multipath diagram "multiple inheritance": multiple means one class with several direct bases; multipath means the same base is reached by two paths.</li>
<li>Thinking private or protected inheritance stops the derived class's own functions from using public/protected base members. It does not; it changes what outsiders see.</li>
<li>Copying the slides' <code>void main()</code> and <code>iostream.h</code> into the exam: write standard C++.</li>
<li>Forgetting that a derived-class function with the same name <b>hides</b> the base version (t.getdata() runs the nearest one).</li>
</ul></div>

<div class="cards">
<div class="card2 blue"><b>Single</b>Manager : Employee. One arrow.</div>
<div class="card2 purple"><b>Multilevel</b>Student, Test, Result. A chain; the middle class is both derived and base.</div>
<div class="card2 green"><b>Multiple</b>Result : Academic, Sports. Comma-separated list, one mode each.</div>
<div class="card2 amber"><b>Hierarchical</b>Bus and Taxi from Vehicle. Shared code lives once in the base.</div>
<div class="card2 red"><b>Multipath</b>D from B and C, both from A: duplicate A unless virtual (next lesson).</div>
<div class="card2 teal"><b>Hybrid</b>Any mix, e.g. lecturer, department, marks, student.</div>
</div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Public member, protected inheritance: becomes?</div><div class="bk">protected (the mode is a ceiling)</div></div>
<div class="flip"><div class="fr">Protected member, private inheritance: becomes?</div><div class="bk">private in the derived class</div></div>
<div class="flip"><div class="fr">Base-private member under any mode?</div><div class="bk">Inherited (takes space) but not accessible by name in Derived</div></div>
<div class="flip"><div class="fr">Default mode for class D : B ?</div><div class="bk">private (for struct: public)</div></div>
<div class="flip"><div class="fr">Not inherited (4 things)</div><div class="bk">Constructors, destructor, assignment operator, friendships</div></div>
<div class="flip"><div class="fr">A to B to C</div><div class="bk">Multilevel inheritance</div></div>
<div class="flip"><div class="fr">One base, three derived</div><div class="bk">Hierarchical inheritance</div></div>
<div class="flip"><div class="fr">Hybrid in the slides</div><div class="bk">lecturer, department (multilevel) + marks into student (multiple)</div></div>
</div>
`,
  quiz: [
    {q: "Under private inheritance, a public member of the base becomes", o: ["public", "protected", "private", "inaccessible"], a: 2, w: "Private inheritance lowers public and protected members to private."},
    {q: "Under protected inheritance, a public member of the base becomes", o: ["public", "protected", "private", "inaccessible"], a: 1, w: "The mode is a ceiling: public is lowered to protected."},
    {q: "A private member of the base class, under public inheritance, is", o: ["public in derived", "protected in derived", "inherited but not accessible in derived", "not inherited at all"], a: 2, w: "It exists inside the derived object but can be used only through base-class functions."},
    {q: "class C : public A, B { }; Here B is inherited as", o: ["public", "private", "protected", "virtual"], a: 1, w: "Each base needs its own mode; the default for a class is private."},
    {q: "Class B derives from A and class C derives from B. This is", o: ["multiple", "hierarchical", "multilevel", "multipath"], a: 2, w: "A chain of single inheritance is multilevel."},
    {q: "Three classes derive from one base class. This is", o: ["multiple", "hierarchical", "hybrid", "multilevel"], a: 1, w: "One base, many derived classes: hierarchical."},
    {q: "Which is NOT inherited by a derived class?", o: ["Protected data members", "Public member functions", "Constructors", "Private data members (as storage)"], a: 2, w: "Constructors, destructor, assignment operator and friendships are not inherited (C++11 can opt in to constructors with a using-declaration)."},
    {q: "Which relationship does public inheritance model?", o: ["has-a", "is-a", "uses-a", "part-of"], a: 1, w: "has-a is composition (member objects)."},
    {q: "A has protected v = 1 and show(); B : public A adds inc() { v += 10; }; C : public B defines its own show() printing v*2. After c.inc(), what does c.B::show() print?", o: ["C:22", "A:11", "A:1", "compile error: B has no show()"], a: 1, w: "B has no show(), so lookup continues to A: A::show prints A:11. C:22 is what plain c.show() prints; A:1 ignores inc(); naming B:: is legal because lookup starts in B and goes upward."},
    {q: "Base has a private int and a protected int; Derived : public Base adds one int. On a machine with 4-byte int, sizeof(Derived) is", o: ["4", "8", "12", "16"], a: 2, w: "All three ints are inside a Derived object, including the private one: 12. 4 would mean only Derived's own member; 8 would mean the private member was not inherited; 16 would need padding or a vptr, which this class has none of."},
    {q: "class D : protected B, where B has a public function f(). Which call compiles?", o: ["d.f() in main", "f() inside a member function of D", "both", "neither"], a: 1, w: "Inside D, f() is protected and usable. From main it is protected, so d.f() fails. That is exactly why the slide comments out s.getdata()."},
    {q: "In CAT-2 D2 Q5, SpecialistDoctor : public MedicalRecord, protected Insurance. Insurance::providerName is public. From main, d.providerName is", o: ["accessible, it is public", "a compile error, it became protected", "accessible because MedicalRecord is public", "a run-time error"], a: 1, w: "Protected inheritance lowers public members of Insurance to protected; main cannot see protected members. The mode of MedicalRecord has no effect on Insurance's members."},
    {q: "Which member of a base class can a derived-class member function NOT name directly?", o: ["public data", "protected data", "private data", "public functions"], a: 2, w: "From the slide's access-control table: derived-class members see protected and public, never private. Friends of the base, however, can see private."},
    {q: "In the slide's multilevel example, test : author : publication, and both author and publication define getdata(). t.getdata() calls", o: ["publication::getdata only", "author::getdata (which itself calls publication::getdata)", "both automatically, base first", "an ambiguity error"], a: 1, w: "Lookup stops at the nearest class that has the name: author. Hiding is not ambiguity: ambiguity needs two candidates at the same level (two different bases)."},
    {q: "The slide's student class inherits department (which inherits lecturer) and marks. This is", o: ["multilevel only", "multiple only", "hybrid", "multipath"], a: 2, w: "It mixes a multilevel chain (lecturer, department, student) with multiple inheritance (department and marks). It is not multipath because no base is reached along two paths."},
    {q: "struct D : B { }; Here B is inherited as", o: ["private", "protected", "public", "virtual"], a: 2, w: "For struct the default mode (and default member access) is public; for class it is private."}
  ],
  exam: [
    {q: 'What is inheritance? Explain the different types of inheritance supported by C++ with block diagrams and syntax. Also tabulate the effect of the visibility modes on base class members.', m: 10, ans: String.raw`
<p><b>Inheritance</b>: mechanism of deriving a new class from an existing one so that the new class acquires the existing members and adds its own; promotes reuse and supports polymorphism.</p>
<p><b>Types</b>: draw the five diagrams from section 3 (single, multilevel, multiple, hierarchical, hybrid/multipath) and write the syntax for each from the table.</p>
<p><b>Visibility table</b>: the 3 x 3 table from section 2, with the rule that private members are never accessible in the derived class and that the inheritance mode acts as a ceiling.</p>
<p>Add one short example, e.g. class Manager : public Employee.</p>`},
    {q: 'Implement multilevel inheritance: class Person (name, age), class Employee derived from Person (employee id, salary), and class Manager derived from Employee (department, bonus percentage). Display all details and the total pay of a manager.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Person {
protected:
    string name;
    int age;
public:
    void getPerson(string n, int a) { name = n; age = a; }
    void showPerson() { cout &lt;&lt; "Name: " &lt;&lt; name &lt;&lt; ", Age: " &lt;&lt; age &lt;&lt; endl; }
};

class Employee : public Person {           // Person -&gt; Employee
protected:
    int empId;
    double salary;
public:
    void getEmployee(int id, double s) { empId = id; salary = s; }
    void showEmployee() { cout &lt;&lt; "Emp ID: " &lt;&lt; empId &lt;&lt; ", Salary: " &lt;&lt; salary &lt;&lt; endl; }
};

class Manager : public Employee {          // Employee -&gt; Manager (multilevel)
    string dept;
    double bonusPct;
public:
    void getManager(string d, double b) { dept = d; bonusPct = b; }
    void showAll() {
        showPerson();
        showEmployee();
        cout &lt;&lt; "Dept: " &lt;&lt; dept &lt;&lt; ", Bonus: " &lt;&lt; salary * bonusPct / 100
             &lt;&lt; ", Total: " &lt;&lt; salary * (1 + bonusPct / 100) &lt;&lt; endl;
    }
};

int main() {
    Manager m;
    m.getPerson("Deepak", 41);
    m.getEmployee(7001, 90000);
    m.getManager("R&amp;D", 12);
    m.showAll();
    return 0;
}</code></pre>
<pre><code>Name: Deepak, Age: 41
Emp ID: 7001, Salary: 90000
Dept: R&amp;D, Bonus: 10800, Total: 100800</code></pre>
<p>Check: bonus = 90000 x 12/100 = 10800; total = 100800. Data members are protected so Manager can use salary directly.</p>`},
    {q: 'Explain public, protected and private inheritance with a program that shows which members of the base class are accessible inside the derived class and from main().', m: 8, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base {
private:   int pri = 1;
protected: int pro = 2;
public:    int pub = 3;
    int getPri() { return pri; }
};

class PubD : public Base {        // pro stays protected, pub stays public
public:
    void show() { cout &lt;&lt; "PubD sees pro=" &lt;&lt; pro &lt;&lt; " pub=" &lt;&lt; pub
                       &lt;&lt; " pri(via getPri)=" &lt;&lt; getPri() &lt;&lt; endl; }
};

class PriD : private Base {       // pro and pub both become private in PriD
public:
    void show() { cout &lt;&lt; "PriD sees pro=" &lt;&lt; pro &lt;&lt; " pub=" &lt;&lt; pub &lt;&lt; endl; }
};

int main() {
    PubD a;
    PriD b;
    a.show();
    b.show();
    cout &lt;&lt; "a.pub from main = " &lt;&lt; a.pub &lt;&lt; endl;   // OK: still public
    // cout &lt;&lt; b.pub;   // ERROR: pub is private in PriD
    // cout &lt;&lt; a.pro;   // ERROR: protected is not visible from main
    return 0;
}</code></pre>
<pre><code>PubD sees pro=2 pub=3 pri(via getPri)=1
PriD sees pro=2 pub=3
a.pub from main = 3</code></pre>
<p>Explain using the table: under public inheritance, pro stays protected and pub stays public, so a.pub is usable from main; under private inheritance both become private in PriD, so b.pub is not usable from main; pri is never accessible by name in either derived class (compile error shown in section 2), only via getPri().</p>`},
    {q: 'Asked in CAT-2 E1 2025-26, Q5 (10 marks). Class Employee has ID, name and basic salary. Implement single inheritance Employee to Manager (management allowance), hierarchical inheritance Employee to Engineer and Intern (technical allowance, stipend) and multilevel inheritance Employee to Engineer to SeniorEngineer. Compute total salaries and explain how the inheritance types support reuse and organisation.', m: 10, ans: String.raw`
<p><b>Design (2 marks)</b>: draw Employee at the top; Manager, Engineer and Intern below it (single + hierarchical); SeniorEngineer below Engineer (multilevel). Data that derived classes compute with (basic) is protected.</p>
<p><b>Program (6 marks)</b>:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Employee {
protected:
    int id; string name; double basic;
public:
    Employee(int i, string n, double b) : id(i), name(n), basic(b) {}
    void showBasic() { cout &lt;&lt; id &lt;&lt; " " &lt;&lt; name &lt;&lt; ", basic " &lt;&lt; basic; }
};

class Manager : public Employee {                 // single
    double mgmtAllowance;
public:
    Manager(int i, string n, double b, double a) : Employee(i, n, b), mgmtAllowance(a) {}
    double total() { return basic + mgmtAllowance; }
};

class Engineer : public Employee {                // hierarchical (with Intern)
protected:
    double techAllowance;
public:
    Engineer(int i, string n, double b, double t) : Employee(i, n, b), techAllowance(t) {}
    double total() { return basic + techAllowance; }
};

class Intern : public Employee {                  // hierarchical
    double stipend;
public:
    Intern(int i, string n, double s) : Employee(i, n, 0), stipend(s) {}
    double total() { return stipend; }
};

class SeniorEngineer : public Engineer {          // multilevel: Employee -&gt; Engineer -&gt; SeniorEngineer
    double leadBonus;
public:
    SeniorEngineer(int i, string n, double b, double t, double lb) : Engineer(i, n, b, t), leadBonus(lb) {}
    double total() { return Engineer::total() + leadBonus; }   // reuse the Engineer formula
};

int main() {
    Manager m(1, "Kavya", 80000, 20000);
    Engineer e(2, "Arjun", 60000, 12000);
    Intern in(3, "Meera", 15000);
    SeniorEngineer s(4, "Ravi", 90000, 15000, 10000);
    m.showBasic();  cout &lt;&lt; " -&gt; total " &lt;&lt; m.total() &lt;&lt; endl;
    e.showBasic();  cout &lt;&lt; " -&gt; total " &lt;&lt; e.total() &lt;&lt; endl;
    in.showBasic(); cout &lt;&lt; " -&gt; total " &lt;&lt; in.total() &lt;&lt; endl;
    s.showBasic();  cout &lt;&lt; " -&gt; total " &lt;&lt; s.total() &lt;&lt; endl;
    cout &lt;&lt; "Payroll = " &lt;&lt; m.total() + e.total() + in.total() + s.total() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>1 Kavya, basic 80000 -&gt; total 100000
2 Arjun, basic 60000 -&gt; total 72000
3 Meera, basic 0 -&gt; total 15000
4 Ravi, basic 90000 -&gt; total 115000
Payroll = 302000</code></pre>
<p>Check: 80000 + 20000 = 100000; 60000 + 12000 = 72000; Intern 15000; 90000 + 15000 + 10000 = 115000; payroll = 302000.</p>
<p><b>Explanation (2 marks)</b>: ID, name and basic are written once in Employee and reused by all four classes (reuse); each role adds only what is different (extensibility); SeniorEngineer::total() reuses Engineer::total() instead of repeating the formula (multilevel reuse); the class tree mirrors the company structure, so the code is organised the way the business is.</p>`},
    {q: 'Asked in CAT-2 D2 2025-26, Q5 (10 marks). From the UML: MedicalRecord (private patientID, protected treatmentPlan, public getMedicalSummary()) and Insurance (private policyNumber and claimAmount, public providerName, protected getClaimAmount(), public getInsuranceDetails() and setClaimAmount()). SpecialistDoctor inherits MedicalRecord publicly and Insurance protectedly. (a) List the members directly accessible inside SpecialistDoctor. (b) Write the classes with approveTreatment() (prints the treatment plan) and processClaim() (prints the claim amount).', m: 10, ans: String.raw`
<p><b>(a) 4 marks.</b> Apply "more restrictive of member access and mode":</p>
<div class="tw"><table><tr><th class="l">Member</th><th>In base</th><th>Mode</th><th>In SpecialistDoctor</th></tr>
<tr><td class="l">patientID</td><td>private</td><td>public</td><td class="r">not accessible</td></tr>
<tr><td class="l">treatmentPlan</td><td>protected</td><td>public</td><td class="y">protected</td></tr>
<tr><td class="l">getMedicalSummary()</td><td>public</td><td>public</td><td class="g">public</td></tr>
<tr><td class="l">policyNumber, claimAmount</td><td>private</td><td>protected</td><td class="r">not accessible</td></tr>
<tr><td class="l">providerName</td><td>public</td><td>protected</td><td class="y">protected</td></tr>
<tr><td class="l">getClaimAmount()</td><td>protected</td><td>protected</td><td class="y">protected</td></tr>
<tr><td class="l">getInsuranceDetails(), setClaimAmount()</td><td>public</td><td>protected</td><td class="y">protected</td></tr></table></div>
<p><b>(b) 6 marks.</b></p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class MedicalRecord {
private:   int patientID = 501;
protected: string treatmentPlan = "Physiotherapy, 6 weeks";
public:    string getMedicalSummary() { return "Patient " + to_string(patientID); }
};

class Insurance {
private:   string policyNumber = "POL-77";
           double claimAmount = 0;
public:    string providerName = "SafeCare";
protected: double getClaimAmount() { return claimAmount; }
public:    void getInsuranceDetails() { cout &lt;&lt; policyNumber &lt;&lt; " by " &lt;&lt; providerName &lt;&lt; endl; }
           void setClaimAmount(double c) { claimAmount = c; }
};

// public MedicalRecord, protected Insurance (as in the UML)
class SpecialistDoctor : public MedicalRecord, protected Insurance {
public:
    void approveTreatment() {
        cout &lt;&lt; getMedicalSummary() &lt;&lt; ": " &lt;&lt; treatmentPlan &lt;&lt; endl;   // protected: OK
    }
    void processClaim(double amt) {
        setClaimAmount(amt);                         // public -&gt; protected here: OK inside
        cout &lt;&lt; "Claim with " &lt;&lt; providerName        // public -&gt; protected: OK inside
             &lt;&lt; " = " &lt;&lt; getClaimAmount() &lt;&lt; endl;   // protected: OK inside
        // patientID, policyNumber, claimAmount: private, NOT accessible here
    }
};

int main() {
    SpecialistDoctor d;
    d.approveTreatment();
    d.processClaim(18500);
    cout &lt;&lt; d.getMedicalSummary() &lt;&lt; endl;   // still public (public inheritance)
    // d.getInsuranceDetails();  ERROR: protected in SpecialistDoctor
    return 0;
}</code></pre>
<pre><code>Patient 501: Physiotherapy, 6 weeks
Claim with SafeCare = 18500
Patient 501</code></pre>`},
    {q: 'Asked in FAT D2 April 2026, Q7(a) (10 marks). Base class Vehicle has vehicle ID, name and distance travelled. Derive Bus (number of passengers, fare per passenger; revenue = passengers x fare) and Taxi (fare per km; revenue = distance x fare per km). Read the data, compute and display the revenue of both vehicles, and identify the type of inheritance.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Vehicle {                                   // base class
protected:
    int vehicleID;
    string vehicleName;
    double distance;                              // km
public:
    void readVehicle(int id, string n, double d) { vehicleID = id; vehicleName = n; distance = d; }
    void showVehicle() {
        cout &lt;&lt; "ID " &lt;&lt; vehicleID &lt;&lt; ", " &lt;&lt; vehicleName &lt;&lt; ", " &lt;&lt; distance &lt;&lt; " km" &lt;&lt; endl;
    }
};

class Bus : public Vehicle {                      // Vehicle -&gt; Bus
    int passengers;
    double farePerPassenger;
public:
    void readBus(int p, double f) { passengers = p; farePerPassenger = f; }
    double revenue() { return passengers * farePerPassenger; }
    void display() { showVehicle(); cout &lt;&lt; "Bus revenue = " &lt;&lt; revenue() &lt;&lt; endl; }
};

class Taxi : public Vehicle {                     // Vehicle -&gt; Taxi
    double farePerKm;
public:
    void readTaxi(double f) { farePerKm = f; }
    double revenue() { return distance * farePerKm; }   // uses protected distance
    void display() { showVehicle(); cout &lt;&lt; "Taxi revenue = " &lt;&lt; revenue() &lt;&lt; endl; }
};

int main() {
    Bus b;  b.readVehicle(101, "City Bus 21G", 180); b.readBus(420, 25);
    Taxi t; t.readVehicle(202, "Taxi TN-09", 140);    t.readTaxi(18.5);
    b.display();
    t.display();
    cout &lt;&lt; "Type: hierarchical inheritance (one base, two derived classes)" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>ID 101, City Bus 21G, 180 km
Bus revenue = 10500
ID 202, Taxi TN-09, 140 km
Taxi revenue = 2590
Type: hierarchical inheritance (one base, two derived classes)</code></pre>
<p>Check: 420 x 25 = 10500; 140 x 18.5 = 2590. <b>Type</b>: hierarchical (one base Vehicle, two derived classes). Marks: classes with correct access 4, revenue functions 3, main and output 2, identifying the type 1. In the exam you may read values with cin instead of fixed arguments; the structure is the same.</p>`},
    {q: 'Differentiate multiple, multilevel, hierarchical and multipath inheritance with a block diagram and a one-line C++ declaration for each. (6 marks)', m: 6, ans: String.raw`
<svg viewBox="0 0 560 150" class="fig" role="img" aria-label="Four small diagrams: multiple, multilevel, hierarchical, multipath">
<g stroke-width="2"><rect x="10" y="10" width="34" height="22" rx="4" class="s-blue f-blue"/><rect x="60" y="10" width="34" height="22" rx="4" class="s-blue f-blue"/><rect x="35" y="90" width="34" height="22" rx="4" class="s-green f-green"/>
<rect x="165" y="5" width="34" height="22" rx="4" class="s-blue f-blue"/><rect x="165" y="50" width="34" height="22" rx="4" class="s-purple f-purple"/><rect x="165" y="95" width="34" height="22" rx="4" class="s-green f-green"/>
<rect x="315" y="10" width="34" height="22" rx="4" class="s-blue f-blue"/><rect x="270" y="90" width="34" height="22" rx="4" class="s-green f-green"/><rect x="360" y="90" width="34" height="22" rx="4" class="s-green f-green"/>
<rect x="475" y="5" width="34" height="22" rx="4" class="s-blue f-blue"/><rect x="430" y="50" width="34" height="22" rx="4" class="s-purple f-purple"/><rect x="520" y="50" width="34" height="22" rx="4" class="s-purple f-purple"/><rect x="475" y="95" width="34" height="22" rx="4" class="s-red f-red"/></g>
<g stroke="currentColor" stroke-width="1.5"><line x1="47" y1="90" x2="30" y2="33"/><line x1="57" y1="90" x2="75" y2="33"/><line x1="182" y1="50" x2="182" y2="28"/><line x1="182" y1="95" x2="182" y2="73"/><line x1="290" y1="90" x2="325" y2="33"/><line x1="375" y1="90" x2="340" y2="33"/><line x1="447" y1="50" x2="485" y2="28"/><line x1="537" y1="50" x2="500" y2="28"/><line x1="485" y1="95" x2="450" y2="73"/><line x1="500" y1="95" x2="535" y2="73"/></g>
<g font-size="12" text-anchor="middle" fill="currentColor"><text x="52" y="140">Multiple</text><text x="182" y="140">Multilevel</text><text x="332" y="140">Hierarchical</text><text x="492" y="140">Multipath</text></g></svg>
<div class="tw"><table><tr><th class="l">Type</th><th class="l">Declaration</th><th class="l">Key feature</th></tr>
<tr><td class="l">Multiple</td><td class="l"><code>class C : public A, public B</code></td><td class="l">one class, several direct bases; same-name members clash</td></tr>
<tr><td class="l">Multilevel</td><td class="l"><code>class B : public A; class C : public B</code></td><td class="l">chain; C gets A's members through B</td></tr>
<tr><td class="l">Hierarchical</td><td class="l"><code>class B : public A; class C : public A</code></td><td class="l">one base shared by many derived classes</td></tr>
<tr><td class="l">Multipath</td><td class="l"><code>class D : public B, public C</code> (B, C from A)</td><td class="l">A reached twice: duplicate copy, fixed with virtual base</td></tr></table></div>
<p>Marks: 1.5 per type (diagram + declaration + feature).</p>`}
  ],
  init: function (root) {
    var acc = root.querySelector('[data-x=acc]'), mode = root.querySelector('[data-x=mode]'), res = root.querySelector('[data-x=res]');
    var rank = {'public': 0, 'protected': 1, 'private': 2};
    function upd() {
      var a = acc.value, m = mode.value, t;
      if (a === 'private') {
        t = 'In Derived: NOT accessible (it is inherited, but only Base\'s own functions and friends can use it).\nFrom main through a Derived object: no.\nIn a class derived from Derived: no.';
      } else {
        var r = rank[a] > rank[m] ? a : m;
        t = 'In Derived the member becomes: ' + r.toUpperCase() + '\n' +
            'Usable inside Derived\'s member functions: yes\n' +
            'Usable from main through a Derived object: ' + (r === 'public' ? 'yes' : 'no') + '\n' +
            'Usable inside a class publicly derived from Derived: ' + (r === 'private' ? 'no' : 'yes');
      }
      res.textContent = t;
      res.style.whiteSpace = 'pre-wrap';
    }
    acc.addEventListener('change', upd);
    mode.addEventListener('change', upd);
    upd();
  }
});

COURSE.lessons.push({
  id: 'm4-2',
  mod: 4,
  title: 'Multipath inheritance, ambiguity and virtual base classes',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">When a class inherits the same name from two places, the compiler cannot decide which one you mean. This lesson shows both kinds of ambiguity and their cures: the scope resolution operator and virtual base classes.</p>

<h2>1. Ambiguity in multiple inheritance</h2>
<p>If two base classes both have a member called info(), a derived object that calls info() is ambiguous. The error is reported at compile time, at the call.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Camera { public: void info() { cout &lt;&lt; "Camera" &lt;&lt; endl; } };
class Phone  { public: void info() { cout &lt;&lt; "Phone"  &lt;&lt; endl; } };
class SmartPhone : public Camera, public Phone { };

int main() {
    SmartPhone s;
    s.info();            // ERROR: which info()? Camera's or Phone's?
    return 0;
}</code></pre>
<pre><code>error: request for member ‘info’ is ambiguous</code></pre>
<svg viewBox="0 0 600 170" class="fig" role="img" aria-label="Ambiguity in multiple inheritance: a SmartPhone object contains a Camera part with info() and a Phone part with info(); the call s.info() points to both and is rejected, while s.Camera::info() points to exactly one.">
<rect x="200" y="15" width="200" height="140" rx="8" class="s-green f-bg" stroke-width="2"/>
<text x="300" y="35" text-anchor="middle" font-size="13" font-weight="600" class="t-green">SmartPhone object s</text>
<rect x="215" y="48" width="170" height="40" rx="5" class="s-blue f-blue"/><text x="300" y="73" text-anchor="middle" font-size="12" class="t-blue">Camera part: info()</text>
<rect x="215" y="100" width="170" height="40" rx="5" class="s-purple f-purple"/><text x="300" y="125" text-anchor="middle" font-size="12" class="t-purple">Phone part: info()</text>
<rect x="15" y="70" width="110" height="34" rx="6" class="s-red f-red" stroke-width="2"/><text x="70" y="92" text-anchor="middle" font-size="13" class="t-red">s.info()</text>
<g stroke-width="1.5" fill="none"><line x1="125" y1="80" x2="213" y2="68" class="s-red" stroke-dasharray="4 3"/><line x1="125" y1="95" x2="213" y2="120" class="s-red" stroke-dasharray="4 3"/></g>
<text x="160" y="150" text-anchor="middle" font-size="12" class="t-red">two candidates: error</text>
<rect x="455" y="48" width="135" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="522" y="73" text-anchor="middle" font-size="12" class="t-green">s.Camera::info()</text>
<line x1="455" y1="68" x2="387" y2="68" class="s-green" stroke-width="2"/>
<text x="522" y="110" text-anchor="middle" font-size="12" class="t-green">one candidate: OK</text>
</svg>
<div class="box tip"><p class="t">Two cures</p>
<ol>
<li><b>Scope resolution at the call</b>: <code>s.Camera::info();</code></li>
<li><b>Override in the derived class</b>: define SmartPhone::info(), which hides both base versions; inside it call <code>Camera::info()</code> and/or <code>Phone::info()</code>.</li>
</ol></div>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Resolve the info() ambiguity both ways.</p>
<p class="sol">Solution</p>
<ol><li>s.Camera::info() names the path explicitly: prints the Camera line.</li>
<li>SmartPhone::info() is found first in the derived class, so s.info() is no longer ambiguous; it calls both base versions in turn.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Camera { public: void info() { cout &lt;&lt; "Camera 48 MP" &lt;&lt; endl; } };
class Phone  { public: void info() { cout &lt;&lt; "Phone 5G" &lt;&lt; endl; } };

class SmartPhone : public Camera, public Phone {
public:
    void info() {                    // fix 2: override in the derived class
        Camera::info();              // and call each base version by name
        Phone::info();
    }
};

int main() {
    SmartPhone s;
    s.Camera::info();                // fix 1: scope resolution at the call
    cout &lt;&lt; "---" &lt;&lt; endl;
    s.info();                        // now unambiguous: SmartPhone::info hides both
    return 0;
}</code></pre>
<pre><code>Camera 48 MP
---
Camera 48 MP
Phone 5G</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 1b (from your class slides: ambiguity in multiple inheritance)</p>
<p class="q">base1 and base2 both have a public int i and a function disp(); deri inherits both. The slide comments out <code>d.i=10;</code> and <code>d.disp();</code>. Why, and what does the corrected program print?</p>
<p class="sol">Solution</p>
<ol><li>A deri object has <b>two</b> different i's and two disp()'s, one from each base. <code>d.i</code> names neither, so the compiler stops (the slide's "RESULT: AMBIGUITY ERROR OCCURRED").</li>
<li>Qualifying with the base name picks one: <code>d.base1::i = 10; d.base2::i = 20;</code></li>
<li>Each disp() prints its own i.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class base1 {
public:
    int i;
    void disp() { cout &lt;&lt; "base1 value " &lt;&lt; i &lt;&lt; endl; }
};
class base2 {
public:
    int i;
    void disp() { cout &lt;&lt; "base2 value " &lt;&lt; i &lt;&lt; endl; }
};
class deri : public base1, public base2 { };

int main() {
    deri d;
    // d.i = 10;      not allowed: ambiguous
    // d.disp();      not allowed: ambiguous
    d.base1::i = 10;
    d.base2::i = 20;
    d.base1::disp();
    d.base2::disp();
    return 0;
}</code></pre>
<pre><code>base1 value 10
base2 value 20</code></pre>
<p>Un-commenting <code>d.i = 10;</code> gives the compile error:</p>
<pre><code>error: request for member ‘i’ is ambiguous</code></pre>
<p class="ans">Answer: base1 value 10, base2 value 20. Here the two i's are genuinely different data (not a diamond), so scope resolution is the right fix; a virtual base would not help because there is no common base.</p></div>

<h2>2. Multipath (diamond) inheritance</h2>
<svg viewBox="0 0 640 230" class="fig" role="img" aria-label="Left: the diamond class diagram, TA derives from Student and Employee which both derive from Person. Right: memory of a TA object without virtual (two Person parts, red) and with virtual (one shared Person part, green).">
<defs><marker id="ar42" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<g stroke-width="2">
<rect x="100" y="12" width="90" height="28" rx="6" class="s-blue f-blue"/><rect x="15" y="80" width="90" height="28" rx="6" class="s-purple f-purple"/><rect x="185" y="80" width="90" height="28" rx="6" class="s-purple f-purple"/><rect x="100" y="150" width="90" height="28" rx="6" class="s-green f-green"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="60" y1="80" x2="128" y2="42" marker-end="url(#ar42)"/><line x1="230" y1="80" x2="162" y2="42" marker-end="url(#ar42)"/>
<line x1="132" y1="150" x2="72" y2="110" marker-end="url(#ar42)"/><line x1="158" y1="150" x2="218" y2="110" marker-end="url(#ar42)"/>
</g>
<g font-size="13" text-anchor="middle"><text x="145" y="31" class="t-blue">Person</text><text x="60" y="99" class="t-purple">Student</text><text x="230" y="99" class="t-purple">Employee</text><text x="145" y="169" class="t-green">TA</text></g>
<text x="145" y="205" text-anchor="middle" font-size="12" class="t-mute">two paths from TA up to Person</text>
<rect x="320" y="12" width="145" height="200" rx="8" class="s-red f-bg" stroke-width="2"/>
<text x="392" y="32" text-anchor="middle" font-size="12" font-weight="600" class="t-red">TA, no virtual</text>
<rect x="332" y="42" width="121" height="64" rx="5" class="s-purple f-purple"/><text x="342" y="60" font-size="11" class="t-purple">Student part</text>
<rect x="342" y="68" width="101" height="30" rx="4" class="s-red f-red"/><text x="392" y="88" text-anchor="middle" font-size="11" class="t-red">Person #1: age</text>
<rect x="332" y="114" width="121" height="64" rx="5" class="s-purple f-purple"/><text x="342" y="132" font-size="11" class="t-purple">Employee part</text>
<rect x="342" y="140" width="101" height="30" rx="4" class="s-red f-red"/><text x="392" y="160" text-anchor="middle" font-size="11" class="t-red">Person #2: age</text>
<text x="392" y="200" text-anchor="middle" font-size="11" class="t-red">t.age is ambiguous</text>
<rect x="480" y="12" width="150" height="200" rx="8" class="s-green f-bg" stroke-width="2"/>
<text x="555" y="32" text-anchor="middle" font-size="12" font-weight="600" class="t-green">TA, virtual Person</text>
<rect x="492" y="42" width="126" height="36" rx="5" class="s-purple f-purple"/><text x="502" y="58" font-size="11" class="t-purple">Student part</text><text x="502" y="72" font-size="10" class="t-mute">+ hidden pointer</text>
<rect x="492" y="84" width="126" height="36" rx="5" class="s-purple f-purple"/><text x="502" y="100" font-size="11" class="t-purple">Employee part</text><text x="502" y="114" font-size="10" class="t-mute">+ hidden pointer</text>
<rect x="502" y="134" width="106" height="34" rx="4" class="s-green f-green"/><text x="555" y="156" text-anchor="middle" font-size="11" class="t-green">ONE Person: age</text>
<text x="555" y="200" text-anchor="middle" font-size="11" class="t-green">t.age is fine</text>
</svg>
<p>A teaching assistant (TA) is both a Student and an Employee, and each of those is a Person. Without special care, a TA object contains <b>two</b> Person sub-objects, one through each path. Any use of a Person member, such as age, is ambiguous.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Person { public: int age; };
class Student : public Person { };
class Employee : public Person { };
class TA : public Student, public Employee { };   // multipath: TA gets Person twice

int main() {
    TA t;
    t.age = 22;          // ERROR: request for member age is ambiguous
    return 0;
}</code></pre>
<pre><code>error: request for member ‘age’ is ambiguous</code></pre>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Use the scope resolution operator on the diamond. How many Person objects are built, and how many ages exist?</p>
<p class="sol">Solution</p>
<ol><li>Each path builds its own Person, so "Person constructed" prints twice.</li>
<li>t.Student::age and t.Employee::age compile, but they are two different variables (22 and 23): the duplication is still there, and memory is wasted.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Person {
public:
    int age;
    Person() { cout &lt;&lt; "Person constructed" &lt;&lt; endl; }
};
class Student : public Person { };
class Employee : public Person { };
class TA : public Student, public Employee { };

int main() {
    TA t;                            // two Person sub-objects are built
    t.Student::age = 22;             // fix by naming the path...
    t.Employee::age = 23;            // ...but there really are TWO ages
    cout &lt;&lt; "Student path age = " &lt;&lt; t.Student::age &lt;&lt; endl;
    cout &lt;&lt; "Employee path age = " &lt;&lt; t.Employee::age &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Person constructed
Person constructed
Student path age = 22
Employee path age = 23</code></pre>
<p class="ans">Answer: two Person objects, two different ages. Scope resolution only removes the compile error; it does not remove the duplicate.</p></div>

<div class="wex"><p class="lab">Worked example 2b (from your class slides: "Which display() function will be called?")</p>
<p class="q">A has display(); B and C inherit A; D inherits B and C. main calls obj.display(). What happens, and what is the slide's fix?</p>
<p class="sol">Solution</p>
<ol><li>Without virtual, D contains two A sub-objects, so there are two display() functions reachable: one via B, one via C. The call is ambiguous even though both print the same text.</li>
<li>The slide's fix: <code>class B : virtual public A</code> and <code>class C : virtual public A</code>. Now D has one A, so obj.display() is A's display().</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class A { public: void display() { cout &lt;&lt; "Class A" &lt;&lt; endl; } };
class B : public A { };
class C : public A { };
class D : public B, public C { };
int main() {
    D obj;
    obj.display();     // Ambiguity! Which display()?
    return 0;
}</code></pre>
<pre><code>error: request for member ‘display’ is ambiguous</code></pre>
<p>With the two virtual keywords added (nothing else changed):</p>
<pre><code>Class A</code></pre>
<p class="ans">Answer: compile-time ambiguity; after virtual inheritance it prints Class A.</p></div>

<h3>Predict the output</h3>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class P { public: int n = 0; };
class Q : public P { };
class R : public P { };
class S : public Q, public R { };
int main() {
    S s;
    s.Q::n = 5;
    s.R::n += 2;
    cout &lt;&lt; s.Q::n &lt;&lt; " " &lt;&lt; s.R::n &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>5 2</code></pre>
<p>No virtual: S has two P's. s.Q::n is set to 5 in the first copy; s.R::n += 2 changes the <b>second</b> copy from 0 to 2. The two never affect each other. With <code>virtual public P</code> on Q and R, the answer would be <b>7 7</b>.</p></div></div>

<h2>3. Virtual base classes</h2>
<div class="box def"><p class="t">Definition (from your class slides)</p><p>A <b>virtual base class</b> is a base class declared with the keyword <b>virtual</b> in the inheritance list. It avoids the <b>diamond problem</b> (a class derived from two classes that share a common base, giving ambiguity and duplication): only <b>one instance</b> of the common base is inherited, however many times it is mentioned in the chain.</p></div>
<div class="box formula"><p class="t">Syntax to memorise</p>
<pre><code>class Student  : virtual public Person { };
class Employee : public virtual Person { };
class TA : public Student, public Employee { };   // only ONE Person inside a TA</code></pre>
<ul>
<li>Declaring the common base as <b>virtual</b> in the <b>intermediate</b> classes (Student and Employee) makes them share one copy of Person in any class that inherits both.</li>
<li>The keyword goes on the paths into the shared base, not on TA's base list.</li>
<li>The virtual base is constructed <b>first</b>, and by the <b>most-derived</b> class (lesson m4-3).</li>
<li>"virtual public" and "public virtual" mean the same.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Repeat with virtual inheritance.</p>
<p class="sol">Solution</p>
<ol><li>"Person constructed" now prints once.</li>
<li>t.age = 22 is legal: only one age exists.</li>
<li>Setting t.Employee::age = 30 changes that same variable, so t.Student::age also reads 30.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Person {
public:
    int age;
    Person() { cout &lt;&lt; "Person constructed" &lt;&lt; endl; }
};
class Student : virtual public Person { };    // virtual base class
class Employee : public virtual Person { };   // (order of the two keywords does not matter)
class TA : public Student, public Employee { };

int main() {
    TA t;                            // only ONE Person sub-object
    t.age = 22;                      // no ambiguity now
    cout &lt;&lt; "age = " &lt;&lt; t.age &lt;&lt; endl;
    t.Employee::age = 30;            // same variable, whichever path is named
    cout &lt;&lt; "Student path age = " &lt;&lt; t.Student::age &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Person constructed
age = 22
Student path age = 30</code></pre>
<p class="ans">Answer: one Person, one age.</p></div>

<div class="wex"><p class="lab">Worked example 4 (textbook student result)</p>
<p class="q">Student is the base of Test and Sports; Result derives from both. Use a virtual base so that putRoll() is not ambiguous.</p>
<p class="sol">Solution</p>
<ol><li>Test and Sports inherit Student virtually; Result inherits Test and Sports normally.</li>
<li>Total = 27.5 + 33 + 6 = 66.5.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Student {
protected:
    int roll;
public:
    void getRoll(int r) { roll = r; }
    void putRoll() { cout &lt;&lt; "Roll No: " &lt;&lt; roll &lt;&lt; endl; }
};

class Test : virtual public Student {
protected:
    float part1, part2;
public:
    void getMarks(float a, float b) { part1 = a; part2 = b; }
    void putMarks() { cout &lt;&lt; "Marks: " &lt;&lt; part1 &lt;&lt; " and " &lt;&lt; part2 &lt;&lt; endl; }
};

class Sports : public virtual Student {
protected:
    float score;
public:
    void getScore(float s) { score = s; }
    void putScore() { cout &lt;&lt; "Sports weightage: " &lt;&lt; score &lt;&lt; endl; }
};

class Result : public Test, public Sports {
    float total;
public:
    void display() {
        total = part1 + part2 + score;
        putRoll();                 // unambiguous because Student is a virtual base
        putMarks();
        putScore();
        cout &lt;&lt; "Total score: " &lt;&lt; total &lt;&lt; endl;
    }
};

int main() {
    Result r;
    r.getRoll(678);
    r.getMarks(27.5, 33.0);
    r.getScore(6.0);
    r.display();
    return 0;
}</code></pre>
<pre><code>Roll No: 678
Marks: 27.5 and 33
Sports weightage: 6
Total score: 66.5</code></pre>
<p class="ans">Answer: as shown. Without the two virtual keywords, putRoll() and roll would be ambiguous.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: A, B, C, D with virtual base)</p>
<p class="q">A has x with getdata()/display(); B : public virtual A adds float y; C : public virtual A adds a string; D : public B, public C. Each getdata() calls A::getdata() first, and D::getdata() calls B::getdata() then C::getdata(). Run it, typing 7, 2.5, 9, Vellore.</p>
<p class="sol">Solution</p>
<ol><li>Because A is virtual, D holds only one x.</li>
<li>But D::getdata() runs B::getdata() <b>and</b> C::getdata(), and each of those calls A::getdata(). So the integer is asked for <b>twice</b>; the second value (9) overwrites the first (7).</li>
<li>Likewise display() prints the integer twice.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class A {
protected:
    int x;
public:
    void getdata() { cout &lt;&lt; "Enter an integer: "; cin &gt;&gt; x; cout &lt;&lt; endl; }
    void display() { cout &lt;&lt; "Integer: " &lt;&lt; x &lt;&lt; endl; }
};
class B : public virtual A {
protected:
    float y;
public:
    void getdata() { A::getdata(); cout &lt;&lt; "Enter a floating point value: "; cin &gt;&gt; y; cout &lt;&lt; endl; }
    void display() { A::display(); cout &lt;&lt; "Real Number: " &lt;&lt; y &lt;&lt; endl; }
};
class C : public virtual A {
protected:
    char name[20];
public:
    void getdata() { A::getdata(); cout &lt;&lt; "Enter a string: "; cin &gt;&gt; name; cout &lt;&lt; endl; }
    void display() { A::display(); cout &lt;&lt; "String: " &lt;&lt; name &lt;&lt; endl; }
};
class D : public B, public C {
public:
    void getdata() { B::getdata(); C::getdata(); }
    void display() { B::display(); C::display(); }
};

int main() {
    D ob;
    ob.getdata();
    ob.display();
    return 0;
}</code></pre>
<pre><code>Enter an integer: 
Enter a floating point value: 
Enter an integer: 
Enter a string: 
Integer: 9
Real Number: 2.5
Integer: 9
String: Vellore</code></pre>
<p class="ans">Answer: one copy of x, but it is read twice and printed twice. That is a design flaw, not an ambiguity.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide program (and its colon typos such as <code>void A:getdata()</code>, which must be <code>A::getdata()</code>) asks for the integer twice. The virtual base removes the <b>duplicate data</b>, not the <b>duplicate call</b>. Fix: give B and C functions that handle only their own part, and let D call A's part exactly once.</p></div>
<div class="wex"><p class="lab">Worked example 6 (the slide program, fixed)</p>
<p class="q">Rewrite so the integer is read and shown once.</p>
<p class="sol">Solution</p>
<ol><li>B and C get getB()/getC() that touch only y and name.</li>
<li>D::getdata() calls getA(), getB(), getC(): A's part exactly once.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class A {
protected:
    int x;
public:
    void getA(int v) { x = v; }
    void showA() { cout &lt;&lt; "Integer: " &lt;&lt; x &lt;&lt; endl; }
};
class B : public virtual A {
protected:
    float y;
public:
    void getB(float v) { y = v; }               // only B's OWN part
    void showB() { cout &lt;&lt; "Real Number: " &lt;&lt; y &lt;&lt; endl; }
};
class C : public virtual A {
protected:
    string name;
public:
    void getC(string s) { name = s; }           // only C's OWN part
    void showC() { cout &lt;&lt; "String: " &lt;&lt; name &lt;&lt; endl; }
};
class D : public B, public C {
public:
    void getdata(int a, float b, string c) { getA(a); getB(b); getC(c); }   // A exactly once
    void display() { showA(); showB(); showC(); }
};

int main() {
    D ob;
    ob.getdata(7, 2.5, "Vellore");
    ob.display();
    return 0;
}</code></pre>
<pre><code>Integer: 7
Real Number: 2.5
String: Vellore</code></pre>
<p class="ans">Answer: each value appears once.</p></div>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q7(b) (10 marks)</p><p>Farm (ID, farmer name, land area) is inherited publicly by CropProduction (yield in tons) and Irrigation (water used in litres); FarmAnalysis inherits both. Compute yield per acre = yield / area and water efficiency = yield / water, and display everything.</p></div>
<p>This is a diamond. Click through how to spot it and what to do:</p>
<div class="steps">
<div class="st"><b>Step 1.</b> Draw it: Farm at the top, CropProduction and Irrigation in the middle, FarmAnalysis at the bottom. Two paths from FarmAnalysis to Farm: <span class="hl-r">multipath</span>.</div>
<div class="st"><b>Step 2.</b> Without virtual, FarmAnalysis would hold <b>two</b> farmID, farmer and area. Calling readFarm() or using area inside FarmAnalysis would be a compile-time ambiguity.</div>
<div class="st"><b>Step 3.</b> Write <code>class CropProduction : virtual public Farm</code> and <code>class Irrigation : virtual public Farm</code>. The question says "publicly"; adding virtual keeps it public.</div>
<div class="st"><b>Step 4.</b> FarmAnalysis : public CropProduction, public Irrigation (no virtual needed here).</div>
<div class="st"><b>Step 5.</b> Compute with the numbers: area 25 acres, yield 80 t, water 400000 L. Yield per acre = 80 / 25 = <b>3.2</b> t/acre; efficiency = 80 / 400000 = <b>0.0002</b> t/L (= 0.2 kg per litre).</div>
</div>
<div class="wex"><p class="lab">Worked example 7 (FAT D2 Q7(b), solved)</p>
<p class="q">Write the program.</p>
<p class="sol">Solution</p>
<ol><li>Data members of every class are protected so FarmAnalysis::display() can use them.</li>
<li>f.readFarm(...) compiles only because Farm is a virtual base (one sub-object).</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Farm {
protected:
    int farmID; string farmer; double area;             // acres
public:
    void readFarm(int id, string f, double a) { farmID = id; farmer = f; area = a; }
};
class CropProduction : virtual public Farm {            // virtual: share one Farm
protected:
    double yieldTons;
public:
    void readYield(double y) { yieldTons = y; }
};
class Irrigation : virtual public Farm {
protected:
    double waterLitres;
public:
    void readWater(double w) { waterLitres = w; }
};
class FarmAnalysis : public CropProduction, public Irrigation {
public:
    void display() {
        cout &lt;&lt; "Farm " &lt;&lt; farmID &lt;&lt; " (" &lt;&lt; farmer &lt;&lt; "), " &lt;&lt; area &lt;&lt; " acres" &lt;&lt; endl;
        cout &lt;&lt; "Yield " &lt;&lt; yieldTons &lt;&lt; " t, water " &lt;&lt; waterLitres &lt;&lt; " L" &lt;&lt; endl;
        cout &lt;&lt; "Yield per acre = " &lt;&lt; yieldTons / area &lt;&lt; " t/acre" &lt;&lt; endl;
        cout &lt;&lt; "Water efficiency = " &lt;&lt; yieldTons / waterLitres &lt;&lt; " t/L" &lt;&lt; endl;
    }
};

int main() {
    FarmAnalysis f;
    f.readFarm(12, "Ramesh", 25);     // unambiguous: one Farm sub-object
    f.readYield(80);
    f.readWater(400000);
    f.display();
    return 0;
}</code></pre>
<pre><code>Farm 12 (Ramesh), 25 acres
Yield 80 t, water 400000 L
Yield per acre = 3.2 t/acre
Water efficiency = 0.0002 t/L</code></pre>
<p class="ans">Answer: 3.2 t/acre and 0.0002 t/L. Remove the two virtual keywords and g++ reports "reference to 'farmID' is ambiguous" (and the same for farmer and area) inside display().</p></div>

<h3>Edge cases worth a mark</h3>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class A { public: A() { cout &lt;&lt; "A "; } };
class B : virtual public A { public: B() { cout &lt;&lt; "B "; } };
class C : public A { public: C() { cout &lt;&lt; "C "; } };      // NOT virtual
class D : public B, public C { public: D() { cout &lt;&lt; "D" &lt;&lt; endl; } };
int main() { D d; return 0; }</code></pre>
<div class="reveal"><button type="button" class="btn">Predict: how many times is A built?</button><div hidden>
<pre><code>A B A C D</code></pre>
<p><b>Twice.</b> Only B's path is virtual, so B shares the virtual A while C still has its own private copy. The virtual A is built first (before any non-virtual base), then B, then C's own A, then C, then D. Both intermediate classes must say virtual.</p></div></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class A { public: int a; };
class B1 : public A { };          class C1 : public A { };
class D1 : public B1, public C1 { };                 // two A's
class B2 : virtual public A { };  class C2 : virtual public A { };
class D2 : public B2, public C2 { };                 // one A, plus hidden pointers
int main() {
    cout &lt;&lt; "sizeof(A)  = " &lt;&lt; sizeof(A) &lt;&lt; endl;
    cout &lt;&lt; "sizeof(D1) = " &lt;&lt; sizeof(D1) &lt;&lt; "  (non-virtual diamond)" &lt;&lt; endl;
    cout &lt;&lt; "sizeof(D2) = " &lt;&lt; sizeof(D2) &lt;&lt; " (virtual diamond, 64-bit g++)" &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show sizes and reason</button><div hidden>
<pre><code>sizeof(A)  = 4
sizeof(D1) = 8  (non-virtual diamond)
sizeof(D2) = 24 (virtual diamond, 64-bit g++)</code></pre>
<p>D1 holds two A's: 2 x 4 = 8 bytes. D2 holds one A but each of B2 and C2 carries a hidden 8-byte pointer used to find the shared A, plus padding: 24 bytes with 64-bit g++. So "virtual saves memory" is true when the shared base is large; for a tiny base the pointers can cost more. The real gain is <b>one consistent copy</b> of the data.</p></div></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Scope resolution (B::x)</th><th class="l">Virtual base class</th></tr>
<tr><td class="l">Copies of the common base</td><td class="l r">two</td><td class="l g">one</td></tr>
<tr><td class="l">Compile error removed?</td><td class="l y">yes, at each use</td><td class="l g">yes, everywhere</td></tr>
<tr><td class="l">Memory wasted</td><td class="l r">yes (duplicate data)</td><td class="l g">no (a small pointer overhead instead)</td></tr>
<tr><td class="l">Data consistent?</td><td class="l r">no: two ages can differ</td><td class="l g">yes: one age</td></tr>
<tr><td class="l">Where written</td><td class="l y">at every access</td><td class="l g">once, in the intermediate classes</td></tr>
<tr><td class="l">Also fixes multiple inheritance with no common base (base1::i, base2::i)?</td><td class="l g">yes</td><td class="l r">no, there is nothing to share</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing virtual on TA's base list (<code>class TA : virtual public Student, virtual public Employee</code>) and expecting one Person. The virtual keyword must be on the inheritance <em>from Person</em>.</li>
<li>Making only one of the two intermediate classes virtual: you still get two Person copies (one shared, one not).</li>
<li>Confusing a virtual base class with a virtual function. They are unrelated uses of the same keyword.</li>
<li>Thinking the error is at link or run time. Ambiguity is a compile-time error at the point of use.</li>
<li>Believing a virtual base also stops the base's <em>functions</em> from being called twice (the slide's getdata() problem). It only stops the data being duplicated.</li>
<li>Using a virtual base to fix base1::i / base2::i. Those are two unrelated classes; only scope resolution (or overriding) helps.</li>
<li>Saying "ambiguity is caused by hiding". A derived-class function that hides a base function is never ambiguous; ambiguity needs two candidates at the same level.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Diamond problem in one line</div><div class="bk">D reaches A through B and C, so D holds two A's: duplicate data + ambiguous names</div></div>
<div class="flip"><div class="fr">Where does virtual go?</div><div class="bk">On the inheritance from the shared base: class B : virtual public A, class C : virtual public A</div></div>
<div class="flip"><div class="fr">Only B is virtual, C is not: copies of A in D?</div><div class="bk">Two (one shared via B, one private to C)</div></div>
<div class="flip"><div class="fr">d.i is ambiguous between base1 and base2: fix?</div><div class="bk">d.base1::i or d.base2::i (or redefine in deri); no common base, so virtual cannot help</div></div>
<div class="flip"><div class="fr">When is the ambiguity reported?</div><div class="bk">Compile time, at the use (declaring the class is fine)</div></div>
<div class="flip"><div class="fr">Who constructs a virtual base?</div><div class="bk">The most-derived class, before all non-virtual bases</div></div>
<div class="flip"><div class="fr">FAT D2 Q7(b) class pattern?</div><div class="bk">Farm diamond: CropProduction and Irrigation virtual public Farm; FarmAnalysis inherits both</div></div>
</div>
`,
  quiz: [
    {q: "Classes Camera and Phone both define info(). SmartPhone inherits both. s.info() gives", o: ["Camera's version", "Phone's version", "a compile-time ambiguity error", "a run-time error"], a: 2, w: "Two equally good candidates from different bases: ambiguous at compile time."},
    {q: "In the diamond D : B, C with B : A and C : A (no virtual), how many A sub-objects does a D object contain?", o: ["0", "1", "2", "3"], a: 2, w: "One through B and one through C."},
    {q: "To make D contain a single A, the virtual keyword is written", o: ["on D's base list", "on B's and C's inheritance from A", "on A's member functions", "on D's constructor"], a: 1, w: "class B : virtual public A and class C : virtual public A."},
    {q: "obj.B::x for a diamond without virtual inheritance", o: ["removes the duplicate copy", "selects the copy reached through B", "is a syntax error", "selects both copies"], a: 1, w: "It resolves which copy, but both copies still exist."},
    {q: "In a virtual diamond, setting d.C::age = 30 and then reading d.B::age gives", o: ["0", "30", "garbage", "compile error"], a: 1, w: "There is only one age, reached through either path."},
    {q: "Another valid cure for a name clash in multiple inheritance is", o: ["making both bases abstract", "defining the function again in the derived class", "making the function static", "using a friend class"], a: 1, w: "The derived-class version hides the base versions and can call each with Base::f()."}
,
    {q: "In the slide program, base1 and base2 each have public int i; deri : public base1, public base2. Which line compiles?", o: ["d.i = 10;", "d.base1::i = 10;", "d.disp();", "deri::i = 10;"], a: 1, w: "Only a qualified name picks one of the two i's. d.i and d.disp() are ambiguous; deri::i is still ambiguous (and not a static member)."},
    {q: "Q and R inherit P (non-virtually); S inherits Q and R; P has int n = 0. After s.Q::n = 5; s.R::n += 2; the program prints s.Q::n and s.R::n:", o: ["7 7", "5 2", "5 7", "compile error"], a: 1, w: "Two separate P sub-objects: one becomes 5, the other 0 + 2 = 2. 7 7 would be the answer only with virtual inheritance."},
    {q: "B : virtual public A, C : public A (not virtual), D : public B, public C. Each constructor prints its letter. Output of D d;", o: ["A B C D", "A B A C D", "B A C A D", "A A B C D"], a: 1, w: "The virtual A (shared with B) is built first, then B, then C's own non-virtual A, then C, then D. Two A's exist because only one path is virtual."},
    {q: "In the slide's virtual-base program, D::getdata() calls B::getdata() and C::getdata(), each of which calls A::getdata(). How many times is the integer read?", o: ["once, because A is virtual", "twice", "three times", "zero, it is ambiguous"], a: 1, w: "Virtual removes duplicate data, not duplicate calls. Both B's and C's getdata() call A::getdata(), so it runs twice and the second value overwrites the first."},
    {q: "Why can a virtual diamond object be LARGER than the non-virtual one when the shared base is a single int?", o: ["virtual copies the base three times", "each intermediate part stores a hidden pointer (or offset) to find the shared base", "virtual functions add a vtable", "the compiler pads to 64 bytes"], a: 1, w: "Virtual inheritance adds a hidden pointer per path so the one shared base can be located. A vtable belongs to virtual functions, which this example does not have."},
    {q: "FAT D2 Q7(b): FarmAnalysis inherits CropProduction and Irrigation, both from Farm. Where should virtual be written?", o: ["class FarmAnalysis : virtual public CropProduction, virtual public Irrigation", "class CropProduction : virtual public Farm and class Irrigation : virtual public Farm", "on Farm's member functions", "nowhere; C++ removes duplicates automatically"], a: 1, w: "virtual must go on the inheritance from the shared base. Writing it on FarmAnalysis's list changes nothing about Farm; C++ never merges bases by itself."},
    {q: "Which statement about a virtual base class is FALSE?", o: ["It is constructed before non-virtual bases", "It is constructed by the most-derived class", "It is the same thing as a class with virtual functions", "Only one sub-object of it exists in the most-derived object"], a: 2, w: "A virtual base class and a virtual function are unrelated uses of the keyword. The other three statements are true."},
    {q: "Ambiguity in multipath inheritance is detected", o: ["when the class D is declared", "when an ambiguous member is used", "at link time", "at run time"], a: 1, w: "Declaring the diamond is legal; the compiler complains only at the expression that names the duplicated member, such as t.age."}
  ],
  exam: [
    {q: 'Explain the ambiguity that arises in multipath inheritance and how it is resolved using virtual base classes. Write a program in which class Result derives from Test and Sports, both of which derive from Student, and display the total.', m: 10, ans: String.raw`
<p><b>Problem</b>: in the diamond, Result inherits Student's members twice (via Test and via Sports). Any reference to roll or putRoll() is ambiguous and memory is duplicated.</p>
<p><b>Solutions</b>: (1) scope resolution, e.g. Test::roll, which removes the error but keeps two copies; (2) make Student a virtual base class of Test and Sports, so only one copy exists. Draw the diamond diagram.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Student {
protected:
    int roll;
public:
    void getRoll(int r) { roll = r; }
    void putRoll() { cout &lt;&lt; "Roll No: " &lt;&lt; roll &lt;&lt; endl; }
};

class Test : virtual public Student {
protected:
    float part1, part2;
public:
    void getMarks(float a, float b) { part1 = a; part2 = b; }
    void putMarks() { cout &lt;&lt; "Marks: " &lt;&lt; part1 &lt;&lt; " and " &lt;&lt; part2 &lt;&lt; endl; }
};

class Sports : public virtual Student {
protected:
    float score;
public:
    void getScore(float s) { score = s; }
    void putScore() { cout &lt;&lt; "Sports weightage: " &lt;&lt; score &lt;&lt; endl; }
};

class Result : public Test, public Sports {
    float total;
public:
    void display() {
        total = part1 + part2 + score;
        putRoll();                 // unambiguous because Student is a virtual base
        putMarks();
        putScore();
        cout &lt;&lt; "Total score: " &lt;&lt; total &lt;&lt; endl;
    }
};

int main() {
    Result r;
    r.getRoll(678);
    r.getMarks(27.5, 33.0);
    r.getScore(6.0);
    r.display();
    return 0;
}</code></pre>
<pre><code>Roll No: 678
Marks: 27.5 and 33
Sports weightage: 6
Total score: 66.5</code></pre>`},
    {q: 'With a suitable program, explain the ambiguity in multiple inheritance when two base classes have a member function with the same name, and give two ways to resolve it.', m: 6, ans: String.raw`
<p>Error: "request for member info is ambiguous" (section 1). Resolution 1: scope resolution at the call, s.Camera::info(). Resolution 2: redefine info() in the derived class and call the base versions explicitly.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Camera { public: void info() { cout &lt;&lt; "Camera 48 MP" &lt;&lt; endl; } };
class Phone  { public: void info() { cout &lt;&lt; "Phone 5G" &lt;&lt; endl; } };

class SmartPhone : public Camera, public Phone {
public:
    void info() {                    // fix 2: override in the derived class
        Camera::info();              // and call each base version by name
        Phone::info();
    }
};

int main() {
    SmartPhone s;
    s.Camera::info();                // fix 1: scope resolution at the call
    cout &lt;&lt; "---" &lt;&lt; endl;
    s.info();                        // now unambiguous: SmartPhone::info hides both
    return 0;
}</code></pre>
<pre><code>Camera 48 MP
---
Camera 48 MP
Phone 5G</code></pre>`},
    {q: 'Compare the use of the scope resolution operator and virtual base classes for removing ambiguity in multipath inheritance. Support your answer with the output of a program that prints a message from the constructor of the common base class.', m: 8, ans: String.raw`
<p>Without virtual (scope resolution used):</p>
<pre><code>Person constructed
Person constructed
Student path age = 22
Employee path age = 23</code></pre>
<p>With virtual base:</p>
<pre><code>Person constructed
age = 22
Student path age = 30</code></pre>
<p>The constructor message appears twice without virtual (two sub-objects, two independent ages 22 and 23) and once with virtual (one shared age). Then write the comparison table from section 3.</p>`},
    {q: 'Asked in FAT D2 April 2026, Q7(b) (10 marks). Farm (farm ID, farmer name, land area in acres) is inherited publicly by CropProduction (total yield in tons) and Irrigation (water used in litres). FarmAnalysis inherits both. Read the data, compute yield per acre = yield / area and water efficiency = yield / water used, and display everything. Name and handle any problem in this hierarchy.', m: 10, ans: String.raw`
<p><b>Problem (2 marks)</b>: FarmAnalysis reaches Farm through two paths (multipath / diamond), so without care it holds two copies of farmID, farmer and area, and any use of them is ambiguous. <b>Fix</b>: make Farm a virtual base of CropProduction and Irrigation.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Farm {
protected:
    int farmID; string farmer; double area;             // acres
public:
    void readFarm(int id, string f, double a) { farmID = id; farmer = f; area = a; }
};
class CropProduction : virtual public Farm {            // virtual: share one Farm
protected:
    double yieldTons;
public:
    void readYield(double y) { yieldTons = y; }
};
class Irrigation : virtual public Farm {
protected:
    double waterLitres;
public:
    void readWater(double w) { waterLitres = w; }
};
class FarmAnalysis : public CropProduction, public Irrigation {
public:
    void display() {
        cout &lt;&lt; "Farm " &lt;&lt; farmID &lt;&lt; " (" &lt;&lt; farmer &lt;&lt; "), " &lt;&lt; area &lt;&lt; " acres" &lt;&lt; endl;
        cout &lt;&lt; "Yield " &lt;&lt; yieldTons &lt;&lt; " t, water " &lt;&lt; waterLitres &lt;&lt; " L" &lt;&lt; endl;
        cout &lt;&lt; "Yield per acre = " &lt;&lt; yieldTons / area &lt;&lt; " t/acre" &lt;&lt; endl;
        cout &lt;&lt; "Water efficiency = " &lt;&lt; yieldTons / waterLitres &lt;&lt; " t/L" &lt;&lt; endl;
    }
};

int main() {
    FarmAnalysis f;
    f.readFarm(12, "Ramesh", 25);     // unambiguous: one Farm sub-object
    f.readYield(80);
    f.readWater(400000);
    f.display();
    return 0;
}</code></pre>
<pre><code>Farm 12 (Ramesh), 25 acres
Yield 80 t, water 400000 L
Yield per acre = 3.2 t/acre
Water efficiency = 0.0002 t/L</code></pre>
<p>Check: 80 / 25 = 3.2; 80 / 400000 = 0.0002. Marks: diagram + identification 2, classes 4, calculations 2, main/output 2.</p>`},
    {q: 'Asked in FAT D1 April 2026, Q9(a) (10 marks). Teacher (name, subject) and Researcher (research area, number of publications) are both inherited by Professor. Write the program and analyse how multiple inheritance combines attributes and behaviour: advantages, design challenges, object creation and member access.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Teacher {
protected:
    string name, subject;
public:
    Teacher(string n, string s) : name(n), subject(s) {}
    void showTeacher() { cout &lt;&lt; name &lt;&lt; " teaches " &lt;&lt; subject &lt;&lt; endl; }
};
class Researcher {
protected:
    string area; int publications;
public:
    Researcher(string a, int p) : area(a), publications(p) {}
    void showResearcher() { cout &lt;&lt; "Research: " &lt;&lt; area &lt;&lt; ", " &lt;&lt; publications &lt;&lt; " papers" &lt;&lt; endl; }
};
class Professor : public Teacher, public Researcher {       // multiple inheritance
public:
    Professor(string n, string s, string a, int p)
        : Teacher(n, s), Researcher(a, p) {}                  // both bases built, in list order
    void show() {
        showTeacher();
        showResearcher();
        cout &lt;&lt; "Eligible for chair: " &lt;&lt; (publications &gt;= 20 ? "yes" : "no") &lt;&lt; endl;
    }
};

int main() {
    Professor p("Dr. Rao", "Object-Oriented Programming", "Compilers", 24);
    p.show();
    return 0;
}</code></pre>
<pre><code>Dr. Rao teaches Object-Oriented Programming
Research: Compilers, 24 papers
Eligible for chair: yes</code></pre>
<p><b>Object creation</b>: the Professor constructor passes arguments to both base constructors in its initializer list; Teacher is built first, then Researcher, in the order of the <b>base list</b>, then Professor's body.</p>
<p><b>Member access</b>: Professor uses protected members of both bases directly (publications), and both bases' public functions are callable on a Professor object.</p>
<p><b>Advantages</b>: combines two independent roles without copying code; each base is tested once; models real "is-a and is-a" objects.</p>
<p><b>Design challenges</b>: (1) name clashes if both bases define the same member (fix with Teacher::show() / Researcher::show() or by redefining in Professor); (2) if both bases later derive from a common Person, it becomes a diamond needing virtual inheritance; (3) more complex constructor chains; (4) harder to maintain if bases change.</p>`},
    {q: 'Using the class slides example (base1 and base2 each with int i and disp(), deri derived from both), explain why d.i = 10 is rejected and show the output of the corrected program. Why does a virtual base class not solve this case? (5 marks)', m: 5, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

class base1 {
public:
    int i;
    void disp() { cout &lt;&lt; "base1 value " &lt;&lt; i &lt;&lt; endl; }
};
class base2 {
public:
    int i;
    void disp() { cout &lt;&lt; "base2 value " &lt;&lt; i &lt;&lt; endl; }
};
class deri : public base1, public base2 { };

int main() {
    deri d;
    // d.i = 10;      not allowed: ambiguous
    // d.disp();      not allowed: ambiguous
    d.base1::i = 10;
    d.base2::i = 20;
    d.base1::disp();
    d.base2::disp();
    return 0;
}</code></pre>
<pre><code>base1 value 10
base2 value 20</code></pre>
<p>d.i names two different members (base1::i and base2::i): <code>error: request for member ‘i’ is ambiguous</code>. Qualifying the name removes the ambiguity. A virtual base class only merges copies of the <b>same</b> base reached by two paths; base1 and base2 are different classes with no common base, so there is nothing to merge.</p>`},
    {q: 'Predict the output, and explain the number of A objects: class A prints "A " in its constructor; B : virtual public A prints "B "; C : public A prints "C "; D : public B, public C prints "D". main creates one D. (4 marks)', m: 4, ans: String.raw`
<pre><code>A B A C D</code></pre>
<p>Two A objects exist because only B's path is virtual. Order: virtual bases first (A shared with B), then non-virtual bases in declaration order: B, then C (whose own A is built before C's body), then D. To get a single A, C must also inherit <code>virtual public A</code>; the output would then be <code>A B C D</code>.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-3',
  mod: 4,
  title: 'Constructors and destructors under inheritance',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">When a derived object is created, its base parts are built first, then its member objects, then its own body. Destruction runs in exactly the reverse order. CAT-2 papers love "write the output" questions on this.</p>

<h2>1. The order rules</h2>
<div class="box formula"><p class="t">Rule: construction order for one object</p>
<ol>
<li><b>Virtual base classes</b> (anywhere in the hierarchy), built once by the most-derived class.</li>
<li><b>Direct base classes</b> in the order they are <b>listed in the class declaration</b> (class C : public B, public A builds B then A), each one recursively following these same rules.</li>
<li><b>Member objects</b> in the order they are <b>declared in the class</b>.</li>
<li>The <b>body</b> of the derived class's constructor.</li>
</ol>
<p><b>Destruction</b>: the exact reverse: derived body first, then members (reverse), then bases (reverse), virtual bases last.</p>
<p>The order written in the constructor's initializer list never changes this order (g++ warns with -Wreorder if they differ).</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Predict the output for the multilevel chain A, B, C with an object of C.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class A {
public:
    A()  { cout &lt;&lt; "A constructor" &lt;&lt; endl; }
    ~A() { cout &lt;&lt; "A destructor" &lt;&lt; endl; }
};
class B : public A {
public:
    B()  { cout &lt;&lt; "B constructor" &lt;&lt; endl; }
    ~B() { cout &lt;&lt; "B destructor" &lt;&lt; endl; }
};
class C : public B {
public:
    C()  { cout &lt;&lt; "C constructor" &lt;&lt; endl; }
    ~C() { cout &lt;&lt; "C destructor" &lt;&lt; endl; }
};

int main() {
    C obj;                          // multilevel: A -&gt; B -&gt; C
    cout &lt;&lt; "--- object in use ---" &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>C's constructor first calls B's constructor, which first calls A's: so A's body prints first.</li>
<li>Then B's body, then C's body.</li>
<li>At the end of main the order reverses: C, B, A.</li></ol>
<pre><code>A constructor
B constructor
C constructor
--- object in use ---
C destructor
B destructor
A destructor</code></pre>
<p class="ans">Answer: as shown. Think of it as building a house: foundation (base) first; demolition starts from the roof.</p></div>

<svg viewBox="0 0 620 220" class="fig" role="img" aria-label="Build up and tear down: for a Car derived from Vehicle with a member object Engine, constructors run Vehicle, Engine, Car body (green arrow going up); destructors run Car body, Engine, Vehicle (red arrow going down).">
<defs><marker id="ar43g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-green"/></marker><marker id="ar43r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-red"/></marker></defs>
<rect x="200" y="20" width="220" height="50" rx="6" class="s-green f-green" stroke-width="2"/><text x="310" y="42" text-anchor="middle" font-size="13" class="t-green">Car constructor body</text><text x="310" y="60" text-anchor="middle" font-size="11" class="t-mute">own data ready to use</text>
<rect x="200" y="80" width="220" height="50" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="310" y="102" text-anchor="middle" font-size="13" class="t-amber">member object: Engine e</text><text x="310" y="120" text-anchor="middle" font-size="11" class="t-mute">in declaration order</text>
<rect x="200" y="140" width="220" height="50" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="310" y="162" text-anchor="middle" font-size="13" class="t-blue">base class: Vehicle</text><text x="310" y="180" text-anchor="middle" font-size="11" class="t-mute">in base-list order</text>
<line x1="150" y1="185" x2="150" y2="28" class="s-green" stroke-width="3" marker-end="url(#ar43g)"/>
<text x="140" y="110" text-anchor="end" font-size="12" class="t-green">construct</text><text x="140" y="126" text-anchor="end" font-size="12" class="t-green">1, 2, 3</text>
<text x="165" y="170" font-size="14" font-weight="600" class="t-green">1</text><text x="165" y="110" font-size="14" font-weight="600" class="t-green">2</text><text x="165" y="50" font-size="14" font-weight="600" class="t-green">3</text>
<line x1="470" y1="28" x2="470" y2="185" class="s-red" stroke-width="3" marker-end="url(#ar43r)"/>
<text x="480" y="110" font-size="12" class="t-red">destroy</text><text x="480" y="126" font-size="12" class="t-red">reverse</text>
<text x="445" y="50" font-size="14" font-weight="600" class="t-red">1</text><text x="445" y="110" font-size="14" font-weight="600" class="t-red">2</text><text x="445" y="170" font-size="14" font-weight="600" class="t-red">3</text>
<text x="310" y="212" text-anchor="middle" font-size="12" class="t-mute">foundation first, roof last; demolition starts from the roof</text>
</svg>
<div class="box tip"><p class="t">Exam tip: the BMB rule</p><p><span class="tag blue">B</span>ases (virtual ones first, then in base-list order), <span class="tag amber">M</span>ember objects (declaration order), <span class="tag green">B</span>ody. Destructors: exactly the reverse. Write this rule in one line at the top of any "write the output and justify" answer: it is usually worth a mark on its own.</p></div>

<div class="wex"><p class="lab">Worked example 1b (from your class slides: class S : public A1, virtual A2)</p>
<p class="q">A1() prints the sum 20 + 35, A2() prints the difference 50 - 42, and S() prints the product 40 x 8. S is declared <code>class S : public A1, virtual A2</code> and its constructor is <code>S() : A1(), A2()</code>. Predict the output.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st"><b>Step 1.</b> Look at the base list, not the initializer list: A1 (ordinary) and A2 (<b>virtual</b>).</div>
<div class="st"><b>Step 2.</b> Virtual bases are always built before non-virtual ones. So A2 runs first: 50 - 42 = 8, "Difference is:8".</div>
<div class="st"><b>Step 3.</b> Then the non-virtual bases in list order: A1: 20 + 35 = 55, "Sum is:55".</div>
<div class="st"><b>Step 4.</b> Finally S's own body: 40 x 8 = 320, "Product is:320".</div>
</div>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class A1 {
public:
    A1() { int a = 20, b = 35, c; c = a + b; cout &lt;&lt; "Sum is:" &lt;&lt; c &lt;&lt; endl; }
};
class A2 {
public:
    A2() { int x = 50, y = 42, z; z = x - y; cout &lt;&lt; "Difference is:" &lt;&lt; z &lt;&lt; endl; }
};
class S : public A1, virtual A2 {        // A2 is a VIRTUAL base (default mode: private)
public:
    S() : A1(), A2() {
        int r = 40, s = 8, t; t = r * s;
        cout &lt;&lt; "Product is:" &lt;&lt; t &lt;&lt; endl;
    }
};

int main() {
    S obj;
    return 0;
}</code></pre>
<pre><code>Difference is:8
Sum is:55
Product is:320</code></pre>
<p class="ans">Answer: Difference first, even though A1 is written first. This is the slide's exact output and it is correct. (No access mode is written before A2, so A2 is inherited privately; that does not change the order.)</p></div>

<h3>Predict the output</h3>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class M { public: M() { cout &lt;&lt; "M "; } ~M() { cout &lt;&lt; "~M "; } };
class P { public: P() { cout &lt;&lt; "P "; } ~P() { cout &lt;&lt; "~P "; } };
class Q { public: Q() { cout &lt;&lt; "Q "; } ~Q() { cout &lt;&lt; "~Q "; } };
class R : public Q, public P {
    M m;
public:
    R() : P(), Q() { cout &lt;&lt; "R" &lt;&lt; endl; }
    ~R() { cout &lt;&lt; "~R "; }
};
int main() {
    { R r; }
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>Q P M R
~R ~M ~P ~Q </code></pre>
<p>Base list is Q, P (the initializer list P(), Q() is ignored for ordering; g++ even warns -Wreorder). Then member m, then R's body. The inner braces end r's life before the final endl, so destructors print in exact reverse: ~R ~M ~P ~Q.</p></div></div>

<div class="wex"><p class="lab">Worked example 1c (dynamic objects)</p>
<p class="q">When do the destructors run for an object made with new?</p>
<p class="sol">Solution</p>
<ol><li>Construction order is the same as for a local object.</li>
<li>Destruction happens at <code>delete p</code>, not at the end of main. Without delete, no destructor runs at all (memory leak).</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Base {
public:
    Base()  { cout &lt;&lt; "Base built" &lt;&lt; endl; }
    ~Base() { cout &lt;&lt; "Base destroyed" &lt;&lt; endl; }
};
class Derived : public Base {
public:
    Derived()  { cout &lt;&lt; "Derived built" &lt;&lt; endl; }
    ~Derived() { cout &lt;&lt; "Derived destroyed" &lt;&lt; endl; }
};
int main() {
    Derived *p = new Derived;     // dynamic object
    cout &lt;&lt; "using *p" &lt;&lt; endl;
    delete p;                     // destructors run here, not at the end of main
    cout &lt;&lt; "end of main" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Base built
Derived built
using *p
Derived destroyed
Base destroyed
end of main</code></pre>
<p class="ans">Answer: as shown. (Deleting through a <b>Base*</b> needs a virtual destructor: lesson m4-6.)</p></div>

<h2>2. Passing arguments to base-class constructors</h2>
<p>If the base class has only a parameterized constructor, the derived constructor <b>must</b> call it in its initializer list; otherwise the compiler tries the base default constructor and fails.</p>
<div class="box"><p class="t">Syntax</p>
<pre><code>Derived(int a, int b, int c) : Base(a), memberX(b), memberY(c) {
    // body
}
// multiple inheritance:
D(int a, int b, int c) : B1(a), B2(b), d(c) { }</code></pre></div>
<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Student derives from Person, whose only constructor takes name and age. Pass the values up.</p>
<p class="sol">Solution</p>
<ol><li>Student's constructor takes all four values and forwards the first two with : Person(n, a).</li>
<li>Person's constructor runs first and prints, then Student's members are initialised and its body prints.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Person {
protected:
    string name;
    int age;
public:
    Person(string n, int a) : name(n), age(a) {
        cout &lt;&lt; "Person(" &lt;&lt; name &lt;&lt; ", " &lt;&lt; age &lt;&lt; ")" &lt;&lt; endl;
    }
};

class Student : public Person {
    string regNo;
    double cgpa;
public:
    // the base part is initialised by calling Person's constructor in the initializer list
    Student(string n, int a, string r, double c) : Person(n, a), regNo(r), cgpa(c) {
        cout &lt;&lt; "Student(" &lt;&lt; regNo &lt;&lt; ", " &lt;&lt; cgpa &lt;&lt; ")" &lt;&lt; endl;
    }
    void show() {
        cout &lt;&lt; name &lt;&lt; ", " &lt;&lt; age &lt;&lt; " yrs, " &lt;&lt; regNo &lt;&lt; ", CGPA " &lt;&lt; cgpa &lt;&lt; endl;
    }
};

int main() {
    Student s("Lakshmi", 19, "26BCE1042", 8.9);
    s.show();
    return 0;
}</code></pre>
<pre><code>Person(Lakshmi, 19)
Student(26BCE1042, 8.9)
Lakshmi, 19 yrs, 26BCE1042, CGPA 8.9</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Multiple inheritance where the initializer list order differs from the declaration order. Which base is built first?</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class A {
public:
    A(int x)  { cout &lt;&lt; "A(" &lt;&lt; x &lt;&lt; ")" &lt;&lt; endl; }
    ~A()      { cout &lt;&lt; "~A" &lt;&lt; endl; }
};
class B {
public:
    B(int y)  { cout &lt;&lt; "B(" &lt;&lt; y &lt;&lt; ")" &lt;&lt; endl; }
    ~B()      { cout &lt;&lt; "~B" &lt;&lt; endl; }
};

class C : public B, public A {      // DECLARATION order: B first, then A
public:
    C(int x, int y) : A(x), B(y) {  // the list order (A, B) is IGNORED
        cout &lt;&lt; "C body" &lt;&lt; endl;
    }
    ~C() { cout &lt;&lt; "~C" &lt;&lt; endl; }
};

int main() {
    C obj(1, 2);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>The class header says public B, public A, so B is built first even though the list writes A(x) first.</li>
<li>B(2) then A(1) then the body of C. Destruction: ~C, ~A, ~B.</li>
<li>g++ -Wall warns: "base A will be initialized after base B" (a hint that your list is misleading).</li></ol>
<pre><code>B(2)
A(1)
C body
~C
~A
~B</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A derived class with a base class and two member objects.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Engine {
public:
    Engine()  { cout &lt;&lt; "Engine (member object)" &lt;&lt; endl; }
    ~Engine() { cout &lt;&lt; "~Engine" &lt;&lt; endl; }
};
class Wheels {
public:
    Wheels()  { cout &lt;&lt; "Wheels (member object)" &lt;&lt; endl; }
    ~Wheels() { cout &lt;&lt; "~Wheels" &lt;&lt; endl; }
};
class Vehicle {
public:
    Vehicle()  { cout &lt;&lt; "Vehicle (base)" &lt;&lt; endl; }
    ~Vehicle() { cout &lt;&lt; "~Vehicle" &lt;&lt; endl; }
};

class Car : public Vehicle {
    Engine e;                       // members are built in THIS order
    Wheels w;
public:
    Car()  { cout &lt;&lt; "Car body" &lt;&lt; endl; }
    ~Car() { cout &lt;&lt; "~Car" &lt;&lt; endl; }
};

int main() {
    Car c;
    cout &lt;&lt; "--- driving ---" &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>Base Vehicle first.</li>
<li>Then the members in declaration order: Engine e, then Wheels w.</li>
<li>Then the body of Car. Destruction is the reverse: ~Car, ~Wheels, ~Engine, ~Vehicle.</li></ol>
<pre><code>Vehicle (base)
Engine (member object)
Wheels (member object)
Car body
--- driving ---
~Car
~Wheels
~Engine
~Vehicle</code></pre>
<p class="ans">Answer: as shown. Rule of thumb: Base, Members, Body (BMB); reverse for destruction.</p></div>

<h3>Rules from your class slides</h3>
<div class="box def"><p class="t">Constructors under inheritance (slide summary)</p>
<ul>
<li>Constructors are <b>not inherited</b>, but a derived class calls a base constructor through its <b>initializer list</b>.</li>
<li>If the derived constructor does not call one, the base's <b>default</b> constructor is used. If the base has no default constructor, the derived class <b>must</b> call a matching one.</li>
<li>In multiple inheritance, base constructors run in the order the bases appear in the <b>declaration</b> of the derived class; in multilevel, in the order of inheritance.</li>
<li>C++11: <code>using Base::Base;</code> inherits the base's constructors.</li>
<li>Data members are initialised with the format <code>datamember(value)</code>, where value can be a constructor argument, an expression or another data member.</li>
</ul></div>
<div class="wex"><p class="lab">Worked example 4b (from your class slides: calling the base constructor)</p>
<p class="q">Derived(int y) : Base(y). What does Derived d(10); print, and what happens if Derived forgets to call Base(int)?</p>
<p class="sol">Solution</p>
<ol><li>The initializer list passes y to Base(int x) before Derived's body runs.</li>
<li>Base has no default constructor, so leaving out <code>: Base(y)</code> is a compile error.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Base {
public:
    Base(int x) { cout &lt;&lt; "Base class constructor, x = " &lt;&lt; x &lt;&lt; endl; }
};
class Derived : public Base {
public:
    Derived(int y) : Base(y) {          // calling the Base constructor
        cout &lt;&lt; "Derived class constructor, y = " &lt;&lt; y &lt;&lt; endl;
    }
};
int main() {
    Derived d(10);
    return 0;
}</code></pre>
<pre><code>Base class constructor, x = 10
Derived class constructor, y = 10</code></pre>
<p>Without the call (<code>Derived() { }</code>):</p>
<pre><code>error: no matching function for call to ‘Base::Base()’</code></pre>
<p class="ans">Answer: base line first, then derived line; omitting the call is an error.</p></div>

<div class="wex"><p class="lab">Worked example 4c (from your class slides: using Base::Base)</p>
<p class="q">Base has Base(int) and Base(double). Derived writes only <code>using Base::Base;</code>. Which constructor does each object use?</p>
<p class="sol">Solution</p>
<ol><li>The using-declaration makes Base's constructors usable as Derived's (C++11).</li>
<li>Normal overload resolution: 10 is an int, 3.14 is a double.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Base {
public:
    Base(int x)    { cout &lt;&lt; "Base constructor with x = " &lt;&lt; x &lt;&lt; endl; }
    Base(double y) { cout &lt;&lt; "Base constructor with y = " &lt;&lt; y &lt;&lt; endl; }
};
class Derived : public Base {
public:
    using Base::Base;      // C++11: inherit both constructors of Base
};
int main() {
    Derived d1(10);        // picks Base(int)
    Derived d2(3.14);      // picks Base(double)
    return 0;
}</code></pre>
<pre><code>Base constructor with x = 10
Base constructor with y = 3.14</code></pre>
<p class="ans">Answer: Base(int) for d1, Base(double) for d2.</p></div>

<div class="wex"><p class="lab">Worked example 4d (from your class slides: initializer list D(int p, int q, int r) : a(p), B(p,q), b(r))</p>
<p class="q">B(int a, int b) : x(a), y(b). Predict ob.output() for D ob(5, 10, 15).</p>
<p class="sol">Solution</p>
<ol><li>B is built first (it is the base), with B(5, 10): x = 5, y = 10, even though a(p) is written before it.</li>
<li>Then D's members in declaration order: a = p = 5, b = r = 15.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class B {
protected:
    int x, y;
public:
    B(int a, int b) : x(a), y(b) { }          // x = a, y = b
};
class D : public B {
    int a, b;
public:
    D(int p, int q, int r) : a(p), B(p, q), b(r) { }   // list order does not matter
    void output() {
        cout &lt;&lt; "x=" &lt;&lt; x &lt;&lt; endl &lt;&lt; "y=" &lt;&lt; y &lt;&lt; endl;
        cout &lt;&lt; "a=" &lt;&lt; a &lt;&lt; endl &lt;&lt; "b=" &lt;&lt; b &lt;&lt; endl;
    }
};
int main() {
    D ob(5, 10, 15);
    ob.output();
    return 0;
}</code></pre>
<pre><code>x=5
y=10
a=5
b=15</code></pre>
<p class="ans">Answer: x=5, y=10, a=5, b=15.</p></div>

<h3>The three initialisation formats on your slides</h3>
<div class="tw"><table>
<tr><th class="l">Format (members declared as int x, y;)</th><th>B(3, 4) gives</th><th class="l">Verdict</th></tr>
<tr><td class="l"><code>B(int a,int b) : x(a), y(a+b)</code></td><td>x = 3, y = 7</td><td class="l g">fine: uses arguments only</td></tr>
<tr><td class="l"><code>B(int a,int b) : x(a), y(x+b)</code></td><td>x = 3, y = 7</td><td class="l g">fine: x is declared first, so it is already set when y uses it</td></tr>
<tr><td class="l"><code>B(int a,int b) : y(a), x(y+b)</code></td><td>x = garbage</td><td class="l r">undefined: x is initialised <b>first</b> (declaration order), reading a y that is not yet set</td></tr>
</table></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class B1 { public: int x, y; B1(int a, int b) : x(a), y(a + b) { } };   // format 1
class B2 { public: int x, y; B2(int a, int b) : x(a), y(x + b) { } };   // format 2
class B3 { public: int x, y; B3(int a, int b) : y(a), x(y + b) { } };   // format 3: TRAP
int main() {
    B1 p(3, 4); B2 q(3, 4);
    cout &lt;&lt; "B1: x=" &lt;&lt; p.x &lt;&lt; " y=" &lt;&lt; p.y &lt;&lt; endl;
    cout &lt;&lt; "B2: x=" &lt;&lt; q.x &lt;&lt; " y=" &lt;&lt; q.y &lt;&lt; endl;
    cout &lt;&lt; "B3 is undefined: x is initialised first, from y, which is not set yet" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>B1: x=3 y=7
B2: x=3 y=7
B3 is undefined: x is initialised first, from y, which is not set yet</code></pre>
<div class="box danger"><p class="t">Slide check</p><p>The slide lists <code>B(int a,int b):y(a),x(y+b)</code> as a valid format. It compiles, but members are initialised in the order they are <b>declared</b> (x before y), not the order written. So x reads an uninitialised y and gets a garbage value. g++ -Wall warns:</p>
<pre><code>warning: 'B3::y' will be initialized after [-Wreorder]
warning:   'int B3::x' [-Wreorder]</code></pre>
<p>It only works if y is declared before x in the class.</p></div>

<div class="box exam"><p class="t">Asked in CAT-2 A1 Chennai 2026, Q3 (10 marks: 2 + 2 + 6)</p><p>Base class Device (deviceName, deviceID) with a constructor and destructor that print messages; derived SmartLight and SmartThermostat with their own constructors and destructors; in main create one object of each, observe the order of calls and explain why it occurs.</p></div>
<div class="wex"><p class="lab">Worked example 4e (CAT-2 A1 Q3, solved)</p>
<p class="q">Write the program and explain the output.</p>
<p class="sol">Solution</p>
<ol><li>Each derived constructor passes name and ID to Device through its initializer list.</li>
<li>light is created first: Device part, then SmartLight body. Then thermo: Device part, then SmartThermostat body.</li>
<li>Local objects are destroyed in reverse order of creation: thermo first (its body, then its Device part), then light.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Device {
protected:
    string deviceName; int deviceID;
public:
    Device(string n, int id) : deviceName(n), deviceID(id) {
        cout &lt;&lt; "Device constructor: " &lt;&lt; deviceName &lt;&lt; " (ID " &lt;&lt; deviceID &lt;&lt; ")" &lt;&lt; endl;
    }
    ~Device() { cout &lt;&lt; "Device destructor: " &lt;&lt; deviceName &lt;&lt; endl; }
};

class SmartLight : public Device {
    int brightness;
public:
    SmartLight(string n, int id, int b) : Device(n, id), brightness(b) {
        cout &lt;&lt; "SmartLight constructor: brightness " &lt;&lt; brightness &lt;&lt; "%" &lt;&lt; endl;
    }
    ~SmartLight() { cout &lt;&lt; "SmartLight destructor" &lt;&lt; endl; }
};

class SmartThermostat : public Device {
    double temp;
public:
    SmartThermostat(string n, int id, double t) : Device(n, id), temp(t) {
        cout &lt;&lt; "SmartThermostat constructor: set to " &lt;&lt; temp &lt;&lt; " C" &lt;&lt; endl;
    }
    ~SmartThermostat() { cout &lt;&lt; "SmartThermostat destructor" &lt;&lt; endl; }
};

int main() {
    SmartLight light("Hall Light", 101, 80);
    SmartThermostat thermo("Bedroom AC", 202, 24.5);
    cout &lt;&lt; "--- devices running ---" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Device constructor: Hall Light (ID 101)
SmartLight constructor: brightness 80%
Device constructor: Bedroom AC (ID 202)
SmartThermostat constructor: set to 24.5 C
--- devices running ---
SmartThermostat destructor
Device destructor: Bedroom AC
SmartLight destructor
Device destructor: Hall Light</code></pre>
<p class="ans">Why (6 marks): a derived object contains a base part, and the derived constructor may use base data, so the base must exist first; the destructor of the derived part may still use base data, so the base part must die last. Between objects, the last-created local object is destroyed first (stack order).</p></div>

<h2>3. Constructors with a virtual base class</h2>
<p>With a virtual base, only <b>one</b> copy exists, so only one constructor call is possible. C++ gives that job to the <b>most-derived</b> class (the class of the object actually being created). Calls to the virtual base's constructor written in intermediate classes are ignored for that object; if the most-derived class does not call it, the default constructor is used.</p>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">B and C both call A(1) and A(2), D calls A(9). What is printed for D d; and for B b;?</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class A {
public:
    A()      { cout &lt;&lt; "A() default" &lt;&lt; endl; }
    A(int x) { cout &lt;&lt; "A(" &lt;&lt; x &lt;&lt; ")" &lt;&lt; endl; }
};
class B : virtual public A {
public:
    B() : A(1) { cout &lt;&lt; "B" &lt;&lt; endl; }   // A(1) is IGNORED when B is not the most derived class
};
class C : virtual public A {
public:
    C() : A(2) { cout &lt;&lt; "C" &lt;&lt; endl; }   // also ignored for a D object
};
class D : public B, public C {
public:
    D() : A(9) { cout &lt;&lt; "D" &lt;&lt; endl; }   // the most derived class constructs the virtual base
};

int main() {
    D d;
    cout &lt;&lt; "---" &lt;&lt; endl;
    B b;                                  // here B IS the most derived, so A(1) is used
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>For D d: D is the most-derived class, so A(9) runs first and the A(1), A(2) in B and C are skipped. Then B, C, D bodies.</li>
<li>For B b: B is now the most-derived class, so its own A(1) is used.</li></ol>
<pre><code>A(9)
B
C
D
---
A(1)
B</code></pre>
<p class="ans">Answer: as shown. If D did not mention A at all, "A() default" would print first instead.</p></div>

<svg viewBox="0 0 620 230" class="fig" role="img" aria-label="Virtual diamond constructor calls: D calls A(3) directly and A is built first; the calls to A(1) in B's initializer list and A(2) in C's are skipped when building a D.">
<defs><marker id="ar43c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="250" y="12" width="120" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="310" y="34" text-anchor="middle" font-size="13" class="t-blue">A (virtual base)</text>
<rect x="90" y="95" width="120" height="34" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="150" y="117" text-anchor="middle" font-size="13" class="t-purple">B : A(1)</text>
<rect x="410" y="95" width="120" height="34" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="470" y="117" text-anchor="middle" font-size="13" class="t-purple">C : A(2)</text>
<rect x="250" y="178" width="120" height="34" rx="6" class="s-green f-green" stroke-width="2"/><text x="310" y="200" text-anchor="middle" font-size="13" class="t-green">D : A(3)</text>
<line x1="170" y1="95" x2="270" y2="48" class="s-gray" stroke-width="1.5" stroke-dasharray="5 4"/><text x="60" y="75" font-size="11" class="t-mute">A(1) skipped</text>
<line x1="450" y1="95" x2="350" y2="48" class="s-gray" stroke-width="1.5" stroke-dasharray="5 4"/><text x="480" y="75" font-size="11" class="t-mute">A(2) skipped</text>
<line x1="310" y1="178" x2="310" y2="50" class="s-green" stroke-width="2.5"/><text x="318" y="100" font-size="12" class="t-green">D calls A(3)</text>
<line x1="270" y1="185" x2="185" y2="131" stroke="currentColor" stroke-width="1.2" marker-end="url(#ar43c)"/><line x1="350" y1="185" x2="435" y2="131" stroke="currentColor" stroke-width="1.2" marker-end="url(#ar43c)"/>
<g font-size="12"><text x="20" y="190" class="t-blue">order: 1 A(3)</text><text x="20" y="206" class="t-purple">2 B   3 C</text><text x="20" y="222" class="t-green">4 D</text></g>
</svg>
<h3>Predict the output</h3>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class A { public: A(int v) { cout &lt;&lt; "A(" &lt;&lt; v &lt;&lt; ") "; } };
class B : virtual public A { public: B() : A(1) { cout &lt;&lt; "B "; } };
class C : virtual public A { public: C() : A(2) { cout &lt;&lt; "C "; } };
class D : public B, public C { public: D() : A(3) { cout &lt;&lt; "D" &lt;&lt; endl; } };
int main() {
    D d;
    B b;
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>A(3) B C D
A(1) B </code></pre>
<p>For <code>D d</code>, D is the most-derived class, so its own A(3) is used and B's A(1) and C's A(2) are ignored. For <code>B b</code>, B is now the most-derived class, so B's A(1) is used. The same class B behaves differently depending on what is being built.</p></div></div>

<div class="tool"><p class="tt">Constructor and destructor order tracer <span>choose a hierarchy</span></p>
<div class="row"><select data-x="pre">
<option value="single">Single: B : A</option>
<option value="multilevel">Multilevel: C : B : A</option>
<option value="multiple">Multiple: C : A, B</option>
<option value="hier">Hierarchical: B : A and C : A (objects b, c)</option>
<option value="path">Multipath: D : B, C with B : A, C : A</option>
<option value="hybrid">Hybrid: D : B, S with B : A</option>
</select></div>
<div class="row"><label><input type="checkbox" data-x="mem"> give the created class a member object M</label>
<label><input type="checkbox" data-x="rev"> reverse the base list</label>
<label><input type="checkbox" data-x="virt"> virtual inheritance from A (multipath)</label></div>
<pre><code data-x="code"></code></pre>
<div class="out" data-x="out"></div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Following the initializer-list order instead of the declaration order.</li>
<li>Destroying in the same order as construction.</li>
<li>Forgetting to call a parameterized base constructor: error "no matching function for call to Base::Base()".</li>
<li>Putting the base call inside the body (<code>{ Base(a); }</code>): that only creates and destroys a temporary Base object.</li>
<li>In a virtual diamond, printing the shared base twice. It is built once, first.</li>
<li>Forgetting that a <b>virtual</b> base jumps the queue: in the slide's <code>class S : public A1, virtual A2</code>, A2 runs before A1.</li>
<li>Using one data member to initialise another that is declared <b>earlier</b> (the slide's y(a), x(y+b) trap).</li>
<li>Saying the destructors of two separate local objects run in creation order. The last object created is destroyed first.</li>
</ul></div>

<div class="tw"><table>
<tr><th class="l">Situation</th><th class="l">Constructor order</th><th class="l">Destructor order</th></tr>
<tr><td class="l">Single B : A</td><td class="l g">A, B</td><td class="l r">B, A</td></tr>
<tr><td class="l">Multilevel C : B : A</td><td class="l g">A, B, C</td><td class="l r">C, B, A</td></tr>
<tr><td class="l">Multiple C : A, B</td><td class="l g">A, B, C (base-list order)</td><td class="l r">C, B, A</td></tr>
<tr><td class="l">Multiple C : B, virtual A</td><td class="l g">A, B, C (virtual first)</td><td class="l r">C, B, A</td></tr>
<tr><td class="l">Non-virtual diamond D : B, C</td><td class="l y">A, B, A, C, D</td><td class="l y">D, C, A, B, A</td></tr>
<tr><td class="l">Virtual diamond D : B, C</td><td class="l g">A, B, C, D</td><td class="l r">D, C, B, A</td></tr>
</table></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Order of construction (BMB)</div><div class="bk">Bases (virtual first, then list order), Members (declaration order), Body</div></div>
<div class="flip"><div class="fr">Order of destruction</div><div class="bk">Exact reverse of construction</div></div>
<div class="flip"><div class="fr">Does the initializer-list order matter?</div><div class="bk">No: declaration / base-list order decides (g++ warns -Wreorder)</div></div>
<div class="flip"><div class="fr">Base has only Base(int); Derived() { } ?</div><div class="bk">Compile error: no matching function for Base::Base()</div></div>
<div class="flip"><div class="fr">class S : public A1, virtual A2: which first?</div><div class="bk">A2 (virtual bases are built before non-virtual ones)</div></div>
<div class="flip"><div class="fr">Who builds the virtual base in a diamond?</div><div class="bk">The most-derived class; the intermediate classes' calls are ignored</div></div>
<div class="flip"><div class="fr">using Base::Base; does what?</div><div class="bk">C++11: Derived inherits Base's constructors</div></div>
<div class="flip"><div class="fr">Two locals light then thermo: destroyed?</div><div class="bk">thermo first, then light (reverse of creation)</div></div>
</div>
`,
  quiz: [
    {q: "class C : public B, public A. Constructor of C is C() : A(), B() { }. Which base constructor runs first?", o: ["A", "B", "C", "unspecified"], a: 1, w: "Bases are built in declaration order (B, A); the initializer list order is ignored."},
    {q: "For a multilevel chain A, B, C, deleting a C object (by going out of scope) prints destructors in the order", o: ["A B C", "C B A", "B C A", "C A B"], a: 1, w: "Reverse of construction (A B C)."},
    {q: "A class Car : public Vehicle has member objects Engine e; Wheels w;. The third constructor to run when a Car is created is", o: ["Vehicle", "Engine", "Wheels", "Car"], a: 2, w: "Vehicle, Engine, Wheels, then Car's body."},
    {q: "In a virtual diamond D : B, C (B and C virtually inherit A), which class calls A's constructor when a D is created?", o: ["B", "C", "D", "both B and C"], a: 2, w: "The most-derived class constructs virtual bases."},
    {q: "If a base class has only Base(int), then a derived constructor that does not mention Base", o: ["compiles and passes 0", "is a compile error", "calls Base(int) with garbage", "makes the derived class abstract"], a: 1, w: "The compiler needs Base(), which does not exist."},
    {q: "In the hierarchical case B : A and C : A, with objects created as B b; C c; the full constructor output is", o: ["A B C", "A B A C", "B C A", "A A B C"], a: 1, w: "Each object builds its own A part: A B for b, then A C for c."},
    {q: "Non-virtual diamond D : B, C with B : A and C : A. Constructor output for one D object is", o: ["A B C D", "A B A C D", "B C D", "A A B C D"], a: 1, w: "Each path builds its own A: A B, then A C, then D."},
    {q: "Your slide: class S : public A1, virtual A2 with S() : A1(), A2(). A1 prints the sum, A2 the difference, S the product. The FIRST line printed is", o: ["Sum is:55", "Difference is:8", "Product is:320", "it depends on the compiler"], a: 1, w: "Virtual bases are constructed before all non-virtual bases, whatever the order in the base list or the initializer list. The product is printed last because S's body runs last."},
    {q: "class R : public Q, public P with member M m; and R() : P(), Q() { }. Constructor output order is", o: ["P Q M R", "Q P M R", "M Q P R", "Q P R M"], a: 1, w: "Bases in base-list order (Q then P, ignoring the initializer list), then member objects, then the body. M before R because members are built before the body runs."},
    {q: "B(int a, int b) : y(a), x(y + b) with members declared int x, y; B(3, 4) sets x to", o: ["7", "3", "4", "an indeterminate (garbage) value"], a: 3, w: "x is declared first, so it is initialised first, reading y before y is set. 7 would be right only if y were declared before x."},
    {q: "In a virtual diamond, B() : A(1), C() : A(2), D() : A(3). Creating D d; prints A's argument as", o: ["1", "2", "3", "1 then 2"], a: 2, w: "The most-derived class (D) initialises the virtual base; B's and C's calls to A are skipped. If you create a plain B, then A(1) is used."},
    {q: "Derived *p = new Derived; ... delete p; When does Derived's destructor run?", o: ["at the end of main", "at delete p", "never", "immediately after new"], a: 1, w: "Dynamic objects live until delete. Without delete no destructor runs (a leak)."},
    {q: "Which statement about constructors and inheritance is TRUE (as on your slides)?", o: ["Constructors are inherited like other functions", "A derived constructor calls a base constructor through its initializer list", "A base constructor can be virtual", "The derived constructor runs before the base constructor"], a: 1, w: "Constructors are not inherited (except by using Base::Base in C++11), cannot be virtual, and the base part is always built first."},
    {q: "CAT-2 A1 Q3: objects SmartLight light; then SmartThermostat thermo; are local to main. The FIRST destructor message is", o: ["Device destructor: Hall Light", "SmartLight destructor", "SmartThermostat destructor", "Device destructor: Bedroom AC"], a: 2, w: "thermo was created last, so it is destroyed first, and within thermo the derived part's destructor runs before its Device part."}
  ],
  exam: [
    {q: 'Write a program with multilevel inheritance Vehicle, Car, ElectricCar in which each class has a parameterized constructor and a destructor. Show how arguments are passed from the derived class to the base class constructors, and state the order of execution of constructors and destructors.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Vehicle {
protected:
    string brand;
public:
    Vehicle(string b) : brand(b) { cout &lt;&lt; "Vehicle(" &lt;&lt; brand &lt;&lt; ")" &lt;&lt; endl; }
    ~Vehicle() { cout &lt;&lt; "~Vehicle" &lt;&lt; endl; }
};

class Car : public Vehicle {
protected:
    int seats;
public:
    Car(string b, int s) : Vehicle(b), seats(s) { cout &lt;&lt; "Car(" &lt;&lt; seats &lt;&lt; " seats)" &lt;&lt; endl; }
    ~Car() { cout &lt;&lt; "~Car" &lt;&lt; endl; }
};

class ElectricCar : public Car {
    int batteryKWh;
public:
    ElectricCar(string b, int s, int kwh) : Car(b, s), batteryKWh(kwh) {
        cout &lt;&lt; "ElectricCar(" &lt;&lt; batteryKWh &lt;&lt; " kWh)" &lt;&lt; endl;
    }
    ~ElectricCar() { cout &lt;&lt; "~ElectricCar" &lt;&lt; endl; }
    void show() {
        cout &lt;&lt; brand &lt;&lt; ", " &lt;&lt; seats &lt;&lt; " seats, " &lt;&lt; batteryKWh &lt;&lt; " kWh battery" &lt;&lt; endl;
    }
};

int main() {
    ElectricCar e("Tata", 5, 40);
    e.show();
    return 0;
}</code></pre>
<pre><code>Vehicle(Tata)
Car(5 seats)
ElectricCar(40 kWh)
Tata, 5 seats, 40 kWh battery
~ElectricCar
~Car
~Vehicle</code></pre>
<p>Explanation: ElectricCar's initializer list calls Car(b, s), whose list calls Vehicle(b). Construction proceeds from the top base down: Vehicle, Car, ElectricCar; destruction is the reverse: ElectricCar, Car, Vehicle. A derived class must call a base's parameterized constructor explicitly because constructors are not inherited.</p>`},
    {q: 'State the rules for the order of constructor and destructor calls when a class has multiple base classes and member objects. Write the output of a program in which class Car derives from Vehicle and contains member objects of Engine and Wheels, and of a program where class C : public B, public A initialises A before B in its initializer list.', m: 10, ans: String.raw`
<p>Rules (section 1): virtual bases, then direct bases in declaration order, then members in declaration order, then the body; destruction in reverse. The initializer list order does not matter.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Engine {
public:
    Engine()  { cout &lt;&lt; "Engine (member object)" &lt;&lt; endl; }
    ~Engine() { cout &lt;&lt; "~Engine" &lt;&lt; endl; }
};
class Wheels {
public:
    Wheels()  { cout &lt;&lt; "Wheels (member object)" &lt;&lt; endl; }
    ~Wheels() { cout &lt;&lt; "~Wheels" &lt;&lt; endl; }
};
class Vehicle {
public:
    Vehicle()  { cout &lt;&lt; "Vehicle (base)" &lt;&lt; endl; }
    ~Vehicle() { cout &lt;&lt; "~Vehicle" &lt;&lt; endl; }
};

class Car : public Vehicle {
    Engine e;                       // members are built in THIS order
    Wheels w;
public:
    Car()  { cout &lt;&lt; "Car body" &lt;&lt; endl; }
    ~Car() { cout &lt;&lt; "~Car" &lt;&lt; endl; }
};

int main() {
    Car c;
    cout &lt;&lt; "--- driving ---" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Vehicle (base)
Engine (member object)
Wheels (member object)
Car body
--- driving ---
~Car
~Wheels
~Engine
~Vehicle</code></pre>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class A {
public:
    A(int x)  { cout &lt;&lt; "A(" &lt;&lt; x &lt;&lt; ")" &lt;&lt; endl; }
    ~A()      { cout &lt;&lt; "~A" &lt;&lt; endl; }
};
class B {
public:
    B(int y)  { cout &lt;&lt; "B(" &lt;&lt; y &lt;&lt; ")" &lt;&lt; endl; }
    ~B()      { cout &lt;&lt; "~B" &lt;&lt; endl; }
};

class C : public B, public A {      // DECLARATION order: B first, then A
public:
    C(int x, int y) : A(x), B(y) {  // the list order (A, B) is IGNORED
        cout &lt;&lt; "C body" &lt;&lt; endl;
    }
    ~C() { cout &lt;&lt; "~C" &lt;&lt; endl; }
};

int main() {
    C obj(1, 2);
    return 0;
}</code></pre>
<pre><code>B(2)
A(1)
C body
~C
~A
~B</code></pre>`},
    {q: 'Explain how constructors are invoked when a virtual base class is present. Illustrate with a program where the intermediate classes and the most derived class all call the virtual base constructor with different arguments.', m: 6, ans: String.raw`
<p>Only one virtual base sub-object exists, so it is constructed once, before any non-virtual base, by the most-derived class. Calls written in intermediate classes are ignored unless that intermediate class is itself the most-derived class of the object being created. If the most-derived class gives no call, the default constructor is used.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class A {
public:
    A()      { cout &lt;&lt; "A() default" &lt;&lt; endl; }
    A(int x) { cout &lt;&lt; "A(" &lt;&lt; x &lt;&lt; ")" &lt;&lt; endl; }
};
class B : virtual public A {
public:
    B() : A(1) { cout &lt;&lt; "B" &lt;&lt; endl; }   // A(1) is IGNORED when B is not the most derived class
};
class C : virtual public A {
public:
    C() : A(2) { cout &lt;&lt; "C" &lt;&lt; endl; }   // also ignored for a D object
};
class D : public B, public C {
public:
    D() : A(9) { cout &lt;&lt; "D" &lt;&lt; endl; }   // the most derived class constructs the virtual base
};

int main() {
    D d;
    cout &lt;&lt; "---" &lt;&lt; endl;
    B b;                                  // here B IS the most derived, so A(1) is used
    return 0;
}</code></pre>
<pre><code>A(9)
B
C
D
---
A(1)
B</code></pre>`},
    {q: 'Asked in CAT-2 A1 Chennai 2026, Q3 (10 marks: 2 + 2 + 6). Create a base class Device with deviceName and deviceID, a constructor and a destructor that display messages. Derive SmartLight and SmartThermostat, each with its own constructor and destructor. In main create one object of each derived class, observe the sequence of constructor and destructor calls, and explain why it occurs.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Device {
protected:
    string deviceName; int deviceID;
public:
    Device(string n, int id) : deviceName(n), deviceID(id) {
        cout &lt;&lt; "Device constructor: " &lt;&lt; deviceName &lt;&lt; " (ID " &lt;&lt; deviceID &lt;&lt; ")" &lt;&lt; endl;
    }
    ~Device() { cout &lt;&lt; "Device destructor: " &lt;&lt; deviceName &lt;&lt; endl; }
};

class SmartLight : public Device {
    int brightness;
public:
    SmartLight(string n, int id, int b) : Device(n, id), brightness(b) {
        cout &lt;&lt; "SmartLight constructor: brightness " &lt;&lt; brightness &lt;&lt; "%" &lt;&lt; endl;
    }
    ~SmartLight() { cout &lt;&lt; "SmartLight destructor" &lt;&lt; endl; }
};

class SmartThermostat : public Device {
    double temp;
public:
    SmartThermostat(string n, int id, double t) : Device(n, id), temp(t) {
        cout &lt;&lt; "SmartThermostat constructor: set to " &lt;&lt; temp &lt;&lt; " C" &lt;&lt; endl;
    }
    ~SmartThermostat() { cout &lt;&lt; "SmartThermostat destructor" &lt;&lt; endl; }
};

int main() {
    SmartLight light("Hall Light", 101, 80);
    SmartThermostat thermo("Bedroom AC", 202, 24.5);
    cout &lt;&lt; "--- devices running ---" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Device constructor: Hall Light (ID 101)
SmartLight constructor: brightness 80%
Device constructor: Bedroom AC (ID 202)
SmartThermostat constructor: set to 24.5 C
--- devices running ---
SmartThermostat destructor
Device destructor: Bedroom AC
SmartLight destructor
Device destructor: Hall Light</code></pre>
<p><b>Explanation (6 marks)</b>: (1) A derived object contains a base sub-object; the base part must exist before the derived constructor body runs, because the body may use base data, so Device's constructor runs first for each object. (2) Arguments reach Device through the initializer list <code>: Device(n, id)</code>; Device has no default constructor, so this call is compulsory. (3) Destruction is the reverse: the derived destructor runs first (it may still need base data), then Device's. (4) Between the two objects, local objects are destroyed in reverse order of creation, so thermo is destroyed before light.</p>
<p>Marks: class design 2, constructors/destructors 2, program + output + explanation 6.</p>`},
    {q: 'Predict the output of your class-slide program class S : public A1, virtual A2 (A1() prints Sum is:55, A2() prints Difference is:8, S() prints Product is:320) and justify the order. (5 marks)', m: 5, ans: String.raw`
<pre><code>Difference is:8
Sum is:55
Product is:320</code></pre>
<p>Rule: virtual base classes are constructed first (once, by the most-derived class), then non-virtual bases in the order of the base list, then member objects, then the constructor body. A2 is a virtual base, so it runs before A1 even though A1 is listed first and the initializer list is A1(), A2(). The body of S runs last.</p>`},
    {q: 'Explain the role of the member initializer list in derived-class constructors. Using the slide example class D : public B with D(int p, int q, int r) : a(p), B(p, q), b(r), give the output for D ob(5, 10, 15) and comment on the three initialisation formats B(int a,int b):x(a),y(a+b), x(a),y(x+b) and y(a),x(y+b). (10 marks)', m: 10, ans: String.raw`
<p><b>Role (3 marks)</b>: the initializer list runs before the body; it is the only place to (a) pass arguments to a base-class constructor, (b) initialise const and reference members and member objects without default constructors. Format: <code>member(value)</code> or <code>Base(args)</code>; value may be an argument, an expression or another member.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class B {
protected:
    int x, y;
public:
    B(int a, int b) : x(a), y(b) { }          // x = a, y = b
};
class D : public B {
    int a, b;
public:
    D(int p, int q, int r) : a(p), B(p, q), b(r) { }   // list order does not matter
    void output() {
        cout &lt;&lt; "x=" &lt;&lt; x &lt;&lt; endl &lt;&lt; "y=" &lt;&lt; y &lt;&lt; endl;
        cout &lt;&lt; "a=" &lt;&lt; a &lt;&lt; endl &lt;&lt; "b=" &lt;&lt; b &lt;&lt; endl;
    }
};
int main() {
    D ob(5, 10, 15);
    ob.output();
    return 0;
}</code></pre>
<pre><code>x=5
y=10
a=5
b=15</code></pre>
<p><b>Order (2 marks)</b>: B is built first (base), then a and b in declaration order; the written order a(p), B(p,q), b(r) is ignored.</p>
<p><b>Formats (5 marks)</b>, with members declared <code>int x, y;</code> and B(3, 4):</p>
<pre><code>B1: x=3 y=7
B2: x=3 y=7
B3 is undefined: x is initialised first, from y, which is not set yet</code></pre>
<p>Formats 1 and 2 give x = 3, y = 7 (format 2 is safe because x is declared, hence initialised, before y). Format 3 is undefined: x is initialised first from a y that has not been set; g++ -Wall warns "y will be initialized after x [-Wreorder]".</p>`},
    {q: 'With the help of a diagram, give the constructor and destructor call sequence for a non-virtual diamond and a virtual diamond (D from B and C, both from A), when one D object is created inside a block. (6 marks)', m: 6, ans: String.raw`
<div class="tw"><table><tr><th class="l">Case</th><th class="l">Constructors</th><th class="l">Destructors</th></tr>
<tr><td class="l">Non-virtual (two A's)</td><td class="l">A B A C D</td><td class="l">~D ~C ~A ~B ~A</td></tr>
<tr><td class="l">Virtual (one A)</td><td class="l">A B C D</td><td class="l">~D ~C ~B ~A</td></tr></table></div>
<p>Draw the diamond (A on top, B and C in the middle, D at the bottom). Explanation: without virtual each path builds its own A just before B and before C. With virtual, A is built once, first, by D (the most-derived class), and destroyed last. Destruction always reverses construction.</p>`}
  ],
  init: function (root) {
    var pre = root.querySelector('[data-x=pre]'), mem = root.querySelector('[data-x=mem]'), rev = root.querySelector('[data-x=rev]'), virt = root.querySelector('[data-x=virt]');
    var codeEl = root.querySelector('[data-x=code]'), outEl = root.querySelector('[data-x=out]');
    function model() {
      var p = pre.value, c = {}, objs;
      function k(n, bases, m) { c[n] = {b: bases, m: m || []}; }
      k('A', []);
      if (p === 'single') { k('B', [{n: 'A', v: false}]); objs = ['B']; }
      else if (p === 'multilevel') { k('B', [{n: 'A', v: false}]); k('C', [{n: 'B', v: false}]); objs = ['C']; }
      else if (p === 'multiple') { k('B', []); k('C', [{n: 'A', v: false}, {n: 'B', v: false}]); objs = ['C']; }
      else if (p === 'hier') { k('B', [{n: 'A', v: false}]); k('C', [{n: 'A', v: false}]); objs = ['B', 'C']; }
      else if (p === 'path') { var v = virt.checked; k('B', [{n: 'A', v: v}]); k('C', [{n: 'A', v: v}]); k('D', [{n: 'B', v: false}, {n: 'C', v: false}]); objs = ['D']; }
      else { k('B', [{n: 'A', v: false}]); k('S', []); k('D', [{n: 'B', v: false}, {n: 'S', v: false}]); objs = ['D']; }
      if (mem.checked) { k('M', []); objs.forEach(function (o) { c[o].m = ['M']; }); }
      if (rev.checked) objs.forEach(function (o) { c[o].b = c[o].b.slice().reverse(); });
      return {c: c, objs: objs};
    }
    function trace(cls, objs) {
      var out = [];
      function vb(x, list) { cls[x].b.forEach(function (bb) { vb(bb.n, list); if (bb.v && list.indexOf(bb.n) < 0) list.push(bb.n); }); }
      function sub(x, why) {
        cls[x].b.forEach(function (bb) { if (!bb.v) sub(bb.n, 'base of ' + x); });
        cls[x].m.forEach(function (mm) { full(mm, 'member object of ' + x); });
        out.push([x, why]);
      }
      function full(x, why) { var l = []; vb(x, l); l.forEach(function (v) { sub(v, 'virtual base, built by most-derived ' + x); }); sub(x, why); }
      var built = [];
      objs.forEach(function (o) { var s = out.length; full(o, 'body of the object\'s own class'); built.push(out.slice(s)); });
      return built;
    }
    function draw() {
      var m = model(), names = Object.keys(m.c), lines = [];
      if (m.c.M) names = ['M'].concat(names.filter(function (x) { return x !== 'M'; }));
      names.forEach(function (n) {
        var cl = m.c[n];
        var head = 'class ' + n + (cl.b.length ? ' : ' + cl.b.map(function (b) { return (b.v ? 'virtual ' : '') + 'public ' + b.n; }).join(', ') : '');
        lines.push(head + ' { ' + (cl.m.length ? cl.m[0] + ' m; ' : '') + n + '() / ~' + n + '() print their name };');
      });
      lines.push('int main() { ' + m.objs.map(function (o) { return o + ' ' + o.toLowerCase() + 'obj;'; }).join(' ') + ' }');
      codeEl.textContent = lines.join('\n');
      var built = trace(m.c, m.objs), t = [], i, j, n = 1;
      t.push('Construction:');
      for (i = 0; i < built.length; i++) for (j = 0; j < built[i].length; j++) t.push((n++) + '. ' + built[i][j][0] + '()   [' + built[i][j][1] + ']');
      t.push('Destruction (reverse):');
      for (i = built.length - 1; i >= 0; i--) for (j = built[i].length - 1; j >= 0; j--) t.push((n++) + '. ~' + built[i][j][0] + '()');
      outEl.textContent = t.join('\n');
      outEl.style.whiteSpace = 'pre';
      virt.disabled = pre.value !== 'path';
    }
    [pre, mem, rev, virt].forEach(function (e) { e.addEventListener('change', draw); });
    draw();
  }
});

COURSE.lessons.push({
  id: 'm4-4',
  mod: 4,
  title: 'Function overloading (compile-time polymorphism)',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Function overloading lets several functions share one name as long as their parameter lists differ. The compiler picks the right one at compile time from the arguments: this is compile-time (static) polymorphism.</p>

<svg viewBox="0 0 640 200" class="fig" role="img" aria-label="Polymorphism tree from the class slides: polymorphism splits into compile-time polymorphism (function overloading and operator overloading, early binding) and run-time polymorphism (virtual functions and overriding, late binding).">
<rect x="250" y="10" width="140" height="34" rx="8" class="s-acc f-acc" stroke-width="2"/><text x="320" y="32" text-anchor="middle" font-size="13" font-weight="600" class="t-acc">Polymorphism</text>
<rect x="60" y="80" width="210" height="34" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="165" y="102" text-anchor="middle" font-size="13" class="t-blue">Compile-time (static, early)</text>
<rect x="370" y="80" width="210" height="34" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="475" y="102" text-anchor="middle" font-size="13" class="t-purple">Run-time (dynamic, late)</text>
<rect x="20" y="150" width="140" height="34" rx="6" class="s-green f-green" stroke-width="2"/><text x="90" y="172" text-anchor="middle" font-size="12" class="t-green">Function overloading</text>
<rect x="175" y="150" width="140" height="34" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="245" y="172" text-anchor="middle" font-size="12" class="t-teal">Operator overloading</text>
<rect x="390" y="150" width="170" height="34" rx="6" class="s-pink f-pink" stroke-width="2"/><text x="475" y="172" text-anchor="middle" font-size="12" class="t-pink">Virtual functions (overriding)</text>
<g stroke="currentColor" stroke-width="1.5"><line x1="290" y1="44" x2="190" y2="80"/><line x1="350" y1="44" x2="450" y2="80"/><line x1="140" y1="114" x2="95" y2="150"/><line x1="190" y1="114" x2="240" y2="150"/><line x1="475" y1="114" x2="475" y2="150"/></g>
<text x="330" y="138" text-anchor="middle" font-size="11" class="t-mute">this lesson + next</text>
<text x="600" y="138" text-anchor="end" font-size="11" class="t-mute">lessons m4-6, m4-7</text>
</svg>
<div class="box def"><p class="t">Definition (from your class slides)</p><p><b>Polymorphism</b> means "having many forms": a single function (or operator) works differently in different situations. C++ has <b>compile-time</b> polymorphism (function and operator overloading: the compiler decides) and <b>run-time</b> polymorphism (virtual functions: decided during execution).</p></div>

<h2>1. Rules</h2>
<div class="box formula"><p class="t">Rules for a valid overload</p>
<ul>
<li>Overloaded functions have the <b>same name</b> and <b>different parameter lists</b>: different number of parameters, different types, or different order of types.</li>
<li>The <b>return type alone cannot</b> distinguish overloads: <code>int f(int)</code> and <code>double f(int)</code> is an error.</li>
<li>Overloads must be in the same scope (a function in a derived class hides, not overloads, the base version; see section 4).</li>
<li>Constructors are overloaded the same way (several constructors in one class).</li>
<li>Binding is <b>early</b> (static): decided by the compiler, no run-time cost.</li>
</ul></div>

<h3>How the compiler chooses (overload resolution)</h3>
<ol>
<li><b>Exact match</b> (including trivial changes such as array to pointer).</li>
<li><b>Promotion</b>: char, short, bool to int; float to double.</li>
<li><b>Standard conversion</b>: int to double, double to int, double to float, int to long, and so on.</li>
<li><b>User-defined conversion</b> (constructors or conversion operators).</li>
<li>Ellipsis (...).</li>
</ol>
<p>If two candidates tie at the best level, the call is <b>ambiguous</b>, a compile error.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Overload area() for a circle, a rectangle, a square and a triangle (Heron's formula).</p>
<p class="sol">Solution</p>
<ol><li>The parameter lists differ in number or type: (double), (double, double), (int), (double, double, double).</li>
<li>area(2.0) picks the circle: 3.14159 x 4 = 12.5664. area(6) is an int, an exact match for the square: 36.</li>
<li>Triangle 3, 4, 5: s = 6, area = sqrt(6 x 3 x 2 x 1) = sqrt(36) = 6.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;cmath&gt;
using namespace std;

const double PI = 3.14159;

double area(double r)            { return PI * r * r; }        // circle
double area(double l, double b)  { return l * b; }             // rectangle
int    area(int s)               { return s * s; }             // square
double area(double a, double b, double c) {                    // triangle (three sides)
    double s = (a + b + c) / 2;
    return sqrt(s * (s - a) * (s - b) * (s - c));            // Heron's formula
}

int main() {
    cout &lt;&lt; "Circle r=2      : " &lt;&lt; area(2.0) &lt;&lt; endl;
    cout &lt;&lt; "Rectangle 4 x 5 : " &lt;&lt; area(4.0, 5.0) &lt;&lt; endl;
    cout &lt;&lt; "Square side 6   : " &lt;&lt; area(6) &lt;&lt; endl;
    cout &lt;&lt; "Triangle 3,4,5  : " &lt;&lt; area(3.0, 4.0, 5.0) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Circle r=2      : 12.5664
Rectangle 4 x 5 : 20
Square side 6   : 36
Triangle 3,4,5  : 6</code></pre>
<p class="ans">Answer: as shown. Note area(2.0): if we had written area(2), the int version (square, 4) would be chosen.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict which overload is called for 5, 2.5, 'A', 2.5f, a short and a bool.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

void f(int x)    { cout &lt;&lt; "f(int) got " &lt;&lt; x &lt;&lt; endl; }
void f(double x) { cout &lt;&lt; "f(double) got " &lt;&lt; x &lt;&lt; endl; }
void f(char c)   { cout &lt;&lt; "f(char) got " &lt;&lt; c &lt;&lt; endl; }

int main() {
    f(5);            // exact match: int
    f(2.5);          // exact match: double
    f('A');          // exact match: char
    f(2.5f);         // float -&gt; double is a promotion: f(double)
    short s = 7;
    f(s);            // short -&gt; int is a promotion: f(int)
    bool b = true;
    f(b);            // bool -&gt; int is a promotion: f(int)
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>5, 2.5 and 'A' are exact matches for int, double and char.</li>
<li>2.5f is a float: no f(float), but float to double is a promotion, which beats float to int (a conversion): f(double).</li>
<li>short and bool are promoted to int: f(int). A bool prints as 1.</li></ol>
<pre><code>f(int) got 5
f(double) got 2.5
f(char) got A
f(double) got 2.5
f(int) got 7
f(int) got 1</code></pre>
<p class="ans">Answer: as shown.</p></div>

<svg viewBox="0 0 640 230" class="fig" role="img" aria-label="Overload resolution ladder: for a call, every candidate is ranked as exact match, promotion, standard conversion or user-defined conversion; the best rank wins, and a tie at the best rank is an ambiguity error.">
<rect x="20" y="15" width="150" height="36" rx="6" class="s-acc f-acc" stroke-width="2"/><text x="95" y="38" text-anchor="middle" font-size="13" class="t-acc">call f(arg)</text>
<line x1="170" y1="33" x2="215" y2="33" stroke="currentColor" stroke-width="1.5"/>
<rect x="220" y="15" width="400" height="36" rx="6" class="s-green f-green" stroke-width="2"/><text x="232" y="38" font-size="12" class="t-green">1. Exact match: same type (adding const is OK)</text>
<rect x="220" y="60" width="400" height="36" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="232" y="83" font-size="12" class="t-teal">2. Promotion: char, short, bool to int; float to double</text>
<rect x="220" y="105" width="400" height="36" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="232" y="128" font-size="12" class="t-amber">3. Conversion: int to double, double to int, long to int</text>
<rect x="220" y="150" width="400" height="36" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="232" y="173" font-size="12" class="t-purple">4. User-defined: constructor or conversion operator</text>
<rect x="20" y="105" width="150" height="81" rx="6" class="s-red f-red" stroke-width="2"/><text x="95" y="130" text-anchor="middle" font-size="12" class="t-red">two candidates tie</text><text x="95" y="148" text-anchor="middle" font-size="12" class="t-red">at the best level:</text><text x="95" y="168" text-anchor="middle" font-size="12" font-weight="600" class="t-red">AMBIGUOUS</text>
<text x="420" y="214" text-anchor="middle" font-size="12" class="t-mute">search from the top: first level with one candidate wins</text>
</svg>
<p>Click through the calls of the program below. The candidates are f(int), f(double) and f(char).</p>
<div class="steps">
<div class="st"><b>f('A')</b>: 'A' is a char, and f(char) exists: <span class="hl-g">exact match</span>, f(char).</div>
<div class="st"><b>f(10)</b>: 10 is an int: exact match, f(int).</div>
<div class="st"><b>f(2.5f)</b>: a float. No f(float). float to double is a <span class="hl-b">promotion</span> (level 2), float to int is only a conversion (level 3): f(double).</div>
<div class="st"><b>f(true)</b>: bool to int is a promotion; bool to char or double are conversions: f(int), printing 1.</div>
<div class="st"><b>f(s)</b> with short s: short to int is a promotion: f(int).</div>
<div class="st"><b>f(7L)</b>: a long. long to int, long to double and long to char are <b>all</b> standard conversions (level 3). Three-way tie: <span class="hl-r">ambiguous</span>, compile error.</div>
</div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
void f(int x)    { cout &lt;&lt; "f(int) "    &lt;&lt; x &lt;&lt; endl; }
void f(double x) { cout &lt;&lt; "f(double) " &lt;&lt; x &lt;&lt; endl; }
void f(char x)   { cout &lt;&lt; "f(char) "   &lt;&lt; x &lt;&lt; endl; }
int main() {
    f('A');        // exact match: char
    f(10);         // exact match: int
    f(2.5f);       // float -&gt; double is a promotion
    f(true);       // bool -&gt; int is a promotion
    short s = 4;
    f(s);          // short -&gt; int is a promotion
    f(7L);         // long: int and double are BOTH conversions -&gt; see below
    return 0;
}</code></pre>
<pre><code>error: call of overloaded ‘f(long int)’ is ambiguous</code></pre>
<p>Remove the f(7L) line and the program prints:</p>
<pre><code>f(char) A
f(int) 10
f(double) 2.5
f(int) 1
f(int) 4</code></pre>

<h2>2. Ambiguity</h2>
<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Why is g(3.14) ambiguous with g(int) and g(float)?</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

void g(int x)   { cout &lt;&lt; "int " &lt;&lt; x &lt;&lt; endl; }
void g(float x) { cout &lt;&lt; "float " &lt;&lt; x &lt;&lt; endl; }

int main() {
    g(3.14);     // ERROR: 3.14 is a double; double-&gt;int and double-&gt;float are both
                 // standard conversions of the same rank, so the call is ambiguous
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>3.14 is a double literal. There is no g(double).</li>
<li>double to float and double to int are both standard conversions (same rank), so neither wins.</li>
<li>Fix: call g(3.14f) or g(3), add g(double), or cast: g((float)3.14).</li></ol>
<pre><code>error: call of overloaded ‘g(double)’ is ambiguous</code></pre>
<p class="ans">Answer: compile error, as shown.</p></div>
<p>Default arguments can also create ambiguity:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

void show(int a)            { cout &lt;&lt; a &lt;&lt; endl; }
void show(int a, int b = 0) { cout &lt;&lt; a &lt;&lt; " " &lt;&lt; b &lt;&lt; endl; }

int main() {
    show(5, 6);  // fine: only the second fits
    show(5);     // ERROR: both fit, ambiguous
    return 0;
}</code></pre>
<pre><code>error: call of overloaded ‘show(int)’ is ambiguous</code></pre>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q7(b) (5 marks)</p><p>Class Calculator with a member function product() overloaded for two integers, two floating-point numbers and three integers.</p></div>
<div class="wex"><p class="lab">Worked example 3b (FAT D1 Q7(b), solved)</p>
<p class="q">Write the class and call each version.</p>
<p class="sol">Solution</p>
<ol><li>Three member functions named product with parameter lists (int, int), (float, float), (int, int, int): different types and different number, so they are valid overloads.</li>
<li>Pass float literals with the f suffix: 2.5f and 4.2f. A plain 2.5 is a double, and double to int and double to float tie (ambiguous).</li>
<li>6 x 7 = 42; 2.5 x 4.2 = 10.5; 2 x 3 x 4 = 24.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Calculator {
public:
    int   product(int a, int b)        { return a * b; }        // two ints
    float product(float a, float b)    { return a * b; }        // two floats
    int   product(int a, int b, int c) { return a * b * c; }    // three ints
};

int main() {
    Calculator c;
    cout &lt;&lt; "product(6, 7)          = " &lt;&lt; c.product(6, 7) &lt;&lt; endl;
    cout &lt;&lt; "product(2.5f, 4.2f)    = " &lt;&lt; c.product(2.5f, 4.2f) &lt;&lt; endl;
    cout &lt;&lt; "product(2, 3, 4)       = " &lt;&lt; c.product(2, 3, 4) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>product(6, 7)          = 42
product(2.5f, 4.2f)    = 10.5
product(2, 3, 4)       = 24</code></pre>
<p>If main wrote <code>c.product(2.5, 4.2)</code> instead:</p>
<pre><code>error: call of overloaded ‘product(double, double)’ is ambiguous</code></pre>
<p class="ans">Answer: as shown. Mention the f suffix in your answer: it is the detail examiners look for.</p></div>

<div class="wex"><p class="lab">Worked example 3c (from your syllabus lab list: fitness tracker, "multiple versions of functions")</p>
<p class="q">Members may give only height and weight, or also an activity level. Overload compute() so both cases work: BMI = weight / height², and, when the activity level is given, also a calorie estimate (25, 30 or 35 kcal per kg for Low, Moderate, High).</p>
<p class="sol">Solution</p>
<ol><li>Version 1: compute(double h, double w). Version 2: compute(double h, double w, string activity), which calls version 1 to avoid repeating the formula.</li>
<li>Asha: 54 / 1.60² = 54 / 2.56 = 21.09. Rahul: 70 / 1.75² = 70 / 3.0625 = 22.86, calories 70 x 30 = 2100.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class HealthMetrics {
public:
    // version 1: BMI only (height in m, weight in kg)
    double compute(double h, double w) {
        return w / (h * h);
    }
    // version 2: BMI plus a daily calorie estimate from the activity level
    double compute(double h, double w, string activity) {
        double bmi = compute(h, w);                       // reuse version 1
        double factor = (activity == "High") ? 35 : (activity == "Moderate") ? 30 : 25;
        cout &lt;&lt; "  calories/day approx " &lt;&lt; w * factor &lt;&lt; " (" &lt;&lt; activity &lt;&lt; ")" &lt;&lt; endl;
        return bmi;
    }
};

int main() {
    HealthMetrics hm;
    cout &lt;&lt; "Asha:  BMI " &lt;&lt; hm.compute(1.60, 54) &lt;&lt; endl;
    double b = hm.compute(1.75, 70, "Moderate");
    cout &lt;&lt; "Rahul: BMI " &lt;&lt; b &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Asha:  BMI 21.0937
  calories/day approx 2100 (Moderate)
Rahul: BMI 22.8571</code></pre>
<p class="ans">Answer: as shown (cout prints 6 significant digits). The calorie factors are a simple teaching model, not medical advice.</p></div>

<div class="wex"><p class="lab">Worked example 3d (overloaded member functions)</p>
<p class="q">One show() for int, double, string, and (string, count).</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Printer {
public:
    void show(int n)            { cout &lt;&lt; "Integer: " &lt;&lt; n &lt;&lt; endl; }
    void show(double d)         { cout &lt;&lt; "Real: " &lt;&lt; d &lt;&lt; endl; }
    void show(string s)         { cout &lt;&lt; "Text: " &lt;&lt; s &lt;&lt; endl; }
    void show(string s, int k)  { for (int i = 0; i &lt; k; i++) cout &lt;&lt; s; cout &lt;&lt; endl; }
};

int main() {
    Printer p;
    p.show(42);
    p.show(3.75);
    p.show(string("VIT"));
    p.show("=*", 5);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>p.show("=*", 5) matches (string, int): the literal converts to string (user-defined conversion) and there is only one two-parameter version.</li>
<li><code>string("VIT")</code> is used for the one-argument call to make the exact match obvious.</li></ol>
<pre><code>Integer: 42
Real: 3.75
Text: VIT
=*=*=*=*=*</code></pre>
<p class="ans">Answer: as shown.</p></div>

<h3>Predict the output</h3>
<pre><code>#include &lt;iostream&gt;
using namespace std;
int sq(int x)       { return x * x; }
double sq(double x) { return x * x + 0.5; }
int add(int a, int b = 10) { return a + b; }
int main() {
    cout &lt;&lt; sq(3) &lt;&lt; " " &lt;&lt; sq(3.0) &lt;&lt; " " &lt;&lt; sq('a' - 'Z') &lt;&lt; endl;
    cout &lt;&lt; add(5) &lt;&lt; " " &lt;&lt; add(5, 1) &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>9 9.5 49
15 6</code></pre>
<p>sq(3): int, so 9. sq(3.0): double version, 9 + 0.5 = 9.5. 'a' - 'Z' is an <b>int</b> (char arithmetic promotes to int): 97 - 90 = 7, so sq(int) gives 49. add(5) uses the default b = 10: 15; add(5, 1) = 6.</p></div></div>

<div class="box tip"><p class="t">Exam tip: how to score the "function overloading" 10-marker</p><p>2 marks: definition + "compile-time polymorphism, resolved by number/type/order of arguments". 1 mark: "return type alone is not enough". 5 marks: a program with at least three versions and the calls. 2 marks: output with a one-line reason for each call. If the question gives float data, use the f suffix in main.</p></div>
<h2>3. Overloaded constructors</h2>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Date {
    int d, m, y;
public:
    Date()                     : d(1), m(1), y(2026) { }    // overloaded constructors
    Date(int yy)               : d(1), m(1), y(yy)   { }
    Date(int dd, int mm, int yy) : d(dd), m(mm), y(yy) { }
    void show() const { cout &lt;&lt; d &lt;&lt; "/" &lt;&lt; m &lt;&lt; "/" &lt;&lt; y &lt;&lt; endl; }
};

int main() {
    Date a, b(2027), c(15, 8, 2026);
    a.show(); b.show(); c.show();
    return 0;
}</code></pre>
<pre><code>1/1/2026
1/1/2027
15/8/2026</code></pre>

<h2>4. Overloading vs hiding in a derived class</h2>
<p>A function in a derived class with the same name as a base function <b>hides all</b> base functions of that name, even with different parameters. This is not overloading, because the two functions are in different scopes.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base {
public:
    void print() { cout &lt;&lt; "Base::print()" &lt;&lt; endl; }
};
class Derived : public Base {
public:
    void print(int x) { cout &lt;&lt; "Derived::print(int) " &lt;&lt; x &lt;&lt; endl; }
};

int main() {
    Derived d;
    d.print();   // ERROR: Derived::print(int) HIDES Base::print(), it does not overload it
    return 0;
}</code></pre>
<pre><code>error: no matching function for call to ‘Derived::print()’</code></pre>
<p>Bring the base versions back with a using-declaration:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base {
public:
    void print()      { cout &lt;&lt; "Base::print()" &lt;&lt; endl; }
    void print(int x) { cout &lt;&lt; "Base::print(int) " &lt;&lt; x &lt;&lt; endl; }
};

class Derived : public Base {
public:
    using Base::print;                       // bring BOTH base versions back into view
    void print(double d) { cout &lt;&lt; "Derived::print(double) " &lt;&lt; d &lt;&lt; endl; }
};

int main() {
    Derived d;
    d.print();          // Base version, visible thanks to the using-declaration
    d.print(7);         // int: exact match with Base::print(int)
    d.print(7.5);       // double: Derived::print(double)
    return 0;
}</code></pre>
<pre><code>Base::print()
Base::print(int) 7
Derived::print(double) 7.5</code></pre>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Overloading</th><th class="l">Overriding</th></tr>
<tr><td class="l">Where</td><td class="l b">same scope (same class or namespace)</td><td class="l p">base and derived class</td></tr>
<tr><td class="l">Signature</td><td class="l b">must differ</td><td class="l p">must be the same</td></tr>
<tr><td class="l">Return type</td><td class="l b">may differ, but cannot be the only difference</td><td class="l p">must be the same (or covariant)</td></tr>
<tr><td class="l">Binding</td><td class="l b">compile time (early)</td><td class="l p">run time if virtual (late)</td></tr>
<tr><td class="l">Inheritance needed</td><td class="l b">no</td><td class="l p">yes</td></tr>
<tr><td class="l">Keyword</td><td class="l b">none</td><td class="l p">virtual in the base (override optional in derived)</td></tr>
<tr><td class="l">Purpose</td><td class="l b">same operation on different data</td><td class="l p">derived class changes base behaviour</td></tr>
<tr><td class="l">Example</td><td class="l b">product(int,int), product(float,float)</td><td class="l p">Account::calculateInterest() redefined in SavingsAccount</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Overloading on return type only.</li>
<li>Assuming area(2) calls the double version: an int argument picks an int overload if one exists.</li>
<li>Forgetting that a double literal (3.14) does not exactly match float.</li>
<li>Expecting a derived-class function to overload a base-class function with the same name.</li>
<li>Combining default arguments with an overload that has fewer parameters (ambiguous call).</li>
<li>Passing 2.5 (a double) to overloads that take int and float: ambiguous. Write 2.5f.</li>
<li>Thinking a long argument "obviously" goes to int: long to int and long to double are both conversions, so it can tie.</li>
<li>Calling overloading "run-time polymorphism". It is compile-time; only virtual functions give run-time polymorphism.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Overloads must differ in?</div><div class="bk">Number, type or order of parameters (not the return type alone)</div></div>
<div class="flip"><div class="fr">Ranking of matches</div><div class="bk">Exact, promotion, standard conversion, user-defined; tie at best = ambiguous</div></div>
<div class="flip"><div class="fr">f(int) and f(float); f(2.5)?</div><div class="bk">Ambiguous: 2.5 is double, both are conversions</div></div>
<div class="flip"><div class="fr">f(int) and f(double); f('x')?</div><div class="bk">f(int): char to int is a promotion</div></div>
<div class="flip"><div class="fr">Derived::print(int) and Base::print(): d.print()?</div><div class="bk">Error: the derived name hides the base one (fix: using Base::print;)</div></div>
<div class="flip"><div class="fr">Overloading is which polymorphism?</div><div class="bk">Compile-time (static, early binding)</div></div>
<div class="flip"><div class="fr">FAT D1 Q7(b)</div><div class="bk">Calculator::product for (int,int), (float,float), (int,int,int)</div></div>
</div>
`,
  quiz: [
    {q: "Which pair is NOT a valid overload?", o: ["void f(int) and void f(double)", "void f(int) and void f(int, int)", "int f(int) and double f(int)", "void f(int, char) and void f(char, int)"], a: 2, w: "They differ only in return type."},
    {q: "Given f(int) and f(double), the call f('x') calls", o: ["f(int)", "f(double)", "ambiguous", "error"], a: 0, w: "char to int is an integral promotion, better than the conversion to double."},
    {q: "Given f(int) and f(float), the call f(1.5) is", o: ["f(int)", "f(float)", "ambiguous", "f(double) is generated"], a: 2, w: "1.5 is a double; both are standard conversions of equal rank."},
    {q: "Given f(int) and f(double), the call f(2.5f) calls", o: ["f(int)", "f(double)", "ambiguous", "error"], a: 1, w: "float to double is a promotion."},
    {q: "Function overloading is an example of", o: ["run-time polymorphism", "compile-time polymorphism", "inheritance", "encapsulation"], a: 1, w: "The call is bound by the compiler."},
    {q: "Base has print() and Derived (public) has print(int). For a Derived object d, d.print() is", o: ["Base::print()", "a compile error", "Derived::print(int) with 0", "ambiguous"], a: 1, w: "Derived::print hides every Base::print; add using Base::print; to fix."},
    {q: "With f(int), f(double) and f(char) visible, which call is ambiguous?", o: ["f('A')", "f(2.5f)", "f(true)", "f(7L)"], a: 3, w: "long converts to int, double and char by standard conversions of equal rank. 'A' is exact for char; 2.5f promotes to double; true promotes to int."},
    {q: "FAT D1 Q7(b): product(int,int), product(float,float), product(int,int,int). The call c.product(2.5, 4.2) is", o: ["product(float,float)", "product(int,int) with truncation", "ambiguous: compile error", "product(int,int,int)"], a: 2, w: "2.5 and 4.2 are double literals. double to float and double to int are both standard conversions, so the two-argument versions tie. Write 2.5f, 4.2f."},
    {q: "int sq(int) returns x*x; double sq(double) returns x*x + 0.5. sq('a' - 'Z') prints", o: ["49", "49.5", "7", "error: char argument"], a: 0, w: "'a' - 'Z' is computed in int (97 - 90 = 7), so sq(int) runs: 49. No char overload is needed."},
    {q: "Which of these is the ONLY difference allowed to be missing between two overloads?", o: ["The parameter types", "The number of parameters", "The return type", "The order of parameter types"], a: 2, w: "Overloads may have the same return type; what must differ is the parameter list. Differing only in return type is an error."},
    {q: "Your slides list the two kinds of polymorphism. Function overloading belongs to", o: ["run-time polymorphism, via virtual functions", "compile-time polymorphism, with operator overloading", "neither; it is encapsulation", "run-time polymorphism, via late binding"], a: 1, w: "The compiler picks the function from the arguments (early binding), same as operator overloading. Virtual functions give the run-time kind."},
    {q: "void show(int a) and void show(int a, int b = 0) both exist. show(5, 6) is", o: ["ambiguous", "the second version", "the first version", "a compile error: default arguments cannot overload"], a: 1, w: "Only the two-parameter version accepts two arguments. show(5) would be the ambiguous call, because both versions accept one argument."},
    {q: "Which pair of member functions can coexist as overloads in one class?", o: ["int get() and double get()", "void set(int x) and void set(int y)", "void set(int) and void set(int, int)", "static void f(int) and void f(int)"], a: 2, w: "Different number of parameters. Return type only, parameter names only, or static versus non-static with the same parameters are not valid overloads."},
    {q: "In the fitness example, compute(h, w, activity) calls compute(h, w) inside it. This is", o: ["recursion that never stops", "a call to the other overload, chosen by argument count", "illegal: an overload cannot call another", "run-time polymorphism"], a: 1, w: "Two arguments select the two-parameter version at compile time. Reusing one overload inside another avoids repeating the formula."}
  ],
  exam: [
    {q: 'What is function overloading? Write a program that overloads a function volume() to compute the volume of a cube, a cylinder and a cuboid.', m: 10, ans: String.raw`
<p><b>Definition</b>: defining several functions with the same name but different parameter lists in the same scope; the compiler selects the correct one from the number, types and order of the arguments (compile-time polymorphism). Return type alone cannot distinguish overloads.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

const double PI = 3.14159;

int volume(int side)                    { return side * side * side; }       // cube
double volume(double r, int h)          { return PI * r * r * h; }          // cylinder
long volume(long l, int b, int h)       { return l * b * h; }               // cuboid

int main() {
    cout &lt;&lt; "Cube (side 4): " &lt;&lt; volume(4) &lt;&lt; endl;
    cout &lt;&lt; "Cylinder (r 2.5, h 10): " &lt;&lt; volume(2.5, 10) &lt;&lt; endl;
    cout &lt;&lt; "Cuboid (100 x 75 x 15): " &lt;&lt; volume(100L, 75, 15) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Cube (side 4): 64
Cylinder (r 2.5, h 10): 196.349
Cuboid (100 x 75 x 15): 112500</code></pre>
<p>Check: $4^3=64$; $\pi r^2 h = 3.14159 \times 6.25 \times 10 \approx 196.349$; $100 \times 75 \times 15 = 112500$. The 100L literal makes the first argument long so the cuboid version is an exact match.</p>`},
    {q: 'Explain how the compiler resolves a call to an overloaded function. When does an ambiguity arise? Illustrate with examples involving type promotion, standard conversion and default arguments.', m: 8, ans: String.raw`
<p>Steps: exact match, promotion, standard conversion, user-defined conversion, ellipsis; the best unique match wins; a tie is ambiguous.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

void f(int x)    { cout &lt;&lt; "f(int) got " &lt;&lt; x &lt;&lt; endl; }
void f(double x) { cout &lt;&lt; "f(double) got " &lt;&lt; x &lt;&lt; endl; }
void f(char c)   { cout &lt;&lt; "f(char) got " &lt;&lt; c &lt;&lt; endl; }

int main() {
    f(5);            // exact match: int
    f(2.5);          // exact match: double
    f('A');          // exact match: char
    f(2.5f);         // float -&gt; double is a promotion: f(double)
    short s = 7;
    f(s);            // short -&gt; int is a promotion: f(int)
    bool b = true;
    f(b);            // bool -&gt; int is a promotion: f(int)
    return 0;
}</code></pre>
<pre><code>f(int) got 5
f(double) got 2.5
f(char) got A
f(double) got 2.5
f(int) got 7
f(int) got 1</code></pre>
<p>Ambiguity examples: g(int)/g(float) with g(3.14) (both standard conversions); show(int)/show(int, int = 0) with show(5). Show the error messages from section 2 and the fixes.</p>`},
    {q: 'Differentiate between function overloading and function overriding. What is name hiding and how is it fixed?', m: 6, ans: String.raw`
<p>Write the comparison table from section 4.</p>
<p><b>Name hiding</b>: a derived-class function hides all base functions with the same name regardless of parameters, so d.print() fails when Derived declares only print(int). Fix with using Base::print; inside Derived, or call d.Base::print().</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base {
public:
    void print()      { cout &lt;&lt; "Base::print()" &lt;&lt; endl; }
    void print(int x) { cout &lt;&lt; "Base::print(int) " &lt;&lt; x &lt;&lt; endl; }
};

class Derived : public Base {
public:
    using Base::print;                       // bring BOTH base versions back into view
    void print(double d) { cout &lt;&lt; "Derived::print(double) " &lt;&lt; d &lt;&lt; endl; }
};

int main() {
    Derived d;
    d.print();          // Base version, visible thanks to the using-declaration
    d.print(7);         // int: exact match with Base::print(int)
    d.print(7.5);       // double: Derived::print(double)
    return 0;
}</code></pre>
<pre><code>Base::print()
Base::print(int) 7
Derived::print(double) 7.5</code></pre>`},
    {q: 'Asked in FAT D1 April 2026, Q7(b) (5 marks). Create a class Calculator with a member function product() overloaded to find the product of (i) two integers, (ii) two floating-point numbers and (iii) three integers. Demonstrate all three.', m: 5, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Calculator {
public:
    int   product(int a, int b)        { return a * b; }        // two ints
    float product(float a, float b)    { return a * b; }        // two floats
    int   product(int a, int b, int c) { return a * b * c; }    // three ints
};

int main() {
    Calculator c;
    cout &lt;&lt; "product(6, 7)          = " &lt;&lt; c.product(6, 7) &lt;&lt; endl;
    cout &lt;&lt; "product(2.5f, 4.2f)    = " &lt;&lt; c.product(2.5f, 4.2f) &lt;&lt; endl;
    cout &lt;&lt; "product(2, 3, 4)       = " &lt;&lt; c.product(2, 3, 4) &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>product(6, 7)          = 42
product(2.5f, 4.2f)    = 10.5
product(2, 3, 4)       = 24</code></pre>
<p>The three versions differ in parameter type or number, so the compiler chooses at compile time. Pass floats as 2.5f: <code>c.product(2.5, 4.2)</code> would be ambiguous (double to int and double to float are equal-rank conversions). Marks: class with three overloads 3, calls and output 2.</p>`},
    {q: 'Explain, with the ranking rules, how the compiler selects an overloaded function. For f(int), f(double) and f(char), state which function is called (or why the call fails) for f(\'A\'), f(10), f(2.5f), f(true), f(short), f(7L). (6 marks)', m: 6, ans: String.raw`
<p><b>Ranking (2 marks)</b>: exact match, then promotion (char/short/bool to int, float to double), then standard conversion (int to double, double to int, long to int, ...), then user-defined conversion. The best rank must be unique, otherwise the call is ambiguous.</p>
<div class="tw"><table><tr><th class="l">Call</th><th class="l">Chosen</th><th class="l">Why</th></tr>
<tr><td class="l">f('A')</td><td class="l g">f(char)</td><td class="l">exact match</td></tr>
<tr><td class="l">f(10)</td><td class="l g">f(int)</td><td class="l">exact match</td></tr>
<tr><td class="l">f(2.5f)</td><td class="l g">f(double)</td><td class="l">float to double is a promotion</td></tr>
<tr><td class="l">f(true)</td><td class="l g">f(int), prints 1</td><td class="l">bool to int is a promotion</td></tr>
<tr><td class="l">f(short)</td><td class="l g">f(int)</td><td class="l">promotion</td></tr>
<tr><td class="l">f(7L)</td><td class="l r">error</td><td class="l">long to int/double/char are all conversions: ambiguous</td></tr></table></div>
<pre><code>f(char) A
f(int) 10
f(double) 2.5
f(int) 1
f(int) 4</code></pre>
<p>and for f(7L): <code>error: call of overloaded ‘f(long int)’ is ambiguous</code></p>`},
    {q: 'A fitness centre records height and weight for every member and, optionally, the activity level (Low / Moderate / High). Using function overloading, write a class that computes BMI = weight / height² when only height and weight are given, and BMI plus a calorie estimate (25, 30 or 35 kcal per kg) when the activity level is also given. (10 marks)', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class HealthMetrics {
public:
    // version 1: BMI only (height in m, weight in kg)
    double compute(double h, double w) {
        return w / (h * h);
    }
    // version 2: BMI plus a daily calorie estimate from the activity level
    double compute(double h, double w, string activity) {
        double bmi = compute(h, w);                       // reuse version 1
        double factor = (activity == "High") ? 35 : (activity == "Moderate") ? 30 : 25;
        cout &lt;&lt; "  calories/day approx " &lt;&lt; w * factor &lt;&lt; " (" &lt;&lt; activity &lt;&lt; ")" &lt;&lt; endl;
        return bmi;
    }
};

int main() {
    HealthMetrics hm;
    cout &lt;&lt; "Asha:  BMI " &lt;&lt; hm.compute(1.60, 54) &lt;&lt; endl;
    double b = hm.compute(1.75, 70, "Moderate");
    cout &lt;&lt; "Rahul: BMI " &lt;&lt; b &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Asha:  BMI 21.0937
  calories/day approx 2100 (Moderate)
Rahul: BMI 22.8571</code></pre>
<p>Check: 54 / 2.56 = 21.09; 70 / 3.0625 = 22.86; 70 x 30 = 2100. The two compute() functions differ in the number of parameters, so the call with three arguments selects version 2 at compile time; version 2 reuses version 1. Marks: overloads 4, calculations 3, main + output 2, explanation 1.</p>`},
    {q: 'Differentiate function overloading and function overriding (any five points) with a short code fragment for each. (5 marks)', m: 5, ans: String.raw`
<div class="tw"><table><tr><th class="l">Point</th><th class="l">Overloading</th><th class="l">Overriding</th></tr>
<tr><td class="l">Scope</td><td class="l">same class</td><td class="l">base and derived class</td></tr>
<tr><td class="l">Signature</td><td class="l">different parameter lists</td><td class="l">identical signature</td></tr>
<tr><td class="l">Binding</td><td class="l">compile time</td><td class="l">run time when virtual</td></tr>
<tr><td class="l">Inheritance</td><td class="l">not needed</td><td class="l">required</td></tr>
<tr><td class="l">Polymorphism</td><td class="l">static</td><td class="l">dynamic</td></tr></table></div>
<pre><code>// overloading
int add(int a, int b);
double add(double a, double b);

// overriding
class Account { public: virtual double interest() { return 0; } };
class Savings : public Account {
    double balance = 10000;
public:
    double interest() override { return balance * 0.04; }   // same signature
};</code></pre>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-5',
  mod: 4,
  title: 'Operator overloading',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Operator overloading gives operators such as +, ==, ++ and &lt;&lt; a meaning for your own classes, so that c3 = c1 + c2 works for complex numbers just as it does for ints. It is another form of compile-time polymorphism.</p>

<h2>1. Syntax and the two forms</h2>
<div class="box def"><p class="t">Definition (from your class slides)</p><p><b>Operator overloading</b> gives the normal C++ operators (+, *, &lt;= and so on) additional meanings when they are applied to user-defined data types. Syntax: <code>return_type operator symbol (arguments) { ... }</code></p></div>
<div class="box formula"><p class="t">Forms to memorise</p>
<pre><code>return_type operator@(parameters)    // @ is the operator symbol

// member function: left operand is the calling object (*this)
Complex Complex::operator+(const Complex &amp;c) const;
// friend (non-member): every operand is a parameter
friend Complex operator-(const Complex &amp;a, const Complex &amp;b);</code></pre>
<div class="tw"><table>
<tr><th class="l">Operator kind</th><th>Arguments as member</th><th>Arguments as friend</th></tr>
<tr><td class="l">Unary (-a, ++a, !a)</td><td>0</td><td>1</td></tr>
<tr><td class="l">Binary (a + b, a == b)</td><td>1</td><td>2</td></tr>
</table></div>
<p>a + b is translated to <code>a.operator+(b)</code> (member) or <code>operator+(a, b)</code> (friend).</p></div>

<svg viewBox="0 0 640 190" class="fig" role="img" aria-label="How c3 = c1 + c2 is translated: as a member function it becomes c1.operator+(c2), where c1 is the calling object this and c2 is the parameter; the function builds and returns a temporary Complex that is copied into c3.">
<rect x="20" y="15" width="180" height="40" rx="8" class="s-acc f-acc" stroke-width="2"/><text x="110" y="40" text-anchor="middle" font-size="15" font-weight="600" class="t-acc">c3 = c1 + c2</text>
<line x1="200" y1="35" x2="250" y2="35" stroke="currentColor" stroke-width="1.5"/><path d="M250,29 L262,35 L250,41 z" fill="currentColor"/>
<rect x="265" y="15" width="355" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="442" y="40" text-anchor="middle" font-size="15" class="t-blue">c3 = c1.operator+(c2)</text>
<rect x="265" y="80" width="110" height="36" rx="6" class="s-green f-green" stroke-width="2"/><text x="320" y="103" text-anchor="middle" font-size="12" class="t-green">c1 = *this</text>
<rect x="390" y="80" width="110" height="36" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="445" y="103" text-anchor="middle" font-size="12" class="t-purple">c2 = parameter</text>
<rect x="515" y="80" width="105" height="36" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="567" y="103" text-anchor="middle" font-size="12" class="t-amber">returns temp</text>
<g stroke="currentColor" stroke-width="1.2"><line x1="330" y1="55" x2="320" y2="80"/><line x1="470" y1="55" x2="445" y2="80"/><line x1="560" y1="55" x2="567" y2="80"/></g>
<text x="20" y="150" font-size="12" class="t-mute">friend version:</text>
<rect x="120" y="132" width="250" height="34" rx="6" class="s-pink f-pink" stroke-width="2"/><text x="245" y="154" text-anchor="middle" font-size="13" class="t-pink">c3 = operator+(c1, c2)</text>
<text x="385" y="154" font-size="12" class="t-mute">both operands are parameters</text>
</svg>

<h3>Rules (often asked)</h3>
<ul>
<li>Only existing operators can be overloaded; you cannot invent new symbols such as ** or &lt;&gt;.</li>
<li>Precedence, associativity and the number of operands cannot change.</li>
<li>At least one operand must be of a user-defined type (you cannot redefine + for two ints).</li>
<li><b>Cannot be overloaded</b>: <code>::</code> (scope resolution), <code>.</code> (member access), <code>.*</code> (pointer-to-member), <code>?:</code> (conditional), <code>sizeof</code>, <code>typeid</code>.</li>
<li><b>Must be member functions</b>: <code>=</code>, <code>()</code>, <code>[]</code>, <code>-&gt;</code>.</li>
<li><b>Must be non-members (usually friends)</b> when the left operand is not an object of the class: <code>cout &lt;&lt; obj</code>, <code>cin &gt;&gt; obj</code>, <code>2 * obj</code>.</li>
<li>Overloaded operators (except =) are inherited; a derived class gets its own implicit copy assignment, which hides the base operator=.</li>
</ul>

<svg viewBox="0 0 640 175" class="fig" role="img" aria-label="Operator chart: green operators can be overloaded as member or friend; amber operators =, (), [] and -> must be member functions; red operators ::, ., .*, ?:, sizeof and typeid cannot be overloaded.">
<g font-size="12" text-anchor="middle">
<rect x="15" y="12" width="610" height="44" rx="8" class="s-green f-green" stroke-width="1.5"/>
<text x="320" y="31" class="t-green">member or friend: + - * / % ^ &amp; | ! == != &lt; &gt; &lt;= &gt;= += -= *= ++ -- &amp;&amp; || , new delete</text>
<text x="320" y="49" class="t-green">&lt;&lt; and &gt;&gt; with streams: friend (left operand is cout / cin)</text>
<rect x="15" y="66" width="610" height="40" rx="8" class="s-amber f-amber" stroke-width="1.5"/>
<text x="320" y="91" class="t-amber">member only:  =   ()   []   -&gt;</text>
<rect x="15" y="116" width="610" height="40" rx="8" class="s-red f-red" stroke-width="1.5"/>
<text x="320" y="141" class="t-red">cannot be overloaded:  ::   .   .*   ?:   sizeof   typeid</text>
</g></svg>
<div class="box danger"><p class="t">Slide check: two statements on your slides</p>
<ol>
<li>The slide lists <b>#</b> among the operators that cannot be overloaded. # is a preprocessor symbol, not a C++ operator, so it is simply irrelevant; the list you should write is <code>::  .  .*  ?:  sizeof  typeid</code> (the slide misses <code>.*</code>).</li>
<li>The slide says "the operator function for the assignment operator is inherited by any derived class". In standard C++ it is the other way round: every class gets its own implicitly declared copy assignment operator, which <b>hides</b> every base operator=. So a base operator= is not usable through a derived object unless the derived class writes <code>using Base::operator=;</code>. The slide's other rule, that a friend cannot overload =, is correct.</li>
</ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Base {
public:
    int v = 0;
    Base &amp;operator=(int x) { v = x; cout &lt;&lt; "Base::operator=(int)" &lt;&lt; endl; return *this; }
};
class Derived : public Base { };
int main() {
    Derived d;
    d = 5;          // is Base::operator=(int) inherited?
    return 0;
}</code></pre>
<pre><code>error: no match for ‘operator=’ (operand types are ‘Derived’ and ‘int’)</code></pre>
<p>Adding <code>public: using Base::operator=;</code> to Derived makes it print <code>Base::operator=(int)</code>.</p></div>
<div class="box tip"><p class="t">The 4 steps on your slides (write them for a 2-mark "steps" question)</p><ol><li>Create a class that defines the data type to be used in the overloading operation.</li><li>Declare the operator function <code>operator@()</code> as a member function or a friend function inside the class.</li><li>Define the operator function inside or outside the class.</li><li>Use the operator in main() like a built-in operator.</li></ol></div>

<div class="wex"><p class="lab">Worked example 1 (binary operators and streams)</p>
<p class="q">Write a Complex class with + and * as members, - as a friend, == and the stream operators.</p>
<p class="sol">Solution</p>
<ol><li>a + b becomes a.operator+(b): build Complex(re + c.re, im + c.im).</li>
<li>Multiplication: (3 + 2i)(1 - 4i) = 3 - 12i + 2i - 8i squared = 3 + 8 - 10i = 11 - 10i.</li>
<li>operator&lt;&lt; must be a friend because its left operand is cout (an ostream), and it returns the stream so that cout &lt;&lt; a &lt;&lt; b chains.</li>
<li>a + 5 works because the constructor Complex(double r = 0, double i = 0) converts 5 to Complex(5, 0). (5 + a would also work only with a non-member operator+.)</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Complex {
    double re, im;
public:
    Complex(double r = 0, double i = 0) : re(r), im(i) { }

    Complex operator+(const Complex &amp;c) const {          // member: left operand is *this
        return Complex(re + c.re, im + c.im);
    }
    Complex operator*(const Complex &amp;c) const {          // (a+bi)(c+di) = (ac-bd) + (ad+bc)i
        return Complex(re * c.re - im * c.im, re * c.im + im * c.re);
    }
    bool operator==(const Complex &amp;c) const { return re == c.re &amp;&amp; im == c.im; }

    friend Complex operator-(const Complex &amp;a, const Complex &amp;b);   // friend: both operands are parameters
    friend ostream&amp; operator&lt;&lt;(ostream &amp;out, const Complex &amp;c);     // must be a friend (left operand is cout)
    friend istream&amp; operator&gt;&gt;(istream &amp;in, Complex &amp;c);
};

Complex operator-(const Complex &amp;a, const Complex &amp;b) { return Complex(a.re - b.re, a.im - b.im); }

ostream&amp; operator&lt;&lt;(ostream &amp;out, const Complex &amp;c) {
    out &lt;&lt; c.re &lt;&lt; (c.im &lt; 0 ? " - " : " + ") &lt;&lt; (c.im &lt; 0 ? -c.im : c.im) &lt;&lt; "i";
    return out;                                          // returning the stream allows chaining
}
istream&amp; operator&gt;&gt;(istream &amp;in, Complex &amp;c) { in &gt;&gt; c.re &gt;&gt; c.im; return in; }

int main() {
    Complex a, b;
    cin &gt;&gt; a &gt;&gt; b;                       // reads 3 2 1 -4
    cout &lt;&lt; "a = " &lt;&lt; a &lt;&lt; ", b = " &lt;&lt; b &lt;&lt; endl;
    cout &lt;&lt; "a + b = " &lt;&lt; a + b &lt;&lt; endl;
    cout &lt;&lt; "a - b = " &lt;&lt; a - b &lt;&lt; endl;
    cout &lt;&lt; "a * b = " &lt;&lt; a * b &lt;&lt; endl;
    cout &lt;&lt; "a == b ? " &lt;&lt; (a == b) &lt;&lt; endl;
    Complex c = a + 5;                   // 5 is converted to Complex(5, 0) by the constructor
    cout &lt;&lt; "a + 5 = " &lt;&lt; c &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>3 2
1 -4</code></pre>
<pre><code>a = 3 + 2i, b = 1 - 4i
a + b = 4 - 2i
a - b = 2 + 6i
a * b = 11 - 10i
a == b ? 0
a + 5 = 8 + 2i</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 1b (from your class slides: +, -, &lt;, &lt;= and +=)</p>
<p class="q">class sample holds int x. The slides overload + and - (returning a new sample), &lt; and &lt;= (returning int 1 or 0) and += . Predict every line.</p>
<p class="sol">Solution</p>
<ol><li>ob1 + ob2 = 10 + 20 = 30; ob1 - ob2 = 10 - 20 = -10.</li>
<li>p(20) &lt; q(100) is 1, q &lt; p is 0; &lt;= gives the same 1 and 0.</li>
<li>ob2 += ob1 changes ob2.x to 20 + 10 = 30; ob1 is unchanged at 10. The slide's operator+= returns <code>(x += s.x)</code>, an int, which is turned into a sample by the constructor sample(int).</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class sample {
    int x;
public:
    sample() { x = 0; }
    sample(int one) { x = one; }
    sample operator+(sample s) { sample t; t.x = x + s.x; return t; }
    sample operator-(sample s) { sample t; t.x = x - s.x; return t; }
    int operator&lt;(sample s)  { return x &lt; s.x; }
    int operator&lt;=(sample s) { return x &lt;= s.x; }
    sample operator+=(sample s) { return (x += s.x); }   // int -&gt; sample via sample(int)
    void display() { cout &lt;&lt; "X=" &lt;&lt; x &lt;&lt; endl; }
};
int main() {
    sample ob1(10), ob2(20), ob3;
    ob3 = ob1 + ob2;  ob3.display();          // slide: + gives 30
    ob3 = ob1 - ob2;  ob3.display();          // slide: - gives -10
    sample p(20), q(100);
    cout &lt;&lt; (p &lt; q) &lt;&lt; " " &lt;&lt; (q &lt; p) &lt;&lt; endl;        // slide: 1 0
    cout &lt;&lt; (p &lt;= q) &lt;&lt; " " &lt;&lt; (q &lt;= p) &lt;&lt; endl;      // slide: 1 0
    ob2 += ob1;                                         // slide: ob2 becomes 30
    ob1.display(); ob2.display();
    return 0;
}</code></pre>
<pre><code>X=30
X=-10
1 0
1 0
X=10
X=30</code></pre>
<p class="ans">Answer: X=30, X=-10, 1 0, 1 0, X=10, X=30, matching the slides.</p></div>

<div class="wex"><p class="lab">Worked example 1c (relational operators returning bool)</p>
<p class="q">Compare two students by CGPA with &gt; and ==.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Student {
    string name; double cgpa;
public:
    Student(string n, double c) : name(n), cgpa(c) { }
    bool operator&gt;(const Student &amp;s) const  { return cgpa &gt; s.cgpa; }
    bool operator==(const Student &amp;s) const { return cgpa == s.cgpa; }
    string getName() const { return name; }
};
int main() {
    Student a("Anu", 9.1), b("Bala", 8.7), c("Chitra", 9.1);
    cout &lt;&lt; (a &gt; b ? a.getName() : b.getName()) &lt;&lt; " has the higher CGPA" &lt;&lt; endl;
    cout &lt;&lt; "a == c ? " &lt;&lt; (a == c ? "same CGPA" : "different") &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>a &gt; b compares 9.1 &gt; 8.7: true, so Anu.</li><li>a == c compares 9.1 == 9.1: true.</li></ol>
<pre><code>Anu has the higher CGPA
a == c ? same CGPA</code></pre>
<p class="ans">Answer: as shown. Modern code returns bool; the slides return int (1/0), which also works.</p></div>

<div class="wex"><p class="lab">Worked example 1d (from your class slides: subscript operator [])</p>
<p class="q">The slide's <code>int operator[](int i) { return i; }</code> is called in a loop for i = 1 to 5. What is printed, and what is wrong with the design?</p>
<p class="sol">Solution</p>
<ol><li>t1[i] is translated to <code>t1.operator[](i)</code>, which returns i itself, so it prints 1 to 5.</li>
<li>The array a is never used. A real [] should return <code>a[i]</code> <b>by reference</b> (so <code>t[i] = v</code> works) and check the index; the slide's loop 1..5 would also be out of range for a[5] (valid indices 0..4).</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
const int SIZE = 5;
class test {
    int a[SIZE];
public:
    int operator[](int i) { return i; }   // slide version: returns the INDEX, not a[i]
};
int main() {
    test t1;
    for (int i = 1; i &lt;= SIZE; i++)
        cout &lt;&lt; t1[i] &lt;&lt; "\t";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>1	2	3	4	5	</code></pre>
<p>A proper version:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
const int SIZE = 5;
class SafeArray {
    int a[SIZE];
public:
    SafeArray() { for (int i = 0; i &lt; SIZE; i++) a[i] = (i + 1) * 10; }
    int &amp;operator[](int i) {                 // return a REFERENCE so t[i] = v works
        if (i &lt; 0 || i &gt;= SIZE) { cout &lt;&lt; "[index " &lt;&lt; i &lt;&lt; " out of range] "; return a[0]; }
        return a[i];
    }
};
int main() {
    SafeArray t;
    t[2] = 99;                               // writes through the reference
    for (int i = 0; i &lt; SIZE; i++) cout &lt;&lt; t[i] &lt;&lt; " ";
    cout &lt;&lt; endl;
    cout &lt;&lt; t[7] &lt;&lt; endl;                    // checked access
    return 0;
}</code></pre>
<pre><code>10 20 99 40 50 
[index 7 out of range] 10</code></pre>
<p class="ans">Answer: the slide prints 1 2 3 4 5 (indices, not data). [] must be a member function.</p></div>

<h2>2. Unary operators: prefix and postfix ++</h2>
<div class="box"><p class="t">Key idea</p>
<pre><code>Counter&amp; operator++();      // prefix  ++c : change, return the object
Counter  operator++(int);   // postfix c++ : the dummy int only marks "postfix";
                            //               save old value, change, return the OLD copy</code></pre></div>
<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict a, b, c and n.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Counter {
    int count;
public:
    Counter(int c = 0) : count(c) { }
    Counter&amp; operator++() {          // prefix ++c: increment, then return the object itself
        ++count;
        return *this;
    }
    Counter operator++(int) {        // postfix c++: the dummy int marks it as postfix
        Counter old = *this;         // remember the old value
        count++;
        return old;                  // return the OLD value
    }
    Counter operator-() const { return Counter(-count); }   // unary minus
    int get() const { return count; }
};

int main() {
    Counter c(5);
    Counter a = ++c;     // c becomes 6, a gets 6
    Counter b = c++;     // b gets 6, then c becomes 7
    Counter n = -c;      // n is -7, c unchanged
    cout &lt;&lt; "a=" &lt;&lt; a.get() &lt;&lt; " b=" &lt;&lt; b.get() &lt;&lt; " c=" &lt;&lt; c.get() &lt;&lt; " n=" &lt;&lt; n.get() &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>++c: c becomes 6 and a receives 6.</li>
<li>c++: b receives the old value 6, then c becomes 7.</li>
<li>-c returns a new Counter with -7; c itself is unchanged.</li></ol>
<pre><code>a=6 b=6 c=7 n=-7</code></pre>
<p class="ans">Answer: a=6 b=6 c=7 n=-7.</p></div>

<div class="wex"><p class="lab">Worked example 3 (feet and inches)</p>
<p class="q">Add two distances with carry, compare them with &lt;, and add with +=.</p>
<p class="sol">Solution</p>
<ol><li>The constructor normalises: 12 inches carry into 1 foot.</li>
<li>5'9" + 3'7" = 8 ft 16 in = 9 ft 4 in.</li>
<li>d2 &lt; d1: 43 in &lt; 69 in, true (1).</li>
<li>d1 += 5 in: 5 ft 14 in = 6 ft 2 in.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Distance {
    int feet;
    int inches;
public:
    Distance(int f = 0, int i = 0) : feet(f), inches(i) {
        feet += inches / 12;             // normalise: 12 inches = 1 foot
        inches %= 12;
    }
    Distance operator+(const Distance &amp;d) const {
        return Distance(feet + d.feet, inches + d.inches);   // constructor handles the carry
    }
    bool operator&lt;(const Distance &amp;d) const {
        return feet * 12 + inches &lt; d.feet * 12 + d.inches;
    }
    Distance&amp; operator+=(const Distance &amp;d) { *this = *this + d; return *this; }
    void show() const { cout &lt;&lt; feet &lt;&lt; "' " &lt;&lt; inches &lt;&lt; "\"" &lt;&lt; endl; }
};

int main() {
    Distance d1(5, 9), d2(3, 7);
    Distance d3 = d1 + d2;               // 8 ft 16 in -&gt; 9 ft 4 in
    d3.show();
    cout &lt;&lt; "d2 &lt; d1 ? " &lt;&lt; (d2 &lt; d1) &lt;&lt; endl;
    d1 += Distance(0, 5);                // 5 ft 14 in -&gt; 6 ft 2 in
    d1.show();
    return 0;
}</code></pre>
<pre><code>9' 4"
d2 &lt; d1 ? 1
6' 2"</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 4 (left operand not an object)</p>
<p class="q">Make both v * 3 and 3 * v work, and add a subscript operator.</p>
<p class="sol">Solution</p>
<ol><li>v * 3 is v.operator*(3): a member works.</li>
<li>3 * v would need 3.operator*(v), which is impossible for an int, so write a non-member operator*(int, const Vec&amp;), made a friend or simply calling the member.</li>
<li>operator[] must be a member: v[1] returns y = -3.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Vec {
    int x, y;
public:
    Vec(int a = 0, int b = 0) : x(a), y(b) { }
    Vec operator*(int k) const { return Vec(x * k, y * k); }     // v * 3 (member works)
    friend Vec operator*(int k, const Vec &amp;v);                   // 3 * v needs a non-member
    int operator[](int i) const { return i == 0 ? x : y; }       // subscript operator
    void show() const { cout &lt;&lt; "(" &lt;&lt; x &lt;&lt; ", " &lt;&lt; y &lt;&lt; ")" &lt;&lt; endl; }
};

Vec operator*(int k, const Vec &amp;v) { return v * k; }

int main() {
    Vec v(2, -3);
    (v * 3).show();
    (3 * v).show();          // left operand is an int, so a member function cannot be used
    cout &lt;&lt; "v[0] = " &lt;&lt; v[0] &lt;&lt; ", v[1] = " &lt;&lt; v[1] &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>(6, -9)
(6, -9)
v[0] = 2, v[1] = -3</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: ++ returning a temporary)</p>
<p class="q">sample has x = 0 and <code>sample operator++() { ++x; sample t; t.x = x; return t; }</code>. main does <code>++s1; s2 = ++s1;</code>. Predict s1 and s2.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st"><b>Start.</b> s1.x = 0, s2.x = 0. The first two lines print s1 = 0 and s2 = 0.</div>
<div class="st"><b>++s1;</b> calls s1.operator++(): s1.x becomes 1. The returned temporary (x = 1) is thrown away.</div>
<div class="st"><b>++s1</b> again (inside s2 = ++s1): s1.x becomes 2; the temporary t has x = 2.</div>
<div class="st"><b>s2 = t</b>: the default assignment copies x = 2 into s2.</div>
<div class="st"><b>Print.</b> s1 = 2, s2 = 2, the slide's output.</div>
</div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class sample {
    int x;
public:
    sample() { x = 0; }
    int getcount() { return x; }
    sample operator++() {           // prefix ++ (slide version)
        ++x;
        sample t;
        t.x = x;
        return t;                   // returns a copy holding the new value
    }
};
int main() {
    sample s1, s2;
    cout &lt;&lt; "s1 = " &lt;&lt; s1.getcount() &lt;&lt; endl;
    cout &lt;&lt; "s2 = " &lt;&lt; s2.getcount() &lt;&lt; endl;
    ++s1;
    s2 = ++s1;
    cout &lt;&lt; "s1 = " &lt;&lt; s1.getcount() &lt;&lt; endl;
    cout &lt;&lt; "s2 = " &lt;&lt; s2.getcount() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>s1 = 0
s2 = 0
s1 = 2
s2 = 2</code></pre>
<p class="ans">Answer: 0, 0, 2, 2. Simpler equivalent: <code>return *this;</code> instead of building t.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides: assignment operator)</p>
<p class="q">ob1(10, 4.5) and ob2(20, 6.2); then ob1 = ob2 with the slide's <code>void operator=(sample s)</code>.</p>
<p class="sol">Solution</p>
<ol><li>ob1 = ob2 becomes ob1.operator=(ob2): x and y of ob1 are overwritten with 20 and 6.2.</li>
<li>ob2 is unchanged, so both objects now print the same values.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class sample {
    int x;
    float y;
public:
    sample(int one, float two) { x = one; y = two; }
    void operator=(sample s) { x = s.x; y = s.y; }     // slide version (returns void)
    void display() {
        cout &lt;&lt; "integer number(x) = " &lt;&lt; x &lt;&lt; endl;
        cout &lt;&lt; "floating value(y) = " &lt;&lt; y &lt;&lt; endl;
    }
};
int main() {
    sample ob1(10, 4.5);
    sample ob2(20, 6.2);
    ob1 = ob2;                          // calls ob1.operator=(ob2)
    cout &lt;&lt; "contents of the first object" &lt;&lt; endl;
    ob1.display();
    cout &lt;&lt; "contents of the second object" &lt;&lt; endl;
    ob2.display();
    return 0;
}</code></pre>
<pre><code>contents of the first object
integer number(x) = 20
floating value(y) = 6.2
contents of the second object
integer number(x) = 20
floating value(y) = 6.2</code></pre>
<p class="ans">Answer: both show 20 and 6.2. Because the slide's version returns void, a chain a = b = c would not compile; the standard form is <code>sample &amp;operator=(const sample &amp;s) { ...; return *this; }</code>.</p></div>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q7(a) (5 marks)</p><p>Overload the + operator to add two complex numbers and display the result in the form a + bi.</p></div>
<div class="wex"><p class="lab">Worked example 7 (FAT D1 Q7(a), solved)</p>
<p class="q">c1 = 3.5 + 2i, c2 = 1.5 - 6i. Find c1 + c2 using an overloaded + and print it as a + bi.</p>
<p class="sol">Solution</p>
<ol><li>Real parts: 3.5 + 1.5 = 5. Imaginary parts: 2 + (-6) = -4.</li>
<li>display() prints the sign properly so that -4 appears as "5 - 4i", not "5 + -4i".</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Complex {
    double real, imag;
public:
    Complex(double r = 0, double i = 0) : real(r), imag(i) { }
    Complex operator+(const Complex &amp;c) const {          // member: c1 + c2 -&gt; c1.operator+(c2)
        return Complex(real + c.real, imag + c.imag);
    }
    void display() const {
        cout &lt;&lt; real &lt;&lt; (imag &lt; 0 ? " - " : " + ") &lt;&lt; (imag &lt; 0 ? -imag : imag) &lt;&lt; "i" &lt;&lt; endl;
    }
};

int main() {
    Complex c1(3.5, 2), c2(1.5, -6);
    Complex c3 = c1 + c2;
    cout &lt;&lt; "c1 = "; c1.display();
    cout &lt;&lt; "c2 = "; c2.display();
    cout &lt;&lt; "c1 + c2 = "; c3.display();
    return 0;
}</code></pre>
<pre><code>c1 = 3.5 + 2i
c2 = 1.5 - 6i
c1 + c2 = 5 - 4i</code></pre>
<p class="ans">Answer: 5 - 4i.</p></div>

<h3>Predict the output</h3>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Count {
    int n;
public:
    Count(int v = 0) : n(v) { }
    Count operator++()    { ++n; return *this; }                 // prefix
    Count operator++(int) { Count old = *this; n++; return old; } // postfix
    int get() const { return n; }
};
int main() {
    Count a(5);
    Count b = a++;
    Count c = ++a;
    cout &lt;&lt; a.get() &lt;&lt; " " &lt;&lt; b.get() &lt;&lt; " " &lt;&lt; c.get() &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>7 5 7</code></pre>
<p>b = a++: b gets the old value 5, a becomes 6. c = ++a: a becomes 7 and c gets the new value 7. So a = 7, b = 5, c = 7.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Giving a member binary operator two parameters (it has only one; the left operand is *this).</li>
<li>Writing operator&lt;&lt; as a member: then the call would have to be obj &lt;&lt; cout.</li>
<li>Forgetting to return the stream (return out;) so chaining fails.</li>
<li>Postfix ++ returning the new value, or forgetting the int dummy parameter.</li>
<li>Listing ?:, sizeof, ::, . or .* as overloadable.</li>
<li>Returning a reference to a local object from operator+ (dangling reference). Return by value.</li>
<li>Making operator[] return by value: then <code>t[2] = 99</code> cannot change the object. Return <code>int &amp;</code>.</li>
<li>Printing a negative imaginary part as "5 + -4i"; handle the sign in display().</li>
<li>Copying the slide's claim that = is inherited.</li>
</ul></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Member operator function</th><th class="l">Friend operator function</th></tr>
<tr><td class="l">Arguments for unary / binary</td><td class="l b">0 / 1</td><td class="l p">1 / 2</td></tr>
<tr><td class="l">Left operand</td><td class="l b">must be an object of the class (*this)</td><td class="l p">any type, e.g. cout or an int</td></tr>
<tr><td class="l">Access to private data</td><td class="l b">yes (member)</td><td class="l p">yes (friend)</td></tr>
<tr><td class="l">= () [] -&gt;</td><td class="l g">allowed (required)</td><td class="l r">not allowed</td></tr>
<tr><td class="l">&lt;&lt; and &gt;&gt; with streams</td><td class="l r">awkward (obj &lt;&lt; cout)</td><td class="l g">natural: cout &lt;&lt; obj</td></tr>
<tr><td class="l">2 + c (int on the left)</td><td class="l r">impossible</td><td class="l g">works, with Complex(double) conversion</td></tr>
</table></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">c1 + c2 as a member call</div><div class="bk">c1.operator+(c2): c1 is *this, c2 is the parameter</div></div>
<div class="flip"><div class="fr">Cannot be overloaded</div><div class="bk">::  .  .*  ?:  sizeof  typeid</div></div>
<div class="flip"><div class="fr">Must be members</div><div class="bk">=  ()  []  -&gt;</div></div>
<div class="flip"><div class="fr">Postfix ++ signature</div><div class="bk">T operator++(int): the dummy int marks postfix; returns the OLD value</div></div>
<div class="flip"><div class="fr">Why is &lt;&lt; a friend?</div><div class="bk">Its left operand is cout (ostream), not our object</div></div>
<div class="flip"><div class="fr">Can overloading change precedence?</div><div class="bk">No: nor associativity nor the number of operands</div></div>
<div class="flip"><div class="fr">Slide ++s1; s2 = ++s1; from 0</div><div class="bk">s1 = 2, s2 = 2</div></div>
<div class="flip"><div class="fr">operator[] should return?</div><div class="bk">A reference (int &amp;) so that t[i] = v works</div></div>
</div>
`,
  quiz: [
    {q: "Which operator CANNOT be overloaded?", o: ["+", "[]", "?:", "=="], a: 2, w: "::, ., .*, ?:, sizeof and typeid cannot be overloaded."},
    {q: "A binary operator overloaded as a member function takes how many explicit arguments?", o: ["0", "1", "2", "3"], a: 1, w: "The left operand is the calling object."},
    {q: "A unary operator overloaded as a friend function takes how many arguments?", o: ["0", "1", "2", "none allowed"], a: 1, w: "The single operand must be passed explicitly."},
    {q: "The postfix increment operator is distinguished from prefix by", o: ["a dummy int parameter", "returning void", "the keyword postfix", "being a friend"], a: 0, w: "operator++(int) is postfix, operator++() is prefix."},
    {q: "Why is the stream insertion operator usually a friend?", o: ["It must be static", "Its left operand is cout, not an object of the class", "Members cannot return references", "Friends are faster"], a: 1, w: "A member would require obj on the left."},
    {q: "Counter c(5); Counter b = c++; Then b and c are", o: ["5 and 6", "6 and 6", "6 and 5", "5 and 5"], a: 0, w: "Postfix returns the old value, then increments."},
    {q: "Which operator must be overloaded as a member function?", o: ["+", "the stream insertion operator", "[]", "=="], a: 2, w: "=, (), [] and -> must be members."},
    {q: "Overloading can change", o: ["the precedence of an operator", "the number of operands", "the meaning for user-defined types", "the meaning for built-in int"], a: 2, w: "Precedence, arity and built-in meanings are fixed."},
    {q: "The slide's sample class: x starts at 0, prefix ++ returns a temporary copy. After ++s1; s2 = ++s1; the values of s1 and s2 are", o: ["1 and 2", "2 and 2", "2 and 1", "2 and 0"], a: 1, w: "Each ++s1 increments s1 (0 to 1 to 2). The second call returns a temporary holding 2, which is assigned to s2."},
    {q: "Count a(5); Count b = a++; Count c = ++a; with standard prefix/postfix semantics. a, b, c are", o: ["7 5 7", "7 6 7", "6 5 6", "7 5 6"], a: 0, w: "a++ returns the old value 5 to b and makes a 6; ++a makes a 7 and returns 7 to c."},
    {q: "The slide's operator[] is int operator[](int i) { return i; }. The loop for i = 1..5 printing t1[i] prints", o: ["the elements a[1]..a[5]", "1 2 3 4 5", "garbage values", "a compile error"], a: 1, w: "The function returns its argument, not an array element, so the indices are printed. The array is never touched."},
    {q: "Base defines operator=(int). Derived : public Base declares nothing. d = 5; is", o: ["fine: operator= is inherited", "a compile error: Derived's implicit copy assignment hides Base::operator=", "a run-time error", "fine but calls the copy constructor"], a: 1, w: "g++ reports no match for operator= (Derived and int). Adding using Base::operator=; fixes it. Your slide's statement that = is inherited is wrong."},
    {q: "Which operator does your slide list wrongly among the operators that cannot be overloaded?", o: ["sizeof", "::", "#", "?:"], a: 2, w: "# is a preprocessor token, not a C++ operator. The real non-overloadable list is ::, ., .*, ?:, sizeof and typeid."},
    {q: "To make 2.5 + c work for a Complex c, operator+ should be", o: ["a member function", "a friend (non-member) function, with Complex(double) available", "a static member", "impossible in C++"], a: 1, w: "A member operator needs a Complex on the left. A non-member receives both operands as parameters, so the double can be converted to Complex."},
    {q: "FAT D1 Q7(a): c1 = 3.5 + 2i, c2 = 1.5 - 6i. c1 + c2 is", o: ["5 + 4i", "5 - 4i", "2 + 8i", "5 - 8i"], a: 1, w: "Real 3.5 + 1.5 = 5; imaginary 2 + (-6) = -4. 2 + 8i would be c1 - c2."}
  ],
  exam: [
    {q: 'Create a class Complex. Overload the + and * operators using member functions, the - operator using a friend function, and the insertion and extraction operators, to add, subtract and multiply two complex numbers read from the keyboard.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Complex {
    double re, im;
public:
    Complex(double r = 0, double i = 0) : re(r), im(i) { }

    Complex operator+(const Complex &amp;c) const {          // member: left operand is *this
        return Complex(re + c.re, im + c.im);
    }
    Complex operator*(const Complex &amp;c) const {          // (a+bi)(c+di) = (ac-bd) + (ad+bc)i
        return Complex(re * c.re - im * c.im, re * c.im + im * c.re);
    }
    bool operator==(const Complex &amp;c) const { return re == c.re &amp;&amp; im == c.im; }

    friend Complex operator-(const Complex &amp;a, const Complex &amp;b);   // friend: both operands are parameters
    friend ostream&amp; operator&lt;&lt;(ostream &amp;out, const Complex &amp;c);     // must be a friend (left operand is cout)
    friend istream&amp; operator&gt;&gt;(istream &amp;in, Complex &amp;c);
};

Complex operator-(const Complex &amp;a, const Complex &amp;b) { return Complex(a.re - b.re, a.im - b.im); }

ostream&amp; operator&lt;&lt;(ostream &amp;out, const Complex &amp;c) {
    out &lt;&lt; c.re &lt;&lt; (c.im &lt; 0 ? " - " : " + ") &lt;&lt; (c.im &lt; 0 ? -c.im : c.im) &lt;&lt; "i";
    return out;                                          // returning the stream allows chaining
}
istream&amp; operator&gt;&gt;(istream &amp;in, Complex &amp;c) { in &gt;&gt; c.re &gt;&gt; c.im; return in; }

int main() {
    Complex a, b;
    cin &gt;&gt; a &gt;&gt; b;                       // reads 3 2 1 -4
    cout &lt;&lt; "a = " &lt;&lt; a &lt;&lt; ", b = " &lt;&lt; b &lt;&lt; endl;
    cout &lt;&lt; "a + b = " &lt;&lt; a + b &lt;&lt; endl;
    cout &lt;&lt; "a - b = " &lt;&lt; a - b &lt;&lt; endl;
    cout &lt;&lt; "a * b = " &lt;&lt; a * b &lt;&lt; endl;
    cout &lt;&lt; "a == b ? " &lt;&lt; (a == b) &lt;&lt; endl;
    Complex c = a + 5;                   // 5 is converted to Complex(5, 0) by the constructor
    cout &lt;&lt; "a + 5 = " &lt;&lt; c &lt;&lt; endl;
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>3 2
1 -4</code></pre>
<pre><code>a = 3 + 2i, b = 1 - 4i
a + b = 4 - 2i
a - b = 2 + 6i
a * b = 11 - 10i
a == b ? 0
a + 5 = 8 + 2i</code></pre>
<p>Explain the member form (one argument) vs friend form (two arguments), and why the stream operators are friends returning the stream by reference.</p>`},
    {q: 'Define a class Time with hours, minutes and seconds. Overload the + operator to add two Time objects (with proper carry of seconds and minutes) and the > operator to compare them. Display the result using an overloaded insertion operator.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Time {
    int h, m, s;
public:
    Time(int hh = 0, int mm = 0, int ss = 0) {
        long total = hh * 3600L + mm * 60 + ss;       // normalise via total seconds
        h = total / 3600;
        m = (total % 3600) / 60;
        s = total % 60;
    }
    long seconds() const { return h * 3600L + m * 60 + s; }
    Time operator+(const Time &amp;t) const { return Time(0, 0, seconds() + t.seconds()); }
    bool operator&gt;(const Time &amp;t) const { return seconds() &gt; t.seconds(); }
    friend ostream&amp; operator&lt;&lt;(ostream &amp;out, const Time &amp;t) {
        out &lt;&lt; t.h &lt;&lt; "h " &lt;&lt; t.m &lt;&lt; "m " &lt;&lt; t.s &lt;&lt; "s";
        return out;
    }
};

int main() {
    Time t1(2, 45, 50), t2(1, 30, 25);
    Time t3 = t1 + t2;
    cout &lt;&lt; t1 &lt;&lt; " + " &lt;&lt; t2 &lt;&lt; " = " &lt;&lt; t3 &lt;&lt; endl;
    if (t1 &gt; t2) cout &lt;&lt; "t1 is longer" &lt;&lt; endl;
    else cout &lt;&lt; "t2 is longer" &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>2h 45m 50s + 1h 30m 25s = 4h 16m 15s
t1 is longer</code></pre>
<p>Check: 2:45:50 + 1:30:25 = 3 h 75 min 75 s = 3 h 76 min 15 s = 4 h 16 min 15 s. Converting to total seconds (9950 + 5425 = 15375 s) and back avoids writing the carry by hand.</p>`},
    {q: 'State the rules of operator overloading. Which operators cannot be overloaded? Explain with a program how prefix and postfix increment operators are overloaded.', m: 8, ans: String.raw`
<p>Rules and the list of non-overloadable operators from section 1.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Counter {
    int count;
public:
    Counter(int c = 0) : count(c) { }
    Counter&amp; operator++() {          // prefix ++c: increment, then return the object itself
        ++count;
        return *this;
    }
    Counter operator++(int) {        // postfix c++: the dummy int marks it as postfix
        Counter old = *this;         // remember the old value
        count++;
        return old;                  // return the OLD value
    }
    Counter operator-() const { return Counter(-count); }   // unary minus
    int get() const { return count; }
};

int main() {
    Counter c(5);
    Counter a = ++c;     // c becomes 6, a gets 6
    Counter b = c++;     // b gets 6, then c becomes 7
    Counter n = -c;      // n is -7, c unchanged
    cout &lt;&lt; "a=" &lt;&lt; a.get() &lt;&lt; " b=" &lt;&lt; b.get() &lt;&lt; " c=" &lt;&lt; c.get() &lt;&lt; " n=" &lt;&lt; n.get() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>a=6 b=6 c=7 n=-7</code></pre>
<p>Prefix returns a reference to the changed object; postfix takes a dummy int, saves a copy, increments, and returns the saved copy by value.</p>`},
    {q: 'Asked in FAT D1 April 2026, Q7(a) (5 marks). Write a C++ program to overload the + operator to add two complex numbers and display the result in the form a + bi.', m: 5, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Complex {
    double real, imag;
public:
    Complex(double r = 0, double i = 0) : real(r), imag(i) { }
    Complex operator+(const Complex &amp;c) const {          // member: c1 + c2 -&gt; c1.operator+(c2)
        return Complex(real + c.real, imag + c.imag);
    }
    void display() const {
        cout &lt;&lt; real &lt;&lt; (imag &lt; 0 ? " - " : " + ") &lt;&lt; (imag &lt; 0 ? -imag : imag) &lt;&lt; "i" &lt;&lt; endl;
    }
};

int main() {
    Complex c1(3.5, 2), c2(1.5, -6);
    Complex c3 = c1 + c2;
    cout &lt;&lt; "c1 = "; c1.display();
    cout &lt;&lt; "c2 = "; c2.display();
    cout &lt;&lt; "c1 + c2 = "; c3.display();
    return 0;
}</code></pre>
<pre><code>c1 = 3.5 + 2i
c2 = 1.5 - 6i
c1 + c2 = 5 - 4i</code></pre>
<p>c1 + c2 is translated to c1.operator+(c2); the function returns a new Complex by value. Check: (3.5 + 1.5) + (2 - 6)i = 5 - 4i. Marks: class and constructor 1, operator function 2, display in a + bi form 1, main and output 1.</p>`},
    {q: 'Using the class slides example class sample (int x) with a prefix ++ that returns a temporary object, write the output of: sample s1, s2; print both; ++s1; s2 = ++s1; print both. Then rewrite the operator with both prefix and postfix forms and explain the difference. (8 marks)', m: 8, ans: String.raw`
<pre><code>s1 = 0
s2 = 0
s1 = 2
s2 = 2</code></pre>
<p>Trace: 0, 0; first ++s1 makes 1 (result discarded); second ++s1 makes 2 and the temporary (2) is copied to s2.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Count {
    int n;
public:
    Count(int v = 0) : n(v) { }
    Count operator++()    { ++n; return *this; }                 // prefix
    Count operator++(int) { Count old = *this; n++; return old; } // postfix
    int get() const { return n; }
};
int main() {
    Count a(5);
    Count b = a++;
    Count c = ++a;
    cout &lt;&lt; a.get() &lt;&lt; " " &lt;&lt; b.get() &lt;&lt; " " &lt;&lt; c.get() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>7 5 7</code></pre>
<p>Prefix <code>T operator++()</code> increments and returns the new value; postfix <code>T operator++(int)</code> uses a dummy int parameter only to differ in signature, saves the old value, increments, and returns the old value. Postfix therefore costs one extra copy.</p>`},
    {q: 'Explain with the class slides examples how relational (<, <=) and compound assignment (+=) operators are overloaded for class sample. Give the output for ob1(10), ob2(20) and p(20), q(100). (6 marks)', m: 6, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;
class sample {
    int x;
public:
    sample() { x = 0; }
    sample(int one) { x = one; }
    sample operator+(sample s) { sample t; t.x = x + s.x; return t; }
    sample operator-(sample s) { sample t; t.x = x - s.x; return t; }
    int operator&lt;(sample s)  { return x &lt; s.x; }
    int operator&lt;=(sample s) { return x &lt;= s.x; }
    sample operator+=(sample s) { return (x += s.x); }   // int -&gt; sample via sample(int)
    void display() { cout &lt;&lt; "X=" &lt;&lt; x &lt;&lt; endl; }
};
int main() {
    sample ob1(10), ob2(20), ob3;
    ob3 = ob1 + ob2;  ob3.display();          // slide: + gives 30
    ob3 = ob1 - ob2;  ob3.display();          // slide: - gives -10
    sample p(20), q(100);
    cout &lt;&lt; (p &lt; q) &lt;&lt; " " &lt;&lt; (q &lt; p) &lt;&lt; endl;        // slide: 1 0
    cout &lt;&lt; (p &lt;= q) &lt;&lt; " " &lt;&lt; (q &lt;= p) &lt;&lt; endl;      // slide: 1 0
    ob2 += ob1;                                         // slide: ob2 becomes 30
    ob1.display(); ob2.display();
    return 0;
}</code></pre>
<pre><code>X=30
X=-10
1 0
1 0
X=10
X=30</code></pre>
<p>&lt; and &lt;= return an int (1 true, 0 false) computed from the x values: 20 &lt; 100 is 1, 100 &lt; 20 is 0. += modifies the calling object (ob2.x = 20 + 10 = 30) and returns the new value; ob1 is unchanged. Each is a member function with one argument because the left operand is the calling object.</p>`},
    {q: 'Implement a class SafeArray that overloads [] so that elements can be read and written with obj[i], with bounds checking. Why must operator[] be a member function and return a reference? Compare with the version on your slides that returns i. (6 marks)', m: 6, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;
const int SIZE = 5;
class SafeArray {
    int a[SIZE];
public:
    SafeArray() { for (int i = 0; i &lt; SIZE; i++) a[i] = (i + 1) * 10; }
    int &amp;operator[](int i) {                 // return a REFERENCE so t[i] = v works
        if (i &lt; 0 || i &gt;= SIZE) { cout &lt;&lt; "[index " &lt;&lt; i &lt;&lt; " out of range] "; return a[0]; }
        return a[i];
    }
};
int main() {
    SafeArray t;
    t[2] = 99;                               // writes through the reference
    for (int i = 0; i &lt; SIZE; i++) cout &lt;&lt; t[i] &lt;&lt; " ";
    cout &lt;&lt; endl;
    cout &lt;&lt; t[7] &lt;&lt; endl;                    // checked access
    return 0;
}</code></pre>
<pre><code>10 20 99 40 50 
[index 7 out of range] 10</code></pre>
<p>[] (like =, () and -&gt;) is required by the language to be a non-static member. It returns <code>int &amp;</code> so that <code>t[2] = 99</code> writes into the object; a value return would only change a copy. The slide's <code>int operator[](int i) { return i; }</code> just returns the index, so it prints 1 2 3 4 5 and never uses the array.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-6',
  mod: 4,
  title: 'Overriding, virtual functions and virtual destructors',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">A base-class pointer can point to a derived object. Whether a call through it runs the base or the derived version depends on one word: virtual. This is run-time (dynamic) polymorphism, the centrepiece of Module 4.</p>

<h2>1. Overriding without virtual: early binding</h2>
<p><b>Function overriding</b> means a derived class defines a function with the <b>same name and signature</b> as one in its base. Without virtual, the compiler decides which version to call from the <b>type of the pointer or reference</b> (static type), at compile time.</p>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A base pointer to a Dog calls speak(), which is not virtual.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Animal {
public:
    void speak() { cout &lt;&lt; "Animal makes a sound" &lt;&lt; endl; }   // NOT virtual
};
class Dog : public Animal {
public:
    void speak() { cout &lt;&lt; "Dog barks" &lt;&lt; endl; }              // overrides (hides) it
};

int main() {
    Dog d;
    Animal *p = &amp;d;          // base pointer to a derived object
    d.speak();               // object of type Dog: Dog::speak
    p-&gt;speak();              // pointer TYPE is Animal*: Animal::speak (early binding)
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>d.speak(): d is a Dog object, so Dog::speak.</li>
<li>p-&gt;speak(): p is declared Animal*, and speak is not virtual, so the compiler binds Animal::speak, even though p really points to a Dog.</li></ol>
<pre><code>Dog barks
Animal makes a sound</code></pre>
<p class="ans">Answer: "Dog barks", then "Animal makes a sound".</p></div>

<h2>2. Virtual functions: late binding</h2>
<svg viewBox="0 0 640 210" class="fig" role="img" aria-label="Decision chart for a call p->f() through a base pointer: if f is not virtual, the compiler uses the pointer's type and calls Base::f at compile time (early binding); if f is virtual, the program follows the object's vptr at run time and calls the version of the object's real class (late binding).">
<rect x="230" y="10" width="180" height="36" rx="8" class="s-acc f-acc" stroke-width="2"/><text x="320" y="33" text-anchor="middle" font-size="14" class="t-acc">Base *p = &amp;derived;  p-&gt;f()</text>
<polygon points="320,60 400,90 320,120 240,90" class="s-amber f-amber" stroke-width="2"/><text x="320" y="94" text-anchor="middle" font-size="12" class="t-amber">f virtual?</text>
<line x1="320" y1="46" x2="320" y2="60" stroke="currentColor" stroke-width="1.5"/>
<line x1="240" y1="90" x2="170" y2="90" stroke="currentColor" stroke-width="1.5"/><text x="205" y="83" text-anchor="middle" font-size="12" class="t-mute">no</text>
<line x1="400" y1="90" x2="470" y2="90" stroke="currentColor" stroke-width="1.5"/><text x="435" y="83" text-anchor="middle" font-size="12" class="t-mute">yes</text>
<rect x="10" y="70" width="160" height="110" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="90" y="94" text-anchor="middle" font-size="13" font-weight="600" class="t-blue">Early binding</text>
<text x="90" y="116" text-anchor="middle" font-size="12" class="t-blue">look at pointer type</text><text x="90" y="134" text-anchor="middle" font-size="12" class="t-blue">calls Base::f</text><text x="90" y="152" text-anchor="middle" font-size="12" class="t-blue">fixed at compile time</text>
<rect x="470" y="70" width="160" height="110" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="550" y="94" text-anchor="middle" font-size="13" font-weight="600" class="t-green">Late binding</text>
<text x="550" y="116" text-anchor="middle" font-size="12" class="t-green">look at the object</text><text x="550" y="134" text-anchor="middle" font-size="12" class="t-green">calls Derived::f</text><text x="550" y="152" text-anchor="middle" font-size="12" class="t-green">chosen at run time</text>
<text x="320" y="160" text-anchor="middle" font-size="12" class="t-red">object passed BY VALUE (Base b = d):</text><text x="320" y="178" text-anchor="middle" font-size="12" class="t-red">sliced to a Base, so Base::f either way</text>
</svg>
<div class="box def"><p class="t">Definitions (from your class slides)</p><p><b>Late binding (dynamic binding)</b>: choosing which function to call during execution time. It is implemented through <b>virtual functions</b>, e.g. <code>virtual void display();</code>. <b>Function overriding</b>: a derived class redefines a base-class function with the same name and signature.</p></div>


<div class="box formula"><p class="t">Rules to memorise</p>
<ul>
<li>Declare the function <code>virtual</code> in the base class. The decision is then taken at <b>run time</b> from the type of the <b>object pointed to</b> (dynamic type): <b>dynamic binding</b>.</li>
<li>Works only through a <b>pointer or reference</b> to the base. Calling on an object by value uses that object's own class.</li>
<li>Once virtual, the function is virtual in all derived classes (the keyword is optional there). Write <code>override</code> in the derived class so the compiler checks that the signature really matches.</li>
<li>If a derived class does not override, the base version is used.</li>
<li>Rules: a virtual function must be a non-static member; it can be a friend of another class; constructors cannot be virtual; destructors can and often should be.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">An array of Animal pointers holds a Dog, a Cat, a Fish (no override) and an Animal. What does the loop print?</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Animal {
public:
    virtual void speak() { cout &lt;&lt; "Animal makes a sound" &lt;&lt; endl; }   // virtual
    virtual ~Animal() { }
};
class Dog : public Animal {
public:
    void speak() override { cout &lt;&lt; "Dog barks" &lt;&lt; endl; }
};
class Cat : public Animal {
public:
    void speak() override { cout &lt;&lt; "Cat meows" &lt;&lt; endl; }
};
class Fish : public Animal { };       // does not override: inherits Animal::speak

int main() {
    Animal *zoo[4] = { new Dog, new Cat, new Fish, new Animal };
    for (int i = 0; i &lt; 4; i++)
        zoo[i]-&gt;speak();               // decided at run time by the OBJECT type (late binding)
    for (int i = 0; i &lt; 4; i++)
        delete zoo[i];
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>speak is virtual, so each call looks at the actual object.</li>
<li>Dog and Cat have their own versions. Fish has none, so it inherits Animal::speak. The plain Animal uses its own.</li></ol>
<pre><code>Dog barks
Cat meows
Animal makes a sound
Animal makes a sound</code></pre>
<p class="ans">Answer: as shown. One loop, many behaviours: that is polymorphism.</p></div>

<div class="wex"><p class="lab">Worked example 2b (from your class slides: base and derivedB, without and with virtual)</p>
<p class="q">base has getdata() and display(); derivedB redefines both. main does <code>base *p; derivedB ob; p = &amp;ob; p-&gt;getdata(); p-&gt;display();</code>. What happens (a) without virtual, (b) with virtual in base (input 23 and Raja)?</p>
<p class="sol">Solution</p>
<ol><li>(a) Not virtual: the compiler only knows p is a base*, so both calls go to base's versions, even though p points to a derivedB.</li>
<li>(b) virtual: each call looks at the object at run time, finds a derivedB and runs derivedB's versions.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class base {
public:
    void getdata() { cout &lt;&lt; "base class getdata function" &lt;&lt; endl; }
    void display() { cout &lt;&lt; "base class display function" &lt;&lt; endl; }
};
class derivedB : public base {
    long int rollno;
    char name[20];
public:
    void getdata() { cout &lt;&lt; "Enter the name: "; cin &gt;&gt; name; cout &lt;&lt; "Enter the roll no: "; cin &gt;&gt; rollno; }
    void display() { cout &lt;&lt; "The name is " &lt;&lt; name &lt;&lt; endl &lt;&lt; "The roll no is " &lt;&lt; rollno &lt;&lt; endl; }
};
int main() {
    base *p;
    derivedB ob;
    p = &amp;ob;
    p-&gt;getdata();       // NOT virtual: decided by the pointer type (base*)
    p-&gt;display();
    return 0;
}</code></pre>
<pre><code>base class getdata function
base class display function</code></pre>
<p>With <code>virtual void getdata(); virtual void display();</code> in base (the slide's second program):</p>
<pre><code>Enter roll number of a student:
Enter name of a student:
Roll Number=23
Name=Raja</code></pre>
<p class="ans">Answer: (a) the base versions (the slide's output); (b) the derived versions. One keyword changes the binding.</p></div>
<div class="box warn"><p class="t">Slide check</p><p>A slide titled "Overloaded member functions" says "if the same member exists in both the base and the derived class, the member in the derived class will be executed". That is true only when you call through a <b>derived</b> object or pointer (the derived name hides the base one). Through a <b>base pointer</b> the derived version runs only if the function is virtual, exactly as program (a) shows. Also, this is overriding/hiding, not overloading.</p></div>

<h3>How it works: the vtable</h3>
<svg viewBox="0 0 660 290" class="fig" role="img" aria-label="vtable diagram. An Animal object and a Dog object each start with a hidden vptr. The Animal vptr points to the Animal vtable (speak to Animal::speak, eat to Animal::eat, destructor to Animal destructor). The Dog vptr points to the Dog vtable (speak to Dog::speak, eat still Animal::eat because Dog did not override it, destructor to Dog destructor). Animal *p points at the Dog object, so p->speak() follows the Dog vptr and runs Dog::speak.">
<defs><marker id="ar46" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="15" y="20" width="130" height="80" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="80" y="15" text-anchor="middle" font-size="12" class="t-blue">Animal object a</text>
<rect x="25" y="30" width="110" height="24" rx="4" class="s-amber f-amber"/><text x="80" y="47" text-anchor="middle" font-size="12" class="t-amber">vptr</text>
<text x="80" y="82" text-anchor="middle" font-size="12" class="t-blue">Animal data</text>
<rect x="15" y="160" width="130" height="100" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="80" y="155" text-anchor="middle" font-size="12" class="t-green">Dog object d</text>
<rect x="25" y="170" width="110" height="24" rx="4" class="s-amber f-amber"/><text x="80" y="187" text-anchor="middle" font-size="12" class="t-amber">vptr</text>
<text x="80" y="218" text-anchor="middle" font-size="12" class="t-blue">Animal part</text><text x="80" y="242" text-anchor="middle" font-size="12" class="t-green">Dog part</text>
<rect x="230" y="20" width="190" height="96" rx="6" class="s-blue f-bg" stroke-width="2"/>
<text x="325" y="15" text-anchor="middle" font-size="12" class="t-blue">Animal vtable (one per class)</text>
<text x="242" y="44" font-size="12" class="t-blue">speak : Animal::speak</text><text x="242" y="70" font-size="12" class="t-blue">eat   : Animal::eat</text><text x="242" y="96" font-size="12" class="t-blue">~     : ~Animal</text>
<rect x="230" y="160" width="190" height="96" rx="6" class="s-green f-bg" stroke-width="2"/>
<text x="325" y="155" text-anchor="middle" font-size="12" class="t-green">Dog vtable</text>
<rect x="236" y="168" width="178" height="24" rx="4" class="s-red f-red"/>
<text x="242" y="185" font-size="12" class="t-red">speak : Dog::speak</text><text x="242" y="211" font-size="12" class="t-blue">eat   : Animal::eat (inherited)</text><text x="242" y="237" font-size="12" class="t-green">~     : ~Dog</text>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="135" y1="42" x2="228" y2="42" marker-end="url(#ar46)"/>
<line x1="135" y1="182" x2="228" y2="180" marker-end="url(#ar46)"/>
</g>
<rect x="480" y="160" width="160" height="40" rx="6" class="s-red f-red" stroke-width="2"/><text x="560" y="185" text-anchor="middle" font-size="13" class="t-red">Dog::speak() runs</text>
<line x1="414" y1="180" x2="478" y2="180" class="s-red" stroke-width="2" marker-end="url(#ar46)"/>
<rect x="480" y="40" width="160" height="56" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="560" y="62" text-anchor="middle" font-size="12" class="t-purple">Animal *p = &amp;d;</text><text x="560" y="82" text-anchor="middle" font-size="12" class="t-purple">p-&gt;speak();</text>
<path d="M500,96 C470,140 200,120 150,175" fill="none" class="s-purple" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ar46)"/>
<text x="330" y="282" text-anchor="middle" font-size="12" class="t-mute">p-&gt;speak(): object, vptr, vtable slot, function. Animal* is never consulted.</text>
</svg>
<p>Each class with virtual functions has a table (vtable) of function addresses. Every object carries a hidden pointer (vptr) to its class's table. A virtual call follows obj -&gt; vptr -&gt; vtable -&gt; function. The cost: one extra pointer per object and one indirection per call.</p>

<p>Click through what happens inside <code>p-&gt;speak()</code> with <code>Animal *p = &amp;d;</code> (d is a Dog):</p>
<div class="steps">
<div class="st"><b>Step 1 (compile time).</b> The compiler sees speak() is virtual in Animal, so it does <b>not</b> hard-code Animal::speak. It emits "load the vptr, read slot 0, call it".</div>
<div class="st"><b>Step 2 (run time).</b> Follow p to the object. It is a Dog, built by Dog's constructor, which set its vptr to the <span class="hl-g">Dog vtable</span>.</div>
<div class="st"><b>Step 3.</b> Read the "speak" slot of the Dog vtable: <span class="hl-r">Dog::speak</span>, because Dog overrides it.</div>
<div class="st"><b>Step 4.</b> Call it: prints Woof. If p had pointed to an Animal, the same machine code would have reached the Animal vtable and printed the Animal message.</div>
<div class="st"><b>Step 5.</b> p-&gt;eat() would read the "eat" slot of the Dog vtable, which still holds Animal::eat because Dog did not override it.</div>
</div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Plain  { int x; public: void f() { } };
class Poly   { int x; public: virtual void f() { } };
int main() {
    cout &lt;&lt; "sizeof(Plain) = " &lt;&lt; sizeof(Plain) &lt;&lt; endl;
    cout &lt;&lt; "sizeof(Poly)  = " &lt;&lt; sizeof(Poly) &lt;&lt; "  (vptr 8 + int 4 + padding 4)" &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show sizes</button><div hidden>
<pre><code>sizeof(Plain) = 4
sizeof(Poly)  = 16  (vptr 8 + int 4 + padding 4)</code></pre>
<p>The only difference is the word virtual: the object grows by the hidden vptr (8 bytes on 64-bit) plus alignment padding. The vtable itself is shared by all objects of the class.</p></div></div>

<div class="tool"><p class="tt">Virtual vs non-virtual dispatch <span>change the declaration and the call</span></p>
<p>class Base { void show(); virtual void vshow(); ~Base() or virtual ~Base(); };<br>class Derived : public Base { void show(); void vshow() override; ~Derived(); };</p>
<div class="row"><select data-x="decl">
<option value="bp_d">Base *p = new Derived;</option>
<option value="bp_b">Base *p = new Base;</option>
<option value="dp_d">Derived *p = new Derived;</option>
<option value="br_d">Derived d; Base &amp;r = d;</option>
<option value="bo_d">Derived d; Base b = d;  (copy)</option>
<option value="dp_b">Derived *p = new Base;</option>
</select>
<select data-x="fn"><option value="show">call show()  (not virtual)</option><option value="vshow">call vshow()  (virtual)</option></select>
<label><input type="checkbox" data-x="vd" checked> Base destructor is virtual</label></div>
<div class="out" data-x="res"></div>
</div>

<div class="wex"><p class="lab">Worked example 3 (pointer, reference, value)</p>
<p class="q">Pass a Circle to functions taking Shape&amp;, Shape* and Shape (by value).</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Shape {
public:
    virtual void draw() const { cout &lt;&lt; "Shape::draw" &lt;&lt; endl; }
    virtual ~Shape() { }
};
class Circle : public Shape {
public:
    void draw() const override { cout &lt;&lt; "Circle::draw" &lt;&lt; endl; }
};

void byRef(const Shape &amp;s) { s.draw(); }    // reference: polymorphic
void byPtr(const Shape *s) { s-&gt;draw(); }   // pointer: polymorphic
void byVal(Shape s)        { s.draw(); }    // value: the Circle is SLICED to a Shape

int main() {
    Circle c;
    byRef(c);
    byPtr(&amp;c);
    byVal(c);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>By reference and by pointer, the object is still the Circle: Circle::draw.</li>
<li>By value, a new Shape is copied from the Shape part of the Circle (<b>object slicing</b>); the copy is a real Shape, so Shape::draw.</li></ol>
<pre><code>Circle::draw
Circle::draw
Shape::draw</code></pre>
<p class="ans">Answer: as shown. Polymorphism needs pointers or references.</p></div>

<div class="wex"><p class="lab">Worked example 4 (mixed, CAT-style)</p>
<p class="q">f is non-virtual, g is virtual, and h (non-virtual, only in A) calls g. Predict every call.</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class A {
public:
    void f()         { cout &lt;&lt; "A::f "; }
    virtual void g() { cout &lt;&lt; "A::g "; }
    void h()         { g(); }              // calls g through this: virtual dispatch happens here too
    virtual ~A() { }
};
class B : public A {
public:
    void f()          { cout &lt;&lt; "B::f "; }
    void g() override { cout &lt;&lt; "B::g "; }
};

int main() {
    B b;
    A *p = &amp;b;
    A &amp;r = b;
    A a = b;          // slicing copy: a is a real A
    p-&gt;f(); p-&gt;g(); p-&gt;h();
    cout &lt;&lt; endl;
    r.f(); r.g();
    a.f(); a.g();
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>p-&gt;f(): non-virtual, static type A*: A::f. p-&gt;g(): virtual, object is a B: B::g.</li>
<li>p-&gt;h() runs A::h, which calls g() through this; the object is still a B, so B::g.</li>
<li>r behaves like p: A::f, B::g.</li>
<li>a is a sliced copy, a genuine A object: A::f, A::g.</li></ol>
<pre><code>A::f B::g B::g 
A::f B::g A::f A::g </code></pre>
<p class="ans">Answer: "A::f B::g B::g" then "A::f B::g A::f A::g".</p></div>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q9(b) (10 marks); FAT D2 April 2026, Q8 asks the same idea</p><p>Base Account with calculateInterest(); SavingsAccount and CurrentAccount override it. Analyse how overriding gives different behaviour, and compare overriding with overloading. (FAT D2 Q8: justify the need for virtual functions and explain how they enable run-time polymorphism with a program and its output.)</p></div>
<div class="wex"><p class="lab">Worked example 5 (FAT D1 Q9(b) / FAT D2 Q8, solved)</p>
<p class="q">Savings earns 4%; Current earns 0.5% only on balances above 1,00,000. Store three accounts in an array of Account* and print each interest with one loop.</p>
<p class="sol">Solution</p>
<ol><li>calculateInterest() is virtual in Account and overridden in both derived classes.</li>
<li>The loop calls acc[i]-&gt;calculateInterest(); the version is chosen per object at run time.</li>
<li>50000 x 0.04 = 2000; 250000 x 0.005 = 1250; 40000 is not above 1 lakh, so 0.</li>
<li>Account has a virtual destructor because the objects are deleted through Account*.</li></ol>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Account {
protected:
    double balance;
public:
    Account(double b) : balance(b) { }
    virtual double calculateInterest() { return 0; }          // base behaviour
    virtual ~Account() { }
};
class SavingsAccount : public Account {
public:
    SavingsAccount(double b) : Account(b) { }
    double calculateInterest() override { return balance * 0.04; }     // 4% per year
};
class CurrentAccount : public Account {
public:
    CurrentAccount(double b) : Account(b) { }
    double calculateInterest() override {                               // no interest,
        return balance &gt; 100000 ? balance * 0.005 : 0;                  // 0.5% above 1 lakh
    }
};

int main() {
    Account *acc[3] = { new SavingsAccount(50000), new CurrentAccount(250000), new CurrentAccount(40000) };
    const char *type[3] = { "Savings 50000", "Current 250000", "Current 40000" };
    for (int i = 0; i &lt; 3; i++)
        cout &lt;&lt; type[i] &lt;&lt; " -&gt; interest " &lt;&lt; acc[i]-&gt;calculateInterest() &lt;&lt; endl;  // run-time choice
    for (int i = 0; i &lt; 3; i++) delete acc[i];
    return 0;
}</code></pre>
<pre><code>Savings 50000 -&gt; interest 2000
Current 250000 -&gt; interest 1250
Current 40000 -&gt; interest 0</code></pre>
<p class="ans">Justification for virtual (FAT D2 Q8): without virtual, every call in the loop would run Account::calculateInterest() and print 0 three times, because the pointer type is Account*. Virtual functions let one piece of code (the loop) work for every present and future account type: new types need no change to the loop (open for extension).</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your syllabus lab list: event registration)</p>
<p class="q">Participant (name, registration ID, virtual showAccess()); Attendee, Presenter and Organizer override it. Create objects dynamically by type, store them in an array of base pointers, and print an access report.</p>
<p class="sol">Solution</p>
<ol><li>The type code decides which class to new; the array only stores Participant*.</li>
<li>The report loop is a single line; late binding picks the right message for each person.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Participant {
protected:
    string name; int regID;
public:
    Participant(string n, int id) : name(n), regID(id) { }
    virtual void showAccess() { cout &lt;&lt; name &lt;&lt; " (" &lt;&lt; regID &lt;&lt; "): general entry" &lt;&lt; endl; }
    virtual ~Participant() { }
};
class Attendee : public Participant {
public:
    Attendee(string n, int id) : Participant(n, id) { }
    void showAccess() override { cout &lt;&lt; name &lt;&lt; " (" &lt;&lt; regID &lt;&lt; "): can attend sessions" &lt;&lt; endl; }
};
class Presenter : public Participant {
public:
    Presenter(string n, int id) : Participant(n, id) { }
    void showAccess() override { cout &lt;&lt; name &lt;&lt; " (" &lt;&lt; regID &lt;&lt; "): can present papers" &lt;&lt; endl; }
};
class Organizer : public Participant {
public:
    Organizer(string n, int id) : Participant(n, id) { }
    void showAccess() override { cout &lt;&lt; name &lt;&lt; " (" &lt;&lt; regID &lt;&lt; "): can access all areas" &lt;&lt; endl; }
};

int main() {
    int type[4] = { 1, 2, 3, 1 };                     // as if read from the user
    string names[4] = { "Divya", "Karthik", "Sneha", "Imran" };
    Participant *list[4];
    for (int i = 0; i &lt; 4; i++) {                     // create objects dynamically
        if (type[i] == 1)      list[i] = new Attendee(names[i], 2601 + i);
        else if (type[i] == 2) list[i] = new Presenter(names[i], 2601 + i);
        else                   list[i] = new Organizer(names[i], 2601 + i);
    }
    cout &lt;&lt; "--- Access report ---" &lt;&lt; endl;
    for (int i = 0; i &lt; 4; i++) list[i]-&gt;showAccess();   // one call, four behaviours
    for (int i = 0; i &lt; 4; i++) delete list[i];
    return 0;
}</code></pre>
<pre><code>--- Access report ---
Divya (2601): can attend sessions
Karthik (2602): can present papers
Sneha (2603): can access all areas
Imran (2604): can attend sessions</code></pre>
<p class="ans">Answer: as shown. This "array of base pointers + one virtual call" pattern is the standard answer to any "display a role-specific report using runtime polymorphism" question.</p></div>

<h3>Predict the output</h3>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Animal {
public:
    void describe() { cout &lt;&lt; "I say "; speak(); }        // non-virtual, calls a virtual
    virtual void speak() { cout &lt;&lt; "..." &lt;&lt; endl; }
};
class Dog : public Animal {
public:
    void speak() override { cout &lt;&lt; "Woof" &lt;&lt; endl; }
};
int main() {
    Dog d;
    Animal a;
    Animal *p = &amp;d;
    p-&gt;describe();
    a.describe();
    Animal copy = d;
    copy.speak();
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>I say Woof
I say ...
...</code></pre>
<p>describe() is not virtual, but inside it the call speak() is a virtual call on <code>this</code>. For the Dog, this points to a Dog: Woof. For a: Animal's "...". <code>Animal copy = d;</code> copies only the Animal part (slicing), so copy.speak() is Animal's.</p></div></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class A {
public:
    virtual void f() { cout &lt;&lt; "A::f "; }
    void g() { cout &lt;&lt; "A::g "; }
};
class B : public A {
public:
    void f() { cout &lt;&lt; "B::f "; }
    void g() { cout &lt;&lt; "B::g "; }
};
class C : public B {
public:
    void f() { cout &lt;&lt; "C::f "; }
};
int main() {
    C c;
    A *pa = &amp;c;  B *pb = &amp;c;
    pa-&gt;f(); pa-&gt;g(); pb-&gt;f(); pb-&gt;g();
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>C::f A::g C::f B::g </code></pre>
<p>f is virtual in A, so it stays virtual in B and C (the keyword is inherited): both pa-&gt;f() and pb-&gt;f() reach C::f. g is not virtual: pa-&gt;g() uses the pointer type A (A::g), pb-&gt;g() uses B (B::g).</p></div></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Base {
public:
    Base() { cout &lt;&lt; "Base ctor calls "; who(); }
    virtual void who() { cout &lt;&lt; "Base::who" &lt;&lt; endl; }
    virtual ~Base() { }
};
class Derived : public Base {
public:
    Derived() { cout &lt;&lt; "Derived ctor calls "; who(); }
    void who() override { cout &lt;&lt; "Derived::who" &lt;&lt; endl; }
};
int main() {
    Derived d;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason (edge case)</button><div hidden>
<pre><code>Base ctor calls Base::who
Derived ctor calls Derived::who</code></pre>
<p>While Base's constructor runs, the Derived part does not exist yet, so the object is treated as a Base: a virtual call inside a constructor runs the <b>current</b> class's version. This is also why constructors cannot be virtual.</p></div></div>

<div class="wex"><p class="lab">Worked example 7 (override catches mistakes)</p>
<p class="q">Circle tries to override <code>virtual double area() const</code> but forgets the const.</p>
<pre><code>class Shape { public: virtual double area() const { return 0; } };
class Circle : public Shape {
    double r = 1;
public:
    double area() override { return 3.14159 * r * r; }   // forgot const
};
int main() { Circle c; return 0; }</code></pre>
<p class="sol">Solution</p>
<ol><li>Without const the signature differs, so Circle::area would be a <b>new</b> function that hides the base one; calls through Shape* would still run Shape::area and return 0.</li>
<li>Because <code>override</code> is written, the compiler refuses:</li></ol>
<pre><code>error: ‘double Circle::area()’ marked ‘override’, but does not override</code></pre>
<p class="ans">Answer: add const. Always write override in derived classes.</p></div>

<h2>3. Virtual destructors</h2>
<p>If you delete a derived object through a base pointer and the base destructor is <b>not</b> virtual, the behaviour is <b>undefined</b>; in practice only the base destructor runs, so the derived part is never cleaned up (a resource leak).</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base {
public:
    Base()  { cout &lt;&lt; "Base ctor" &lt;&lt; endl; }
    ~Base() { cout &lt;&lt; "Base dtor" &lt;&lt; endl; }          // NOT virtual
};
class Derived : public Base {
    int *data;
public:
    Derived()  { data = new int[100]; cout &lt;&lt; "Derived ctor (allocated)" &lt;&lt; endl; }
    ~Derived() { delete[] data; cout &lt;&lt; "Derived dtor (freed)" &lt;&lt; endl; }
};

int main() {
    Base *p = new Derived;
    delete p;        // undefined behaviour! In practice only ~Base runs: memory leak
    return 0;
}</code></pre>
<pre><code>Base ctor
Derived ctor (allocated)
Base dtor</code></pre>
<p>Make the base destructor virtual and both destructors run, derived first:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base {
public:
    Base()  { cout &lt;&lt; "Base ctor" &lt;&lt; endl; }
    virtual ~Base() { cout &lt;&lt; "Base dtor" &lt;&lt; endl; }  // virtual destructor
};
class Derived : public Base {
    int *data;
public:
    Derived()  { data = new int[100]; cout &lt;&lt; "Derived ctor (allocated)" &lt;&lt; endl; }
    ~Derived() override { delete[] data; cout &lt;&lt; "Derived dtor (freed)" &lt;&lt; endl; }
};

int main() {
    Base *p = new Derived;
    delete p;        // ~Derived runs first, then ~Base
    return 0;
}</code></pre>
<pre><code>Base ctor
Derived ctor (allocated)
Derived dtor (freed)
Base dtor</code></pre>
<div class="box tip"><p class="t">Rule (write it in every polymorphism answer)</p><p>Any class meant to be used polymorphically (it has at least one virtual function, or objects are deleted through base pointers) must have a <b>virtual destructor</b>. Constructors can never be virtual: when an object is being built, its type is already known exactly.</p></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Early (static) binding</th><th class="l">Late (dynamic) binding</th></tr>
<tr><td class="l">When decided</td><td class="l b">compile time</td><td class="l g">run time</td></tr>
<tr><td class="l">Based on</td><td class="l b">type of pointer / reference / object</td><td class="l g">type of the object pointed to</td></tr>
<tr><td class="l">Mechanism</td><td class="l b">direct call</td><td class="l g">vptr and vtable</td></tr>
<tr><td class="l">Keyword</td><td class="l b">none</td><td class="l g">virtual</td></tr>
<tr><td class="l">Examples</td><td class="l b">overloaded functions and operators, non-virtual calls</td><td class="l g">virtual functions through base pointers / references</td></tr>
<tr><td class="l">Speed / flexibility</td><td class="l y">faster, less flexible</td><td class="l y">slightly slower, more flexible</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Expecting derived behaviour through a base pointer when the base function is not virtual.</li>
<li>Expecting polymorphism through an object passed by value (slicing).</li>
<li>A derived "override" with a slightly different signature (e.g. missing const) creates a new function instead; the override keyword catches this.</li>
<li>Leaving the base destructor non-virtual in a polymorphic hierarchy.</li>
<li>Saying "virtual constructor". Constructors cannot be virtual.</li>
<li>Pointing a derived pointer at a base object (<code>Derived *p = new Base;</code>): compile error.</li>
<li>Expecting a virtual call inside a base constructor to reach the derived version: it runs the base version.</li>
<li>Thinking a function must say virtual in every derived class to stay virtual. Once virtual, always virtual.</li>
<li>Answering a "justify virtual functions" question without showing the non-virtual output for contrast. Show both.</li>
</ul></div>

<svg viewBox="0 0 640 170" class="fig" role="img" aria-label="delete p where Base *p points to a Derived object: with a non-virtual destructor only Base's destructor runs and the Derived part leaks (red); with a virtual destructor Derived's destructor runs first and then Base's (green).">
<rect x="10" y="10" width="300" height="150" rx="8" class="s-red f-bg" stroke-width="2"/>
<text x="160" y="32" text-anchor="middle" font-size="13" font-weight="600" class="t-red">~Base() not virtual</text>
<text x="25" y="60" font-size="12" fill="currentColor">delete p;  (p is Base*)</text>
<rect x="25" y="72" width="270" height="28" rx="5" class="s-blue f-blue"/><text x="35" y="91" font-size="12" class="t-blue">1. ~Base() runs</text>
<rect x="25" y="108" width="270" height="28" rx="5" class="s-red f-red" stroke-dasharray="4 3"/><text x="35" y="127" font-size="12" class="t-red">~Derived() skipped: leak, undefined</text>
<rect x="330" y="10" width="300" height="150" rx="8" class="s-green f-bg" stroke-width="2"/>
<text x="480" y="32" text-anchor="middle" font-size="13" font-weight="600" class="t-green">virtual ~Base()</text>
<text x="345" y="60" font-size="12" fill="currentColor">delete p;  (vtable slot for ~)</text>
<rect x="345" y="72" width="270" height="28" rx="5" class="s-green f-green"/><text x="355" y="91" font-size="12" class="t-green">1. ~Derived() runs (frees memory)</text>
<rect x="345" y="108" width="270" height="28" rx="5" class="s-blue f-blue"/><text x="355" y="127" font-size="12" class="t-blue">2. ~Base() runs</text>
</svg>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Overriding</div><div class="bk">Derived redefines a base function with the SAME name and signature</div></div>
<div class="flip"><div class="fr">Late binding is implemented by?</div><div class="bk">Virtual functions (vptr + vtable), chosen at run time</div></div>
<div class="flip"><div class="fr">Base *p = &amp;derived; p-&gt;f(), f not virtual</div><div class="bk">Base::f (pointer type decides)</div></div>
<div class="flip"><div class="fr">Same with f virtual</div><div class="bk">Derived::f (object type decides)</div></div>
<div class="flip"><div class="fr">Base b = d; b.f() with f virtual</div><div class="bk">Base::f: slicing, no polymorphism by value</div></div>
<div class="flip"><div class="fr">Virtual call inside a base constructor</div><div class="bk">Runs the base version (derived part not built yet)</div></div>
<div class="flip"><div class="fr">Why virtual destructor?</div><div class="bk">So delete through Base* runs ~Derived then ~Base (no leak, no UB)</div></div>
<div class="flip"><div class="fr">Can a constructor be virtual?</div><div class="bk">No. Destructors can (and should, in polymorphic bases)</div></div>
</div>
`,
  quiz: [
    {q: "Base has a non-virtual show(); Derived overrides it. Base *p = new Derived; p->show() calls", o: ["Derived::show", "Base::show", "both", "compile error"], a: 1, w: "Without virtual the static type (Base*) decides."},
    {q: "Same as before but show() is virtual in Base. p->show() calls", o: ["Derived::show", "Base::show", "both", "compile error"], a: 0, w: "Virtual dispatch uses the dynamic type of the object."},
    {q: "Derived d; Base b = d; b.vshow(); where vshow is virtual and overridden. Which runs?", o: ["Derived::vshow", "Base::vshow", "undefined", "compile error"], a: 1, w: "b is a sliced copy, a real Base object; calls on objects are not polymorphic."},
    {q: "Which cannot be virtual?", o: ["destructor", "a member function", "constructor", "a function overridden in a derived class"], a: 2, w: "Constructors cannot be virtual."},
    {q: "Base *p = new Derived; delete p; with a non-virtual Base destructor results in", o: ["both destructors running", "only Derived's destructor", "undefined behaviour (usually only Base's destructor runs)", "a compile error"], a: 2, w: "That is why polymorphic bases need virtual destructors."},
    {q: "A virtual call is resolved using", o: ["the vtable through the object's vptr", "the stack frame", "the linker", "the preprocessor"], a: 0, w: "obj -> vptr -> vtable -> function address."},
    {q: "If a derived class does not override a virtual function, a call through a base pointer to that derived object runs", o: ["nothing", "the base version", "a compile error", "a random version"], a: 1, w: "The derived vtable entry still points to the inherited base function."},
    {q: "The override keyword", o: ["makes a function virtual in the base", "asks the compiler to check that a base virtual function with the same signature exists", "prevents further overriding", "is required for dynamic binding"], a: 1, w: "It is optional but catches signature mistakes; final prevents further overriding."},
    {q: "Your slide program: base *p = &ob (ob is derivedB); getdata() and display() are NOT virtual. p->display() prints", o: ["derivedB's name and roll number", "base class display function", "both messages", "a compile error"], a: 1, w: "Without virtual the pointer type (base*) decides at compile time, so base::display runs. That is exactly the slide's output."},
    {q: "A has virtual f() and non-virtual g(); B : A redefines both; C : B redefines only f(). With C c; A *pa = &c; B *pb = &c; the output of pa->f(); pa->g(); pb->f(); pb->g(); is", o: ["C::f A::g C::f B::g", "A::f A::g B::f B::g", "C::f C::g C::f C::g", "C::f B::g C::f B::g"], a: 0, w: "f stays virtual all the way down, so both pointers reach C::f. g is not virtual: pa (A*) gives A::g, pb (B*) gives B::g. C has no g, but that does not matter here."},
    {q: "Base's constructor calls a virtual who(); Derived overrides who(). Creating a Derived object, the Base constructor's call prints", o: ["Derived::who", "Base::who", "nothing", "undefined: crash"], a: 1, w: "During Base's constructor the object is still only a Base (the Derived part is not built), so the call resolves to Base::who."},
    {q: "FAT D1 Q9(b): Account *acc = new CurrentAccount(250000); calculateInterest() is virtual and Current pays 0.5% above 1 lakh. acc->calculateInterest() returns", o: ["0", "1250", "10000", "2000"], a: 1, w: "Late binding runs CurrentAccount's version: 250000 x 0.005 = 1250. 0 would be the non-virtual (Account) result; 10000 would be the Savings 4% rate."},
    {q: "A class with one int and one virtual function, compiled as 64-bit, typically has sizeof equal to", o: ["4", "8", "12", "16"], a: 3, w: "Hidden vptr (8 bytes) + int (4) + 4 bytes padding to keep 8-byte alignment = 16. The vtable is per class, not per object."},
    {q: "Circle declares double area() override; but the base has virtual double area() const. Result:", o: ["Circle::area overrides it anyway", "compile error: marked override but does not override", "run-time error", "the base becomes abstract"], a: 1, w: "The missing const makes a different signature. override tells the compiler to check, so it reports the mismatch instead of silently hiding."},
    {q: "In the event-registration program, which line actually gives run-time polymorphism?", o: ["list[i] = new Presenter(...);", "list[i]->showAccess();", "delete list[i];", "Participant(string n, int id)"], a: 1, w: "The virtual call through a base pointer is chosen per object at run time. new only creates objects; delete benefits from the virtual destructor, but the role-specific report comes from showAccess()."}
  ],
  exam: [
    {q: 'What is a virtual function? Explain early and late binding with a program that calls an overridden function through a base-class pointer, first without and then with the virtual keyword.', m: 10, ans: String.raw`
<p><b>Virtual function</b>: a member function declared with virtual in the base class, so that a call through a base pointer or reference is resolved at run time according to the actual object's type.</p>
<p>Without virtual:</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Animal {
public:
    void speak() { cout &lt;&lt; "Animal makes a sound" &lt;&lt; endl; }   // NOT virtual
};
class Dog : public Animal {
public:
    void speak() { cout &lt;&lt; "Dog barks" &lt;&lt; endl; }              // overrides (hides) it
};

int main() {
    Dog d;
    Animal *p = &amp;d;          // base pointer to a derived object
    d.speak();               // object of type Dog: Dog::speak
    p-&gt;speak();              // pointer TYPE is Animal*: Animal::speak (early binding)
    return 0;
}</code></pre>
<pre><code>Dog barks
Animal makes a sound</code></pre>
<p>With virtual (array of base pointers):</p>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Animal {
public:
    virtual void speak() { cout &lt;&lt; "Animal makes a sound" &lt;&lt; endl; }   // virtual
    virtual ~Animal() { }
};
class Dog : public Animal {
public:
    void speak() override { cout &lt;&lt; "Dog barks" &lt;&lt; endl; }
};
class Cat : public Animal {
public:
    void speak() override { cout &lt;&lt; "Cat meows" &lt;&lt; endl; }
};
class Fish : public Animal { };       // does not override: inherits Animal::speak

int main() {
    Animal *zoo[4] = { new Dog, new Cat, new Fish, new Animal };
    for (int i = 0; i &lt; 4; i++)
        zoo[i]-&gt;speak();               // decided at run time by the OBJECT type (late binding)
    for (int i = 0; i &lt; 4; i++)
        delete zoo[i];
    return 0;
}</code></pre>
<pre><code>Dog barks
Cat meows
Animal makes a sound
Animal makes a sound</code></pre>
<p>Then write the early vs late binding table and the vtable explanation with its diagram.</p>`},
    {q: 'Why do we need virtual destructors? Demonstrate with a program the problem that arises when a derived class object is deleted through a base-class pointer, and how a virtual destructor solves it.', m: 8, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base {
public:
    Base()  { cout &lt;&lt; "Base ctor" &lt;&lt; endl; }
    ~Base() { cout &lt;&lt; "Base dtor" &lt;&lt; endl; }          // NOT virtual
};
class Derived : public Base {
    int *data;
public:
    Derived()  { data = new int[100]; cout &lt;&lt; "Derived ctor (allocated)" &lt;&lt; endl; }
    ~Derived() { delete[] data; cout &lt;&lt; "Derived dtor (freed)" &lt;&lt; endl; }
};

int main() {
    Base *p = new Derived;
    delete p;        // undefined behaviour! In practice only ~Base runs: memory leak
    return 0;
}</code></pre>
<pre><code>Base ctor
Derived ctor (allocated)
Base dtor</code></pre>
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Base {
public:
    Base()  { cout &lt;&lt; "Base ctor" &lt;&lt; endl; }
    virtual ~Base() { cout &lt;&lt; "Base dtor" &lt;&lt; endl; }  // virtual destructor
};
class Derived : public Base {
    int *data;
public:
    Derived()  { data = new int[100]; cout &lt;&lt; "Derived ctor (allocated)" &lt;&lt; endl; }
    ~Derived() override { delete[] data; cout &lt;&lt; "Derived dtor (freed)" &lt;&lt; endl; }
};

int main() {
    Base *p = new Derived;
    delete p;        // ~Derived runs first, then ~Base
    return 0;
}</code></pre>
<pre><code>Base ctor
Derived ctor (allocated)
Derived dtor (freed)
Base dtor</code></pre>
<p>Explanation: with a non-virtual destructor, delete p is bound statically to ~Base, so ~Derived never runs and the 100 ints are never freed (formally undefined behaviour). Making ~Base virtual makes delete dispatch through the vtable to ~Derived, which then automatically calls ~Base.</p>`},
    {q: 'Create a base class Account with a virtual function interest() and derived classes Savings and FixedDeposit that override it (FD gets an extra 0.5 percent for 3 or more years). Use an array of base-class pointers to print statements and delete the objects safely.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Account {
protected:
    string holder;
    double balance;
public:
    Account(string h, double b) : holder(h), balance(b) { }
    virtual double interest() const { return 0; }             // overridden below
    virtual string type() const { return "Basic"; }
    void statement() const {                                  // calls virtual functions
        cout &lt;&lt; type() &lt;&lt; " | " &lt;&lt; holder &lt;&lt; " | balance " &lt;&lt; balance
             &lt;&lt; " | yearly interest " &lt;&lt; interest() &lt;&lt; endl;
    }
    virtual ~Account() { cout &lt;&lt; "closing " &lt;&lt; holder &lt;&lt; endl; }
};

class Savings : public Account {
    double rate;
public:
    Savings(string h, double b, double r) : Account(h, b), rate(r) { }
    double interest() const override { return balance * rate / 100; }
    string type() const override { return "Savings"; }
};

class FixedDeposit : public Account {
    double rate;
    int years;
public:
    FixedDeposit(string h, double b, double r, int y) : Account(h, b), rate(r), years(y) { }
    double interest() const override { return years &gt;= 3 ? balance * (rate + 0.5) / 100 : balance * rate / 100; }
    string type() const override { return "FD"; }
};

int main() {
    Account *acc[3] = {
        new Savings("Esha", 50000, 3.5),
        new FixedDeposit("Faiz", 200000, 6.5, 5),
        new Account("Gita", 10000)
    };
    for (int i = 0; i &lt; 3; i++) acc[i]-&gt;statement();
    for (int i = 0; i &lt; 3; i++) delete acc[i];   // safe: virtual destructor
    return 0;
}</code></pre>
<pre><code>Savings | Esha | balance 50000 | yearly interest 1750
FD | Faiz | balance 200000 | yearly interest 14000
Basic | Gita | balance 10000 | yearly interest 0
closing Esha
closing Faiz
closing Gita</code></pre>
<p>Check: 50000 x 3.5% = 1750; FD 5 years so 7%: 200000 x 7% = 14000. statement() is a base function, but the virtual calls inside it still reach the derived versions. The destructor is virtual so delete through Account* is safe.</p>`},
    {q: 'Asked in FAT D1 April 2026, Q9(b) (10 marks). A banking application has a base class Account with a function calculateInterest(). SavingsAccount and CurrentAccount override it with their own rules. Write the program and analyse how function overriding gives different behaviour for different account types. Compare overriding with overloading.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;

class Account {
protected:
    double balance;
public:
    Account(double b) : balance(b) { }
    virtual double calculateInterest() { return 0; }          // base behaviour
    virtual ~Account() { }
};
class SavingsAccount : public Account {
public:
    SavingsAccount(double b) : Account(b) { }
    double calculateInterest() override { return balance * 0.04; }     // 4% per year
};
class CurrentAccount : public Account {
public:
    CurrentAccount(double b) : Account(b) { }
    double calculateInterest() override {                               // no interest,
        return balance &gt; 100000 ? balance * 0.005 : 0;                  // 0.5% above 1 lakh
    }
};

int main() {
    Account *acc[3] = { new SavingsAccount(50000), new CurrentAccount(250000), new CurrentAccount(40000) };
    const char *type[3] = { "Savings 50000", "Current 250000", "Current 40000" };
    for (int i = 0; i &lt; 3; i++)
        cout &lt;&lt; type[i] &lt;&lt; " -&gt; interest " &lt;&lt; acc[i]-&gt;calculateInterest() &lt;&lt; endl;  // run-time choice
    for (int i = 0; i &lt; 3; i++) delete acc[i];
    return 0;
}</code></pre>
<pre><code>Savings 50000 -&gt; interest 2000
Current 250000 -&gt; interest 1250
Current 40000 -&gt; interest 0</code></pre>
<p><b>Analysis (3 marks)</b>: the same call acc[i]-&gt;calculateInterest() gives 2000, 1250 and 0 because each object carries a vptr to its own class's vtable; the version is chosen at run time (late binding). The loop never mentions the concrete classes, so adding FixedDepositAccount needs no change in it.</p>
<div class="tw"><table><tr><th class="l">Overriding</th><th class="l">Overloading</th></tr>
<tr><td class="l">same signature, in base and derived</td><td class="l">different parameter lists, same scope</td></tr>
<tr><td class="l">needs inheritance (+ virtual for late binding)</td><td class="l">no inheritance needed</td></tr>
<tr><td class="l">run-time polymorphism</td><td class="l">compile-time polymorphism</td></tr>
<tr><td class="l">changes behaviour of an inherited operation</td><td class="l">same operation for different data</td></tr></table></div>
<p>Marks: program 5, analysis 3, comparison 2.</p>`},
    {q: 'Asked in FAT D2 April 2026, Q8 (10 marks). Justify the need for virtual functions in C++. Explain how they enable run-time polymorphism with a C++ program, and explain the output.', m: 10, ans: String.raw`
<p><b>Need (3 marks)</b>: a base pointer or reference can refer to any derived object, but without virtual the compiler binds a call to the base version from the pointer's type. Virtual functions make the call follow the actual object, so one interface (Base*) gives class-specific behaviour.</p>
<p><b>Without virtual</b> (your slide program):</p>
<pre><code>base class getdata function
base class display function</code></pre>
<p><b>With virtual</b>, an array of base pointers:</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Participant {
protected:
    string name; int regID;
public:
    Participant(string n, int id) : name(n), regID(id) { }
    virtual void showAccess() { cout &lt;&lt; name &lt;&lt; " (" &lt;&lt; regID &lt;&lt; "): general entry" &lt;&lt; endl; }
    virtual ~Participant() { }
};
class Attendee : public Participant {
public:
    Attendee(string n, int id) : Participant(n, id) { }
    void showAccess() override { cout &lt;&lt; name &lt;&lt; " (" &lt;&lt; regID &lt;&lt; "): can attend sessions" &lt;&lt; endl; }
};
class Presenter : public Participant {
public:
    Presenter(string n, int id) : Participant(n, id) { }
    void showAccess() override { cout &lt;&lt; name &lt;&lt; " (" &lt;&lt; regID &lt;&lt; "): can present papers" &lt;&lt; endl; }
};
class Organizer : public Participant {
public:
    Organizer(string n, int id) : Participant(n, id) { }
    void showAccess() override { cout &lt;&lt; name &lt;&lt; " (" &lt;&lt; regID &lt;&lt; "): can access all areas" &lt;&lt; endl; }
};

int main() {
    int type[4] = { 1, 2, 3, 1 };                     // as if read from the user
    string names[4] = { "Divya", "Karthik", "Sneha", "Imran" };
    Participant *list[4];
    for (int i = 0; i &lt; 4; i++) {                     // create objects dynamically
        if (type[i] == 1)      list[i] = new Attendee(names[i], 2601 + i);
        else if (type[i] == 2) list[i] = new Presenter(names[i], 2601 + i);
        else                   list[i] = new Organizer(names[i], 2601 + i);
    }
    cout &lt;&lt; "--- Access report ---" &lt;&lt; endl;
    for (int i = 0; i &lt; 4; i++) list[i]-&gt;showAccess();   // one call, four behaviours
    for (int i = 0; i &lt; 4; i++) delete list[i];
    return 0;
}</code></pre>
<pre><code>--- Access report ---
Divya (2601): can attend sessions
Karthik (2602): can present papers
Sneha (2603): can access all areas
Imran (2604): can attend sessions</code></pre>
<p><b>How (3 marks)</b>: each class with virtual functions has a vtable; each object stores a vptr set by its constructor; list[i]-&gt;showAccess() reads the vptr, looks up the slot and calls that class's function at run time. Also needed: a virtual destructor, so delete list[i] runs the derived destructor first.</p>`},
    {q: 'Predict the output and explain each line: class A { virtual f(); g(); }, class B : A { f(); g(); }, class C : B { f(); }; C c; A *pa = &c; B *pb = &c; pa->f(); pa->g(); pb->f(); pb->g(); (each function prints its class and name). (4 marks)', m: 4, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
using namespace std;
class A {
public:
    virtual void f() { cout &lt;&lt; "A::f "; }
    void g() { cout &lt;&lt; "A::g "; }
};
class B : public A {
public:
    void f() { cout &lt;&lt; "B::f "; }
    void g() { cout &lt;&lt; "B::g "; }
};
class C : public B {
public:
    void f() { cout &lt;&lt; "C::f "; }
};
int main() {
    C c;
    A *pa = &amp;c;  B *pb = &amp;c;
    pa-&gt;f(); pa-&gt;g(); pb-&gt;f(); pb-&gt;g();
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>C::f A::g C::f B::g </code></pre>
<p>f is virtual from A downwards, so both calls reach the object's class C. g is non-virtual, so the static type decides: A::g through A*, B::g through B*.</p>`},
    {q: 'Draw the vptr / vtable picture for class Animal { virtual speak(); virtual eat(); virtual ~Animal(); } and class Dog : public Animal that overrides speak() and the destructor. Trace the call p->speak() where Animal *p = new Dog. Why must constructors not be virtual? (6 marks)', m: 6, ans: String.raw`
<p>Diagram (3 marks): each object starts with a vptr. The Animal vtable holds Animal::speak, Animal::eat, ~Animal. The Dog vtable holds <b>Dog::speak</b>, Animal::eat (not overridden), <b>~Dog</b>. A Dog object's vptr points to the Dog vtable. (Redraw the coloured vtable figure from this lesson.)</p>
<p>Trace (2 marks): p-&gt;speak() loads p, reads the object's vptr, reads the speak slot of the Dog vtable, calls Dog::speak. The pointer type Animal* is not used to choose.</p>
<p>Constructors (1 mark): the vptr is set up <b>by</b> the constructor, so there is no vtable to look in before construction; also the caller always knows the exact type being created. Inside a constructor, virtual calls resolve to the class being constructed.</p>`}
  ],
  init: function (root) {
    var decl = root.querySelector('[data-x=decl]'), fn = root.querySelector('[data-x=fn]'), vd = root.querySelector('[data-x=vd]'), res = root.querySelector('[data-x=res]');
    var info = {
      bp_d: {st: 'Base', dy: 'Derived', how: 'ptr'}, bp_b: {st: 'Base', dy: 'Base', how: 'ptr'},
      dp_d: {st: 'Derived', dy: 'Derived', how: 'ptr'}, br_d: {st: 'Base', dy: 'Derived', how: 'ref'},
      bo_d: {st: 'Base', dy: 'Base', how: 'obj'}, dp_b: {err: true}
    };
    function upd() {
      var c = info[decl.value], t = [];
      if (c.err) {
        res.textContent = 'Compile error: invalid conversion from Base* to Derived*.\nA Base object is not a Derived, so a Derived pointer may not point to it.';
        return;
      }
      var virt = fn.value === 'vshow', who = virt ? c.dy : c.st;
      t.push('Static type (what the compiler sees): ' + c.st + (c.how === 'obj' ? ' object' : c.how === 'ref' ? ' reference' : ' pointer'));
      t.push('Dynamic type (the real object): ' + c.dy + (c.how === 'obj' ? ' (sliced copy of d)' : ''));
      t.push('Runs: ' + who + '::' + fn.value + '()');
      t.push(virt ? (c.how === 'obj' ? 'Virtual, but called on an object, not through a pointer or reference: the object\'s own class decides.' : 'Virtual: late binding, the real object decides at run time.') : 'Not virtual: early binding, the declared type decides at compile time.');
      if (c.how === 'ptr') {
        if (c.st === 'Base' && c.dy === 'Derived') t.push('delete p: ' + (vd.checked ? '~Derived() then ~Base()' : 'undefined behaviour; with g++ usually only ~Base() runs, so the Derived part leaks'));
        else if (c.dy === 'Derived') t.push('delete p: ~Derived() then ~Base()');
        else t.push('delete p: ~Base()');
      } else if (c.how === 'ref') t.push('End of scope: d is destroyed: ~Derived() then ~Base() (r is just another name)');
      else t.push('End of scope: b is destroyed (~Base()), then d (~Derived(), ~Base())');
      res.textContent = t.join('\n');
      res.style.whiteSpace = 'pre-wrap';
    }
    [decl, fn, vd].forEach(function (e) { e.addEventListener('change', upd); });
    upd();
  }
});

COURSE.lessons.push({
  id: 'm4-7',
  mod: 4,
  title: 'Pure virtual functions and abstract classes',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Sometimes the base class cannot sensibly implement a function: what is the area of a "Shape"? A pure virtual function leaves it unimplemented and turns the base into an abstract class: a common interface that derived classes must fill in.</p>

<h2>1. Definitions</h2>
<div class="box formula"><p class="t">Syntax and rules</p>
<pre><code>class Shape {
public:
    virtual double area() const = 0;   // pure virtual function ("= 0" is the pure specifier)
};</code></pre>
<ul>
<li>A <b>pure virtual function</b> is a virtual function with <code>= 0</code> and (usually) no body in the base class.</li>
<li>A class with at least one pure virtual function is an <b>abstract class</b>. <b>No objects</b> of it can be created.</li>
<li>Pointers and references to an abstract class are allowed, and that is how it is used.</li>
<li>A derived class must override <b>every</b> pure virtual function to become <b>concrete</b> (instantiable); otherwise it is abstract too.</li>
<li>An abstract class can still have data members, constructors, a destructor and ordinary (even non-virtual) functions.</li>
<li>A class whose functions are all pure virtual acts as an <b>interface</b>.</li>
</ul></div>

<svg viewBox="0 0 640 230" class="fig" role="img" aria-label="Abstract class diagram: Shape is abstract (pure virtual area() = 0 and name() = 0), shown with a red cross over 'Shape s;'. Circle, Rectangle and Triangle are concrete classes that override both functions; arrows point from them to Shape. Shape* pointers to them are allowed.">
<defs><marker id="ar47" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="220" y="10" width="200" height="82" rx="8" class="s-purple f-purple" stroke-width="2" stroke-dasharray="6 3"/>
<text x="320" y="30" text-anchor="middle" font-size="13" font-style="italic" font-weight="600" class="t-purple">Shape  (abstract)</text>
<line x1="220" y1="38" x2="420" y2="38" class="s-purple"/>
<text x="232" y="58" font-size="12" class="t-red">virtual double area() = 0;</text>
<text x="232" y="78" font-size="12" class="t-red">virtual string name() = 0;</text>
<rect x="455" y="20" width="170" height="54" rx="6" class="s-red f-red" stroke-width="2"/>
<text x="540" y="42" text-anchor="middle" font-size="12" class="t-red">Shape s;   not allowed</text>
<text x="540" y="62" text-anchor="middle" font-size="12" class="t-green">Shape *p;   allowed</text>
<g stroke-width="2">
<rect x="20" y="150" width="170" height="62" rx="6" class="s-green f-green"/><rect x="235" y="150" width="170" height="62" rx="6" class="s-green f-green"/><rect x="450" y="150" width="170" height="62" rx="6" class="s-green f-green"/>
</g>
<g font-size="12">
<text x="105" y="170" text-anchor="middle" font-weight="600" class="t-green">Circle (concrete)</text><text x="30" y="188" class="t-green">area() = 3.14159 r r</text><text x="30" y="204" class="t-green">name() = "Circle"</text>
<text x="320" y="170" text-anchor="middle" font-weight="600" class="t-green">Rectangle (concrete)</text><text x="245" y="188" class="t-green">area() = l b</text><text x="245" y="204" class="t-green">name() = "Rectangle"</text>
<text x="535" y="170" text-anchor="middle" font-weight="600" class="t-green">Triangle (concrete)</text><text x="460" y="188" class="t-green">area() = 0.5 b h</text><text x="460" y="204" class="t-green">name() = "Triangle"</text>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5"><line x1="105" y1="150" x2="260" y2="94" marker-end="url(#ar47)"/><line x1="320" y1="150" x2="320" y2="94" marker-end="url(#ar47)"/><line x1="535" y1="150" x2="380" y2="94" marker-end="url(#ar47)"/></g>
<text x="320" y="128" text-anchor="middle" font-size="11" class="t-mute">every pure virtual overridden, so objects can be made</text>
</svg>
<div class="box def"><p class="t">Abstract class (from your class slides)</p><ul><li>A class with a pure virtual function.</li><li>A class with no objects.</li><li>Used for inheritance only.</li><li>Classes can be derived from an abstract class.</li></ul></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Shape has pure virtual area() and name(); Circle, Rectangle and Triangle implement them. Print each area and the total.</p>
<p class="sol">Solution</p>
<ol><li>report() is an ordinary function in Shape that calls the pure virtuals; through virtual dispatch it reaches the right class.</li>
<li>Areas: 3.14159 x 1 = 3.14159; 4 x 2.5 = 10; 0.5 x 6 x 3 = 9.</li>
<li>Total = 22.14159, printed as 22.1416.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Shape {                                  // abstract class
public:
    virtual double area() const = 0;           // pure virtual functions
    virtual string name() const = 0;
    void report() const {                      // ordinary function using the pure virtuals
        cout &lt;&lt; name() &lt;&lt; " area = " &lt;&lt; area() &lt;&lt; endl;
    }
    virtual ~Shape() { }
};

class Circle : public Shape {
    double r;
public:
    Circle(double r) : r(r) { }
    double area() const override { return 3.14159 * r * r; }
    string name() const override { return "Circle"; }
};

class Rectangle : public Shape {
    double l, b;
public:
    Rectangle(double l, double b) : l(l), b(b) { }
    double area() const override { return l * b; }
    string name() const override { return "Rectangle"; }
};

class Triangle : public Shape {
    double base, height;
public:
    Triangle(double b, double h) : base(b), height(h) { }
    double area() const override { return 0.5 * base * height; }
    string name() const override { return "Triangle"; }
};

int main() {
    Shape *s[3] = { new Circle(1), new Rectangle(4, 2.5), new Triangle(6, 3) };
    double total = 0;
    for (int i = 0; i &lt; 3; i++) {
        s[i]-&gt;report();
        total += s[i]-&gt;area();
    }
    cout &lt;&lt; "Total area = " &lt;&lt; total &lt;&lt; endl;
    for (int i = 0; i &lt; 3; i++) delete s[i];
    return 0;
}</code></pre>
<pre><code>Circle area = 3.14159
Rectangle area = 10
Triangle area = 9
Total area = 22.1416</code></pre>
<p class="ans">Answer: as shown.</p></div>

<p>Trying to create an object of an abstract class, or of a derived class that forgot one override:</p>
<pre><code>class Shape {
public:
    virtual double area() const = 0;
};
int main() {
    Shape s;          // ERROR: cannot declare an object of an abstract class
    return 0;
}</code></pre>
<pre><code>error: cannot declare variable ‘s’ to be of abstract type ‘Shape’</code></pre>
<pre><code>class Shape {
public:
    virtual double area() const = 0;
    virtual double perimeter() const = 0;
};
class Square : public Shape {
    double s = 2;
public:
    double area() const override { return s * s; }   // perimeter() NOT overridden
};
int main() {
    Square q;         // ERROR: Square is still abstract
    return 0;
}</code></pre>
<pre><code>error: cannot declare variable ‘q’ to be of abstract type ‘Square’</code></pre>

<div class="wex"><p class="lab">Worked example 1b (from your class slides: "Format I" and "Format II")</p>
<p class="q">The slides show two ways to write the base functions: Format I, "virtual function without statements" (an empty body <code>{ }</code>), and Format II, <code>= 0</code>, "known as pure virtual function". Which one makes base abstract?</p>
<p class="sol">Solution</p>
<ol><li>Format I is an <b>ordinary</b> virtual function that happens to do nothing. base1 is concrete: <code>base1 b1;</code> compiles.</li>
<li>Format II has the pure specifier <code>= 0</code>. base2 is abstract: <code>base2 b2;</code> is an error, and every derived class must override both functions before it can have objects.</li>
<li>Both formats give run-time polymorphism through base2 *p.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class base1 {                                 // slide FORMAT I: virtual functions with empty bodies
public:
    virtual void getdata() { }
    virtual void display() { }
};
class base2 {                                 // slide FORMAT II: = 0, pure virtual
public:
    virtual void getdata() = 0;
    virtual void display() = 0;
};
class derivedB : public base2 {
    long rollno; string name;
public:
    void getdata() override { rollno = 23; name = "Raja"; }
    void display() override { cout &lt;&lt; "Roll Number=" &lt;&lt; rollno &lt;&lt; endl &lt;&lt; "Name=" &lt;&lt; name &lt;&lt; endl; }
};

int main() {
    base1 b1;               // allowed: base1 is NOT abstract
    b1.display();           // does nothing
    // base2 b2;            // ERROR: base2 is abstract
    base2 *p;
    derivedB ob;
    p = &amp;ob;
    p-&gt;getdata();
    p-&gt;display();
    return 0;
}</code></pre>
<pre><code>Roll Number=23
Name=Raja</code></pre>
<p>Un-commenting <code>base2 b2;</code>:</p>
<pre><code>error: cannot declare variable ‘b2’ to be of abstract type ‘base2’</code></pre>
<p class="ans">Answer: only Format II (= 0) creates a pure virtual function and an abstract class.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide groups Format I under the heading "Pure virtual function". In standard C++ only <code>= 0</code> makes a function pure; an empty-bodied virtual function is a normal virtual function ("do-nothing" function) and does not make the class abstract. In the exam, define a pure virtual function as <code>virtual return-type name(params) = 0;</code>.</p></div>

<p>Is a class abstract? Click through the check for <code>class Square : public Shape</code> where Shape has two pure virtual functions:</p>
<div class="steps">
<div class="st"><b>Step 1.</b> List the pure virtual functions Square inherits: area() and perimeter().</div>
<div class="st"><b>Step 2.</b> Cross off each one Square overrides with a body: area() <span class="hl-g">done</span>.</div>
<div class="st"><b>Step 3.</b> Anything left? perimeter() is <span class="hl-r">still pure</span>.</div>
<div class="st"><b>Step 4.</b> So Square is <b>abstract</b> too. Declaring the class is fine; <code>Square q;</code> is the error, and g++ even names the missing function:</div>
</div>
<pre><code>class Shape {
public:
    virtual double area() = 0;
    virtual double perimeter() = 0;
};
class Square : public Shape {
    double s = 2;
public:
    double area() override { return s * s; }      // perimeter() NOT overridden
};
int main() { Square q; return 0; }</code></pre>
<pre><code>error: cannot declare variable ‘q’ to be of abstract type ‘Square’
note:   because the following virtual functions are pure within 'Square':
note:     'virtual double Shape::perimeter()'</code></pre>

<div class="wex"><p class="lab">Worked example 2 (payroll)</p>
<p class="q">Employee is abstract with pay() = 0. FullTime pays a monthly salary, PartTime pays hours x rate, Intern a fixed stipend and also overrides show(). Find the wage bill.</p>
<p class="sol">Solution</p>
<ol><li>Employee has a constructor; it runs for each derived object (abstract classes can have constructors).</li>
<li>PartTime: 80 x 350 = 28000. Bill = 65000 + 28000 + 15000 = 108000.</li>
<li>Intern overrides the ordinary virtual show(), others use Employee::show(), which calls the right pay().</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Employee {
protected:
    string name;
public:
    Employee(string n) : name(n) { cout &lt;&lt; "Employee(" &lt;&lt; name &lt;&lt; ")" &lt;&lt; endl; }  // abstract classes CAN have constructors
    virtual double pay() const = 0;
    virtual void show() const { cout &lt;&lt; name &lt;&lt; " earns " &lt;&lt; pay() &lt;&lt; endl; }
    virtual ~Employee() { }
};

class FullTime : public Employee {
    double monthly;
public:
    FullTime(string n, double m) : Employee(n), monthly(m) { }
    double pay() const override { return monthly; }
};

class PartTime : public Employee {
    int hours;
    double rate;
public:
    PartTime(string n, int h, double r) : Employee(n), hours(h), rate(r) { }
    double pay() const override { return hours * rate; }
};

class Intern : public Employee {
public:
    Intern(string n) : Employee(n) { }
    double pay() const override { return 15000; }
    void show() const override { cout &lt;&lt; name &lt;&lt; " (intern) gets a stipend of " &lt;&lt; pay() &lt;&lt; endl; }
};

int main() {
    FullTime f("Ananya", 65000);
    PartTime p("Bharat", 80, 350);
    Intern i("Chitra");
    Employee *staff[] = { &amp;f, &amp;p, &amp;i };
    double bill = 0;
    for (Employee *e : staff) { e-&gt;show(); bill += e-&gt;pay(); }
    cout &lt;&lt; "Monthly wage bill = " &lt;&lt; bill &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Employee(Ananya)
Employee(Bharat)
Employee(Chitra)
Ananya earns 65000
Bharat earns 28000
Chitra (intern) gets a stipend of 15000
Monthly wage bill = 108000</code></pre>
<p class="ans">Answer: as shown.</p></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Virtual function</th><th class="l">Pure virtual function</th></tr>
<tr><td class="l">Body in base</td><td class="l">yes</td><td class="l">no (= 0)</td></tr>
<tr><td class="l">Must the derived class override?</td><td class="l">no (base version is the default)</td><td class="l">yes, or the derived class stays abstract</td></tr>
<tr><td class="l">Objects of the base</td><td class="l">allowed</td><td class="l">not allowed (abstract)</td></tr>
<tr><td class="l">Syntax</td><td class="l">virtual void f();</td><td class="l">virtual void f() = 0;</td></tr>
</table></div>
<svg viewBox="0 0 640 170" class="fig" role="img" aria-label="vtables with a pure virtual function: the Shape vtable has an empty slot for area (pure, no function), which is why no Shape object may exist; the Circle vtable fills that slot with Circle::area.">
<rect x="20" y="20" width="270" height="110" rx="8" class="s-purple f-bg" stroke-width="2"/>
<text x="155" y="40" text-anchor="middle" font-size="13" class="t-purple">Shape vtable</text>
<rect x="35" y="52" width="240" height="28" rx="4" class="s-red f-red" stroke-dasharray="4 3"/><text x="45" y="71" font-size="12" class="t-red">area : (pure, no function)</text>
<rect x="35" y="88" width="240" height="28" rx="4" class="s-blue f-blue"/><text x="45" y="107" font-size="12" class="t-blue">~ : ~Shape</text>
<rect x="350" y="20" width="270" height="110" rx="8" class="s-green f-bg" stroke-width="2"/>
<text x="485" y="40" text-anchor="middle" font-size="13" class="t-green">Circle vtable</text>
<rect x="365" y="52" width="240" height="28" rx="4" class="s-green f-green"/><text x="375" y="71" font-size="12" class="t-green">area : Circle::area</text>
<rect x="365" y="88" width="240" height="28" rx="4" class="s-green f-green"/><text x="375" y="107" font-size="12" class="t-green">~ : ~Circle</text>
<text x="320" y="155" text-anchor="middle" font-size="12" class="t-mute">a Shape object would have a hole in its table, so the compiler forbids creating one</text>
</svg>

<div class="box exam"><p class="t">Builds on FAT D2 April 2026, Q7(a)</p><p>The FAT asked for Vehicle, Bus and Taxi with different revenue formulas. There is no sensible revenue formula for a general Vehicle, so a stronger design makes revenue() pure virtual and Vehicle abstract.</p></div>
<div class="wex"><p class="lab">Worked example 3 (FAT-style: abstract Vehicle)</p>
<p class="q">Make Vehicle abstract with <code>virtual double revenue() const = 0;</code> and an ordinary display() that uses it. Keep a fleet of Bus and Taxi objects in an array of Vehicle* and total the revenue.</p>
<p class="sol">Solution</p>
<ol><li>Vehicle keeps its data and constructor: an abstract class can have both.</li>
<li>display() is non-virtual, but it calls revenue(), which is a virtual call, so each object uses its own formula.</li>
<li>10500 + 2590 + 60 x 20 = 10500 + 2590 + 1200 = 14290.</li>
<li>The virtual destructor lets delete fleet[i] clean up properly.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Vehicle {                                   // abstract base
protected:
    int id; string name; double distance;
public:
    Vehicle(int i, string n, double d) : id(i), name(n), distance(d) { }
    virtual double revenue() const = 0;           // pure virtual: no general formula
    void display() const {                        // ordinary function using the pure virtual
        cout &lt;&lt; id &lt;&lt; " " &lt;&lt; name &lt;&lt; ": " &lt;&lt; distance &lt;&lt; " km, revenue " &lt;&lt; revenue() &lt;&lt; endl;
    }
    virtual ~Vehicle() { cout &lt;&lt; "~Vehicle " &lt;&lt; name &lt;&lt; endl; }
};
class Bus : public Vehicle {
    int passengers; double fare;
public:
    Bus(int i, string n, double d, int p, double f) : Vehicle(i, n, d), passengers(p), fare(f) { }
    double revenue() const override { return passengers * fare; }
};
class Taxi : public Vehicle {
    double perKm;
public:
    Taxi(int i, string n, double d, double k) : Vehicle(i, n, d), perKm(k) { }
    double revenue() const override { return distance * perKm; }
};

int main() {
    Vehicle *fleet[3] = { new Bus(101, "Bus 21G", 180, 420, 25),
                          new Taxi(202, "Taxi A", 140, 18.5),
                          new Taxi(203, "Taxi B", 60, 20) };
    double total = 0;
    for (int i = 0; i &lt; 3; i++) { fleet[i]-&gt;display(); total += fleet[i]-&gt;revenue(); }
    cout &lt;&lt; "Fleet revenue = " &lt;&lt; total &lt;&lt; endl;
    for (int i = 0; i &lt; 3; i++) delete fleet[i];
    return 0;
}</code></pre>
<pre><code>101 Bus 21G: 180 km, revenue 10500
202 Taxi A: 140 km, revenue 2590
203 Taxi B: 60 km, revenue 1200
Fleet revenue = 14290
~Vehicle Bus 21G
~Vehicle Taxi A
~Vehicle Taxi B</code></pre>
<p class="ans">Answer: fleet revenue 14290.</p></div>

<div class="wex"><p class="lab">Worked example 4 (an interface: only pure virtual functions)</p>
<p class="q">Any bill a student pays (fees, hostel) must give an amount() and a label(). Write the interface and one function printBill() that works for all bills.</p>
<p class="sol">Solution</p>
<ol><li>Payable has only pure virtual functions plus a virtual destructor: it is an interface.</li>
<li>printBill takes <code>const Payable &amp;</code>; a reference to an abstract class is allowed.</li>
<li>24 x 4500 = 108000; 5 x 9000 = 45000; total 153000.</li></ol>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Payable {                                    // interface: only pure virtuals
public:
    virtual double amount() const = 0;
    virtual string label() const = 0;
    virtual ~Payable() { }
};
class FeeChallan : public Payable {
    int credits; double perCredit;
public:
    FeeChallan(int c, double p) : credits(c), perCredit(p) { }
    double amount() const override { return credits * perCredit; }
    string label() const override { return "Course fee"; }
};
class HostelBill : public Payable {
    int months; double rent;
public:
    HostelBill(int m, double r) : months(m), rent(r) { }
    double amount() const override { return months * rent; }
    string label() const override { return "Hostel"; }
};
void printBill(const Payable &amp;p) {                 // works for ANY Payable
    cout &lt;&lt; p.label() &lt;&lt; ": " &lt;&lt; p.amount() &lt;&lt; endl;
}
int main() {
    FeeChallan f(24, 4500);
    HostelBill h(5, 9000);
    printBill(f);
    printBill(h);
    cout &lt;&lt; "Total due: " &lt;&lt; f.amount() + h.amount() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Course fee: 108000
Hostel: 45000
Total due: 153000</code></pre>
<p class="ans">Answer: as shown. printBill never needs to change when a new kind of bill is added.</p></div>

<h3>Predict the output</h3>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Shape {
public:
    Shape()  { cout &lt;&lt; "Shape() "; }
    virtual double area() = 0;
    virtual ~Shape() { cout &lt;&lt; "~Shape() "; }
};
class Sq : public Shape {
    double s;
public:
    Sq(double x) : s(x) { cout &lt;&lt; "Sq() "; }
    double area() override { return s * s; }
    ~Sq() { cout &lt;&lt; "~Sq() "; }
};
int main() {
    Shape *p = new Sq(3);
    cout &lt;&lt; p-&gt;area() &lt;&lt; " ";
    delete p;
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason</button><div hidden>
<pre><code>Shape() Sq() 9 ~Sq() ~Shape() </code></pre>
<p>An abstract class still has a constructor: it runs first, as for any base. p-&gt;area() is 3 x 3 = 9 via the vtable. Because ~Shape is virtual, delete p runs ~Sq then ~Shape.</p></div></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Logger {
public:
    virtual void log() = 0;                       // pure...
    virtual ~Logger() { }
};
void Logger::log() { cout &lt;&lt; "[base log] "; }     // ...but it may still have a body
class FileLogger : public Logger {
public:
    void log() override { Logger::log(); cout &lt;&lt; "written to file" &lt;&lt; endl; }
};
int main() {
    FileLogger f;
    Logger &amp;r = f;
    r.log();
    return 0;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show output and reason (beyond the syllabus)</button><div hidden>
<pre><code>[base log] written to file</code></pre>
<p>A pure virtual function may still be given a body outside the class. Logger stays abstract (the = 0 is still there), but a derived class can call <code>Logger::log()</code> explicitly to reuse common code.</p></div></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Abstract class</th><th class="l">Concrete class</th></tr>
<tr><td class="l">Pure virtual functions</td><td class="l p">at least one</td><td class="l g">none left unimplemented</td></tr>
<tr><td class="l">Objects</td><td class="l r">cannot be created</td><td class="l g">can be created</td></tr>
<tr><td class="l">Pointers / references</td><td class="l g">allowed</td><td class="l g">allowed</td></tr>
<tr><td class="l">Constructors, data members</td><td class="l g">allowed</td><td class="l g">allowed</td></tr>
<tr><td class="l">Role</td><td class="l p">common interface for a family</td><td class="l g">actual implementation</td></tr>
</table></div>
<div class="tw"><table>
<tr><th class="l"></th><th class="l">Virtual function</th><th class="l">Pure virtual function</th></tr>
<tr><td class="l">Declaration</td><td class="l b">virtual void f() { ... }</td><td class="l p">virtual void f() = 0;</td></tr>
<tr><td class="l">Body in base</td><td class="l b">yes (may be empty, slide Format I)</td><td class="l p">normally none</td></tr>
<tr><td class="l">Must derived classes override?</td><td class="l g">optional (base version is used)</td><td class="l r">yes, or they stay abstract</td></tr>
<tr><td class="l">Effect on the class</td><td class="l g">class stays concrete</td><td class="l r">class becomes abstract</td></tr>
<tr><td class="l">Binding</td><td class="l y">late (run time)</td><td class="l y">late (run time)</td></tr>
</table></div>

<div class="box tip"><p class="t">Exam tip: the abstract-class 10-marker</p><p>Definition with the <code>= 0</code> syntax (2), why no objects (1: the vtable slot is empty), a program with an abstract base, at least two concrete classes and an array of base pointers (5), output (1), and one line on the virtual destructor (1). Show the compile error for <code>Shape s;</code> as a comment: examiners like to see that you know it.</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing <code>virtual void f() = NULL;</code> or <code>{ } = 0</code>. The pure specifier is exactly <code>= 0</code> after the declaration.</li>
<li>Saying an abstract class cannot have constructors or data members. It can.</li>
<li>Forgetting one pure virtual function in the derived class and then wondering why objects cannot be created.</li>
<li>Declaring <code>Shape s;</code> or passing Shape by value: both need a Shape object, which is impossible. Use Shape* or Shape&amp;.</li>
<li>Omitting the virtual destructor in the abstract base.</li>
<li>Calling the slide's empty-bodied virtual function (Format I) "pure". Only = 0 is pure.</li>
<li>Thinking an abstract class cannot have ordinary (non-virtual) functions. display() in the Vehicle example is one.</li>
<li>Writing <code>Shape arr[3];</code> for a polymorphic list: use <code>Shape *arr[3];</code>.</li>
</ul></div>

<div class="cards">
<div class="card2 purple"><b>Abstract class</b>At least one = 0. No objects. Pointers and references only.</div>
<div class="card2 green"><b>Concrete class</b>Every pure virtual overridden. Objects allowed.</div>
<div class="card2 blue"><b>Interface</b>Only pure virtual functions (+ virtual destructor), e.g. Payable.</div>
<div class="card2 amber"><b>Do-nothing virtual</b>virtual void f() { } : not pure, class stays concrete.</div>
</div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Pure virtual function syntax</div><div class="bk">virtual double area() = 0;</div></div>
<div class="flip"><div class="fr">Abstract class</div><div class="bk">Has at least one pure virtual function; no objects; used as a base</div></div>
<div class="flip"><div class="fr">Shape s; where Shape is abstract</div><div class="bk">Error: cannot declare variable to be of abstract type</div></div>
<div class="flip"><div class="fr">Shape *p = new Circle;</div><div class="bk">Allowed: pointers/references to abstract classes are the whole point</div></div>
<div class="flip"><div class="fr">Derived overrides 1 of 2 pure virtuals</div><div class="bk">Derived is still abstract</div></div>
<div class="flip"><div class="fr">Can an abstract class have a constructor?</div><div class="bk">Yes; it runs when a derived object is built</div></div>
<div class="flip"><div class="fr">virtual void f() { } (slide Format I)</div><div class="bk">Ordinary virtual function; class NOT abstract</div></div>
<div class="flip"><div class="fr">Interface in C++</div><div class="bk">A class with only pure virtual functions and a virtual destructor</div></div>
</div>
`,
  quiz: [
    {q: "A class with at least one pure virtual function is called", o: ["a virtual class", "an abstract class", "a friend class", "a static class"], a: 1, w: "It cannot be instantiated."},
    {q: "Which is allowed for an abstract class Shape?", o: ["Shape s;", "Shape *p;", "Shape arr[3];", "passing Shape by value"], a: 1, w: "Only pointers and references; the others need Shape objects."},
    {q: "Derived overrides only one of the two pure virtual functions of Base. Then Derived is", o: ["concrete", "abstract", "a compile error at its definition", "virtual"], a: 1, w: "It still has an unimplemented pure virtual function; the error appears only when you try to create an object."},
    {q: "Can an abstract class have a constructor?", o: ["No", "Yes, it runs when a derived object is created", "Only a default one", "Only if it is pure virtual"], a: 1, w: "It initialises the base part of derived objects."},
    {q: "The correct declaration of a pure virtual function is", o: ["virtual void draw() = 0;", "pure void draw();", "virtual void draw() {} = 0;", "void draw() = virtual;"], a: 0, w: "The pure specifier = 0 after the declaration."},
    {q: "A class containing only pure virtual functions (and a virtual destructor) is often called", o: ["a template", "an interface", "a friend", "a container"], a: 1, w: "It specifies what must be done, not how."},
    {q: "Your slide's Format I writes virtual void getdata() { } (empty body) in base. Then base b; is", o: ["an error: base is abstract", "allowed: base is not abstract", "allowed only with a pointer", "a link error"], a: 1, w: "An empty body is still a body. Only = 0 makes a function pure and the class abstract."},
    {q: "Shape has pure virtual area() and perimeter(). Square overrides only area(). Which line fails?", o: ["class Square : public Shape { ... };", "Shape *p;", "Square q;", "Square *sp;"], a: 2, w: "Square is still abstract (perimeter is pure), so creating an object fails. Declaring the class and declaring pointers are fine."},
    {q: "Shape() prints Shape(), Sq(3) prints Sq(), area is s*s, both destructors print, ~Shape is virtual. Shape *p = new Sq(3); cout << p->area(); delete p; prints", o: ["Sq() 9 ~Sq()", "Shape() Sq() 9 ~Sq() ~Shape()", "Shape() Sq() 9 ~Shape()", "compile error: Shape has a constructor"], a: 1, w: "The abstract base's constructor still runs first; the virtual destructor makes delete run ~Sq then ~Shape. Abstract classes may have constructors."},
    {q: "Why can no object of an abstract class exist?", o: ["It has no constructor", "Its vtable would have a slot with no function to call", "It has no data members", "Its destructor is private"], a: 1, w: "A call such as s.area() would have nothing to run. Abstract classes can have constructors, data and public destructors."},
    {q: "Which parameter type works for a function that should accept any Shape (Shape abstract)?", o: ["Shape s", "const Shape &s", "Shape s[]", "Shape s = Circle()"], a: 1, w: "Passing by value needs a Shape object, which cannot exist. A reference (or pointer) to an abstract class is fine and keeps polymorphism."},
    {q: "In the abstract Vehicle example, display() is non-virtual but calls revenue(), which is pure virtual. fleet[i]->display() for a Taxi uses", o: ["Vehicle::revenue (crash)", "Taxi::revenue", "Bus::revenue", "nothing: compile error"], a: 1, w: "The call revenue() inside display() is a virtual call on this, so it reaches the object's own override."},
    {q: "Can a pure virtual function have a definition (body)?", o: ["Never", "Yes, written outside the class; the class stays abstract", "Yes, and then the class becomes concrete", "Only for constructors"], a: 1, w: "virtual void log() = 0; plus void Logger::log() { ... } is legal. Derived classes must still override; they may call Logger::log() explicitly."},
    {q: "Your slides say an abstract class is \"used for inheritance only\". This means", o: ["it cannot be inherited", "its role is to be a base that derived classes complete", "it must be a friend", "it cannot have pointers"], a: 1, w: "Since no objects can be made, the only use is as a base class (and through base pointers/references)."}
  ],
  exam: [
    {q: 'What is an abstract class? Write a program with an abstract class Shape having pure virtual functions area() and name(), and derived classes Circle, Rectangle and Triangle. Use an array of base-class pointers to display each area and the total area.', m: 10, ans: String.raw`
<p><b>Abstract class</b>: a class with at least one pure virtual function; it cannot be instantiated, but pointers and references to it can be used for run-time polymorphism; derived classes must override all pure virtual functions to be concrete.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Shape {                                  // abstract class
public:
    virtual double area() const = 0;           // pure virtual functions
    virtual string name() const = 0;
    void report() const {                      // ordinary function using the pure virtuals
        cout &lt;&lt; name() &lt;&lt; " area = " &lt;&lt; area() &lt;&lt; endl;
    }
    virtual ~Shape() { }
};

class Circle : public Shape {
    double r;
public:
    Circle(double r) : r(r) { }
    double area() const override { return 3.14159 * r * r; }
    string name() const override { return "Circle"; }
};

class Rectangle : public Shape {
    double l, b;
public:
    Rectangle(double l, double b) : l(l), b(b) { }
    double area() const override { return l * b; }
    string name() const override { return "Rectangle"; }
};

class Triangle : public Shape {
    double base, height;
public:
    Triangle(double b, double h) : base(b), height(h) { }
    double area() const override { return 0.5 * base * height; }
    string name() const override { return "Triangle"; }
};

int main() {
    Shape *s[3] = { new Circle(1), new Rectangle(4, 2.5), new Triangle(6, 3) };
    double total = 0;
    for (int i = 0; i &lt; 3; i++) {
        s[i]-&gt;report();
        total += s[i]-&gt;area();
    }
    cout &lt;&lt; "Total area = " &lt;&lt; total &lt;&lt; endl;
    for (int i = 0; i &lt; 3; i++) delete s[i];
    return 0;
}</code></pre>
<pre><code>Circle area = 3.14159
Rectangle area = 10
Triangle area = 9
Total area = 22.1416</code></pre>`},
    {q: 'Design an abstract class Employee with a pure virtual function pay(). Derive FullTime, PartTime and Intern classes and compute the total monthly wage bill using run-time polymorphism.', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Employee {
protected:
    string name;
public:
    Employee(string n) : name(n) { cout &lt;&lt; "Employee(" &lt;&lt; name &lt;&lt; ")" &lt;&lt; endl; }  // abstract classes CAN have constructors
    virtual double pay() const = 0;
    virtual void show() const { cout &lt;&lt; name &lt;&lt; " earns " &lt;&lt; pay() &lt;&lt; endl; }
    virtual ~Employee() { }
};

class FullTime : public Employee {
    double monthly;
public:
    FullTime(string n, double m) : Employee(n), monthly(m) { }
    double pay() const override { return monthly; }
};

class PartTime : public Employee {
    int hours;
    double rate;
public:
    PartTime(string n, int h, double r) : Employee(n), hours(h), rate(r) { }
    double pay() const override { return hours * rate; }
};

class Intern : public Employee {
public:
    Intern(string n) : Employee(n) { }
    double pay() const override { return 15000; }
    void show() const override { cout &lt;&lt; name &lt;&lt; " (intern) gets a stipend of " &lt;&lt; pay() &lt;&lt; endl; }
};

int main() {
    FullTime f("Ananya", 65000);
    PartTime p("Bharat", 80, 350);
    Intern i("Chitra");
    Employee *staff[] = { &amp;f, &amp;p, &amp;i };
    double bill = 0;
    for (Employee *e : staff) { e-&gt;show(); bill += e-&gt;pay(); }
    cout &lt;&lt; "Monthly wage bill = " &lt;&lt; bill &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Employee(Ananya)
Employee(Bharat)
Employee(Chitra)
Ananya earns 65000
Bharat earns 28000
Chitra (intern) gets a stipend of 15000
Monthly wage bill = 108000</code></pre>
<p>Points: Employee's constructor is called by each derived constructor's initializer list; pay() is pure so every derived class defines it; show() is an ordinary virtual function overridden only by Intern; the virtual destructor makes deletion through Employee* safe.</p>`},
    {q: 'Differentiate between (a) a virtual function and a pure virtual function, (b) an abstract class and a concrete class. Why can objects of an abstract class not be created?', m: 6, ans: String.raw`
<p>Write the two tables from the lesson.</p>
<p>An object of an abstract class would have a vtable entry with no function behind it; a call such as s.area() would have nothing to run. The compiler therefore forbids such objects ("cannot declare variable s to be of abstract type Shape").</p>`},
    {q: 'Distinguish the two "formats" on your class slides: a virtual function without statements (empty body) and a virtual function equal to 0. Write a program that shows which of the two base classes can have objects, and use a base pointer to call the derived functions. (6 marks)', m: 6, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class base1 {                                 // slide FORMAT I: virtual functions with empty bodies
public:
    virtual void getdata() { }
    virtual void display() { }
};
class base2 {                                 // slide FORMAT II: = 0, pure virtual
public:
    virtual void getdata() = 0;
    virtual void display() = 0;
};
class derivedB : public base2 {
    long rollno; string name;
public:
    void getdata() override { rollno = 23; name = "Raja"; }
    void display() override { cout &lt;&lt; "Roll Number=" &lt;&lt; rollno &lt;&lt; endl &lt;&lt; "Name=" &lt;&lt; name &lt;&lt; endl; }
};

int main() {
    base1 b1;               // allowed: base1 is NOT abstract
    b1.display();           // does nothing
    // base2 b2;            // ERROR: base2 is abstract
    base2 *p;
    derivedB ob;
    p = &amp;ob;
    p-&gt;getdata();
    p-&gt;display();
    return 0;
}</code></pre>
<pre><code>Roll Number=23
Name=Raja</code></pre>
<p>Format I (<code>virtual void f() { }</code>) is an ordinary virtual function with an empty body; base1 is concrete, so <code>base1 b1;</code> compiles. Format II (<code>virtual void f() = 0;</code>) is a <b>pure</b> virtual function; base2 is abstract: <code>error: cannot declare variable ‘b2’ to be of abstract type ‘base2’</code>. In both cases a base pointer to a derived object gives late binding.</p>`},
    {q: 'FAT-style (extends FAT D2 April 2026, Q7(a)). Make Vehicle an abstract class with a pure virtual function revenue(); derive Bus (passengers x fare) and Taxi (distance x fare per km). Store the vehicles in an array of base-class pointers, display each revenue and the total fleet revenue. (10 marks)', m: 10, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Vehicle {                                   // abstract base
protected:
    int id; string name; double distance;
public:
    Vehicle(int i, string n, double d) : id(i), name(n), distance(d) { }
    virtual double revenue() const = 0;           // pure virtual: no general formula
    void display() const {                        // ordinary function using the pure virtual
        cout &lt;&lt; id &lt;&lt; " " &lt;&lt; name &lt;&lt; ": " &lt;&lt; distance &lt;&lt; " km, revenue " &lt;&lt; revenue() &lt;&lt; endl;
    }
    virtual ~Vehicle() { cout &lt;&lt; "~Vehicle " &lt;&lt; name &lt;&lt; endl; }
};
class Bus : public Vehicle {
    int passengers; double fare;
public:
    Bus(int i, string n, double d, int p, double f) : Vehicle(i, n, d), passengers(p), fare(f) { }
    double revenue() const override { return passengers * fare; }
};
class Taxi : public Vehicle {
    double perKm;
public:
    Taxi(int i, string n, double d, double k) : Vehicle(i, n, d), perKm(k) { }
    double revenue() const override { return distance * perKm; }
};

int main() {
    Vehicle *fleet[3] = { new Bus(101, "Bus 21G", 180, 420, 25),
                          new Taxi(202, "Taxi A", 140, 18.5),
                          new Taxi(203, "Taxi B", 60, 20) };
    double total = 0;
    for (int i = 0; i &lt; 3; i++) { fleet[i]-&gt;display(); total += fleet[i]-&gt;revenue(); }
    cout &lt;&lt; "Fleet revenue = " &lt;&lt; total &lt;&lt; endl;
    for (int i = 0; i &lt; 3; i++) delete fleet[i];
    return 0;
}</code></pre>
<pre><code>101 Bus 21G: 180 km, revenue 10500
202 Taxi A: 140 km, revenue 2590
203 Taxi B: 60 km, revenue 1200
Fleet revenue = 14290
~Vehicle Bus 21G
~Vehicle Taxi A
~Vehicle Taxi B</code></pre>
<p>Check: 420 x 25 = 10500; 140 x 18.5 = 2590; 60 x 20 = 1200; total 14290. Points to write: Vehicle cannot be instantiated (no general revenue formula), but it still has data, a constructor and the shared display(); display() calls the pure virtual revenue(), which is bound at run time; the virtual destructor makes delete through Vehicle* safe. Marks: abstract class 3, derived classes 3, polymorphic array and total 2, output 1, explanation 1.</p>`},
    {q: 'What happens when a derived class overrides only some of the pure virtual functions of its abstract base? Illustrate with Shape (area() = 0, perimeter() = 0) and Square, show the compiler message, and correct the program. (5 marks)', m: 5, ans: String.raw`
<pre><code>class Shape {
public:
    virtual double area() = 0;
    virtual double perimeter() = 0;
};
class Square : public Shape {
    double s = 2;
public:
    double area() override { return s * s; }      // perimeter() NOT overridden
};
int main() { Square q; return 0; }</code></pre>
<pre><code>error: cannot declare variable ‘q’ to be of abstract type ‘Square’
note:   because the following virtual functions are pure within 'Square':
note:     'virtual double Shape::perimeter()'</code></pre>
<p>A class remains abstract while any inherited pure virtual function is not overridden. Fix: add <code>double perimeter() override { return 4 * s; }</code> to Square; then <code>Square q;</code> compiles and q.area() = 4, q.perimeter() = 8 for s = 2. A class that deliberately leaves some pure virtuals for its own subclasses is a valid "intermediate abstract class".</p>`},
    {q: 'Explain the concept of an interface in C++ using an abstract class Payable with pure virtual functions amount() and label(). Implement FeeChallan (credits x fee per credit) and HostelBill (months x rent) and a function printBill(const Payable &) that works for any bill. (8 marks)', m: 8, ans: String.raw`
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

class Payable {                                    // interface: only pure virtuals
public:
    virtual double amount() const = 0;
    virtual string label() const = 0;
    virtual ~Payable() { }
};
class FeeChallan : public Payable {
    int credits; double perCredit;
public:
    FeeChallan(int c, double p) : credits(c), perCredit(p) { }
    double amount() const override { return credits * perCredit; }
    string label() const override { return "Course fee"; }
};
class HostelBill : public Payable {
    int months; double rent;
public:
    HostelBill(int m, double r) : months(m), rent(r) { }
    double amount() const override { return months * rent; }
    string label() const override { return "Hostel"; }
};
void printBill(const Payable &amp;p) {                 // works for ANY Payable
    cout &lt;&lt; p.label() &lt;&lt; ": " &lt;&lt; p.amount() &lt;&lt; endl;
}
int main() {
    FeeChallan f(24, 4500);
    HostelBill h(5, 9000);
    printBill(f);
    printBill(h);
    cout &lt;&lt; "Total due: " &lt;&lt; f.amount() + h.amount() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Course fee: 108000
Hostel: 45000
Total due: 153000</code></pre>
<p>An interface is an abstract class with only pure virtual functions (and a virtual destructor): it fixes <b>what</b> every implementation must provide, not <b>how</b>. printBill depends only on the interface, so new bill types need no change to it (loose coupling). Check: 24 x 4500 = 108000, 5 x 9000 = 45000, total 153000.</p>`}
  ]
});
