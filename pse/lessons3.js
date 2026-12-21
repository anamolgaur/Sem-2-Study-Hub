(function(){const S=String.raw;
LESSONS.push(
{id:'3.1',mod:3,title:'Architectural design and styles',min:25,
 read:[['Module 3_6 Architectural Styles.pdf','Pressman 9e §10.3, pp. 187 to 192'],['Module 3_1 Context diagram.pdf','§10.6, pp. 196 to 197']],
 body:S`<p>An <b>architectural style</b> is a template for organising the components of a whole system and the ways they connect. Choosing it early shapes everything after, and a good architecture trades off qualities: performance, security, availability, reliability, usability, modifiability, testability, portability and scalability. More security checks, for instance, reduce performance.</p>
<table><tr><th>Style</th><th>Idea</th><th>Typical use</th></tr>
<tr><td>Data-centred (repository)</td><td>Components share a central data store</td><td>Databases, IDEs</td></tr>
<tr><td>Data-flow (pipes and filters)</td><td>Data passes through a chain of filters</td><td>Compilers, batch processing</td></tr>
<tr><td>Call and return (main program/subprogram)</td><td>Hierarchy of calls</td><td>Traditional programs</td></tr>
<tr><td>Layered</td><td>Each layer serves the one above</td><td>OS, network stacks, web apps</td></tr>
<tr><td>Client-server</td><td>Clients request, servers provide</td><td>Web, email</td></tr>
<tr><td>MVC</td><td>Separate data, display and control</td><td>Web and mobile apps</td></tr></table>
<p>An <b>architectural context diagram</b> shows the system with the external systems and actors it interacts with (Pressman §10.6). Defining <b>archetypes</b> means identifying abstract building blocks that every part of the system is made from.</p>`,
 qs:[{q:'More security checks usually reduce which quality?',o:['performance','portability','scalability','testability'],a:0,w:'They add processing.'},{q:'Which style has each layer serve the one above?',o:['Repository','Layered','Pipes and filters','MVC'],a:1,w:'That is layered architecture.'}]},

{id:'3.2',mod:3,title:'Pipes and filters, and MVC',min:25,
 read:[['Module 3_7 Model View Controller.pdf','Pressman 9e §10.6, p. 192'],['Module 3_6 Architectural Styles.pdf','data-flow architecture, p. 188']],
 body:S`<h4>Pipes and filters</h4>
<p>Data enters, flows through filters and leaves transformed. Each filter expects data in one form, produces another, and does not know how its neighbours work. A single straight chain is called <b>batch sequential</b>.</p>
<figure><img src="fig/pipes.svg" alt="Pipes and filters"><figcaption>A pipes-and-filters chain.</figcaption></figure>
<h4>MVC</h4>
<p>The <b>Model</b> holds data and rules, the <b>View</b> prepares what the user sees, the <b>Controller</b> takes the request and picks the model action and the view. Flow: the user acts on the View, the View sends input to the Controller, the Controller updates the Model, the Model notifies the View, and the View redraws.</p>
<figure><img src="fig/mvc.svg" alt="MVC"><figcaption>Model, View and Controller in a web request.</figcaption></figure>
<p class="note">Memory aid: in a restaurant, the waiter is the Controller, the kitchen is the Model and the plated dish is the View.</p>`,
 qs:[{q:'In MVC, the component that receives input and chooses the view is the',o:['Model','View','Controller','Database'],a:2,w:'The Controller.'},{q:'A single straight pipes-and-filters chain is called',o:['layered','client-server','repository','batch sequential'],a:3,w:'Batch sequential.'}]},

{id:'3.3',mod:3,title:'Modularity and functional independence',min:20,
 read:[['Module 3_7 Modulairty_Coupling and Cohesion.pdf','Pressman 9e §9.3.5 to 9.3.10, pp. 165 to 169']],
 body:S`<p>Good design rests on abstraction, architecture, patterns, separation of concerns, <b>modularity</b>, information hiding, <b>functional independence</b>, stepwise refinement, refactoring and design classes.</p>
<p><b>Modularity</b> divides software into separately named and addressable components. It makes the software manageable, but the cost does not keep falling: as you split into more modules, the cost of integrating them rises, so there is a sweet spot.</p>
<p><b>Information hiding:</b> each module hides its design decisions behind an interface. <b>Functional independence</b> comes from modules with a single purpose and little interaction with others, measured by <b>cohesion</b> and <b>coupling</b>. <b>Stepwise refinement</b> develops a design top-down, adding detail at each step. <b>Refactoring</b> improves the structure without changing behaviour.</p>
<p>A <b>design class</b> is a class refined for implementation, with attributes, operations and relationships (for example composition and aggregation).</p>`,
 qs:[{q:'Functional independence is measured by',o:['lines of code','cohesion and coupling','number of classes','test cases'],a:1,w:'High cohesion, low coupling.'},{q:'Refactoring changes',o:['behaviour','structure only','requirements','the customer'],a:1,w:'Behaviour stays the same.'}]},

{id:'3.4',mod:3,title:'Coupling and cohesion',min:35,
 read:[['Module 3_7 Modulairty_Coupling and Cohesion.pdf','functional independence, p. 167'],['Study book','Module 3, section 3.6']],
 body:S`<p>A good design has <b>high cohesion</b> inside modules and <b>low coupling</b> between them. Independent modules are easier to maintain and test, errors stay where they began, and modules can be reused. Low coupling prevents the <b>ripple effect</b>: an error or change spreading to connected modules.</p>
<figure><img src="fig/ladders.svg" alt="Coupling and cohesion ladders"><figcaption>Read each ladder from worst (top) to best (bottom).</figcaption></figure>
<table><tr><th>Coupling (worst to best)</th><th>Meaning</th></tr>
<tr><td>Content</td><td>One module changes the inside of another</td></tr><tr><td>Common</td><td>Modules share global data</td></tr><tr><td>Control</td><td>A flag from one module steers another</td></tr><tr><td>Stamp</td><td>Whole data structure passed, only part used</td></tr><tr><td>Data</td><td>Only the needed values are passed</td></tr></table>
<table><tr><th>Cohesion (best to worst)</th><th>Elements of the module...</th></tr>
<tr><td>Functional</td><td>all contribute to one task</td></tr><tr><td>Sequential</td><td>pass output to each other in order</td></tr><tr><td>Communicational</td><td>work on the same data</td></tr><tr><td>Procedural</td><td>follow a required order of execution</td></tr><tr><td>Temporal</td><td>run at the same time (e.g. start-up)</td></tr><tr><td>Logical</td><td>are related by category, chosen by a flag</td></tr><tr><td>Coincidental</td><td>have no relation at all</td></tr></table>
<p class="note">Cohesion, best to worst: Fat Indian Sumo Cooks Prepare Tasty Lunch Curry (Functional, Informational, Sequential, Communicational, Procedural, Temporal, Logical, Coincidental). Coupling, worst to best: Cats Can Chase Small Dogs Unharmed (Content, Common, Control, Stamp, Data, Uncoupled).</p>
<p><b>Answer pattern:</b> name the type, say why it fits, give the fix that moves it one rung better. Example: a module holding reverseString(), addSeven() and printLine() has <b>coincidental</b> cohesion; split it into three single-purpose functions.</p>`,
 qs:[{q:'Which coupling is worst?',o:['Data','Stamp','Content','Control'],a:2,w:'Content coupling.'},{q:'Passing a whole Customer record when only the name is used is',o:['data coupling','stamp coupling','control coupling','common coupling'],a:1,w:'Stamp coupling.'}]},

{id:'4.1',mod:4,title:'Testing basics and levels',min:25,
 read:[['Module 4_AI Software Systems.pdf','Pressman 9e §21.10 to 21.11 (acceptance, alpha and beta testing)'],['Study book','Module 4, sections 4.1 to 4.2']],
 body:S`<p><b>Testing</b> runs a program to find errors before the user does. <b>Debugging</b> finds and fixes the cause once a test reveals a failure.</p>
<p><b>Verification</b> asks "are we building the product right?" (reviews, inspections). <b>Validation</b> asks "are we building the right product?" (tests against needs).</p>
<table><tr><th>Level</th><th>What is tested</th><th>Who / how</th></tr>
<tr><td>Unit</td><td>One component alone</td><td>Developer, white-box (JUnit, NUnit)</td></tr>
<tr><td>Integration</td><td>Modules combined</td><td>Top-down (stubs), bottom-up (drivers), sandwich, big-bang</td></tr>
<tr><td>Validation / acceptance</td><td>Requirements met</td><td>Alpha: developer's site. Beta: real users at their site</td></tr>
<tr><td>System</td><td>Software, hardware, people, data together</td><td>Overall function and performance</td></tr></table>
<p>Pressman: the <b>alpha test</b> is at the developer's site with users observed in a natural but controlled setting; the <b>beta test</b> is at the end-user site, a live application the developer does not control.</p>
<p>A <b>stub</b> stands in for a lower module that is not ready; a <b>driver</b> calls the module under test in place of a missing upper module.</p>`,
 qs:[{q:'A stub replaces',o:['a lower module not yet ready','the main program','the database','the tester'],a:0,w:'Used in top-down integration.'},{q:'Alpha testing is done',o:['by real users at their site','at the developer\'s site','by the compiler','before coding'],a:1,w:'Controlled, with the developer present.'}]},

{id:'4.2',mod:4,title:'Black-box techniques',min:40,
 read:[['Study book','Module 4, sections 4.4 and worked examples']],
 body:S`<p>Black-box testing works from the specification without seeing the code.</p>
<h4>Equivalence partitioning</h4>
<p>Split inputs into classes the program treats alike, then test <b>one value per class</b>.</p>
<table><tr><th>Input is</th><th>Classes</th></tr><tr><td>A range</td><td>1 valid, 2 invalid</td></tr><tr><td>A specific value</td><td>1 valid, 2 invalid</td></tr><tr><td>A member of a set</td><td>1 valid, 1 invalid</td></tr><tr><td>A Boolean</td><td>1 valid, 1 invalid</td></tr></table>
<h4>Boundary value analysis</h4>
<p>Errors cluster at the edges. For a range min to max test $\min-1,\ \min,\ \min+1,\ \max-1,\ \max,\ \max+1$.</p>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> An age field accepts 18 to 56. Design tests.</p><ol><li>EP: valid 18 to 56; invalid 17 or less; invalid 57 or more. Test 30, 10, 70.</li><li>BVA: 17, 18, 19, 55, 56, 57.</li></ol></div>
<h4>Decision tables and state transitions</h4>
<p>A <b>decision table</b> lists combinations of conditions and the resulting actions; each column becomes a test. With 3 true/false conditions there are at most $2^3=8$ rules before simplifying. <b>State transition testing</b> is used when the same input gives different results depending on the earlier state (vending machine, login with lock-out).</p>`,
 qs:[{q:'A password must be 6 to 10 characters. BVA tests are',o:['6 and 10','5, 6, 7, 9, 10, 11','1, 6, 10, 20','6, 7, 8, 9, 10'],a:1,w:'Just below, on and just above each boundary.'},{q:'A range input gives how many equivalence classes?',o:['2','3','4','1'],a:1,w:'One valid and two invalid.'}]},

{id:'4.3',mod:4,title:'White-box testing and cyclomatic complexity',min:40,
 read:[['Study book','Module 4, sections 4.5 and the flow graph worked example']],
 body:S`<p>White-box testing uses the code. <b>Basis path testing</b> draws the <b>flow graph</b> (nodes are statements or blocks, edges are control flow) and counts the independent paths with <b>cyclomatic complexity</b> $V(G)$. Three equivalent formulas:</p>
$$V(G)=E-N+2,\qquad V(G)=P+1,\qquad V(G)=\text{number of regions}$$
<p>Here $E$ is edges, $N$ nodes and $P$ predicate (decision) nodes. $V(G)$ is the number of independent paths and an upper bound on tests needed to execute every statement at least once. The highest $V(G)$ modules should be tested first.</p>
<figure><img src="fig/flowgraph.svg" alt="Flow graph"><figcaption>A flow graph with 7 nodes and 8 edges.</figcaption></figure>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> Find $V(G)$ for the graph above.</p><ol><li>$E=8,\ N=7$, so $V(G)=8-7+2=3$.</li><li>Check: two decision nodes give $P+1=3$.</li><li>There are 3 independent paths, so at least 3 tests are needed.</li></ol></div>`,
 qs:[{q:'A flow graph has E=8 and N=7. V(G) is',o:['2','3','4','5'],a:1,w:'8 − 7 + 2 = 3.'},{q:'Code has three predicate nodes. V(G) is',o:['2','3','5','4'],a:3,w:'P + 1 = 4.'}]},

{id:'4.4',mod:4,title:'Test cases, regression and smoke testing',min:20,
 read:[['Study book','Module 4, sections 4.3 and 4.6']],
 body:S`<p>A <b>test case</b> is a set of conditions and steps that checks a feature. Fields: ID, description, prerequisites, steps, test data, expected result, actual result, status (pass, fail, not executed, blocked), created by, executed by.</p>
<p>Good test cases are based on the requirements (never guesswork), crisp and clear, and chosen with techniques because testing every input is impossible.</p>
<table><tr><th>Type</th><th>Meaning</th></tr><tr><td>Regression</td><td>Re-run old tests after a change to check nothing broke; usually automated</td></tr><tr><td>Smoke</td><td>Quick check of the main functions of a new build: does it even start?</td></tr><tr><td>Black-box vs white-box</td><td>Black: from requirements, by testers. White: from code, by developers.</td></tr></table>
<p><b>Why integration testing:</b> modules are written by different people, interfaces may not match, and requirements may have changed after unit testing.</p>`,
 qs:[{q:'Regression testing means',o:['testing only new features','re-running old tests after a change','testing without code','testing by beta users'],a:1,w:'Check nothing broke.'},{q:'Smoke testing checks',o:['whether a new build is stable enough for deeper testing','heat from hardware','documentation','security only'],a:0,w:'A quick sanity check.'}]},

{id:'4.5',mod:4,title:'Testing AI systems, usability and accessibility',min:35,
 read:[['Module 4_AI Software Systems.pdf','Pressman 9e §21.10 to 21.11.3, about pp. 429 to 434']],
 body:S`<p>This lesson comes from the Module 4 reading in Pressman 9e.</p>
<h4>Testing AI systems (§21.10)</h4>
<p>AI techniques (machine learning, data mining, statistics, rule-based systems) make software context aware or self-adaptive. They are hard to test because of the large number of data interactions whose occurrence is hard to predict, so engineers rely on <b>simulation and model-based techniques</b>.</p>
<ul><li><b>Static testing</b> is verification by review: human domain experts agree that the information and its use are represented correctly, and the code reflects the specification.</li><li><b>Dynamic testing</b> is validation by executing test cases to show the system conforms to the behaviour the experts specified. New relationships found by data mining must be validated by experts before safety-critical use.</li></ul>
<h4>Model-based testing (MBT)</h4>
<p>A black-box technique that uses the requirements model (user stories, UML state diagrams) to generate test cases. Five steps:</p>
<ol><li>Analyse or create the behavioural model.</li><li>Traverse it and specify the inputs that force each state transition.</li><li>Note the expected outputs for each transition.</li><li>Execute the test cases, manually or with a script.</li><li>Compare actual and expected results and correct.</li></ol>
<p>MBT suits event-driven applications such as context-aware mobile apps.</p>
<h4>Usability testing (§21.11.1)</h4>
<p>Measures how easily users interact with the app. Categories include interactivity, layout, readability, aesthetics, display characteristics, time sensitivity, feedback, personalization, help, accessibility and trustworthiness. Features are graded on a qualitative scale by users.</p>
<h4>Accessibility testing (§21.11.2)</h4>
<p>Verifies that people with visual, hearing, movement and cognitive impairments can use the system. Examples: text descriptions for non-text objects, colour never the only carrier of information, high contrast and magnification options, speech input alternatives, and no blinking or auto-scrolling content.</p>
<h4>Playability testing (§21.11.3)</h4>
<p>Checks whether a game or simulation is fun and usable. Developers watch players without interrupting and note where the player is stuck.</p>
<p class="note">I only read this reading closely for the headings and the points above. Skim the rest of §21.9 on real-time and mobile testing for context.</p>`,
 qs:[{q:'Model-based testing is',o:['a white-box technique','a black-box technique that uses the requirements model','only for hardware','a type of debugging'],a:1,w:'It generates tests from behavioural models such as state diagrams.'},{q:'Accessibility testing includes checking that',o:['colour is the only way to show information','non-text objects have text descriptions','content blinks to attract attention','only a mouse can be used'],a:1,w:'Alternative channels help users with impairments.'}]}
);})();
