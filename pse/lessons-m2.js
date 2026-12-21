COURSE.lessons.push({
  id: 'm2-1',
  mod: 2,
  title: 'Software design principles (Pressman\'s ten)',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Module 2 opens with the rules of thumb that every good design obeys, whatever method you use (data-driven, pattern-driven or object-oriented). Your Module 2_1 slides (Pressman 9e, section 9.4.1) list <b>ten design principles</b>. Learn them as a numbered list with a one-line reason each: that is exactly how a 10-mark answer is built.</p>

<h2>1. Where design sits</h2>
<p>Requirements engineering tells you <b>what</b> the system must do. Design decides <b>how</b> it will be built: the architecture, data structures, interfaces and components. The design model is built <i>from</i> the requirements model, so the two must stay linked.</p>

<svg viewBox="0 0 640 250" class="fig" role="img" aria-label="Requirements model elements on the left map by traceability arrows to design model elements on the right">
<defs><marker id="a11" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-acc"/></marker></defs>
<rect x="10" y="10" width="230" height="230" rx="10" class="s-blue f-blue" stroke-width="2"/>
<text x="125" y="32" text-anchor="middle" font-size="14" class="t-blue" font-weight="bold">Requirements model</text>
<rect x="400" y="10" width="230" height="230" rx="10" class="s-purple f-purple" stroke-width="2"/>
<text x="515" y="32" text-anchor="middle" font-size="14" class="t-purple" font-weight="bold">Design model</text>
<rect x="25" y="50" width="200" height="36" rx="6" class="s-blue f-bg"/><text x="125" y="73" text-anchor="middle" font-size="12" fill="currentColor">Information domain (data)</text>
<rect x="25" y="100" width="200" height="36" rx="6" class="s-blue f-bg"/><text x="125" y="123" text-anchor="middle" font-size="12" fill="currentColor">User-visible functions</text>
<rect x="25" y="150" width="200" height="36" rx="6" class="s-blue f-bg"/><text x="125" y="173" text-anchor="middle" font-size="12" fill="currentColor">System behaviour</text>
<rect x="25" y="195" width="200" height="36" rx="6" class="s-blue f-bg"/><text x="125" y="218" text-anchor="middle" font-size="12" fill="currentColor">Requirements classes</text>
<rect x="415" y="50" width="200" height="36" rx="6" class="s-purple f-bg"/><text x="515" y="73" text-anchor="middle" font-size="12" fill="currentColor">Data / class design</text>
<rect x="415" y="100" width="200" height="36" rx="6" class="s-purple f-bg"/><text x="515" y="123" text-anchor="middle" font-size="12" fill="currentColor">Architecture + subsystems</text>
<rect x="415" y="150" width="200" height="36" rx="6" class="s-purple f-bg"/><text x="515" y="173" text-anchor="middle" font-size="12" fill="currentColor">Interface design</text>
<rect x="415" y="195" width="200" height="36" rx="6" class="s-purple f-bg"/><text x="515" y="218" text-anchor="middle" font-size="12" fill="currentColor">Component-level design</text>
<line x1="226" y1="68" x2="412" y2="68" class="s-acc" stroke-width="2" marker-end="url(#a11)"/>
<line x1="226" y1="118" x2="412" y2="118" class="s-acc" stroke-width="2" marker-end="url(#a11)"/>
<line x1="226" y1="168" x2="412" y2="168" class="s-acc" stroke-width="2" marker-end="url(#a11)"/>
<line x1="226" y1="213" x2="412" y2="213" class="s-acc" stroke-width="2" marker-end="url(#a11)"/>
<text x="320" y="95" text-anchor="middle" font-size="12" class="t-acc">traceable</text>
<text x="320" y="145" text-anchor="middle" font-size="12" class="t-acc">(Principle 1)</text>
</svg>

<h2>2. The ten design principles</h2>
<div class="box def"><p class="t">Pressman's design principles (Module 2_1)</p>
<ol>
<li><b>Design should be traceable to the requirements model.</b></li>
<li><b>Always consider the architecture of the system to be built.</b></li>
<li><b>Design of data is as important as design of processing functions.</b></li>
<li><b>Interfaces (both internal and external) must be designed with care.</b></li>
<li><b>User interface design should be tuned to the needs of the end user</b> (stress ease of use).</li>
<li><b>Component-level design should be functionally independent.</b></li>
<li><b>Components should be loosely coupled</b> to one another and to the external environment.</li>
<li><b>Design representations (models) should be easily understandable.</b></li>
<li><b>The design should be developed iteratively</b>; each iteration should strive for greater simplicity.</li>
<li><b>Creation of a design model does not preclude an agile approach.</b></li>
</ol></div>

<div class="box tip"><p class="t">Memory hook: T-A-D-I-U-F-L-U-I-A</p>
<p><b>T</b>race, <b>A</b>rchitecture, <b>D</b>ata, <b>I</b>nterfaces, <b>U</b>ser interface, <b>F</b>unctional independence, <b>L</b>oose coupling, <b>U</b>nderstandable, <b>I</b>terative, <b>A</b>gile-compatible. Sentence: "<i>Teachers Always Demand Interesting, Useful Facts; Lazy Users Ignore Assignments</i>".</p></div>

<h3>Each principle, with the reason (this is where the marks are)</h3>
<div class="cards">
<div class="card2 blue"><b>1. Traceable to requirements</b>The requirements model describes the information domain, user-visible functions, behaviour and requirements classes. The design turns these into an architecture, subsystems and components. Every design element should point back to a requirement, so nothing is missed and nothing unwanted ("gold plating") is added.</div>
<div class="card2 purple"><b>2. Consider the architecture first</b>Architecture is the <i>skeleton</i>. It affects interfaces, data structures, control flow, how testing is done and maintainability. So design starts with architecture; component details come only after the architecture is fixed.</div>
<div class="card2 teal"><b>3. Data design matters as much as functions</b>Data design is an essential element of architectural design. A well-structured data design simplifies program flow, makes components easier to build and makes processing more efficient.</div>
<div class="card2 green"><b>4. Design interfaces with care</b>How data flows between components decides processing efficiency, error propagation and design simplicity. A good interface makes integration easier and helps the tester validate component functions.</div>
<div class="card2 amber"><b>5. UI tuned to the end user</b>The user interface is the visible face of the software. However good the internals, a poor interface makes users believe the software is "bad". Stress ease of use.</div>
<div class="card2 pink"><b>6. Functional independence</b>A measure of a component's "single-mindedness". Its functionality should be <b>cohesive</b>: focus on one and only one function.</div>
<div class="card2 red"><b>7. Loose coupling</b>Coupling happens through interfaces, messaging and global data. As coupling rises, error propagation rises and maintainability falls. Keep coupling as low as reasonable.</div>
<div class="card2 blue"><b>8. Understandable models</b>Design communicates to coders, testers and future maintainers. A design that is hard to understand is not an effective communication medium.</div>
<div class="card2 purple"><b>9. Iterative design</b>Early iterations refine the design and correct errors; later iterations should make the design as <b>simple</b> as possible.</div>
<div class="card2 teal"><b>10. Design and agility coexist</b>Some agilists say code is the only documentation needed. But a design model, kept in sync with development, helps others maintain and evolve the system. It sits at a higher abstraction (stripped of technical detail) and can record design rationale, including rejected alternatives.</div>
</div>

<h2>3. Cohesion and coupling in one picture (principles 6 and 7)</h2>
<svg viewBox="0 0 640 240" class="fig" role="img" aria-label="Left: tightly coupled modules all reading and writing a shared global data block. Right: loosely coupled modules talking only through narrow interfaces">
<defs><marker id="a12" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-green"/></marker></defs>
<text x="160" y="20" text-anchor="middle" font-size="13" class="t-red" font-weight="bold">High coupling (avoid)</text>
<rect x="110" y="95" width="100" height="44" rx="6" class="s-red f-red" stroke-width="2"/><text x="160" y="115" text-anchor="middle" font-size="12" class="t-red">GLOBAL</text><text x="160" y="130" text-anchor="middle" font-size="11" class="t-red">balance, user</text>
<rect x="20" y="35" width="80" height="34" rx="6" class="s-gray f-gray"/><text x="60" y="57" text-anchor="middle" font-size="12" fill="currentColor">Module A</text>
<rect x="220" y="35" width="80" height="34" rx="6" class="s-gray f-gray"/><text x="260" y="57" text-anchor="middle" font-size="12" fill="currentColor">Module B</text>
<rect x="20" y="175" width="80" height="34" rx="6" class="s-gray f-gray"/><text x="60" y="197" text-anchor="middle" font-size="12" fill="currentColor">Module C</text>
<rect x="220" y="175" width="80" height="34" rx="6" class="s-gray f-gray"/><text x="260" y="197" text-anchor="middle" font-size="12" fill="currentColor">Module D</text>
<line x1="90" y1="69" x2="125" y2="95" class="s-red" stroke-width="2"/><line x1="230" y1="69" x2="195" y2="95" class="s-red" stroke-width="2"/>
<line x1="90" y1="175" x2="125" y2="139" class="s-red" stroke-width="2"/><line x1="230" y1="175" x2="195" y2="139" class="s-red" stroke-width="2"/>
<line x1="100" y1="52" x2="220" y2="52" class="s-red" stroke-dasharray="4 3"/><line x1="100" y1="192" x2="220" y2="192" class="s-red" stroke-dasharray="4 3"/>
<text x="160" y="232" text-anchor="middle" font-size="11" class="t-mute">a bug in A's write corrupts B, C, D</text>
<line x1="320" y1="15" x2="320" y2="230" stroke="currentColor" stroke-dasharray="3 4" opacity="0.4"/>
<text x="480" y="20" text-anchor="middle" font-size="13" class="t-green" font-weight="bold">Low coupling (aim)</text>
<rect x="350" y="90" width="100" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="400" y="110" text-anchor="middle" font-size="12" class="t-green">Order</text><text x="400" y="125" text-anchor="middle" font-size="11" class="t-green">one job</text>
<rect x="520" y="45" width="105" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="572" y="65" text-anchor="middle" font-size="12" class="t-green">Pricing</text><text x="572" y="80" text-anchor="middle" font-size="11" class="t-green">one job</text>
<rect x="520" y="140" width="105" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="572" y="160" text-anchor="middle" font-size="12" class="t-green">Payment</text><text x="572" y="175" text-anchor="middle" font-size="11" class="t-green">one job</text>
<line x1="450" y1="105" x2="517" y2="72" class="s-green" stroke-width="2" marker-end="url(#a12)"/>
<line x1="450" y1="122" x2="517" y2="158" class="s-green" stroke-width="2" marker-end="url(#a12)"/>
<text x="470" y="78" font-size="11" class="t-green">price(id, qty)</text>
<text x="462" y="160" font-size="11" class="t-green">pay(amount)</text>
<text x="480" y="232" text-anchor="middle" font-size="11" class="t-mute">only the needed values cross each interface</text>
</svg>

<div class="box formula"><p class="t">Rule to memorise</p>
<p><b>Good design = high cohesion + low coupling.</b> Cohesion is measured <i>inside</i> a module (does it do one thing?). Coupling is measured <i>between</i> modules (how much do they depend on each other?). Functional independence is achieved when both are right. (The full coupling and cohesion ladders are Module 3.)</p></div>

<h2>4. Data design and architectural design elements</h2>
<p>Your slide continues into section 9.4.2 and 9.4.3:</p>
<div class="tw"><table>
<tr><th class="l">Level</th><th class="l">What data design means there</th><th class="l">Example</th></tr>
<tr><td class="l b">Program component</td><td class="l">Data structures plus the algorithms that manipulate them</td><td class="l">Using a hash map for a student lookup instead of a linear list</td></tr>
<tr><td class="l g">Application</td><td class="l">Translating the requirements data model into a database</td><td class="l">ER model of VTOP turned into tables</td></tr>
<tr><td class="l p">Business</td><td class="l">Data from many databases reorganised into a <b>data warehouse</b> for data mining / knowledge discovery</td><td class="l">A retail chain mining sales history to plan stock</td></tr>
</table></div>
<p><b>Data design (data architecting)</b> first models data at a high level of abstraction (the customer's view), then refines it into implementation-specific representations. <b>Architectural design</b> is the equivalent of the <b>floor plan of a house</b>: it shows the overall layout of rooms, their sizes and relations, and the doors and windows that let you move between them.</p>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A team building a hostel-mess app starts writing the "rate today's food" screen before deciding whether the app is a single server with a database or a set of micro-services. Which principle is broken and what is the risk?</p>
<p class="sol">Solution</p>
<ol><li>Component-level work has started before the architecture is fixed.</li><li>That breaks <b>Principle 2: always consider the architecture first</b>.</li><li>Risk: the screen's interfaces, data access and testing approach depend on the architecture; if the architecture later changes, the component must be rewritten.</li></ol>
<p class="ans">Answer: Principle 2 is violated; fix the architecture (skeleton) first, then design components.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A banking system has two modules: AccountUpdate writes a global variable balance, and ReportGenerator reads the same global variable. Which design principle does this violate, and how would you improve it?</p>
<p class="sol">Solution</p>
<ol><li>Both modules depend on shared global data, so they are tightly coupled (in Module 3 terms this is <b>common coupling</b>).</li><li>This violates <b>Principle 7: components should be loosely coupled</b>; an error written by AccountUpdate propagates silently to ReportGenerator.</li><li>Fix: hide the balance inside an Account component and expose operations getBalance() and update(amount). ReportGenerator calls getBalance(); only the needed value crosses the interface (data coupling).</li></ol>
<p class="ans">Answer: Principle 7 (loose coupling) is violated; replace the global with an encapsulated Account component and a narrow interface. (This scenario appears in BAITE103 CAT-2 E2 2025-26, Q3a, where you must name the coupling type.)</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A designer claims: "Our attendance module is great. It marks attendance, sends SMS to parents, calculates CGPA and prints hall tickets." Comment using the design principles.</p>
<p class="sol">Solution</p>
<ol><li>The module performs four unrelated functions, so it is not single-minded.</li><li>This violates <b>Principle 6: functional independence</b> (low cohesion).</li><li>Split into AttendanceRecorder, ParentNotifier, GradeCalculator and HallTicketPrinter, each doing one function; connect them through simple interfaces (Principle 4) with loose coupling (Principle 7).</li></ol>
<p class="ans">Answer: low cohesion; split the module so each component has one function.</p></div>

<div class="wex"><p class="lab">Worked example 4 (FAT-style)</p>
<p class="q">A system processes large volumes of financial transactions, with many data transformations and reports. How would you apply abstraction and modularity?</p>
<p class="sol">Solution</p>
<ol><li><b>Abstraction:</b> describe the system at levels. Top: "process transactions and report". Next: Validate, Transform, Post to ledger, Report. Lower: each step's algorithm and data structures. Higher levels ignore lower details.</li><li><b>Procedural abstraction:</b> named operations such as validateTransaction() hide their steps. <b>Data abstraction:</b> a Transaction object (id, amount, timestamp, accounts) hides its storage format.</li><li><b>Modularity:</b> split into modules: Input/Validation, Transformation (currency conversion, aggregation), Ledger Posting, Reporting, Audit Log. Each is small enough to understand, test and change separately.</li><li>Link to the principles: modules are functionally independent (P6) and loosely coupled through defined interfaces (P4, P7); the data design of Transaction is decided early (P3).</li></ol>
<p class="ans">Answer: layered abstraction (procedural and data) plus decomposition into independent modules with narrow interfaces.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing "coupling should be high" or mixing up the two: <b>cohesion high, coupling low</b>.</li>
<li>Listing only the principle names. Examiners give 1 mark for the name and 1 for the reason; write both.</li>
<li>Saying "agile projects need no design". Principle 10 says the opposite: a design model kept in sync still helps maintenance.</li>
<li>Confusing <b>interface design</b> (principle 4: data flow between components and systems) with <b>user interface design</b> (principle 5: the screens a person uses).</li>
</ul></div>

<h2>6. Practice tool</h2>
<div class="tool" data-x="t1"><p class="tt">Principle detective <span>read the situation, tap the principle it breaks</span></p>
<div class="out" data-q>...</div>
<div class="row" data-opts></div>
<div class="out" data-r></div>
<div class="row"><button type="button" class="btn p" data-new>New situation</button></div>
</div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Principle 1</div><div class="bk">Design traceable to the requirements model</div></div>
<div class="flip"><div class="fr">Principle 2</div><div class="bk">Always consider the architecture first (it is the skeleton)</div></div>
<div class="flip"><div class="fr">Principle 3</div><div class="bk">Data design is as important as processing design</div></div>
<div class="flip"><div class="fr">Principle 4</div><div class="bk">Design internal and external interfaces with care</div></div>
<div class="flip"><div class="fr">Principle 5</div><div class="bk">UI tuned to the end user; stress ease of use</div></div>
<div class="flip"><div class="fr">Principle 6</div><div class="bk">Functional independence: each component cohesive, one function</div></div>
<div class="flip"><div class="fr">Principle 7</div><div class="bk">Loose coupling: less error propagation, easier maintenance</div></div>
<div class="flip"><div class="fr">Principle 8</div><div class="bk">Models easy to understand (they communicate)</div></div>
<div class="flip"><div class="fr">Principle 9</div><div class="bk">Design iteratively; later iterations aim for simplicity</div></div>
<div class="flip"><div class="fr">Principle 10</div><div class="bk">A design model does not preclude agility</div></div>
<div class="flip"><div class="fr">Floor plan analogy</div><div class="bk">Architectural design = floor plan of a house</div></div>
<div class="flip"><div class="fr">Data warehouse</div><div class="bk">Business-level data design enabling data mining / knowledge discovery</div></div>
</div>
`,
  quiz: [
    {q: "According to the design principles, design should start with:", o: ["Component-level details", "Architectural considerations", "User manuals", "Test cases"], a: 1, w: "Principle 2: architecture is the skeleton; only after it is established should component-level issues be considered."},
    {q: "Functional independence is described in the slides as a measure of a component's:", o: ["speed", "single-mindedness", "size in lines of code", "number of interfaces"], a: 1, w: "Principle 6 calls functional independence the 'single-mindedness' of a component: it should be cohesive and do one function."},
    {q: "As the level of coupling increases, which two things happen (Principle 7)?", o: ["Error propagation falls, maintainability rises", "Error propagation rises, maintainability falls", "Both rise", "Both fall"], a: 1, w: "Higher coupling means an error in one component spreads to others, and changes become harder, so maintainability decreases."},
    {q: "Which is NOT listed as a way coupling is achieved?", o: ["Component interface", "Messaging", "Global data", "Comments in code"], a: 3, w: "The slide lists interface, messaging and global data. Comments do not create dependencies."},
    {q: "'A poor interface design often leads to the perception that the software is bad.' This supports principle:", o: ["3", "4", "5", "8"], a: 2, w: "Principle 5 concerns user interface design tuned to the end user; the UI is the visible manifestation of the software."},
    {q: "Principle 4 (interfaces designed with care) mainly affects:", o: ["Processing efficiency, error propagation and design simplicity", "Only the colour scheme", "Only database size", "Only the licence cost"], a: 0, w: "The slide says the way data flows between components has much to do with efficiency, error propagation and simplicity."},
    {q: "The aim of later design iterations (Principle 9) is to:", o: ["add more features", "make the design as simple as possible", "remove all documentation", "increase coupling"], a: 1, w: "First iterations refine and correct; later ones strive for greater simplicity."},
    {q: "Some agilists say 'code is the only design documentation needed'. Principle 10 replies that:", o: ["they are right", "a design model helps others maintain and evolve the system", "design must be done only in waterfall", "agile forbids diagrams"], a: 1, w: "A design model, kept in sync, is at a higher abstraction and helps maintainers understand purpose and interactions."},
    {q: "Architectural design is compared in the slides to:", o: ["the floor plan of a house", "the paint of a house", "a city map", "a recipe"], a: 0, w: "The floor plan shows the layout of rooms and how you move between them, like architecture shows components and connections."},
    {q: "Reorganising data from disparate databases into a data warehouse for data mining is data design at which level?", o: ["Program component level", "Application level", "Business level", "Interface level"], a: 2, w: "At the business level, a data warehouse enables data mining or knowledge discovery that affects the business itself."},
    {q: "Module A updates a global variable that Module B reads. The best fix is to:", o: ["add more global variables", "encapsulate the data and pass only needed values through an interface", "merge every module into one", "make both modules print the variable"], a: 1, w: "Hiding the data behind an interface lowers coupling (Principle 7) and stops silent error propagation."},
    {q: "Spot the error: 'Good design has low cohesion and high coupling.'", o: ["Correct as written", "Should be high cohesion, low coupling", "Should be high cohesion, high coupling", "Cohesion and coupling are the same thing"], a: 1, w: "Cohesion (inside a module) should be high; coupling (between modules) should be low."},
    {q: "Which principle is violated when a design element exists that no requirement asked for?", o: ["Principle 1, traceability", "Principle 5, UI", "Principle 9, iteration", "Principle 3, data"], a: 0, w: "Every design element should trace back to the requirements model; untraceable elements are gold plating."},
    {q: "Design methods that let the data structure dictate the program architecture are called:", o: ["pattern driven", "data driven", "object oriented", "test driven"], a: 1, w: "The slide names data-driven, pattern-driven and object-oriented methods; the principles apply to all of them."}
  ],
  exam: [
    {q: "List and explain the ten software design principles. (10 marks)", m: 10, ans: String.raw`<p><b>Marking:</b> 1 mark per principle (name plus reason).</p>
<ol>
<li><b>Traceable to the requirements model:</b> the requirements model gives the information domain, functions, behaviour and requirements classes; the design (architecture, subsystems, components) must trace back to these so nothing is missed or added without reason.</li>
<li><b>Consider the architecture:</b> architecture is the skeleton; it affects interfaces, data structures, control flow, testing and maintainability, so it comes before component design.</li>
<li><b>Data design as important as processing:</b> data design is part of architectural design; good data structures simplify program flow and make processing efficient.</li>
<li><b>Interfaces designed with care:</b> internal and external data flow affects efficiency, error propagation and simplicity; good interfaces ease integration and testing.</li>
<li><b>UI tuned to the end user:</b> the UI is the visible face of the software; a poor UI makes users think the whole software is bad; stress ease of use.</li>
<li><b>Functional independence:</b> each component should be single-minded and cohesive (one function).</li>
<li><b>Loose coupling:</b> coupling via interfaces, messages or global data should be as low as reasonable, because high coupling increases error propagation and lowers maintainability.</li>
<li><b>Understandable models:</b> design communicates to coders, testers and maintainers; if it is hard to understand it fails as communication.</li>
<li><b>Iterative development:</b> early iterations refine and fix errors; later ones aim for maximum simplicity.</li>
<li><b>Design model does not preclude agility:</b> a lightweight design model kept in sync with code documents purpose, interactions and design rationale (including rejected alternatives) for future maintainers.</li>
</ol>`},
    {q: "A system processes large volumes of financial transactions, requiring various data transformations and reporting functionalities. (a) How would you apply the principles of abstraction and modularity to design this system? (b) Describe how you would ensure high cohesion and low coupling between the modules. (5 + 5 marks)", m: 10, ans: String.raw`<div class="box exam"><p class="t">Asked in CSI1007 FAT April 2025 (slot B1), Q3</p><p>Same question, from the related course's final paper.</p></div>
<p><b>(a) Abstraction and modularity (5)</b></p>
<ul>
<li><b>Abstraction levels:</b> highest level "accept transactions, transform them, produce reports"; middle level: Capture, Validate, Transform, Post, Report, Audit; lowest level: algorithms and data structures of each.</li>
<li><b>Procedural abstraction:</b> operations named by what they do, e.g. <i>convertCurrency()</i>, <i>postToLedger()</i>, hiding the steps.</li>
<li><b>Data abstraction:</b> a <i>Transaction</i> object (id, account, amount, currency, time, status) and a <i>Report</i> object; users of these do not see storage details.</li>
<li><b>Modularity:</b> separate modules: TransactionCapture, Validator, TransformationEngine (pipeline of filters), LedgerService, ReportGenerator, AuditLogger. Each can be developed, tested and replaced independently; large volume can be scaled per module.</li>
</ul>
<p><b>(b) High cohesion and low coupling (5)</b></p>
<ul>
<li>Give every module <b>one responsibility</b> (functional cohesion): e.g. ReportGenerator only formats and outputs reports; it does not validate.</li>
<li><b>Information hiding:</b> keep data private inside modules; no shared global "current balance".</li>
<li><b>Narrow interfaces:</b> pass only the values needed (data coupling), e.g. <i>post(transaction)</i> rather than passing a whole database handle.</li>
<li>Use <b>message/event passing</b> or a queue between Capture and Transformation, so producers and consumers do not depend on each other's internals.</li>
<li>Check with reviews/metrics: count dependencies between modules, refactor any module that does several unrelated jobs.</li>
</ul>
<p>Result: errors stay local, modules can change independently, and testing is simpler (design principles 6 and 7).</p>`},
    {q: "Why should a design be traceable to the requirements model? Show how you would record traceability for a small example. (5 marks)", m: 5, ans: String.raw`<p><b>Why (2 marks):</b> the requirements model describes the information domain, user-visible functions, behaviour and requirements classes. The design turns these into architecture, subsystems and components. Traceability ensures (i) every requirement is realised somewhere in the design, (ii) no unrequested features creep in, (iii) when a requirement changes, the affected design elements and tests can be found quickly.</p>
<p><b>Example (3 marks):</b> a library app.</p>
<div class="tw"><table><tr><th>Requirement</th><th>LoginController</th><th>CatalogSearch</th><th>LoanManager</th><th>Test T7</th></tr>
<tr><td class="l">R1 Member logs in</td><td class="g">X</td><td></td><td></td><td></td></tr>
<tr><td class="l">R2 Search books</td><td></td><td class="g">X</td><td></td><td></td></tr>
<tr><td class="l">R3 Borrow max 4 books</td><td></td><td></td><td class="g">X</td><td class="g">X</td></tr></table></div>
<p>An empty row means a requirement with no design (missed); an empty column means a design element with no requirement (gold plating).</p>`},
    {q: "'In agile development the code is the only design documentation we need.' Critically evaluate this statement using the design principles. (5 marks)", m: 5, ans: String.raw`<ul>
<li><b>What is true (1):</b> agile values working software and avoids heavy documents; models that slow delivery should be avoided.</li>
<li><b>Principle 10 (2):</b> a design model does not preclude agility. Code alone makes it very hard to understand the higher-level purpose of a fragment or how it interacts with other modules, especially in multithreaded runtime environments.</li>
<li><b>What the model adds (1):</b> it is at a higher abstraction, stripped of technical detail and close to requirements; it can record <b>design rationale</b>, including rejected alternatives.</li>
<li><b>Conclusion (1):</b> keep a light design model in sync with development, so that at the end the design is documented well enough for the code to be understood and maintained.</li>
</ul>`},
    {q: "Case study: a design review of a food-delivery app finds (i) all modules read and write a shared global 'cart' object, (ii) a 3000-line OrderManager class handles login, menu, payment and delivery tracking, (iii) screens were designed by developers without asking any customer, (iv) the design diagrams use private symbols nobody else understands. Identify the design principle violated in each finding and propose a fix. (10 marks)", m: 10, ans: String.raw`<p><b>Marking:</b> 2.5 marks per finding (principle 1, explanation 0.5, fix 1).</p>
<div class="tw"><table><tr><th class="l">Finding</th><th class="l">Principle violated</th><th class="l">Fix</th></tr>
<tr><td class="l">(i) global cart</td><td class="l r">P7 loose coupling (also P4 interfaces)</td><td class="l">Encapsulate the cart in a CartService; other modules call addItem(), total(); pass only the needed values</td></tr>
<tr><td class="l">(ii) 3000-line OrderManager</td><td class="l r">P6 functional independence (low cohesion)</td><td class="l">Split into AuthService, MenuService, PaymentService, TrackingService, each with one job</td></tr>
<tr><td class="l">(iii) screens without users</td><td class="l r">P5 UI tuned to the end user</td><td class="l">Paper/clickable prototypes, usability tests with real customers, iterate (P9)</td></tr>
<tr><td class="l">(iv) private symbols</td><td class="l r">P8 understandable models</td><td class="l">Use standard UML so coders, testers and maintainers can read the design</td></tr>
</table></div>
<p>Overall effect after fixes: errors no longer propagate through the global object, each service can be tested alone, users find the app easy to use, and new team members can read the design.</p>`},
    {q: "Explain the role of data design at the program-component, application and business levels. (5 marks)", m: 5, ans: String.raw`<ul>
<li><b>Definition (1):</b> data design (data architecting) models data at a high level of abstraction (the user's view) and refines it into implementation-specific representations; the data architecture strongly influences the software architecture.</li>
<li><b>Component level (1.5):</b> choosing data structures and the algorithms that manipulate them, e.g. a priority queue for scheduling exam slots.</li>
<li><b>Application level (1.5):</b> translating the data model from requirements engineering into a database (tables, keys), pivotal to business objectives.</li>
<li><b>Business level (1):</b> combining data from disparate databases into a data warehouse for data mining / knowledge discovery, which can affect the success of the business.</li>
</ul>`},
    {q: "Explain, with the floor-plan analogy, why design must always consider the architecture of the system before component-level design. (5 marks)", m: 5, ans: String.raw`<ul>
<li><b>Analogy (2):</b> a house's floor plan shows rooms, their size and shape, how they relate, and the doors and windows for movement. You would not choose tiles for the kitchen before deciding where the kitchen is.</li>
<li><b>Software (2):</b> architecture is the skeleton; it fixes the major components, their connections, data flow and control. It affects interfaces, data structures, program control flow and behaviour, how testing is done and maintainability.</li>
<li><b>Consequence (1):</b> component design done first may not fit the later architecture and must be redone; so establish architecture first, then refine components.</li>
</ul>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-x="t1"]');
    if (!box) return;
    var names = ['P1 Traceable', 'P2 Architecture first', 'P3 Data design', 'P4 Interfaces', 'P5 User interface', 'P6 Functional independence', 'P7 Loose coupling', 'P8 Understandable', 'P9 Iterative/simple', 'P10 Agile + design'];
    var items = [
      ['A feature "dark mode with 40 themes" appears in the design, but no stakeholder ever asked for it.', 0, 'No requirement traces to it: Principle 1.'],
      ['Developers start coding individual screens before deciding client-server vs microservices.', 1, 'Architecture must come first: Principle 2.'],
      ['Student records are stored as one long comma-separated string, making every search slow and complex.', 2, 'Poor data design complicates processing: Principle 3.'],
      ['Two modules exchange data in an undocumented format, and errors in one keep crashing the other.', 3, 'Carelessly designed interfaces propagate errors: Principle 4.'],
      ['The app works perfectly but users need 15 taps to pay a bill and call it "bad software".', 4, 'UI not tuned to users: Principle 5.'],
      ['One class handles login, PDF export, email and payroll.', 5, 'Not single-minded, low cohesion: Principle 6.'],
      ['Ten modules all read and write the same global variables.', 6, 'Global data coupling: Principle 7.'],
      ['The design document uses symbols only its author understands; testers cannot follow it.', 7, 'Models must be easily understandable: Principle 8.'],
      ['The team froze the first draft of the design and never revisited it, though it is very complicated.', 8, 'Iterate toward simplicity: Principle 9.'],
      ['A Scrum team throws away all diagrams; a year later nobody can explain how the modules interact.', 9, 'A light design model kept in sync helps maintenance: Principle 10.']
    ];
    var q = box.querySelector('[data-q]'), opts = box.querySelector('[data-opts]'), r = box.querySelector('[data-r]');
    var cur = 0;
    names.forEach(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn'; b.textContent = n;
      b.addEventListener('click', function () {
        var it = items[cur];
        r.textContent = (i === it[1] ? 'Correct. ' : 'Not quite: the answer is ' + names[it[1]] + '. ') + it[2];
      });
      opts.appendChild(b);
    });
    function show() { var n; do { n = Math.floor(Math.random() * items.length); } while (n === cur && items.length > 1); cur = n; q.textContent = items[cur][0]; r.textContent = ''; }
    box.querySelector('[data-new]').addEventListener('click', show);
    cur = -1; show();
  }
});
COURSE.lessons.push({
  id: 'm2-2',
  mod: 2,
  title: 'Coding principles (preparation, coding, validation) and testing principles',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Your Module 2_2 slide gives <b>12 coding principles</b> in three groups (before, while and after you write code) plus Glen Myers' <b>testing principles</b>. CAT papers turn this into case studies: "here is a messy legacy module; identify the violations and propose a refactoring plan".</p>

<h2>1. Where coding sits: the construction activity</h2>
<p>Construction = <b>coding + testing</b> that leads to operational software. In modern work, coding may be:</p>
<div class="cards">
<div class="card2 blue"><b>1. Direct source code</b>Writing C, Java, Python by hand.</div>
<div class="card2 purple"><b>2. Generated source</b>Source code generated automatically from an intermediate design-like representation of the component.</div>
<div class="card2 teal"><b>3. 4GL / visual</b>Executable code generated directly by a fourth-generation language, e.g. Unreal 4 Blueprints.</div>
</div>

<h2>2. The twelve coding principles</h2>
<svg viewBox="0 0 660 270" class="fig" role="img" aria-label="Three coloured columns: preparation principles 1 to 5 before coding, coding principles 6 to 9 while coding, validation principles 10 to 12 after the first coding pass">
<defs><marker id="a21" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<rect x="8" y="8" width="205" height="255" rx="10" class="s-blue f-blue" stroke-width="2"/>
<text x="110" y="30" text-anchor="middle" font-size="14" font-weight="bold" class="t-blue">PREPARATION</text>
<text x="110" y="47" text-anchor="middle" font-size="11" class="t-mute">before one line of code</text>
<text x="18" y="75" font-size="12" fill="currentColor">1 Understand the problem</text>
<text x="18" y="100" font-size="12" fill="currentColor">2 Understand design</text>
<text x="30" y="115" font-size="12" fill="currentColor">principles and concepts</text>
<text x="18" y="140" font-size="12" fill="currentColor">3 Pick a suitable language</text>
<text x="18" y="165" font-size="12" fill="currentColor">4 Pick a programming</text>
<text x="30" y="180" font-size="12" fill="currentColor">environment with tools</text>
<text x="18" y="205" font-size="12" fill="currentColor">5 Create the unit tests</text>
<text x="30" y="220" font-size="12" fill="currentColor">to apply when done</text>
<rect x="228" y="8" width="205" height="255" rx="10" class="s-green f-green" stroke-width="2"/>
<text x="330" y="30" text-anchor="middle" font-size="14" font-weight="bold" class="t-green">CODING</text>
<text x="330" y="47" text-anchor="middle" font-size="11" class="t-mute">as you write code</text>
<text x="238" y="75" font-size="12" fill="currentColor">6 Structured programming</text>
<text x="250" y="90" font-size="12" fill="currentColor">constrains algorithms</text>
<text x="238" y="115" font-size="12" fill="currentColor">7 Consider pair</text>
<text x="250" y="130" font-size="12" fill="currentColor">programming</text>
<text x="238" y="155" font-size="12" fill="currentColor">8 Choose data structures</text>
<text x="250" y="170" font-size="12" fill="currentColor">that meet the design</text>
<text x="238" y="195" font-size="12" fill="currentColor">9 Interfaces consistent</text>
<text x="250" y="210" font-size="12" fill="currentColor">with the architecture</text>
<rect x="448" y="8" width="205" height="255" rx="10" class="s-amber f-amber" stroke-width="2"/>
<text x="550" y="30" text-anchor="middle" font-size="14" font-weight="bold" class="t-amber">VALIDATION</text>
<text x="550" y="47" text-anchor="middle" font-size="11" class="t-mute">after the first coding pass</text>
<text x="458" y="75" font-size="12" fill="currentColor">10 Code walkthrough</text>
<text x="470" y="90" font-size="12" fill="currentColor">when appropriate</text>
<text x="458" y="115" font-size="12" fill="currentColor">11 Perform unit tests,</text>
<text x="470" y="130" font-size="12" fill="currentColor">correct the errors</text>
<text x="458" y="155" font-size="12" fill="currentColor">12 Refactor the code to</text>
<text x="470" y="170" font-size="12" fill="currentColor">improve its quality</text>
<line x1="213" y1="245" x2="226" y2="245" class="s-gray" stroke-width="2" marker-end="url(#a21)"/>
<line x1="433" y1="245" x2="446" y2="245" class="s-gray" stroke-width="2" marker-end="url(#a21)"/>
</svg>

<div class="box def"><p class="t">The twelve principles (Module 2_2, Pressman 6.2.4)</p>
<p><b>Preparation principles</b> (before you write one line of code, be sure you):</p>
<ol>
<li>Understand the problem you are trying to solve.</li>
<li>Understand basic design principles and concepts.</li>
<li>Pick a programming language that meets the needs of the software to be built and the environment in which it will operate.</li>
<li>Select a programming environment that provides tools that will make your work easier.</li>
<li>Create a set of unit tests that will be applied once the component you code is completed.</li>
</ol>
<p><b>Coding principles</b> (as you begin writing code, be sure you):</p>
<ol start="6">
<li>Constrain your algorithms by following structured programming practice.</li>
<li>Consider the use of pair programming.</li>
<li>Select data structures that will meet the needs of the design.</li>
<li>Understand the software architecture and create interfaces that are consistent with it.</li>
</ol>
<p><b>Validation principles</b> (after you have completed your first coding pass, be sure you):</p>
<ol start="10">
<li>Conduct a code walkthrough when appropriate.</li>
<li>Perform unit tests and correct errors you have uncovered.</li>
<li>Refactor the code to improve its quality.</li>
</ol></div>

<div class="box tip"><p class="t">Exam tip: the 5-4-3 split</p>
<p>Preparation has <b>5</b>, coding has <b>4</b>, validation has <b>3</b>. Note that writing the unit tests is a <i>preparation</i> principle (principle 5, test-first thinking), while <i>running</i> them is a validation principle (11). Examiners like that distinction.</p></div>

<h2>3. Key ideas behind the principles</h2>
<h3>Structured programming (principle 6)</h3>
<p>Any algorithm can be written with only three control constructs: <span class="tag blue">sequence</span> <span class="tag green">selection (if / switch)</span> <span class="tag purple">repetition (while / for)</span>. Each construct has <b>one entry and one exit</b>, so the code reads top to bottom. Unrestricted <b>GOTO</b> jumps break this and create "spaghetti code".</p>
<svg viewBox="0 0 620 230" class="fig" role="img" aria-label="Three structured constructs as flowcharts: sequence of two boxes, selection with a diamond and two branches joining, repetition with a diamond looping back">
<defs><marker id="a22" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<text x="90" y="18" text-anchor="middle" font-size="13" font-weight="bold" class="t-blue">Sequence</text>
<line x1="90" y1="25" x2="90" y2="45" class="s-gray" marker-end="url(#a22)"/>
<rect x="40" y="47" width="100" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="90" y="69" text-anchor="middle" font-size="12" fill="currentColor">statement 1</text>
<line x1="90" y1="81" x2="90" y2="105" class="s-gray" marker-end="url(#a22)"/>
<rect x="40" y="107" width="100" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="90" y="129" text-anchor="middle" font-size="12" fill="currentColor">statement 2</text>
<line x1="90" y1="141" x2="90" y2="170" class="s-gray" marker-end="url(#a22)"/>
<text x="90" y="190" text-anchor="middle" font-size="11" class="t-mute">one entry, one exit</text>
<text x="310" y="18" text-anchor="middle" font-size="13" font-weight="bold" class="t-green">Selection</text>
<line x1="310" y1="25" x2="310" y2="42" class="s-gray" marker-end="url(#a22)"/>
<polygon points="310,44 350,70 310,96 270,70" class="s-green f-green" stroke-width="2"/><text x="310" y="74" text-anchor="middle" font-size="12" fill="currentColor">cond?</text>
<line x1="270" y1="70" x2="235" y2="70" class="s-gray"/><line x1="235" y1="70" x2="235" y2="113" class="s-gray" marker-end="url(#a22)"/>
<line x1="350" y1="70" x2="385" y2="70" class="s-gray"/><line x1="385" y1="70" x2="385" y2="113" class="s-gray" marker-end="url(#a22)"/>
<text x="250" y="63" font-size="11" class="t-green">T</text><text x="362" y="63" font-size="11" class="t-red">F</text>
<rect x="195" y="115" width="80" height="30" rx="5" class="s-green f-bg"/><text x="235" y="135" text-anchor="middle" font-size="12" fill="currentColor">then</text>
<rect x="345" y="115" width="80" height="30" rx="5" class="s-green f-bg"/><text x="385" y="135" text-anchor="middle" font-size="12" fill="currentColor">else</text>
<line x1="235" y1="145" x2="235" y2="165" class="s-gray"/><line x1="385" y1="145" x2="385" y2="165" class="s-gray"/><line x1="235" y1="165" x2="385" y2="165" class="s-gray"/>
<line x1="310" y1="165" x2="310" y2="190" class="s-gray" marker-end="url(#a22)"/>
<text x="520" y="18" text-anchor="middle" font-size="13" font-weight="bold" class="t-purple">Repetition</text>
<line x1="520" y1="25" x2="520" y2="42" class="s-gray" marker-end="url(#a22)"/>
<polygon points="520,44 560,70 520,96 480,70" class="s-purple f-purple" stroke-width="2"/><text x="520" y="74" text-anchor="middle" font-size="12" fill="currentColor">cond?</text>
<line x1="520" y1="96" x2="520" y2="113" class="s-gray" marker-end="url(#a22)"/><text x="527" y="108" font-size="11" class="t-green">T</text>
<rect x="480" y="115" width="80" height="30" rx="5" class="s-purple f-bg"/><text x="520" y="135" text-anchor="middle" font-size="12" fill="currentColor">body</text>
<line x1="480" y1="130" x2="455" y2="130" class="s-gray"/><line x1="455" y1="130" x2="455" y2="35" class="s-gray"/><line x1="455" y1="35" x2="518" y2="35" class="s-gray" marker-end="url(#a22)"/>
<line x1="560" y1="70" x2="595" y2="70" class="s-gray"/><line x1="595" y1="70" x2="595" y2="190" class="s-gray" marker-end="url(#a22)"/><text x="575" y="63" font-size="11" class="t-red">F</text>
</svg>

<h3>Pair programming (principle 7)</h3>
<p>Two people at one workstation: the <b>driver</b> types, the <b>navigator</b> reviews each line as it is written and thinks ahead. It gives real-time code review, spreads knowledge, and catches errors early (it comes from Extreme Programming, Module 1).</p>

<h3>Code walkthrough (principle 10) and refactoring (principle 12)</h3>
<div class="cards">
<div class="card2 teal"><b>Code walkthrough</b>A small team reads the code together, the author explains it line by line, others look for errors, standard violations and unclear logic. It finds defects before testing does.</div>
<div class="card2 pink"><b>Refactoring</b>Changing the internal structure of code to improve its quality (readability, simplicity, removal of duplication) <b>without changing its external behaviour</b>. Re-run the unit tests after each refactoring step.</div>
</div>

<h3>Coding standards and guidelines (used in CAT answers)</h3>
<div class="tw"><table>
<tr><th class="l">Guideline</th><th class="l">Bad</th><th class="l">Good</th></tr>
<tr><td class="l">Meaningful names</td><td class="l r">a, b, c1, x2</td><td class="l g">principal, annualRate, isPremium</td></tr>
<tr><td class="l">Constants in capitals, not magic numbers</td><td class="l r">x*0.075</td><td class="l g">PREMIUM_RATE = 0.075</td></tr>
<tr><td class="l">Small functions, one job each</td><td class="l r">2000-line main()</td><td class="l g">calculateBaseInterest(), applyBonus()</td></tr>
<tr><td class="l">Avoid GOTO</td><td class="l r">goto L10;</td><td class="l g">if / while / function calls</td></tr>
<tr><td class="l">Avoid global variables</td><td class="l r">int total; used everywhere</td><td class="l g">pass parameters, return values</td></tr>
<tr><td class="l">Consistent indentation, comments explain why</td><td class="l r">no comments, mixed indentation</td><td class="l g">/* bonus applies only to loans over 5 years */</td></tr>
<tr><td class="l">Handle errors</td><td class="l r">crash on bad input</td><td class="l g">validate input, report errors</td></tr>
</table></div>

<h3>Before and after: a tiny refactoring</h3>
<pre><code>/* BEFORE: legacy style */
float f(float a, float b, int c1) {
    float x2;
    if (c1 == 1) goto L1;
    x2 = a * b * 0.07;
    goto L2;
L1: x2 = a * b * 0.075;
L2: return x2;
}

/* AFTER: structured, named, no magic numbers */
#define BASE_RATE    0.07f
#define PREMIUM_RATE 0.075f

float annualInterest(float principal, float years, int isPremium) {
    float rate = isPremium ? PREMIUM_RATE : BASE_RATE;
    return principal * years * rate;
}
</code></pre>
<p>Behaviour is identical (same results for every input), so this is a true refactoring. Check: principal 1000, years 2, not premium: $1000 \times 2 \times 0.07 = 140$ both before and after.</p>

<h2>4. Testing principles (Glen Myers)</h2>
<div class="box formula"><p class="t">Myers' three testing objectives</p>
<ol>
<li><b>Testing is a process of executing a program with the intent of finding an error.</b></li>
<li><b>A good test case</b> is one that has a high probability of finding an as-yet-undiscovered error.</li>
<li><b>A successful test</b> is one that uncovers an as-yet-undiscovered error.</li>
</ol>
<p>And: <b>testing cannot show the absence of errors and defects; it can only show that they are present.</b></p></div>
<p>This is the opposite of the everyday view ("a successful test is one that passes"). Secondary benefits: testing shows that functions appear to work as specified, that behaviour and performance requirements appear met, and the data collected indicate reliability and some indication of quality.</p>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>"A successful test is one that finds no errors." Wrong by Myers: a successful test <b>uncovers</b> an undiscovered error.</li>
<li>"Testing proves the program is correct." Testing only shows the <b>presence</b> of defects.</li>
<li>Putting "create unit tests" under validation. Creating them is <b>preparation (P5)</b>; performing them is <b>validation (P11)</b>.</li>
<li>Calling any code change "refactoring". Refactoring must <b>not</b> change external behaviour; adding a feature is not refactoring.</li>
</ul></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Classify each activity as a preparation, coding or validation principle: (a) choosing Python because the team needs fast data-analysis libraries; (b) two students coding the timetable module together; (c) a senior reading through your code with you; (d) writing test cases for the GPA function before coding it; (e) renaming variables after the code passes tests.</p>
<p class="sol">Solution</p>
<ol><li>(a) picking a language for the needs and environment: preparation, P3.</li><li>(b) pair programming: coding, P7.</li><li>(c) code walkthrough: validation, P10.</li><li>(d) creating unit tests before coding: preparation, P5.</li><li>(e) improving quality without changing behaviour: validation, P12 (refactoring).</li></ol>
<p class="ans">Answer: (a) prep, (b) coding, (c) validation, (d) prep, (e) validation.</p></div>

<div class="wex"><p class="lab">Worked example 2 (CAT-style, legacy banking module)</p>
<p class="q">A 2000-line loan-interest module uses GOTO statements and variable names a, b, c1, x2, with no structure. (a) Identify three coding issues. (b) Give a step-by-step refactoring plan.</p>
<p class="sol">Solution</p>
<ol><li>Issue 1, no modularisation: one monolithic block breaks structured programming (P6) and functional independence; it is hard to understand, debug or change.</li><li>Issue 2, GOTO: unstructured control flow, non-linear and hard to trace; violates P6 and coding guidelines.</li><li>Issue 3, meaningless names: violates naming standards; code is unreadable and maintenance errors are likely.</li><li>Plan step 1: write unit tests that capture current behaviour (P5/P11), so refactoring can be checked.</li><li>Step 2: split into functions, e.g. getCustomerType(), calculateBaseInterest(), applyPremiumBonus(), calculateFinalInterest() (stepwise refinement).</li><li>Step 3: replace GOTOs with if-else, loops and function calls.</li><li>Step 4: rename variables (principal, annualRate) and turn magic numbers into named constants (PREMIUM_BONUS_RATE).</li><li>Step 5: code walkthrough (P10), re-run unit tests after every step (P11), refactor further (P12).</li></ol>
<p class="ans">Answer: issues are monolithic structure, GOTO, poor naming; fix by test-protected, stepwise refactoring into small, well-named structured functions.</p></div>
<div class="box exam"><p class="t">Asked in CSI1007 CAT-2 B1, Winter 2025-26 (Q3)</p><p>The legacy loan-interest module question above is from the related course's CAT-2 (6 + 4 marks).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A tester runs 50 test cases on a marks-calculator and all pass. The manager says "testing was successful, the program has no bugs". Comment using Myers' principles.</p>
<p class="sol">Solution</p>
<ol><li>By Myers, a successful test is one that <b>uncovers</b> an undiscovered error, so 50 passing tests were, in that sense, not "successful" at finding errors.</li><li>Testing cannot show absence of defects; the tests may simply be weak (e.g. no boundary values such as 0, 100, negative marks).</li><li>Improve: design test cases with a high probability of finding errors (boundary values, invalid inputs, equivalence classes).</li></ol>
<p class="ans">Answer: the claim is wrong; passing tests do not prove there are no bugs.</p></div>

<h3>Step through a refactoring session</h3>
<div class="steps">
<div class="st"><b>Step 1, protect behaviour.</b> Write unit tests: interest(1000, 2, normal) must be 140; interest(1000, 2, premium) must be 150. Run them on the legacy code: they pass.</div>
<div class="st"><b>Step 2, rename.</b> a to principal, b to years, c1 to isPremium, x2 to interest. Re-run tests: pass.</div>
<div class="st"><b>Step 3, remove magic numbers.</b> 0.07 becomes BASE_RATE, 0.075 becomes PREMIUM_RATE. Re-run tests: pass.</div>
<div class="st"><b>Step 4, remove GOTO.</b> Replace the jumps with a conditional expression choosing the rate. Re-run tests: pass.</div>
<div class="st"><b>Step 5, review.</b> Code walkthrough with a teammate (P10). Behaviour unchanged, readability far better. That is refactoring (P12).</div>
</div>
<details class="ans"><summary>Check: premium value</summary><p>$1000 \times 2 \times 0.075 = 150$, so the premium test expects 150.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Preparation principles (5)</div><div class="bk">Understand problem; understand design; pick language; pick environment; create unit tests</div></div>
<div class="flip"><div class="fr">Coding principles (4)</div><div class="bk">Structured programming; pair programming; suitable data structures; interfaces consistent with architecture</div></div>
<div class="flip"><div class="fr">Validation principles (3)</div><div class="bk">Code walkthrough; perform unit tests and fix; refactor</div></div>
<div class="flip"><div class="fr">Three structured constructs</div><div class="bk">Sequence, selection, repetition (one entry, one exit)</div></div>
<div class="flip"><div class="fr">Refactoring</div><div class="bk">Improve internal structure without changing external behaviour</div></div>
<div class="flip"><div class="fr">Successful test (Myers)</div><div class="bk">One that uncovers an as-yet-undiscovered error</div></div>
<div class="flip"><div class="fr">Good test case</div><div class="bk">High probability of finding an as-yet-undiscovered error</div></div>
<div class="flip"><div class="fr">Testing can show...</div><div class="bk">Presence of defects, never their absence</div></div>
<div class="flip"><div class="fr">Three ways of coding today</div><div class="bk">Hand-written source; generated from design representation; 4GL executable (e.g. Unreal Blueprints)</div></div>
</div>
`,
  quiz: [
    {q: "How many principles are in the preparation group?", o: ["3", "4", "5", "6"], a: 2, w: "Preparation has principles 1 to 5; coding 6 to 9; validation 10 to 12."},
    {q: "'Create a set of unit tests that will be applied once the component is completed' is a:", o: ["preparation principle", "coding principle", "validation principle", "testing objective"], a: 0, w: "It is principle 5, done before writing code."},
    {q: "Which is a coding principle (used while writing code)?", o: ["Conduct a code walkthrough", "Consider the use of pair programming", "Understand the problem", "Refactor the code"], a: 1, w: "Pair programming is principle 7 in the coding group; walkthrough and refactoring are validation, understanding the problem is preparation."},
    {q: "Structured programming constrains algorithms to which constructs?", o: ["sequence, selection, repetition", "GOTO, labels, jumps", "classes, objects, inheritance", "input, output, storage"], a: 0, w: "Any algorithm can be built from sequence, selection and repetition, each with one entry and one exit."},
    {q: "Refactoring changes:", o: ["external behaviour only", "internal structure without changing external behaviour", "the requirements", "the programming language"], a: 1, w: "Refactoring improves quality of the code's internal structure while keeping behaviour the same."},
    {q: "According to Myers, a successful test is one that:", o: ["passes", "finds no errors", "uncovers an as-yet-undiscovered error", "runs fastest"], a: 2, w: "Myers' third objective: success means finding a new error."},
    {q: "Testing can show:", o: ["the absence of defects", "the presence of defects", "that the software is perfect", "that requirements are complete"], a: 1, w: "Testing cannot show absence of errors; it can show only that errors are present."},
    {q: "Which is the best fix for the variable names a, b, c1, x2 in a loan module?", o: ["Add comments next to each", "Rename to principal, annualRate, isPremium, interest", "Make them global", "Use shorter names"], a: 1, w: "Coding standards require meaningful, understandable names."},
    {q: "Unreal 4 Blueprints is given as an example of:", o: ["hand-written source code", "automatic generation of executable code using a 4GL", "pair programming", "unit testing"], a: 1, w: "The slide lists it as a fourth-generation language that generates executable code."},
    {q: "In pair programming, the person who reviews each line as it is typed is the:", o: ["driver", "navigator", "scrum master", "tester"], a: 1, w: "The driver types; the navigator reviews and thinks ahead."},
    {q: "Spot the error: 'Performing unit tests is a preparation principle.'", o: ["Correct", "Wrong: performing unit tests is validation (P11); creating them is preparation (P5)", "Wrong: it is a coding principle", "Wrong: unit tests are not in the list"], a: 1, w: "Creating tests is P5 (preparation); performing them and fixing errors is P11 (validation)."},
    {q: "'Select data structures that will meet the needs of the design' belongs to:", o: ["preparation", "coding", "validation", "testing"], a: 1, w: "It is principle 8, in the coding group."},
    {q: "Why should GOTO be avoided?", o: ["It is slower", "It makes control flow non-linear and hard to trace", "Compilers reject it", "It uses more memory"], a: 1, w: "GOTO breaks the one-entry-one-exit structure and creates spaghetti code."},
    {q: "Which pair is correctly matched?", o: ["Code walkthrough: preparation", "Pick a programming environment: validation", "Interfaces consistent with architecture: coding", "Understand the problem: coding"], a: 2, w: "Principle 9 (interfaces consistent with the architecture) is in the coding group."},
    {q: "A good test case is one that:", o: ["always passes", "has a high probability of finding an as-yet-undiscovered error", "tests only valid inputs", "is written after release"], a: 1, w: "Myers' second objective."}
  ],
  exam: [
    {q: "Explain the coding principles under the headings preparation, coding and validation. (10 marks)", m: 10, ans: String.raw`<p><b>Marking:</b> preparation 4, coding 3.5, validation 2.5.</p>
<p><b>Preparation (before you write one line of code):</b></p>
<ol><li>Understand the problem you are trying to solve (otherwise you code the wrong thing).</li><li>Understand basic design principles and concepts (so code realises the design).</li><li>Pick a language that meets the needs of the software and its operating environment (e.g. C for embedded, Python for data analysis).</li><li>Select a programming environment with tools that make work easier (IDE, debugger, version control).</li><li>Create unit tests that will be applied once the component is complete (test-first thinking).</li></ol>
<p><b>Coding (as you write):</b></p>
<ol start="6"><li>Constrain algorithms using structured programming: sequence, selection, repetition; no GOTO.</li><li>Consider pair programming: driver and navigator, continuous review.</li><li>Select data structures that meet the design's needs.</li><li>Understand the architecture and create interfaces consistent with it.</li></ol>
<p><b>Validation (after the first coding pass):</b></p>
<ol start="10"><li>Conduct a code walkthrough where appropriate.</li><li>Perform unit tests and correct the errors uncovered.</li><li>Refactor the code to improve quality without changing behaviour.</li></ol>`},
    {q: "As lead developer, you review a 2000-line legacy loan-interest module that uses GOTO statements, unclear variable names (a, b, c1, x2) and lacks structure. (a) Identify and explain three major coding issues with reference to structured coding and coding standards. (b) Propose a step-by-step plan to refactor the module and explain how it improves maintainability. (6 + 4 marks)", m: 10, ans: String.raw`<div class="box exam"><p class="t">Asked in CSI1007 CAT-2 B1, Winter 2025-26 (Q3)</p></div>
<p><b>(a) Issues (2 marks each)</b></p>
<ol><li><b>No modularisation:</b> one 2000-line block. Structured programming divides a program into small functions, each with one purpose. Here the flow cannot be remembered, errors cannot be isolated, and changes are risky.</li>
<li><b>GOTO statements:</b> coding guidelines say avoid GOTO. Jumps make control flow non-linear (spaghetti), break one-entry-one-exit constructs and make tracing and testing hard.</li>
<li><b>Poor naming:</b> a, b, c1, x2 violate naming standards. Code is unreadable; a maintainer cannot tell a rate from a principal, so maintenance errors are likely.</li></ol>
<p><b>(b) Plan (4 marks)</b></p>
<ol><li>Write unit tests that capture current results before touching code.</li><li><b>Modularise</b> top-down: getCustomerType(id), calculateBaseInterest(principal, rate, years), applyPremiumBonus(interest, type), calculateFinalInterest(...).</li><li><b>Replace GOTO</b> with if-else, loops and function calls.</li><li><b>Rename</b> variables meaningfully (annualRate, isPremiumCustomer) and make constants named (PREMIUM_BONUS_RATE).</li><li>Code walkthrough, re-run tests after each step, refactor further.</li></ol>
<p><b>Improvement:</b> each function is small and testable, errors are isolated to one function, and a new rule (e.g. a "Gold" customer type) is added in one place.</p>`},
    {q: "State Glen Myers' testing objectives. Why do they 'move counter to the commonly held view'? (5 marks)", m: 5, ans: String.raw`<ol><li>Testing is a process of executing a program with the intent of finding an error. (1)</li><li>A good test case has a high probability of finding an as-yet-undiscovered error. (1)</li><li>A successful test uncovers an as-yet-undiscovered error. (1)</li></ol>
<p><b>Counter to common view (2):</b> developers usually feel a test is successful when no error appears. Myers says the aim is to break the program: tests should be designed to systematically uncover different classes of errors with minimum time and effort. Also, testing cannot show absence of defects, only their presence; secondary benefits are evidence that functions, behaviour and performance appear to meet requirements, and data that indicate reliability.</p>`},
    {q: "What is refactoring? Give a small code example showing code before and after refactoring and explain why behaviour is unchanged. (5 marks)", m: 5, ans: String.raw`<p><b>Definition (1):</b> refactoring is changing the internal structure of code to improve its quality (readability, simplicity, no duplication) without changing its external behaviour (validation principle 12).</p>
<p><b>Example (3):</b></p>
<pre><code>/* before */
int t(int m[], int n){int s=0,i=0;L: if(i&gt;=n) goto E; s=s+m[i]; i++; goto L; E: return s;}
/* after */
int totalMarks(const int marks[], int count) {
    int sum = 0;
    for (int i = 0; i &lt; count; i++) sum += marks[i];
    return sum;
}</code></pre>
<p><b>Why same behaviour (1):</b> both add marks[0] to marks[n-1] and return the sum; for {40, 35, 25} both return 100. Only names and control structure changed. Unit tests run before and after prove it.</p>`},
    {q: "Differentiate between a code walkthrough and pair programming. Where does each fit in the coding principles? (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Aspect</th><th class="l">Pair programming</th><th class="l">Code walkthrough</th></tr>
<tr><td class="l">Group</td><td class="l">Coding principle 7 (while writing)</td><td class="l">Validation principle 10 (after first pass)</td></tr>
<tr><td class="l">People</td><td class="l">Two: driver and navigator at one workstation</td><td class="l">Author plus a small review team</td></tr>
<tr><td class="l">Timing</td><td class="l">Continuous, line by line</td><td class="l">A scheduled meeting on finished code</td></tr>
<tr><td class="l">Benefit</td><td class="l">Real-time review, shared knowledge</td><td class="l">Finds logic errors and standard violations before testing</td></tr></table></div>
<p>Both are forms of review; together they catch errors early, when they are cheapest to fix.</p>`},
    {q: "A student team writes the marks-processing module of a college ERP. Their manager says: 'Just start typing; we will test at the end.' Using the preparation principles, explain what the team should do before coding, with an example for each. (5 marks)", m: 5, ans: String.raw`<ol><li><b>Understand the problem:</b> clarify rules, e.g. grade boundaries, how absent students are marked, rounding of CGPA.</li><li><b>Understand design principles:</b> follow the module design: a GradeCalculator component separate from storage and UI.</li><li><b>Pick a language</b> that fits the ERP's environment, e.g. Java because the rest of the ERP is Java.</li><li><b>Pick a programming environment:</b> IDE with debugger, linting, Git.</li><li><b>Create unit tests first:</b> e.g. marks 90 gives grade S, 89 gives A, negative marks rejected.</li></ol>
<p>Testing "only at the end" ignores principle 5 and makes errors expensive to find.</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm2-3',
  mod: 2,
  title: 'Modeling principles: requirements models, design models and agile modeling',
  min: 30,
  html: String.raw`
<p class="lead">Engineers build models to understand something before building it. A software model cannot be a small 3D copy, so it must show the <b>information</b> the software transforms, the <b>functions and architecture</b> that do the transforming, the <b>features</b> users want and the <b>behaviour</b> while it runs. Module 2_3 (Pressman 6.2.3) gives two kinds of model and Ambler and Jeffries' <b>ten modeling principles</b>.</p>

<h2>1. Two classes of model</h2>
<svg viewBox="0 0 640 250" class="fig" role="img" aria-label="Requirements (analysis) model with three domains: information, functional, behavioural, feeding a design model with three parts: architecture, user interface, component-level detail">
<defs><marker id="a31" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-acc"/></marker></defs>
<rect x="10" y="10" width="270" height="230" rx="12" class="s-blue f-blue" stroke-width="2"/>
<text x="145" y="34" text-anchor="middle" font-size="14" font-weight="bold" class="t-blue">Requirements (analysis) model</text>
<text x="145" y="52" text-anchor="middle" font-size="11" class="t-mute">customer's viewpoint: WHAT</text>
<rect x="30" y="68" width="230" height="44" rx="8" class="s-teal f-teal"/><text x="145" y="88" text-anchor="middle" font-size="13" class="t-teal">Information domain</text><text x="145" y="104" text-anchor="middle" font-size="11" fill="currentColor">data in, out, stored</text>
<rect x="30" y="120" width="230" height="44" rx="8" class="s-green f-green"/><text x="145" y="140" text-anchor="middle" font-size="13" class="t-green">Functional domain</text><text x="145" y="156" text-anchor="middle" font-size="11" fill="currentColor">what the software does</text>
<rect x="30" y="172" width="230" height="44" rx="8" class="s-amber f-amber"/><text x="145" y="192" text-anchor="middle" font-size="13" class="t-amber">Behavioural domain</text><text x="145" y="208" text-anchor="middle" font-size="11" fill="currentColor">reaction to events</text>
<line x1="285" y1="125" x2="352" y2="125" class="s-acc" stroke-width="3" marker-end="url(#a31)"/>
<text x="318" y="115" text-anchor="middle" font-size="11" class="t-acc">refine</text>
<rect x="360" y="10" width="270" height="230" rx="12" class="s-purple f-purple" stroke-width="2"/>
<text x="495" y="34" text-anchor="middle" font-size="14" font-weight="bold" class="t-purple">Design model</text>
<text x="495" y="52" text-anchor="middle" font-size="11" class="t-mute">technical viewpoint: HOW</text>
<rect x="380" y="68" width="230" height="44" rx="8" class="s-purple f-bg"/><text x="495" y="95" text-anchor="middle" font-size="13" fill="currentColor">Architecture</text>
<rect x="380" y="120" width="230" height="44" rx="8" class="s-purple f-bg"/><text x="495" y="147" text-anchor="middle" font-size="13" fill="currentColor">User interface</text>
<rect x="380" y="172" width="230" height="44" rx="8" class="s-purple f-bg"/><text x="495" y="199" text-anchor="middle" font-size="13" fill="currentColor">Component-level detail</text>
</svg>

<div class="cards">
<div class="card2 blue"><b>Requirements models (analysis models)</b>Represent customer requirements by depicting the software in three domains: <b>information</b>, <b>functional</b> and <b>behavioural</b>. Built first, at a high level of abstraction (the customer's view).</div>
<div class="card2 purple"><b>Design models</b>Represent characteristics that help practitioners construct the software effectively: the <b>architecture</b>, the <b>user interface</b> and <b>component-level detail</b>. Built later, at a more technical level.</div>
</div>

<h2>2. Modeling in an agile process</h2>
<p>Pressman's Figure 6.4 shows that even agile teams model: a little before each increment, just enough to guide code, then the model is updated from feedback. Here is that idea as a loop:</p>
<svg viewBox="0 0 640 200" class="fig" role="img" aria-label="Agile modeling loop: user stories, a simple model, code and test, feedback, update the model, then back to user stories">
<defs><marker id="a32" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<rect x="15" y="70" width="110" height="50" rx="25" class="s-blue f-blue" stroke-width="2"/><text x="70" y="100" text-anchor="middle" font-size="12" fill="currentColor">User stories</text>
<rect x="150" y="70" width="110" height="50" rx="25" class="s-teal f-teal" stroke-width="2"/><text x="205" y="92" text-anchor="middle" font-size="12" fill="currentColor">Just-enough</text><text x="205" y="107" text-anchor="middle" font-size="12" fill="currentColor">model</text>
<rect x="285" y="70" width="110" height="50" rx="25" class="s-green f-green" stroke-width="2"/><text x="340" y="92" text-anchor="middle" font-size="12" fill="currentColor">Code + test</text><text x="340" y="107" text-anchor="middle" font-size="12" fill="currentColor">increment</text>
<rect x="420" y="70" width="100" height="50" rx="25" class="s-amber f-amber" stroke-width="2"/><text x="470" y="100" text-anchor="middle" font-size="12" fill="currentColor">Feedback</text>
<rect x="540" y="70" width="90" height="50" rx="25" class="s-purple f-purple" stroke-width="2"/><text x="585" y="92" text-anchor="middle" font-size="12" fill="currentColor">Update</text><text x="585" y="107" text-anchor="middle" font-size="12" fill="currentColor">model</text>
<line x1="125" y1="95" x2="148" y2="95" class="s-gray" stroke-width="2" marker-end="url(#a32)"/>
<line x1="260" y1="95" x2="283" y2="95" class="s-gray" stroke-width="2" marker-end="url(#a32)"/>
<line x1="395" y1="95" x2="418" y2="95" class="s-gray" stroke-width="2" marker-end="url(#a32)"/>
<line x1="520" y1="95" x2="538" y2="95" class="s-gray" stroke-width="2" marker-end="url(#a32)"/>
<path d="M585 120 L585 170 L70 170 L70 123" fill="none" class="s-gray" stroke-width="2" marker-end="url(#a32)"/>
<text x="330" y="188" text-anchor="middle" font-size="11" class="t-mute">next increment: models stay small and current</text>
<text x="330" y="40" text-anchor="middle" font-size="12" class="t-acc">"The primary goal is to build software, not create models"</text>
</svg>

<h2>3. Ambler and Jeffries' ten modeling principles</h2>
<div class="box def"><p class="t">The ten principles (Module 2_3)</p>
<ol>
<li><b>The primary goal of the software team is to build software, not create models.</b> Models that speed delivery are worth it; models that slow the process or give little insight should be avoided.</li>
<li><b>Travel light: don't create more models than you need.</b> Every model must be kept up to date as things change, and every model takes time that could go to coding and testing.</li>
<li><b>Strive to produce the simplest model that will describe the problem or the software.</b> Don't overbuild. Simple models give simple software that is easier to integrate, test and maintain, and are easier for the team to critique.</li>
<li><b>Build models in a way that makes them amenable to change.</b> Assume they will change, but don't get sloppy: an incomplete requirements model leads to a design that misses functions.</li>
<li><b>Be able to state an explicit purpose for each model.</b> If you cannot justify why a model exists, don't spend time on it.</li>
<li><b>Adapt the models you develop to the system at hand.</b> A video game may need a different modeling technique from real-time embedded software for adaptive cruise control.</li>
<li><b>Try to build useful models, but forget about building perfect models.</b> There is a point of diminishing returns; iterating endlessly for perfection does not serve agility.</li>
<li><b>Don't become dogmatic about the syntax of the model.</b> If it communicates content successfully, representation is secondary; incorrect syntax can be forgiven.</li>
<li><b>If your instincts tell you a model isn't right even though it seems okay on paper, you probably have reason to be concerned.</b> Experienced engineers should trust their instincts and examine the model further or develop a different one.</li>
<li><b>Get feedback as soon as you can.</b> A model should stand on its own (assume you won't be there to explain it); every model should be reviewed by team members to correct mistakes, misinterpretations and omissions.</li>
</ol></div>

<div class="box tip"><p class="t">Memory hook: group the ten into four ideas</p>
<div class="tw"><table>
<tr><th class="l">Idea</th><th class="l">Principles</th></tr>
<tr><td class="l b">Software first, models only when they help</td><td class="l">1 build software, 2 travel light, 5 explicit purpose</td></tr>
<tr><td class="l g">Keep it simple and good enough</td><td class="l">3 simplest model, 7 useful not perfect, 8 syntax secondary</td></tr>
<tr><td class="l y">Fit and flexibility</td><td class="l">4 amenable to change, 6 adapt to the system</td></tr>
<tr><td class="l p">Check quality early</td><td class="l">9 trust instincts, 10 get feedback</td></tr>
</table></div></div>

<h3>Principle 7 in a picture: the point of diminishing returns</h3>
<svg viewBox="0 0 560 240" class="fig" role="img" aria-label="Value of a model against modeling effort: value rises quickly then flattens; after the point of diminishing returns extra effort adds little value">
<line x1="60" y1="200" x2="530" y2="200" stroke="currentColor"/><line x1="60" y1="200" x2="60" y2="20" stroke="currentColor"/>
<text x="295" y="230" text-anchor="middle" font-size="12" fill="currentColor">Effort spent on the model</text>
<text x="22" y="110" text-anchor="middle" font-size="12" fill="currentColor" transform="rotate(-90 22 110)">Value to the team</text>
<path d="M60 200 C 120 80, 200 60, 300 52 S 470 44, 525 42" fill="none" class="s-green" stroke-width="3"/>
<line x1="240" y1="200" x2="240" y2="60" class="s-amber" stroke-dasharray="5 4" stroke-width="2"/>
<circle cx="240" cy="62" r="6" class="d-amber"/>
<text x="248" y="90" font-size="12" class="t-amber">point of diminishing returns</text>
<rect x="250" y="120" width="270" height="56" rx="8" class="s-red f-red"/>
<text x="385" y="142" text-anchor="middle" font-size="12" class="t-red">"perfect model" zone: much effort,</text>
<text x="385" y="160" text-anchor="middle" font-size="12" class="t-red">little extra value, delays the software</text>
<text x="140" y="185" text-anchor="middle" font-size="12" class="t-green">useful model</text>
</svg>

<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">For a 3-week mini-project (a canteen token app), a team plans 14 UML diagrams before writing any code. Which modeling principles should they apply?</p>
<p class="sol">Solution</p>
<ol><li>Principle 1: the goal is software, not models; 14 diagrams for a 3-week project delays delivery.</li><li>Principle 2 (travel light): every diagram must be kept up to date; fewer models means less upkeep.</li><li>Principle 5: keep only models with an explicit purpose, e.g. a use case diagram (scope) and a class diagram (data); drop diagrams nobody will use.</li><li>Principle 3: draw the simplest version of each.</li></ol>
<p class="ans">Answer: cut to 2 or 3 purposeful, simple models (Principles 1, 2, 3, 5).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">During a review, a student is marked down for drawing an "include" arrow with the wrong arrowhead, though everyone understood the diagram. Which principle says this should not matter much, and what limits it?</p>
<p class="sol">Solution</p>
<ol><li>Principle 8: don't become dogmatic about the syntax; if the model communicates content successfully, representation is secondary.</li><li>Limit: the team should still try to use consistent notation, because the most important characteristic is communicating information for the next task.</li></ol>
<p class="ans">Answer: Principle 8, but consistent notation is still the goal. (Note: in a university exam diagram, correct UML syntax still earns marks.)</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A modeler of an adaptive cruise control system uses the same informal screen-flow sketches that worked for the team's last project, a mobile game. Comment.</p>
<p class="sol">Solution</p>
<ol><li>Principle 6: adapt models to the system at hand. Cruise control is real-time, embedded and safety-critical; timing and states matter more than screens.</li><li>Better choice: state diagrams, timing/sequence models and precise behavioural models; screen flows suit the game, not the controller.</li><li>Principle 9 also applies: if the model "feels wrong" for a safety system, investigate.</li></ol>
<p class="ans">Answer: wrong technique for the system type; adapt the notation (Principle 6).</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Mixing the two model classes: requirements models show <b>information, function, behaviour</b>; design models show <b>architecture, UI, components</b>.</li>
<li>Reading "travel light" as "make no models". It means make <b>only</b> the models that make construction easier and faster.</li>
<li>Reading principle 4 as "be sloppy because it will change anyway". The slide warns against exactly that.</li>
<li>Forgetting the authors: these modeling principles are from <b>Scott Ambler and Ron Jeffries</b> (agile modeling).</li>
</ul></div>

<div class="reveal"><button type="button" class="btn">Try it: which principle?</button><div hidden>
<p>"Assume you won't be there to explain the model. It should stand on its own." Answer: <b>Principle 10, get feedback as soon as you can</b>; a model that stands on its own can be reviewed by the team.</p>
</div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Requirements model domains</div><div class="bk">Information, functional, behavioural</div></div>
<div class="flip"><div class="fr">Design model parts</div><div class="bk">Architecture, user interface, component-level detail</div></div>
<div class="flip"><div class="fr">Travel light</div><div class="bk">Don't create more models than you need: each must be kept up to date</div></div>
<div class="flip"><div class="fr">Principle 5</div><div class="bk">State an explicit purpose for each model, or don't build it</div></div>
<div class="flip"><div class="fr">Principle 7</div><div class="bk">Useful, not perfect: beware diminishing returns</div></div>
<div class="flip"><div class="fr">Principle 8</div><div class="bk">Don't be dogmatic about syntax; communication matters most</div></div>
<div class="flip"><div class="fr">Principle 9</div><div class="bk">Trust your instincts if a model feels wrong</div></div>
<div class="flip"><div class="fr">Principle 10</div><div class="bk">Get feedback early; the model must stand on its own</div></div>
<div class="flip"><div class="fr">Who proposed them?</div><div class="bk">Scott Ambler and Ron Jeffries (agile modeling)</div></div>
</div>
`,
  quiz: [
    {q: "Requirements (analysis) models depict software in which three domains?", o: ["Architecture, UI, components", "Information, functional, behavioural", "Cost, schedule, risk", "Input, process, output"], a: 1, w: "Requirements models use the information, functional and behavioural domains."},
    {q: "Design models represent:", o: ["Information, functional, behavioural domains", "Architecture, user interface and component-level detail", "Only the database", "Only test cases"], a: 1, w: "Design models show architecture, UI and component-level detail."},
    {q: "The modeling principles in your slides were defined by:", o: ["Gamma et al.", "Ambler and Jeffries", "Glen Myers", "Barry Boehm"], a: 1, w: "Scott Ambler and Ron Jeffries proposed them for agile modeling."},
    {q: "'Travel light' means:", o: ["use laptops not desktops", "don't create more models than you need", "skip testing", "write no documents at all"], a: 1, w: "Every model must be maintained, so create only those that make construction easier and faster."},
    {q: "The primary goal of the software team, per principle 1, is to:", o: ["create complete models", "build software", "write documentation", "draw UML"], a: 1, w: "Models are worth creating only when they help deliver software."},
    {q: "Which principle warns of a 'point of diminishing returns'?", o: ["Principle 2", "Principle 5", "Principle 7", "Principle 10"], a: 2, w: "Principle 7: build useful models, forget about perfect ones."},
    {q: "'If it communicates content successfully, representation is secondary' is principle:", o: ["3", "6", "8", "9"], a: 2, w: "Principle 8: don't become dogmatic about the syntax of the model."},
    {q: "A video game and adaptive cruise control may need different modeling techniques. This illustrates:", o: ["Principle 4", "Principle 6", "Principle 9", "Principle 2"], a: 1, w: "Principle 6: adapt the models to the system at hand."},
    {q: "Principle 4 (models amenable to change) also warns that:", o: ["models should never change", "you must not get sloppy and leave the requirements model incomplete", "change makes models useless", "only the design model changes"], a: 1, w: "An incomplete requirements model leads to a design that misses functions."},
    {q: "'Assume you won't be there to explain the model' is part of:", o: ["Principle 10, get feedback as soon as you can", "Principle 1", "Principle 3", "Principle 7"], a: 0, w: "A model must stand on its own so team reviewers can give feedback."},
    {q: "Which is NOT a benefit of the simplest model (principle 3)?", o: ["Software easier to integrate", "Easier to test", "Easier for the team to critique", "Guarantees zero defects"], a: 3, w: "Simplicity helps integration, testing, maintenance and feedback, but nothing guarantees zero defects."},
    {q: "Models must work at different levels of abstraction: first the ____ viewpoint, later the technical level.", o: ["tester's", "customer's", "manager's", "compiler's"], a: 1, w: "Models first depict software from the customer's viewpoint, then at a technical level."},
    {q: "If you cannot justify why a model exists, principle 5 says you should:", o: ["make it anyway", "not spend time on it", "make it perfect", "send it to the customer"], a: 1, w: "Be able to state an explicit purpose for each model."},
    {q: "An experienced engineer feels a design model is doomed though it looks fine on paper. Principle 9 says:", o: ["ignore the feeling", "spend extra time examining it or develop a different model", "start coding immediately", "delete all models"], a: 1, w: "Trust your instincts; you probably have reason to be concerned."}
  ],
  exam: [
    {q: "State and explain the ten modeling principles. (10 marks)", m: 10, ans: String.raw`<p><b>Marking:</b> 1 mark each (statement plus one-line explanation).</p>
<ol>
<li><b>Build software, not models:</b> agility means delivering fast; only models that help are worth creating.</li>
<li><b>Travel light:</b> every model must be kept up to date and costs time; create only those that make construction easier and faster.</li>
<li><b>Simplest model:</b> don't overbuild; simple models give simple software that is easier to integrate, test and maintain, and are easier to critique.</li>
<li><b>Amenable to change:</b> assume models will change, but don't be sloppy; an incomplete requirements model leads to a design that misses functions.</li>
<li><b>Explicit purpose:</b> justify each model or don't build it.</li>
<li><b>Adapt to the system:</b> e.g. a video game needs different techniques from real-time cruise control software.</li>
<li><b>Useful, not perfect:</b> a point of diminishing returns exists; endless iteration for perfection hurts agility.</li>
<li><b>Not dogmatic about syntax:</b> communicating content matters more than perfect notation, though consistency is still desirable.</li>
<li><b>Trust instincts:</b> if a model feels wrong, examine it further or build another.</li>
<li><b>Get feedback early:</b> the model should stand on its own; reviews correct mistakes, misinterpretations and omissions.</li>
</ol>`},
    {q: "Differentiate between requirements models and design models, with an example of each for an online library system. (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Aspect</th><th class="l">Requirements (analysis) model</th><th class="l">Design model</th></tr>
<tr><td class="l">Purpose</td><td class="l">Represent customer requirements (what)</td><td class="l">Help practitioners construct the software (how)</td></tr>
<tr><td class="l">Content</td><td class="l">Information, functional and behavioural domains</td><td class="l">Architecture, user interface, component-level detail</td></tr>
<tr><td class="l">Viewpoint</td><td class="l">Customer, high abstraction</td><td class="l">Technical, lower abstraction</td></tr>
<tr><td class="l">Library example</td><td class="l">Use case "Borrow book"; class Book (title, ISBN); state diagram of a Loan (requested, issued, overdue, returned)</td><td class="l">3-tier architecture (web UI, LoanService, database); search screen layout; LoanService component with issue() and renew() interfaces</td></tr></table></div>`},
    {q: "Explain the principles 'travel light' and 'build useful models, not perfect models'. Why are they important in agile development? (5 marks)", m: 5, ans: String.raw`<ul>
<li><b>Travel light (2):</b> don't create more models than you need. Every model must be updated whenever requirements or design change; every new model takes time from coding and testing. So create only models that make construction easier and faster.</li>
<li><b>Useful, not perfect (2):</b> beyond a point, effort to make a model complete and internally consistent is not worth the benefit (diminishing returns). Endless iteration toward perfection delays the software.</li>
<li><b>Why in agile (1):</b> agile delivers working increments quickly and expects change; heavy, perfect models become outdated and slow the team.</li>
</ul>`},
    {q: "Case: A team building a drone flight-logging app (Android front end, cloud backend) has produced 20 UML diagrams in 4 weeks, nobody outside the team has seen them, some use custom symbols, and no code exists yet. As a reviewer, apply the modeling principles to critique and improve their approach. (10 marks)", m: 10, ans: String.raw`<p><b>Critique (6 marks):</b></p>
<ul>
<li><b>P1 build software:</b> 4 weeks with no code; modeling is delaying delivery.</li>
<li><b>P2 travel light:</b> 20 diagrams must all be kept current; most will go stale.</li>
<li><b>P5 explicit purpose:</b> ask of each diagram "why does it exist?"; drop those without a use.</li>
<li><b>P7 useful not perfect:</b> they are past the point of diminishing returns.</li>
<li><b>P8 syntax:</b> custom symbols are fine only if they communicate; since outsiders cannot read them, they fail.</li>
<li><b>P10 feedback:</b> nobody has reviewed the models; errors and omissions remain hidden.</li>
</ul>
<p><b>Improvement plan (4 marks):</b></p>
<ol><li>Keep 3 to 4 purposeful models: use case diagram (scope), class diagram (FlightLog, Drone, Pilot), sequence diagram for "upload log", deployment sketch (phone, cloud).</li><li>Simplify them (P3) and use standard UML.</li><li>Hold a review with users and testers this week (P10).</li><li>Start coding the first increment; update the models with each increment (P4, agile loop).</li></ol>`},
    {q: "Why do we create models in software engineering? How does a software model differ from a model of a physical thing? (5 marks)", m: 5, ans: String.raw`<ul>
<li><b>Why (2):</b> to gain a better understanding of the entity to be built before building it, and to communicate that understanding to the team and stakeholders.</li>
<li><b>Physical vs software (2):</b> for a building or plane we can make a smaller 3D model of the same form. Software has no physical form, so the model must represent the information software transforms, the architecture and functions that do the transformation, the features users want, and the behaviour during the transformation.</li>
<li><b>Levels (1):</b> models are made at different levels of abstraction: first the customer's viewpoint (requirements model), later a technical view (design model).</li>
</ul>`}
  ]
});
COURSE.lessons.push({
  id: 'm2-4',
  mod: 2,
  title: 'Design patterns: kinds, GoF categories, frameworks and the pattern template',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A design pattern is a proven, named solution to a problem that keeps coming back. Patterns save you from "reinventing the wheel, or worse, inventing a new wheel that is slightly out of round". Module 2_4 (Pressman 14.1) covers what a pattern is, kinds of patterns, the Gang-of-Four categories, frameworks and how a pattern is described.</p>

<h2>1. What is a design pattern?</h2>
<div class="box def"><p class="t">Definition (Alexander, quoted in your slides)</p>
<p>A design pattern is "<b>a three-part rule which expresses a relation between a certain context, a problem, and a solution</b>".</p>
<ul>
<li><b>Context:</b> the environment in which the problem resides, which tells you what solution might fit.</li>
<li><b>Problem:</b> what must be solved, shaped by a <b>system of forces</b> (requirements, limitations, constraints) that may even contradict each other.</li>
<li><b>Solution:</b> the approach that best satisfies the forces. Every solution has <b>consequences</b> that may become forces for other problems.</li>
</ul></div>

<svg viewBox="0 0 620 210" class="fig" role="img" aria-label="Three overlapping parts of a pattern: context, problem with forces, solution with consequences">
<circle cx="200" cy="100" r="85" class="s-blue f-blue" stroke-width="2" opacity="0.9"/>
<circle cx="310" cy="100" r="85" class="s-amber f-amber" stroke-width="2" opacity="0.9"/>
<circle cx="420" cy="100" r="85" class="s-green f-green" stroke-width="2" opacity="0.9"/>
<text x="165" y="95" text-anchor="middle" font-size="14" font-weight="bold" class="t-blue">Context</text>
<text x="165" y="113" text-anchor="middle" font-size="11" fill="currentColor">environment,</text>
<text x="165" y="127" text-anchor="middle" font-size="11" fill="currentColor">domain</text>
<text x="310" y="88" text-anchor="middle" font-size="14" font-weight="bold" class="t-amber">Problem</text>
<text x="310" y="106" text-anchor="middle" font-size="11" fill="currentColor">system of forces:</text>
<text x="310" y="120" text-anchor="middle" font-size="11" fill="currentColor">needs, limits,</text>
<text x="310" y="134" text-anchor="middle" font-size="11" fill="currentColor">constraints</text>
<text x="455" y="95" text-anchor="middle" font-size="14" font-weight="bold" class="t-green">Solution</text>
<text x="455" y="113" text-anchor="middle" font-size="11" fill="currentColor">+ consequences</text>
<text x="455" y="127" text-anchor="middle" font-size="11" fill="currentColor">(trade-offs)</text>
<text x="310" y="203" text-anchor="middle" font-size="12" class="t-acc">pattern = proven fit of a solution to a problem in a context</text>
</svg>

<h3>An effective design pattern (5 properties)</h3>
<ol>
<li>captures a <b>specific solution to a bounded problem</b>;</li>
<li>provides a solution that has been <b>proven in practice</b>;</li>
<li>identifies an approach that is <b>not obvious</b>;</li>
<li>identifies the <b>relationship(s)</b> between the design and other architectural elements;</li>
<li>is <b>elegant</b> in its approach and its utility.</li>
</ol>

<h3>Generative vs nongenerative patterns</h3>
<div class="cards">
<div class="card2 amber"><b>Nongenerative</b>Describes a context and a problem but gives no clear-cut solution. Slide example: <b>RubberNecking</b>, drivers slowing to look at an accident on the opposite side of a highway, which predictably causes a traffic jam. It only describes a phenomenon.</div>
<div class="card2 green"><b>Generative</b>Describes an important, repeatable aspect of a system <b>and provides a way to build it</b> within the forces of a context. Applying several generative patterns one after another "unfolds a larger solution" (generativity). Software design patterns aim to be generative.</div>
</div>

<h2>2. Kinds of patterns (by level of abstraction)</h2>
<div class="tw"><table>
<tr><th class="l">Kind</th><th class="l">Addresses</th><th class="l">Example</th></tr>
<tr><td class="l b">Architectural patterns</td><td class="l">Broad design problems solved with a structural approach</td><td class="l">Layered, MVC, client-server</td></tr>
<tr><td class="l g">Data patterns</td><td class="l">Recurring data-oriented problems and data-modelling solutions</td><td class="l">Master-detail, audit trail tables</td></tr>
<tr><td class="l p">Component patterns (design patterns)</td><td class="l">Subsystems and components, how they communicate, their placement in the architecture</td><td class="l">Observer, Adapter</td></tr>
<tr><td class="l y">Interface design patterns</td><td class="l">Common user-interface problems, forces include end-user characteristics</td><td class="l">Breadcrumbs, wizard, search box with suggestions</td></tr>
<tr><td class="l b">WebApp patterns</td><td class="l">Problems met when building WebApps; often combine the other kinds</td><td class="l">Shopping cart, single sign-on</td></tr>
<tr><td class="l g">Mobile patterns</td><td class="l">Problems on mobile platforms</td><td class="l">Pull-to-refresh, offline-first sync</td></tr>
<tr><td class="l p">Idioms</td><td class="l">Lowest level: implementing an algorithm or data structure in a specific language</td><td class="l">C++ RAII, Python context manager "with"</td></tr>
</table></div>
<div class="box warn"><p class="t">"Don't force a pattern"</p><p>Even if a pattern addresses the problem, if the <b>context and forces are wrong</b>, look for another pattern.</p></div>

<h2>3. Gang of Four (GoF) categories</h2>
<p>Gamma, Helm, Johnson and Vlissides (1995) focus on three types relevant to object-oriented design:</p>
<div class="cards">
<div class="card2 blue"><b>Creational</b>Focus on the "creation, composition and representation" of objects; make instantiation easier and enforce constraints on the type and number of objects created.<br/><span class="tag blue">Abstract factory</span> <span class="tag blue">Factory method</span> <span class="tag blue">Builder</span> <span class="tag blue">Singleton</span> <span class="tag blue">Prototype</span></div>
<div class="card2 green"><b>Structural</b>How classes and objects are organised and integrated to build a larger structure.<br/><span class="tag green">Adapter</span> <span class="tag green">Composite</span> <span class="tag green">Proxy</span> <span class="tag green">Facade</span> <span class="tag green">Decorator</span> <span class="tag green">Bridge</span></div>
<div class="card2 purple"><b>Behavioral</b>Assignment of responsibility between objects and how they communicate.<br/><span class="tag purple">Observer</span> <span class="tag purple">Iterator</span> <span class="tag purple">Command</span> <span class="tag purple">Chain of responsibility</span> <span class="tag purple">Mediator</span> <span class="tag purple">Visitor</span> <span class="tag purple">Strategy</span></div>
</div>

<h3>The sampling in your slides (one line each)</h3>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">Pattern</th><th class="l">Idea</th></tr>
<tr><td class="l b" rowspan="3">Creational</td><td class="l">Abstract factory</td><td class="l">Centralise the decision of what factory to instantiate</td></tr>
<tr><td class="l">Factory method</td><td class="l">Centralise creation of an object of a specific type, choosing one of several implementations</td></tr>
<tr><td class="l">Builder</td><td class="l">Separate construction of a complex object from its representation, so the same process creates different representations</td></tr>
<tr><td class="l g" rowspan="6">Structural</td><td class="l">Adapter</td><td class="l">"Adapts" one class's interface into the one a client expects</td></tr>
<tr><td class="l">Aggregate</td><td class="l">A version of Composite with methods for aggregation of children</td></tr>
<tr><td class="l">Composite</td><td class="l">A tree of objects where every object has the same interface</td></tr>
<tr><td class="l">Container</td><td class="l">Objects created only to hold and manage other objects</td></tr>
<tr><td class="l">Proxy</td><td class="l">A class functioning as an interface to another thing</td></tr>
<tr><td class="l">Pipes and filters</td><td class="l">A chain of processes, the output of each is the input of the next</td></tr>
<tr><td class="l p" rowspan="6">Behavioral</td><td class="l">Chain of responsibility</td><td class="l">Command objects are handled or passed on by processing objects</td></tr>
<tr><td class="l">Command</td><td class="l">Command objects encapsulate an action and its parameters</td></tr>
<tr><td class="l">Iterator</td><td class="l">Access elements of an aggregate sequentially without exposing its representation</td></tr>
<tr><td class="l">Mediator</td><td class="l">See the slide check below</td></tr>
<tr><td class="l">Visitor</td><td class="l">Separate an algorithm from the objects it works on</td></tr>
<tr><td class="l">Hierarchical visitor</td><td class="l">Visit every node of a hierarchical structure such as a tree</td></tr>
</table></div>

<div class="box danger"><p class="t">Slide check: Mediator</p>
<p>The slide's line for Mediator, "provides a unified interface to a set of interfaces in a subsystem", is the standard GoF definition of <b>Facade</b> (a structural pattern). The GoF <b>Mediator</b> "defines an object that encapsulates how a set of objects interact", so objects talk through the mediator instead of referring to each other directly, which loosens coupling (e.g. an air-traffic control tower between aircraft). Write the GoF meaning in exams, and mention Facade separately if needed. Also note that <b>pipes and filters</b> is more often classed as an <b>architectural style</b> (Module 3) than a GoF structural pattern.</p></div>

<h2>4. Four patterns you should be able to draw</h2>
<h3>Singleton (creational)</h3>
<p>Guarantees <b>exactly one instance</b> of a class and a global access point to it (e.g. one configuration manager, one logger, one database connection pool).</p>
<svg viewBox="0 0 560 170" class="fig" role="img" aria-label="Singleton class diagram: private static instance, private constructor, public static getInstance returning the single instance; clients call getInstance">
<rect x="180" y="15" width="220" height="140" rx="4" class="s-blue f-blue" stroke-width="2"/>
<line x1="180" y1="43" x2="400" y2="43" class="s-blue"/><line x1="180" y1="85" x2="400" y2="85" class="s-blue"/>
<text x="290" y="34" text-anchor="middle" font-size="13" font-weight="bold" class="t-blue">Logger</text>
<text x="190" y="62" font-size="12" fill="currentColor">- instance : Logger {static}</text>
<text x="190" y="78" font-size="12" fill="currentColor">- lines : List</text>
<text x="190" y="104" font-size="12" fill="currentColor">- Logger()  (private)</text>
<text x="190" y="122" font-size="12" fill="currentColor">+ getInstance() : Logger {static}</text>
<text x="190" y="140" font-size="12" fill="currentColor">+ log(msg)</text>
<rect x="20" y="70" width="110" height="34" rx="4" class="s-gray f-gray"/><text x="75" y="92" text-anchor="middle" font-size="12" fill="currentColor">Client</text>
<line x1="130" y1="87" x2="178" y2="87" class="s-gray" stroke-dasharray="5 3" stroke-width="2"/>
<text x="154" y="80" text-anchor="middle" font-size="10" class="t-mute">uses</text>
<text x="480" y="80" text-anchor="middle" font-size="11" class="t-mute">constructor private:</text>
<text x="480" y="95" text-anchor="middle" font-size="11" class="t-mute">no "new Logger()"</text>
<text x="480" y="110" text-anchor="middle" font-size="11" class="t-mute">from outside</text>
</svg>
<pre><code>class Logger {
    private static Logger instance;          // the one object
    private Logger() { }                     // nobody else can call new
    public static Logger getInstance() {
        if (instance == null) instance = new Logger();
        return instance;                     // always the same object
    }
    public void log(String msg) { System.out.println(msg); }
}</code></pre>

<h3>Adapter (structural)</h3>
<p>A client expects interface <i>Target</i>; an existing class (<i>Adaptee</i>) has a different interface. The <b>Adapter</b> implements Target and translates calls to the Adaptee. Example: a new payment screen expects pay(amountInRupees) but an old bank library offers makeTransfer(paise, accountCode).</p>
<svg viewBox="0 0 640 220" class="fig" role="img" aria-label="Adapter class diagram: Client uses Target interface; Adapter implements Target and holds a reference to Adaptee, translating request to specificRequest">
<defs><marker id="a41" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M0,0 L12,6 L0,12 z" class="s-green f-bg" stroke-width="1.5"/></marker>
<marker id="a42" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10" fill="none" class="s-gray" stroke-width="1.5"/></marker></defs>
<rect x="15" y="25" width="110" height="40" rx="4" class="s-gray f-gray" stroke-width="2"/><text x="70" y="50" text-anchor="middle" font-size="13" fill="currentColor">Client</text>
<rect x="220" y="15" width="180" height="60" rx="4" class="s-green f-green" stroke-width="2"/><line x1="220" y1="45" x2="400" y2="45" class="s-green"/>
<text x="310" y="33" text-anchor="middle" font-size="12" class="t-green">&#171;interface&#187; PaymentTarget</text>
<text x="230" y="64" font-size="12" fill="currentColor">+ pay(rupees)</text>
<rect x="220" y="140" width="180" height="70" rx="4" class="s-amber f-amber" stroke-width="2"/><line x1="220" y1="165" x2="400" y2="165" class="s-amber"/>
<text x="310" y="158" text-anchor="middle" font-size="13" class="t-amber">BankAdapter</text>
<text x="230" y="182" font-size="11" fill="currentColor">- bank : OldBankLib</text>
<text x="230" y="200" font-size="11" fill="currentColor">+ pay(r): bank.makeTransfer(r*100, code)</text>
<rect x="470" y="140" width="160" height="70" rx="4" class="s-red f-red" stroke-width="2"/><line x1="470" y1="165" x2="630" y2="165" class="s-red"/>
<text x="550" y="158" text-anchor="middle" font-size="13" class="t-red">OldBankLib</text>
<text x="480" y="188" font-size="11" fill="currentColor">+ makeTransfer(paise,</text>
<text x="490" y="203" font-size="11" fill="currentColor">accountCode)</text>
<line x1="125" y1="45" x2="216" y2="45" class="s-gray" stroke-width="2" marker-end="url(#a42)"/>
<line x1="310" y1="140" x2="310" y2="80" class="s-green" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#a41)"/>
<line x1="400" y1="175" x2="466" y2="175" class="s-gray" stroke-width="2" marker-end="url(#a42)"/>
<text x="318" y="115" font-size="11" class="t-green">implements</text>
<text x="433" y="168" text-anchor="middle" font-size="11" class="t-mute">wraps</text>
<text x="170" y="38" text-anchor="middle" font-size="11" class="t-mute">uses</text>
</svg>

<h3>Observer (behavioral)</h3>
<p>One <b>Subject</b> keeps a list of <b>Observers</b>; when its state changes it notifies them all. Subject and observers are loosely coupled: the subject only knows they have an update() method. Example: a hospital's PatientMonitor notifies the DoctorApp, NurseStation and AuditLog when readings become critical.</p>
<svg viewBox="0 0 640 230" class="fig" role="img" aria-label="Observer class diagram: Subject with attach, detach, notify holds many Observer interface objects; DoctorApp, NurseStation and AuditLog implement Observer update">
<defs><marker id="a43" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M0,0 L12,6 L0,12 z" class="s-purple f-bg" stroke-width="1.5"/></marker></defs>
<rect x="15" y="15" width="200" height="95" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="15" y1="40" x2="215" y2="40" class="s-blue"/>
<text x="115" y="33" text-anchor="middle" font-size="13" class="t-blue">PatientMonitor (Subject)</text>
<text x="25" y="58" font-size="11" fill="currentColor">- observers : List</text>
<text x="25" y="74" font-size="11" fill="currentColor">+ attach(o) / detach(o)</text>
<text x="25" y="90" font-size="11" fill="currentColor">+ notifyAll(): for each o:</text>
<text x="40" y="104" font-size="11" fill="currentColor">o.update(reading)</text>
<rect x="390" y="15" width="200" height="60" rx="4" class="s-purple f-purple" stroke-width="2"/><line x1="390" y1="40" x2="590" y2="40" class="s-purple"/>
<text x="490" y="33" text-anchor="middle" font-size="12" class="t-purple">&#171;interface&#187; Observer</text>
<text x="400" y="60" font-size="12" fill="currentColor">+ update(reading)</text>
<line x1="215" y1="45" x2="388" y2="45" class="s-gray" stroke-width="2"/>
<text x="300" y="38" text-anchor="middle" font-size="11" class="t-mute">notifies  1 .. *</text>
<rect x="290" y="165" width="105" height="40" rx="4" class="s-green f-green" stroke-width="2"/><text x="342" y="190" text-anchor="middle" font-size="12" fill="currentColor">DoctorApp</text>
<rect x="420" y="165" width="105" height="40" rx="4" class="s-green f-green" stroke-width="2"/><text x="472" y="190" text-anchor="middle" font-size="12" fill="currentColor">NurseStation</text>
<rect x="545" y="165" width="90" height="40" rx="4" class="s-green f-green" stroke-width="2"/><text x="590" y="190" text-anchor="middle" font-size="12" fill="currentColor">AuditLog</text>
<line x1="342" y1="165" x2="342" y2="130" class="s-purple" stroke-dasharray="5 3"/><line x1="472" y1="165" x2="472" y2="130" class="s-purple" stroke-dasharray="5 3"/><line x1="590" y1="165" x2="590" y2="130" class="s-purple" stroke-dasharray="5 3"/>
<line x1="342" y1="130" x2="590" y2="130" class="s-purple" stroke-dasharray="5 3"/>
<line x1="490" y1="130" x2="490" y2="79" class="s-purple" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#a43)"/>
<text x="115" y="160" text-anchor="middle" font-size="11" class="t-mute">new observer type? just implement</text>
<text x="115" y="175" text-anchor="middle" font-size="11" class="t-mute">update(); Subject code is unchanged</text>
</svg>

<h3>Factory method (creational)</h3>
<p>Creation of an object is centralised in one method that decides which concrete class to build, so client code never writes "new ConcreteX". Example: NotificationFactory.create("sms" / "email" / "push") returns the right Notification object.</p>

<h2>5. Frameworks</h2>
<div class="box def"><p class="t">Framework</p>
<p>A reusable <b>"mini-architecture"</b>: an implementation-specific skeletal infrastructure that gives the generic structure and behaviour for a family of software abstractions in a domain. It has <b>plug points</b> (also called <b>hooks</b> and <b>slots</b>) where you add problem-specific classes. In OO terms, a framework is a collection of cooperating classes.</p></div>
<div class="tw"><table>
<tr><th class="l">Design pattern</th><th class="l">Framework</th></tr>
<tr><td class="l">More abstract; generally code-independent</td><td class="l">Can be "embodied in code"</td></tr>
<tr><td class="l">A single, smaller design element</td><td class="l">Larger architectural element; often contains several patterns</td></tr>
<tr><td class="l">Applicable in any domain where the problem occurs</td><td class="l">Resides within a specific application domain</td></tr>
<tr><td class="l">You write the code each time</td><td class="l">Applied with no changes; you extend only via plug points</td></tr>
</table></div>
<p>Examples: Android activity lifecycle (you plug code into onCreate(), onPause()), Django, Spring.</p>

<h2>6. Describing a pattern: the template</h2>
<p>Pattern-based design has three tasks: recognise patterns in your application, <b>search</b> for patterns others have documented (the hardest step), and apply the right one. A standard template makes patterns searchable. The simplified template in your slides has these entries:</p>
<div class="tw"><table>
<tr><th class="l">Field</th><th class="l">Meaning</th></tr>
<tr><td class="l b">Pattern name</td><td class="l">Short, expressive name describing the essence</td></tr>
<tr><td class="l b">Problem</td><td class="l">Problem the pattern addresses</td></tr>
<tr><td class="l b">Motivation</td><td class="l">An example of the problem</td></tr>
<tr><td class="l b">Context</td><td class="l">Environment of the problem, including application domain</td></tr>
<tr><td class="l y">Forces</td><td class="l">System of forces, limitations and constraints affecting the solution</td></tr>
<tr><td class="l g">Solution</td><td class="l">Detailed description of the proposed solution</td></tr>
<tr><td class="l g">Intent</td><td class="l">What the pattern is and does</td></tr>
<tr><td class="l g">Collaborations</td><td class="l">How other patterns contribute to the solution</td></tr>
<tr><td class="l y">Consequences</td><td class="l">Trade-offs and effects of using the pattern</td></tr>
<tr><td class="l g">Implementation</td><td class="l">Special issues to consider when implementing</td></tr>
<tr><td class="l p">Known uses</td><td class="l">Real applications that use it</td></tr>
<tr><td class="l p">Related patterns</td><td class="l">Cross-references</td></tr>
</table></div>
<p>Names must be chosen with care: with hundreds of candidate patterns, a meaningful name is what makes the right one findable.</p>

<h2>7. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Choose a pattern: (a) the app must have exactly one database connection pool; (b) a new analytics module must use a vendor's charting library whose method names differ from our interface; (c) when a flight is delayed, the passenger app, the gate display and the SMS service must all be informed; (d) folders contain files and folders, and both must support getSize().</p>
<p class="sol">Solution</p>
<ol><li>(a) one instance, global access: <b>Singleton</b> (creational).</li><li>(b) convert one interface to another the client expects: <b>Adapter</b> (structural).</li><li>(c) one-to-many notification on state change: <b>Observer</b> (behavioral).</li><li>(d) tree where every node has the same interface: <b>Composite</b> (structural).</li></ol>
<p class="ans">Answer: Singleton, Adapter, Observer, Composite.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Fill the key template fields for the Adapter pattern used in a college fee portal that must call a legacy bank library.</p>
<p class="sol">Solution</p>
<ol><li><b>Name:</b> Adapter. <b>Intent:</b> convert the interface of a class into another interface clients expect.</li><li><b>Problem/motivation:</b> the fee portal calls pay(rupees); the bank library offers makeTransfer(paise, accountCode).</li><li><b>Context:</b> integrating legacy or third-party components we cannot change.</li><li><b>Forces:</b> cannot modify the library; portal code should not depend on bank details; must be testable.</li><li><b>Solution:</b> BankAdapter implements the portal's PaymentTarget and holds an OldBankLib object; pay(r) calls makeTransfer(r*100, code).</li><li><b>Consequences:</b> one extra class and one extra call; but the bank can be swapped by writing a new adapter. <b>Related:</b> Facade, Proxy.</li></ol>
<p class="ans">Answer: as above; at least name, problem, context, forces, solution, consequences earn the marks.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Is "students rushing to the canteen at 12:50 causes a queue" a generative or nongenerative pattern?</p>
<p class="sol">Solution</p>
<ol><li>It describes a context and a predictable result but gives no way to build or fix anything.</li><li>Like RubberNecking, it is <b>nongenerative</b>.</li><li>A generative version would add a solution, e.g. "pre-order tokens by app with 10-minute pickup slots".</li></ol>
<p class="ans">Answer: nongenerative (describes a phenomenon only).</p></div>

<h2>8. Practice tool</h2>
<div class="tool" data-x="t4"><p class="tt">Pattern picker <span>which pattern solves the problem?</span></p>
<div class="out" data-q>...</div>
<div class="row" data-opts></div>
<div class="out" data-r></div>
<div class="row"><button type="button" class="btn p" data-new>New problem</button></div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling Singleton or Factory "structural". They are <b>creational</b>. Adapter, Composite, Proxy, Facade are <b>structural</b>; Observer, Iterator, Command are <b>behavioral</b>.</li>
<li>Thinking a framework is a pattern. A framework is a code skeleton with plug points; patterns are abstract and code-independent.</li>
<li>Copying the slide's Mediator line. That line describes Facade.</li>
<li>Forgetting "forces" when defining a pattern. Forces are why one solution is chosen over another.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Pattern (Alexander)</div><div class="bk">Three-part rule: context, problem, solution</div></div>
<div class="flip"><div class="fr">System of forces</div><div class="bk">Requirements, limitations and constraints that shape the problem and choice of solution</div></div>
<div class="flip"><div class="fr">Nongenerative pattern</div><div class="bk">Describes context + problem, no solution (RubberNecking)</div></div>
<div class="flip"><div class="fr">Creational</div><div class="bk">Creation, composition, representation of objects (Singleton, Factory, Builder, Abstract factory)</div></div>
<div class="flip"><div class="fr">Structural</div><div class="bk">Organising classes/objects into larger structures (Adapter, Composite, Proxy)</div></div>
<div class="flip"><div class="fr">Behavioral</div><div class="bk">Responsibilities and communication between objects (Observer, Iterator, Command)</div></div>
<div class="flip"><div class="fr">Framework</div><div class="bk">Reusable mini-architecture with plug points (hooks, slots)</div></div>
<div class="flip"><div class="fr">Idiom</div><div class="bk">Language-specific way to implement an algorithm or data structure</div></div>
<div class="flip"><div class="fr">Hardest step of pattern-based design</div><div class="bk">Finding (searching for) the right existing pattern</div></div>
<div class="flip"><div class="fr">Facade</div><div class="bk">Unified interface to a set of interfaces in a subsystem</div></div>
</div>
`,
  quiz: [
    {q: "A design pattern is a three-part rule relating:", o: ["input, process, output", "context, problem, solution", "class, object, method", "cost, time, quality"], a: 1, w: "Alexander's definition: a relation between a context, a problem and a solution."},
    {q: "What decides which of several possible solutions a designer chooses?", o: ["The programming language", "The system of forces", "The number of classes", "The project budget only"], a: 1, w: "Requirements, limitations and constraints act as a system of forces that shapes the choice."},
    {q: "RubberNecking is an example of a:", o: ["generative pattern", "nongenerative pattern", "framework", "idiom"], a: 1, w: "It describes context and problem but gives no clear-cut solution."},
    {q: "Singleton belongs to which GoF category?", o: ["Creational", "Structural", "Behavioral", "Architectural"], a: 0, w: "It controls the number of instances created."},
    {q: "Which pattern converts the interface of a class into one the client expects?", o: ["Proxy", "Adapter", "Composite", "Iterator"], a: 1, w: "Adapter adapts one interface into another."},
    {q: "Which pattern lets you access elements of a collection sequentially without exposing its internal representation?", o: ["Visitor", "Command", "Iterator", "Builder"], a: 2, w: "That is the definition of Iterator (behavioral)."},
    {q: "A tree structure where every object has the same interface is:", o: ["Composite", "Mediator", "Factory method", "Chain of responsibility"], a: 0, w: "Composite treats individual objects and groups uniformly."},
    {q: "'Command objects encapsulate an action and its parameters' describes:", o: ["Command", "Proxy", "Container", "Observer"], a: 0, w: "The Command pattern packages a request as an object."},
    {q: "Plug points in a framework are also called:", o: ["hooks and slots", "pins and ports", "layers", "idioms"], a: 0, w: "Plug points, hooks and slots let you integrate problem-specific classes into the skeleton."},
    {q: "Which statement about frameworks vs patterns is correct?", o: ["Patterns are embodied in code; frameworks are abstract", "Frameworks are more abstract than patterns", "Patterns are more abstract; a framework can be embodied in code", "They are identical"], a: 2, w: "Gamma notes patterns are more abstract and code-independent; frameworks can be code."},
    {q: "Patterns that describe how to implement an algorithm in a specific programming language are:", o: ["architectural patterns", "idioms", "mobile patterns", "data patterns"], a: 1, w: "Idioms are the lowest abstraction, language-specific."},
    {q: "Spot the error: the slide line 'provides a unified interface to a set of interfaces in a subsystem' correctly defines Mediator.", o: ["True", "False: it defines Facade; Mediator encapsulates how a set of objects interact", "False: it defines Proxy", "False: it defines Adapter"], a: 1, w: "This is the GoF definition of Facade."},
    {q: "Which template field lists trade-offs of applying the pattern?", o: ["Intent", "Consequences", "Known uses", "Motivation"], a: 1, w: "Consequences describe potential trade-offs and results."},
    {q: "Which template field gives an example of the problem?", o: ["Motivation", "Forces", "Collaborations", "Context"], a: 0, w: "Motivation provides an example of the problem."},
    {q: "Which task in pattern-based design is often the most difficult?", o: ["Recognising patterns in the application", "Searching for existing patterns that fit", "Applying the pattern", "Naming the classes"], a: 1, w: "Finding the right pattern among hundreds is hardest; meaningful names help."},
    {q: "A flight-status change must update several displays. Best pattern?", o: ["Singleton", "Builder", "Observer", "Adapter"], a: 2, w: "Observer gives one-to-many notification with loose coupling."}
  ],
  exam: [
    {q: "What is a design pattern? Explain the characteristics of an effective design pattern and the kinds of patterns by level of abstraction. (10 marks)", m: 10, ans: String.raw`<p><b>Definition (2):</b> a three-part rule expressing a relation between a <b>context</b>, a <b>problem</b> and a <b>solution</b> (Alexander). The context is the environment; requirements, limitations and constraints form a <b>system of forces</b>; the solution is the one that best satisfies the forces and has consequences that may affect other problems.</p>
<p><b>Effective pattern (3):</b> captures a specific solution to a bounded problem; proven in practice; identifies a non-obvious approach; identifies relationships between the design and other architectural elements; elegant in approach and utility.</p>
<p><b>Kinds (5):</b></p>
<ul><li><b>Architectural:</b> broad problems solved structurally (layered, MVC).</li><li><b>Data:</b> recurring data-oriented problems and modelling solutions.</li><li><b>Component (design):</b> subsystems/components and their communication (Observer, Adapter).</li><li><b>Interface design:</b> common UI problems, forces include end-user traits.</li><li><b>WebApp</b> and <b>mobile</b> patterns: platform-specific problem sets.</li><li><b>Idioms:</b> language-level implementation of an algorithm or data structure.</li></ul>
<p>Mention: generative patterns give a way to build; nongenerative only describe (RubberNecking). Don't force a pattern if context and forces are wrong.</p>`},
    {q: "Explain the three GoF categories of design patterns with two examples each. (6 marks)", m: 6, ans: String.raw`<ul>
<li><b>Creational (2):</b> concern the creation, composition and representation of objects; make instantiation easier and constrain the type and number of objects. E.g. <b>Singleton</b> (exactly one Logger), <b>Factory method</b> (NotificationFactory returns SMS or Email object), Builder, Abstract factory.</li>
<li><b>Structural (2):</b> how classes and objects are organised into larger structures. E.g. <b>Adapter</b> (wrap a legacy bank library), <b>Composite</b> (folders and files), Proxy (a stand-in that controls access to a remote image).</li>
<li><b>Behavioral (2):</b> assignment of responsibility and communication between objects. E.g. <b>Observer</b> (patient monitor notifying doctors), <b>Iterator</b> (traverse a playlist), Command, Chain of responsibility.</li>
</ul>`},
    {q: "Differentiate between a design pattern and a framework. (5 marks)", m: 5, ans: String.raw`<p><b>Framework (1):</b> a reusable mini-architecture; an implementation-specific skeleton with plug points (hooks, slots) where domain-specific classes are integrated; in OO a set of cooperating classes.</p>
<div class="tw"><table><tr><th class="l">Pattern</th><th class="l">Framework</th></tr>
<tr><td class="l">More abstract, code-independent</td><td class="l">Can be embodied in code</td></tr>
<tr><td class="l">Smaller element</td><td class="l">Larger; often encompasses several patterns</td></tr>
<tr><td class="l">Any domain</td><td class="l">Specific application domain</td></tr>
<tr><td class="l">Adapted to each problem</td><td class="l">Applied unchanged, extended only through plug points</td></tr></table></div>
<p>(4 marks for the four differences.)</p>`},
    {q: "List the fields of the design pattern template. Fill the template briefly for the Observer pattern used in a hospital patient-monitoring system. (10 marks)", m: 10, ans: String.raw`<p><b>Fields (4):</b> pattern name, problem, motivation, context, forces, solution, intent, collaborations, consequences, implementation, known uses, related patterns.</p>
<p><b>Observer filled in (6):</b></p>
<ul>
<li><b>Name:</b> Observer (publish-subscribe).</li>
<li><b>Intent:</b> define a one-to-many dependency so that when one object changes state, all dependents are notified automatically.</li>
<li><b>Problem/motivation:</b> when a patient's reading becomes critical, the doctor's app, nurse station and audit log must all react; hard-coding calls to each makes the monitor depend on all of them.</li>
<li><b>Context:</b> real-time monitoring of 500+ patients, many kinds of listeners.</li>
<li><b>Forces:</b> new listener types will be added; alerts must be immediate; the monitor must not crash if one listener fails.</li>
<li><b>Solution:</b> PatientMonitor (subject) keeps a list of Observer objects; attach/detach; on change calls update(reading) on each. DoctorApp, NurseStation, AuditLog implement Observer.</li>
<li><b>Consequences:</b> loose coupling and easy extension; but notification order is not guaranteed and many observers may slow updates.</li>
<li><b>Implementation:</b> notify asynchronously; handle observer exceptions.</li>
<li><b>Known uses:</b> GUI event listeners, stock tickers. <b>Related:</b> Mediator.</li>
</ul>`},
    {q: "Draw the class diagram of the Adapter pattern for integrating a legacy payment library into a new e-commerce checkout, and explain each class. (5 marks)", m: 5, ans: String.raw`<svg viewBox="0 0 560 170" class="fig" role="img" aria-label="Checkout uses PaymentGateway interface; StripeLikeAdapter implements it and wraps LegacyPay">
<rect x="10" y="20" width="100" height="36" rx="4" class="s-gray f-gray"/><text x="60" y="43" text-anchor="middle" font-size="12" fill="currentColor">Checkout</text>
<rect x="180" y="10" width="170" height="56" rx="4" class="s-green f-green"/><text x="265" y="30" text-anchor="middle" font-size="11" class="t-green">&#171;interface&#187; PaymentGateway</text><text x="190" y="52" font-size="11" fill="currentColor">+ charge(amount)</text>
<rect x="180" y="110" width="170" height="50" rx="4" class="s-amber f-amber"/><text x="265" y="130" text-anchor="middle" font-size="12" class="t-amber">LegacyPayAdapter</text><text x="190" y="150" font-size="10" fill="currentColor">+ charge(a): lp.doPayment(...)</text>
<rect x="410" y="110" width="140" height="50" rx="4" class="s-red f-red"/><text x="480" y="130" text-anchor="middle" font-size="12" class="t-red">LegacyPay</text><text x="420" y="150" font-size="10" fill="currentColor">+ doPayment(cents, cur)</text>
<line x1="110" y1="38" x2="178" y2="38" class="s-gray" stroke-width="2"/>
<line x1="265" y1="110" x2="265" y2="68" class="s-green" stroke-width="2" stroke-dasharray="5 3"/>
<line x1="350" y1="135" x2="408" y2="135" class="s-gray" stroke-width="2"/>
</svg>
<ul><li><b>Client (Checkout):</b> written only against the PaymentGateway interface.</li><li><b>Target (PaymentGateway):</b> the interface the client expects.</li><li><b>Adapter (LegacyPayAdapter):</b> implements Target, holds a LegacyPay object, converts charge(amount) into doPayment(cents, currency).</li><li><b>Adaptee (LegacyPay):</b> existing class with an incompatible interface, not modified.</li></ul>
<p>Benefit: the legacy library can be replaced by writing a new adapter, without touching Checkout.</p>`},
    {q: "Distinguish generative and nongenerative patterns with examples. Why do software engineers strive for generative patterns? (5 marks)", m: 5, ans: String.raw`<ul><li><b>Nongenerative (2):</b> describes a context and a problem but no clear-cut solution, e.g. RubberNecking: drivers slow to look at an accident on the opposite side of the highway, predictably causing a jam. It just describes a phenomenon.</li>
<li><b>Generative (2):</b> describes an important, repeatable aspect of a system and gives a way to build it within the forces of a context, e.g. Observer gives a structure for one-to-many notification.</li>
<li><b>Why (1):</b> a collection of generative patterns can "generate" an application whose architecture adapts to change; successive application of several patterns unfolds a larger solution (generativity).</li></ul>`},
    {q: "For each scenario name the most suitable GoF pattern and its category, with one line of justification: (a) a game must allow only one GameSettings object; (b) a file manager treats files and folders uniformly; (c) a ticketing app's undo/redo stores each user action; (d) a hospital app must reuse a third-party lab-report API with a different interface; (e) a support request passes from Level-1 to Level-2 to Level-3 staff until someone handles it. (5 marks)", m: 5, ans: String.raw`<ol><li>(a) <b>Singleton</b>, creational: exactly one instance with global access.</li><li>(b) <b>Composite</b>, structural: tree where leaf and container share one interface.</li><li>(c) <b>Command</b>, behavioral: each action is an object with its parameters, so it can be stored, undone and redone.</li><li>(d) <b>Adapter</b>, structural: converts the API's interface to the one the app expects.</li><li>(e) <b>Chain of responsibility</b>, behavioral: request passed along handlers until one handles it.</li></ol>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-x="t4"]');
    if (!box) return;
    var names = ['Singleton', 'Factory method', 'Builder', 'Adapter', 'Composite', 'Proxy', 'Observer', 'Iterator', 'Command'];
    var items = [
      ['Only one configuration object may ever exist, and everyone must reach the same one.', 0, 'Exactly one instance: Singleton (creational).'],
      ['A messaging app must create SMS, email or push notification objects depending on user settings, without the caller writing new for each class.', 1, 'Centralised creation choosing one of several implementations: Factory method (creational).'],
      ['A pizza order object has many optional parts; the same step-by-step construction should produce a printed bill or a JSON order.', 2, 'Separate construction from representation: Builder (creational).'],
      ['A new app expects getTemperatureC(); an old sensor library offers readF() in Fahrenheit.', 3, 'Interface conversion: Adapter (structural).'],
      ['A drawing app groups shapes into groups that can themselves be grouped; every item must support draw().', 4, 'Tree with uniform interface: Composite (structural).'],
      ['Large satellite images should load only when actually displayed; a light placeholder stands in until then.', 5, 'A stand-in controlling access to another object: Proxy (structural).'],
      ['When a cricket score changes, the TV graphic, mobile app and website must all update.', 6, 'One-to-many notification on state change: Observer (behavioral).'],
      ['Code must walk through a playlist without knowing whether it is stored as an array or a linked list.', 7, 'Sequential access without exposing representation: Iterator (behavioral).'],
      ['A text editor must support undo and redo of every user action.', 8, 'Encapsulate each action and its parameters as an object: Command (behavioral).']
    ];
    var q = box.querySelector('[data-q]'), opts = box.querySelector('[data-opts]'), r = box.querySelector('[data-r]');
    var cur = -1;
    names.forEach(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn'; b.textContent = n;
      b.addEventListener('click', function () {
        if (cur < 0) return;
        var it = items[cur];
        r.textContent = (i === it[1] ? 'Correct. ' : 'Not this one. ') + it[2];
      });
      opts.appendChild(b);
    });
    function show() { var n; do { n = Math.floor(Math.random() * items.length); } while (n === cur); cur = n; q.textContent = items[cur][0]; r.textContent = ''; }
    box.querySelector('[data-new]').addEventListener('click', show);
    show();
  }
});
COURSE.lessons.push({
  id: 'm2-5',
  mod: 2,
  title: 'Machine learning and pattern discovery; pattern-based design in context',
  min: 30,
  html: String.raw`
<p class="lead">Knowing <i>where</i> design patterns were used in an existing system helps anyone who maintains it. Sadly that knowledge is usually lost because the original developers documented poorly. Module 2_5 (Pressman 14.1.4 and 14.2) shows how <b>machine learning</b> can rediscover undocumented patterns, and how patterns fit into the wider design process.</p>

<h2>1. The problem</h2>
<div class="cards">
<div class="card2 blue"><b>Patterns are best practice</b>Software patterns are best-practice solutions to known problems. Knowing where they were implemented helps developers create and maintain the system.</div>
<div class="card2 red"><b>Knowledge is lost</b>This information is lost due to poor documentation practices of the original developers.</div>
<div class="card2 green"><b>The answer</b>Automatic techniques that identify patterns present, but not documented, in existing software products.</div>
</div>

<h2>2. How ML discovers patterns</h2>
<div class="box def"><p class="t">Key idea (Module 2_5)</p>
<p>Create an <b>AI system capable of recognising design patterns</b> after examining many similar software systems. Because the <b>same pattern can be implemented in many ways</b>, a fixed rule is not enough; machine learning teaches the system to recognise the pattern in source code.</p></div>

<svg viewBox="0 0 660 300" class="fig" role="img" aria-label="Pipeline: open-source systems give a training set of good and bad pattern examples; quantitative criteria are measured; the learner repeatedly examines them until it recognises most good patterns; the trained tool scans new systems; found patterns go into a searchable repository used by developers">
<defs><marker id="a51" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<rect x="10" y="20" width="140" height="60" rx="8" class="s-gray f-gray" stroke-width="2"/><text x="80" y="45" text-anchor="middle" font-size="12" fill="currentColor">Large open-source</text><text x="80" y="62" text-anchor="middle" font-size="12" fill="currentColor">systems</text>
<rect x="185" y="20" width="150" height="60" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="260" y="40" text-anchor="middle" font-size="12" class="t-blue">Training set</text><text x="260" y="56" text-anchor="middle" font-size="11" class="t-green">good examples</text><text x="260" y="71" text-anchor="middle" font-size="11" class="t-red">bad examples</text>
<rect x="370" y="20" width="150" height="60" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="445" y="45" text-anchor="middle" font-size="12" fill="currentColor">Quantitative</text><text x="445" y="62" text-anchor="middle" font-size="12" fill="currentColor">criteria (metrics)</text>
<rect x="370" y="125" width="150" height="60" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="445" y="150" text-anchor="middle" font-size="12" class="t-purple">ML learner</text><text x="445" y="167" text-anchor="middle" font-size="11" fill="currentColor">examines repeatedly</text>
<path d="M520 155 C 600 155, 600 105, 520 112" fill="none" class="s-purple" stroke-width="2" marker-end="url(#a51)"/>
<text x="600" y="100" text-anchor="middle" font-size="10" class="t-purple">until most good</text><text x="600" y="113" text-anchor="middle" font-size="10" class="t-purple">patterns recognised</text>
<rect x="185" y="125" width="150" height="60" rx="8" class="s-green f-green" stroke-width="2"/><text x="260" y="150" text-anchor="middle" font-size="12" class="t-green">Trained tool</text><text x="260" y="167" text-anchor="middle" font-size="11" fill="currentColor">pattern detector</text>
<rect x="10" y="125" width="140" height="60" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="80" y="150" text-anchor="middle" font-size="12" fill="currentColor">New system</text><text x="80" y="167" text-anchor="middle" font-size="11" fill="currentColor">(outside training set)</text>
<rect x="185" y="225" width="150" height="60" rx="8" class="s-pink f-pink" stroke-width="2"/><text x="260" y="250" text-anchor="middle" font-size="12" class="t-pink">Pattern repository</text><text x="260" y="267" text-anchor="middle" font-size="11" fill="currentColor">searchable</text>
<rect x="400" y="225" width="150" height="60" rx="8" class="s-blue f-bg" stroke-width="2"/><text x="475" y="250" text-anchor="middle" font-size="12" fill="currentColor">Developers search</text><text x="475" y="267" text-anchor="middle" font-size="11" fill="currentColor">for their problem</text>
<line x1="150" y1="50" x2="183" y2="50" class="s-gray" stroke-width="2" marker-end="url(#a51)"/>
<line x1="335" y1="50" x2="368" y2="50" class="s-gray" stroke-width="2" marker-end="url(#a51)"/>
<line x1="445" y1="80" x2="445" y2="123" class="s-gray" stroke-width="2" marker-end="url(#a51)"/>
<line x1="370" y1="155" x2="337" y2="155" class="s-gray" stroke-width="2" marker-end="url(#a51)"/>
<line x1="150" y1="155" x2="183" y2="155" class="s-gray" stroke-width="2" marker-end="url(#a51)"/>
<line x1="260" y1="185" x2="260" y2="223" class="s-gray" stroke-width="2" marker-end="url(#a51)"/>
<line x1="335" y1="255" x2="398" y2="255" class="s-gray" stroke-width="2" marker-end="url(#a51)"/>
<text x="120" y="210" font-size="11" class="t-mute">patterns found go to</text>
</svg>

<div class="steps">
<div class="st"><b>Step 1, collect.</b> Build a training set, often from <b>large open-source systems</b> on the Internet, containing both <span class="tag green">good</span> and <span class="tag red">bad</span> examples of a pattern.</div>
<div class="st"><b>Step 2, measure.</b> Describe each example with <b>specific quantitative criteria</b> that separate good from bad (e.g. for Singleton: is the constructor private? is there a static field of the class's own type? a static method returning it?).</div>
<div class="st"><b>Step 3, learn.</b> The ML system <b>repeatedly examines</b> the training set, adjusting itself, until it has learned to recognise <b>most of the good patterns</b> in the training set.</div>
<div class="st"><b>Step 4, apply.</b> Use the trained tool to <b>locate patterns in new systems</b> outside the training set.</div>
<div class="st"><b>Step 5, store and search.</b> Collect the found patterns in a <b>repository</b> that developers can search for patterns applicable to the problems they need to solve.</div>
</div>

<h3>What "quantitative criteria" can look like</h3>
<div class="tw"><table>
<tr><th class="l">Pattern</th><th class="l">Signals a tool can measure in code</th></tr>
<tr><td class="l b">Singleton</td><td class="l">private constructor; static field of own type; static accessor returning that field; no public "new" calls elsewhere</td></tr>
<tr><td class="l g">Observer</td><td class="l">a collection field of an interface type; add/remove methods; a loop calling the same method on every element</td></tr>
<tr><td class="l p">Adapter</td><td class="l">class implements interface X, holds a field of unrelated class Y, and each X-method mainly forwards to a Y-method</td></tr>
<tr><td class="l y">Composite</td><td class="l">class implements an interface and holds a list of that same interface; operations iterate over children</td></tr>
</table></div>

<div class="box note"><p class="t">Beyond the syllabus: how good is a detector?</p>
<p>Pattern detectors are judged with two ratios. If TP = correctly found patterns, FP = false alarms, FN = real patterns missed:</p>
<p>$$\text{Precision} = \frac{TP}{TP+FP}, \qquad \text{Recall} = \frac{TP}{TP+FN}$$</p>
<p>Precision: "of what the tool flagged, how much is real?" Recall: "of the real patterns, how many did it find?". The slide's "until the system has learned to recognise most of the good patterns" is a high-recall goal on the training set.</p></div>

<h2>3. Pattern-based design in context (14.2)</h2>
<p>The best designers see patterns that characterise a problem and patterns that can be combined to solve it. Throughout design, look for every opportunity to <b>apply existing patterns</b> (when they meet the needs of the design) rather than creating new ones.</p>
<svg viewBox="0 0 620 230" class="fig" role="img" aria-label="Layers that influence pattern-based design: quality guidelines and attributes at the base, design concepts, heuristics and best practices, then pattern-based design at the top, used with architectural, component and UI design">
<rect x="40" y="180" width="540" height="38" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="310" y="204" text-anchor="middle" font-size="13" fill="currentColor">Quality guidelines and attributes (basis of every design decision)</text>
<rect x="80" y="134" width="460" height="38" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="310" y="158" text-anchor="middle" font-size="12" fill="currentColor">Design concepts: separation of concerns, stepwise refinement, functional independence</text>
<rect x="120" y="88" width="380" height="38" rx="6" class="s-green f-green" stroke-width="2"/><text x="310" y="112" text-anchor="middle" font-size="12" fill="currentColor">Heuristics + best practices (techniques, notation)</text>
<rect x="160" y="42" width="300" height="38" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="310" y="66" text-anchor="middle" font-size="13" class="t-purple">Pattern-based design</text>
<text x="310" y="25" text-anchor="middle" font-size="12" class="t-acc">used together with architectural, component-level and UI design</text>
</svg>
<p>Pattern-based design is <b>not used in a vacuum</b>: the concepts and techniques of architectural, component-level and user interface design are all used together with a pattern-based approach.</p>

<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A detector is trained to find Singletons. It examines three classes. Class A: private constructor, static field of type A, static getA(). Class B: public constructor, static field of type B, static getB(). Class C: private constructor, no static fields, only static helper methods (a utility class). Which should be flagged?</p>
<p class="sol">Solution</p>
<ol><li>A matches all three Singleton signals: flag it.</li><li>B has a public constructor, so many instances can be created: not a Singleton (a "bad example").</li><li>C has a private constructor but no instance at all: it is a static utility class, not a Singleton.</li><li>This is why quantitative criteria must combine several signals, and why good and bad examples are both needed in training.</li></ol>
<p class="ans">Answer: flag only class A.</p></div>

<div class="wex"><p class="lab">Worked example 2 (beyond the syllabus, numeric)</p>
<p class="q">A legacy system contains 50 real Singletons. The tool flags 40 classes, of which 32 really are Singletons. Find precision and recall.</p>
<p class="sol">Solution</p>
<ol><li>TP = 32, FP = 40 minus 32 = 8, FN = 50 minus 32 = 18.</li><li>Precision $= 32/40 = 0.80$.</li><li>Recall $= 32/50 = 0.64$.</li><li>Interpretation: 80% of flags are real, but the tool misses 36% of the Singletons; more varied training examples could raise recall.</li></ol>
<p class="ans">Answer: precision 0.80, recall 0.64.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A team must maintain a 15-year-old Java billing system with no design documents. How can pattern discovery help?</p>
<p class="sol">Solution</p>
<ol><li>Run a trained detector over the code to locate patterns (e.g. Observer for invoice events, Factory for tax calculators).</li><li>Record findings in the repository and as notes in the code: maintainers now understand the intent of groups of classes.</li><li>When changing behaviour (e.g. new tax rule), extend through the pattern (add a new factory product) instead of hacking conditionals.</li></ol>
<p class="ans">Answer: it recovers lost design knowledge, speeding understanding and safer change.</p></div>

<h2>5. Try the numbers</h2>
<div class="tool" data-x="t5"><p class="tt">Detector scorecard <span>enter counts, see precision and recall</span></p>
<div class="row"><label>Real patterns in code <input type="number" min="1" value="50" data-real></label><label>Flagged by tool <input type="number" min="1" value="40" data-flag></label><label>Flagged and real <input type="number" min="0" value="32" data-tp></label></div>
<div class="row"><button type="button" class="btn p" data-go>Compute</button></div>
<div class="out" data-r></div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying the training set has only good examples. It has <b>both good and bad</b> examples.</li>
<li>Thinking a pattern always looks the same in code. The slide stresses the <b>same pattern may be implemented in many ways</b>, which is why learning is used.</li>
<li>Forgetting the last step: found patterns go into a <b>searchable repository</b>.</li>
<li>Claiming pattern-based design replaces other design methods. It is used <b>in conjunction with</b> architectural, component and UI design.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Why is pattern information lost?</div><div class="bk">Poor documentation practices of the original developers</div></div>
<div class="flip"><div class="fr">Why use ML, not fixed rules?</div><div class="bk">The same pattern can be implemented in many ways</div></div>
<div class="flip"><div class="fr">Training set contents</div><div class="bk">Good and bad examples, judged by quantitative criteria</div></div>
<div class="flip"><div class="fr">Typical source of training data</div><div class="bk">Large open-source systems on the Internet</div></div>
<div class="flip"><div class="fr">When does training stop?</div><div class="bk">When the system recognises most good patterns in the training set</div></div>
<div class="flip"><div class="fr">After training</div><div class="bk">Locate patterns in new systems; store them in a searchable repository</div></div>
<div class="flip"><div class="fr">Design concepts behind patterns</div><div class="bk">Separation of concerns, stepwise refinement, functional independence</div></div>
<div class="flip"><div class="fr">Precision</div><div class="bk">TP / (TP + FP): how many flags are real</div></div>
</div>
`,
  quiz: [
    {q: "Why is information about where patterns were used in a system often lost?", o: ["Compilers delete it", "Poor documentation practices of the original developers", "Patterns change at runtime", "Patterns cannot be documented"], a: 1, w: "The slide blames poor documentation practices."},
    {q: "Why is machine learning useful for pattern discovery?", o: ["Patterns are always written identically", "The same pattern may be implemented in many ways", "ML needs no data", "It writes documentation automatically"], a: 1, w: "Because implementations vary, a learned recogniser generalises better than fixed rules."},
    {q: "The training set used for pattern recognition contains:", o: ["only good examples", "only bad examples", "both good and bad examples", "only test cases"], a: 2, w: "The system repeatedly examines good and bad examples using quantitative criteria."},
    {q: "Training sets are often derived from:", o: ["textbooks", "large open-source software systems", "user surveys", "hardware logs"], a: 1, w: "The slide cites large open-source systems available on the Internet."},
    {q: "The learning process continues until the system:", o: ["has seen every program in the world", "recognises most of the good patterns in the training set", "finds zero patterns", "runs for one hour"], a: 1, w: "Training repeats until most good patterns in the training set are recognised."},
    {q: "After training, the tool is used to:", o: ["locate patterns in new systems outside the training set", "delete bad code", "replace developers", "compile the code"], a: 0, w: "It locates patterns in new systems; results go into a repository."},
    {q: "To be useful, discovered patterns are collected in a:", o: ["compiler", "searchable repository", "test suite", "Gantt chart"], a: 1, w: "Ideally the repository can be searched for patterns applicable to developers' problems."},
    {q: "Which is a plausible quantitative criterion for detecting Singleton?", o: ["Number of comments", "Private constructor plus static self-typed field and accessor", "File size in KB", "Number of developers"], a: 1, w: "These structural signals together characterise Singleton."},
    {q: "Pattern-based design is used:", o: ["instead of architectural design", "in conjunction with architectural, component-level and UI design", "only in testing", "only by managers"], a: 1, w: "It is not used in a vacuum; other design techniques are used alongside."},
    {q: "Which is NOT one of the fundamental design concepts listed in 14.2.1?", o: ["Separation of concerns", "Stepwise refinement", "Functional independence", "Exhaustive testing"], a: 3, w: "The three named concepts are separation of concerns, stepwise refinement and functional independence."},
    {q: "Throughout design you should:", o: ["create new patterns for every problem", "apply existing patterns when they meet the needs of the design", "avoid patterns", "only use idioms"], a: 1, w: "Look for every opportunity to apply existing patterns rather than create new ones."},
    {q: "A tool flags 20 classes; 18 are real Observers; the code has 24 real Observers. Recall is:", o: ["0.90", "0.75", "0.82", "0.60"], a: 1, w: "Recall = 18/24 = 0.75 (precision would be 18/20 = 0.90)."},
    {q: "Software patterns are described in the slide as:", o: ["best-practice solutions to known problems", "random code fragments", "bugs", "test cases"], a: 0, w: "Exactly the slide's wording."}
  ],
  exam: [
    {q: "Explain how machine learning can be used for pattern discovery in existing software systems. Draw the process. (10 marks)", m: 10, ans: String.raw`<p><b>Motivation (2):</b> patterns are best-practice solutions; knowing where they are implemented helps maintenance, but this knowledge is lost through poor documentation. Automatic techniques can identify patterns present but undocumented.</p>
<p><b>Process (5):</b></p>
<ol><li>Build a training set of good and bad pattern examples, often from large open-source systems.</li><li>Describe them with quantitative criteria (e.g. constructor visibility, static members, delegation, collections of interface type).</li><li>The ML system repeatedly examines the training set until it recognises most of the good patterns.</li><li>The trained tool scans new systems outside the training set and locates patterns.</li><li>Found patterns go into a searchable repository developers use for their own problems.</li></ol>
<p><b>Diagram (2):</b> Open-source systems, then training set (good/bad), then metrics, then learner (loop), then trained detector, applied to a new system, then repository, then developers. (Draw as boxes and arrows as in the lesson figure.)</p>
<p><b>Why ML (1):</b> the same pattern can be implemented in many ways, so learned recognition generalises better than hand-written rules.</p>`},
    {q: "Why is knowledge of design patterns in an existing system valuable, and why is it often missing? (5 marks)", m: 5, ans: String.raw`<ul><li><b>Value (3):</b> shows the intent behind groups of classes; maintainers understand the design faster; changes can extend the pattern (e.g. add a new Observer) instead of breaking structure; supports reuse across projects.</li><li><b>Missing (2):</b> original developers often documented poorly; the design knowledge stays only in their heads and is lost when they leave; code alone does not state which pattern was intended, and the same pattern can look different in different implementations.</li></ul>`},
    {q: "Explain 'pattern-based design in context'. What concepts and practices influence it? (5 marks)", m: 5, ans: String.raw`<ul><li>Good designers recognise patterns that characterise a problem and patterns that can be combined into a solution; during design, apply existing patterns whenever they meet the design's needs instead of inventing new ones. (2)</li><li>It is not used in a vacuum: architectural, component-level and UI design concepts and techniques are used along with it. (1)</li><li>Decisions rest on quality guidelines and attributes, influenced by design concepts (<b>separation of concerns, stepwise refinement, functional independence</b>), achieved with heuristics and best practices (techniques, modelling notation). (2)</li></ul>`},
    {q: "A pattern detector is run on a legacy system that contains 60 real Adapter classes. It flags 45 classes, of which 36 are truly Adapters. Compute precision and recall and comment on the tool. (5 marks, practice)", m: 5, ans: String.raw`<ul><li>TP = 36, FP = 45 minus 36 = 9, FN = 60 minus 36 = 24. (1)</li><li>Precision $= 36/45 = 0.80$. (1.5)</li><li>Recall $= 36/60 = 0.60$. (1.5)</li><li>Comment (1): flags are mostly right, but 40% of Adapters are missed; the training set should include more varied Adapter implementations (different ways of delegation) and be retrained.</li></ul>`},
    {q: "Suggest quantitative criteria a learning tool could use to recognise the Observer and Composite patterns in source code. (5 marks)", m: 5, ans: String.raw`<p><b>Observer (2.5):</b> a class holds a collection whose element type is an interface; it has add/attach and remove/detach methods taking that interface; a method loops over the collection calling the same interface method (update/notify); several unrelated classes implement that interface.</p>
<p><b>Composite (2.5):</b> a class implements a component interface and also holds a collection of the same interface; its operations loop over children calling the same operation; leaf classes implement the interface without children.</p>
<p>Both should be learned from good and bad examples, because naming and structure vary between implementations.</p>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-x="t5"]');
    if (!box) return;
    var r = box.querySelector('[data-r]');
    box.querySelector('[data-go]').addEventListener('click', function () {
      var real = parseFloat(box.querySelector('[data-real]').value), flag = parseFloat(box.querySelector('[data-flag]').value), tp = parseFloat(box.querySelector('[data-tp]').value);
      if (!(real > 0) || !(flag > 0) || !(tp >= 0) || tp > real || tp > flag) { r.textContent = 'Check the numbers: "flagged and real" cannot exceed either of the other two, and counts must be positive.'; return; }
      var p = tp / flag, rc = tp / real, f = (p + rc) > 0 ? 2 * p * rc / (p + rc) : 0;
      r.textContent = 'TP = ' + tp + ', FP = ' + (flag - tp) + ', FN = ' + (real - tp) + '. Precision = ' + p.toFixed(3) + ', Recall = ' + rc.toFixed(3) + ', F1 = ' + f.toFixed(3) + '. ' + (rc < p ? 'The tool misses more than it falsely flags: improve recall with more varied good examples.' : 'The tool raises more false alarms than misses: add more bad examples to training.');
    });
  }
});
COURSE.lessons.push({
  id: 'm2-6',
  mod: 2,
  title: 'Requirements engineering: the seven tasks (inception to management)',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Requirements engineering (RE) is the bridge from what stakeholders need to design and construction. Your Module 2_6 slides (Pressman 7.1) define it and walk through its <b>seven tasks</b>: inception, elicitation, elaboration, negotiation, specification, validation and management. "Explain the requirements engineering tasks" is one of the most predictable 10-mark questions of the module.</p>

<h2>1. Why bother? The seductive arguments</h2>
<p>Developers often want to jump straight into code. Their arguments sound reasonable, and each contains some truth, but each is flawed and can lead to a failed project:</p>
<div class="tw"><table>
<tr><th class="l">Argument</th><th class="l">Grain of truth</th><th class="l">Flaw</th></tr>
<tr><td class="l">"Things will become clear as we build."</td><td class="l">Iteration does reveal needs</td><td class="l r">Without a base, early code is built on guesses and must be thrown away</td></tr>
<tr><td class="l">"Stakeholders only understand after seeing early versions."</td><td class="l">Prototypes help</td><td class="l r">You still need to know what to prototype and why</td></tr>
<tr><td class="l">"Things change so fast that detailed requirements are a waste."</td><td class="l">Change is real</td><td class="l r">Change must be managed, not ignored</td></tr>
<tr><td class="l">"Only a working program matters."</td><td class="l">Delivery is the goal</td><td class="l r">A working program that does the wrong thing has no value</td></tr>
</table></div>

<div class="box def"><p class="t">Definition</p>
<p><b>Requirements engineering</b> is the broad spectrum of tasks and techniques that lead to an understanding of requirements. It is a major software engineering action that <b>begins during the communication activity and continues into the modeling activity</b>. It establishes a solid base for design and construction, and must be adapted to the needs of the process, the project, the product and the people.</p></div>

<h2>2. The seven tasks at a glance</h2>
<svg viewBox="0 0 680 270" class="fig" role="img" aria-label="Seven requirements engineering tasks: inception, elicitation, elaboration, negotiation, specification, validation in a flow with feedback arrows, and requirements management running underneath all of them">
<defs><marker id="a61" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<rect x="8" y="40" width="96" height="62" rx="10" class="s-blue f-blue" stroke-width="2"/><text x="56" y="66" text-anchor="middle" font-size="13" font-weight="bold" class="t-blue">1 Inception</text><text x="56" y="84" text-anchor="middle" font-size="10" fill="currentColor">basic understanding</text>
<rect x="120" y="40" width="96" height="62" rx="10" class="s-teal f-teal" stroke-width="2"/><text x="168" y="66" text-anchor="middle" font-size="13" font-weight="bold" class="t-teal">2 Elicitation</text><text x="168" y="84" text-anchor="middle" font-size="10" fill="currentColor">draw out needs, goals</text>
<rect x="232" y="40" width="100" height="62" rx="10" class="s-green f-green" stroke-width="2"/><text x="282" y="66" text-anchor="middle" font-size="13" font-weight="bold" class="t-green">3 Elaboration</text><text x="282" y="84" text-anchor="middle" font-size="10" fill="currentColor">refined model</text>
<rect x="348" y="40" width="100" height="62" rx="10" class="s-amber f-amber" stroke-width="2"/><text x="398" y="66" text-anchor="middle" font-size="13" font-weight="bold" class="t-amber">4 Negotiation</text><text x="398" y="84" text-anchor="middle" font-size="10" fill="currentColor">rank, resolve conflicts</text>
<rect x="464" y="40" width="100" height="62" rx="10" class="s-purple f-purple" stroke-width="2"/><text x="514" y="66" text-anchor="middle" font-size="12" font-weight="bold" class="t-purple">5 Specification</text><text x="514" y="84" text-anchor="middle" font-size="10" fill="currentColor">document / models</text>
<rect x="580" y="40" width="94" height="62" rx="10" class="s-pink f-pink" stroke-width="2"/><text x="627" y="66" text-anchor="middle" font-size="13" font-weight="bold" class="t-pink">6 Validation</text><text x="627" y="84" text-anchor="middle" font-size="10" fill="currentColor">review quality</text>
<line x1="104" y1="71" x2="118" y2="71" class="s-gray" stroke-width="2" marker-end="url(#a61)"/>
<line x1="216" y1="71" x2="230" y2="71" class="s-gray" stroke-width="2" marker-end="url(#a61)"/>
<line x1="332" y1="71" x2="346" y2="71" class="s-gray" stroke-width="2" marker-end="url(#a61)"/>
<line x1="448" y1="71" x2="462" y2="71" class="s-gray" stroke-width="2" marker-end="url(#a61)"/>
<line x1="564" y1="71" x2="578" y2="71" class="s-gray" stroke-width="2" marker-end="url(#a61)"/>
<path d="M627 40 C 627 5, 168 5, 168 38" fill="none" class="s-red" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#a61)"/>
<text x="400" y="18" text-anchor="middle" font-size="11" class="t-red">errors, omissions, conflicts found: iterate</text>
<rect x="8" y="150" width="666" height="50" rx="10" class="s-red f-red" stroke-width="2"/>
<text x="341" y="172" text-anchor="middle" font-size="13" font-weight="bold" class="t-red">7 Requirements management (throughout the life of the system)</text>
<text x="341" y="190" text-anchor="middle" font-size="11" fill="currentColor">identify, control and track requirements and their changes (like SCM); traceability</text>
<line x1="56" y1="102" x2="56" y2="148" class="s-red" stroke-dasharray="3 3"/><line x1="168" y1="102" x2="168" y2="148" class="s-red" stroke-dasharray="3 3"/><line x1="282" y1="102" x2="282" y2="148" class="s-red" stroke-dasharray="3 3"/><line x1="398" y1="102" x2="398" y2="148" class="s-red" stroke-dasharray="3 3"/><line x1="514" y1="102" x2="514" y2="148" class="s-red" stroke-dasharray="3 3"/><line x1="627" y1="102" x2="627" y2="148" class="s-red" stroke-dasharray="3 3"/>
<text x="341" y="230" text-anchor="middle" font-size="12" class="t-mute">boundaries are "muddy": some tasks run in parallel, all are adapted to the project,</text>
<text x="341" y="248" text-anchor="middle" font-size="12" class="t-mute">expect a bit of design during requirements work and a bit of requirements work during design</text>
</svg>

<div class="box tip"><p class="t">Memory aid</p><p><b>I E E N S V M</b>: "<i>I Eat Eggs Nightly, Some Very Mild</i>" = Inception, Elicitation, Elaboration, Negotiation, Specification, Validation, Management.</p></div>

<h2>3. Each task in detail</h2>
<h3>Task 1: Inception</h3>
<p>Most projects begin with an <b>identified business need</b> or a newly discovered market or service. At inception you establish a <b>basic understanding of the problem, the people who want a solution, and the nature of the solution desired</b>. Communication between all stakeholders and the software team is established to begin collaboration. (Identifying stakeholders and asking context-free questions is covered in the next lesson.)</p>

<h3>Task 2: Elicitation</h3>
<p>"Ask the customer what they want" sounds simple but is very hard. Elicitation asks stakeholders for the objectives, what is to be accomplished, how the product fits business needs and how it will be used day to day.</p>
<div class="box def"><p class="t">Goal</p><p>A <b>goal</b> is a long-term aim that a system or product must achieve. Goals may be functional or non-functional (reliability, security, usability). They explain requirements to stakeholders and help manage conflicts; they should be precise and serve as the basis for elaboration, verification and validation, conflict management, negotiation, explanation and evolution.</p></div>
<p>Your job: engage stakeholders, encourage them to share goals honestly, set a <b>prioritisation mechanism</b>, and create a design rationale for a potential architecture. Elicitation must be <b>agile</b>: ideas should flow smoothly and new requirements will keep emerging during iterative development.</p>

<h3>Task 3: Elaboration</h3>
<p>Develops a <b>refined requirements model</b> of software function, behaviour and information. It is driven by <b>user scenarios</b> from elicitation: each scenario is parsed to extract <b>analysis classes</b> (business-domain entities visible to the user); their attributes and services are defined; relationships and collaborations are identified. Know when to stop: describe the problem firmly enough for design, then move on; do not obsess over unnecessary details.</p>

<h3>Task 4: Negotiation</h3>
<p>Customers often ask for more than resources allow, and different users propose <b>conflicting requirements</b>. Stakeholders are asked to <b>rank</b> requirements and discuss conflicts in priority. Use an <b>iterative approach</b>: prioritise, assess <b>cost and risk</b>, address conflicts, so requirements are <b>eliminated, combined or modified</b>.</p>
<div class="box formula"><p class="t">Negotiation rule</p><p>There should be <b>no winner and no loser</b>. Both sides win because they agree a "deal" both can live with (<b>win-win</b>).</p></div>

<h3>Task 5: Specification</h3>
<p>"Specification" means different things to different people. It can be:</p>
<div class="cards">
<div class="card2 blue"><b>Written document</b>Natural language, often a standard SRS template (e.g. IEEE).</div>
<div class="card2 purple"><b>Graphical models</b>UML use case, class, activity diagrams.</div>
<div class="card2 teal"><b>Formal mathematical model</b>Precise, for safety-critical parts.</div>
<div class="card2 green"><b>Usage scenarios</b>May be enough for small, well-understood systems.</div>
<div class="card2 amber"><b>Prototype</b>A working model as the specification.</div>
<div class="card2 pink"><b>Any combination</b>For large systems, a written document plus graphical models is often best.</div>
</div>
<p>A standard template gives consistency, but formality and format should vary with the <b>size and complexity</b> of the software.</p>

<h3>Task 6: Validation</h3>
<p>Work products are assessed for quality. A key concern is <b>consistency</b>. Validation checks that all requirements are stated <b>unambiguously</b>, that <b>inconsistencies, omissions and errors</b> are detected and corrected, and that the work products <b>conform to standards</b> for the process, project and product.</p>
<p>The primary mechanism is the <b>technical review</b>, by a team of software engineers, customers, users and other stakeholders who look for errors in content or interpretation, areas needing clarification, missing information, inconsistencies, conflicting requirements and unrealistic (unachievable) requirements.</p>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">Validate two "innocent" requirements: (A) "The software should be user friendly." (B) "The probability of a successful unauthorized database intrusion should be less than 0.0001."</p>
<p class="sol">Solution</p>
<ol><li>(A) is too <b>vague</b> to test: what exactly is "user friendly"? It must be quantified or qualified, e.g. "a first-time user completes registration in under 3 minutes without help".</li><li>(B) is quantitative, but <b>intrusion testing to show a probability below 0.0001 is difficult and time-consuming</b>.</li><li>For (B) ask: is this level of security warranted for this application? Could complementary security requirements (password protection, specialised handshaking) replace the numeric one?</li></ol>
<p class="ans">Answer: (A) fails testability; (B) is measurable but possibly unrealistic to verify, so reconsider or replace with verifiable security requirements.</p></div>

<h3>The requirements validation checklist (11 questions)</h3>
<div class="tw"><table>
<tr><th>#</th><th class="l">Question</th><th class="l">Property checked</th></tr>
<tr><td>1</td><td class="l">Are requirements stated clearly? Can they be misinterpreted?</td><td class="l b">Clarity, unambiguity</td></tr>
<tr><td>2</td><td class="l">Is the source (person, regulation, document) identified? Was the final statement checked against it?</td><td class="l b">Source</td></tr>
<tr><td>3</td><td class="l">Is the requirement bounded in quantitative terms?</td><td class="l g">Measurability</td></tr>
<tr><td>4</td><td class="l">What other requirements relate to it? Noted via a cross-reference matrix?</td><td class="l p">Relationships</td></tr>
<tr><td>5</td><td class="l">Does it violate any system domain constraints?</td><td class="l y">Feasibility</td></tr>
<tr><td>6</td><td class="l">Is it testable? Can we specify tests (validation criteria)?</td><td class="l g">Testability</td></tr>
<tr><td>7</td><td class="l">Is it traceable to any system model created?</td><td class="l p">Traceability</td></tr>
<tr><td>8</td><td class="l">Is it traceable to overall system and product objectives?</td><td class="l p">Traceability</td></tr>
<tr><td>9</td><td class="l">Is the specification structured for easy understanding, reference and translation into technical work products?</td><td class="l b">Structure</td></tr>
<tr><td>10</td><td class="l">Has an index been created?</td><td class="l b">Structure</td></tr>
<tr><td>11</td><td class="l">Are performance, behaviour and operational requirements clearly stated? Which appear implicit?</td><td class="l y">Completeness</td></tr>
</table></div>

<h3>Task 7: Requirements management</h3>
<p>Requirements change, and the desire to change them persists throughout the life of the system. <b>Requirements management</b> is a set of activities that help the team <b>identify, control and track requirements and changes</b> at any time as the project proceeds. Many of these activities are identical to <b>software configuration management (SCM)</b>.</p>
<p>A key tool is the <b>traceability matrix</b> (section 7.2.6): rows are requirements, columns are other work products (design elements, test cases), and a mark shows a link.</p>
<div class="tw"><table>
<tr><th class="l">Requirement</th><th>LoginUI</th><th>ExamService</th><th>TimerComponent</th><th>Test T1</th><th>Test T2</th></tr>
<tr><td class="l">R1 Student logs in</td><td class="g">X</td><td></td><td></td><td class="g">X</td><td></td></tr>
<tr><td class="l">R2 Exam auto-submits at time-out</td><td></td><td class="g">X</td><td class="g">X</td><td></td><td class="g">X</td></tr>
<tr class="hl"><td class="l">R3 Results within 24 h</td><td></td><td></td><td></td><td class="r">?</td><td class="r">?</td></tr>
</table></div>
<p>The highlighted row has no design element and no test: the matrix exposes a requirement nobody has realised. When R2 changes, the matrix shows that ExamService, TimerComponent and T2 must be revisited. As requirements and work products grow, keeping the matrix up to date gets harder, but some means of tracking impact and evolution is essential.</p>

<h2>4. More worked examples</h2>
<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Name the RE task: (a) the hostel warden and students disagree on whether the room-allocation app should allow room swaps; a meeting ranks the request and agrees on swaps only within the same block. (b) The team parses "student pays fees and selects a room" into classes Student, Room, Payment with attributes. (c) A review finds R7 and R12 contradict each other. (d) The dean decides to build the app after a survey shows long queues.</p>
<p class="sol">Solution</p>
<ol><li>(a) ranking, conflict resolution, a compromise both accept: <b>negotiation</b>.</li><li>(b) extracting analysis classes from scenarios: <b>elaboration</b>.</li><li>(c) reviewing for inconsistency: <b>validation</b>.</li><li>(d) identified business need, basic understanding: <b>inception</b>.</li></ol>
<p class="ans">Answer: negotiation, elaboration, validation, inception.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Apply all seven tasks to a college "Online Examination System" (students log in, attempt timed exams, submit; system must handle many simultaneous users).</p>
<p class="sol">Solution</p>
<ol><li><b>Inception:</b> need: remote exams; stakeholders: students, faculty, exam cell, IT; nature: web app.</li><li><b>Elicitation:</b> interviews and a facilitated meeting; goals: fair exams, no data loss, quick results.</li><li><b>Elaboration:</b> scenarios "attempt exam", "auto-submit"; classes Student, Exam, Question, Response, Result.</li><li><b>Negotiation:</b> faculty want webcam proctoring, IT says bandwidth is limited; agree on proctoring only for final exams.</li><li><b>Specification:</b> SRS with use case diagram and NFRs (e.g. 10,000 concurrent users, response under 2 s).</li><li><b>Validation:</b> technical review with the checklist; "secure" rewritten as "answers encrypted in transit and at rest".</li><li><b>Management:</b> change requests (e.g. negative marking added) logged, impact assessed with the traceability matrix.</li></ol>
<p class="ans">Answer: as above; one line per task with a project-specific example scores full marks.</p></div>

<h2>5. Practice tool</h2>
<div class="tool" data-x="t6"><p class="tt">Which RE task? <span>tap the task the activity belongs to</span></p>
<div class="out" data-q>...</div>
<div class="row" data-opts></div>
<div class="out" data-r></div>
<div class="row"><button type="button" class="btn p" data-new>New activity</button></div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Listing the tasks as strictly sequential. They <b>overlap</b>, some run in parallel, and management runs throughout.</li>
<li>Confusing <b>elicitation</b> (getting requirements from stakeholders) with <b>elaboration</b> (refining them into an analysis model).</li>
<li>Treating "specification" as only a written SRS. It may be models, scenarios, a formal model, a prototype, or a mix.</li>
<li>Saying negotiation produces a winner. Effective negotiation is <b>win-win</b>.</li>
<li>Mixing UP phases (inception, elaboration, construction, transition, Module 1) with RE tasks. Two names are shared but the lists differ.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">RE begins and continues in which activities?</div><div class="bk">Begins in communication, continues into modeling</div></div>
<div class="flip"><div class="fr">Inception</div><div class="bk">Basic understanding of problem, people, nature of solution; start communication</div></div>
<div class="flip"><div class="fr">Elicitation</div><div class="bk">Draw out objectives, goals and usage from stakeholders; prioritise</div></div>
<div class="flip"><div class="fr">Goal</div><div class="bk">Long-term aim a system must achieve (functional or non-functional)</div></div>
<div class="flip"><div class="fr">Elaboration</div><div class="bk">Refined model: scenarios parsed into analysis classes, attributes, services, relationships</div></div>
<div class="flip"><div class="fr">Negotiation</div><div class="bk">Rank, assess cost and risk, resolve conflicts: win-win</div></div>
<div class="flip"><div class="fr">Specification forms</div><div class="bk">Document, graphical models, formal model, scenarios, prototype, or a combination</div></div>
<div class="flip"><div class="fr">Primary validation mechanism</div><div class="bk">Technical review</div></div>
<div class="flip"><div class="fr">Requirements management</div><div class="bk">Identify, control, track requirements and changes; like SCM</div></div>
<div class="flip"><div class="fr">Traceability matrix</div><div class="bk">Rows: requirements; columns: work products; marks show links</div></div>
</div>
`,
  quiz: [
    {q: "Requirements engineering begins during which framework activity?", o: ["Planning", "Communication", "Construction", "Deployment"], a: 1, w: "It begins during communication and continues into modeling."},
    {q: "How many tasks does requirements engineering have in your slides?", o: ["5", "6", "7", "8"], a: 2, w: "Inception, elicitation, elaboration, negotiation, specification, validation, management."},
    {q: "Establishing a basic understanding of the problem, the people who want a solution and the nature of the solution happens in:", o: ["Inception", "Elaboration", "Validation", "Management"], a: 0, w: "That is the description of inception."},
    {q: "A long-term aim that a system must achieve is called a:", o: ["use case", "goal", "constraint", "scenario"], a: 1, w: "Goals may be functional or non-functional and guide elicitation and negotiation."},
    {q: "Parsing user scenarios to extract analysis classes happens during:", o: ["Elicitation", "Elaboration", "Specification", "Inception"], a: 1, w: "Elaboration refines the model; scenarios are parsed for analysis classes, attributes and services."},
    {q: "Ranking requirements and reconciling conflicts so that both sides can live with the deal is:", o: ["Validation", "Negotiation", "Elaboration", "Management"], a: 1, w: "Negotiation aims at a win-win result."},
    {q: "Which is NOT listed as a possible form of a specification?", o: ["Formal mathematical model", "Prototype", "Collection of usage scenarios", "Compiled executable of the final product"], a: 3, w: "A specification may be a document, models, formal model, scenarios, prototype or a combination, not the finished product."},
    {q: "The primary requirements validation mechanism is:", o: ["unit testing", "the technical review", "a Gantt chart", "pair programming"], a: 1, w: "Validation relies mainly on technical reviews with engineers, customers and users."},
    {q: "'The software should be user friendly' fails validation because it is:", o: ["too costly", "too vague to test", "a design decision", "a functional requirement"], a: 1, w: "It must be quantified or qualified to be testable."},
    {q: "The intrusion-probability requirement (< 0.0001) is problematic because:", o: ["it is vague", "testing it is difficult and time-consuming, and it may not be warranted", "it is functional", "it has no number"], a: 1, w: "It is quantitative, but verifying it is hard; complementary requirements may be better."},
    {q: "Requirements management activities are largely identical to:", o: ["software configuration management", "unit testing", "risk estimation", "UI design"], a: 0, w: "The slide says many are identical to SCM techniques."},
    {q: "In a traceability matrix, rows usually are:", o: ["test results", "requirements", "developers", "dates"], a: 1, w: "Rows are labelled by requirement names, columns by work products."},
    {q: "A key concern during requirements validation is:", o: ["speed", "consistency", "colour scheme", "code coverage"], a: 1, w: "Use the analysis model to ensure requirements are consistently stated."},
    {q: "Which statement about the seven tasks is correct?", o: ["They must be done strictly one after another", "Some occur in parallel and all are adapted to the project", "Management happens only at the end", "Validation happens before elicitation"], a: 1, w: "The slide says boundaries are muddy, some tasks are parallel and all are adapted."},
    {q: "Spot the error: 'In negotiation one stakeholder must win and the other must lose.'", o: ["Correct", "Wrong: effective negotiation has no winner and no loser", "Wrong: there is no negotiation task", "Wrong: only managers negotiate"], a: 1, w: "Both sides win with a deal they can live with."},
    {q: "'Is the requirement bounded in quantitative terms?' is from the:", o: ["validation checklist", "pattern template", "coding principles", "UP phases"], a: 0, w: "It is question 3 of the requirements validation checklist."}
  ],
  exam: [
    {q: "Explain the seven distinct tasks of requirements engineering. (10 marks)", m: 10, ans: String.raw`<p><b>Intro (1):</b> RE is the set of tasks and techniques leading to an understanding of requirements; it begins in communication and continues into modeling; tasks overlap and are adapted to the project.</p>
<ol>
<li><b>Inception (1):</b> project starts from a business need; establish basic understanding of the problem, the people wanting a solution, the nature of the solution; start communication with stakeholders.</li>
<li><b>Elicitation (1.5):</b> ask stakeholders for objectives, how the product fits business needs and how it will be used; understand <b>goals</b> (long-term aims, functional or NFR); prioritise; hard because of problems of scope, understanding and volatility.</li>
<li><b>Elaboration (1.5):</b> build a refined requirements model of function, behaviour and information from user scenarios; extract analysis classes, attributes, services, relationships; stop when the base is firm enough for design.</li>
<li><b>Negotiation (1):</b> rank requirements, discuss conflicts, assess cost and risk; eliminate, combine or modify; win-win.</li>
<li><b>Specification (1):</b> written document, graphical models, formal model, usage scenarios, prototype or combination; formality depends on size and complexity (e.g. IEEE SRS template).</li>
<li><b>Validation (1.5):</b> check that requirements are unambiguous, consistent, complete, conform to standards; technical review by engineers, customers and users; use a checklist.</li>
<li><b>Management (1.5):</b> identify, control and track requirements and changes throughout the life of the system; like SCM; traceability matrices.</li>
</ol>`},
    {q: "What is requirements validation? Explain the requirements validation checklist with an example of a requirement that fails it. (5 marks)", m: 5, ans: String.raw`<p><b>Validation (2):</b> assessing RE work products for quality: requirements stated unambiguously; inconsistencies, omissions and errors found and corrected; conformance to process, project and product standards. Main mechanism: technical review by engineers, customers, users and other stakeholders.</p>
<p><b>Checklist (2):</b> clear and not misinterpretable; source identified; bounded quantitatively; related requirements cross-referenced; no domain-constraint violation; testable; traceable to system models and to product objectives; well structured; indexed; performance, behaviour and operational requirements stated, implicit ones identified.</p>
<p><b>Example (1):</b> "The portal should load quickly" fails Q1 (ambiguous), Q3 (not quantified) and Q6 (not testable). Rewrite: "95% of portal pages load within 2 seconds on a 10 Mbps connection".</p>`},
    {q: "Case study: VIT plans a hostel room-allocation app. Students choose rooms by CGPA rank, wardens approve swaps, and parents receive confirmation SMS. Apply each of the seven requirements engineering tasks to this project with a concrete example. (10 marks)", m: 10, ans: String.raw`<div class="tw"><table><tr><th class="l">Task</th><th class="l">Applied to the hostel app</th></tr>
<tr><td class="l b">Inception</td><td class="l">Need: long queues and errors in manual allocation. Stakeholders: students, wardens, hostel office, parents, IT. Basic idea: web + mobile app.</td></tr>
<tr><td class="l b">Elicitation</td><td class="l">Interviews with wardens, questionnaire to 500 students, facilitated meeting. Goals: fair allocation, no double booking, confirmation within 1 minute.</td></tr>
<tr><td class="l g">Elaboration</td><td class="l">Scenarios "choose room", "request swap"; classes Student (regNo, CGPA), Room (block, capacity), Allocation, SwapRequest; behaviour of a SwapRequest (pending, approved, rejected).</td></tr>
<tr><td class="l y">Negotiation</td><td class="l">Students want unlimited swaps; wardens want none. Ranked and agreed: one swap per semester, same block only.</td></tr>
<tr><td class="l p">Specification</td><td class="l">SRS (IEEE template) with use case diagram, class diagram and NFRs such as "2,000 concurrent users during allocation window".</td></tr>
<tr><td class="l p">Validation</td><td class="l">Review meeting finds "rooms allocated fairly" is vague; rewritten as "rooms offered in descending CGPA order; ties broken by registration time".</td></tr>
<tr><td class="l r">Management</td><td class="l">New request: AC rooms cost extra. Change logged, impact traced (Room class, payment module, tests), approved for next release.</td></tr></table></div>
<p>(About 1.4 marks per task: definition clause plus example.)</p>`},
    {q: "Explain the different forms a requirements specification can take. When is a formal written SRS preferred over usage scenarios? (5 marks)", m: 5, ans: String.raw`<ul><li><b>Forms (3):</b> written document (natural language, possibly from a standard template such as IEEE SRS); set of graphical models (UML); formal mathematical model; collection of usage scenarios; prototype; any combination.</li><li><b>When formal SRS (2):</b> for large, complex systems, with many stakeholders or contractual/safety needs, a written document combining natural language and graphical models is best and a template gives consistency. For smaller products in well-understood technical environments, usage scenarios may be all that is required. Formality should scale with size and complexity.</li></ul>`},
    {q: "What is requirements negotiation? Describe how conflicting requirements are resolved, with an example. (5 marks)", m: 5, ans: String.raw`<ul><li><b>Why (1):</b> customers ask for more than resources allow; different users propose conflicting requirements, each "essential for our special needs".</li><li><b>How (2):</b> stakeholders rank requirements and discuss conflicts in priority; iteratively prioritise, assess cost and risk, address internal conflicts; requirements are eliminated, combined or modified.</li><li><b>Win-win (1):</b> no winner and no loser; both sides accept a deal they can live with.</li><li><b>Example (1):</b> in a library app, librarians want a 7-day loan, students want 30 days; after ranking and cost/risk discussion they agree on 14 days with one online renewal.</li></ul>`},
    {q: "What is requirements management? Explain the use of a traceability matrix with an example. (5 marks)", m: 5, ans: String.raw`<p><b>Requirements management (2):</b> requirements change throughout a system's life; requirements management is a set of activities to identify, control and track requirements and changes at any time; similar to SCM (identification, change control, version control, status reporting).</p>
<p><b>Traceability matrix (3):</b> rows = requirements, columns = work products (design elements, test cases); a mark means a link. Example:</p>
<div class="tw"><table><tr><th class="l">Req</th><th>CartService</th><th>PaymentService</th><th>TC-05</th></tr><tr><td class="l">R1 Add to cart</td><td class="g">X</td><td></td><td></td></tr><tr><td class="l">R2 Pay by UPI</td><td></td><td class="g">X</td><td class="g">X</td></tr></table></div>
<p>Uses: continuity between phases, checking every requirement is covered by design and tests, and impact analysis when R2 changes. Hard to keep up to date as numbers grow.</p>`},
    {q: "'We don't need requirements engineering; things will become clear as we build.' Critically evaluate this argument. (5 marks)", m: 5, ans: String.raw`<ul><li>The slide calls such arguments seductive because they contain elements of truth: iteration does reveal needs, and stakeholders understand better after seeing early versions. (2)</li><li>But they are flawed: without understanding requirements, early code is built on guesses; rework grows; change is uncontrolled; the product may work but not meet customer needs, leading to project failure. (2)</li><li>Balanced view: do RE iteratively and in proportion to the project (agile elicitation, prototypes), but always establish a solid base for design and construction. (1)</li></ul>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-x="t6"]');
    if (!box) return;
    var names = ['Inception', 'Elicitation', 'Elaboration', 'Negotiation', 'Specification', 'Validation', 'Management'];
    var items = [
      ['A survey shows parents want to track school buses; the principal approves a project and names the stakeholders.', 0, 'Business need identified, basic understanding: inception.'],
      ['Analysts interview drivers, parents and the transport office about what the tracking app must do.', 1, 'Drawing requirements and goals out of stakeholders: elicitation.'],
      ['The scenario "parent checks bus location" is parsed into classes Bus, Route, Stop, Parent with attributes.', 2, 'Refining scenarios into analysis classes: elaboration.'],
      ['Parents want live location every second; the budget allows updates every 30 seconds. They agree on 10 seconds during school hours.', 3, 'Ranking and compromise on conflicting needs: negotiation.'],
      ['The team writes an SRS with use case diagrams and a table of non-functional requirements.', 4, 'Documenting requirements: specification.'],
      ['A review team finds that requirement 14 contradicts requirement 3 and that "fast" is not measurable.', 5, 'Checking consistency and testability: validation.'],
      ['Six months later a new state law requires data retention for one year; the change is logged and its impact traced.', 6, 'Controlling and tracking changes: management.'],
      ['The team decides the spec for a small, well-understood app can be just a set of usage scenarios.', 4, 'Choosing the form of the spec: specification.'],
      ['Stakeholders are asked to rank 40 requested features by priority before the next meeting.', 3, 'Ranking is part of negotiation.'],
      ['Every requirement is linked to the design elements and test cases that realise it.', 6, 'Traceability supports requirements management.']
    ];
    var q = box.querySelector('[data-q]'), opts = box.querySelector('[data-opts]'), r = box.querySelector('[data-r]');
    var cur = -1;
    names.forEach(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn'; b.textContent = n;
      b.addEventListener('click', function () {
        if (cur < 0) return;
        var it = items[cur];
        r.textContent = (i === it[1] ? 'Correct. ' : 'Not quite: it is ' + names[it[1]] + '. ') + it[2];
      });
      opts.appendChild(b);
    });
    function show() { var n; do { n = Math.floor(Math.random() * items.length); } while (n === cur); cur = n; q.textContent = items[cur][0]; r.textContent = ''; }
    box.querySelector('[data-new]').addEventListener('click', show);
    show();
  }
});
COURSE.lessons.push({
  id: 'm2-7',
  mod: 2,
  title: 'Requirements gathering: groundwork, collaborative meetings, elicitation techniques and prototyping',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">How do you actually get requirements out of people? This lesson follows your slides 7.2 to 7.3 (Module 2_8 "Requirement gathering" and 7.3): establishing the groundwork, the questions to ask first, the <b>collaborative requirements gathering</b> meeting (SafeHome example), usage scenarios and elicitation work products. It adds the common elicitation techniques and <b>prototyping</b>, which both past CSI1007 papers asked about.</p>

<h2>1. Establishing the groundwork</h2>
<div class="box def"><p class="t">Stakeholder</p><p>"Anyone who benefits in a direct or indirect way from the system which is being developed" (Sommerville and Sawyer). Usual suspects: business operations managers, product managers, marketing, internal and external customers, end users, consultants, product engineers, software engineers, support and maintenance engineers. Ask every stakeholder: "<b>Whom else do you think I should talk to?</b>"</p></div>

<svg viewBox="0 0 640 260" class="fig" role="img" aria-label="Multiple viewpoints around a proposed system: marketing wants exciting features, managers want budget and deadline, end users want easy familiar features, software engineers want infrastructure, support engineers want maintainability">
<ellipse cx="320" cy="130" rx="95" ry="42" class="s-acc f-acc" stroke-width="2"/>
<text x="320" y="126" text-anchor="middle" font-size="14" font-weight="bold" class="t-acc">Proposed</text><text x="320" y="144" text-anchor="middle" font-size="14" font-weight="bold" class="t-acc">system</text>
<rect x="10" y="15" width="180" height="52" rx="8" class="s-pink f-pink"/><text x="100" y="37" text-anchor="middle" font-size="12" class="t-pink">Marketing</text><text x="100" y="55" text-anchor="middle" font-size="11" fill="currentColor">exciting, easy-to-sell features</text>
<rect x="450" y="15" width="180" height="52" rx="8" class="s-amber f-amber"/><text x="540" y="37" text-anchor="middle" font-size="12" class="t-amber">Business managers</text><text x="540" y="55" text-anchor="middle" font-size="11" fill="currentColor">within budget, meets market window</text>
<rect x="10" y="190" width="180" height="52" rx="8" class="s-green f-green"/><text x="100" y="212" text-anchor="middle" font-size="12" class="t-green">End users</text><text x="100" y="230" text-anchor="middle" font-size="11" fill="currentColor">familiar, easy to learn and use</text>
<rect x="450" y="190" width="180" height="52" rx="8" class="s-blue f-blue"/><text x="540" y="212" text-anchor="middle" font-size="12" class="t-blue">Software engineers</text><text x="540" y="230" text-anchor="middle" font-size="11" fill="currentColor">invisible infrastructure</text>
<rect x="230" y="210" width="180" height="45" rx="8" class="s-purple f-purple"/><text x="320" y="230" text-anchor="middle" font-size="12" class="t-purple">Support engineers</text><text x="320" y="246" text-anchor="middle" font-size="11" fill="currentColor">maintainability</text>
<line x1="190" y1="50" x2="240" y2="105" class="s-pink" stroke-width="2"/><line x1="450" y1="50" x2="400" y2="105" class="s-amber" stroke-width="2"/>
<line x1="190" y1="210" x2="240" y2="155" class="s-green" stroke-width="2"/><line x1="450" y1="210" x2="400" y2="155" class="s-blue" stroke-width="2"/>
<line x1="320" y1="210" x2="320" y2="172" class="s-purple" stroke-width="2"/>
</svg>
<ul>
<li><b>Recognising multiple viewpoints:</b> each group wants different things, so requirements may be inconsistent or conflict. Categorise all information (including conflicts) so decision makers can choose an internally consistent set.</li>
<li><b>Working toward collaboration:</b> find areas of <b>commonality</b> and areas of <b>conflict</b>. Collaboration is not "requirements by committee": often a strong <b>project champion</b> (business manager or senior technologist) makes the final decision.</li>
</ul>

<h3>Asking the first questions</h3>
<div class="cards">
<div class="card2 blue"><b>Context-free questions (stakeholders, goals, benefits)</b>Who is behind the request for this work? Who will use the solution? What will be the economic benefit of a successful solution? Is there another source for the solution you need?</div>
<div class="card2 green"><b>Understanding the problem</b>How would you characterise "good" output from a successful solution? What problem(s) will this solution address? Can you show me (or describe) the business environment in which it will be used? Will special performance issues or constraints affect the approach?</div>
<div class="card2 purple"><b>Meta-questions (Gause and Weinberg)</b>Are you the right person to answer these questions? Are your answers "official"? Are my questions relevant to your problem? Am I asking too many questions? Can anyone else provide additional information? Should I be asking you anything else?</div>
</div>
<div class="box warn"><p class="t">Q&amp;A has limits</p><p>A question-and-answer meeting should be used for the <b>first encounter only</b>, then replaced by a format that combines problem solving, negotiation and specification: collaborative requirements gathering.</p></div>

<h2>2. Collaborative requirements gathering (7.3.1)</h2>
<div class="box def"><p class="t">Basic guidelines</p>
<ol>
<li>Meetings (real or virtual) are attended by <b>both software engineers and other stakeholders</b>.</li>
<li><b>Rules for preparation and participation</b> are established.</li>
<li>An <b>agenda</b> formal enough to cover all important points but informal enough to encourage the free flow of ideas.</li>
<li>A <b>facilitator</b> (customer, developer or outsider) controls the meeting.</li>
<li>A <b>definition mechanism</b> (worksheets, flip charts, wall stickers, electronic bulletin board, chat room, virtual forum) is used.</li>
</ol>
<p><b>Goal:</b> identify the problem, propose elements of the solution, negotiate different approaches, and specify a preliminary set of solution requirements.</p></div>

<svg viewBox="0 0 680 300" class="fig" role="img" aria-label="Flow of a collaborative requirements gathering meeting: product request distributed, each attendee makes lists of objects, services, constraints and performance criteria, lists presented without critique, combined list, facilitated discussion to consensus list, mini-specifications and use cases, issues list">
<defs><marker id="a71" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<rect x="10" y="20" width="150" height="62" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="85" y="45" text-anchor="middle" font-size="12" class="t-blue">1 Product request</text><text x="85" y="62" text-anchor="middle" font-size="11" fill="currentColor">1-2 pages, sent</text><text x="85" y="76" text-anchor="middle" font-size="11" fill="currentColor">before the meeting</text>
<rect x="190" y="20" width="150" height="62" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="265" y="42" text-anchor="middle" font-size="12" class="t-teal">2 Individual lists</text><text x="265" y="59" text-anchor="middle" font-size="10" fill="currentColor">objects, services,</text><text x="265" y="73" text-anchor="middle" font-size="10" fill="currentColor">constraints, performance</text>
<rect x="370" y="20" width="150" height="62" rx="8" class="s-green f-green" stroke-width="2"/><text x="445" y="45" text-anchor="middle" font-size="12" class="t-green">3 Present lists</text><text x="445" y="62" text-anchor="middle" font-size="11" fill="currentColor">NO critique or</text><text x="445" y="76" text-anchor="middle" font-size="11" fill="currentColor">debate allowed</text>
<rect x="550" y="20" width="120" height="62" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="610" y="45" text-anchor="middle" font-size="12" class="t-amber">4 Combined list</text><text x="610" y="62" text-anchor="middle" font-size="10" fill="currentColor">remove duplicates,</text><text x="610" y="76" text-anchor="middle" font-size="10" fill="currentColor">delete nothing</text>
<rect x="490" y="150" width="180" height="62" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="580" y="175" text-anchor="middle" font-size="12" class="t-purple">5 Facilitated discussion</text><text x="580" y="192" text-anchor="middle" font-size="11" fill="currentColor">shorten, lengthen, reword</text><text x="580" y="206" text-anchor="middle" font-size="11" fill="currentColor">into a CONSENSUS list</text>
<rect x="260" y="150" width="190" height="62" rx="8" class="s-pink f-pink" stroke-width="2"/><text x="355" y="175" text-anchor="middle" font-size="12" class="t-pink">6 Mini-specifications</text><text x="355" y="192" text-anchor="middle" font-size="11" fill="currentColor">or use cases for entries</text><text x="355" y="206" text-anchor="middle" font-size="11" fill="currentColor">needing explanation</text>
<rect x="30" y="150" width="190" height="62" rx="8" class="s-red f-red" stroke-width="2"/><text x="125" y="175" text-anchor="middle" font-size="12" class="t-red">7 Issues list</text><text x="125" y="192" text-anchor="middle" font-size="11" fill="currentColor">unresolved points noted</text><text x="125" y="206" text-anchor="middle" font-size="11" fill="currentColor">for later action</text>
<line x1="160" y1="51" x2="188" y2="51" class="s-gray" stroke-width="2" marker-end="url(#a71)"/>
<line x1="340" y1="51" x2="368" y2="51" class="s-gray" stroke-width="2" marker-end="url(#a71)"/>
<line x1="520" y1="51" x2="548" y2="51" class="s-gray" stroke-width="2" marker-end="url(#a71)"/>
<line x1="610" y1="82" x2="610" y2="148" class="s-gray" stroke-width="2" marker-end="url(#a71)"/>
<line x1="490" y1="181" x2="452" y2="181" class="s-gray" stroke-width="2" marker-end="url(#a71)"/>
<line x1="260" y1="181" x2="222" y2="181" class="s-gray" stroke-width="2" marker-end="url(#a71)"/>
<text x="340" y="250" text-anchor="middle" font-size="12" class="t-mute">mini-specs may uncover new objects, services, constraints: they go back onto the lists</text>
<path d="M355 212 C 355 280, 265 280, 265 84" fill="none" class="s-pink" stroke-dasharray="5 4" marker-end="url(#a71)"/>
</svg>

<h3>SafeHome, step by step (from your class slides)</h3>
<div class="steps">
<div class="st"><b>Product request.</b> Marketing writes: the home security function should protect against or recognise illegal entry, fire, flooding, carbon monoxide levels and others; use wireless sensors; be programmable by the homeowner; and automatically contact a monitoring agency and the owner's cell phone. (Ambiguity and omissions are expected at this stage.)</div>
<div class="st"><b>Objects list.</b> Control panel, smoke detectors, window and door sensors, motion detectors, an alarm, an event (a sensor has been activated), a display, a tablet, telephone numbers, a telephone call.</div>
<div class="st"><b>Services list</b> (services act on objects). Configuring the system, setting the alarm, monitoring the sensors, dialing the phone using a wireless router, programming the control panel, reading the display.</div>
<div class="st"><b>Constraints and performance criteria.</b> Constraints: must recognise when sensors are not operating, must be user friendly, must interface directly to a standard phone line. Performance: a sensor event should be recognised within 1 second; an event priority scheme should be implemented.</div>
<div class="st"><b>Mini-spec for "Control panel".</b> Wall-mounted unit about 230 x 130 mm; wireless connectivity to sensors and a tablet; keypad with 12 keys; 75 x 75 mm OLED colour display; software provides interactive prompts, echo and similar functions.</div>
<div class="st"><b>Issue raised.</b> Someone recalls all SafeHome functions must be accessible over the Internet. This adds technical and legal constraints (an outsider must not hack in and disarm the system). The facilitator stops the debate and records it as an <b>action item</b> on the issues list.</div>
</div>

<div class="box tip"><p class="t">Representative users</p><p>If a system will serve many users, elicit requirements from a <b>representative cross section</b> of them. If only one user defines all requirements, <b>acceptance risk is high</b>: other stakeholders may not accept the product.</p></div>

<p>As stakeholders voice concerns (accuracy, data accessibility, security), these become <b>non-functional requirements</b>. Engineers must then answer: Can we build the system? Will this process let us beat competitors to market? Do adequate resources exist to build and maintain it? Will performance meet customer needs?</p>

<h3>Usage scenarios (7.3.2)</h3>
<p>Once a vision of functions and features forms, developers and users create <b>scenarios</b> that identify a thread of usage, often called <b>use cases</b> (Jacobson). In the SafeHome meeting, a marketing person describes remotely letting a housekeeper in: log on to the SafeHome website, give user ID and two levels of passwords, select the home security function, verify identity, see the control panel picture, then arm, disarm or disarm sensors. Points such as "what if I forget my password?" are noted as <b>exceptions</b>; technical points ("the page must be encrypted") are deferred.</p>

<h3>Elicitation work products (for large systems)</h3>
<ol>
<li>A statement of <b>need and feasibility</b>.</li>
<li>A bounded statement of <b>scope</b> for the system or product.</li>
<li>A <b>list of customers, users and other stakeholders</b> who participated.</li>
<li>A description of the system's <b>technical environment</b>.</li>
<li>A <b>list of requirements</b> (preferably organised by function) and the <b>domain constraints</b> that apply to each.</li>
<li>A set of <b>usage scenarios</b> giving insight into use under different operating conditions.</li>
</ol>
<p>Each work product is reviewed by all people who participated in elicitation.</p>

<h2>3. Elicitation techniques (toolbox)</h2>
<div class="tw"><table>
<tr><th class="l">Technique</th><th class="l">How</th><th class="l">Best for</th><th class="l">Watch out</th></tr>
<tr><td class="l b">Interviews</td><td class="l">Closed (fixed questions) or open (free discussion), one-to-one</td><td class="l">Experts, managers, detailed processes</td><td class="l">Users may not say what they take for granted</td></tr>
<tr><td class="l b">Questionnaires / surveys</td><td class="l">Same questions to many people</td><td class="l">Large user groups (e.g. all students)</td><td class="l">No follow-up; shallow answers</td></tr>
<tr><td class="l g">Observation (ethnography)</td><td class="l">Watch people do their real work</td><td class="l">Implicit, tacit practices</td><td class="l">Time-consuming; people act differently when watched</td></tr>
<tr><td class="l g">Collaborative meeting / JAD / brainstorming</td><td class="l">Facilitated group session (section 2 above)</td><td class="l">Conflicting viewpoints, fast consensus</td><td class="l">Dominant voices; needs a good facilitator</td></tr>
<tr><td class="l p">Document analysis</td><td class="l">Study forms, reports, existing system manuals, laws</td><td class="l">Replacing an existing system</td><td class="l">Documents may be out of date</td></tr>
<tr><td class="l p">Scenarios / use cases / user stories</td><td class="l">Describe threads of usage</td><td class="l">Making requirements concrete</td><td class="l">Weak for non-functional requirements</td></tr>
<tr><td class="l y">Prototyping</td><td class="l">Build an early, simplified version users can try</td><td class="l">Unclear requirements, UI-heavy systems</td><td class="l">Users may mistake the prototype for the final product</td></tr>
</table></div>

<div class="box note"><p class="t">Beyond your slides: QFD (Pressman textbook)</p><p><b>Quality function deployment</b> translates customer needs into technical requirements and identifies <b>normal</b> requirements (stated objectives), <b>expected</b> requirements (so basic they are not stated, e.g. ease of installation, correctness; their absence causes great dissatisfaction) and <b>exciting</b> requirements (go beyond expectations and delight when present).</p></div>

<h2>4. Prototyping in requirements engineering</h2>
<div class="box def"><p class="t">Prototyping</p><p>Building an early, simplified version of the system to <b>understand, validate and refine requirements</b> before full development. Users react to something concrete instead of describing needs in the abstract.</p></div>
<div class="cards">
<div class="card2 blue"><b>Clarifies requirements</b>Users see screens and flows and spot missing, unclear or wrong requirements.</div>
<div class="card2 green"><b>Improves communication</b>A common reference for users, analysts and developers; less jargon.</div>
<div class="card2 teal"><b>Validates early</b>Expectations are checked before coding, avoiding costly late changes.</div>
<div class="card2 amber"><b>Finds UI and usability needs</b>Confusing navigation is found in a mock-up, not after launch.</div>
<div class="card2 purple"><b>Reduces risk and cost</b>Avoids building features nobody needs; helps prioritise must-have vs optional.</div>
<div class="card2 pink"><b>Handles change</b>Prototypes are cheap to modify as new needs emerge.</div>
</div>

<svg viewBox="0 0 660 210" class="fig" role="img" aria-label="Prototyping cycle for requirements: listen to customer, build or revise mock-up, customer test-drives mock-up, then repeat; from it, either throw away the prototype or evolve it">
<defs><marker id="a72" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<circle cx="110" cy="105" r="58" class="s-blue f-blue" stroke-width="2"/><text x="110" y="100" text-anchor="middle" font-size="12" fill="currentColor">Listen to</text><text x="110" y="116" text-anchor="middle" font-size="12" fill="currentColor">customer</text>
<circle cx="270" cy="105" r="58" class="s-green f-green" stroke-width="2"/><text x="270" y="100" text-anchor="middle" font-size="12" fill="currentColor">Build / revise</text><text x="270" y="116" text-anchor="middle" font-size="12" fill="currentColor">mock-up</text>
<circle cx="430" cy="105" r="58" class="s-amber f-amber" stroke-width="2"/><text x="430" y="100" text-anchor="middle" font-size="12" fill="currentColor">Customer</text><text x="430" y="116" text-anchor="middle" font-size="12" fill="currentColor">test-drives</text>
<line x1="168" y1="105" x2="210" y2="105" class="s-gray" stroke-width="2" marker-end="url(#a72)"/>
<line x1="328" y1="105" x2="370" y2="105" class="s-gray" stroke-width="2" marker-end="url(#a72)"/>
<path d="M430 163 C 430 205, 110 205, 110 165" fill="none" class="s-gray" stroke-width="2" marker-end="url(#a72)"/>
<rect x="520" y="30" width="130" height="50" rx="8" class="s-red f-red"/><text x="585" y="52" text-anchor="middle" font-size="12" class="t-red">Throwaway</text><text x="585" y="68" text-anchor="middle" font-size="10" fill="currentColor">discard, write real spec</text>
<rect x="520" y="130" width="130" height="50" rx="8" class="s-purple f-purple"/><text x="585" y="152" text-anchor="middle" font-size="12" class="t-purple">Evolutionary</text><text x="585" y="168" text-anchor="middle" font-size="10" fill="currentColor">refine into the product</text>
<line x1="488" y1="90" x2="518" y2="62" class="s-gray" stroke-width="2" marker-end="url(#a72)"/>
<line x1="488" y1="120" x2="518" y2="150" class="s-gray" stroke-width="2" marker-end="url(#a72)"/>
</svg>
<div class="tw"><table>
<tr><th class="l">Prototyping technique</th><th class="l">What it is</th><th class="l">Use it when</th></tr>
<tr><td class="l">Paper / sketch (low fidelity)</td><td class="l">Hand-drawn screens, sticky notes</td><td class="l">Very early, cheap exploration of ideas</td></tr>
<tr><td class="l">Wireframes / clickable mock-ups</td><td class="l">Screens linked in a tool (e.g. Figma), no real logic</td><td class="l">Validating navigation and UI flow</td></tr>
<tr><td class="l">Throwaway (rapid) prototype</td><td class="l">Quick code to explore unclear requirements, then discarded</td><td class="l">Requirements are poorly understood</td></tr>
<tr><td class="l">Evolutionary prototype</td><td class="l">Built carefully and refined into the final system</td><td class="l">Core requirements known, details evolving</td></tr>
<tr><td class="l">Horizontal prototype</td><td class="l">Many features, shallow (UI only)</td><td class="l">Checking scope and overall flow</td></tr>
<tr><td class="l">Vertical prototype</td><td class="l">One feature, implemented deeply (UI to database)</td><td class="l">Checking a risky feature or performance</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1 (FAT-style)</p>
<p class="q">A university wants a system that lets remote students attend lectures and take part in group projects. Explain the role of prototyping in gathering and validating its requirements, and recommend prototyping techniques.</p>
<p class="sol">Solution</p>
<ol><li>Remote students and faculty cannot easily describe how live lectures, chat, hand-raising and project spaces should work; a prototype gives them something concrete to react to.</li><li><b>Gathering:</b> paper sketches and wireframes of the lecture screen and project workspace in a first workshop reveal needs such as "recordings available after class", "low-bandwidth audio-only mode", "breakout rooms for groups".</li><li><b>Validating:</b> a clickable mock-up is test-driven by 10 students and 3 faculty; tasks like "join lecture, raise hand, submit group file" are timed; confusing steps are fixed before coding.</li><li><b>Recommended techniques:</b> low-fidelity paper prototypes first (cheap, fast); then a <b>horizontal clickable prototype</b> of all screens to check scope; then a <b>vertical throwaway prototype</b> of live video streaming to test the riskiest requirement (latency on weak connections).</li><li>Why: UI-heavy and uncertain requirements, diverse users, and technical risk in streaming.</li></ol>
<p class="ans">Answer: prototypes clarify, elicit and validate requirements; use paper/wireframe (UI), horizontal (scope) and a vertical throwaway (streaming risk).</p></div>
<div class="box exam"><p class="t">Asked in CSI1007 FAT April 2025 (B1), Q2a and CSI1007 CAT-1 B1 Winter 2025-26, Q3</p><p>The FAT asks exactly this remote-lecture prototyping question (5 marks); the CAT-1 asks "Explain the role of prototyping in requirements engineering with a suitable example" (10 marks).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">For a canteen pre-ordering app, write two context-free questions, two problem-understanding questions and one meta-question you would ask the canteen manager.</p>
<p class="sol">Solution</p>
<ol><li>Context-free: "Who asked for this app?" "Who will use it: students, staff, canteen workers?"</li><li>Problem: "What problem should it solve: queues, food wastage, cash handling?" "What would a good daily order report look like to you?"</li><li>Meta: "Is there anyone else, such as the accounts office, I should talk to?"</li></ol>
<p class="ans">Answer: any questions of those three types, phrased for the app.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">In a requirements meeting for a bus-tracking app, a developer says "GPS every second is too costly, that idea is impractical". What guideline did the developer break, and what should the facilitator do?</p>
<p class="sol">Solution</p>
<ol><li>At the list-presentation stage, <b>critique and debate are strictly prohibited</b>; ideas must not be shot down as "too costly" or "impractical".</li><li>The facilitator should stop the debate, keep the item on the list, and record the cost concern on the issues list for the discussion and negotiation stage.</li></ol>
<p class="ans">Answer: the no-critique rule; facilitator defers it as an issue.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Thinking the facilitator must be a developer. It can be a customer, a developer or an outsider.</li>
<li>Deleting items when combining lists. The combined list removes <b>redundant</b> entries and adds new ideas but deletes nothing; shortening happens later in facilitated discussion.</li>
<li>Saying one expert user is enough. One user defining all requirements means high acceptance risk.</li>
<li>For prototyping questions, writing only advantages. Also mention the risk: users may think the prototype is the final system, and quick-and-dirty code should not slip into production.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Stakeholder</div><div class="bk">Anyone who benefits directly or indirectly from the system</div></div>
<div class="flip"><div class="fr">Project champion</div><div class="bk">Strong person (manager / senior technologist) who makes the final call on requirements</div></div>
<div class="flip"><div class="fr">Context-free questions focus on</div><div class="bk">Customer and stakeholders, overall goals and benefits</div></div>
<div class="flip"><div class="fr">Meta-questions</div><div class="bk">Questions about the communication itself (Gause and Weinberg)</div></div>
<div class="flip"><div class="fr">5 guidelines of collaborative gathering</div><div class="bk">Joint meetings; preparation rules; agenda; facilitator; definition mechanism</div></div>
<div class="flip"><div class="fr">Four lists each attendee prepares</div><div class="bk">Objects, services, constraints, performance criteria</div></div>
<div class="flip"><div class="fr">Mini-spec</div><div class="bk">Short elaboration of a list entry (e.g. SafeHome control panel)</div></div>
<div class="flip"><div class="fr">Issues list</div><div class="bk">Points raised but not resolved in the meeting, acted on later</div></div>
<div class="flip"><div class="fr">Six elicitation work products</div><div class="bk">Need and feasibility; scope; participants; technical environment; requirements + constraints; usage scenarios</div></div>
<div class="flip"><div class="fr">Throwaway vs evolutionary prototype</div><div class="bk">Discarded after learning vs refined into the final product</div></div>
</div>
`,
  quiz: [
    {q: "A stakeholder is best defined as:", o: ["only the paying customer", "anyone who benefits directly or indirectly from the system", "only end users", "only developers"], a: 1, w: "Sommerville and Sawyer's definition, quoted by Pressman."},
    {q: "'Who is behind the request for this work?' is an example of a:", o: ["meta-question", "context-free question", "validation question", "test case"], a: 1, w: "First context-free questions focus on stakeholders, goals and benefits."},
    {q: "'Am I asking too many questions?' is a:", o: ["context-free question", "meta-question", "problem question", "constraint"], a: 1, w: "Meta-questions (Gause and Weinberg) concern the effectiveness of the communication itself."},
    {q: "The Q&A meeting format should be used:", o: ["throughout the project", "for the first encounter only", "never", "only in validation"], a: 1, w: "It is then replaced by collaborative requirements gathering."},
    {q: "Who controls a collaborative requirements gathering meeting?", o: ["The project manager only", "A facilitator, who can be a customer, developer or outsider", "The CEO", "The tester"], a: 1, w: "A facilitator controls the meeting; any of the three can play the role."},
    {q: "Flip charts, wall stickers or a virtual forum used in the meeting are the:", o: ["definition mechanism", "issues list", "mini-spec", "SRS"], a: 0, w: "The guideline names a 'definition mechanism'."},
    {q: "Before the meeting each attendee prepares lists of:", o: ["bugs, fixes, tests", "objects, services, constraints, performance criteria", "classes, methods, attributes", "costs and salaries"], a: 1, w: "These four lists reflect each person's perception of the system."},
    {q: "When lists are first presented:", o: ["ideas are critiqued immediately", "critique and debate are strictly prohibited", "only managers may speak", "costs are calculated"], a: 1, w: "Avoid shooting down ideas as too costly or impractical."},
    {q: "When creating the combined list, the group:", o: ["deletes weak ideas", "eliminates redundant entries and adds new ideas but deletes nothing", "keeps only functional items", "votes on each item"], a: 1, w: "Shortening and rewording happen later in facilitated discussion."},
    {q: "'A sensor event should be recognised within 1 second' was on which SafeHome list?", o: ["Objects", "Services", "Constraints", "Performance criteria"], a: 3, w: "It is a performance criterion."},
    {q: "If only one user defines all requirements, the risk is:", o: ["low cost", "high acceptance risk", "faster delivery", "better security"], a: 1, w: "Other stakeholders may not accept the product."},
    {q: "An issue that cannot be resolved during the meeting goes to the:", o: ["issues list", "trash", "test plan", "SRS appendix"], a: 0, w: "An issues list is kept so ideas are acted on later."},
    {q: "Which is NOT one of the elicitation work products?", o: ["Statement of need and feasibility", "Bounded statement of scope", "Set of usage scenarios", "Final source code"], a: 3, w: "Code is not an elicitation work product."},
    {q: "A prototype that is discarded once requirements are understood is:", o: ["evolutionary", "throwaway", "vertical", "incremental release"], a: 1, w: "Throwaway (rapid) prototypes are built to learn, then discarded."},
    {q: "A prototype implementing one feature deeply, from UI to database, is:", o: ["horizontal", "vertical", "paper", "throwaway by definition"], a: 1, w: "Vertical prototypes go deep on a narrow slice."},
    {q: "A key risk of prototyping is that:", o: ["users may mistake the prototype for the final system", "it never helps users", "it removes the need for requirements", "it is illegal"], a: 0, w: "Users may expect the quick prototype to be the product; quality shortcuts may leak in."}
  ],
  exam: [
    {q: "Explain the role of prototyping in requirements engineering with a suitable example. (10 marks)", m: 10, ans: String.raw`<div class="box exam"><p class="t">Asked in CSI1007 CAT-1 B1, Winter 2025-26 (Q3)</p></div>
<p><b>Definition (1):</b> prototyping builds an early, simplified version of the system to understand, validate and refine requirements before real development.</p>
<p><b>Roles (6, about 1 each):</b></p>
<ol><li><b>Clarifies requirements:</b> users struggle to express needs in words; a visual, working model helps them find missing or wrong requirements.</li><li><b>Improves communication:</b> common reference for users, analysts and developers.</li><li><b>Early validation:</b> requirements are checked against expectations before coding.</li><li><b>UI and usability requirements:</b> layout, navigation and workflow problems are found early.</li><li><b>Reduces risk and cost:</b> avoids building unwanted features; supports must-have vs optional prioritisation.</li><li><b>Handles change:</b> easy to modify as new requirements appear, fits iterative and agile work.</li></ol>
<p><b>Example (2):</b> a hospital management system: doctors do not initially specify report formats; a prototype patient-record screen lets them ask for trend graphs of blood pressure and a one-click discharge summary. An e-commerce prototype reveals a confusing checkout, producing new UI requirements.</p>
<p><b>Caution (1):</b> users may mistake the prototype for the final system; throwaway code must not slip into production; documentation may be neglected.</p>`},
    {q: "A university wants to create a system allowing remote students to attend lectures and participate in group projects. (a) Explain the role of prototyping in gathering and validating the requirements. What prototyping techniques would you recommend and why? (b) Define three functional and two non-functional requirements for remote students and explain how you would prioritise them. (5 + 5 marks)", m: 10, ans: String.raw`<div class="box exam"><p class="t">Asked in CSI1007 FAT April 2025 (slot B1), Q2</p></div>
<p><b>(a) Prototyping (5):</b> students and faculty find it hard to describe how live lectures, chat, hand-raising and group spaces should behave. Low-fidelity paper sketches and wireframes in early workshops <b>gather</b> needs (recordings, captions, low-bandwidth mode, breakout rooms). A clickable mock-up test-driven by students <b>validates</b> flows (join, ask question, upload group file), timing each task. Recommended: paper/wireframe (cheap, UI-centred); horizontal clickable prototype (all screens, checks scope); vertical throwaway prototype for video streaming (the riskiest technical requirement, test latency on weak networks).</p>
<p><b>(b) Requirements (3 + 2):</b></p>
<ul><li>FR1: The system shall let a registered remote student join a scheduled live lecture from the course page.</li><li>FR2: The system shall let students ask questions via chat or a raise-hand feature during the lecture.</li><li>FR3: The system shall let a project group share files and hold a group video meeting in a project workspace.</li><li>NFR1 (performance/usability): video shall start within 5 seconds and work at 512 kbps with an audio-only fallback.</li><li>NFR2 (security/availability): only enrolled students may access a course's lectures; the platform shall be available 99.5% during the teaching timetable.</li></ul>
<p><b>Prioritisation:</b> MoSCoW with stakeholders: Must = FR1, NFR2 access control, NFR1; Should = FR2; Could = advanced group tools in FR3 (basic file sharing is a Must if projects are graded). Rank by value to students vs cost and risk, negotiate win-win, deliver Must items in the first increment.</p>`},
    {q: "Explain the guidelines and the procedure of collaborative requirements gathering, using the SafeHome example. (10 marks)", m: 10, ans: String.raw`<p><b>Guidelines (3):</b> meetings attended by software engineers and other stakeholders; rules for preparation and participation; agenda formal enough to cover key points but informal enough for free flow of ideas; a facilitator (customer, developer or outsider) controls the meeting; a definition mechanism (worksheets, flip charts, wall stickers, electronic forum). Goal: identify the problem, propose solution elements, negotiate approaches, specify preliminary requirements.</p>
<p><b>Procedure (5):</b></p>
<ol><li>A 1-2 page product request from inception is distributed before the meeting (SafeHome: security function detecting illegal entry, fire, flooding, CO; wireless sensors; contacts agency and owner's phone).</li><li>Each attendee lists objects (control panel, smoke detectors, sensors, alarm, display...), services (configure, set alarm, monitor sensors, dial phone...), constraints (recognise failed sensors, user friendly, standard phone line) and performance criteria (sensor event recognised within 1 s; event priority scheme).</li><li>Lists are presented without critique; a combined list removes redundancy but deletes nothing.</li><li>Facilitated discussion shortens, lengthens or rewords the list into a consensus list.</li><li>Mini-specs or use cases elaborate entries (control panel: 230 x 130 mm, 12-key keypad, 75 x 75 mm OLED display, wireless links); they may uncover new items.</li><li>Unresolved issues (e.g. Internet access and hacking liability) go on an issues list.</li></ol>
<p><b>Cautions (2):</b> involve a representative cross section of users (else acceptance risk is high); concerns such as security become non-functional requirements; ask whether we can build it, beat competitors, have resources and meet performance.</p>`},
    {q: "What groundwork must be established before eliciting requirements? Include the role of stakeholders, viewpoints and collaboration. (5 marks)", m: 5, ans: String.raw`<ul><li><b>Identify stakeholders (2):</b> anyone who benefits directly or indirectly: managers, marketing, customers, end users, consultants, engineers, support staff. Build the list at inception and ask each "Whom else should I talk to?"</li><li><b>Recognise multiple viewpoints (1.5):</b> marketing wants sellable features, managers want budget and deadline, users want ease of use, engineers want infrastructure, support wants maintainability. Record all, including conflicts, so a consistent set can be chosen.</li><li><b>Work toward collaboration (1.5):</b> identify commonality and conflict; collaboration is not design by committee; a project champion may decide.</li></ul>`},
    {q: "Classify and give examples of the first questions asked during requirements elicitation: context-free questions, problem-understanding questions and meta-questions. (5 marks)", m: 5, ans: String.raw`<ul><li><b>Context-free (2):</b> about stakeholders, goals and benefits: Who is behind the request? Who will use the solution? What is the economic benefit? Is there another source for the solution? These identify stakeholders, measurable benefit and alternatives to custom development.</li><li><b>Problem understanding (1.5):</b> What does "good" output look like? What problems will the solution address? Can you show the business environment? Will performance issues or constraints affect the approach?</li><li><b>Meta-questions (1.5):</b> Are you the right person and are your answers official? Are my questions relevant? Am I asking too many? Can anyone else provide information? Should I ask anything else?</li></ul>`},
    {q: "List the work products of requirements elicitation for a large system and explain why each matters. (5 marks)", m: 5, ans: String.raw`<ol><li><b>Statement of need and feasibility:</b> justifies the project and shows it can be done.</li><li><b>Bounded statement of scope:</b> what is in and out, prevents scope creep.</li><li><b>List of participating customers, users and stakeholders:</b> shows coverage and who to consult later.</li><li><b>Description of the technical environment:</b> platforms, networks, interfaces the design must fit.</li><li><b>List of requirements organised by function, with domain constraints:</b> the core content for analysis.</li><li><b>Usage scenarios:</b> show use under different operating conditions; seed use cases.</li></ol>
<p>All are reviewed by everyone who participated in elicitation.</p>`},
    {q: "Compare interviews, questionnaires, observation and prototyping as requirement elicitation techniques. Which would you use for a new VIT canteen pre-ordering app and why? (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Technique</th><th class="l">Strength</th><th class="l">Weakness</th></tr>
<tr><td class="l">Interview</td><td class="l">Depth, follow-up questions</td><td class="l">Few people; tacit knowledge missed</td></tr>
<tr><td class="l">Questionnaire</td><td class="l">Reaches thousands of students quickly</td><td class="l">Shallow, no follow-up</td></tr>
<tr><td class="l">Observation</td><td class="l">Reveals real practice (queues, peak times)</td><td class="l">Time-consuming</td></tr>
<tr><td class="l">Prototyping</td><td class="l">Users react to concrete screens</td><td class="l">May be mistaken for the product</td></tr></table></div>
<p><b>Choice:</b> interview the canteen manager and staff (process, menu, payment rules); a questionnaire to students (meal times, payment preferences); observe the 12:50 rush (real bottlenecks); then a clickable prototype of ordering and pickup for validation. A combination works best.</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm2-8',
  mod: 2,
  title: 'Functional and non-functional requirements: types, metrics and prioritisation',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">"Identify the functional and non-functional requirements of this system" is the single most likely case-study question from Module 2 (it was Q4 of the CSI1007 CAT-1 and Q2b of the CSI1007 FAT). This lesson gives you the definitions, Sommerville's classification of NFRs, the metrics that make NFRs testable, the two-phase NFR approach from your Module 2_8 slide, and prioritisation.</p>

<h2>1. FR vs NFR</h2>
<div class="cards">
<div class="card2 blue"><b>Functional requirement (FR)</b>A statement of a <b>service</b> the system must provide: how it reacts to particular inputs and behaves in particular situations (and sometimes what it must not do). It describes <b>what the system does</b>. Example: "The system shall let a student download the hall ticket."</div>
<div class="card2 purple"><b>Non-functional requirement (NFR)</b>"A <b>quality attribute</b>, a <b>performance attribute</b>, a <b>security attribute</b>, or a <b>general constraint</b> on a system" (Module 2_8). It describes <b>how well</b> the system does it, or limits on how it is built. Example: "Hall tickets shall download within 3 seconds for 5,000 simultaneous users."</div>
</div>

<div class="tw"><table>
<tr><th class="l">Aspect</th><th class="l">Functional</th><th class="l">Non-functional</th></tr>
<tr><td class="l">Question answered</td><td class="l">What does the system do?</td><td class="l">How well / under what constraints?</td></tr>
<tr><td class="l">Scope</td><td class="l">A specific function or feature</td><td class="l">Often the system as a whole (emergent property)</td></tr>
<tr><td class="l">Verification</td><td class="l">Pass/fail functional test</td><td class="l">Measurement against a metric (time, %, MTTF)</td></tr>
<tr><td class="l">If not met</td><td class="l">Users may work around a missing function</td><td class="l">The whole system may be unusable (e.g. not certified as safe)</td></tr>
<tr><td class="l">Implementation</td><td class="l">Usually traceable to particular components</td><td class="l">Spread across the system; may shape the architecture</td></tr>
<tr><td class="l">Stakeholders</td><td class="l">Usually state them readily</td><td class="l">Often <b>not easy to articulate</b>; "lopsided emphasis on functionality" (Chung)</td></tr>
</table></div>

<div class="box tip"><p class="t">Exam tip: the "shall" test</p><p>Write each FR as "<b>The system shall</b> + verb + object" (shall allow, shall display, shall send). Write each NFR with a <b>number and unit</b>: seconds, %, users, hours of training. A numberless NFR loses marks for being untestable.</p></div>

<h2>2. Types of non-functional requirement (Sommerville)</h2>
<svg viewBox="0 0 700 330" class="fig" role="img" aria-label="Tree of non-functional requirements: product requirements (usability, efficiency with performance and space, dependability, security), organisational requirements (environmental, operational, development), external requirements (regulatory, ethical, legislative with accounting and safety/security)">
<rect x="270" y="10" width="160" height="38" rx="8" class="s-acc f-acc" stroke-width="2"/><text x="350" y="34" text-anchor="middle" font-size="14" font-weight="bold" class="t-acc">Non-functional</text>
<rect x="20" y="90" width="170" height="38" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="105" y="114" text-anchor="middle" font-size="13" class="t-blue">Product</text>
<rect x="265" y="90" width="170" height="38" rx="8" class="s-green f-green" stroke-width="2"/><text x="350" y="114" text-anchor="middle" font-size="13" class="t-green">Organisational</text>
<rect x="510" y="90" width="170" height="38" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="595" y="114" text-anchor="middle" font-size="13" class="t-purple">External</text>
<line x1="350" y1="48" x2="105" y2="88" stroke="currentColor"/><line x1="350" y1="48" x2="350" y2="88" stroke="currentColor"/><line x1="350" y1="48" x2="595" y2="88" stroke="currentColor"/>
<rect x="5" y="160" width="90" height="30" rx="6" class="s-blue f-bg"/><text x="50" y="180" text-anchor="middle" font-size="11" fill="currentColor">Usability</text>
<rect x="100" y="160" width="90" height="30" rx="6" class="s-blue f-bg"/><text x="145" y="180" text-anchor="middle" font-size="11" fill="currentColor">Efficiency</text>
<rect x="5" y="205" width="90" height="30" rx="6" class="s-blue f-bg"/><text x="50" y="225" text-anchor="middle" font-size="11" fill="currentColor">Dependability</text>
<rect x="100" y="205" width="90" height="30" rx="6" class="s-blue f-bg"/><text x="145" y="225" text-anchor="middle" font-size="11" fill="currentColor">Security</text>
<rect x="100" y="255" width="90" height="28" rx="6" class="s-blue f-blue"/><text x="145" y="274" text-anchor="middle" font-size="11" fill="currentColor">Performance</text>
<rect x="100" y="290" width="90" height="28" rx="6" class="s-blue f-blue"/><text x="145" y="309" text-anchor="middle" font-size="11" fill="currentColor">Space</text>
<line x1="105" y1="128" x2="50" y2="158" class="s-blue"/><line x1="105" y1="128" x2="145" y2="158" class="s-blue"/><line x1="105" y1="128" x2="50" y2="203" class="s-blue"/><line x1="105" y1="128" x2="145" y2="203" class="s-blue"/>
<path d="M190 175 L198 175 L198 304 L190 304 M198 269 L190 269" fill="none" class="s-blue"/>
<rect x="250" y="160" width="95" height="30" rx="6" class="s-green f-bg"/><text x="297" y="180" text-anchor="middle" font-size="11" fill="currentColor">Environmental</text>
<rect x="355" y="160" width="95" height="30" rx="6" class="s-green f-bg"/><text x="402" y="180" text-anchor="middle" font-size="11" fill="currentColor">Operational</text>
<rect x="300" y="205" width="100" height="30" rx="6" class="s-green f-bg"/><text x="350" y="225" text-anchor="middle" font-size="11" fill="currentColor">Development</text>
<line x1="350" y1="128" x2="297" y2="158" class="s-green"/><line x1="350" y1="128" x2="402" y2="158" class="s-green"/><line x1="350" y1="128" x2="350" y2="203" class="s-green"/>
<rect x="495" y="160" width="90" height="30" rx="6" class="s-purple f-bg"/><text x="540" y="180" text-anchor="middle" font-size="11" fill="currentColor">Regulatory</text>
<rect x="595" y="160" width="90" height="30" rx="6" class="s-purple f-bg"/><text x="640" y="180" text-anchor="middle" font-size="11" fill="currentColor">Ethical</text>
<rect x="545" y="205" width="100" height="30" rx="6" class="s-purple f-bg"/><text x="595" y="225" text-anchor="middle" font-size="11" fill="currentColor">Legislative</text>
<rect x="490" y="255" width="95" height="28" rx="6" class="s-purple f-purple"/><text x="537" y="274" text-anchor="middle" font-size="11" fill="currentColor">Accounting</text>
<rect x="595" y="255" width="100" height="28" rx="6" class="s-purple f-purple"/><text x="645" y="274" text-anchor="middle" font-size="11" fill="currentColor">Safety/security</text>
<line x1="595" y1="128" x2="540" y2="158" class="s-purple"/><line x1="595" y1="128" x2="640" y2="158" class="s-purple"/><line x1="595" y1="128" x2="595" y2="203" class="s-purple"/>
<line x1="595" y1="235" x2="537" y2="253" class="s-purple"/><line x1="595" y1="235" x2="645" y2="253" class="s-purple"/>
</svg>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">Comes from</th><th class="l">Examples</th></tr>
<tr><td class="l b">Product</td><td class="l">Required behaviour of the software at run time</td><td class="l">Performance (response time), space (memory), reliability (failure rate), security, usability, availability</td></tr>
<tr><td class="l g">Organisational</td><td class="l">Policies and procedures of the customer's and developer's organisations</td><td class="l">Operational process (users log in with ID card), development process (language, IDE, standards), environmental (operating environment)</td></tr>
<tr><td class="l p">External</td><td class="l">Factors outside the system and its development</td><td class="l">Regulatory (approval by a regulator), legislative (privacy law, accounting rules), ethical (acceptable to users and public)</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1 (Sommerville's Mentcare examples)</p>
<p class="q">Classify: (a) "The system shall be available to all clinics during normal working hours (Mon to Fri, 08:30 to 17:30); downtime within working hours shall not exceed 5 seconds in any one day." (b) "Users shall identify themselves using their health authority identity card." (c) "The system shall implement patient privacy provisions as set out in the national privacy standard."</p>
<p class="sol">Solution</p>
<ol><li>(a) constrains run-time behaviour (availability): <b>product</b> requirement.</li><li>(b) derives from the health authority's policy on authentication: <b>organisational</b> (operational) requirement.</li><li>(c) derives from privacy legislation outside the organisation: <b>external</b> (legislative) requirement.</li></ol>
<p class="ans">Answer: product, organisational, external.</p></div>

<h2>3. Making NFRs testable</h2>
<p>Stakeholders state NFRs as <b>goals</b> ("easy to use", "fast", "recovers from failure"). Goals show intent but leave room for dispute after delivery. Rewrite them as <b>verifiable</b> requirements with a metric.</p>
<div class="wex"><p class="lab">Worked example 2 (Sommerville)</p>
<p class="q">Rewrite the goal "The system should be easy to use by medical staff and should be organised so that user errors are minimised" as a testable requirement.</p>
<p class="sol">Solution</p>
<ol><li>Pick measurable properties for "easy to use": training time and error rate.</li><li>Set targets: "Medical staff shall be able to use all system functions after two hours of training. After this training, the average number of errors made by experienced users shall not exceed two per hour of system use."</li><li>Test: count errors with software instrumentation during user testing.</li></ol>
<p class="ans">Answer: as in step 2.</p></div>

<div class="box formula"><p class="t">Metrics for specifying NFRs (Sommerville Fig. 4.5)</p>
<div class="tw"><table>
<tr><th class="l">Property</th><th class="l">Measure</th></tr>
<tr><td class="l">Speed</td><td class="l">Processed transactions/second; user/event response time; screen refresh time</td></tr>
<tr><td class="l">Size</td><td class="l">Megabytes; number of ROM chips</td></tr>
<tr><td class="l">Ease of use</td><td class="l">Training time; number of help frames</td></tr>
<tr><td class="l">Reliability</td><td class="l">Mean time to failure; probability of unavailability; rate of failure occurrence; availability</td></tr>
<tr><td class="l">Robustness</td><td class="l">Time to restart after failure; % of events causing failure; probability of data corruption on failure</td></tr>
<tr><td class="l">Portability</td><td class="l">% of target-dependent statements; number of target systems</td></tr>
</table></div></div>

<div class="tw"><table>
<tr><th class="l">Vague (goal)</th><th class="l">Measurable (requirement)</th></tr>
<tr><td class="l r">The app should be fast</td><td class="l g">95% of searches return results within 2 s with 1,000 concurrent users</td></tr>
<tr><td class="l r">Highly available</td><td class="l g">Availability at least 99.9% per month (at most about 43.8 minutes downtime in a 730-hour month)</td></tr>
<tr><td class="l r">Secure</td><td class="l g">Passwords stored salted and hashed; all traffic over TLS; account locked after 5 failed logins</td></tr>
<tr><td class="l r">Scalable</td><td class="l g">Supports growth from 2,000 to 20,000 users with response time under 3 s by adding servers only</td></tr>
<tr><td class="l r">Easy to maintain</td><td class="l g">A new question type can be added by changing at most one module; average fix time under 8 hours</td></tr>
</table></div>
<details class="ans"><summary>Check the 99.9% figure</summary><p>Allowed downtime $= (1 - 0.999) \times 730 \text{ h} = 0.73 \text{ h} = 43.8$ minutes per month.</p></details>

<div class="box warn"><p class="t">Why NFRs are tricky (Sommerville)</p>
<ul>
<li>They often <b>conflict</b> with each other or with FRs (e.g. ID-card login vs mobile access from tablets with no card reader).</li>
<li>One NFR can <b>generate new FRs</b> (a security NFR may need a "lock account" function) or constrain existing ones.</li>
<li>They may affect the <b>overall architecture</b> rather than one component.</li>
<li>Verifying some (e.g. very high reliability) can be very costly.</li>
</ul></div>

<h2>4. The two-phase approach to NFRs (Module 2_8, Pressman 7.2.5)</h2>
<div class="steps">
<div class="st"><b>Phase 1, step 1.</b> Establish a set of <b>software engineering guidelines</b> for the system: best practices, architectural style, use of design patterns.</div>
<div class="st"><b>Phase 1, step 2.</b> Develop a list of NFRs (usability, testability, security, maintainability...). Build a table: NFRs as <b>column labels</b>, guidelines as <b>row labels</b>.</div>
<div class="st"><b>Phase 1, step 3.</b> A <b>relationship matrix</b> compares each guideline to the others: is each pair <b>complementary, overlapping, conflicting or independent</b>?</div>
<div class="st"><b>Phase 2.</b> Prioritise each NFR: create a <b>homogeneous set</b> of NFRs using <b>decision rules</b> that establish which guidelines to implement and which to reject.</div>
</div>
<svg viewBox="0 0 640 220" class="fig" role="img" aria-label="Example relationship matrix of guidelines against each other: encryption everywhere conflicts with response under 1 second, layered architecture complements maintainability guideline, caching overlaps with performance, logging independent of UI style">
<text x="320" y="18" text-anchor="middle" font-size="13" font-weight="bold" class="t-acc">Guideline-to-guideline relationship matrix (example)</text>
<rect x="10" y="30" width="160" height="34" class="s-gray f-gray"/><text x="90" y="52" text-anchor="middle" font-size="11" fill="currentColor">guideline</text>
<rect x="170" y="30" width="115" height="34" class="s-gray f-gray"/><text x="227" y="52" text-anchor="middle" font-size="11" fill="currentColor">G1 encrypt all</text>
<rect x="285" y="30" width="115" height="34" class="s-gray f-gray"/><text x="342" y="52" text-anchor="middle" font-size="11" fill="currentColor">G2 layered arch.</text>
<rect x="400" y="30" width="115" height="34" class="s-gray f-gray"/><text x="457" y="52" text-anchor="middle" font-size="11" fill="currentColor">G3 cache results</text>
<rect x="515" y="30" width="115" height="34" class="s-gray f-gray"/><text x="572" y="52" text-anchor="middle" font-size="11" fill="currentColor">G4 reply &lt; 1 s</text>
<rect x="10" y="64" width="160" height="34" class="s-gray f-gray"/><text x="90" y="86" text-anchor="middle" font-size="11" fill="currentColor">G1 encrypt all</text>
<rect x="170" y="64" width="115" height="34" class="s-gray f-bg"/><text x="227" y="86" text-anchor="middle" font-size="11" class="t-mute">-</text>
<rect x="285" y="64" width="115" height="34" class="s-teal f-teal"/><text x="342" y="86" text-anchor="middle" font-size="11" class="t-teal">independent</text>
<rect x="400" y="64" width="115" height="34" class="s-amber f-amber"/><text x="457" y="86" text-anchor="middle" font-size="11" class="t-amber">overlapping</text>
<rect x="515" y="64" width="115" height="34" class="s-red f-red"/><text x="572" y="86" text-anchor="middle" font-size="11" class="t-red">conflicting</text>
<rect x="10" y="98" width="160" height="34" class="s-gray f-gray"/><text x="90" y="120" text-anchor="middle" font-size="11" fill="currentColor">G2 layered arch.</text>
<rect x="170" y="98" width="115" height="34" class="s-teal f-teal"/><text x="227" y="120" text-anchor="middle" font-size="11" class="t-teal">independent</text>
<rect x="285" y="98" width="115" height="34" class="s-gray f-bg"/><text x="342" y="120" text-anchor="middle" font-size="11" class="t-mute">-</text>
<rect x="400" y="98" width="115" height="34" class="s-green f-green"/><text x="457" y="120" text-anchor="middle" font-size="11" class="t-green">complementary</text>
<rect x="515" y="98" width="115" height="34" class="s-red f-red"/><text x="572" y="120" text-anchor="middle" font-size="11" class="t-red">conflicting</text>
<rect x="10" y="132" width="160" height="34" class="s-gray f-gray"/><text x="90" y="154" text-anchor="middle" font-size="11" fill="currentColor">G3 cache results</text>
<rect x="170" y="132" width="115" height="34" class="s-amber f-amber"/><text x="227" y="154" text-anchor="middle" font-size="11" class="t-amber">overlapping</text>
<rect x="285" y="132" width="115" height="34" class="s-green f-green"/><text x="342" y="154" text-anchor="middle" font-size="11" class="t-green">complementary</text>
<rect x="400" y="132" width="115" height="34" class="s-gray f-bg"/><text x="457" y="154" text-anchor="middle" font-size="11" class="t-mute">-</text>
<rect x="515" y="132" width="115" height="34" class="s-green f-green"/><text x="572" y="154" text-anchor="middle" font-size="11" class="t-green">complementary</text>
<text x="320" y="190" text-anchor="middle" font-size="11" class="t-mute">conflicting pairs (red) are resolved in phase 2 with decision rules, e.g. "encrypt only personal data;</text>
<text x="320" y="206" text-anchor="middle" font-size="11" class="t-mute">cache non-sensitive pages so the 1 s target still holds"</text>
</svg>

<h2>5. Prioritising requirements</h2>
<div class="cards">
<div class="card2 red"><b>Must have</b>Without it the release fails (login, exam timer).</div>
<div class="card2 amber"><b>Should have</b>Important, but a workaround exists (email copy of result).</div>
<div class="card2 green"><b>Could have</b>Nice if time allows (dark mode).</div>
<div class="card2 blue"><b>Won't have (this time)</b>Agreed to defer (AI proctoring).</div>
</div>
<p>This <b>MoSCoW</b> scheme, or a simple 1 to 5 ranking by value, cost and risk, is the prioritisation mechanism elicitation and negotiation call for. Stakeholders rank, the team estimates cost and risk, and they agree (win-win).</p>

<h2>6. Full case study (CAT-style)</h2>
<div class="wex"><p class="lab">Worked example 3 (CSI1007 CAT-1 Q4 case)</p>
<p class="q">A university's Online Examination System lets students log in, view available exams, attempt questions within a time limit and submit answers. It must handle a very large number of simultaneous users, keep data secure and respond quickly. Identify FRs and NFRs.</p>
<p class="sol">Solution</p>
<ol><li><b>FR1 Authentication:</b> the system shall let students and administrators log in with valid credentials.</li><li><b>FR2 Exam management:</b> the system shall let administrators create, modify and schedule exams.</li><li><b>FR3 Exam access:</b> the system shall display to each student only the exams assigned to them.</li><li><b>FR4 Attempt and submit:</b> the system shall display MCQ and descriptive questions and accept answers.</li><li><b>FR5 Timing:</b> the system shall start and end each exam at the scheduled time and auto-submit at time-out.</li><li><b>FR6 Results:</b> the system shall evaluate objective answers and generate results; <b>FR7</b> it shall store responses, scores and history.</li><li><b>NFR1 Performance:</b> support at least 10,000 concurrent users with response time under 2 s.</li><li><b>NFR2 Security:</b> encrypt user data and exam content; prevent unauthorised access and cheating.</li><li><b>NFR3 Reliability/availability:</b> 99.9% uptime during exam periods; 24/7 access except scheduled maintenance.</li><li><b>NFR4 Scalability:</b> handle growth in users without performance degradation. <b>NFR5 Usability:</b> students can use it with minimal training. <b>NFR6 Maintainability:</b> new question formats can be added easily.</li></ol>
<p class="ans">Answer: FRs say what the OES does; NFRs say how well it must perform. Both are needed for acceptance.</p></div>

<h2>7. Practice tool</h2>
<div class="tool" data-x="t8"><p class="tt">FR or NFR? <span>classify, then check the NFR type</span></p>
<div class="out" data-q>...</div>
<div class="row" data-opts></div>
<div class="out" data-r></div>
<div class="row"><button type="button" class="btn p" data-new>Next statement</button><span data-score></span></div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing "the system should be fast/secure/user friendly" as an NFR with no metric. Add a number.</li>
<li>Calling "the system shall send an OTP" an NFR because it relates to security. It describes a <b>function</b>, so it is an FR (possibly derived from a security NFR).</li>
<li>Listing "uses Java" as functional. Implementation-language rules are <b>organisational (development) NFRs</b>.</li>
<li>Forgetting that NFR failures can make the <b>whole system unusable</b>, so they are often more critical than single FRs.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">FR</div><div class="bk">A service: what the system does, how it reacts to inputs</div></div>
<div class="flip"><div class="fr">NFR (Pressman)</div><div class="bk">Quality, performance or security attribute, or a general constraint</div></div>
<div class="flip"><div class="fr">Three NFR families</div><div class="bk">Product, organisational, external</div></div>
<div class="flip"><div class="fr">Product NFR examples</div><div class="bk">Usability, efficiency (performance, space), dependability, security</div></div>
<div class="flip"><div class="fr">Organisational NFR examples</div><div class="bk">Environmental, operational, development</div></div>
<div class="flip"><div class="fr">External NFR examples</div><div class="bk">Regulatory, ethical, legislative (accounting, safety/security)</div></div>
<div class="flip"><div class="fr">Reliability metrics</div><div class="bk">MTTF, probability of unavailability, rate of failure occurrence, availability</div></div>
<div class="flip"><div class="fr">Ease-of-use metrics</div><div class="bk">Training time, number of help frames</div></div>
<div class="flip"><div class="fr">Two-phase NFR approach</div><div class="bk">1: guidelines vs NFR table + relationship matrix; 2: prioritise into a homogeneous set via decision rules</div></div>
<div class="flip"><div class="fr">Relationship matrix values</div><div class="bk">Complementary, overlapping, conflicting, independent</div></div>
<div class="flip"><div class="fr">MoSCoW</div><div class="bk">Must, Should, Could, Won't (this time)</div></div>
</div>
`,
  quiz: [
    {q: "Which is a functional requirement?", o: ["Pages load within 2 s", "The system shall email a receipt after payment", "Availability of 99.9%", "Written in Java"], a: 1, w: "It states a service the system provides."},
    {q: "Pressman describes an NFR as a quality, performance or security attribute, or a:", o: ["use case", "general constraint on the system", "test case", "class"], a: 1, w: "Exactly the Module 2_8 definition."},
    {q: "'Users shall identify themselves using their health authority identity card' is which kind of NFR?", o: ["Product", "Organisational", "External", "Functional"], a: 1, w: "It derives from the organisation's operational policy."},
    {q: "'The system shall comply with the national data-privacy law' is a:", o: ["product requirement", "organisational requirement", "external (legislative) requirement", "functional requirement"], a: 2, w: "It comes from law, outside the organisation."},
    {q: "Which is NOT a product requirement in Sommerville's tree?", o: ["Usability", "Security", "Dependability", "Development process"], a: 3, w: "Development process requirements are organisational."},
    {q: "A measure for 'ease of use' is:", o: ["transactions per second", "training time", "MTTF", "number of target systems"], a: 1, w: "Sommerville lists training time and number of help frames."},
    {q: "'Mean time to failure' measures:", o: ["speed", "reliability", "portability", "size"], a: 1, w: "MTTF is a reliability metric."},
    {q: "'Time to restart after failure' measures:", o: ["robustness", "usability", "size", "speed"], a: 0, w: "It is a robustness metric."},
    {q: "Availability 99.9% allows about how much downtime in a 730-hour month?", o: ["7.3 min", "43.8 min", "4.4 h", "73 min"], a: 1, w: "(1 - 0.999) x 730 h = 0.73 h = 43.8 min."},
    {q: "In the two-phase NFR approach, the table uses:", o: ["NFRs as columns and guidelines as rows", "test cases as rows", "classes as columns", "costs as rows"], a: 0, w: "NFRs label the columns, software engineering guidelines label the rows."},
    {q: "The relationship matrix classifies each pair of guidelines as:", o: ["high, medium, low", "complementary, overlapping, conflicting or independent", "pass or fail", "must or could"], a: 1, w: "Those four relations are named in the slide."},
    {q: "Phase 2 of the approach produces:", o: ["source code", "a homogeneous set of NFRs using decision rules", "a Gantt chart", "use cases"], a: 1, w: "Decision rules decide which guidelines to implement and which to reject."},
    {q: "Why can an unmet NFR be worse than an unmet FR?", o: ["NFRs are cheaper", "It can make the whole system unusable", "FRs are optional", "NFRs are never tested"], a: 1, w: "E.g. an aircraft system failing reliability requirements will not be certified."},
    {q: "'The system shall lock an account after 5 failed logins' is best classed as:", o: ["an FR (derived from a security NFR)", "an external NFR", "an organisational NFR", "not a requirement"], a: 0, w: "It describes a behaviour (function), often generated by a security NFR."},
    {q: "Spot the error: 'The app should be user friendly' is a well-formed NFR.", o: ["True", "False: it is vague; add a measurable target such as training time or task completion time", "False: it is functional", "False: usability is not an NFR"], a: 1, w: "Goals must be rewritten as verifiable requirements."},
    {q: "In MoSCoW, 'W' means:", o: ["Want", "Won't have this time", "Ware", "Weekly"], a: 1, w: "Agreed to be deferred to a later release."}
  ],
  exam: [
    {q: "A university plans an Online Examination System (OES) that allows students to take exams remotely. Students log in, view available exams, attempt questions within a specified time and submit answers. The system must handle a very large number of simultaneous users, ensure data security and give quick responses. Identify and explain the functional and non-functional requirements. (10 marks)", m: 10, ans: String.raw`<div class="box exam"><p class="t">Asked in CSI1007 CAT-1 B1, Winter 2025-26 (Q4)</p></div>
<p><b>Definitions (1):</b> FRs describe services the system provides; NFRs describe quality attributes and constraints.</p>
<p><b>Functional (4.5):</b></p>
<ol><li>The system shall authenticate students and administrators with valid credentials.</li><li>The system shall let administrators create, modify and schedule exams.</li><li>The system shall show each student the exams assigned to them.</li><li>The system shall display MCQ and descriptive questions and accept answers.</li><li>The system shall start and end exams at the scheduled time and auto-submit at time-out.</li><li>The system shall evaluate objective answers and generate results.</li><li>The system shall store responses, scores and exam history.</li></ol>
<p><b>Non-functional (4.5):</b></p>
<ol><li><b>Performance:</b> at least 10,000 concurrent users, response under 2 s.</li><li><b>Security:</b> data and exam content encrypted; no unauthorised access; anti-cheating controls.</li><li><b>Reliability:</b> 99.9% uptime during exam periods.</li><li><b>Scalability:</b> growth in users without degradation.</li><li><b>Usability:</b> simple UI, minimal training.</li><li><b>Availability:</b> 24/7 except scheduled maintenance.</li><li><b>Maintainability:</b> easy updates to exam patterns and question formats.</li></ol>
<p>Conclusion: FRs define what the OES does; NFRs define how well it does it. Both are needed.</p>`},
    {q: "Classify non-functional requirements into product, organisational and external requirements. Give two examples of each for a hospital patient-records system. (10 marks)", m: 10, ans: String.raw`<p><b>Classification (4):</b> NFRs arise from user needs, budgets, organisational policies, interoperability and external factors. Sommerville groups them as:</p>
<ul><li><b>Product:</b> constrain run-time behaviour: usability, efficiency (performance, space), dependability, security.</li><li><b>Organisational:</b> from customer and developer policies: environmental, operational, development.</li><li><b>External:</b> from outside the system and its development: regulatory, ethical, legislative (accounting, safety/security).</li></ul>
<p><b>Examples (6):</b></p>
<div class="tw"><table><tr><th class="l">Type</th><th class="l">Example 1</th><th class="l">Example 2</th></tr>
<tr><td class="l b">Product</td><td class="l">A patient record opens within 2 s for 300 concurrent staff</td><td class="l">Available Mon to Sun 24 h with downtime under 5 min per month</td></tr>
<tr><td class="l g">Organisational</td><td class="l">Staff log in with hospital ID card (operational)</td><td class="l">Developed in Java with the hospital's coding standard (development)</td></tr>
<tr><td class="l p">External</td><td class="l">Complies with national health-data privacy law (legislative)</td><td class="l">Approved by the medical-device regulator before use (regulatory)</td></tr></table></div>`},
    {q: "Why should non-functional requirements be quantified? Rewrite the following as testable requirements: (i) 'The system must be fast.' (ii) 'The system should be easy to use.' (iii) 'The system must be reliable.' (5 marks)", m: 5, ans: String.raw`<p><b>Why (2):</b> stakeholders give goals that show intent but leave scope for interpretation and dispute after delivery; quantified requirements can be objectively tested (metrics: response time, training time, MTTF, availability).</p>
<ol><li>(1) 95% of transactions complete within 2 s with 1,000 concurrent users.</li><li>(1) A new user can complete registration in under 3 minutes without help after a 10-minute tutorial; at most 2 errors per hour for experienced users.</li><li>(1) Mean time to failure at least 500 hours; availability at least 99.5% per month.</li></ol>`},
    {q: "Explain the two-phase approach for identifying non-functional requirements described in your slides. (5 marks)", m: 5, ans: String.raw`<p><b>Phase 1 (3):</b> establish software engineering guidelines for the system (best practice, architectural style, design patterns). Develop a list of NFRs (usability, testability, security, maintainability). Build a table with NFRs as columns and guidelines as rows. A relationship matrix compares each guideline with all others to see whether each pair is complementary, overlapping, conflicting or independent.</p>
<p><b>Phase 2 (2):</b> prioritise each NFR, creating a homogeneous set of NFRs using decision rules that decide which guidelines to implement and which to reject (e.g. drop "encrypt every field" because it conflicts with the 1 s response time; keep "encrypt personal data").</p>`},
    {q: "Differentiate between functional and non-functional requirements (any five points) with examples from a food-delivery app. (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Functional</th><th class="l">Non-functional</th></tr>
<tr><td class="l">Meaning</td><td class="l">What the system does</td><td class="l">How well / constraints</td></tr>
<tr><td class="l">Example</td><td class="l">User can track the rider on a map</td><td class="l">Rider location refreshes every 10 s</td></tr>
<tr><td class="l">Scope</td><td class="l">Specific feature</td><td class="l">Whole system / architecture</td></tr>
<tr><td class="l">Testing</td><td class="l">Functional test passes or fails</td><td class="l">Measured against a metric</td></tr>
<tr><td class="l">Failure impact</td><td class="l">Feature missing; workaround possible</td><td class="l">System may become unusable (e.g. crashes at lunch peak)</td></tr>
<tr><td class="l">Stated by users</td><td class="l">Easily</td><td class="l">Often implicit, hard to articulate</td></tr></table></div>`},
    {q: "Case: an ATM network for a cooperative bank. List four functional and four non-functional requirements, labelling each NFR's type, and show how you would prioritise them with MoSCoW. (10 marks)", m: 10, ans: String.raw`<p><b>FRs (4):</b> FR1 The ATM shall authenticate a customer by card and PIN. FR2 It shall dispense cash in multiples of 100 up to the daily limit. FR3 It shall display balance and print a mini-statement. FR4 It shall let customers change their PIN.</p>
<p><b>NFRs (4):</b> NFR1 (product, performance) a withdrawal completes within 30 s end to end. NFR2 (product, security) PINs are never stored or transmitted in plain text; card retained after 3 wrong PINs. NFR3 (product, availability) each ATM is available 99.5% per month. NFR4 (external, regulatory) the system complies with the central bank's ATM security guidelines.</p>
<p><b>MoSCoW (2):</b> Must: FR1, FR2, NFR2, NFR4. Should: FR3, NFR1, NFR3. Could: FR4 at the ATM (it can be done at a branch). Won't (this release): cardless UPI withdrawal. Decided by ranking with bank staff, assessing cost and risk (negotiation, win-win).</p>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-x="t8"]');
    if (!box) return;
    var names = ['Functional', 'NFR: product', 'NFR: organisational', 'NFR: external'];
    var items = [
      ['The system shall allow a student to download the hall ticket as a PDF.', 0, 'A service the system provides.'],
      ['The hall-ticket page shall load within 3 seconds for 5,000 simultaneous users.', 1, 'Performance: run-time behaviour of the product.'],
      ['The software shall be developed in Python following the university coding standard.', 2, 'Development-process rule from the organisation.'],
      ['The system shall comply with the national data-protection act for student records.', 3, 'Legislative: from outside the organisation.'],
      ['The app shall send an SMS to parents when attendance falls below 75%.', 0, 'A behaviour/function, even though it relates to monitoring.'],
      ['A new faculty member shall be able to enter marks after 30 minutes of training.', 1, 'Usability (ease of use) of the product.'],
      ['Staff shall log in using the existing campus single sign-on.', 2, 'Operational policy of the customer organisation.'],
      ['The payment module must be approved by the national payments regulator before launch.', 3, 'Regulatory: external.'],
      ['The system shall generate a monthly fee-defaulters report for the accounts office.', 0, 'A report is a function.'],
      ['Mean time to failure of the exam server shall be at least 1,000 hours.', 1, 'Reliability (dependability) of the product.'],
      ['The system shall run on the university\'s existing Linux servers.', 2, 'Environmental requirement from the organisation\'s operating environment.'],
      ['The app must not display students\' photos publicly, to remain acceptable to students and parents.', 3, 'Ethical requirement: external.']
    ];
    var q = box.querySelector('[data-q]'), opts = box.querySelector('[data-opts]'), r = box.querySelector('[data-r]'), sc = box.querySelector('[data-score]');
    var cur = -1, right = 0, tried = 0, answered = false;
    names.forEach(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn'; b.textContent = n;
      b.addEventListener('click', function () {
        if (cur < 0) return;
        var it = items[cur];
        if (!answered) { tried++; if (i === it[1]) right++; answered = true; }
        r.textContent = (i === it[1] ? 'Correct. ' : 'No: ' + names[it[1]] + '. ') + it[2];
        sc.textContent = ' Score: ' + right + ' / ' + tried;
      });
      opts.appendChild(b);
    });
    function show() { var n; do { n = Math.floor(Math.random() * items.length); } while (n === cur); cur = n; answered = false; q.textContent = items[cur][0]; r.textContent = ''; }
    box.querySelector('[data-new]').addEventListener('click', show);
    show();
  }
});
COURSE.lessons.push({
  id: 'm2-9',
  mod: 2,
  title: 'Requirements analysis and requirements modeling principles',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Once requirements are gathered, <b>requirements analysis</b> turns them into a model the designer can use and the customer can check. Module 2_7 (Pressman 8.1) gives the purpose, the five kinds of requirements model, the three objectives, the analysis "rules of thumb", and section 8.1.3 adds the five <b>requirements modeling principles</b>.</p>

<h2>1. What requirements analysis produces</h2>
<div class="box def"><p class="t">Requirements analysis</p><p>Results in the specification of software's <b>operational characteristics</b>, indicates software's <b>interface with other system elements</b>, and establishes <b>constraints</b> that software must meet. It lets the analyst <b>elaborate</b> on basic requirements established during inception, elicitation and negotiation.</p></div>

<h3>The five kinds of requirements model</h3>
<svg viewBox="0 0 660 260" class="fig" role="img" aria-label="Five requirements model types around the requirements model: scenario-based, class-oriented, behavioural, data, flow-oriented; scenario and class models now most popular">
<ellipse cx="330" cy="130" rx="100" ry="46" class="s-acc f-acc" stroke-width="3"/>
<text x="330" y="126" text-anchor="middle" font-size="14" font-weight="bold" class="t-acc">Requirements</text><text x="330" y="144" text-anchor="middle" font-size="14" font-weight="bold" class="t-acc">model</text>
<rect x="15" y="15" width="200" height="56" rx="10" class="s-blue f-blue" stroke-width="2"/><text x="115" y="37" text-anchor="middle" font-size="13" font-weight="bold" class="t-blue">Scenario-based</text><text x="115" y="56" text-anchor="middle" font-size="11" fill="currentColor">use cases, user stories, actors</text>
<rect x="445" y="15" width="200" height="56" rx="10" class="s-green f-green" stroke-width="2"/><text x="545" y="37" text-anchor="middle" font-size="13" font-weight="bold" class="t-green">Class-oriented</text><text x="545" y="56" text-anchor="middle" font-size="11" fill="currentColor">classes, attributes, operations</text>
<rect x="15" y="190" width="200" height="56" rx="10" class="s-amber f-amber" stroke-width="2"/><text x="115" y="212" text-anchor="middle" font-size="13" font-weight="bold" class="t-amber">Behavioural</text><text x="115" y="231" text-anchor="middle" font-size="11" fill="currentColor">reaction to internal/external events</text>
<rect x="445" y="190" width="200" height="56" rx="10" class="s-purple f-purple" stroke-width="2"/><text x="545" y="212" text-anchor="middle" font-size="13" font-weight="bold" class="t-purple">Flow-oriented</text><text x="545" y="231" text-anchor="middle" font-size="11" fill="currentColor">functions transforming data (DFD)</text>
<rect x="250" y="210" width="160" height="46" rx="10" class="s-teal f-teal" stroke-width="2"/><text x="330" y="230" text-anchor="middle" font-size="13" font-weight="bold" class="t-teal">Data</text><text x="330" y="247" text-anchor="middle" font-size="11" fill="currentColor">information domain</text>
<line x1="215" y1="55" x2="255" y2="100" class="s-blue" stroke-width="2"/><line x1="445" y1="55" x2="405" y2="100" class="s-green" stroke-width="2"/>
<line x1="215" y1="205" x2="255" y2="160" class="s-amber" stroke-width="2"/><line x1="445" y1="205" x2="405" y2="160" class="s-purple" stroke-width="2"/><line x1="330" y1="176" x2="330" y2="208" class="s-teal" stroke-width="2"/>
<text x="330" y="25" text-anchor="middle" font-size="11" class="t-mute">popular today: scenario + class,</text><text x="330" y="40" text-anchor="middle" font-size="11" class="t-mute">with behavioural; flow and data less used</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Model</th><th class="l">Shows</th><th class="l">Typical notation</th></tr>
<tr><td class="l b">Scenario-based</td><td class="l">Requirements from the point of view of system "actors"</td><td class="l">Use cases, use case diagram, activity / swimlane diagram</td></tr>
<tr><td class="l g">Class-oriented</td><td class="l">OO classes (attributes, operations) and how they collaborate</td><td class="l">Class diagram, CRC cards</td></tr>
<tr><td class="l y">Behavioural</td><td class="l">How software reacts to internal or external events</td><td class="l">State diagram, sequence diagram</td></tr>
<tr><td class="l">Data</td><td class="l">The information domain of the problem</td><td class="l">ER diagram, data dictionary</td></tr>
<tr><td class="l p">Flow-oriented</td><td class="l">Functional elements and how they transform data as it moves</td><td class="l">Data flow diagrams (context diagram, level-1 DFD)</td></tr>
</table></div>
<p>These models give the designer information that is translated into architectural, interface and component-level designs, and give developer and customer a means to <b>assess quality</b> once the software is built.</p>

<h2>2. Objectives and philosophy</h2>
<div class="box formula"><p class="t">Focus: WHAT, not HOW</p><p>What user interaction occurs, what objects the system manipulates, what functions it performs, what behaviours it exhibits, what interfaces are defined, what constraints apply.</p></div>
<div class="box def"><p class="t">Three primary objectives of the requirements model</p>
<ol><li>To <b>describe what the customer requires</b>.</li><li>To <b>establish a basis for the creation of a software design</b>.</li><li>To <b>define a set of requirements that can be validated</b> once the software is built.</li></ol></div>

<svg viewBox="0 0 660 230" class="fig" role="img" aria-label="Analysis model as a bridge: system description on the left (software, hardware, data, human elements), analysis model in the middle, design model on the right (architecture, user interface, components); elements traceable across">
<defs><marker id="a91" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<rect x="10" y="40" width="180" height="150" rx="10" class="s-gray f-gray" stroke-width="2"/>
<text x="100" y="64" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">System description</text>
<text x="100" y="90" text-anchor="middle" font-size="11" fill="currentColor">overall business function</text>
<text x="100" y="110" text-anchor="middle" font-size="11" fill="currentColor">software, hardware,</text>
<text x="100" y="126" text-anchor="middle" font-size="11" fill="currentColor">data, human elements</text>
<path d="M190 130 Q 330 20 470 130" fill="none" class="s-acc" stroke-width="4"/>
<rect x="240" y="110" width="180" height="80" rx="10" class="s-acc f-acc" stroke-width="2"/>
<text x="330" y="140" text-anchor="middle" font-size="14" font-weight="bold" class="t-acc">Analysis model</text>
<text x="330" y="160" text-anchor="middle" font-size="11" fill="currentColor">scenario, class, behaviour,</text>
<text x="330" y="176" text-anchor="middle" font-size="11" fill="currentColor">data, flow</text>
<rect x="470" y="40" width="180" height="150" rx="10" class="s-purple f-purple" stroke-width="2"/>
<text x="560" y="64" text-anchor="middle" font-size="13" font-weight="bold" class="t-purple">Design model</text>
<text x="560" y="92" text-anchor="middle" font-size="11" fill="currentColor">application architecture</text>
<text x="560" y="112" text-anchor="middle" font-size="11" fill="currentColor">user interface</text>
<text x="560" y="132" text-anchor="middle" font-size="11" fill="currentColor">component-level structure</text>
<line x1="190" y1="150" x2="238" y2="150" class="s-gray" stroke-width="2" marker-end="url(#a91)"/>
<line x1="420" y1="150" x2="468" y2="150" class="s-gray" stroke-width="2" marker-end="url(#a91)"/>
<text x="330" y="45" text-anchor="middle" font-size="12" class="t-acc">the bridge</text>
<text x="330" y="215" text-anchor="middle" font-size="11" class="t-mute">every element of the requirements model is traceable to parts of the design model</text>
</svg>
<p>Complete specification may not be possible early: customers are unsure, developers are unsure an approach will work. So analysis is <b>iterative</b>: model what is known and use it as the basis for the design of the current increment. A clear division between analysis and design is not always possible: some design happens during analysis and vice versa.</p>

<h2>3. Analysis rules of thumb (Arlow and Neustadt)</h2>
<div class="cards">
<div class="card2 blue"><b>1. Stay abstract, in the business domain</b>Focus on requirements visible in the problem or business domain; keep the level of abstraction high ("don't get bogged down in details").</div>
<div class="card2 green"><b>2. Add insight</b>Each element should add to understanding of the information domain, function and behaviour.</div>
<div class="card2 amber"><b>3. Delay infrastructure</b>Delay consideration of software architecture and non-functional details until later in modeling.</div>
<div class="card2 purple"><b>4. Minimise coupling</b>Be aware of how elements are interconnected (system coupling) and reduce it.</div>
<div class="card2 teal"><b>5. Value to all stakeholders</b>Business people validate requirements, designers use it as a base for design, QA uses it to plan tests.</div>
<div class="card2 pink"><b>6. Keep it simple</b>As simple as possible without sacrificing clarity; don't add a diagram that adds no new information.</div>
</div>

<h2>4. Requirements modeling principles (8.1.3)</h2>
<div class="box def"><p class="t">Five operational principles</p>
<ol>
<li><b>The information domain of a problem must be represented and understood.</b> Data flowing in (from users, other systems, devices), data flowing out (UI, network, reports, graphics) and data stores that persist.</li>
<li><b>The functions that the software performs must be defined.</b> Functions that directly benefit users and internal support functions; some transform incoming data, others control internal processing or external elements.</li>
<li><b>The behaviour of the software (as a consequence of external events) must be represented.</b> User input, control data from external systems, or monitoring data over a network make the software behave in a specific way.</li>
<li><b>The models depicting information, function and behaviour must be partitioned in a manner that uncovers detail in a layered (hierarchical) fashion.</b> Divide and conquer: <b>partitioning</b> or <b>separation of concerns</b>.</li>
<li><b>The analysis task should move from essential information toward implementation detail.</b> Describe the "essence" from the user's view first, without considering how it is implemented.</li>
</ol></div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides: essence vs implementation)</p>
<p class="q">In a video game, the player must "instruct" the protagonist which direction to move in a dangerous maze. Separate the essence from implementation detail.</p>
<p class="sol">Solution</p>
<ol><li><b>Essence</b> (requirements model): the player can tell the protagonist which direction to proceed.</li><li><b>Implementation options</b> (design model): voice input, a typed keyboard command, a game-pad joystick or mouse pointing, a motion-sensitive device waved in the air, or a device reading the player's body or eye movements.</li><li>Principle 5 says analysis starts with the essence and only later moves to such detail.</li></ol>
<p class="ans">Answer: essence = "player directs protagonist"; the input device is an implementation choice for design.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Apply principles 1 to 3 to an ATM.</p>
<p class="sol">Solution</p>
<ol><li><b>Information domain:</b> in: card data, PIN, amount, bank responses; out: cash, receipt, screen messages, transaction records to the bank; stored: transaction log, cash-cassette counts.</li><li><b>Functions:</b> user-visible: withdraw, check balance, change PIN; internal: validate PIN with bank, update cash count, log transaction.</li><li><b>Behaviour:</b> events such as card inserted, PIN entered, wrong PIN three times (card retained), cassette empty (out of service), network timeout.</li></ol>
<p class="ans">Answer: as listed: data in/out/stored; user and support functions; event-driven behaviour.</p></div>

<h2>5. Peeking ahead: class-based and behavioural elements</h2>
<p>Elaboration (previous lessons) extracts <b>analysis classes</b> from scenarios using a <b>grammatical parse</b>: underline nouns and noun phrases (candidate classes/attributes) and verbs (candidate operations).</p>
<div class="steps">
<div class="st"><b>Narrative.</b> "A <span class="hl-b">member</span> <span class="hl-g">searches</span> the <span class="hl-b">catalogue</span> for a <span class="hl-b">book</span> and <span class="hl-g">borrows</span> it. The <span class="hl-b">librarian</span> <span class="hl-g">records</span> the <span class="hl-b">loan</span> with a <span class="hl-b">due date</span>. If a book is returned late, the system <span class="hl-g">calculates</span> a <span class="hl-b">fine</span>."</div>
<div class="st"><b>Nouns (blue) are candidate classes or attributes:</b> Member, Catalogue, Book, Librarian, Loan, due date, Fine. "Due date" is a value describing a Loan, so it becomes an attribute: Loan.dueDate.</div>
<div class="st"><b>Verbs (green) are candidate operations:</b> search() on Catalogue, borrow() for Member/Loan, record() a Loan, calculateFine() on Loan or Fine.</div>
<div class="st"><b>Keep or reject.</b> Keep a candidate as a class if it holds information the system must remember and has operations (Book, Loan, Member). Librarian may be only an actor (outside the system), not a class, unless staff data must be stored.</div>
<div class="st"><b>Behaviour.</b> Events from the use case (book borrowed, due date passed, book returned) drive a state diagram for Loan: Active, then Overdue, then Closed.</div>
</div>
<p>Scenario-based modeling (use cases) is the focus of the next lesson; class, activity, sequence and state diagrams are treated fully in Module 3.</p>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Putting implementation choices ("use MySQL", "React UI") into the analysis model. Analysis is about <b>what</b>; principle 5 and rule 3 say delay how.</li>
<li>Listing only three model types. There are <b>five</b>: scenario, class, behavioural, data, flow.</li>
<li>Saying analysis and design are perfectly separate. Some design happens in analysis and some analysis in design.</li>
<li>Confusing the five <b>requirements modeling principles</b> (8.1.3) with the ten <b>agile modeling principles</b> (6.2.3, Ambler and Jeffries).</li>
</ul></div>

<div class="reveal"><button type="button" class="btn">Quick check: which principle is "separation of concerns"?</button><div hidden><p>Principle 4: partition the information, function and behaviour models so detail is uncovered in a layered (hierarchical) fashion; divide a complex problem into subproblems until each is easy to understand.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Requirements analysis results in...</div><div class="bk">Operational characteristics, interfaces with other system elements, constraints</div></div>
<div class="flip"><div class="fr">Five model types</div><div class="bk">Scenario-based, class-oriented, behavioural, data, flow-oriented</div></div>
<div class="flip"><div class="fr">Three objectives</div><div class="bk">Describe customer needs; basis for design; requirements validatable after build</div></div>
<div class="flip"><div class="fr">Analysis model as bridge</div><div class="bk">Between system description and design model</div></div>
<div class="flip"><div class="fr">Analysis focus</div><div class="bk">What, not how</div></div>
<div class="flip"><div class="fr">Modeling principle 1</div><div class="bk">Represent and understand the information domain</div></div>
<div class="flip"><div class="fr">Modeling principle 3</div><div class="bk">Represent behaviour as a consequence of external events</div></div>
<div class="flip"><div class="fr">Modeling principle 4</div><div class="bk">Partition models hierarchically (separation of concerns)</div></div>
<div class="flip"><div class="fr">Modeling principle 5</div><div class="bk">Move from essential information toward implementation detail</div></div>
<div class="flip"><div class="fr">Grammatical parse</div><div class="bk">Nouns: candidate classes/attributes; verbs: candidate operations</div></div>
</div>
`,
  quiz: [
    {q: "Requirements analysis results in the specification of operational characteristics, interfaces with other system elements and:", o: ["source code", "constraints the software must meet", "test reports", "the budget"], a: 1, w: "The three results are operational characteristics, interfaces and constraints."},
    {q: "Which is NOT one of the five requirements model types?", o: ["Scenario-based", "Class-oriented", "Deployment-oriented", "Flow-oriented"], a: 2, w: "The five are scenario, class, behavioural, data and flow-oriented."},
    {q: "A model showing how software reacts to internal or external events is:", o: ["data model", "behavioural model", "flow-oriented model", "class model"], a: 1, w: "Behavioural models depict reactions to events."},
    {q: "Data flow diagrams belong to which model type?", o: ["Scenario-based", "Flow-oriented", "Behavioural", "Class-oriented"], a: 1, w: "Flow-oriented models show how functions transform data as it moves."},
    {q: "The primary focus during analysis modeling is on:", o: ["how", "what", "who", "when"], a: 1, w: "What interaction, objects, functions, behaviours, interfaces and constraints; not how."},
    {q: "Which is NOT one of the three objectives of the requirements model?", o: ["Describe what the customer requires", "Establish a basis for design", "Define requirements that can be validated", "Select the programming language"], a: 3, w: "Language choice is an implementation decision."},
    {q: "The analysis model bridges the gap between:", o: ["code and tests", "system description and design model", "users and managers", "hardware and network"], a: 1, w: "Pressman's Figure 8.1."},
    {q: "Analysis rule of thumb: delay consideration of:", o: ["the information domain", "software architecture and non-functional details", "user interaction", "functions"], a: 1, w: "Infrastructure and NFR detail come later in modeling."},
    {q: "Which requirements modeling principle is also called separation of concerns?", o: ["Principle 1", "Principle 2", "Principle 4 (partitioning)", "Principle 5"], a: 2, w: "Partition models hierarchically: divide and conquer."},
    {q: "The video-game maze example illustrates principle:", o: ["1, information domain", "3, behaviour", "5, essence before implementation", "2, functions"], a: 2, w: "The essence is 'player instructs protagonist'; voice, joystick, etc. are implementation."},
    {q: "Data flowing in, data flowing out and data stores make up the:", o: ["information domain", "behavioural domain", "architecture", "UI"], a: 0, w: "Principle 1 defines the information domain this way."},
    {q: "Which models have grown in popularity over the past decade per your slide?", o: ["Flow and data", "Scenario and class-based, supplemented with behavioural", "Only flow", "Only data"], a: 1, w: "Flow and data modeling became less common."},
    {q: "In a grammatical parse, verbs usually suggest:", o: ["classes", "attributes", "operations", "actors only"], a: 2, w: "Nouns suggest classes/attributes; verbs suggest operations."},
    {q: "Spot the error: 'Analysis and design modeling can always be cleanly separated.'", o: ["Correct", "Wrong: some design occurs during analysis and some analysis during design", "Wrong: analysis comes after design", "Wrong: there is no design model"], a: 1, w: "The slide says a clear division is not always possible."},
    {q: "Why is requirements analysis done iteratively?", o: ["To slow the project", "Customers and developers may be unsure of some needs, so model what is known and refine", "Because UML requires it", "To avoid testing"], a: 1, w: "Uncertainty on both sides favours an iterative approach."}
  ],
  exam: [
    {q: "State and explain the five operational requirements modeling principles. (10 marks)", m: 10, ans: String.raw`<ol>
<li><b>Information domain represented and understood (2):</b> data flowing into the system (users, other systems, devices), data flowing out (UI, network interfaces, reports, graphics) and data stores maintained permanently. E.g. a hostel app: input = room preferences; output = allotment letter; store = allocation table.</li>
<li><b>Functions defined (2):</b> functions that directly benefit users and internal support functions; some transform input data; others control internal processing or external elements.</li>
<li><b>Behaviour represented (2):</b> software behaviour is driven by external events: user input, control data from another system, monitoring data over a network. E.g. "payment confirmed" moves a booking to Confirmed.</li>
<li><b>Models partitioned hierarchically (2):</b> divide and conquer; a complex problem is split into subproblems until each is easy to understand: partitioning or separation of concerns (e.g. level-0 DFD refined into level-1).</li>
<li><b>Move from essence to implementation (2):</b> describe the problem from the user's view without considering how it will be implemented; implementation detail belongs to design (video-game example: "instruct protagonist" vs voice, keyboard, joystick, motion or eye tracking).</li>
</ol>`},
    {q: "Explain the different types of requirements models produced by requirements analysis. Which are most commonly used today? (5 marks)", m: 5, ans: String.raw`<ul><li><b>Scenario-based:</b> requirements from the view of actors (use cases, activity diagrams). (1)</li><li><b>Class-oriented:</b> classes with attributes and operations and their collaborations. (1)</li><li><b>Behavioural:</b> how the software reacts to internal/external events (state, sequence diagrams). (1)</li><li><b>Data:</b> the information domain (ER model). <b>Flow-oriented:</b> functional elements transforming data (DFD). (1)</li><li>Today scenario and class-based methods, supplemented with behavioural approaches, are most popular; flow and data modeling are less common. (1)</li></ul>`},
    {q: "What are the objectives of the requirements (analysis) model? Explain with a diagram how the analysis model acts as a bridge. (5 marks)", m: 5, ans: String.raw`<p><b>Objectives (3):</b> (1) describe what the customer requires; (2) establish a basis for the creation of a software design; (3) define a set of requirements that can be validated once the software is built.</p>
<p><b>Bridge (2):</b> the analysis model sits between the <b>system description</b> (overall business functionality: software, hardware, data, human elements) and the <b>design model</b> (application architecture, user interface, component-level structure). Every element of the requirements model is traceable to parts of the design model.</p>
<svg viewBox="0 0 480 90" class="fig" role="img" aria-label="System description to analysis model to design model">
<rect x="5" y="20" width="130" height="50" rx="8" class="s-gray f-gray"/><text x="70" y="50" text-anchor="middle" font-size="12" fill="currentColor">System description</text>
<rect x="175" y="20" width="130" height="50" rx="8" class="s-acc f-acc"/><text x="240" y="50" text-anchor="middle" font-size="12" class="t-acc">Analysis model</text>
<rect x="345" y="20" width="130" height="50" rx="8" class="s-purple f-purple"/><text x="410" y="50" text-anchor="middle" font-size="12" class="t-purple">Design model</text>
<line x1="135" y1="45" x2="173" y2="45" class="s-gray" stroke-width="2"/><line x1="305" y1="45" x2="343" y2="45" class="s-gray" stroke-width="2"/>
</svg>`},
    {q: "Explain the analysis rules of thumb that should be followed when creating an analysis model. (5 marks)", m: 5, ans: String.raw`<ol><li>Focus on requirements visible in the problem or business domain, keeping abstraction high.</li><li>Every element should add to the understanding of the information domain, function and behaviour.</li><li>Delay consideration of software architecture and non-functional details until later.</li><li>Be aware of system coupling (how elements interconnect) and minimise it.</li><li>The model should provide value to all stakeholders, and be kept as simple as possible without sacrificing clarity.</li></ol>`},
    {q: "Perform a grammatical parse on the following and identify candidate analysis classes, attributes and operations: 'A patient books an appointment with a doctor for a time slot. The receptionist confirms the appointment and the system sends an SMS reminder. After the consultation the doctor writes a prescription.' (10 marks)", m: 10, ans: String.raw`<p><b>Step 1, nouns (3):</b> patient, appointment, doctor, time slot, receptionist, system, SMS reminder, consultation, prescription.</p>
<p><b>Step 2, verbs (2):</b> books, confirms, sends, writes.</p>
<p><b>Step 3, decide (3):</b></p>
<div class="tw"><table><tr><th class="l">Candidate</th><th class="l">Decision</th></tr>
<tr><td class="l">Patient</td><td class="l g">Class: name, phone, patientId; book()</td></tr>
<tr><td class="l">Doctor</td><td class="l g">Class: doctorId, specialisation; writePrescription()</td></tr>
<tr><td class="l">Appointment</td><td class="l g">Class: date, status; confirm(), cancel()</td></tr>
<tr><td class="l">Time slot</td><td class="l y">Attribute of Appointment (or small class Slot if availability must be managed)</td></tr>
<tr><td class="l">Prescription</td><td class="l g">Class: medicines, dosage, date</td></tr>
<tr><td class="l">SMS reminder</td><td class="l y">Operation sendReminder() of a NotificationService</td></tr>
<tr><td class="l">Receptionist</td><td class="l y">Actor; class only if staff data stored</td></tr>
<tr><td class="l">System, consultation</td><td class="l r">Rejected: "system" is the whole; consultation is an event (could become a state)</td></tr></table></div>
<p><b>Step 4, behaviour (2):</b> Appointment states: Requested, then Confirmed (receptionist confirms), then Completed (after consultation) or Cancelled.</p>`},
    {q: "Distinguish between 'essential information' and 'implementation detail' in requirements modeling, with two examples. (5 marks)", m: 5, ans: String.raw`<ul><li><b>Essence (2):</b> what the user needs, described from their perspective, with no consideration of how it will be built. Belongs in the requirements model.</li><li><b>Implementation (1):</b> how the essence is realised; belongs in the design model.</li><li><b>Example 1 (1):</b> video game: essence "player instructs the protagonist's direction"; implementation: voice, keyboard, joystick, motion sensor, eye tracking.</li><li><b>Example 2 (1):</b> exam portal: essence "student identity is verified before the exam"; implementation: password + OTP, fingerprint, or face recognition.</li></ul>`}
  ]
});
COURSE.lessons.push({
  id: 'm2-10',
  mod: 2,
  title: 'Requirement modeling with scenarios: actors, use cases, exceptions and use case diagrams',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">User satisfaction tops the list of success measures, so requirements modeling starts with how <b>actors</b> want to use the system. Your slides (Pressman 8.2) show how to find actors, write use cases from informal narratives to formal templates, find <b>exceptions</b> with secondary scenarios, and draw a <b>use case diagram</b>. "What are use cases? Explain the process of developing them with an example" was a 10-mark CAT-1 question.</p>

<h2>1. Actors and user profiles</h2>
<div class="box def"><p class="t">Actor</p><p>A UML <b>actor</b> models an entity that interacts with a system object. Actors may represent <b>roles</b> played by human stakeholders or <b>external hardware</b>/systems that exchange information with the system. A single physical entity may be portrayed by <b>several actors</b> if it plays several roles (a professor who is also a parent using the school app).</p></div>
<div class="cards">
<div class="card2 blue"><b>Primary actor</b>Interacts directly to achieve the use case's goal and usually starts it (Homeowner, Customer, Student).</div>
<div class="card2 teal"><b>Secondary actor</b>Supports the system so the primary actor can achieve the goal (System administrator, cameras, payment gateway, bank server).</div>
<div class="card2 purple"><b>UML profile</b>A way to extend a model to other domains or platforms (web to mobile), or to show different users' viewpoints (an ATM seen by an administrator vs by a customer).</div>
</div>

<h2>2. Creating use cases</h2>
<div class="box def"><p class="t">Use case</p><p>Cockburn calls a use case a "<b>contract for behaviour</b>": it defines how an actor uses a computer-based system to accomplish some goal. It describes a specific usage scenario in plain language from the point of view of a defined actor.</p></div>
<p>Four questions to answer: (1) what to write about, (2) how much, (3) how detailed, (4) how to organise. <b>What to write about</b> comes from inception and elicitation: requirements meetings identify stakeholders, scope, goals, priorities, known functions and the objects the system manipulates. Start by <b>listing the functions or activities performed by a specific actor</b>.</p>

<h3>From narrative to ordered steps (from your class slides)</h3>
<p>SafeHome surveillance functions for the <b>homeowner</b> actor: select camera to view; request thumbnails from all cameras; display camera views in a device window; control pan and zoom; selectively record camera output; replay camera output; access camera surveillance via the Internet.</p>
<div class="steps">
<div class="st"><b>Informal narrative (user story).</b> "If I'm at a remote location, I can use any mobile device with a browser to log on to the SafeHome Products website. I enter my user ID and two levels of passwords... I select 'surveillance'... 'pick a camera'... the floor plan is displayed... I select the camera... 'view'... a one-frame-per-second view appears..."</div>
<div class="st"><b>Ordered sequence (primary scenario), ACS-DCV.</b> 1 Homeowner logs onto the website. 2 Enters user ID. 3 Enters two passwords (each at least eight characters). 4 System displays all major function buttons. 5 Homeowner selects "surveillance". 6 Selects "pick a camera". 7 System displays the floor plan. 8 Selects a camera icon. 9 Selects "view". 10 System displays a viewing window identified by camera ID. 11 System displays video at one frame per second.</div>
<div class="st"><b>Ask three questions at each step</b> (Schneider and Winters): Can the actor take some other action here? Could the actor meet an error condition here? Could some other behaviour occur here (an event outside the actor's control)?</div>
<div class="st"><b>Steps 6 and 7 answered.</b> Other action: view thumbnail snapshots of all cameras. Error: no floor plan has been configured ("No floor plan configured for this house"). Other behaviour: an alarm condition occurs; since this can happen during almost any interaction, it becomes a <b>separate use case</b>, "Alarm condition encountered", referenced from others.</div>
<div class="st"><b>Result.</b> These become <b>secondary scenarios</b> (exceptions) of the use case. An <b>exception</b> is a situation (a failure or an alternative chosen by the actor) that makes the system behave somewhat differently.</div>
</div>

<div class="box tip"><p class="t">More exception-hunting questions (Cockburn)</p>
<ul>
<li>Is there a <b>validation function</b> in this use case? Then a validation error could occur.</li>
<li>Could a <b>supporting function or actor fail to respond</b> (time out)?</li>
<li>Could <b>poor performance</b> cause improper user actions (a slow page makes the user click "pay" three times)?</li>
</ul>
<p><b>Rationalise the list:</b> note an exception in the use case only if the software can <b>detect</b> the condition and then <b>handle</b> it. Some exceptions lead to a new use case.</p></div>

<h2>3. Documenting a use case formally</h2>
<p>When a use case is critical or has many steps and exceptions, use a formal template. Key fields: <b>goal in context</b> (overall scope), <b>precondition</b> (what is true before), <b>trigger</b> (event that starts it), <b>scenario</b> (actor actions and system responses), <b>exceptions</b>.</p>
<div class="tw"><table>
<tr><th class="l" colspan="2">Use case: Access camera surveillance via the Internet, display camera views (ACS-DCV) (from your class slides)</th></tr>
<tr><td class="l b">Iteration</td><td class="l">2, last modification January 14 by V. Raman</td></tr>
<tr><td class="l b">Primary actor</td><td class="l">Homeowner</td></tr>
<tr><td class="l b">Goal in context</td><td class="l">To view output of cameras placed throughout the house from any remote location via the Internet</td></tr>
<tr><td class="l b">Preconditions</td><td class="l">System fully configured; appropriate user ID and passwords obtained</td></tr>
<tr><td class="l b">Trigger</td><td class="l">The homeowner decides to take a look inside the house while away</td></tr>
<tr><td class="l g">Scenario</td><td class="l">Steps 1 to 11 above</td></tr>
<tr><td class="l r">Exceptions</td><td class="l">1 ID or passwords incorrect: see use case Validate ID and passwords. 2 Surveillance not configured: error message, see Configure surveillance function. 3 Homeowner selects "View thumbnail snapshots for all cameras": see that use case. 4 Floor plan not available or not configured: error message, see Configure floor plan. 5 Alarm condition: see Alarm condition encountered.</td></tr>
<tr><td class="l y">Priority</td><td class="l">Moderate, implement after basic functions</td></tr>
<tr><td class="l y">When available</td><td class="l">Third increment</td></tr>
<tr><td class="l y">Frequency of use</td><td class="l">Infrequent</td></tr>
<tr><td class="l y">Channel to actor</td><td class="l">PC-based browser and Internet connection</td></tr>
<tr><td class="l p">Secondary actors</td><td class="l">System administrator (PC-based system), cameras (wireless connectivity)</td></tr>
<tr><td class="l p">Open issues</td><td class="l">Protection against misuse by SafeHome employees? Is security sufficient (privacy)? Is Internet response acceptable given video bandwidth? Higher frame rate on fast connections?</td></tr>
</table></div>

<h2>4. The use case diagram</h2>
<p>Each use case is an <b>oval</b>, actors are <b>stick figures</b>, the <b>system boundary</b> is a rectangle. The diagram shows relations among use cases in the usage scenario. Here is a preliminary SafeHome-style diagram:</p>
<svg viewBox="0 0 680 360" class="fig" role="img" aria-label="Use case diagram for SafeHome: homeowner actor on the left connected to use cases arm/disarm system, access system via Internet, respond to alarm event, encounter error condition, reconfigure sensors; system administrator and sensors and cameras actors on the right; access via Internet includes validate ID and passwords; view thumbnails extends access camera surveillance">
<defs><marker id="a101" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10" fill="none" class="s-gray" stroke-width="1.5"/></marker></defs>
<rect x="150" y="10" width="380" height="340" rx="6" class="s-acc f-bg" stroke-width="2"/>
<text x="340" y="30" text-anchor="middle" font-size="13" font-weight="bold" class="t-acc">SafeHome system</text>
<g class="s-blue" stroke-width="2" fill="none"><circle cx="60" cy="120" r="12"/><line x1="60" y1="132" x2="60" y2="165"/><line x1="40" y1="145" x2="80" y2="145"/><line x1="60" y1="165" x2="45" y2="190"/><line x1="60" y1="165" x2="75" y2="190"/></g>
<text x="60" y="208" text-anchor="middle" font-size="12" class="t-blue">Homeowner</text>
<g class="s-teal" stroke-width="2" fill="none"><circle cx="615" cy="60" r="12"/><line x1="615" y1="72" x2="615" y2="105"/><line x1="595" y1="85" x2="635" y2="85"/><line x1="615" y1="105" x2="600" y2="130"/><line x1="615" y1="105" x2="630" y2="130"/></g>
<text x="615" y="148" text-anchor="middle" font-size="11" class="t-teal">System admin</text>
<g class="s-purple" stroke-width="2" fill="none"><circle cx="615" cy="200" r="12"/><line x1="615" y1="212" x2="615" y2="245"/><line x1="595" y1="225" x2="635" y2="225"/><line x1="615" y1="245" x2="600" y2="270"/><line x1="615" y1="245" x2="630" y2="270"/></g>
<text x="615" y="288" text-anchor="middle" font-size="11" class="t-purple">Sensors / cameras</text>
<ellipse cx="290" cy="65" rx="95" ry="20" class="s-blue f-blue" stroke-width="2"/><text x="290" y="69" text-anchor="middle" font-size="11" fill="currentColor">Arm / disarm system</text>
<ellipse cx="290" cy="118" rx="95" ry="20" class="s-blue f-blue" stroke-width="2"/><text x="290" y="122" text-anchor="middle" font-size="11" fill="currentColor">Access system via Internet</text>
<ellipse cx="290" cy="171" rx="95" ry="20" class="s-blue f-blue" stroke-width="2"/><text x="290" y="175" text-anchor="middle" font-size="11" fill="currentColor">Access camera surveillance</text>
<ellipse cx="290" cy="224" rx="95" ry="20" class="s-blue f-blue" stroke-width="2"/><text x="290" y="228" text-anchor="middle" font-size="11" fill="currentColor">Respond to alarm event</text>
<ellipse cx="290" cy="300" rx="95" ry="20" class="s-blue f-blue" stroke-width="2"/><text x="290" y="304" text-anchor="middle" font-size="11" fill="currentColor">Reconfigure sensors</text>
<ellipse cx="455" cy="95" rx="68" ry="20" class="s-green f-green" stroke-width="2"/><text x="455" y="92" text-anchor="middle" font-size="10" fill="currentColor">Validate ID</text><text x="455" y="104" text-anchor="middle" font-size="10" fill="currentColor">and passwords</text>
<ellipse cx="455" cy="262" rx="68" ry="20" class="s-amber f-amber" stroke-width="2"/><text x="455" y="259" text-anchor="middle" font-size="10" fill="currentColor">View thumbnails</text><text x="455" y="271" text-anchor="middle" font-size="10" fill="currentColor">of all cameras</text>
<line x1="78" y1="140" x2="196" y2="68" class="s-blue"/><line x1="78" y1="143" x2="196" y2="120" class="s-blue"/><line x1="78" y1="148" x2="196" y2="170" class="s-blue"/><line x1="78" y1="152" x2="196" y2="222" class="s-blue"/><line x1="78" y1="158" x2="198" y2="296" class="s-blue"/>
<line x1="385" y1="115" x2="388" y2="102" class="s-green" stroke-dasharray="5 3"/>
<line x1="372" y1="110" x2="390" y2="100" class="s-green" stroke-dasharray="5 3" marker-end="url(#a101)"/>
<text x="395" y="135" font-size="10" class="t-green">&#171;include&#187;</text>
<line x1="430" y1="243" x2="352" y2="186" class="s-amber" stroke-dasharray="5 3" marker-end="url(#a101)"/>
<text x="398" y="208" font-size="10" class="t-amber">&#171;extend&#187;</text>
<line x1="600" y1="90" x2="523" y2="95" class="s-teal"/><line x1="600" y1="95" x2="385" y2="300" class="s-teal"/>
<line x1="598" y1="228" x2="385" y2="226" class="s-purple"/><line x1="598" y1="232" x2="385" y2="175" class="s-purple"/>
</svg>

<div class="tw"><table>
<tr><th class="l">Relationship</th><th class="l">Meaning</th><th class="l">Arrow</th><th class="l">Example</th></tr>
<tr><td class="l g">&#171;include&#187;</td><td class="l">The base use case <b>always</b> uses the included behaviour (shared, mandatory step)</td><td class="l">Dashed arrow from base to included</td><td class="l">Access via Internet includes Validate ID and passwords</td></tr>
<tr><td class="l y">&#171;extend&#187;</td><td class="l">Optional or conditional behaviour added to a base use case at an extension point</td><td class="l">Dashed arrow from extension to base</td><td class="l">View thumbnails extends Access camera surveillance</td></tr>
<tr><td class="l b">Generalisation</td><td class="l">A specialised actor or use case inherits from a general one</td><td class="l">Solid line, hollow triangle to parent</td><td class="l">Pay by UPI and Pay by card specialise Pay</td></tr>
<tr><td class="l">Association</td><td class="l">Actor participates in a use case</td><td class="l">Solid line</td><td class="l">Homeowner to Arm/disarm system</td></tr>
</table></div>
<div class="box note"><p class="t">Note</p><p>Include/extend and generalisation are standard UML notation; Pressman's figure shows the simpler preliminary diagram. Use case diagrams are drawn in full in Module 3 and the lab.</p></div>

<h3>Limitations of use cases</h3>
<ul>
<li>A use case is only as good as its author; an unclear description is misleading or ambiguous.</li>
<li>It focuses on <b>functional and behavioural</b> requirements and is generally <b>inappropriate for non-functional</b> requirements.</li>
<li>Where great detail and precision are needed (safety-critical systems), a use case may not be sufficient.</li>
<li>Still, scenario-based modeling is appropriate for most situations.</li>
</ul>

<h2>5. Supplementing use cases: activity and swimlane diagrams</h2>
<p>A UML <b>activity diagram</b> adds detail to a use case like a flowchart: rounded rectangles for functions, diamonds for decisions, arrows for flow, solid bars for parallel activities. A <b>swimlane diagram</b> splits it into lanes showing which actor or analysis class does each activity.</p>
<svg viewBox="0 0 680 300" class="fig" role="img" aria-label="Swimlane diagram for ACS-DCV with three lanes: homeowner, camera, interface. Homeowner enters password and user ID; interface checks validity, prompts re-entry if invalid; homeowner selects surveillance, picks camera; interface displays floor plan; camera generates video; interface shows view">
<defs><marker id="a102" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<rect x="10" y="10" width="220" height="280" class="s-blue f-blue" stroke-width="1.5"/><rect x="230" y="10" width="220" height="280" class="s-green f-green" stroke-width="1.5"/><rect x="450" y="10" width="220" height="280" class="s-purple f-purple" stroke-width="1.5"/>
<text x="120" y="30" text-anchor="middle" font-size="13" font-weight="bold" class="t-blue">Homeowner</text><text x="340" y="30" text-anchor="middle" font-size="13" font-weight="bold" class="t-green">Interface</text><text x="560" y="30" text-anchor="middle" font-size="13" font-weight="bold" class="t-purple">Camera</text>
<circle cx="120" cy="48" r="7" class="d-gray"/>
<rect x="40" y="62" width="160" height="28" rx="14" class="s-blue f-bg"/><text x="120" y="81" text-anchor="middle" font-size="11" fill="currentColor">enter user ID + passwords</text>
<polygon points="340,98 375,118 340,138 305,118" class="s-green f-bg"/><text x="340" y="122" text-anchor="middle" font-size="10" fill="currentColor">valid?</text>
<rect x="250" y="150" width="70" height="26" rx="13" class="s-red f-red"/><text x="285" y="167" text-anchor="middle" font-size="10" class="t-red">re-prompt</text>
<rect x="40" y="150" width="160" height="28" rx="14" class="s-blue f-bg"/><text x="120" y="169" text-anchor="middle" font-size="11" fill="currentColor">select surveillance, pick camera</text>
<rect x="260" y="195" width="160" height="28" rx="14" class="s-green f-bg"/><text x="340" y="214" text-anchor="middle" font-size="11" fill="currentColor">display floor plan, view</text>
<rect x="480" y="195" width="160" height="28" rx="14" class="s-purple f-bg"/><text x="560" y="214" text-anchor="middle" font-size="11" fill="currentColor">generate video output</text>
<rect x="260" y="245" width="160" height="28" rx="14" class="s-green f-bg"/><text x="340" y="264" text-anchor="middle" font-size="11" fill="currentColor">show video at 1 fps</text>
<line x1="120" y1="55" x2="120" y2="60" class="s-gray" marker-end="url(#a102)"/>
<path d="M200 76 L340 76 L340 96" fill="none" class="s-gray" marker-end="url(#a102)"/>
<path d="M320 128 L285 128 L285 148" fill="none" class="s-red" marker-end="url(#a102)"/><text x="292" y="143" font-size="9" class="t-red">no</text>
<path d="M250 163 L230 163 L230 70 L202 70" fill="none" class="s-red" stroke-dasharray="4 3" marker-end="url(#a102)"/>
<path d="M305 118 L120 118 L120 148" fill="none" class="s-gray" marker-end="url(#a102)"/><text x="215" y="112" font-size="9" class="t-green">yes</text>
<path d="M200 170 L340 170 L340 193" fill="none" class="s-gray" marker-end="url(#a102)"/>
<line x1="420" y1="209" x2="478" y2="209" class="s-gray" marker-end="url(#a102)"/>
<path d="M560 223 L560 259 L422 259" fill="none" class="s-gray" marker-end="url(#a102)"/>
</svg>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (CAT-style: developing a use case)</p>
<p class="q">Develop the use case "Transfer funds" for an online banking system, following the use-case development process.</p>
<p class="sol">Solution</p>
<ol><li><b>Identify actors:</b> primary: Customer; secondary: Bank core system, Payment gateway; also Bank administrator for other use cases.</li><li><b>Identify use cases for the actor:</b> Login, View balance, Transfer funds, Pay bills.</li><li><b>Define scope/boundary:</b> the banking app handles transfers; merchant systems are outside.</li><li><b>Template:</b> name Transfer funds; actor Customer; goal: move money to a beneficiary; precondition: customer logged in, beneficiary added; trigger: customer chooses "Transfer".</li><li><b>Main flow:</b> 1 Customer selects Transfer funds. 2 Enters beneficiary and amount. 3 System shows summary. 4 Customer confirms and enters OTP. 5 System validates OTP and balance, debits and credits. 6 System shows confirmation and sends SMS.</li><li><b>Exceptions:</b> 4a wrong OTP three times: transaction cancelled, see Validate OTP; 5a insufficient balance: rejected with message; 5b bank core times out: transaction marked pending, see Reconcile transaction.</li><li><b>Postcondition:</b> amount transferred and balances updated. Then draw the use case diagram and review with stakeholders.</li></ol>
<p class="ans">Answer: actors, use cases, boundary, formal description with main and alternate flows, diagram, review.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">For the step "Student clicks Submit exam" in an online exam use case, apply the three secondary-scenario questions.</p>
<p class="sol">Solution</p>
<ol><li><b>Other action?</b> The student may choose "Review flagged questions" instead: secondary scenario.</li><li><b>Error condition?</b> Network drops while submitting: answers must be saved locally and resubmitted; the system can detect and handle it, so note it as an exception.</li><li><b>Other behaviour (outside the actor's control)?</b> The exam timer expires at that moment: auto-submit. Since time-out can happen at any step, make it a separate use case "Auto-submit at time-out" referenced from others.</li></ol>
<p class="ans">Answer: review-flagged (alternative), network failure (exception), timer expiry (separate referenced use case).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Identify actors and use cases for a library system and say which relationships are include and extend.</p>
<p class="sol">Solution</p>
<ol><li>Actors: Member (primary), Librarian (primary), Payment gateway (secondary).</li><li>Use cases: Search catalogue, Borrow book, Return book, Renew loan, Pay fine, Add book.</li><li>Borrow book &#171;include&#187; Check member eligibility (always done).</li><li>Pay fine &#171;extend&#187; Return book (only if the book is late).</li><li>Payment gateway is associated with Pay fine.</li></ol>
<p class="ans">Answer: as listed.</p></div>

<h2>7. Build your own use case</h2>
<div class="tool" data-x="t10"><p class="tt">Use case template builder <span>fill the fields, get a formatted template and a checklist</span></p>
<div class="row"><label>Use case name <input type="text" data-f="name" value="Book hostel room"></label><label>Primary actor <input type="text" data-f="actor" value="Student"></label></div>
<div class="row"><label>Goal in context <input type="text" data-f="goal" value="Reserve a room for next semester"></label><label>Precondition <input type="text" data-f="pre" value="Student logged in; fees paid"></label></div>
<div class="row"><label>Trigger <input type="text" data-f="trig" value="Allocation window opens"></label></div>
<div class="row"><label>Scenario steps (one per line) <textarea rows="5" data-f="steps">Student opens room booking
System shows available rooms by block
Student selects a room
System confirms and shows booking ID</textarea></label></div>
<div class="row"><label>Exceptions (one per line) <textarea rows="3" data-f="exc">Room taken meanwhile: system shows next options</textarea></label></div>
<div class="row"><button type="button" class="btn p" data-go>Build template</button></div>
<div class="out" data-r></div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing use cases about internal processing ("database stores record") instead of actor-system interaction.</li>
<li>Making a use case for every tiny step. A use case delivers a <b>goal</b> of value to the actor.</li>
<li>Drawing the system as an actor, or putting actors inside the system boundary.</li>
<li>Reversing include/extend arrows: include points <b>to</b> the included use case; extend points <b>to</b> the base it extends.</li>
<li>Trying to capture NFRs (performance, security levels) in a use case; put them in the NFR section of the SRS.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Actor</div><div class="bk">Role of a human or external device/system that interacts with the system</div></div>
<div class="flip"><div class="fr">Use case (Cockburn)</div><div class="bk">A contract for behaviour: how an actor uses the system to reach a goal</div></div>
<div class="flip"><div class="fr">Primary scenario</div><div class="bk">Ordered main sequence of actor actions and system responses, no alternatives</div></div>
<div class="flip"><div class="fr">Three questions for secondary scenarios</div><div class="bk">Other action? Error condition? Other behaviour from outside events?</div></div>
<div class="flip"><div class="fr">Exception</div><div class="bk">Failure or chosen alternative that makes the system behave differently</div></div>
<div class="flip"><div class="fr">When to note an exception</div><div class="bk">If the software can detect the condition and then handle it</div></div>
<div class="flip"><div class="fr">Precondition vs trigger</div><div class="bk">What is true before vs the event that starts the use case</div></div>
<div class="flip"><div class="fr">&#171;include&#187;</div><div class="bk">Base always uses the included behaviour</div></div>
<div class="flip"><div class="fr">&#171;extend&#187;</div><div class="bk">Optional/conditional behaviour added to a base use case</div></div>
<div class="flip"><div class="fr">Use case weakness</div><div class="bk">Not suited to non-functional requirements; may lack precision for safety-critical systems</div></div>
<div class="flip"><div class="fr">Swimlane diagram</div><div class="bk">Activity diagram split into lanes by actor or analysis class</div></div>
</div>
`,
  quiz: [
    {q: "A UML actor can represent:", o: ["only human users", "roles played by people or external hardware/systems", "only databases", "only classes inside the system"], a: 1, w: "Actors model entities interacting with the system: human roles or external devices/systems."},
    {q: "One physical person playing two roles is modelled as:", o: ["one actor always", "several actors", "a use case", "a class"], a: 1, w: "A single entity may be portrayed by several actors if it takes on several roles."},
    {q: "Cockburn characterises a use case as a:", o: ["test plan", "contract for behaviour", "class diagram", "database schema"], a: 1, w: "It defines the way an actor uses the system to accomplish a goal."},
    {q: "To begin developing use cases you should first:", o: ["draw the class diagram", "list the functions or activities performed by a specific actor", "write the code", "design the database"], a: 1, w: "The slide's starting point."},
    {q: "A use case written as a numbered sequence with no alternatives is called a:", o: ["secondary scenario", "primary scenario", "exception", "trigger"], a: 1, w: "Sequential presentations without alternatives are primary scenarios."},
    {q: "In ACS-DCV, 'No floor plan configured for this house' is an example of:", o: ["the trigger", "an error-condition exception (secondary scenario)", "a precondition", "a primary actor"], a: 1, w: "It answers 'could the actor encounter an error condition here?'"},
    {q: "Why is 'Alarm condition encountered' made a separate use case?", o: ["It never happens", "It can occur during virtually any interaction, so it is referenced from many use cases", "It is non-functional", "Actors cannot see it"], a: 1, w: "Behaviour that can occur at any time is written once and referenced."},
    {q: "An exception should be noted in the use case if:", o: ["the user mentions it", "the software can detect the condition and then handle it", "it is rare", "it is a performance issue"], a: 1, w: "Cockburn's rationalisation criterion."},
    {q: "In the formal template, 'what is known to be true before the use case starts' is the:", o: ["trigger", "precondition", "goal in context", "open issue"], a: 1, w: "Precondition; the trigger is the event that starts it."},
    {q: "'The homeowner decides to take a look inside the house while away' is the ACS-DCV:", o: ["goal in context", "trigger", "precondition", "exception"], a: 1, w: "It is the event that gets the use case started."},
    {q: "In ACS-DCV, the cameras are:", o: ["primary actors", "secondary actors", "use cases", "preconditions"], a: 1, w: "Secondary actors: system administrator and cameras."},
    {q: "In a use case diagram, a use case is drawn as:", o: ["a rectangle", "an oval", "a stick figure", "a diamond"], a: 1, w: "Ovals for use cases, stick figures for actors, a rectangle for the system boundary."},
    {q: "'Pay fine' happens only when a book is returned late. Relationship to 'Return book':", o: ["include", "extend", "generalisation", "association"], a: 1, w: "Conditional, optional behaviour extends the base use case."},
    {q: "Use cases are generally inappropriate for:", o: ["functional requirements", "behavioural requirements", "non-functional requirements", "actor goals"], a: 2, w: "The slide says they focus on functional and behavioural requirements."},
    {q: "A diagram showing which actor or class performs each activity is a:", o: ["swimlane diagram", "class diagram", "deployment diagram", "Gantt chart"], a: 0, w: "Swimlanes partition an activity diagram by responsibility."},
    {q: "Spot the error: 'In ACS-DCV the homeowner enters one password of any length.'", o: ["Correct", "Wrong: two passwords, each at least eight characters", "Wrong: no password", "Wrong: a fingerprint"], a: 1, w: "Step 3: two passwords, each at least eight characters long."}
  ],
  exam: [
    {q: "What are use cases? Explain the process of developing use cases in software engineering. Illustrate your answer with a suitable example. (10 marks)", m: 10, ans: String.raw`<div class="box exam"><p class="t">Asked in CSI1007 CAT-1 B1, Winter 2025-26 (Q5)</p></div>
<p><b>Definition (2):</b> a use case describes how an actor interacts with the system to achieve a specific goal; a "contract for behaviour" (Cockburn), written from the user's perspective, independent of implementation. It captures functional requirements and is a basis for design and testing.</p>
<p><b>Process (5):</b></p>
<ol><li><b>Identify actors:</b> primary (direct users) and secondary (external systems/devices).</li><li><b>Identify use cases:</b> list functions each actor performs (from inception, elicitation, meetings).</li><li><b>Define scope and boundary:</b> what is inside/outside the system.</li><li><b>Write descriptions:</b> informal narrative, then ordered primary scenario, then formal template (name, actors, goal, precondition, trigger, main flow, exceptions, postcondition, priority, open issues).</li><li><b>Develop secondary scenarios:</b> ask at each step: other action? error? outside behaviour? Keep exceptions the software can detect and handle.</li><li><b>Draw the use case diagram</b> (actors, ovals, boundary, include/extend).</li><li><b>Review and validate</b> with stakeholders and refine.</li></ol>
<p><b>Example (3):</b> Online banking, "Transfer funds": actor Customer; precondition logged in; main flow: select transfer, enter beneficiary and amount, confirm, system processes, confirmation shown; alternate: insufficient balance, transaction rejected; postcondition: balances updated. (Diagram: Customer associated with Login, View balance, Transfer funds, Pay bills; Transfer funds includes Validate OTP.)</p>`},
    {q: "Draw a use case diagram for an Online Examination System with actors Student, Faculty, Administrator and the Email service. Show at least one include and one extend relationship. (10 marks)", m: 10, ans: String.raw`<svg viewBox="0 0 640 330" class="fig" role="img" aria-label="Online exam use case diagram: Student takes exam, views result; Faculty creates exam, evaluates descriptive answers; Administrator manages users, schedules exam; Email service secondary actor; take exam includes login; request re-evaluation extends view result">
<rect x="140" y="10" width="360" height="310" rx="6" class="s-acc f-bg" stroke-width="2"/><text x="320" y="30" text-anchor="middle" font-size="13" class="t-acc">Online Examination System</text>
<g class="s-blue" stroke-width="2" fill="none"><circle cx="55" cy="70" r="10"/><line x1="55" y1="80" x2="55" y2="105"/><line x1="38" y1="90" x2="72" y2="90"/><line x1="55" y1="105" x2="43" y2="125"/><line x1="55" y1="105" x2="67" y2="125"/></g><text x="55" y="140" text-anchor="middle" font-size="11" class="t-blue">Student</text>
<g class="s-green" stroke-width="2" fill="none"><circle cx="55" cy="215" r="10"/><line x1="55" y1="225" x2="55" y2="250"/><line x1="38" y1="235" x2="72" y2="235"/><line x1="55" y1="250" x2="43" y2="270"/><line x1="55" y1="250" x2="67" y2="270"/></g><text x="55" y="285" text-anchor="middle" font-size="11" class="t-green">Faculty</text>
<g class="s-purple" stroke-width="2" fill="none"><circle cx="585" cy="70" r="10"/><line x1="585" y1="80" x2="585" y2="105"/><line x1="568" y1="90" x2="602" y2="90"/><line x1="585" y1="105" x2="573" y2="125"/><line x1="585" y1="105" x2="597" y2="125"/></g><text x="585" y="140" text-anchor="middle" font-size="11" class="t-purple">Administrator</text>
<g class="s-teal" stroke-width="2" fill="none"><circle cx="585" cy="215" r="10"/><line x1="585" y1="225" x2="585" y2="250"/><line x1="568" y1="235" x2="602" y2="235"/><line x1="585" y1="250" x2="573" y2="270"/><line x1="585" y1="250" x2="597" y2="270"/></g><text x="585" y="285" text-anchor="middle" font-size="11" class="t-teal">Email service</text>
<ellipse cx="250" cy="65" rx="70" ry="18" class="s-blue f-blue"/><text x="250" y="69" text-anchor="middle" font-size="11" fill="currentColor">Take exam</text>
<ellipse cx="400" cy="65" rx="55" ry="18" class="s-gray f-gray"/><text x="400" y="69" text-anchor="middle" font-size="11" fill="currentColor">Login</text>
<ellipse cx="250" cy="120" rx="70" ry="18" class="s-blue f-blue"/><text x="250" y="124" text-anchor="middle" font-size="11" fill="currentColor">View result</text>
<ellipse cx="410" cy="160" rx="80" ry="18" class="s-amber f-amber"/><text x="410" y="164" text-anchor="middle" font-size="11" fill="currentColor">Request re-evaluation</text>
<ellipse cx="250" cy="215" rx="70" ry="18" class="s-green f-green"/><text x="250" y="219" text-anchor="middle" font-size="11" fill="currentColor">Create exam</text>
<ellipse cx="250" cy="275" rx="80" ry="18" class="s-green f-green"/><text x="250" y="279" text-anchor="middle" font-size="11" fill="currentColor">Evaluate answers</text>
<ellipse cx="420" cy="245" rx="70" ry="18" class="s-purple f-purple"/><text x="420" y="249" text-anchor="middle" font-size="11" fill="currentColor">Schedule exam</text>
<ellipse cx="420" cy="295" rx="65" ry="18" class="s-purple f-purple"/><text x="420" y="299" text-anchor="middle" font-size="11" fill="currentColor">Manage users</text>
<line x1="70" y1="90" x2="180" y2="65" class="s-blue"/><line x1="70" y1="95" x2="180" y2="120" class="s-blue"/>
<line x1="70" y1="235" x2="180" y2="215" class="s-green"/><line x1="70" y1="240" x2="172" y2="272" class="s-green"/>
<line x1="570" y1="95" x2="490" y2="245" class="s-purple"/><line x1="570" y1="100" x2="485" y2="292" class="s-purple"/>
<line x1="570" y1="235" x2="490" y2="245" class="s-teal"/>
<line x1="320" y1="65" x2="343" y2="65" class="s-gray" stroke-dasharray="4 3"/><text x="330" y="55" text-anchor="middle" font-size="9" class="t-mute">&#171;include&#187;</text>
<line x1="365" y1="145" x2="300" y2="130" class="s-amber" stroke-dasharray="4 3"/><text x="345" y="128" font-size="9" class="t-amber">&#171;extend&#187;</text>
</svg>
<p><b>Marking:</b> actors correctly outside boundary (2); at least 6 meaningful use cases (3); associations (2); include: Take exam includes Login (1.5); extend: Request re-evaluation extends View result (1.5). Email service is a secondary actor linked to Schedule exam (notifications).</p>`},
    {q: "Write a formal use case (template) for 'Withdraw cash' at an ATM, including goal in context, preconditions, trigger, scenario, at least three exceptions, priority and secondary actors. (10 marks)", m: 10, ans: String.raw`<div class="tw"><table>
<tr><td class="l b">Use case</td><td class="l">Withdraw cash</td></tr>
<tr><td class="l b">Primary actor</td><td class="l">Customer</td></tr>
<tr><td class="l b">Goal in context</td><td class="l">Obtain cash from the customer's account at any ATM of the bank</td></tr>
<tr><td class="l b">Preconditions</td><td class="l">ATM in service with cash; customer has a valid card and PIN</td></tr>
<tr><td class="l b">Trigger</td><td class="l">Customer inserts card</td></tr>
<tr><td class="l g">Scenario</td><td class="l">1 Customer inserts card. 2 ATM reads card, asks for PIN. 3 Customer enters PIN. 4 ATM validates PIN with bank. 5 ATM shows options; customer selects Withdraw. 6 Customer enters amount. 7 ATM checks balance and limit with bank. 8 ATM dispenses cash and returns card. 9 ATM prints receipt; bank debits account.</td></tr>
<tr><td class="l r">Exceptions</td><td class="l">3a Wrong PIN: re-prompt; third failure, card retained (see Retain card). 6a Amount not a multiple of 100: error, re-enter. 7a Insufficient balance or limit exceeded: message, return to options. 8a Cash cassette empty: message, transaction cancelled, ATM goes out of service. 4a/7b Bank network timeout: transaction cancelled, card returned.</td></tr>
<tr><td class="l y">Priority</td><td class="l">Essential, first increment</td></tr>
<tr><td class="l y">Frequency</td><td class="l">Very frequent</td></tr>
<tr><td class="l p">Secondary actors</td><td class="l">Bank core system (network), cash dispenser hardware</td></tr>
<tr><td class="l p">Open issues</td><td class="l">Support cardless (UPI) withdrawal? Behaviour if power fails during dispensing?</td></tr></table></div>
<p><b>Marking:</b> header fields 3, scenario 4, exceptions 2, other fields 1.</p>`},
    {q: "Differentiate primary and secondary scenarios. Explain the questions used to find use case exceptions, with the SafeHome ACS-DCV example. (5 marks)", m: 5, ans: String.raw`<ul><li><b>Primary scenario (1):</b> the ordered main sequence of actor actions and system responses without alternatives (ACS-DCV steps 1 to 11).</li><li><b>Secondary scenarios (1):</b> alternative behaviour that is part of the same use case (exceptions).</li><li><b>Questions (2):</b> Can the actor take another action here? (at steps 6-7: view thumbnails of all cameras). Can an error occur? (no floor plan configured). Can other behaviour occur from outside events? (alarm condition: made a separate use case referenced from others). Cockburn adds: validation functions, supporting functions timing out, poor performance causing repeated clicks.</li><li><b>Rationalise (1):</b> record an exception only if the software can detect and handle it.</li></ul>`},
    {q: "Explain include and extend relationships in use case diagrams with examples. (5 marks)", m: 5, ans: String.raw`<ul><li><b>Include (2):</b> the base use case always incorporates the behaviour of the included use case; used to factor out common mandatory steps. Dashed arrow labelled &#171;include&#187; from base to included. E.g. Withdraw cash and Transfer funds both include Validate PIN.</li><li><b>Extend (2):</b> the extending use case adds optional or conditional behaviour to a base use case at an extension point. Dashed arrow labelled &#171;extend&#187; from the extension to the base. E.g. Pay late fee extends Return book (only if overdue).</li><li><b>Difference (1):</b> include is mandatory and the base is incomplete without it; extend is conditional and the base is complete on its own.</li></ul>`},
    {q: "What are the limitations of use cases as a requirements modeling tool? How are activity and swimlane diagrams used to supplement them? (5 marks)", m: 5, ans: String.raw`<ul><li><b>Limitations (3):</b> only as good as the author; unclear descriptions are misleading or ambiguous; focus on functional and behavioural requirements, inappropriate for non-functional requirements; may lack the detail and precision needed for safety-critical systems.</li><li><b>Supplements (2):</b> an activity diagram gives a graphical, flowchart-like view of the use case's flow (functions, decisions, parallel paths); a swimlane diagram partitions it into lanes showing which actor or analysis class performs each activity (ACS-DCV: homeowner, interface, camera).</li></ul>`},
    {q: "For a hospital online appointment system: a patient logs in, searches for a doctor by department, views available slots, books one if available, pays online and receives a confirmation; a doctor can later recommend lab tests. Identify the actors, list the use cases, and write the primary scenario and two exceptions for 'Book appointment'. (10 marks)", m: 10, ans: String.raw`<p><b>Actors (2):</b> Patient (primary), Doctor (primary), Payment gateway (secondary), Hospital database / lab system (secondary), Notification service (secondary).</p>
<p><b>Use cases (3):</b> Register/Login, Search doctor, View slots, Book appointment, Make payment, Receive notification, Recommend lab test, View/download report.</p>
<p><b>Book appointment, primary scenario (3):</b> 1 Patient logs in (include Login). 2 Patient searches doctors by department. 3 System lists doctors. 4 Patient selects doctor and date. 5 System shows available slots (checks the doctor's daily limit). 6 Patient selects a slot. 7 System reserves it and asks for payment. 8 Patient pays via gateway (include Make payment). 9 System confirms the appointment and sends a notification.</p>
<p><b>Exceptions (2):</b> 5a No slots left (doctor's daily limit reached): system shows the next available date. 8a Payment fails or times out: slot released after 10 minutes, patient informed.</p>
<p>(This scenario is based on the case in BAITE103 CAT-2 E2 2025-26 Q1, where the activity and sequence diagrams for it were asked; those diagrams are Module 3.)</p>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-x="t10"]');
    if (!box) return;
    var r = box.querySelector('[data-r]');
    function val(k) { var el = box.querySelector('[data-f="' + k + '"]'); return el ? String(el.value || '').trim() : ''; }
    function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    box.querySelector('[data-go]').addEventListener('click', function () {
      var steps = val('steps').split('\n').map(function (s) { return s.trim(); }).filter(function (s) { return s; });
      var exc = val('exc').split('\n').map(function (s) { return s.trim(); }).filter(function (s) { return s; });
      var tips = [];
      if (!val('name')) tips.push('Give the use case a verb-noun name (e.g. "Book hostel room").');
      if (!val('actor')) tips.push('Name the primary actor.');
      if (!val('pre')) tips.push('State a precondition (what is true before it starts).');
      if (!val('trig')) tips.push('State the trigger (the event that starts it).');
      if (steps.length < 3) tips.push('A scenario usually needs at least 3 steps.');
      var actor = val('actor').toLowerCase();
      var sys = steps.filter(function (s) { return /^system\b/i.test(s); }).length;
      var act = steps.filter(function (s) { return actor && s.toLowerCase().indexOf(actor) === 0; }).length;
      if (steps.length && sys === 0) tips.push('No step starts with "System": show the system\'s responses, not only actor actions.');
      if (steps.length && act === 0) tips.push('No step starts with the actor\'s name: a use case is an interaction between actor and system.');
      if (exc.length === 0) tips.push('Add exceptions: ask "other action? error? outside event?" at each step.');
      var h = '<p><b>Use case:</b> ' + esc(val('name')) + '<br><b>Primary actor:</b> ' + esc(val('actor')) + '<br><b>Goal in context:</b> ' + esc(val('goal')) + '<br><b>Preconditions:</b> ' + esc(val('pre')) + '<br><b>Trigger:</b> ' + esc(val('trig')) + '</p><p><b>Scenario:</b></p><ol>';
      steps.forEach(function (s) { h += '<li>' + esc(s) + '</li>'; });
      h += '</ol><p><b>Exceptions:</b></p><ol>';
      exc.forEach(function (s) { h += '<li>' + esc(s) + '</li>'; });
      h += '</ol><p><b>Checklist:</b> ' + (tips.length ? tips.map(esc).join(' ') : 'Looks complete. Next: add priority, frequency of use, secondary actors and open issues.') + '</p>';
      r.innerHTML = h;
    });
  }
});
