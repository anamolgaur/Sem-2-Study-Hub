COURSE.lessons.push({
  id: 'm4-1',
  mod: 4,
  title: 'Testing fundamentals: purpose, V and V, testing principles',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Module 4 starts with one idea: testing is done to <b>find errors</b>, not to prove the program is perfect. This lesson builds the vocabulary every later lesson uses (error, fault, failure, test case, verification, validation) and the seven testing principles that a CAT-2 question on a drone system was built around.</p>

<h2>1. What is software testing?</h2>
<div class="box def"><p class="t">Definition (your Module 4 slides, after Pressman)</p>
<p><b>Testing</b> is the process of exercising a program with the specific intent of <b>finding errors</b> prior to delivery to the end user.</p></div>
<p>Notice the wording: a test that finds an error is a <span class="hl-g">successful</span> test. A test that finds nothing has told you very little. Myers' classic statement says the same: a good test case has a high probability of finding an as-yet-undiscovered error.</p>

<h3>What testing shows</h3>
<p>Your slide "What Testing Shows" (a picture in the deck) lists four things a test run reveals:</p>
<div class="cards">
<div class="card2 red"><b>Errors</b>Wrong output, crashes, wrong state.</div>
<div class="card2 blue"><b>Requirements conformance</b>Does each function do what the SRS says?</div>
<div class="card2 amber"><b>Performance</b>Response time, throughput, memory use.</div>
<div class="card2 green"><b>An indication of quality</b>Fewer, less severe defects found over time suggests better quality.</div>
</div>

<h3>Error, fault, failure: the chain</h3>
<svg viewBox="0 0 620 150" class="fig" role="img" aria-label="Chain: a human error leads to a fault in code which, when executed, causes a failure seen by the user; testing reveals failures, debugging removes faults">
<defs><marker id="m4a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="30" width="160" height="56" rx="10" class="s-purple f-purple" stroke-width="2"/>
<text x="90" y="54" font-size="13" text-anchor="middle" class="t-purple" font-weight="600">Error (mistake)</text>
<text x="90" y="72" font-size="11" text-anchor="middle" class="t-purple">by a person</text>
<rect x="230" y="30" width="160" height="56" rx="10" class="s-amber f-amber" stroke-width="2"/>
<text x="310" y="54" font-size="13" text-anchor="middle" class="t-amber" font-weight="600">Fault / defect / bug</text>
<text x="310" y="72" font-size="11" text-anchor="middle" class="t-amber">sits in the code</text>
<rect x="450" y="30" width="160" height="56" rx="10" class="s-red f-red" stroke-width="2"/>
<text x="530" y="54" font-size="13" text-anchor="middle" class="t-red" font-weight="600">Failure</text>
<text x="530" y="72" font-size="11" text-anchor="middle" class="t-red">wrong behaviour seen</text>
<line x1="172" y1="58" x2="226" y2="58" stroke="currentColor" stroke-width="1.6" marker-end="url(#m4a1)"/>
<line x1="392" y1="58" x2="446" y2="58" stroke="currentColor" stroke-width="1.6" marker-end="url(#m4a1)"/>
<text x="199" y="50" font-size="10" text-anchor="middle" class="t-mute">causes</text>
<text x="419" y="50" font-size="10" text-anchor="middle" class="t-mute">executed</text>
<rect x="440" y="104" width="180" height="34" rx="8" class="s-green f-green" stroke-width="1.5"/>
<text x="530" y="125" font-size="12" text-anchor="middle" class="t-green">Testing reveals failures</text>
<rect x="220" y="104" width="180" height="34" rx="8" class="s-blue f-blue" stroke-width="1.5"/>
<text x="310" y="125" font-size="12" text-anchor="middle" class="t-blue">Debugging removes faults</text>
</svg>

<h3>Testing versus debugging</h3>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Testing</th><th class="l">Debugging</th></tr>
<tr><td class="l">Goal</td><td class="l">Show that errors exist (find failures)</td><td class="l">Locate the cause of a known failure and correct it</td></tr>
<tr><td class="l">Starts from</td><td class="l">Requirements, design, code</td><td class="l">A failed test (a symptom)</td></tr>
<tr><td class="l">Can be planned?</td><td class="l">Yes: test plan, test cases, expected results</td><td class="l">Hard to plan; it is detective work</td></tr>
<tr><td class="l">Who</td><td class="l">Developers and an independent test group (ITG)</td><td class="l">Developers only (they know the code)</td></tr>
<tr><td class="l">Result</td><td class="l">Test report, defect list</td><td class="l">Corrected code (then regression tests)</td></tr>
</table></div>
<p>The slide "Strategic Approach" says it directly: <i>testing and debugging are different activities, but debugging must be accommodated in any testing strategy.</i></p>

<h2>2. The strategic approach (slide 4)</h2>
<ol>
<li>To test effectively, first conduct effective <b>technical reviews</b>: many errors are removed before testing starts.</li>
<li>Testing begins at the <b>component level</b> and works <b>outward</b> toward the whole system.</li>
<li>Different testing techniques suit different software engineering approaches (conventional, object-oriented, web/mobile, AI).</li>
<li>Testing is conducted by the <b>developer</b> of the software and, for large projects, by an <b>independent test group (ITG)</b>.</li>
<li>Testing and debugging are different activities.</li>
</ol>
<div class="box note"><p class="t">Who should test? (Pressman)</p>
<p>The developer understands the code best but has a "vested interest" in showing it works, so tests gently. The ITG has no such interest and is paid to break the software. They work together: the developer does unit (and often integration) testing and stays available to fix errors that the ITG finds.</p></div>

<h2>3. Verification and validation (V and V)</h2>
<div class="box def"><p class="t">Definitions (slide 5, Boehm)</p>
<p><b>Verification</b>: the set of tasks that ensure that software <b>correctly implements a specific function</b>. Boehm: <i>"Are we building the product right?"</i></p>
<p><b>Validation</b>: the set of tasks that ensure that the software that has been built is <b>traceable to customer requirements</b>. Boehm: <i>"Are we building the right product?"</i></p></div>

<div class="cards">
<div class="card2 blue"><b>Verification: product right</b>Compares each work product with its specification. Mostly static: reviews, walkthroughs, inspections, desk checks, plus unit and integration tests against the design.</div>
<div class="card2 green"><b>Validation: right product</b>Compares the finished software with what the customer actually needs. Dynamic: validation tests, acceptance tests, alpha and beta tests.</div>
</div>

<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Verification</th><th class="l">Validation</th></tr>
<tr><td class="l">Question</td><td class="l b">Are we building the product right?</td><td class="l g">Are we building the right product?</td></tr>
<tr><td class="l">Checked against</td><td class="l">Specification / design documents</td><td class="l">Customer needs and requirements</td></tr>
<tr><td class="l">Typical methods</td><td class="l">Reviews, inspections, walkthroughs, static analysis, unit tests</td><td class="l">Validation testing, acceptance, alpha, beta, usability tests</td></tr>
<tr><td class="l">Code executed?</td><td class="l">Often not (static)</td><td class="l">Yes (dynamic)</td></tr>
<tr><td class="l">When</td><td class="l">Throughout development, every phase</td><td class="l">Mostly at the end of each increment</td></tr>
<tr><td class="l">Done by</td><td class="l">Developers, QA reviewers</td><td class="l">Testers, customers, end users</td></tr>
<tr><td class="l">Finds</td><td class="l">Defects in work products early (cheap to fix)</td><td class="l">Wrong or missing requirements, usability gaps</td></tr>
</table></div>

<h3>The V-model view</h3>
<p>The V-model (a variation of the waterfall in Module 1) shows each development level on the left paired with the test level that checks it on the right. Left-to-right arrows are where test plans are written.</p>
<svg viewBox="0 0 640 300" class="fig" role="img" aria-label="V model: requirements pairs with acceptance testing, system design with system testing, architecture design with integration testing, module design with unit testing, coding at the bottom">
<defs><marker id="m4a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="20" y="20" width="170" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="105" y="45" font-size="12" text-anchor="middle" class="t-blue">Requirements analysis</text>
<rect x="60" y="85" width="170" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="145" y="110" font-size="12" text-anchor="middle" class="t-blue">System design</text>
<rect x="100" y="150" width="170" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="185" y="175" font-size="12" text-anchor="middle" class="t-blue">Architecture design</text>
<rect x="140" y="215" width="170" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="225" y="240" font-size="12" text-anchor="middle" class="t-blue">Module design</text>
<rect x="250" y="262" width="140" height="34" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="320" y="284" font-size="12" text-anchor="middle" class="t-amber" font-weight="600">Coding</text>
<rect x="450" y="20" width="170" height="40" rx="8" class="s-green f-green" stroke-width="2"/><text x="535" y="45" font-size="12" text-anchor="middle" class="t-green">Acceptance testing</text>
<rect x="410" y="85" width="170" height="40" rx="8" class="s-green f-green" stroke-width="2"/><text x="495" y="110" font-size="12" text-anchor="middle" class="t-green">System testing</text>
<rect x="370" y="150" width="170" height="40" rx="8" class="s-green f-green" stroke-width="2"/><text x="455" y="175" font-size="12" text-anchor="middle" class="t-green">Integration testing</text>
<rect x="330" y="215" width="170" height="40" rx="8" class="s-green f-green" stroke-width="2"/><text x="415" y="240" font-size="12" text-anchor="middle" class="t-green">Unit testing</text>
<line x1="192" y1="40" x2="446" y2="40" class="s-purple" stroke-dasharray="5 4" stroke-width="1.5" marker-end="url(#m4a2)"/>
<line x1="232" y1="105" x2="406" y2="105" class="s-purple" stroke-dasharray="5 4" stroke-width="1.5" marker-end="url(#m4a2)"/>
<line x1="272" y1="170" x2="366" y2="170" class="s-purple" stroke-dasharray="5 4" stroke-width="1.5" marker-end="url(#m4a2)"/>
<text x="320" y="33" font-size="11" text-anchor="middle" class="t-purple">acceptance test plan</text>
<text x="320" y="98" font-size="11" text-anchor="middle" class="t-purple">system test plan</text>
<text x="20" y="285" font-size="12" class="t-blue" font-weight="600">verification side</text>
<text x="620" y="285" font-size="12" class="t-green" font-weight="600" text-anchor="end">validation side</text>
</svg>
<div class="box warn"><p class="t">Common mistake</p>
<p>Swapping the two Boehm questions. Memory trick: <b>V</b>erification = <b>V</b>s the spec ("product right"); v<b>A</b>lidation = <b>A</b>ctual user needs ("right product"). Also: unit testing against the design is verification; acceptance testing by the customer is validation.</p></div>

<h2>4. Seven principles of testing</h2>
<p>These are the principles the CSI1007 CAT-2 answer key uses (ISTQB list). Pressman adds a few of his own (below).</p>
<div class="tw"><table>
<tr><th>#</th><th class="l">Principle</th><th class="l">Meaning in one line</th></tr>
<tr><td>1</td><td class="l"><b>Testing shows the presence of defects, not their absence</b></td><td class="l">Zero failures found does not prove zero faults remain.</td></tr>
<tr><td>2</td><td class="l"><b>Exhaustive testing is impossible</b></td><td class="l">All input combinations cannot be run; use risk and techniques (EP, BVA, basis paths) to choose.</td></tr>
<tr><td>3</td><td class="l"><b>Early testing</b> (shift left)</td><td class="l">Start test activities (reviews, test planning) from requirements; defects cost less to fix early.</td></tr>
<tr><td>4</td><td class="l"><b>Defect clustering</b></td><td class="l">A few modules hold most defects (Pareto: about 80% of errors in 20% of modules).</td></tr>
<tr><td>5</td><td class="l"><b>Pesticide paradox</b></td><td class="l">Re-running the same tests stops finding new bugs; review and add new tests.</td></tr>
<tr><td>6</td><td class="l"><b>Testing is context dependent</b></td><td class="l">A banking app, a game and a pacemaker are tested differently.</td></tr>
<tr><td>7</td><td class="l"><b>Absence-of-errors fallacy</b></td><td class="l">A bug-free system that does not meet user needs is still a failure.</td></tr>
</table></div>
<div class="box"><p class="t">Pressman's testing principles (from the textbook)</p>
<ul>
<li>All tests should be <b>traceable to customer requirements</b>.</li>
<li>Tests should be <b>planned long before testing begins</b> (as soon as the requirements model is ready).</li>
<li>The <b>Pareto principle</b> applies: 80% of errors are likely traceable to 20% of components.</li>
<li>Testing should begin <b>"in the small"</b> and progress toward <b>"in the large"</b>.</li>
<li><b>Exhaustive testing is not possible.</b></li>
</ul></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (why exhaustive testing is impossible)</p>
<p class="q">A drone flight controller has 50 parameters, each with 10 possible values. If a simulator can run one million test cases per second, how long would exhaustive testing take?</p>
<p class="sol">Solution</p>
<ol><li>Number of combinations $= 10^{50}$.</li>
<li>Time $= 10^{50} / 10^{6} = 10^{44}$ seconds.</li>
<li>One year $\approx 3.156 \times 10^{7}$ s, so time $\approx 10^{44}/(3.156\times10^{7}) \approx 3.17\times10^{36}$ years.</li>
<li>The universe is about $1.4\times10^{10}$ years old, so the plan is hopeless.</li></ol>
<p class="ans">Answer: about $3.2\times10^{36}$ years; select tests by risk and test-design techniques instead.</p></div>

<div class="wex"><p class="lab">Worked example 2 (paths explode even in small programs)</p>
<p class="q">A loop runs 20 times and the loop body contains branches that give 5 different paths through it per iteration. How many distinct paths exist, and how long would it take to execute each once at one test per millisecond?</p>
<p class="sol">Solution</p>
<ol><li>Each iteration chooses one of 5 paths, independently: $5^{20} = 95{,}367{,}431{,}640{,}625 \approx 9.54\times10^{13}$ paths.</li>
<li>At 1000 tests per second: $9.54\times10^{13}/10^{3} = 9.54\times10^{10}$ s.</li>
<li>Divide by $3.156\times10^{7}$ s per year: about 3022 years.</li></ol>
<p class="ans">Answer: about $9.5\times10^{13}$ paths and roughly 3000 years. This is why white-box testing tests a <b>basis set</b> of independent paths, not every path.</p></div>

<div class="wex"><p class="lab">Worked example 3 (classify V or V)</p>
<p class="q">For an online exam portal, classify each activity as verification or validation: (a) inspecting the SRS for ambiguity; (b) code review of the timer module; (c) unit test that the timer counts down from 90 to 0 minutes as per design; (d) students try a mock exam and report the font is too small; (e) the university's exam cell runs an acceptance test before go-live.</p>
<p class="sol">Solution</p>
<ol><li>(a) Verification: a review of a work product against standards; no code runs.</li>
<li>(b) Verification: static review of code against design and coding standards.</li>
<li>(c) Verification: checks the unit against its design specification ("product right").</li>
<li>(d) Validation: real users judge whether the product suits their needs.</li>
<li>(e) Validation: the customer confirms the software meets the requirements.</li></ol>
<p class="ans">Answer: a, b, c verification; d, e validation.</p></div>

<div class="wex"><p class="lab">Worked example 4 (CSI1007 CAT-2 B1 Winter 2025-26, Q5: the drone plan)</p>
<p class="q">A self-driving delivery drone navigates urban areas and alerts ground staff about safety issues. The project manager plans to (i) test all $10^{50}$ combinations of 50 flight parameters, and (ii) test until zero errors are found before release. Identify three violated testing principles, then explain verification versus validation with drone examples and say which is more critical for public safety.</p>
<p class="sol">Solution</p>
<ol><li><b>Exhaustive testing is impossible</b>: plan (i) cannot finish (worked example 1). Use risk-based testing: prioritise collision avoidance, low battery, GPS loss, and use EP/BVA to cut combinations.</li>
<li><b>Testing shows the presence of defects, not their absence</b>: plan (ii) can never be confirmed; "zero errors found" only means the tests stopped finding them. Keep fail-safe designs (return-to-home, parachute).</li>
<li><b>Absence-of-errors fallacy</b>: even a defect-free drone fails if it does not meet real needs (for example, ground staff cannot hear the alert in street noise).</li>
<li>Verification: "building the product right", e.g. a review and unit test confirm the obstacle-avoidance routine turns away when the sensor reports an object within 5 m, as the design specifies.</li>
<li>Validation: "building the right product", e.g. a field trial confirms the drone actually delivers safely in a crowded market and that staff notice the alerts.</li>
<li>Validation is more critical for public safety: a system can match a wrong specification perfectly and still harm people; only validation in the real environment exposes that.</li></ol>
<p class="ans">Answer: exhaustive testing impossible; presence not absence; absence-of-errors fallacy (also acceptable: early testing, defect clustering, context dependence). Validation matters more for public safety.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing "the aim of testing is to show the program works". The aim is to <b>find errors</b>.</li>
<li>Calling debugging a testing technique. Debugging follows testing; it is not test design.</li>
<li>Saying "verification is done by the customer". Customers do validation (acceptance tests).</li>
<li>Listing "testing shows absence of defects" as a principle. It is the opposite.</li>
</ul></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>For a 10-mark "principles" question, write each principle as a bold heading, one line of meaning and one line applying it to the scenario in the question. The CSI1007 key gave marks for the scenario link ("Drone system needs risk-based testing"), not just the name.</p></div>

<div class="reveal"><button type="button" class="btn">Try it: one principle per situation</button><div hidden>
<ol><li>The same 200 regression tests have passed for six months, yet users keep reporting new bugs. <b>Pesticide paradox.</b></li>
<li>70% of bug reports come from the payment module. <b>Defect clustering.</b></li>
<li>A team reviews the SRS for testability in week 1. <b>Early testing.</b></li>
<li>The app passes all tests but users find it confusing and stop using it. <b>Absence-of-errors fallacy.</b></li>
<li>A medical device gets formal safety testing; a meme generator does not. <b>Context dependent.</b></li></ol></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Definition of testing</div><div class="bk">Exercising a program with the specific intent of finding errors prior to delivery to the end user.</div></div>
<div class="flip"><div class="fr">Verification (Boehm)</div><div class="bk">"Are we building the product right?" Software correctly implements a specific function.</div></div>
<div class="flip"><div class="fr">Validation (Boehm)</div><div class="bk">"Are we building the right product?" Software is traceable to customer requirements.</div></div>
<div class="flip"><div class="fr">Error, fault, failure</div><div class="bk">Human mistake; the defect it leaves in code; the wrong behaviour seen when that code runs.</div></div>
<div class="flip"><div class="fr">Pesticide paradox</div><div class="bk">Repeating the same tests stops finding new defects; tests must be reviewed and extended.</div></div>
<div class="flip"><div class="fr">Defect clustering</div><div class="bk">Most defects are found in a few modules (Pareto 80/20).</div></div>
<div class="flip"><div class="fr">Testing vs debugging</div><div class="bk">Testing finds failures; debugging locates and removes the fault behind a failure.</div></div>
<div class="flip"><div class="fr">ITG</div><div class="bk">Independent test group: testers without a stake in the code, who work with developers.</div></div>
</div>
`,
  quiz: [
    {q: "According to your slides, the purpose of testing is to", o: ["prove the program has no errors", "exercise the program with the intent of finding errors before delivery", "measure programmer productivity", "replace technical reviews"], a: 1, w: "The slide definition: exercising a program with the specific intent of finding errors prior to delivery."},
    {q: "Boehm's question for verification is", o: ["Are we building the right product?", "Are we building the product right?", "Is the customer satisfied?", "Is the code optimised?"], a: 1, w: "Verification checks conformance to the specification: product right."},
    {q: "Which activity is validation?", o: ["Code inspection", "Desk check of an algorithm", "Customer acceptance test", "Static analysis of source code"], a: 2, w: "Acceptance testing confirms the software meets the customer's real needs."},
    {q: "A programmer types '&lt;' instead of '&lt;='. The wrong character in the code is best called a", o: ["failure", "fault (defect)", "test case", "validation"], a: 1, w: "The mistake (error) leaves a fault in the code; a failure appears only when that code runs with a triggering input."},
    {q: "Which statement about testing and debugging is correct?", o: ["They are the same activity", "Debugging is done first, then testing", "Testing finds failures; debugging locates and fixes the cause", "Only testers debug"], a: 2, w: "Slide 4: testing and debugging are different activities."},
    {q: "Testing all 10^50 parameter combinations violates which principle?", o: ["Early testing", "Exhaustive testing is impossible", "Defect clustering", "Pesticide paradox"], a: 1, w: "The combinations can never all be executed."},
    {q: "Most bugs in an app are found in its payment module. This illustrates", o: ["the pesticide paradox", "defect clustering", "the absence-of-errors fallacy", "context dependence"], a: 1, w: "A small number of modules hold most of the defects (Pareto)."},
    {q: "A regression suite that never changes stops finding new bugs. This is", o: ["the pesticide paradox", "early testing", "exhaustive testing", "Pareto principle"], a: 0, w: "Like insects resisting a pesticide, code 'resists' repeated identical tests; add and revise tests."},
    {q: "An app passes every test but users reject it because it does not solve their problem. Principle?", o: ["Testing shows presence of defects", "Absence-of-errors fallacy", "Defect clustering", "Early testing"], a: 1, w: "Being bug-free is useless if the system does not meet user needs."},
    {q: "Per the slides, testing begins at the ___ level and works outward.", o: ["system", "component", "acceptance", "deployment"], a: 1, w: "Testing in the small (components) progresses to testing in the large."},
    {q: "In the V-model, the system test plan is derived from", o: ["coding", "module design", "system design", "acceptance criteria only"], a: 2, w: "Each left-side phase pairs with a right-side test level: system design with system testing."},
    {q: "Which is NOT one of Pressman's testing principles?", o: ["Tests should be traceable to customer requirements", "Exhaustive testing is not possible", "Testing should start in the large and move to the small", "Tests should be planned long before testing begins"], a: 2, w: "It is the reverse: begin in the small and progress toward the large."},
    {q: "A loop runs 10 times with 4 paths per iteration. Number of distinct paths?", o: ["40", "4^10 = 1,048,576", "10^4 = 10,000", "14"], a: 1, w: "Each of the 10 iterations independently picks one of 4 paths: 4^10."},
    {q: "Spot the error: 'Verification is dynamic and always needs code execution.'", o: ["Correct as stated", "Wrong: verification is often static (reviews, inspections)", "Wrong: verification is done only by customers", "Wrong: verification happens only after delivery"], a: 1, w: "Reviews, walkthroughs and inspections verify without running code."}
  ],
  exam: [
    {q: "Define software testing. Distinguish testing from debugging. (5 marks)", m: 5, ans: String.raw`<p><b>Definition (2 marks):</b> testing is the process of exercising a program with the specific intent of finding errors prior to delivery to the end user. A successful test is one that uncovers an as-yet-undiscovered error.</p>
<p><b>Differences (3 marks):</b></p><div class="tw"><table><tr><th class="l">Testing</th><th class="l">Debugging</th></tr>
<tr><td class="l">Shows that errors exist (finds failures)</td><td class="l">Finds the cause of a known failure and removes it</td></tr>
<tr><td class="l">Planned: test plan, cases, expected results</td><td class="l">Unplanned detective work starting from a symptom</td></tr>
<tr><td class="l">Can be done by testers / ITG without code knowledge (black-box)</td><td class="l">Needs code knowledge; done by developers</td></tr>
<tr><td class="l">Output: test report, defect list</td><td class="l">Output: corrected code, followed by regression testing</td></tr></table></div>`},
    {q: "Differentiate verification and validation with examples from an online railway reservation system. (6 marks)", m: 6, ans: String.raw`<p><b>Verification</b> (Boehm: "Are we building the product right?") ensures the software correctly implements each specified function. <b>Validation</b> ("Are we building the right product?") ensures the software built is traceable to customer requirements.</p>
<div class="tw"><table><tr><th class="l">Point</th><th class="l">Verification</th><th class="l">Validation</th></tr>
<tr><td class="l">Against</td><td class="l">Specification and design</td><td class="l">User needs</td></tr>
<tr><td class="l">Nature</td><td class="l">Mostly static</td><td class="l">Dynamic</td></tr>
<tr><td class="l">Methods</td><td class="l">Reviews, inspections, unit tests</td><td class="l">Validation, acceptance, alpha, beta tests</td></tr>
<tr><td class="l">Example</td><td class="l">Inspection confirms the fare module applies the 40% senior-citizen concession exactly as the design states; unit test of seat-allocation logic</td><td class="l">Travellers book Tatkal tickets in a beta trial at 10 am rush and confirm booking completes within the window they need</td></tr></table></div>
<p>Marking: 2 definitions, 2 comparison, 2 examples.</p>`},
    {q: "Explain the seven principles of software testing with an example for each. (10 marks)", m: 10, ans: String.raw`<ol>
<li><b>Testing shows presence of defects, not absence.</b> Tests can reveal faults but never prove none remain. Example: a calculator app passes 500 tests yet divides wrongly for negative zero.</li>
<li><b>Exhaustive testing is impossible.</b> A 10-digit mobile field alone has $10^{10}$ valid values; use EP and BVA instead.</li>
<li><b>Early testing.</b> Start reviews and test planning in the requirements phase; an ambiguous SRS line fixed in week 1 costs far less than after release.</li>
<li><b>Defect clustering.</b> About 80% of defects come from 20% of modules; e.g. the payment gateway of a shopping app. Focus extra tests there.</li>
<li><b>Pesticide paradox.</b> Repeating the same tests finds fewer new bugs; refresh test data and add exploratory tests every release.</li>
<li><b>Context dependent.</b> A pacemaker needs safety-critical certification testing; a photo filter app needs usability and device testing.</li>
<li><b>Absence-of-errors fallacy.</b> A defect-free system that does not meet user needs is useless, e.g. a perfectly working attendance app that teachers find too slow to use in class.</li></ol>
<p>Marking: about 1.5 marks per principle (name, meaning, example).</p>`},
    {q: "CSI1007 CAT-2 B1 Winter 2025-26 Q5: A self-driving delivery drone navigates urban areas and alerts ground staff of safety issues. The manager plans to test all 10^50 combinations of 50 flight parameters and to test until zero errors are found. (a) Identify and explain three violated testing principles and why they matter for the drone. (b) Clarify verification versus validation with drone examples; which is more critical for public safety? (10 marks)", m: 10, ans: String.raw`<p><b>(a) 6 marks</b></p><ol>
<li><b>Exhaustive testing is impossible.</b> At a million tests per second, $10^{50}$ cases take about $3\times10^{36}$ years. The drone must instead use risk-based testing: prioritise collision avoidance, GPS loss, low battery, high wind; reduce inputs with equivalence partitioning and boundary values.</li>
<li><b>Testing shows the presence of defects, not their absence.</b> "Zero errors found" cannot be proved; the release decision must rest on coverage and risk criteria, and the drone needs fail-safes (hover, return-home) for faults testing missed.</li>
<li><b>Absence-of-errors fallacy.</b> Even with no known bugs, the drone fails if it does not meet real needs, such as alerts staff can notice in traffic noise or delivery to the correct balcony.</li></ol>
<p><b>(b) 4 marks</b> Verification, "building the product right": e.g. inspections and unit tests confirm the obstacle-avoidance module turns when an object is within the specified 5 m. Validation, "building the right product": e.g. field trials in a real market confirm that the drone delivers safely and that staff actually receive and understand alerts. <b>Validation is more critical for public safety</b>, because a drone can perfectly satisfy a wrong or incomplete specification and still endanger people; only validation in the real environment shows that the specification itself is right. (Both are needed.)</p>`},
    {q: "Describe the strategic approach to software testing as given in your slides. Who should test the software? (5 marks)", m: 5, ans: String.raw`<ol><li>Conduct effective technical reviews first; they remove many errors before testing.</li>
<li>Testing begins at the component level and works outward toward integration of the whole system.</li>
<li>Different techniques are appropriate for different approaches and at different points in time (conventional, OO, web, AI).</li>
<li>Testing is conducted by the developer and, for large projects, an independent test group (ITG).</li>
<li>Testing and debugging are different activities, but debugging must be accommodated in any strategy.</li></ol>
<p><b>Who tests:</b> developers always unit test (they know the code); the ITG removes the conflict of interest a developer has in showing the program works, and is involved from analysis onward. Developers remain available to correct errors the ITG finds.</p>`},
    {q: "'Testing can show the presence of bugs but never their absence.' Justify this statement with a numerical argument. (5 marks)", m: 5, ans: String.raw`<p>A test can only show that a specific input produced a correct result. To prove absence of bugs we would need to run every possible input along every path.</p>
<p>Numerical argument: a loop of 20 iterations with 5 paths per iteration has $5^{20} \approx 9.54\times10^{13}$ paths. At one test per millisecond that is $9.54\times10^{10}$ s, about 3022 years. So complete path testing is impossible, untested paths may hold faults, and passing tests cannot prove absence. Hence we use systematic techniques (basis paths, EP, BVA) that maximise the chance of finding errors with a finite number of tests.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-2',
  mod: 4,
  title: 'Testing strategy, unit testing, class testing and writing test cases',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A testing <b>strategy</b> says in what order and at what scale we test: first single components (unit), then groups of components (integration), then the requirements (validation), then the whole system with hardware and people (system testing). This lesson covers the spiral view from your slides, unit testing with drivers and stubs, class testing for object-oriented code, and the test-case template you must be able to fill in an exam.</p>

<h2>1. The testing spiral (slides 8 to 10)</h2>
<p>Development spirals <b>inward</b> (counter-clockwise), from system engineering to requirements, design and finally code, decreasing the level of abstraction each turn. Testing spirals <b>outward</b> (clockwise), broadening the scope of testing on each turn.</p>
<svg viewBox="0 0 640 335" class="fig" role="img" aria-label="Testing strategy spiral: concentric rings. Inside out, code pairs with unit testing, design with integration testing, requirements with validation testing, system engineering with system testing">
<defs><marker id="m4b1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<circle cx="320" cy="165" r="150" class="s-purple f-purple" stroke-width="2"/>
<circle cx="320" cy="165" r="112" class="s-blue f-blue" stroke-width="2"/>
<circle cx="320" cy="165" r="74" class="s-teal f-teal" stroke-width="2"/>
<circle cx="320" cy="165" r="36" class="s-amber f-amber" stroke-width="2"/>
<text x="320" y="161" font-size="11" text-anchor="middle" class="t-amber" font-weight="600">Code</text>
<text x="320" y="176" font-size="10" text-anchor="middle" class="t-amber">Unit test</text>
<text x="320" y="113" font-size="11" text-anchor="middle" class="t-teal" font-weight="600">Integration test</text>
<text x="320" y="74" font-size="11" text-anchor="middle" class="t-blue" font-weight="600">Validation testing</text>
<text x="320" y="36" font-size="11" text-anchor="middle" class="t-purple" font-weight="600">System testing</text>
<text x="320" y="224" font-size="11" text-anchor="middle" class="t-teal">Design</text>
<text x="320" y="262" font-size="11" text-anchor="middle" class="t-blue">Requirements</text>
<text x="320" y="300" font-size="11" text-anchor="middle" class="t-purple">System engineering</text>
<text x="320" y="326" font-size="10" text-anchor="middle" class="t-mute">top half: test levels; bottom half: development stages</text>
<text x="20" y="120" font-size="12" class="t-blue" font-weight="600">Development:</text>
<text x="20" y="138" font-size="11" class="t-blue">spiral inward,</text>
<text x="20" y="154" font-size="11" class="t-blue">abstraction falls</text>
<text x="520" y="120" font-size="12" class="t-green" font-weight="600">Testing:</text>
<text x="520" y="138" font-size="11" class="t-green">spiral outward,</text>
<text x="520" y="154" font-size="11" class="t-green">scope broadens</text>
<path d="M120 200 Q200 230 270 190" fill="none" class="s-blue" stroke-width="2" marker-end="url(#m4b1)"/>
<path d="M370 190 Q440 230 515 200" fill="none" class="s-green" stroke-width="2" marker-end="url(#m4b1)"/>
</svg>
<div class="tw"><table>
<tr><th class="l">Step (slide 14)</th><th class="l">Focus</th><th class="l">Checks against</th></tr>
<tr><td class="l b">1. Unit testing</td><td class="l">Exercises specific paths in a component's control structure for complete coverage and maximum error detection</td><td class="l">Component-level design, code</td></tr>
<tr><td class="l g">2. Integration testing</td><td class="l">Inputs and outputs: how well components fit and work together</td><td class="l">Architecture / design</td></tr>
<tr><td class="l y">3. Validation testing</td><td class="l">Final assurance that software meets all functional, behavioural and performance requirements</td><td class="l">Requirements (SRS)</td></tr>
<tr><td class="l p">4. System testing</td><td class="l">All system elements (software, hardware, people, databases) mesh properly; overall function and performance achieved</td><td class="l">System engineering</td></tr>
</table></div>

<h3>Testing in the small to testing in the large (slide 11)</h3>
<ul><li><b>Conventional software:</b> the module (component) is the first focus; integration of modules follows.</li>
<li><b>Object-oriented software:</b> "testing in the small" changes from a single module to a <b>class</b>, which holds attributes and operations and implies communication and collaboration.</li></ul>

<h3>Strategic issues (slide 12): eight guidelines</h3>
<div class="cards">
<div class="card2 blue"><b>1. Quantify requirements</b>Specify product requirements measurably long before testing begins.</div>
<div class="card2 blue"><b>2. State objectives</b>State testing objectives explicitly (coverage, mean time to failure, defect density).</div>
<div class="card2 teal"><b>3. Profile users</b>Understand the users and build a profile for each user category (use cases).</div>
<div class="card2 teal"><b>4. Rapid cycle testing</b>Plan short test cycles that give quick, useful feedback.</div>
<div class="card2 green"><b>5. Robust software</b>Build software designed to test itself (antibugging, assertions, self-diagnosis).</div>
<div class="card2 green"><b>6. Reviews as a filter</b>Use technical reviews before testing to remove errors cheaply.</div>
<div class="card2 amber"><b>7. Review the tests</b>Conduct technical reviews of the test strategy and test cases themselves.</div>
<div class="card2 amber"><b>8. Improve continuously</b>Measure the testing process and improve it.</div>
</div>

<h2>2. Unit testing (slides 21 to 22)</h2>
<div class="box def"><p class="t">Unit testing</p>
<p>The first level of testing. Individual units or components are tested separately. A unit may be a function, method, procedure, module or object. Every module is checked one by one (also called <b>component testing</b>). It mainly uses <b>white-box</b> techniques and is done during the <b>coding phase</b> by the <b>developers</b>. Tools: JUnit, NUnit, PHPUnit, EMMA, JMockit.</p></div>
<p><b>Why unit testing?</b> (slide 22) to understand correctness of code and enable quick changes; to test every function and procedure; to fix bugs early and save cost; as documentation; to support code reuse (move code and tests together); and to make software faster and more efficient.</p>

<h3>What a unit test examines (Pressman)</h3>
<svg viewBox="0 0 600 230" class="fig" role="img" aria-label="Unit test considerations: test cases target the module interface, local data structures, boundary conditions, independent paths and error-handling paths">
<defs><marker id="m4b2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="20" y="85" width="120" height="50" rx="10" class="s-green f-green" stroke-width="2"/>
<text x="80" y="115" font-size="13" text-anchor="middle" class="t-green" font-weight="600">Test cases</text>
<rect x="200" y="20" width="200" height="190" rx="12" class="s-acc f-acc" stroke-width="2"/>
<text x="300" y="44" font-size="13" text-anchor="middle" class="t-acc" font-weight="600">Module under test</text>
<text x="300" y="76" font-size="12" text-anchor="middle" class="t-blue">Interface</text>
<text x="300" y="104" font-size="12" text-anchor="middle" class="t-teal">Local data structures</text>
<text x="300" y="132" font-size="12" text-anchor="middle" class="t-amber">Boundary conditions</text>
<text x="300" y="160" font-size="12" text-anchor="middle" class="t-purple">Independent paths</text>
<text x="300" y="188" font-size="12" text-anchor="middle" class="t-red">Error-handling paths</text>
<line x1="142" y1="110" x2="196" y2="110" stroke="currentColor" stroke-width="1.6" marker-end="url(#m4b2)"/>
<text x="420" y="76" font-size="11" class="t-mute">data flows in and out correctly?</text>
<text x="420" y="104" font-size="11" class="t-mute">temporary data keeps integrity?</text>
<text x="420" y="132" font-size="11" class="t-mute">works at limits (n-th item)?</text>
<text x="420" y="160" font-size="11" class="t-mute">every statement run once?</text>
<text x="420" y="188" font-size="11" class="t-mute">errors caught cleanly?</text>
</svg>
<p>Interface tests come first: if data does not flow in and out properly, every other test is moot. Error-handling paths are often written and never tested. Pressman lists typical error-handling faults: the error description is unintelligible; it does not match the error encountered; the system intervenes before error handling runs; exception processing is incorrect; or the message gives too little information to locate the cause.</p>

<h3>The unit-test environment: drivers and stubs</h3>
<div class="box def"><p class="t">Driver and stub</p>
<p>A <b>driver</b> is a "main program" that accepts test-case data, passes it to the component under test and prints the results. A <b>stub</b> (dummy subprogram) replaces a module that is <b>called by</b> the component under test but is not yet ready; it uses the subordinate module's interface, does minimal processing, and returns control (often a fixed value).</p></div>
<svg viewBox="0 0 600 250" class="fig" role="img" aria-label="Unit test environment: driver feeds test cases to the module under test and collects results; the module calls stub 1 and stub 2 in place of unfinished lower modules">
<defs><marker id="m4b3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="230" y="15" width="140" height="44" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="300" y="42" font-size="13" text-anchor="middle" class="t-blue" font-weight="600">Driver</text>
<rect x="215" y="100" width="170" height="50" rx="8" class="s-acc f-acc" stroke-width="2"/><text x="300" y="130" font-size="13" text-anchor="middle" class="t-acc" font-weight="600">Module under test</text>
<rect x="150" y="195" width="120" height="40" rx="8" class="s-amber f-amber" stroke-width="2" stroke-dasharray="5 3"/><text x="210" y="220" font-size="12" text-anchor="middle" class="t-amber">Stub 1</text>
<rect x="330" y="195" width="120" height="40" rx="8" class="s-amber f-amber" stroke-width="2" stroke-dasharray="5 3"/><text x="390" y="220" font-size="12" text-anchor="middle" class="t-amber">Stub 2</text>
<line x1="300" y1="60" x2="300" y2="96" stroke="currentColor" stroke-width="1.6" marker-end="url(#m4b3)"/>
<line x1="260" y1="151" x2="225" y2="191" stroke="currentColor" stroke-width="1.6" marker-end="url(#m4b3)"/>
<line x1="340" y1="151" x2="375" y2="191" stroke="currentColor" stroke-width="1.6" marker-end="url(#m4b3)"/>
<rect x="20" y="15" width="140" height="44" rx="8" class="s-green f-green" stroke-width="2"/><text x="90" y="42" font-size="12" text-anchor="middle" class="t-green">Test cases</text>
<rect x="440" y="15" width="140" height="44" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="510" y="42" font-size="12" text-anchor="middle" class="t-purple">Results</text>
<line x1="162" y1="37" x2="226" y2="37" stroke="currentColor" stroke-width="1.6" marker-end="url(#m4b3)"/>
<line x1="372" y1="37" x2="436" y2="37" stroke="currentColor" stroke-width="1.6" marker-end="url(#m4b3)"/>
<text x="430" y="110" font-size="11" class="t-mute">Driver = calls the unit</text>
<text x="430" y="128" font-size="11" class="t-mute">Stub = called by the unit</text>
</svg>
<div class="box warn"><p class="t">Common mistake</p><p>Mixing up the direction. <b>Driver calls</b> the unit (it sits <b>above</b>); the unit <b>calls the stub</b> (it sits <b>below</b>). Drivers and stubs are overhead: they are written but not delivered, so keep them simple.</p></div>

<h2>3. Class testing (object-oriented unit testing)</h2>
<div class="box def"><p class="t">Class testing</p>
<p>Class testing for OO software is the equivalent of unit testing for conventional software. Unlike conventional unit testing (which focuses on algorithmic detail and data crossing the module interface), class testing is driven by the <b>operations encapsulated by the class</b> and the <b>state behaviour</b> of the class.</p></div>
<ul>
<li>An operation cannot be tested in isolation: its result depends on the object's state (attribute values).</li>
<li><b>Inheritance:</b> an operation <code>X()</code> defined in a superclass and inherited by subclasses must be retested <b>in the context of each subclass</b>, because each subclass has its own private attributes.</li>
</ul>
<h3>Random testing for a class</h3>
<p>Pressman's <code>Account</code> class has operations open, setup, deposit, withdraw, balance, summarize, creditLimit, close. The <b>minimum behavioural life history</b> is open, setup, deposit, withdraw, close. Many other sequences are allowed between deposit and the final withdraw, so test sequences are generated randomly, e.g.</p>
<ul><li>r1: open, setup, deposit, deposit, balance, summarize, withdraw, close</li>
<li>r2: open, setup, deposit, withdraw, deposit, balance, creditLimit, withdraw, close</li></ul>
<h3>Partition testing at the class level</h3>
<div class="cards">
<div class="card2 blue"><b>State-based</b>Split operations by whether they change state. deposit, withdraw change state; balance, summarize, creditLimit do not. p1: open, setup, deposit, deposit, withdraw, withdraw, close. p2: open, setup, deposit, summarize, creditLimit, withdraw, close.</div>
<div class="card2 green"><b>Attribute-based</b>Split by the attribute used, e.g. creditLimit: operations that use it, that modify it, and that neither use nor modify it.</div>
<div class="card2 amber"><b>Category-based</b>Split by generic function: initialisation (open, setup), computation (deposit, withdraw), queries (balance, summarize, creditLimit), termination (close).</div>
</div>

<h2>4. Test cases (slides 16 to 19)</h2>
<div class="box def"><p class="t">Test case</p>
<p>A document with a set of conditions or actions performed on the application to verify the expected functionality of a feature. Test cases are written from the requirement analysis and describe the end-to-end logical flow of a requirement with test data, prerequisites and expected results.</p></div>
<div class="tw"><table>
<tr><th class="l">Field</th><th class="l">Meaning</th></tr>
<tr><td class="l">Test case ID</td><td class="l">Unique identifier (TC_01 ...)</td></tr>
<tr><td class="l">Test case description</td><td class="l">Objective or summary</td></tr>
<tr><td class="l">Prerequisites</td><td class="l">Preconditions before execution</td></tr>
<tr><td class="l">Test steps</td><td class="l">Steps to execute</td></tr>
<tr><td class="l">Test data</td><td class="l">Inputs used</td></tr>
<tr><td class="l">Expected result</td><td class="l">What should happen (from the requirement)</td></tr>
<tr><td class="l">Actual result</td><td class="l">What did happen</td></tr>
<tr><td class="l">Status</td><td class="l">Pass, Fail, Not Executed, Blocked</td></tr>
<tr><td class="l">Created by / Executed by</td><td class="l">Author and the person who ran it</td></tr>
</table></div>
<div class="box tip"><p class="t">Key points while writing test cases (slide 19)</p>
<ul><li>Keep the customer requirements in mind; never guess functionality, always follow the SRS.</li>
<li>Be crisp, clear and straightforward.</li>
<li>Aim for 100% test coverage of requirements.</li>
<li>You cannot cover every condition, so use test-design techniques (EP, BVA, decision tables, state transitions) to pick the cases most likely to find bugs.</li></ul></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (a driver for a unit test)</p>
<p class="q">A function <code>char grade(int m)</code> must return 'A' for 90 to 100, 'B' for 75 to 89, 'C' for 50 to 74, 'F' for 0 to 49 and 'E' (error) otherwise. Write a driver and choose unit test data.</p>
<p class="sol">Solution</p>
<ol><li>Choose data at and around each boundary: 100, 90, 89, 75, 74, 50, 49, 0, and invalid -1, 101.</li>
<li>Write the expected output for each from the specification, before running.</li>
<li>The driver loops over the arrays, calls the unit and compares.</li></ol>
<pre><code>#include &lt;stdio.h&gt;
char grade(int m);                    /* unit under test */
int main(void) {                      /* driver */
  int  in[]  = {100, 90, 89, 75, 74, 50, 49, 0, -1, 101};
  char exp[] = {'A','A','B','B','C','C','F','F','E','E'};
  int i, fails = 0;
  for (i = 0; i &lt; 10; i++) {
    char got = grade(in[i]);
    if (got != exp[i]) { fails++; printf("TC_%02d FAIL m=%d exp=%c got=%c\n", i+1, in[i], exp[i], got); }
  }
  printf("%d of 10 failed\n", fails);
  return 0;
}</code></pre>
<p class="ans">Answer: 10 test cases; the driver reports any mismatch. This is exactly what JUnit / NUnit automate.</p></div>

<div class="wex"><p class="lab">Worked example 2 (when you need a stub)</p>
<p class="q">Module <code>computeBill(amount, state)</code> calls <code>getTaxRate(state)</code>, which another developer has not finished. How do you unit test <code>computeBill</code>?</p>
<p class="sol">Solution</p>
<ol><li>Write a stub <code>getTaxRate</code> with the same interface that returns a fixed value, e.g. 0.18 for any state, and perhaps prints "stub called".</li>
<li>Write a driver that calls <code>computeBill(1000, "TN")</code> and checks the result.</li>
<li>Expected result $= 1000 \times (1 + 0.18) = 1180$.</li>
<li>Also test negative amount and zero amount for error handling.</li></ol>
<p class="ans">Answer: stub replaces the called module; driver calls the unit; expected 1180 for the first case.</p></div>

<div class="wex"><p class="lab">Worked example 3 (class testing a Stack class)</p>
<p class="q">A <code>Stack</code> class (capacity 3) has push, pop, peek, isEmpty, size. Design random and state-based partition test sequences.</p>
<p class="sol">Solution</p>
<ol><li>Minimum life history: create, push, pop, destroy.</li>
<li>Random sequences: create, push, push, peek, pop, size, pop; create, isEmpty, push, push, push, push (expect overflow error).</li>
<li>State-changing operations: push, pop. Non-state-changing: peek, isEmpty, size.</li>
<li>p1 (state-changing): create, push, push, push, pop, pop, pop, pop (last pop on empty: expect underflow error).</li>
<li>p2 (queries): create, push, peek, size, isEmpty, pop.</li>
<li>States to cover: empty, partly full, full; and the error transitions from empty (pop) and full (push).</li></ol>
<p class="ans">Answer: cover each state and both error transitions; check attribute values (top, count) after each operation.</p></div>

<div class="wex"><p class="lab">Worked example 4 (a complete test-case table)</p>
<p class="q">Write two test cases, in slide format, for the VTOP login page: valid login, and wrong password.</p>
<p class="sol">Solution</p>
<ol><li>Identify the requirement: registered user enters register number and password; correct pair opens the dashboard; wrong password shows "Invalid credentials".</li>
<li>Fill every field of the template, including the expected result before execution.</li></ol>
<div class="tw"><table>
<tr><th>ID</th><th class="l">Description</th><th class="l">Prerequisite</th><th class="l">Steps</th><th class="l">Data</th><th class="l">Expected</th><th>Status</th></tr>
<tr><td>TC_01</td><td class="l">Valid login</td><td class="l">User registered; site reachable</td><td class="l">Open page, enter ID, enter password, click Login</td><td class="l">26BXX0001 / correct password</td><td class="l g">Dashboard opens</td><td>Pass</td></tr>
<tr><td>TC_02</td><td class="l">Wrong password</td><td class="l">User registered</td><td class="l">Same steps</td><td class="l">26BXX0001 / wrong password</td><td class="l r">"Invalid credentials", stays on login page</td><td>Pass</td></tr>
</table></div>
<p class="ans">Answer: as in the table; actual result, created by and executed by are filled during execution.</p></div>

<div class="steps">
<div class="st"><b>Stepping through the testing strategy for a food-delivery app.</b> Tap next.</div>
<div class="st">Unit: developer tests <code>calculateFare(distance)</code> alone with a driver; the map API is a stub.</div>
<div class="st">Integration: cart, payment and order modules are combined; tests check that order ID and amount pass correctly between them.</div>
<div class="st">Validation: tests derived from the SRS: "user can cancel within 60 seconds for a full refund" is checked end to end.</div>
<div class="st">System: the app runs with the real payment gateway, restaurant tablets, delivery phones and database under load (performance, security, recovery tests).</div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Saying unit testing is done by testers. Slides: done by <b>developers</b> during coding.</li>
<li>Writing the expected result after running the test. It must come from the requirement first.</li>
<li>Status values: only Pass, Fail, Not Executed, Blocked (slide 17).</li>
<li>Testing an inherited operation only once in the superclass.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Order of the four test steps</div><div class="bk">Unit, integration, validation, system (spiral outward).</div></div>
<div class="flip"><div class="fr">Driver</div><div class="bk">Main program that feeds test data to the unit under test and prints results.</div></div>
<div class="flip"><div class="fr">Stub</div><div class="bk">Dummy subprogram replacing a module called by the unit; minimal processing.</div></div>
<div class="flip"><div class="fr">Five unit-test considerations</div><div class="bk">Interface, local data structures, boundary conditions, independent paths, error-handling paths.</div></div>
<div class="flip"><div class="fr">Class testing is driven by</div><div class="bk">The operations of the class and its state behaviour.</div></div>
<div class="flip"><div class="fr">Three class partitioning methods</div><div class="bk">State-based, attribute-based, category-based.</div></div>
<div class="flip"><div class="fr">Test case status values</div><div class="bk">Pass, Fail, Not Executed, Blocked.</div></div>
<div class="flip"><div class="fr">Unit test tools</div><div class="bk">JUnit, NUnit, PHPUnit, EMMA, JMockit.</div></div>
</div>
`,
  quiz: [
    {q: "Testing spirals ___ along the strategy spiral.", o: ["inward, counter-clockwise", "outward, clockwise", "inward, clockwise", "it does not follow the spiral"], a: 1, w: "Slide 9: to test, you spiral out clockwise, broadening scope each turn."},
    {q: "Integration testing focuses mainly on", o: ["single statements", "design and construction of the software architecture", "customer acceptance", "documentation"], a: 1, w: "Integration testing checks how components fit and work together, i.e. the architecture."},
    {q: "Which level verifies that software, hardware, people and databases mesh properly?", o: ["Unit", "Integration", "Validation", "System"], a: 3, w: "Slide 14: system testing."},
    {q: "In OO software, the unit of 'testing in the small' is the", o: ["statement", "class", "package", "use case"], a: 1, w: "Slide 11: the focus changes from a module to a class."},
    {q: "Unit testing, according to your slides, is done by", o: ["end users", "software developers during coding", "an external auditor", "the customer at their site"], a: 1, w: "Slide 21."},
    {q: "A module A calls module B, which is not written yet. To unit test A you need", o: ["a driver for B", "a stub for B", "a driver for A only", "nothing"], a: 1, w: "The stub replaces the called (subordinate) module."},
    {q: "Which is NOT one of Pressman's unit-test considerations?", o: ["Module interface", "Local data structures", "Customer satisfaction survey", "Error-handling paths"], a: 2, w: "The five are interface, local data, boundary conditions, independent paths, error handling."},
    {q: "Why must an inherited operation be retested in each subclass?", o: ["Subclasses run faster", "Its context (private attributes and operations) differs in each subclass", "Inheritance removes the operation", "It is a coding standard"], a: 1, w: "Pressman: the context in which X is used varies subtly, so test X in each subclass."},
    {q: "Category-based partitioning of Account puts balance(), summarize(), creditLimit() into", o: ["initialisation", "computation", "queries", "termination"], a: 2, w: "They only report values."},
    {q: "State-based partitioning separates operations by whether they", o: ["are public", "change the state of the object", "throw exceptions", "use loops"], a: 1, w: "deposit/withdraw change state; queries do not."},
    {q: "Which is NOT a valid test-case status in the slides?", o: ["Pass", "Blocked", "Not Executed", "Approved"], a: 3, w: "The slide lists Pass, Fail, Not Executed, Blocked."},
    {q: "'Build robust software that is designed to test itself' is a", o: ["testing principle", "strategic issue from the slides", "coding standard", "debugging rule"], a: 1, w: "It is one of the eight strategic issues on slide 12."},
    {q: "Spot the error: 'A driver is a dummy module that is called by the unit under test.'", o: ["Correct", "Wrong: that describes a stub; a driver calls the unit", "Wrong: drivers are delivered to the customer", "Wrong: drivers are only used in system testing"], a: 1, w: "Driver calls the unit; the unit calls stubs."},
    {q: "The minimum behavioural life history of Pressman's Account class is", o: ["open, close", "open, setup, deposit, withdraw, close", "deposit, withdraw", "setup, balance, close"], a: 1, w: "The shortest sequence of operations that is a valid life of an Account object."}
  ],
  exam: [
    {q: "Explain the software testing strategy for conventional software using the spiral model. (10 marks)", m: 10, ans: String.raw`<p><b>Spiral view (3 marks):</b> system engineering defines the role of software, then software requirements analysis establishes information domain, function, behaviour, performance, constraints and validation criteria. Moving inward we reach design and finally coding; development spirals inward (counter-clockwise), lowering abstraction. Testing starts at the vortex and spirals outward (clockwise), broadening scope each turn. <i>Draw four concentric rings: code/unit, design/integration, requirements/validation, system engineering/system test.</i></p>
<p><b>Four steps (5 marks):</b></p><ol>
<li><b>Unit testing</b>: each component tested individually; exercises specific paths in its control structure for complete coverage and maximum error detection; white-box, by developers.</li>
<li><b>Integration testing</b>: components assembled; focuses on inputs/outputs and how components fit and work together; addresses verification and program construction (top-down, bottom-up, regression, smoke).</li>
<li><b>Validation testing</b>: requirements from the requirements model are validated against the constructed software: functional, behavioural and performance requirements (alpha, beta, acceptance).</li>
<li><b>System testing</b>: software combined with hardware, people and databases; verifies elements mesh properly and overall function/performance is achieved (recovery, security, stress, performance).</li></ol>
<p><b>In the small to in the large (2 marks):</b> conventional software begins with modules then integrates; OO software begins with classes.</p>`},
    {q: "What is unit testing? Explain the unit test environment with a neat diagram. (10 marks)", m: 10, ans: String.raw`<p><b>Definition (2):</b> first level of testing; each unit (function, method, procedure, module, object) is tested on its own during coding by developers, mainly with white-box techniques (tools: JUnit, NUnit).</p>
<p><b>What is tested (3):</b> module interface; local data structures; boundary conditions; independent paths (every statement at least once); error-handling paths.</p>
<p><b>Environment (4):</b> because a component is not a stand-alone program, a <b>driver</b> (main program accepting test data, calling the unit and printing results) and <b>stubs</b> (dummy subprograms replacing modules the unit calls; use their interface, minimal processing, return control) are written. <i>Diagram: Test cases into Driver; Driver calls Module to be tested; Module calls Stub 1 and Stub 2; Results come back to the driver. Unit-test considerations listed beside the module.</i></p>
<p><b>Note (1):</b> drivers and stubs are overhead, not delivered; keep them simple. High-cohesion modules need fewer of them.</p>`},
    {q: "Differentiate a driver and a stub with an example. (4 marks)", m: 4, ans: String.raw`<div class="tw"><table><tr><th class="l">Driver</th><th class="l">Stub</th></tr>
<tr><td class="l">Calls the module under test (replaces a missing caller/higher module)</td><td class="l">Called by the module under test (replaces a missing lower module)</td></tr>
<tr><td class="l">Passes test data and prints results</td><td class="l">Minimal processing, returns a fixed value</td></tr>
<tr><td class="l">Used in unit and bottom-up integration</td><td class="l">Used in unit and top-down integration</td></tr>
<tr><td class="l">e.g. main() that calls computeBill(1000,"TN") and checks 1180</td><td class="l">e.g. getTaxRate() that always returns 0.18</td></tr></table></div>`},
    {q: "What is class testing? Explain random testing and partition testing for an Account class. (10 marks)", m: 10, ans: String.raw`<p><b>Class testing (3):</b> the OO equivalent of unit testing. Instead of algorithmic detail and interface data flow, it is driven by the operations encapsulated in the class and the class's state behaviour. Operations cannot be tested in isolation; inherited operations must be retested in each subclass's context.</p>
<p><b>Random testing (3):</b> Account has open, setup, deposit, withdraw, balance, summarize, creditLimit, close. Minimum life history: open, setup, deposit, withdraw, close. General form: open, setup, deposit, [deposit | withdraw | balance | summarize | creditLimit]<sup>n</sup>, withdraw, close. Random examples: r1 open, setup, deposit, deposit, balance, summarize, withdraw, close; r2 open, setup, deposit, withdraw, deposit, balance, creditLimit, withdraw, close.</p>
<p><b>Partition testing (4):</b> state-based (p1 changes state: open, setup, deposit, deposit, withdraw, withdraw, close; p2 does not: open, setup, deposit, summarize, creditLimit, withdraw, close); attribute-based (operations that use, modify or ignore creditLimit); category-based (initialisation, computation, queries, termination).</p>`},
    {q: "What is a test case? List its fields and write three test cases for an ATM cash withdrawal (limit per transaction 10,000; amount in multiples of 100). (8 marks)", m: 8, ans: String.raw`<p><b>Definition (2):</b> a document with conditions/actions performed on the application to verify the expected functionality of a feature, written from the requirements with test data, prerequisites and expected results.</p>
<p><b>Fields (2):</b> ID, description, prerequisites, test steps, test data, expected result, actual result, status (Pass/Fail/Not Executed/Blocked), created by, executed by.</p>
<div class="tw"><table><tr><th>ID</th><th class="l">Description</th><th class="l">Pre-condition</th><th class="l">Data</th><th class="l">Expected</th></tr>
<tr><td>TC_01</td><td class="l">Valid amount</td><td class="l">Card inserted, PIN verified, balance 20,000</td><td class="l">5,000</td><td class="l">Cash dispensed; balance 15,000; receipt</td></tr>
<tr><td>TC_02</td><td class="l">Above limit</td><td class="l">Same</td><td class="l">10,100</td><td class="l">"Exceeds limit"; no cash</td></tr>
<tr><td>TC_03</td><td class="l">Not a multiple of 100</td><td class="l">Same</td><td class="l">2,550</td><td class="l">"Enter amount in multiples of 100"</td></tr></table></div>
<p>(4 marks for the cases: correct data, pre-conditions and expected results.)</p>`},
    {q: "List and explain the strategic issues that must be addressed for a successful testing strategy. (6 marks)", m: 6, ans: String.raw`<ol><li>Specify product requirements in a quantifiable manner long before testing starts (e.g. "response under 2 s").</li>
<li>State testing objectives explicitly (coverage, defect density, MTBF).</li>
<li>Understand the users and develop a profile for each user category (use cases reduce effort).</li>
<li>Develop a testing plan that emphasises rapid cycle testing.</li>
<li>Build robust software designed to test itself (antibugging, self-diagnosis).</li>
<li>Use effective technical reviews as a filter prior to testing.</li>
<li>Conduct technical reviews to assess the test strategy and test cases themselves.</li>
<li>Develop a continuous improvement approach for the testing process (collect metrics).</li></ol>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-3',
  mod: 4,
  title: 'Integration testing, regression testing, smoke testing and AI-assisted regression',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Units that each pass their tests can still fail together: data is lost across an interface, one module has an adverse effect on another, or sub-functions do not combine into the required major function. Integration testing finds those errors. This lesson covers big-bang versus incremental integration (top-down, bottom-up, sandwich), OO integration, and the two integration-level practices on your syllabus: regression testing (including the use of AI to choose regression tests) and smoke testing.</p>

<h2>1. What and why (slides 24 to 25)</h2>
<div class="box def"><p class="t">Integration testing</p>
<p>The second level of testing, after unit testing. Integrating the components or modules of an application and testing their behaviour as a single unit or group. Also called <b>thread testing</b> or <b>string testing</b> (slide 24). Goal: check the correctness of, and communication among, all modules.</p></div>
<div class="cards">
<div class="card2 blue"><b>Different programmers</b>Each module's logic may differ; integration checks they work together.</div>
<div class="card2 teal"><b>Database interaction</b>Checks that modules read and write the database correctly.</div>
<div class="card2 amber"><b>Changed requirements</b>New requirements during development may not be covered by unit tests.</div>
<div class="card2 red"><b>Incompatibility</b>Mismatched interfaces (types, order, units) create errors.</div>
<div class="card2 purple"><b>Hardware compatibility</b>Checks the software works with the hardware.</div>
</div>

<h2>2. Big bang versus incremental integration</h2>
<div class="tw"><table>
<tr><th class="l">Approach</th><th class="l">How</th><th class="l">Problem / benefit</th></tr>
<tr><td class="l r">Big bang (non-incremental)</td><td class="l">Combine all modules at once and test the whole program</td><td class="l">Chaos: many errors appear together and are hard to isolate; fixing one exposes others</td></tr>
<tr><td class="l g">Incremental</td><td class="l">Build and test in small increments</td><td class="l">Errors are easier to isolate and correct; interfaces tested completely</td></tr>
</table></div>

<h3>Top-down integration</h3>
<p>Modules are integrated by moving <b>downward</b> through the control hierarchy, starting with the main control module. Subordinate modules are added either <b>depth-first</b> (all modules on a major control path) or <b>breadth-first</b> (all modules directly subordinate at each level, moving across).</p>
<svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Program structure: M1 at the top calls M2, M3 and M4; M2 calls M5 and M6; M4 calls M7; M5 calls M8. Depth-first path M1 M2 M5 M8 highlighted">
<line x1="280" y1="45" x2="130" y2="95" class="s-green" stroke-width="3"/>
<line x1="280" y1="45" x2="280" y2="95" stroke="currentColor" stroke-width="1.5"/>
<line x1="280" y1="45" x2="430" y2="95" stroke="currentColor" stroke-width="1.5"/>
<line x1="130" y1="125" x2="80" y2="165" class="s-green" stroke-width="3"/>
<line x1="130" y1="125" x2="180" y2="165" stroke="currentColor" stroke-width="1.5"/>
<line x1="430" y1="125" x2="430" y2="165" stroke="currentColor" stroke-width="1.5"/>
<line x1="80" y1="195" x2="80" y2="215" class="s-green" stroke-width="3"/>
<rect x="245" y="15" width="70" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="280" y="35" font-size="13" text-anchor="middle" class="t-blue" font-weight="600">M1</text>
<rect x="95" y="95" width="70" height="30" rx="6" class="s-green f-green" stroke-width="2"/><text x="130" y="115" font-size="13" text-anchor="middle" class="t-green" font-weight="600">M2</text>
<rect x="245" y="95" width="70" height="30" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="280" y="115" font-size="13" text-anchor="middle" class="t-teal">M3</text>
<rect x="395" y="95" width="70" height="30" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="430" y="115" font-size="13" text-anchor="middle" class="t-teal">M4</text>
<rect x="45" y="165" width="70" height="30" rx="6" class="s-green f-green" stroke-width="2"/><text x="80" y="185" font-size="13" text-anchor="middle" class="t-green" font-weight="600">M5</text>
<rect x="145" y="165" width="70" height="30" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="180" y="185" font-size="13" text-anchor="middle" class="t-teal">M6</text>
<rect x="395" y="165" width="70" height="30" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="430" y="185" font-size="13" text-anchor="middle" class="t-teal">M7</text>
<rect x="45" y="215" width="70" height="30" rx="6" class="s-green f-green" stroke-width="2"/><text x="80" y="235" font-size="13" text-anchor="middle" class="t-green" font-weight="600">M8</text>
<text x="135" y="222" font-size="12" class="t-green">Depth-first: M1, M2, M5, M8, M6, M3, M4, M7</text>
<text x="135" y="242" font-size="12" class="t-blue">Breadth-first: M1, M2, M3, M4, M5, M6, M7, M8</text>
</svg>
<div class="box formula"><p class="t">Top-down integration: five steps (Pressman)</p>
<ol><li>The main control module is used as a test driver; <b>stubs</b> are substituted for all components directly subordinate to it.</li>
<li>Depending on depth- or breadth-first, subordinate stubs are replaced <b>one at a time</b> with actual components.</li>
<li>Tests are conducted as each component is integrated.</li>
<li>On completion of each set of tests, another stub is replaced with the real component.</li>
<li><b>Regression testing</b> may be conducted to ensure new errors have not been introduced.</li></ol>
<p>Repeat from step 2 until the whole structure is built.</p></div>
<p><b>Advantage:</b> major control and decision points are verified early; with depth-first a complete function can be demonstrated early (a confidence builder). <b>Problem:</b> stubs replace low-level modules, so no significant data flows upward. The tester can (1) delay tests until stubs are replaced, (2) write stubs that simulate the real module (overhead grows), or (3) integrate bottom-up instead.</p>

<h3>Bottom-up integration</h3>
<p>Construction and testing begin with <b>atomic modules</b> (lowest level). Because subordinate modules are always available, <b>stubs are not needed</b>; <b>drivers</b> are.</p>
<svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Bottom-up integration: low-level components grouped into clusters 1, 2 and 3, each tested with a dashed driver D1, D2, D3; clusters 1 and 2 later attach to Ma, cluster 3 to Mb, both under Mc">
<rect x="245" y="10" width="70" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="280" y="30" font-size="13" text-anchor="middle" class="t-blue" font-weight="600">Mc</text>
<rect x="135" y="65" width="70" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="170" y="85" font-size="13" text-anchor="middle" class="t-blue" font-weight="600">Ma</text>
<rect x="400" y="65" width="70" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="435" y="85" font-size="13" text-anchor="middle" class="t-blue" font-weight="600">Mb</text>
<line x1="280" y1="40" x2="170" y2="65" stroke="currentColor" stroke-width="1.5"/><line x1="280" y1="40" x2="435" y2="65" stroke="currentColor" stroke-width="1.5"/>
<rect x="40" y="120" width="70" height="28" rx="6" class="s-amber f-amber" stroke-width="2" stroke-dasharray="5 3"/><text x="75" y="139" font-size="12" text-anchor="middle" class="t-amber">D1</text>
<rect x="210" y="120" width="70" height="28" rx="6" class="s-amber f-amber" stroke-width="2" stroke-dasharray="5 3"/><text x="245" y="139" font-size="12" text-anchor="middle" class="t-amber">D2</text>
<rect x="400" y="120" width="70" height="28" rx="6" class="s-amber f-amber" stroke-width="2" stroke-dasharray="5 3"/><text x="435" y="139" font-size="12" text-anchor="middle" class="t-amber">D3</text>
<line x1="170" y1="95" x2="75" y2="170" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/><line x1="170" y1="95" x2="245" y2="170" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/><line x1="435" y1="95" x2="435" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="15" y="170" width="120" height="60" rx="10" class="s-teal f-teal" stroke-width="2"/><text x="75" y="195" font-size="12" text-anchor="middle" class="t-teal" font-weight="600">Cluster 1</text><text x="75" y="215" font-size="11" text-anchor="middle" class="t-teal">low-level modules</text>
<rect x="185" y="170" width="120" height="60" rx="10" class="s-teal f-teal" stroke-width="2"/><text x="245" y="195" font-size="12" text-anchor="middle" class="t-teal" font-weight="600">Cluster 2</text><text x="245" y="215" font-size="11" text-anchor="middle" class="t-teal">low-level modules</text>
<rect x="375" y="170" width="120" height="60" rx="10" class="s-teal f-teal" stroke-width="2"/><text x="435" y="195" font-size="12" text-anchor="middle" class="t-teal" font-weight="600">Cluster 3</text><text x="435" y="215" font-size="11" text-anchor="middle" class="t-teal">low-level modules</text>
<line x1="75" y1="148" x2="75" y2="170" class="s-amber" stroke-width="2"/><line x1="245" y1="148" x2="245" y2="170" class="s-amber" stroke-width="2"/><line x1="435" y1="148" x2="435" y2="170" class="s-amber" stroke-width="2"/>
</svg>
<div class="box formula"><p class="t">Bottom-up integration: four steps</p>
<ol><li>Low-level components are combined into <b>clusters</b> (builds) that perform a specific software sub-function.</li>
<li>A <b>driver</b> (control program for testing) is written to coordinate test-case input and output.</li>
<li>The cluster is tested.</li>
<li>Drivers are removed and clusters are combined, moving upward in the program structure.</li></ol></div>

<h3>Comparison and sandwich testing</h3>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Top-down</th><th class="l">Bottom-up</th></tr>
<tr><td class="l">Starts with</td><td class="l">Main control module</td><td class="l">Atomic (lowest) modules</td></tr>
<tr><td class="l">Needs</td><td class="l r">Stubs (for every non-root module, at most)</td><td class="l r">Drivers (for every non-leaf module, at most)</td></tr>
<tr><td class="l">Strength</td><td class="l g">Major control logic tested early; early working skeleton</td><td class="l g">Easier test-case design; real data available from below; no stubs</td></tr>
<tr><td class="l">Weakness</td><td class="l">Stubs are hard to make realistic; little data flows upward</td><td class="l">"The program as an entity does not exist until the last module is added" (Myers)</td></tr>
</table></div>
<p><b>Sandwich testing</b> combines both: top-down for the upper levels, bottom-up for subordinate levels; often the best compromise. Test <b>critical modules</b> as early as possible: those that address several requirements, have a high level of control, are complex or error-prone, or have definite performance requirements.</p>

<h3>Integration in the OO context</h3>
<ul><li><b>Thread-based testing</b>: integrate the set of classes needed to respond to one input or event; each thread is integrated and tested individually, with regression tests.</li>
<li><b>Use-based testing</b>: first test <b>independent classes</b> (use few or no server classes), then the <b>dependent classes</b> that use them, layer by layer.</li>
<li><b>Cluster testing</b>: a cluster of collaborating classes (from CRC cards / class diagrams) is tested to uncover collaboration errors.</li></ul>

<div class="tool"><p class="tt">Integration order generator <span>one line per module: Parent: child child ...</span></p>
<textarea data-x="tree" rows="5">M1: M2 M3 M4
M2: M5 M6
M4: M7
M5: M8</textarea>
<div class="row"><button type="button" class="btn p" data-x="go">Generate orders</button></div>
<div class="out" data-x="out">Press the button to see depth-first, breadth-first and bottom-up orders with stubs and drivers.</div>
</div>

<h2>3. Regression testing</h2>
<div class="box def"><p class="t">Regression testing (Pressman)</p>
<p>Each time a new module is added during integration (or a defect is fixed, or code changes), new data-flow paths, new I/O and new control logic appear, which may break functions that worked before. <b>Regression testing is the re-execution of some subset of tests that have already been conducted, to ensure that changes have not propagated unintended side effects.</b></p></div>
<p>It may be manual or use <b>automated capture/playback tools</b> that record test cases and results for later playback and comparison. The <b>regression test suite</b> contains three classes of test cases:</p>
<div class="cards">
<div class="card2 blue"><b>1. Representative sample</b>Tests that exercise all software functions.</div>
<div class="card2 amber"><b>2. Likely affected</b>Additional tests on functions likely to be affected by the change.</div>
<div class="card2 red"><b>3. Changed components</b>Tests that focus on the components that were changed.</div>
</div>
<p>As integration proceeds the suite grows large, so it should hold only tests that address one or more classes of errors in each major function; re-running every test after every change is impractical.</p>

<h3>Artificial intelligence and regression testing</h3>
<p>Your syllabus pairs AI with regression testing because regression suites are large, run often, and generate exactly the kind of history data that machine learning uses well. The common uses:</p>
<div class="tw"><table>
<tr><th class="l">AI use</th><th class="l">How it helps regression testing</th></tr>
<tr><td class="l b">Test selection</td><td class="l">Map changed code to the tests that cover it (change-impact analysis), so only affected tests run.</td></tr>
<tr><td class="l b">Test prioritisation</td><td class="l">A model ranks tests by predicted chance of failure, learned from past failures, coverage of changed files and recent churn; the riskiest tests run first, so faults surface sooner.</td></tr>
<tr><td class="l g">Defect prediction</td><td class="l">Classifiers trained on metrics (size, cyclomatic complexity, churn, past bugs) flag modules likely to be faulty, guiding where to add regression tests.</td></tr>
<tr><td class="l g">Test generation</td><td class="l">Search-based and learning tools (e.g. genetic algorithms) generate inputs that reach uncovered paths.</td></tr>
<tr><td class="l y">Self-healing scripts</td><td class="l">UI test scripts adapt automatically when a button's id or position changes, reducing broken regression scripts.</td></tr>
<tr><td class="l y">Flaky-test and log analysis</td><td class="l">Clusters failures, spots tests that pass and fail randomly, and groups duplicate defect reports.</td></tr>
</table></div>
<div class="box warn"><p class="t">Caution</p><p>An AI-selected subset can miss a test that would have caught the bug. Keep a small always-run core (the "representative sample" class) and run the full suite periodically, e.g. nightly.</p></div>

<h2>4. Smoke testing</h2>
<div class="box def"><p class="t">Smoke testing (Pressman)</p>
<p>An integration testing approach commonly used for product software, designed as a <b>pacing mechanism for time-critical projects</b>. Activities:</p>
<ol><li>Components translated into code are integrated into a <b>build</b> (all data files, libraries, reusable modules and components needed for one or more product functions).</li>
<li>A series of tests is designed to expose errors that would keep the build from performing its function: the <b>"show-stopper"</b> errors most likely to throw the project behind schedule.</li>
<li>The build is integrated with other builds and the entire product (in its current form) is <b>smoke tested daily</b>. Integration may be top-down or bottom-up.</li></ol></div>
<p>McConnell's description: the smoke test should exercise the entire system end to end; it need not be exhaustive, but should expose major problems; if the build passes, it is stable enough to be tested more thoroughly.</p>
<div class="cards">
<div class="card2 green"><b>Integration risk minimised</b>Daily tests find incompatibilities and show-stoppers early.</div>
<div class="card2 green"><b>Quality improved</b>Functional, architectural and component design errors found early.</div>
<div class="card2 green"><b>Easier diagnosis</b>A new error is probably in the software just added to the build.</div>
<div class="card2 green"><b>Progress easier to assess</b>Each day more software is integrated and shown working; good for morale.</div>
</div>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Smoke testing</th><th class="l">Regression testing</th></tr>
<tr><td class="l">Question</td><td class="l">Is this build stable enough to test further?</td><td class="l">Did the change break something that used to work?</td></tr>
<tr><td class="l">Depth</td><td class="l">Shallow and wide: main functions end to end</td><td class="l">Deeper: selected subset of the existing suite</td></tr>
<tr><td class="l">When</td><td class="l">Every new build (daily)</td><td class="l">After every change, fix or integration step</td></tr>
<tr><td class="l">If it fails</td><td class="l">Reject the build; return to developers</td><td class="l">Log regression defect; fix and re-run</td></tr>
</table></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (top-down orders and stubs)</p>
<p class="q">For the structure in the figure (M1 calls M2, M3, M4; M2 calls M5, M6; M4 calls M7; M5 calls M8), give depth-first and breadth-first integration orders and the stubs in place at the start.</p>
<p class="sol">Solution</p>
<ol><li>Depth-first (left major path first): M1, M2, M5, M8, then M6, then M3, then M4, M7.</li>
<li>Breadth-first (level by level): M1; M2, M3, M4; M5, M6, M7; M8.</li>
<li>At the start only M1 is real; stubs are needed for its direct subordinates M2, M3, M4 (3 stubs).</li>
<li>Over the whole process every module except the root starts life as a stub: at most 7 stubs.</li></ol>
<p class="ans">Answer: DF M1-M2-M5-M8-M6-M3-M4-M7; BF M1-M2-M3-M4-M5-M6-M7-M8; 3 stubs initially, 7 in all.</p></div>

<div class="wex"><p class="lab">Worked example 2 (bottom-up for the same structure)</p>
<p class="q">Plan bottom-up integration for the same structure and count drivers.</p>
<p class="sol">Solution</p>
<ol><li>Leaves: M8, M6, M3, M7. Non-leaves: M5, M2, M4, M1.</li>
<li>Test M8 with a driver standing in for M5. Then integrate M5 with M8 (cluster) and M6, using a driver for M2.</li>
<li>Test M7 with a driver for M4; test M3 alone with a driver for M1.</li>
<li>Integrate M2 cluster and M4 cluster under a driver for M1; finally replace that driver with M1.</li>
<li>Drivers simulate each non-leaf module once: M5, M2, M4, M1 = 4 drivers.</li></ol>
<p class="ans">Answer: 4 drivers; no stubs.</p></div>

<div class="wex"><p class="lab">Worked example 3 (building a regression suite)</p>
<p class="q">An e-commerce site changes its coupon-discount module. Choose regression tests using the three classes.</p>
<p class="sol">Solution</p>
<ol><li>Representative sample (all functions): login, search, add to cart, checkout with card, order history.</li>
<li>Likely affected: cart total, GST calculation, payment amount, invoice PDF, refund amount (all use the discounted price).</li>
<li>Changed component: coupon valid / expired / minimum-order not met / two coupons together / 100% coupon.</li></ol>
<p class="ans">Answer: about 15 tests instead of the full 600-test suite.</p></div>

<div class="wex"><p class="lab">Worked example 4 (AI-style prioritisation, simple scoring)</p>
<p class="q">A model scores each regression test as $0.6 \times C + 0.4 \times F$, where $C = 1$ if the test covers a changed file (else 0) and $F$ is its historical failure rate. T1: C=1, F=0.30; T2: C=0, F=0.50; T3: C=1, F=0.05; T4: C=0, F=0.10. Order the tests.</p>
<p class="sol">Solution</p>
<ol><li>T1 $= 0.6 + 0.4(0.30) = 0.72$.</li>
<li>T2 $= 0 + 0.4(0.50) = 0.20$.</li>
<li>T3 $= 0.6 + 0.4(0.05) = 0.62$.</li>
<li>T4 $= 0 + 0.4(0.10) = 0.04$.</li></ol>
<p class="ans">Answer: run T1, T3, T2, T4. Real tools learn such weights from history instead of fixing them by hand.</p></div>

<div class="wex"><p class="lab">Worked example 5 (a smoke test for a daily build)</p>
<p class="q">Design a smoke test for the daily build of a hospital appointment portal.</p>
<p class="sol">Solution</p>
<ol><li>Build installs and the home page loads.</li>
<li>A patient can log in with a valid ID.</li>
<li>Doctor search by department returns results.</li>
<li>An available slot can be booked (test payment sandbox).</li>
<li>A confirmation notification is generated.</li>
<li>A stored report can be opened and downloaded.</li></ol>
<p class="ans">Answer: six end-to-end show-stopper checks; if any fails, the build is rejected before detailed testing.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Top-down needs <b>stubs</b>; bottom-up needs <b>drivers</b>. Swapping them loses marks every year.</li>
<li>Regression testing is not "testing a new feature"; it re-runs <b>old</b> tests.</li>
<li>Smoke testing is not exhaustive; it is wide and shallow.</li>
<li>Breadth-first does not mean "left subtree first"; that is depth-first.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Integration testing also called</div><div class="bk">Thread testing or string testing (slide 24).</div></div>
<div class="flip"><div class="fr">Top-down needs</div><div class="bk">Stubs for subordinate modules not yet integrated.</div></div>
<div class="flip"><div class="fr">Bottom-up needs</div><div class="bk">Drivers; low-level modules grouped into clusters (builds).</div></div>
<div class="flip"><div class="fr">Sandwich testing</div><div class="bk">Top-down for upper levels plus bottom-up for lower levels.</div></div>
<div class="flip"><div class="fr">Regression testing</div><div class="bk">Re-executing a subset of earlier tests to ensure changes caused no unintended side effects.</div></div>
<div class="flip"><div class="fr">Three classes in a regression suite</div><div class="bk">Representative sample of all functions; functions likely affected; changed components.</div></div>
<div class="flip"><div class="fr">Smoke testing</div><div class="bk">Daily build tested end to end for show-stopper errors; pacing mechanism for time-critical projects.</div></div>
<div class="flip"><div class="fr">AI in regression testing</div><div class="bk">Select and prioritise tests, predict defect-prone modules, generate tests, self-heal scripts.</div></div>
<div class="flip"><div class="fr">Thread-based vs use-based</div><div class="bk">Thread: classes answering one event. Use-based: independent classes first, then dependent layers.</div></div>
</div>
`,
  quiz: [
    {q: "Integration testing is also known as (slide 24)", o: ["Unit or class testing", "Thread or string testing", "Alpha or beta testing", "Smoke or sanity testing"], a: 1, w: "Slide 24 names thread testing and string testing."},
    {q: "In top-down integration, modules not yet integrated are replaced by", o: ["drivers", "stubs", "clusters", "builds"], a: 1, w: "Stubs stand in for subordinate modules."},
    {q: "Bottom-up integration eliminates the need for", o: ["drivers", "stubs", "test cases", "regression tests"], a: 1, w: "Lower modules are always available, so no stubs; drivers are needed instead."},
    {q: "M1 calls M2, M3, M4; M2 calls M5. Breadth-first order is", o: ["M1, M2, M5, M3, M4", "M1, M2, M3, M4, M5", "M5, M2, M3, M4, M1", "M1, M5, M2, M3, M4"], a: 1, w: "Breadth-first integrates all modules at one level before going deeper."},
    {q: "Same structure: depth-first (left path first) order is", o: ["M1, M2, M5, M3, M4", "M1, M2, M3, M4, M5", "M5, M2, M1, M3, M4", "M1, M3, M4, M2, M5"], a: 0, w: "Follow the left major path M1-M2-M5 first, then M3 and M4."},
    {q: "The major disadvantage of bottom-up integration is", o: ["stubs are complex", "the program as an entity does not exist until the last module is added", "no drivers are possible", "control logic is tested first"], a: 1, w: "Myers' remark quoted by Pressman."},
    {q: "Regression testing is", o: ["testing a new module for the first time", "re-executing a subset of earlier tests after a change", "testing only the user interface", "testing done only by beta users"], a: 1, w: "Ensures changes have not caused unintended side effects."},
    {q: "Which is NOT one of the three classes of tests in a regression suite?", o: ["A representative sample exercising all functions", "Tests for functions likely affected by the change", "Tests that focus on changed components", "Tests for functions removed from the product"], a: 3, w: "The three classes are the first three options."},
    {q: "Smoke testing is best described as", o: ["exhaustive testing of every function", "a daily end-to-end check of a build for show-stopper errors", "a security penetration test", "testing heat dissipation"], a: 1, w: "Pressman: a pacing mechanism; build smoke tested daily."},
    {q: "Which is a benefit of smoke testing listed by Pressman?", o: ["Removes the need for unit testing", "Error diagnosis and correction are simplified", "Eliminates regression testing", "Guarantees zero defects"], a: 1, w: "New errors are likely in the newly added increment."},
    {q: "Use-based OO integration starts by testing", o: ["dependent classes", "independent classes that use few or no server classes", "the user interface", "all classes at once"], a: 1, w: "Then layers of dependent classes are added."},
    {q: "A tool ranks regression tests by predicted failure probability learned from history. This is", o: ["test prioritisation using AI", "smoke testing", "alpha testing", "basis path testing"], a: 0, w: "A key use of machine learning for regression testing."},
    {q: "Sandwich testing combines", o: ["unit and system testing", "top-down for upper levels and bottom-up for lower levels", "alpha and beta testing", "black-box and white-box"], a: 1, w: "Pressman's compromise strategy."},
    {q: "Spot the error: 'Big-bang integration makes it easy to isolate the cause of each error.'", o: ["Correct", "Wrong: many errors appear at once and are hard to isolate", "Wrong: big bang needs no testing", "Wrong: big bang is the same as top-down"], a: 1, w: "This is why incremental integration is preferred."},
    {q: "In a tree with 8 modules of which 4 are non-leaf, bottom-up integration needs at most how many drivers?", o: ["8", "7", "4", "1"], a: 2, w: "One driver simulates each non-leaf (calling) module."}
  ],
  exam: [
    {q: "What is integration testing? Why is it needed? Explain top-down and bottom-up integration with neat diagrams. (10 marks)", m: 10, ans: String.raw`<p><b>Definition (1):</b> second level of testing; components are combined and tested as a group to check correctness and communication among modules (thread / string testing).</p>
<p><b>Need (2):</b> modules written by different programmers; database interaction; requirement changes not covered by unit tests; interface incompatibility; hardware compatibility.</p>
<p><b>Top-down (3.5):</b> start at the main control module, move down depth-first or breadth-first. Steps: main module as driver with stubs for its subordinates; replace stubs one at a time; test after each; replace another stub; regression test. <i>Diagram: M1 over M2, M3, M4; M2 over M5, M6; M4 over M7; M5 over M8; DF = M1, M2, M5, M8, M6, M3, M4, M7; BF = M1, M2, M3, M4, M5, M6, M7, M8.</i> Pros: control verified early. Cons: stubs, little upward data.</p>
<p><b>Bottom-up (3.5):</b> start with atomic modules; combine into clusters; a driver coordinates input/output; test cluster; remove drivers and move up. <i>Diagram: clusters 1, 2 with drivers D1, D2 under Ma; cluster 3 with D3 under Mb; Ma and Mb under Mc.</i> Pros: no stubs, easier test design. Cons: program does not exist as a whole until the last module.</p>`},
    {q: "Define regression testing. What three classes of test cases make up a regression test suite? How can AI make regression testing more efficient? (8 marks)", m: 8, ans: String.raw`<p><b>Definition (2):</b> re-execution of a subset of tests already conducted to ensure that changes (new modules, fixes, enhancements) have not propagated unintended side effects. Manual or automated with capture/playback tools.</p>
<p><b>Suite (3):</b> (1) representative sample of tests exercising all functions; (2) additional tests for functions likely affected by the change; (3) tests focusing on the changed components. Keep only tests addressing classes of errors in major functions.</p>
<p><b>AI (3):</b> change-impact based test selection; ML-based prioritisation using failure history, coverage of changed files and churn so likely failures run first; defect prediction to target modules; automatic test generation (search-based / genetic algorithms); self-healing UI scripts; clustering flaky tests and failure logs. Keep a core suite and periodic full runs since AI selection can miss faults.</p>`},
    {q: "What is smoke testing? List its activities and benefits. Differentiate smoke and regression testing. (8 marks)", m: 8, ans: String.raw`<p><b>Definition (1):</b> an integration testing approach for product software, a pacing mechanism for time-critical projects.</p>
<p><b>Activities (3):</b> integrate coded components into a build; design tests to expose show-stopper errors that keep the build from working; integrate the build with other builds and smoke test the whole product daily (top-down or bottom-up).</p>
<p><b>Benefits (2):</b> integration risk minimised; end-product quality improved; error diagnosis simplified; progress easier to assess.</p>
<p><b>Difference (2):</b> smoke = wide, shallow check whether a build is stable enough for further testing, run on every build, failure rejects the build; regression = deeper re-run of selected existing tests after a change to catch side effects.</p>`},
    {q: "For a program structure where A calls B, C; B calls D, E; C calls F; E calls G: (a) list depth-first and breadth-first top-down orders; (b) give the stubs needed after A and B are integrated in depth-first order; (c) plan bottom-up integration and count drivers. (10 marks)", m: 10, ans: String.raw`<p><b>(a)</b> Depth-first: A, B, D, E, G, C, F. Breadth-first: A, B, C, D, E, F, G. (4)</p>
<p><b>(b)</b> With A and B real: stubs for C (called by A) and D, E (called by B): 3 stubs. (2)</p>
<p><b>(c)</b> Leaves D, G, F. Test G with a driver for E; integrate E+G and D with a driver for B; test F with a driver for C; integrate B-cluster and C-cluster with a driver for A; finally replace the driver with A. Drivers simulate non-leaf modules E, B, C, A: <b>4 drivers</b>, no stubs. (4)</p>`},
    {q: "Explain integration testing strategies for object-oriented software. (5 marks)", m: 5, ans: String.raw`<p>OO software has no obvious hierarchical control structure, so classic top-down/bottom-up have little meaning and integrating one operation at a time is often impossible.</p>
<ul><li><b>Thread-based:</b> integrate the classes required to respond to one input or event; test each thread; apply regression tests.</li>
<li><b>Use-based:</b> test independent classes (few or no server classes) first, then dependent classes that use them, layer by layer until the system is built.</li>
<li><b>Cluster testing:</b> a cluster of collaborating classes is exercised with tests designed to uncover errors in collaborations.</li></ul>
<p>Drivers can test lowest-level operations or replace the UI; stubs can stand in for collaborating classes not yet implemented.</p>`},
    {q: "Compare big-bang, top-down, bottom-up and sandwich integration. Which would you choose for a banking app where the transaction engine is high-risk and the UI is still changing? Justify. (6 marks)", m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Strategy</th><th class="l">Needs</th><th class="l">Strength</th><th class="l">Weakness</th></tr>
<tr><td class="l">Big bang</td><td class="l">Nothing</td><td class="l">Quick for tiny systems</td><td class="l">Errors hard to isolate</td></tr>
<tr><td class="l">Top-down</td><td class="l">Stubs</td><td class="l">Control logic early</td><td class="l">Stub overhead</td></tr>
<tr><td class="l">Bottom-up</td><td class="l">Drivers</td><td class="l">Low-level logic with real data</td><td class="l">No whole program until end</td></tr>
<tr><td class="l">Sandwich</td><td class="l">Both</td><td class="l">Best of both</td><td class="l">More planning</td></tr></table></div>
<p><b>Choice:</b> bottom-up (or sandwich with a bottom-up lower half). The high-risk transaction engine is a low-level critical module and should be tested as early as possible with real data; the changing UI sits at the top and can be integrated last, so stubs for unstable UI code are avoided.</p>`},
    {q: "A model scores regression tests as 0.7 x (covers changed code) + 0.3 x (past failure rate). Tests: T1 (1, 0.10), T2 (0, 0.90), T3 (1, 0.40), T4 (0, 0.20). Rank them and comment on the risk of running only the top two. (4 marks)", m: 4, ans: String.raw`<p>T1 $= 0.7 + 0.03 = 0.73$; T2 $= 0 + 0.27 = 0.27$; T3 $= 0.7 + 0.12 = 0.82$; T4 $= 0 + 0.06 = 0.06$.</p>
<p>Order: T3 (0.82), T1 (0.73), T2 (0.27), T4 (0.06).</p>
<p>Running only T3 and T1 skips T2, which fails 90% of the time historically: a fault outside the changed files (an indirect side effect) could be missed. Keep T2 in an always-run core or run the full suite nightly.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    q('go').addEventListener('click', function () {
      var kids = {}, parent = {}, order = [], names = {};
      q('tree').value.split('\n').forEach(function (line) {
        var p = line.split(':'); if (p.length < 2) return;
        var a = p[0].trim(); if (!a) return;
        var cs = p[1].trim().split(/[\s,]+/).filter(function (x) { return x; });
        if (!names[a]) { names[a] = 1; order.push(a); }
        kids[a] = (kids[a] || []).concat(cs);
        cs.forEach(function (c) { parent[c] = a; if (!names[c]) { names[c] = 1; order.push(c); } });
      });
      var roots = order.filter(function (n) { return !parent[n]; });
      if (roots.length !== 1) { q('out').innerHTML = '<p>Need exactly one root (a module nobody calls). Found: ' + (roots.join(', ') || 'none') + '.</p>'; return; }
      var root0 = roots[0], df = [], seen = {};
      (function dfs(n) { if (seen[n]) return; seen[n] = 1; df.push(n); (kids[n] || []).forEach(dfs); })(root0);
      var bf = [root0], i = 0; while (i < bf.length) { (kids[bf[i]] || []).forEach(function (c) { if (bf.indexOf(c) < 0) bf.push(c); }); i++; }
      function stubTrace(ord) {
        var done = {}, rows = '';
        ord.forEach(function (n, k) {
          done[n] = 1; var st = [];
          ord.slice(0, k + 1).forEach(function (m) { (kids[m] || []).forEach(function (c) { if (!done[c]) st.push(c); }); });
          rows += '<tr><td>' + (k + 1) + '</td><td>' + n + '</td><td class="l">' + (st.length ? st.join(', ') : 'none') + '</td></tr>';
        });
        return '<div class="tw"><table><tr><th>Step</th><th>Integrate</th><th class="l">Stubs still in place</th></tr>' + rows + '</table></div>';
      }
      var nonLeaf = order.filter(function (n) { return (kids[n] || []).length; });
      var bu = bf.slice().reverse();
      q('out').innerHTML = '<p><b>Depth-first:</b> ' + df.join(', ') + '</p>' + stubTrace(df) +
        '<p><b>Breadth-first:</b> ' + bf.join(', ') + '</p>' +
        '<p><b>Top-down stubs over the whole process:</b> ' + (order.length - 1) + ' (every module except ' + root0 + ').</p>' +
        '<p><b>Bottom-up</b> (deepest level first): ' + bu.join(', ') + '. Drivers needed (one per calling module): ' + nonLeaf.length + ' (' + nonLeaf.join(', ') + ').</p>';
    });
  }
});

COURSE.lessons.push({
  id: 'm4-4',
  mod: 4,
  title: 'Validation testing, acceptance (alpha, beta) and system testing',
  min: 35,
  hy: false,
  html: String.raw`
<p class="lead">After integration the software is a complete package. <b>Validation testing</b> now asks whether it does what the customer reasonably expects (the requirements), and <b>system testing</b> checks it together with hardware, people and data under failure, attack, overload and real performance demands. The syllabus names validation testing directly; alpha and beta testing come from your Module 4 AI-systems reading (Pressman 9e, section 21.11).</p>

<h2>1. Validation testing</h2>
<div class="box def"><p class="t">Validation testing</p>
<p>Begins at the culmination of integration testing, when components have been exercised, the software is assembled as a package and interface errors are corrected. Testing focuses on <b>user-visible actions</b> and <b>user-recognisable output</b>. Validation succeeds when the software functions in a manner that can be reasonably expected by the customer; the SRS's <b>validation criteria</b> section defines those expectations.</p></div>

<h3>Validation-test criteria</h3>
<p>A test plan outlines the classes of tests; a test procedure defines test cases ensuring that all <b>functional</b> requirements are satisfied, all <b>behavioural</b> characteristics achieved, all <b>content</b> accurate, all <b>performance</b> requirements attained, <b>documentation</b> correct, and usability and other requirements met (transportability, compatibility, error recovery, maintainability).</p>
<p>After each validation test, one of two outcomes:</p>
<div class="cards">
<div class="card2 green"><b>1. Conforms</b>The function or performance characteristic meets the specification and is accepted.</div>
<div class="card2 red"><b>2. Deviation found</b>A deficiency list is created. Such errors can rarely be fixed before the scheduled delivery, so the team negotiates with the customer on how to resolve them.</div>
</div>
<h3>Configuration review (audit)</h3>
<p>Ensures that all elements of the software configuration (programs, documents, data) have been properly developed, are catalogued, and have the detail needed to support maintenance.</p>

<h2>2. Acceptance, alpha and beta testing</h2>
<div class="box def"><p class="t">Acceptance testing</p>
<p>A series of specific tests conducted <b>by the customer</b> to uncover errors before accepting the software from the developer. Ranges from an informal "test drive" to a planned, systematically executed series of scripted tests; it may run for weeks or months, uncovering cumulative errors that degrade the system over time. For one customer (custom software), that customer validates all requirements. For a product used by many customers, formal acceptance by each is impractical, so <b>alpha and beta testing</b> are used.</p></div>
<svg viewBox="0 0 620 230" class="fig" role="img" aria-label="Alpha test at the developer's site with developer watching users in a controlled environment; beta test at end-user sites without the developer, users report problems back">
<defs><marker id="m4d1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="10" width="290" height="210" rx="14" class="s-blue f-blue" stroke-width="2"/>
<text x="155" y="34" font-size="14" text-anchor="middle" class="t-blue" font-weight="600">Alpha test</text>
<text x="155" y="54" font-size="11" text-anchor="middle" class="t-blue">at the developer's site, controlled</text>
<circle cx="90" cy="120" r="22" class="s-teal f-teal" stroke-width="2"/><text x="90" y="124" font-size="11" text-anchor="middle" class="t-teal">users</text>
<circle cx="215" cy="120" r="30" class="s-purple f-purple" stroke-width="2"/><text x="215" y="124" font-size="10" text-anchor="middle" class="t-purple">developer</text>
<path d="M183 112 L114 112" fill="none" class="s-purple" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#m4d1)"/>
<text x="150" y="100" font-size="10" text-anchor="middle" class="t-mute">watches, records</text>
<text x="155" y="175" font-size="11" text-anchor="middle" class="t-blue">representative end users</text>
<text x="155" y="193" font-size="11" text-anchor="middle" class="t-blue">natural setting, developer</text>
<text x="155" y="209" font-size="11" text-anchor="middle" class="t-blue">"looking over the shoulder"</text>
<rect x="320" y="10" width="290" height="210" rx="14" class="s-green f-green" stroke-width="2"/>
<text x="465" y="34" font-size="14" text-anchor="middle" class="t-green" font-weight="600">Beta test</text>
<text x="465" y="54" font-size="11" text-anchor="middle" class="t-green">at end-user sites, "live", uncontrolled</text>
<circle cx="380" cy="110" r="20" class="s-teal f-teal" stroke-width="2"/><text x="380" y="114" font-size="10" text-anchor="middle" class="t-teal">site 1</text>
<circle cx="450" cy="110" r="20" class="s-teal f-teal" stroke-width="2"/><text x="450" y="114" font-size="10" text-anchor="middle" class="t-teal">site 2</text>
<circle cx="520" cy="110" r="20" class="s-teal f-teal" stroke-width="2"/><text x="520" y="114" font-size="10" text-anchor="middle" class="t-teal">site 3</text>
<text x="465" y="160" font-size="11" text-anchor="middle" class="t-green">developer generally not present</text>
<text x="465" y="178" font-size="11" text-anchor="middle" class="t-green">customer records all problems</text>
<text x="465" y="196" font-size="11" text-anchor="middle" class="t-green">and reports at regular intervals</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Alpha testing</th><th class="l">Beta testing</th></tr>
<tr><td class="l">Where</td><td class="l">Developer's site</td><td class="l">One or more end-user sites</td></tr>
<tr><td class="l">Who</td><td class="l">Representative group of end users</td><td class="l">Real customers / end users</td></tr>
<tr><td class="l">Developer present?</td><td class="l g">Yes, observing and recording errors and usage problems</td><td class="l r">Generally not</td></tr>
<tr><td class="l">Environment</td><td class="l">Controlled</td><td class="l">Live, cannot be controlled by developer</td></tr>
<tr><td class="l">Afterwards</td><td class="l">Fix, then beta</td><td class="l">Developer modifies software and prepares release to the entire customer base</td></tr>
</table></div>
<div class="box note"><p class="t">Customer acceptance testing (Pressman)</p><p>A variation of beta testing, used when custom software is delivered under contract: the customer performs a series of specific tests to uncover errors before accepting the software. Large customers may do this even for products bought from a vendor.</p></div>

<h2>3. System testing</h2>
<div class="box def"><p class="t">System testing</p>
<p>A series of different tests whose primary purpose is to fully exercise the computer-based system: verify that system elements (software, hardware, people, information) have been properly integrated and perform their allocated functions.</p></div>
<p>A classic problem is <b>finger pointing</b>: when an error appears, developers of different elements blame each other. Avoid it by (1) designing error-handling paths that test all information coming from other elements, (2) running tests that simulate bad data or errors at the software interface, (3) recording results as evidence, and (4) taking part in planning system tests.</p>
<svg viewBox="0 0 620 200" class="fig" role="img" aria-label="Five kinds of system test: recovery, security, stress, performance, deployment">
<rect x="235" y="78" width="150" height="44" rx="22" class="s-acc f-acc" stroke-width="2"/><text x="310" y="105" font-size="13" text-anchor="middle" class="t-acc" font-weight="600">System testing</text>
<rect x="15" y="10" width="170" height="54" rx="10" class="s-red f-red" stroke-width="2"/><text x="100" y="32" font-size="13" text-anchor="middle" class="t-red" font-weight="600">Recovery</text><text x="100" y="51" font-size="11" text-anchor="middle" class="t-red">forced failures, restart</text>
<rect x="435" y="10" width="170" height="54" rx="10" class="s-purple f-purple" stroke-width="2"/><text x="520" y="32" font-size="13" text-anchor="middle" class="t-purple" font-weight="600">Security</text><text x="520" y="51" font-size="11" text-anchor="middle" class="t-purple">tester plays the attacker</text>
<rect x="15" y="136" width="170" height="54" rx="10" class="s-amber f-amber" stroke-width="2"/><text x="100" y="158" font-size="13" text-anchor="middle" class="t-amber" font-weight="600">Stress</text><text x="100" y="177" font-size="11" text-anchor="middle" class="t-amber">abnormal load or volume</text>
<rect x="435" y="136" width="170" height="54" rx="10" class="s-blue f-blue" stroke-width="2"/><text x="520" y="158" font-size="13" text-anchor="middle" class="t-blue" font-weight="600">Performance</text><text x="520" y="177" font-size="11" text-anchor="middle" class="t-blue">speed in the real system</text>
<rect x="225" y="148" width="170" height="44" rx="10" class="s-green f-green" stroke-width="2"/><text x="310" y="168" font-size="13" text-anchor="middle" class="t-green" font-weight="600">Deployment</text><text x="310" y="184" font-size="10" text-anchor="middle" class="t-green">every platform and installer</text>
<line x1="185" y1="40" x2="240" y2="85" stroke="currentColor" stroke-width="1.3"/><line x1="435" y1="40" x2="380" y2="85" stroke="currentColor" stroke-width="1.3"/>
<line x1="185" y1="160" x2="240" y2="115" stroke="currentColor" stroke-width="1.3"/><line x1="435" y1="160" x2="380" y2="115" stroke="currentColor" stroke-width="1.3"/><line x1="310" y1="122" x2="310" y2="148" stroke="currentColor" stroke-width="1.3"/>
</svg>
<div class="tw"><table>
<tr><th class="l">Test</th><th class="l">What it does</th><th class="l">Example</th></tr>
<tr><td class="l r">Recovery</td><td class="l">Forces the software to fail in many ways and verifies recovery. Automatic recovery: check re-initialisation, checkpointing, data recovery, restart. Manual: check mean-time-to-repair (MTTR) is acceptable.</td><td class="l">Pull the network cable during a UPI payment; the transaction must roll back or complete, never double-debit.</td></tr>
<tr><td class="l p">Security</td><td class="l">Verifies protection mechanisms prevent improper penetration. The tester plays the attacker: acquire passwords, attack with custom software, overwhelm the system (denial of service), cause errors hoping to penetrate during recovery. Goal of design: make penetration cost more than the information is worth.</td><td class="l">SQL injection in the login field; brute-force OTP attempts.</td></tr>
<tr><td class="l y">Stress</td><td class="l">Executes the system with abnormal quantity, frequency or volume of resources: "How high can we crank this up before it fails?" Variation: <b>sensitivity testing</b> finds small ranges of valid data that cause instability.</td><td class="l">10x normal logins on result day; 10 interrupts per second when 1 to 2 is normal.</td></tr>
<tr><td class="l b">Performance</td><td class="l">Tests run-time performance in the context of the integrated system, often with stress testing and instrumentation (resource use, timing).</td><td class="l">Page response under 2 s for 95% of requests at 5000 users.</td></tr>
<tr><td class="l g">Deployment (configuration)</td><td class="l">Exercises the software in each environment it must run in, and tests installation procedures and documentation.</td><td class="l">Android 11 to 15, iOS, low-RAM phones; installer and uninstaller.</td></tr>
</table></div>

<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (classify the test)</p>
<p class="q">For a university result portal, name the test type: (a) 50,000 students log in at 10:00 on result day; (b) the database server is shut down mid-query; (c) a student tries to change marks through the URL; (d) the portal is installed on the new cloud server and tested on Chrome, Firefox and Safari; (e) the examination cell checks all SRS requirements before go-live; (f) 30 students use a pre-release version on campus while developers watch.</p>
<p class="sol">Solution</p>
<ol><li>(a) Stress (and performance) testing.</li><li>(b) Recovery testing.</li><li>(c) Security testing.</li><li>(d) Deployment (configuration) testing.</li><li>(e) Acceptance (validation) testing by the customer.</li><li>(f) Alpha testing: developer's site, developer present.</li></ol>
<p class="ans">Answer: stress, recovery, security, deployment, acceptance, alpha.</p></div>

<div class="wex"><p class="lab">Worked example 2 (MTTR in recovery testing)</p>
<p class="q">During recovery testing a system needing human intervention failed 4 times; repairs took 12, 18, 25 and 9 minutes. The requirement is MTTR at most 20 minutes. Does it pass?</p>
<p class="sol">Solution</p>
<ol><li>Total repair time $= 12 + 18 + 25 + 9 = 64$ minutes.</li>
<li>$\text{MTTR} = 64 / 4 = 16$ minutes.</li>
<li>Compare: $16 \le 20$.</li></ol>
<p class="ans">Answer: MTTR = 16 min; passes (although one repair took 25 min, the requirement is on the mean).</p></div>

<div class="wex"><p class="lab">Worked example 3 (performance requirement check)</p>
<p class="q">Requirement: at least 90% of requests answered within 2 s. Ten measured response times (s): 1.2, 1.8, 0.9, 2.4, 1.5, 1.1, 3.0, 1.7, 1.3, 1.9. Mean, and pass or fail?</p>
<p class="sol">Solution</p>
<ol><li>Sum $= 16.8$ s, mean $= 1.68$ s.</li>
<li>Within 2 s: all except 2.4 and 3.0, so 8 of 10 $= 80\%$.</li>
<li>$80\% \lt 90\%$.</li></ol>
<p class="ans">Answer: fails, even though the mean (1.68 s) looks fine: always test the stated measure, not a convenient one.</p></div>

<div class="wex"><p class="lab">Worked example 4 (alpha or beta for a game)</p>
<p class="q">A studio releases a mobile game to millions of players. Plan validation.</p>
<p class="sol">Solution</p>
<ol><li>Formal acceptance by every customer is impractical (many users), so use alpha then beta.</li>
<li>Alpha: invite 40 representative players to the studio; developers watch play sessions, note where players get stuck, crash logs captured.</li>
<li>Fix issues, then beta: release to 5000 users across many phone models and networks; in-app reporting sends problems at regular intervals.</li>
<li>Fix beta issues, then release to the whole customer base.</li></ol>
<p class="ans">Answer: alpha (controlled, developer present) followed by beta (live, developer absent).</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Alpha = <b>developer's</b> site (A for "at our place"); beta = <b>user's</b> site. Not "alpha = developers test alone": alpha uses end users.</li>
<li>Stress testing is about abnormal load; performance testing is about speed in normal and peak conditions. They are often run together but are not identical.</li>
<li>Validation testing checks requirements; system testing includes non-software elements.</li></ul></div>

<div class="reveal"><button type="button" class="btn">Quick check: which system test?</button><div hidden>
<p>"The tester tries to obtain passwords by phoning the help desk." <b>Security</b> (penetration by external clerical means).<br>"A maths routine gives wrong answers only for inputs between 0.9999 and 1.0001." <b>Sensitivity testing</b> (a variant of stress).<br>"The app is installed on 12 phone models." <b>Deployment</b>.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Validation succeeds when ...</div><div class="bk">The software functions in a manner reasonably expected by the customer (SRS validation criteria).</div></div>
<div class="flip"><div class="fr">Two outcomes of a validation test</div><div class="bk">Conforms and accepted; or deviation found and a deficiency list created.</div></div>
<div class="flip"><div class="fr">Configuration review</div><div class="bk">Audit that all configuration elements are developed, catalogued and detailed for support.</div></div>
<div class="flip"><div class="fr">Alpha test</div><div class="bk">Developer's site, representative users, developer watching, controlled environment.</div></div>
<div class="flip"><div class="fr">Beta test</div><div class="bk">End-user sites, developer absent, live uncontrolled environment; users report problems.</div></div>
<div class="flip"><div class="fr">Five system tests</div><div class="bk">Recovery, security, stress, performance, deployment.</div></div>
<div class="flip"><div class="fr">Sensitivity testing</div><div class="bk">Finds data combinations inside valid classes that cause instability; a variant of stress testing.</div></div>
<div class="flip"><div class="fr">Finger pointing</div><div class="bk">Developers of different system elements blaming each other; avoid with error-handling paths, simulated bad data, recorded results.</div></div>
</div>
`,
  quiz: [
    {q: "Validation testing begins", o: ["before unit testing", "at the culmination of integration testing", "during requirements gathering", "after the product is retired"], a: 1, w: "When the software is assembled as a package and interface errors are corrected."},
    {q: "The alpha test is conducted", o: ["at the end-user site without the developer", "at the developer's site by representative end users", "by the compiler", "only on the database"], a: 1, w: "Controlled environment with the developer looking over the shoulder."},
    {q: "In beta testing the developer is", o: ["always present", "generally not present", "the only tester", "replaced by a stub"], a: 1, w: "Beta is a live application in an environment the developer cannot control."},
    {q: "A validation test shows a deviation from the specification. What is created?", o: ["A stub", "A deficiency list", "A build", "A flow graph"], a: 1, w: "Deviations go on a deficiency list; resolution is negotiated with the customer."},
    {q: "Which test forces the software to fail and checks restart and MTTR?", o: ["Stress", "Recovery", "Security", "Deployment"], a: 1, w: "Recovery testing."},
    {q: "'How high can we crank this up before it fails?' describes", o: ["performance testing", "stress testing", "unit testing", "beta testing"], a: 1, w: "Stress tests demand resources in abnormal quantity, frequency or volume."},
    {q: "During security testing, the tester", o: ["only reads documentation", "plays the role of the person trying to penetrate the system", "fixes vulnerabilities directly", "measures response time"], a: 1, w: "Pressman: anything goes; the tester acts as the attacker."},
    {q: "Good security design aims to make penetration", o: ["impossible in all cases", "cost more than the value of the information obtained", "faster", "visible to users"], a: 1, w: "Given enough resources any system can be penetrated."},
    {q: "Repairs take 10, 20, 30 minutes over 3 failures. MTTR is", o: ["10 min", "20 min", "30 min", "60 min"], a: 1, w: "(10+20+30)/3 = 20."},
    {q: "Testing an installer on Windows 10, Windows 11 and macOS is", o: ["deployment (configuration) testing", "stress testing", "alpha testing", "regression testing"], a: 0, w: "Deployment testing covers each environment and installation procedure."},
    {q: "Who conducts acceptance tests?", o: ["The developers", "The customer / end user", "The compiler", "The project manager alone"], a: 1, w: "Conducted by the end user rather than software engineers."},
    {q: "Sensitivity testing is a variation of", o: ["unit testing", "stress testing", "beta testing", "basis path testing"], a: 1, w: "It looks for small ranges of valid data causing instability or poor performance."},
    {q: "Spot the error: 'In alpha testing, only developers test the product without users.'", o: ["Correct", "Wrong: alpha uses a representative group of end users at the developer's site", "Wrong: alpha is at the customer site", "Wrong: alpha is the same as smoke testing"], a: 1, w: "Users test; the developer observes."}
  ],
  exam: [
    {q: "Explain validation testing: validation criteria, configuration review, and alpha and beta testing. (10 marks)", m: 10, ans: String.raw`<p><b>Validation testing (2):</b> starts after integration; focuses on user-visible actions and output; succeeds when the software works as the customer reasonably expects, as defined by the SRS validation criteria.</p>
<p><b>Criteria (2):</b> a test plan and procedure ensure that functional requirements are satisfied, behaviour achieved, content accurate, performance attained, documentation correct, usability and other requirements met. Outcome: accepted, or a deficiency list (negotiate resolution with customer).</p>
<p><b>Configuration review (1):</b> audit that all software configuration elements are properly developed, catalogued and detailed for support.</p>
<p><b>Acceptance, alpha, beta (5):</b> acceptance tests are conducted by the customer, from informal test drive to scripted tests, possibly over weeks. For products with many customers: alpha at the developer's site by representative users with the developer observing (controlled); beta at end-user sites without the developer (live, uncontrolled), users report problems regularly; then modifications and release to all customers. <i>Draw the two-panel alpha/beta comparison.</i></p>`},
    {q: "What is system testing? Explain recovery, security, stress, performance and deployment testing with an example each. (10 marks)", m: 10, ans: String.raw`<p><b>System testing (2):</b> a series of tests to fully exercise the computer-based system, verifying that software, hardware, people and data are integrated and perform their functions. Avoid finger pointing by error-handling paths, simulated bad data at interfaces and recorded evidence.</p>
<ol><li><b>Recovery:</b> force failures; verify re-initialisation, checkpointing, data recovery and restart (automatic) or MTTR within limits (manual). e.g. power cut during ATM withdrawal.</li>
<li><b>Security:</b> verify protection against penetration; tester acts as attacker. e.g. SQL injection, brute-force OTP.</li>
<li><b>Stress:</b> abnormal quantity, frequency, volume of resources. e.g. 10x users on result day; sensitivity testing as a variant.</li>
<li><b>Performance:</b> run-time performance in the integrated system with instrumentation. e.g. 95% of pages under 2 s at 5000 users.</li>
<li><b>Deployment:</b> software in every target environment plus installation procedures and documentation. e.g. app on Android 11 to 15.</li></ol>
<p>Marking: 2 marks per type (definition + example).</p>`},
    {q: "Differentiate alpha and beta testing. (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Alpha</th><th class="l">Beta</th></tr>
<tr><td class="l">Developer's site</td><td class="l">End-user sites</td></tr>
<tr><td class="l">Representative group of end users</td><td class="l">Real customers</td></tr>
<tr><td class="l">Developer present, records errors and usage problems</td><td class="l">Developer generally absent; customer records and reports problems</td></tr>
<tr><td class="l">Controlled environment</td><td class="l">Live environment the developer cannot control</td></tr>
<tr><td class="l">Comes first</td><td class="l">Comes after alpha; leads to final release</td></tr></table></div>`},
    {q: "A requirement states that 90% of search requests must complete within 2 s. Twelve measured times (s): 0.8, 1.4, 2.2, 1.9, 1.0, 1.6, 1.1, 2.6, 1.3, 1.7, 0.9, 1.5. Compute the mean and decide pass or fail. Name the type of test. (5 marks)", m: 5, ans: String.raw`<p>Sum $= 0.8+1.4+2.2+1.9+1.0+1.6+1.1+2.6+1.3+1.7+0.9+1.5 = 18.0$ s; mean $= 18.0/12 = 1.5$ s.</p>
<p>Within 2 s: all except 2.2 and 2.6, i.e. 10 of 12 $= 83.3\%$.</p>
<p>$83.3\% \lt 90\%$, so the requirement <b>fails</b> despite a good mean. This is <b>performance testing</b> (part of system testing).</p>`},
    {q: "For an online banking system, design one test each for recovery, security and stress testing, giving the expected result. (6 marks)", m: 6, ans: String.raw`<ul><li><b>Recovery:</b> kill the application server during a fund transfer after debit but before credit. Expected: on restart the transaction log rolls back the debit (or completes the credit); balances consistent; recovery within the specified MTTR.</li>
<li><b>Security:</b> attempt 10 wrong passwords and 5 wrong OTPs from a script; attempt SQL injection in the account-number field. Expected: account locked after the configured attempts, OTP throttled, injection rejected and logged.</li>
<li><b>Stress:</b> simulate 50,000 concurrent logins (10x normal) on salary day. Expected: no data corruption; graceful degradation (queue or "try later" page) rather than crash; system recovers when load falls.</li></ul>`},
    {q: "What is the finger-pointing problem in system testing and how can a software engineer avoid it? (4 marks)", m: 4, ans: String.raw`<p>When an error is found during system testing, developers of different system elements (hardware, software, database, network) blame each other instead of solving it.</p>
<p>Avoidance: (1) design error-handling paths that test all information coming from other elements; (2) conduct tests that simulate bad data or other errors at the software interface; (3) record test results as evidence; (4) participate in planning and design of system tests so the software is adequately tested.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-5',
  mod: 4,
  title: 'Black-box testing and equivalence partitioning',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Black-box testing designs tests from the <b>requirements alone</b>, without looking at the code. Its first and most-asked technique, <b>equivalence partitioning (EP)</b>, cuts an infinite set of inputs down to a handful of classes and one test per class. A 5-mark EP part appeared in the BAITE103 CAT-2 (slot E2, 2025-26) on a loan-income field; this lesson solves it.</p>

<h2>1. Black-box testing (slide 26)</h2>
<div class="box def"><p class="t">Black-box testing</p>
<p>The functionalities of the application are tested <b>without knowledge of internal code structure, implementation details or internal paths</b>. The tester supplies input values and checks whether the function produces the expected output: correct output means pass, otherwise fail. Also called <b>behavioural testing</b>, <b>functional testing</b> or <b>closed-box testing</b>. Performed by <b>software testers</b>.</p></div>
<svg viewBox="0 0 600 140" class="fig" role="img" aria-label="Black box: inputs go into a closed box representing the program; outputs come out and are compared with expected outputs from the specification">
<defs><marker id="m4e1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="40" width="130" height="60" rx="10" class="s-blue f-blue" stroke-width="2"/><text x="75" y="66" font-size="13" text-anchor="middle" class="t-blue" font-weight="600">Inputs</text><text x="75" y="85" font-size="11" text-anchor="middle" class="t-blue">from the SRS</text>
<rect x="220" y="25" width="160" height="90" rx="6" class="s-gray f-gray" stroke-width="2"/><text x="300" y="66" font-size="14" text-anchor="middle" class="t-mute" font-weight="600">Program</text><text x="300" y="86" font-size="11" text-anchor="middle" class="t-mute">code not visible</text>
<rect x="460" y="40" width="130" height="60" rx="10" class="s-green f-green" stroke-width="2"/><text x="525" y="66" font-size="13" text-anchor="middle" class="t-green" font-weight="600">Outputs</text><text x="525" y="85" font-size="11" text-anchor="middle" class="t-green">vs expected</text>
<line x1="142" y1="70" x2="216" y2="70" stroke="currentColor" stroke-width="1.8" marker-end="url(#m4e1)"/>
<line x1="382" y1="70" x2="456" y2="70" stroke="currentColor" stroke-width="1.8" marker-end="url(#m4e1)"/>
<text x="300" y="134" font-size="11" text-anchor="middle" class="t-mute">pass if actual output = expected output</text>
</svg>
<p>Pressman says black-box testing attempts to find errors in these categories:</p>
<div class="cards">
<div class="card2 red"><b>Functions</b>Incorrect or missing functions.</div>
<div class="card2 amber"><b>Interfaces</b>Interface errors.</div>
<div class="card2 blue"><b>Data</b>Errors in data structures or external database access.</div>
<div class="card2 purple"><b>Behaviour</b>Behaviour or performance errors.</div>
<div class="card2 teal"><b>Start and end</b>Initialisation and termination errors.</div>
</div>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Black-box</th><th class="l">White-box</th></tr>
<tr><td class="l">Based on</td><td class="l b">Requirements / specification</td><td class="l p">Internal code structure</td></tr>
<tr><td class="l">Other names</td><td class="l">Behavioural, functional, closed-box</td><td class="l">Glass-box, clear-box, structural</td></tr>
<tr><td class="l">Done by</td><td class="l">Testers</td><td class="l">Developers</td></tr>
<tr><td class="l">Levels</td><td class="l">Mostly integration, validation, system, acceptance</td><td class="l">Mostly unit (component) level</td></tr>
<tr><td class="l">Techniques</td><td class="l">EP, BVA, decision table, state transition, cause-effect, model-based</td><td class="l">Basis path, statement/branch coverage, condition, loop, data-flow testing</td></tr>
<tr><td class="l">Finds</td><td class="l">Missing functions, wrong outputs, interface and behaviour errors</td><td class="l">Logic errors, unreachable code, wrong paths</td></tr>
<tr><td class="l">Cannot find</td><td class="l">Untested internal paths; dead code</td><td class="l">Missing requirements (code that was never written)</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip</p><p>Black-box and white-box are <b>complementary</b>, not alternatives. White-box tests are designed early (at component level); black-box tests are applied in later stages. A complete answer says both are needed and why.</p></div>

<h2>2. Equivalence partitioning (slide 27)</h2>
<div class="box def"><p class="t">Equivalence partitioning</p>
<p>Inputs are divided into groups (partitions, equivalence classes) that are expected to exhibit similar behaviour, so they are likely to be processed the same way. Select <b>one input from each group</b> to design test cases. If one value in a partition is valid, all are valid; if one is invalid, all are invalid. EP reduces the number of test cases from infinite to finite while covering all scenarios.</p></div>
<div class="box formula"><p class="t">How many classes? (Pressman's guidelines)</p>
<div class="tw"><table>
<tr><th class="l">Input condition specifies</th><th>Valid classes</th><th>Invalid classes</th><th class="l">Example</th></tr>
<tr><td class="l">A <b>range</b></td><td>1</td><td>2</td><td class="l">Age 18 to 56: valid 18-56; invalid below 18; above 56</td></tr>
<tr><td class="l">A <b>specific value</b></td><td>1</td><td>2</td><td class="l">PIN length exactly 4: valid = 4; invalid less than 4; more than 4</td></tr>
<tr><td class="l">A <b>member of a set</b></td><td>1</td><td>1</td><td class="l">Mode in {UPI, Card, NetBanking}: valid member; invalid non-member ("Cash")</td></tr>
<tr><td class="l">A <b>Boolean</b></td><td>1</td><td>1</td><td class="l">"Accept terms" ticked (valid) or not (invalid)</td></tr>
</table></div>
<p>Then add classes the specification implies: wrong type (letters, symbols), empty input, too long.</p></div>

<h3>Picture of a range input</h3>
<svg viewBox="0 0 620 120" class="fig" role="img" aria-label="Number line for age: invalid class at most 17 in red, valid class 18 to 56 in green, invalid class at least 57 in red, with a representative test value in each">
<rect x="20" y="40" width="150" height="34" class="s-red f-red" stroke-width="2"/>
<rect x="170" y="40" width="280" height="34" class="s-green f-green" stroke-width="2"/>
<rect x="450" y="40" width="150" height="34" class="s-red f-red" stroke-width="2"/>
<text x="95" y="62" font-size="11" text-anchor="middle" class="t-red" font-weight="600">Invalid I1: age &#8804; 17</text>
<text x="310" y="62" font-size="12" text-anchor="middle" class="t-green" font-weight="600">Valid V1: 18 to 56</text>
<text x="525" y="62" font-size="11" text-anchor="middle" class="t-red" font-weight="600">Invalid I2: age &#8805; 57</text>
<circle cx="95" cy="92" r="5" class="d-red"/><text x="95" y="112" font-size="11" text-anchor="middle" class="t-red">test 10</text>
<circle cx="310" cy="92" r="5" class="d-green"/><text x="310" y="112" font-size="11" text-anchor="middle" class="t-green">test 30</text>
<circle cx="525" cy="92" r="5" class="d-red"/><text x="525" y="112" font-size="11" text-anchor="middle" class="t-red">test 70</text>
<text x="170" y="32" font-size="11" text-anchor="middle" class="t-mute">18</text><text x="450" y="32" font-size="11" text-anchor="middle" class="t-mute">56</text>
</svg>

<h2>3. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides: age field)</p>
<p class="q">A field accepts Age 18 to 56. Identify equivalence classes and test data.</p>
<p class="sol">Solution</p>
<ol><li>Input condition is a range, so 1 valid and 2 invalid classes.</li>
<li>Valid class 18 to 56: pick any value, e.g. 30.</li>
<li>Invalid class 1, at most 17: e.g. 10. Invalid class 2, at least 57: e.g. 70.</li></ol>
<p class="ans">Answer: 3 test cases (30 accept; 10 reject; 70 reject).</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides: 10-digit mobile number)</p>
<p class="q">A field accepts only a 10-digit numeric mobile number. Derive equivalence classes and test cases.</p>
<p class="sol">Solution</p>
<ol><li>Step 1, input conditions: only digits 0 to 9; exactly 10 characters.</li>
<li>Step 2, classes: V1 exactly 10 digits; I1 fewer than 10 digits; I2 more than 10 digits; I3 contains alphabets; I4 contains special characters; I5 empty.</li>
<li>Step 3, one test per class.</li></ol>
<div class="tw"><table>
<tr><th>TC</th><th class="l">Description</th><th class="l">Test data</th><th>Partition</th><th class="l">Expected</th></tr>
<tr><td>TC_01</td><td class="l">Valid 10-digit number</td><td class="l">9876543210</td><td class="g">V1</td><td class="l">Accept</td></tr>
<tr><td>TC_02</td><td class="l">Fewer than 10 digits</td><td class="l">987654321</td><td class="r">I1</td><td class="l">Error message</td></tr>
<tr><td>TC_03</td><td class="l">More than 10 digits</td><td class="l">98765432101</td><td class="r">I2</td><td class="l">Error message</td></tr>
<tr><td>TC_04</td><td class="l">Contains alphabets</td><td class="l">98765abcd1</td><td class="r">I3</td><td class="l">Error message</td></tr>
<tr><td>TC_05</td><td class="l">Contains special characters</td><td class="l">98765@3210</td><td class="r">I4</td><td class="l">Error message</td></tr>
<tr><td>TC_06</td><td class="l">Empty field</td><td class="l">""</td><td class="r">I5</td><td class="l">Error message</td></tr>
</table></div>
<p class="ans">Answer: 1 valid + 5 invalid classes, 6 test cases. (The slide's Step 2 text writes the alphabet example as 98765abcde and the table as 98765abcd1; both belong to I3.)</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides: loan eligibility)</p>
<p class="q">Valid annual income range is ₹2,00,000 to ₹10,00,000. Derive classes and test cases.</p>
<p class="sol">Solution</p>
<ol><li>Valid: 2,00,000 &#8804; income &#8804; 10,00,000. Invalid: income &lt; 2,00,000; income &gt; 10,00,000.</li>
<li>TC_01 income 1,50,000: loan rejected. TC_02 5,00,000: eligible. TC_03 12,00,000: rejected.</li></ol>
<p class="ans">Answer: 3 test cases, one per class.</p></div>

<div class="wex"><p class="lab">Worked example 4 (BAITE103 CAT-2 E2 2025-26, Q4(a))</p>
<p class="q">A bank's personal loan form asks for monthly income. Rules: minimum ₹10,000; maximum ₹2,00,000; below the minimum shows "Income below eligibility criteria"; above the maximum shows "Income exceeds allowed limit for this loan scheme"; only numeric values accepted; alphabets or special symbols show "Invalid income format"; blank shows "Income cannot be empty". Identify and classify the valid and invalid equivalence partitions for Monthly Income. (5 marks)</p>
<p class="sol">Solution</p>
<ol><li>Range condition gives 1 valid + 2 invalid classes; the format rules and the blank rule add 3 more invalid classes.</li>
<li>Write each class with a representative value and the exact message from the specification.</li></ol>
<div class="tw"><table>
<tr><th>Class</th><th class="l">Condition</th><th>Type</th><th class="l">Representative</th><th class="l">Expected output</th></tr>
<tr><td class="g">V1</td><td class="l">Numeric, 10,000 &#8804; income &#8804; 2,00,000</td><td>Valid</td><td class="l">50,000</td><td class="l">Proceed to loan processing and document verification</td></tr>
<tr><td class="r">I1</td><td class="l">Numeric, income &lt; 10,000</td><td>Invalid</td><td class="l">5,000</td><td class="l">"Income below eligibility criteria."</td></tr>
<tr><td class="r">I2</td><td class="l">Numeric, income &gt; 2,00,000</td><td>Invalid</td><td class="l">3,00,000</td><td class="l">"Income exceeds allowed limit for this loan scheme."</td></tr>
<tr><td class="r">I3</td><td class="l">Contains alphabetic characters</td><td>Invalid</td><td class="l">50k / abcde</td><td class="l">"Invalid income format."</td></tr>
<tr><td class="r">I4</td><td class="l">Contains special symbols</td><td>Invalid</td><td class="l">50@00 / #2500</td><td class="l">"Invalid income format."</td></tr>
<tr><td class="r">I5</td><td class="l">Blank</td><td>Invalid</td><td class="l">""</td><td class="l">"Income cannot be empty."</td></tr>
</table></div>
<p class="ans">Answer: 1 valid and 5 invalid partitions, 6 test cases. State any assumption, e.g. a negative value such as -500 falls in I1 (numeric, below 10,000) unless the specification treats "-" as a special symbol.</p></div>

<div class="wex"><p class="lab">Worked example 5 (partitioning the output domain)</p>
<p class="q">A grading function maps marks 0 to 100 to grades: S 90-100, A 80-89, B 70-79, C 60-69, D 50-59, E 40-49, F 0-39. Partition it.</p>
<p class="sol">Solution</p>
<ol><li>Each grade is an output class, so 7 valid input partitions: 95, 85, 75, 65, 55, 45, 20.</li>
<li>Invalid: below 0 (e.g. -5), above 100 (e.g. 105), non-numeric (e.g. "ab"), blank.</li></ol>
<p class="ans">Answer: 7 valid + 4 invalid = 11 test cases. Partitions come from outputs as well as inputs.</p></div>

<div class="wex"><p class="lab">Worked example 6 (two inputs: weak versus strong)</p>
<p class="q">A movie ticket form has Age (child 3-12, adult 13-59, senior 60-100) and Seat type in {Recliner, Gold, Silver}. How many tests do weak and strong normal EP need (valid classes only)?</p>
<p class="sol">Solution</p>
<ol><li>Age has 3 valid classes; seat type has 3 valid classes.</li>
<li>Weak normal EP: cover every class at least once, so tests $= \max(3, 3) = 3$, e.g. (8, Recliner), (30, Gold), (70, Silver).</li>
<li>Strong normal EP: every combination, $3 \times 3 = 9$ tests.</li></ol>
<p class="ans">Answer: 3 (weak) and 9 (strong). Add invalid classes (age 2, age 101, seat "Balcony") for robustness.</p></div>

<div class="box note"><p class="t">Beyond the slides: weak and strong EP</p><p>With several inputs: <b>weak</b> EP covers each class of each input at least once (number of tests = the largest number of classes of any one input); <b>strong</b> EP tests the Cartesian product of classes. Use strong only when inputs interact.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Testing several values from the same class (30, 31, 32): they add nothing.</li>
<li>Combining two invalid inputs in one test: if it fails you cannot tell which caused it. One invalid class per test.</li>
<li>Forgetting the type and empty classes (alphabets, symbols, blank). In the CAT question they were half the partitions.</li>
<li>Writing "I1: income &lt;= 10,000". The boundary 10,000 is valid here; read whether limits are inclusive.</li></ul></div>

<details class="ans"><summary>Try it: a username must be 5 to 15 characters, letters and digits only, starting with a letter</summary>
<p>V1: 5-15 chars, alphanumeric, starts with a letter ("anamol26"). I1: fewer than 5 ("ab1"). I2: more than 15 ("abcdefghijklmnop1"). I3: starts with a digit ("26anamol"). I4: contains a special character ("ana_mol"). I5: empty. I6: contains a space ("ana mol"). Total 7 tests.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Black-box testing also called</div><div class="bk">Behavioural, functional, closed-box testing.</div></div>
<div class="flip"><div class="fr">Five error categories black-box finds</div><div class="bk">Incorrect/missing functions; interface; data structure/database; behaviour/performance; initialisation/termination.</div></div>
<div class="flip"><div class="fr">Range input gives</div><div class="bk">1 valid and 2 invalid classes.</div></div>
<div class="flip"><div class="fr">Member of a set gives</div><div class="bk">1 valid and 1 invalid class.</div></div>
<div class="flip"><div class="fr">Boolean input gives</div><div class="bk">1 valid and 1 invalid class.</div></div>
<div class="flip"><div class="fr">Specific value gives</div><div class="bk">1 valid and 2 invalid classes.</div></div>
<div class="flip"><div class="fr">Mobile number classes (slide)</div><div class="bk">V1 10 digits; I1 fewer; I2 more; I3 alphabets; I4 special chars; I5 empty.</div></div>
<div class="flip"><div class="fr">Weak vs strong EP</div><div class="bk">Weak: each class once (max of class counts). Strong: Cartesian product.</div></div>
</div>
`,
  quiz: [
    {q: "Black-box testing is also known as", o: ["glass-box testing", "structural testing", "behavioural or functional testing", "basis path testing"], a: 2, w: "Slide 26: behavioural, functional or closed-box testing."},
    {q: "According to the slides, black-box testing is performed by", o: ["developers", "software testers", "compilers", "database administrators"], a: 1, w: "Slide 26."},
    {q: "Which error category is black-box testing designed to find?", o: ["Unreachable code", "Incorrect or missing functions", "Unused variables", "Wrong loop counters inside the code"], a: 1, w: "Black-box targets functional, interface, data, behaviour and initialisation/termination errors."},
    {q: "An input specifies a range. EP gives", o: ["1 valid, 1 invalid", "1 valid, 2 invalid", "2 valid, 1 invalid", "3 valid"], a: 1, w: "Below the range, in the range, above the range."},
    {q: "An input must be a member of {Red, Green, Blue}. EP gives", o: ["1 valid, 1 invalid", "3 valid, 3 invalid", "1 valid, 2 invalid", "2 valid, 2 invalid"], a: 0, w: "Pressman: member of a set gives one valid and one invalid class."},
    {q: "For the slide's 10-digit mobile field, how many invalid classes are listed?", o: ["2", "3", "5", "6"], a: 2, w: "I1 fewer digits, I2 more digits, I3 alphabets, I4 special characters, I5 empty."},
    {q: "Which test data belongs to class I3 (contains alphabets) for the mobile field?", o: ["9876543210", "98765abcd1", "98765@3210", "987654321"], a: 1, w: "It has letters."},
    {q: "In the CAT-2 loan question, the value '50@00' belongs to", o: ["V1", "I1 below minimum", "I4 special symbols", "I5 blank"], a: 2, w: "It contains a special symbol, so 'Invalid income format'."},
    {q: "In the CAT-2 loan question, ₹10,000 is", o: ["invalid (below minimum)", "valid (minimum is inclusive)", "invalid format", "blank"], a: 1, w: "The minimum required is ₹10,000, so 10,000 itself is accepted."},
    {q: "Why pick only one value per equivalence class?", o: ["Because testers are lazy", "All values in a class are expected to behave the same, so more add no new information", "Because the compiler requires it", "To avoid boundary values"], a: 1, w: "That is the equivalence assumption."},
    {q: "Two inputs with 4 and 3 valid classes. Weak normal EP needs how many tests?", o: ["3", "4", "7", "12"], a: 1, w: "Weak EP covers every class at least once: max(4,3) = 4."},
    {q: "Same inputs: strong normal EP needs", o: ["4", "7", "12", "64"], a: 2, w: "Cartesian product 4 x 3 = 12."},
    {q: "Spot the error: 'One test case can combine two invalid inputs to save time.'", o: ["Correct", "Wrong: if it fails you cannot tell which invalid input caused the failure", "Wrong: invalid classes are never tested", "Wrong: EP has no invalid classes"], a: 1, w: "Test one invalid class at a time."},
    {q: "Which is a white-box technique, not black-box?", o: ["Equivalence partitioning", "Decision table", "Basis path testing", "State transition testing"], a: 2, w: "Basis path testing needs the code's flow graph."}
  ],
  exam: [
    {q: "BAITE103 CAT-2 E2 2025-26 Q4(a): For the personal loan application (monthly income min ₹10,000, max ₹2,00,000, numeric only, alphabetic or special symbols give 'Invalid income format', blank gives 'Income cannot be empty'), identify and classify the valid and invalid equivalence partitions for Monthly Income. (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th>Class</th><th class="l">Condition</th><th>Type</th><th class="l">Example</th><th class="l">Expected</th></tr>
<tr><td>V1</td><td class="l">Numeric, 10,000 to 2,00,000 inclusive</td><td>Valid</td><td class="l">50,000</td><td class="l">Proceed to loan processing</td></tr>
<tr><td>I1</td><td class="l">Numeric, below 10,000</td><td>Invalid</td><td class="l">5,000</td><td class="l">Income below eligibility criteria</td></tr>
<tr><td>I2</td><td class="l">Numeric, above 2,00,000</td><td>Invalid</td><td class="l">3,00,000</td><td class="l">Income exceeds allowed limit for this loan scheme</td></tr>
<tr><td>I3</td><td class="l">Alphabetic characters</td><td>Invalid</td><td class="l">abcde</td><td class="l">Invalid income format</td></tr>
<tr><td>I4</td><td class="l">Special symbols</td><td>Invalid</td><td class="l">50@00</td><td class="l">Invalid income format</td></tr>
<tr><td>I5</td><td class="l">Blank</td><td>Invalid</td><td class="l">(empty)</td><td class="l">Income cannot be empty</td></tr></table></div>
<p>Marking: 1 mark valid class, 3 marks for the invalid classes with reasons, 1 mark for representatives/expected outputs. Total 1 valid + 5 invalid = 6 test cases.</p>`},
    {q: "What is black-box testing? What categories of errors does it find? Compare black-box and white-box testing. (10 marks)", m: 10, ans: String.raw`<p><b>Definition (2):</b> testing functionality without knowledge of internal code, implementation or paths; inputs given and outputs compared with expected results from the specification. Also behavioural/functional/closed-box testing; done by testers.</p>
<p><b>Error categories (3):</b> incorrect or missing functions; interface errors; errors in data structures or external database access; behaviour or performance errors; initialisation and termination errors.</p>
<p><b>Comparison (5):</b> basis (spec vs code); who (testers vs developers); level (later stages vs unit level); techniques (EP, BVA, decision tables, state transition vs basis path, coverage, loop testing); strengths (finds missing functions vs logic/path errors); limitation (cannot reach untested internal paths vs cannot detect missing requirements). Both are complementary.</p>`},
    {q: "Explain equivalence partitioning with the guidelines for defining equivalence classes. Apply it to a field that accepts a PIN of exactly 6 digits. (8 marks)", m: 8, ans: String.raw`<p><b>EP (2):</b> divide the input domain into classes expected to be processed the same way; one test per class; reduces infinite inputs to a finite set.</p>
<p><b>Guidelines (2):</b> range: 1 valid, 2 invalid; specific value: 1 valid, 2 invalid; member of a set: 1 valid, 1 invalid; Boolean: 1 valid, 1 invalid.</p>
<p><b>PIN (4):</b> "exactly 6" is a specific value for length plus a digits-only condition.</p>
<div class="tw"><table><tr><th>Class</th><th class="l">Condition</th><th class="l">Data</th><th class="l">Expected</th></tr>
<tr><td>V1</td><td class="l">6 digits</td><td class="l">482915</td><td class="l">Accepted</td></tr>
<tr><td>I1</td><td class="l">Fewer than 6 digits</td><td class="l">4829</td><td class="l">Error</td></tr>
<tr><td>I2</td><td class="l">More than 6 digits</td><td class="l">48291577</td><td class="l">Error</td></tr>
<tr><td>I3</td><td class="l">Non-digit characters</td><td class="l">48a91#</td><td class="l">Error</td></tr>
<tr><td>I4</td><td class="l">Empty</td><td class="l">(blank)</td><td class="l">Error</td></tr></table></div>`},
    {q: "A railway concession module accepts passenger age 0 to 120 and gives: child (5 to 11) half fare, senior (60 and above) 40% off, others full fare; below 5 travel free. Identify equivalence classes using both input and output domains and give test cases. (6 marks)", m: 6, ans: String.raw`<p>Output-based valid classes: V1 free 0 to 4 (test 2); V2 half fare 5 to 11 (test 8); V3 full fare 12 to 59 (test 30); V4 senior 60 to 120 (test 75).</p>
<p>Invalid: I1 below 0 (test -3); I2 above 120 (test 130); I3 non-numeric ("ten"); I4 blank.</p>
<p>Total 8 test cases, each with expected fare category. Note: the free class (0 to 4) comes from the output rule even though the input range is 0 to 120: partitions follow every distinct behaviour.</p>`},
    {q: "Differentiate weak and strong equivalence class testing with an example of two input variables. (5 marks)", m: 5, ans: String.raw`<p>Variables: x in [1, 10] split as valid classes A1 = 1-5 and A2 = 6-10 (two behaviours); y in {M, F, O} gives B1 = M, B2 = F, B3 = O.</p>
<p><b>Weak normal:</b> each class at least once; tests $= \max(2, 3) = 3$: (3, M), (8, F), (3, O).</p>
<p><b>Strong normal:</b> Cartesian product $2 \times 3 = 6$ tests: (3,M), (3,F), (3,O), (8,M), (8,F), (8,O).</p>
<p>Weak is cheaper and assumes single faults; strong catches faults that occur only for particular combinations. Robust variants add the invalid classes (x = 0, x = 11, y = "X").</p>`},
    {q: "Write test cases in the slide format (TC ID, description, test data, partition, expected result, status) for the 10-digit mobile number field using equivalence partitioning. (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th>TC ID</th><th class="l">Description</th><th class="l">Test data</th><th>Partition</th><th class="l">Expected</th><th>Status</th></tr>
<tr><td>TC_01</td><td class="l">Valid 10-digit number</td><td class="l">9876543210</td><td>V1</td><td class="l">Accept mobile number</td><td>Pass</td></tr>
<tr><td>TC_02</td><td class="l">Less than 10 digits</td><td class="l">987654321</td><td>I1</td><td class="l">Display error message</td><td>Pass</td></tr>
<tr><td>TC_03</td><td class="l">More than 10 digits</td><td class="l">98765432101</td><td>I2</td><td class="l">Display error message</td><td>Pass</td></tr>
<tr><td>TC_04</td><td class="l">Contains alphabets</td><td class="l">98765abcd1</td><td>I3</td><td class="l">Display error message</td><td>Pass</td></tr>
<tr><td>TC_05</td><td class="l">Contains special characters</td><td class="l">98765@3210</td><td>I4</td><td class="l">Display error message</td><td>Pass</td></tr>
<tr><td>TC_06</td><td class="l">Empty field</td><td class="l">""</td><td>I5</td><td class="l">Display error message</td><td>Pass</td></tr></table></div>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-6',
  mod: 4,
  title: 'Boundary value analysis (BVA) with EP: test-case tables',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Programs fail most often at the <b>edges</b>: <code>&lt;</code> written instead of <code>&lt;=</code>, a loop that runs once too many, the 100th entry of a 100-entry table. <b>Boundary value analysis</b> tests exactly those edges, and it is the second half of the BAITE103 CAT-2 E2 loan question. Use the generator below to make and check BVA tables for any range.</p>

<h2>1. The idea (slide 32)</h2>
<div class="box def"><p class="t">Boundary value analysis</p>
<p>The behaviour at the edge of each equivalence partition is more likely to be incorrect than the behaviour within it, so boundaries are where testing is likely to yield defects. Every partition has a minimum and maximum value: its <b>boundary values</b>. A boundary of a valid partition is a <b>valid boundary value</b>; a boundary of an invalid partition is an <b>invalid boundary value</b>. For each boundary, test <b>&#177;1 in the least significant digit</b> on either side.</p></div>
<div class="box formula"><p class="t">Slide method for a range [min, max]</p>
<p>$$\underbrace{\min-1}_{\text{invalid}},\quad \underbrace{\min,\ \min+1,\ \max-1,\ \max}_{\text{valid}},\quad \underbrace{\max+1}_{\text{invalid}}$$</p>
<p>Six test cases per range input (here "1" means one step of the least significant digit: 1 for integers, 0.01 for rupees and paise, 0.1 for one-decimal temperatures).</p></div>
<svg viewBox="0 0 640 130" class="fig" role="img" aria-label="Number line for age 18 to 56 with BVA points 17 invalid, 18, 19, 55, 56 valid and 57 invalid">
<line x1="20" y1="60" x2="620" y2="60" stroke="currentColor" stroke-width="1.5"/>
<rect x="130" y="45" width="380" height="30" class="s-green f-green" stroke-width="1.5"/>
<text x="320" y="40" font-size="12" text-anchor="middle" class="t-green" font-weight="600">valid partition 18 to 56</text>
<circle cx="100" cy="60" r="7" class="d-red"/><text x="100" y="98" font-size="12" text-anchor="middle" class="t-red" font-weight="600">17</text><text x="100" y="116" font-size="10" text-anchor="middle" class="t-red">min-1</text>
<circle cx="130" cy="60" r="7" class="d-green"/><text x="130" y="98" font-size="12" text-anchor="middle" class="t-green" font-weight="600">18</text><text x="138" y="116" font-size="10" text-anchor="middle" class="t-green">min</text>
<circle cx="160" cy="60" r="7" class="d-green"/><text x="165" y="98" font-size="12" text-anchor="middle" class="t-green" font-weight="600">19</text><text x="172" y="116" font-size="10" text-anchor="middle" class="t-green">min+1</text>
<circle cx="480" cy="60" r="7" class="d-green"/><text x="475" y="98" font-size="12" text-anchor="middle" class="t-green" font-weight="600">55</text><text x="468" y="116" font-size="10" text-anchor="middle" class="t-green">max-1</text>
<circle cx="510" cy="60" r="7" class="d-green"/><text x="510" y="98" font-size="12" text-anchor="middle" class="t-green" font-weight="600">56</text><text x="505" y="116" font-size="10" text-anchor="middle" class="t-green">max</text>
<circle cx="540" cy="60" r="7" class="d-red"/><text x="540" y="98" font-size="12" text-anchor="middle" class="t-red" font-weight="600">57</text><text x="545" y="116" font-size="10" text-anchor="middle" class="t-red">max+1</text>
<circle cx="320" cy="60" r="5" class="d-gray"/><text x="320" y="98" font-size="11" text-anchor="middle" class="t-mute">(37 nominal, optional)</text>
</svg>

<h3>Pressman's four BVA guidelines</h3>
<ol><li>Range bounded by $a$ and $b$: test $a$, $b$, and values just above and just below $a$ and $b$.</li>
<li>A number of values (e.g. 1 to 255 records): test the minimum and maximum numbers, and values just above and below them.</li>
<li>Apply 1 and 2 to <b>output conditions</b> too (e.g. produce a report with the maximum and minimum allowable table entries).</li>
<li>If internal data structures have prescribed boundaries (a table of 100 entries), design a test that exercises the structure at its boundary.</li></ol>

<h3>BVA families (for several variables)</h3>
<div class="tw"><table>
<tr><th class="l">Variant</th><th class="l">Values per variable</th><th>Tests for $n$ variables</th><th>$n = 2$</th></tr>
<tr><td class="l">Normal BVA (single-fault, with nominal)</td><td class="l">min, min+, nom, max-, max</td><td>$4n+1$</td><td>9</td></tr>
<tr><td class="l">Robustness testing</td><td class="l">adds min-1, max+1</td><td>$6n+1$</td><td>13</td></tr>
<tr><td class="l">Worst-case (multiple-fault)</td><td class="l">all 5 combined</td><td>$5^n$</td><td>25</td></tr>
<tr><td class="l">Robust worst-case</td><td class="l">all 7 combined</td><td>$7^n$</td><td>49</td></tr>
</table></div>
<p>Normal BVA keeps every variable but one at its nominal (middle) value and moves that one through its boundary values. Your slides' six-value method is robustness testing for one variable without the nominal.</p>

<h2>2. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides: age 18 to 56)</p>
<p class="q">Design BVA test cases for an Age field that accepts 18 to 56.</p>
<p class="sol">Solution</p>
<ol><li>Minimum boundary 18, maximum 56.</li>
<li>Valid inputs: 18, 19, 55, 56. Invalid: 17, 57.</li></ol>
<div class="tw"><table>
<tr><th>TC</th><th class="l">Description</th><th>Age</th><th class="l">Pre-condition</th><th class="l">Expected</th><th class="l">Comment</th></tr>
<tr><td>TC_01</td><td class="l">Below minimum boundary</td><td class="r">17</td><td class="l">Age must be 18-56</td><td class="l">Reject input</td><td class="l">min-1</td></tr>
<tr><td>TC_02</td><td class="l">Minimum boundary</td><td class="g">18</td><td class="l">same</td><td class="l">Accept input</td><td class="l">min</td></tr>
<tr><td>TC_03</td><td class="l">Just above minimum</td><td class="g">19</td><td class="l">same</td><td class="l">Accept input</td><td class="l">min+1</td></tr>
<tr><td>TC_04</td><td class="l">Just below maximum</td><td class="g">55</td><td class="l">same</td><td class="l">Accept input</td><td class="l">max-1</td></tr>
<tr><td>TC_05</td><td class="l">Maximum boundary</td><td class="g">56</td><td class="l">same</td><td class="l">Accept input</td><td class="l">max</td></tr>
<tr><td>TC_06</td><td class="l">Above maximum boundary</td><td class="r">57</td><td class="l">same</td><td class="l">Reject input</td><td class="l">max+1</td></tr>
</table></div>
<p class="ans">Answer: 17 R, 18 A, 19 A, 55 A, 56 A, 57 R.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides: password length 6 to 10)</p>
<p class="q">A password must be 6 to 10 characters. Give EP and BVA test cases.</p>
<p class="sol">Solution</p>
<ol><li>EP classes: EC1 0 to 5 characters (invalid), EC2 6 to 10 (valid), EC3 11 or more (invalid). EP tests: 4 chars reject, 8 accept, 12 reject.</li>
<li>BVA: min-1 = 5 reject; 6, 7, 9, 10 accept; max+1 = 11 reject.</li></ol>
<p class="ans">Answer: EP 3 tests (4, 8, 12); BVA 6 tests (5, 6, 7, 9, 10, 11).</p></div>
<div class="box danger"><p class="t">Slide check</p>
<p>Slide 35 introduces "a text field (Name) which accepts the length between <b>6-12</b> characters", but the tables on slides 36 and 37 use a <b>password of 6-10</b> characters. The tables are consistent with 6-10, so they are correct for 6-10 (EC3 is better written as "11 or more" rather than "11-14", since no upper limit is given). If the field really were 6-12, BVA would be 5, 6, 7, 11, 12, 13, and a 12-character input would be <b>valid</b>, not rejected. In an exam, state the range you use.</p></div>

<div class="wex"><p class="lab">Worked example 3 (BAITE103 CAT-2 E2 2025-26, Q4(b))</p>
<p class="q">For the loan form (monthly income ₹10,000 to ₹2,00,000, numeric only, blank not allowed), determine the boundary test values and design test cases with inputs and expected outputs. (5 marks)</p>
<p class="sol">Solution</p>
<ol><li>Lower boundary 10,000: test 9,999 (invalid), 10,000 and 10,001 (valid).</li>
<li>Upper boundary 2,00,000: test 1,99,999 and 2,00,000 (valid), 2,00,001 (invalid).</li>
<li>Add the format and blank cases from the EP part so the table is complete.</li></ol>
<div class="tw"><table>
<tr><th>TC</th><th class="l">Description</th><th class="l">Income</th><th class="l">Expected output</th></tr>
<tr><td>TC_01</td><td class="l">Just below minimum</td><td class="l r">9,999</td><td class="l">"Income below eligibility criteria."</td></tr>
<tr><td>TC_02</td><td class="l">Minimum</td><td class="l g">10,000</td><td class="l">Accepted; proceed to loan processing</td></tr>
<tr><td>TC_03</td><td class="l">Just above minimum</td><td class="l g">10,001</td><td class="l">Accepted</td></tr>
<tr><td>TC_04</td><td class="l">Just below maximum</td><td class="l g">1,99,999</td><td class="l">Accepted</td></tr>
<tr><td>TC_05</td><td class="l">Maximum</td><td class="l g">2,00,000</td><td class="l">Accepted</td></tr>
<tr><td>TC_06</td><td class="l">Just above maximum</td><td class="l r">2,00,001</td><td class="l">"Income exceeds allowed limit for this loan scheme."</td></tr>
<tr><td>TC_07</td><td class="l">Alphabetic</td><td class="l r">abc</td><td class="l">"Invalid income format."</td></tr>
<tr><td>TC_08</td><td class="l">Special symbol</td><td class="l r">10,000#</td><td class="l">"Invalid income format."</td></tr>
<tr><td>TC_09</td><td class="l">Blank</td><td class="l r">(empty)</td><td class="l">"Income cannot be empty."</td></tr>
</table></div>
<p class="ans">Answer: boundary values 9,999, 10,000, 10,001, 1,99,999, 2,00,000, 2,00,001 (six BVA cases), plus three format cases. If income may have paise, the step is 0.01: 9,999.99 and 2,00,000.01.</p></div>

<div class="wex"><p class="lab">Worked example 4 (two variables, normal BVA $4n+1$)</p>
<p class="q">A function takes day $d \in [1, 31]$ and month $m \in [1, 12]$. Give normal BVA tests.</p>
<p class="sol">Solution</p>
<ol><li>$n = 2$, so $4n + 1 = 9$ tests.</li>
<li>Nominals: $d = 16$, $m = 6$ (any middle value).</li>
<li>Vary $d$ with $m = 6$: (1,6), (2,6), (30,6), (31,6).</li>
<li>Vary $m$ with $d = 16$: (16,1), (16,2), (16,11), (16,12).</li>
<li>All nominal: (16,6).</li></ol>
<p class="ans">Answer: 9 tests. Robustness adds (0,6), (32,6), (16,0), (16,13): $6n+1 = 13$. Worst-case would need $5^2 = 25$.</p></div>

<div class="wex"><p class="lab">Worked example 5 (non-integer step)</p>
<p class="q">A fever monitor raises an alarm unless body temperature is in 36.0 to 37.5 °C (one decimal place). Give BVA values.</p>
<p class="sol">Solution</p>
<ol><li>Least significant digit is 0.1, so step = 0.1.</li>
<li>Values: 35.9 (alarm), 36.0, 36.1, 37.4, 37.5 (no alarm), 37.6 (alarm).</li></ol>
<p class="ans">Answer: 35.9, 36.0, 36.1, 37.4, 37.5, 37.6.</p></div>

<div class="wex"><p class="lab">Worked example 6 (data-structure and output boundaries)</p>
<p class="q">A class-attendance table holds at most 70 students; the report prints 1 to 3 pages. Apply guidelines 3 and 4.</p>
<p class="sol">Solution</p>
<ol><li>Data structure: add 0, 1, 69, 70 students (valid) and try to add the 71st (must be refused cleanly).</li>
<li>Output: produce reports of exactly 1 page and exactly 3 pages; try data that would need a 4th page and check the behaviour specified.</li></ol>
<p class="ans">Answer: boundaries apply to tables and outputs, not only to typed inputs.</p></div>

<div class="tool"><p class="tt">BVA and EP test-case generator <span>enter a range; practice mode checks your answer</span></p>
<div class="row"><label>Field <input data-x="name" value="Age" size="10"></label><label>min <input data-x="min" value="18" size="7"></label><label>max <input data-x="max" value="56" size="7"></label><label>step <input data-x="step" value="1" size="5"></label><label>variables n <input data-x="n" value="1" size="3"></label></div>
<div class="row"><button type="button" class="btn p" data-x="go">Generate tables</button><button type="button" class="btn" data-x="new">New practice range</button></div>
<div class="row"><input data-x="ans" placeholder="type your 6 BVA values, comma separated" size="40"><button type="button" class="btn" data-x="chk">Check</button></div>
<div class="out" data-x="out">Tables appear here.</div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Giving only min and max (2 values). The slides expect 6: min-1, min, min+1, max-1, max, max+1.</li>
<li>Using the wrong step: for ₹ with paise the neighbours of 10,000 are 9,999.99 and 10,000.01.</li>
<li>Misreading inclusive/exclusive limits: "less than 10,000 is rejected" means 10,000 is valid.</li>
<li>Forgetting to write the expected output (message) for each case: half the marks in a test-case table.</li></ul></div>
<div class="box tip"><p class="t">Exam tip: EP + BVA in one 10-mark answer</p><p>(1) list partitions with V/I labels; (2) one EP test per partition; (3) six BVA values per range; (4) a single table with ID, description, data, expected output. That is exactly how Q4 of the CAT-2 E2 paper splits (5 + 5).</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Why BVA?</div><div class="bk">Behaviour at partition edges is more likely to be wrong than inside the partition.</div></div>
<div class="flip"><div class="fr">Slide's six values</div><div class="bk">min-1, min, min+1, max-1, max, max+1.</div></div>
<div class="flip"><div class="fr">Age 18-56 BVA</div><div class="bk">17, 18, 19, 55, 56, 57.</div></div>
<div class="flip"><div class="fr">Password 6-10 BVA</div><div class="bk">5, 6, 7, 9, 10, 11.</div></div>
<div class="flip"><div class="fr">Loan income 10,000-2,00,000 BVA</div><div class="bk">9,999; 10,000; 10,001; 1,99,999; 2,00,000; 2,00,001.</div></div>
<div class="flip"><div class="fr">Normal BVA count</div><div class="bk">$4n+1$ (single-fault, one variable varied at a time).</div></div>
<div class="flip"><div class="fr">Robustness count</div><div class="bk">$6n+1$.</div></div>
<div class="flip"><div class="fr">Worst-case count</div><div class="bk">$5^n$; robust worst-case $7^n$.</div></div>
</div>
`,
  quiz: [
    {q: "A field accepts 1 to 100. The slide-method BVA values are", o: ["1, 100", "0, 1, 2, 99, 100, 101", "1, 50, 100", "0, 50, 101"], a: 1, w: "min-1, min, min+1, max-1, max, max+1."},
    {q: "Why does BVA work?", o: ["Errors are spread evenly", "More errors occur at the edges of input classes than in the centre", "Boundaries are easy to type", "It replaces equivalence partitioning"], a: 1, w: "Pressman: a greater number of errors occurs at the boundaries."},
    {q: "In the slide example (age 18-56), which value is an invalid boundary value?", o: ["18", "19", "56", "57"], a: 3, w: "57 = max+1, outside the valid partition."},
    {q: "Password length 6-10. Which length should be rejected?", o: ["6", "9", "10", "11"], a: 3, w: "11 = max+1."},
    {q: "Loan income valid range ₹10,000 to ₹2,00,000 (whole rupees). The value just above the maximum is", o: ["2,00,000", "2,00,001", "2,10,000", "1,99,999"], a: 1, w: "One step of the least significant digit above the boundary."},
    {q: "A temperature field accepts 36.0 to 37.5 with one decimal. min-1 step is", o: ["35", "35.0", "35.9", "36.1"], a: 2, w: "The least significant digit is 0.1."},
    {q: "Normal BVA for 3 variables needs how many tests?", o: ["9", "13", "15", "125"], a: 1, w: "4n + 1 = 13."},
    {q: "Robustness testing for 2 variables needs", o: ["9", "13", "25", "49"], a: 1, w: "6n + 1 = 13."},
    {q: "Worst-case BVA for 2 variables needs", o: ["9", "13", "25", "49"], a: 2, w: "5^2 = 25 combinations."},
    {q: "Pressman's BVA guideline 3 says to apply boundary analysis also to", o: ["comments", "output conditions", "compiler flags", "only Boolean inputs"], a: 1, w: "E.g. reports with maximum and minimum table entries."},
    {q: "A table holds at most 100 entries. A BVA test for the data structure is", o: ["insert 50 entries", "insert 100 entries and attempt the 101st", "insert 1 entry only", "delete the table"], a: 1, w: "Guideline 4: exercise the structure at its boundary."},
    {q: "Slide 35 says a Name field is 6-12 characters, but the tables use 6-10. For a true 6-12 field, the BVA set is", o: ["5, 6, 7, 9, 10, 11", "5, 6, 7, 11, 12, 13", "6, 12", "4, 8, 12"], a: 1, w: "min-1, min, min+1, max-1, max, max+1 with min 6 and max 12."},
    {q: "BVA is best described as a technique that", o: ["replaces EP", "complements EP by choosing values at the edges of each class", "is white-box", "only tests invalid input"], a: 1, w: "Pressman: BVA complements equivalence partitioning."},
    {q: "Spot the error: 'For range 10,000 to 2,00,000, the valid boundary values are 9,999 and 2,00,001.'", o: ["Correct", "Wrong: those are invalid boundary values; the valid ones are 10,000 and 2,00,000 (and their inner neighbours)", "Wrong: there are no valid boundaries", "Wrong: BVA only uses the midpoint"], a: 1, w: "Boundaries of invalid partitions are invalid boundary values."}
  ],
  exam: [
    {q: "BAITE103 CAT-2 E2 2025-26 Q4(b): For the loan application (monthly income ₹10,000 to ₹2,00,000; numeric only; blank not allowed), determine the boundary test values for income and design test cases with input values and expected outputs. (5 marks)", m: 5, ans: String.raw`<p>Boundaries: lower 10,000, upper 2,00,000; step ₹1.</p>
<div class="tw"><table><tr><th>TC</th><th class="l">Input</th><th class="l">Type</th><th class="l">Expected output</th></tr>
<tr><td>1</td><td class="l">9,999</td><td class="l">min-1 (invalid)</td><td class="l">Income below eligibility criteria</td></tr>
<tr><td>2</td><td class="l">10,000</td><td class="l">min (valid)</td><td class="l">Accepted, proceed to loan processing</td></tr>
<tr><td>3</td><td class="l">10,001</td><td class="l">min+1</td><td class="l">Accepted</td></tr>
<tr><td>4</td><td class="l">1,99,999</td><td class="l">max-1</td><td class="l">Accepted</td></tr>
<tr><td>5</td><td class="l">2,00,000</td><td class="l">max</td><td class="l">Accepted</td></tr>
<tr><td>6</td><td class="l">2,00,001</td><td class="l">max+1 (invalid)</td><td class="l">Income exceeds allowed limit for this loan scheme</td></tr>
<tr><td>7</td><td class="l">ab12</td><td class="l">format</td><td class="l">Invalid income format</td></tr>
<tr><td>8</td><td class="l">(blank)</td><td class="l">empty</td><td class="l">Income cannot be empty</td></tr></table></div>
<p>Marking: 2 boundary values identified, 3 test-case table with expected outputs.</p>`},
    {q: "Explain boundary value analysis with Pressman's guidelines. How does it complement equivalence partitioning? (6 marks)", m: 6, ans: String.raw`<p><b>BVA (2):</b> a black-box technique that selects test cases at the edges of equivalence classes, since more errors occur at boundaries (off-by-one, wrong relational operators). Derives tests from the output domain too.</p>
<p><b>Guidelines (3):</b> (1) range a to b: test a, b and just above and below each; (2) a number of values: test min and max numbers and just above/below; (3) apply (1) and (2) to outputs; (4) test internal data structures at their prescribed limits.</p>
<p><b>Complement (1):</b> EP picks any one value inside a class; BVA picks its edges. Together: one EP value per class plus six boundary values per range.</p>`},
    {q: "An online exam registration accepts age 17 to 25 and a percentage in 12th of 60.00 to 100.00 (two decimals). Design EP and BVA test cases for both fields. (10 marks)", m: 10, ans: String.raw`<p><b>Age EP:</b> V 17-25 (20); I below 17 (15); I above 25 (30); I non-numeric ("abc"); I blank.</p>
<p><b>Age BVA:</b> 16 reject, 17, 18, 24, 25 accept, 26 reject.</p>
<p><b>Percentage EP:</b> V 60.00-100.00 (75.50); I below 60.00 (45.00); I above 100.00 (101.00); I non-numeric; I blank.</p>
<p><b>Percentage BVA (step 0.01):</b> 59.99 reject, 60.00, 60.01, 99.99, 100.00 accept, 100.01 reject.</p>
<p><b>Combined table:</b> while testing one field's boundary, keep the other at a valid nominal value (age 20, percentage 75.50) so each failure has one cause. Total: 5 + 5 EP and 6 + 6 BVA = 22 cases (EP and BVA may share the valid nominal case).</p>`},
    {q: "State the number of test cases for normal BVA, robustness, worst-case and robust worst-case testing for n variables. List the normal BVA test cases for a function f(x, y) with x in [1, 50] and y in [10, 20]. (6 marks)", m: 6, ans: String.raw`<p>Counts: normal $4n+1$; robustness $6n+1$; worst-case $5^n$; robust worst-case $7^n$. For $n = 2$: 9, 13, 25, 49.</p>
<p>Nominals $x = 25$, $y = 15$. Normal BVA tests (9): (1,15), (2,15), (49,15), (50,15), (25,10), (25,11), (25,19), (25,20), (25,15).</p>
<p>Robustness adds (0,15), (51,15), (25,9), (25,21).</p>`},
    {q: "Your slides introduce a field of 6-12 characters but then tabulate a password of 6-10 characters, with a 12-character password marked as rejected. Identify the inconsistency and give the correct EP and BVA test data for a 6-12 character field. (5 marks)", m: 5, ans: String.raw`<p>Inconsistency: the tables (EC2 6-10 valid, EC3 11-14 invalid, TC_03 12 characters rejected, BVA 5, 6, 7, 9, 10, 11) are correct only for a 6-10 field. For the stated 6-12 field, 12 characters is <b>valid</b>, and EC3 should be "13 or more" (no upper limit given).</p>
<p><b>EP (6-12):</b> EC1 0-5 invalid (test 4); EC2 6-12 valid (test 9); EC3 13+ invalid (test 15).</p>
<p><b>BVA (6-12):</b> 5 reject; 6, 7, 11, 12 accept; 13 reject.</p>`},
    {q: "Why are boundary values a frequent source of defects? Illustrate with a code fragment and the BVA test that exposes the defect. (4 marks)", m: 4, ans: String.raw`<p>Developers often use the wrong relational operator or loop limit (off-by-one). Example:</p>
<pre><code>if (age &gt; 18 &amp;&amp; age &lt;= 56) accept();   /* spec: 18 to 56 inclusive */</code></pre>
<p>EP tests (30, 10, 70) all pass, but the BVA test age = 18 is wrongly rejected (expected accept). Only the boundary value reveals that <code>&gt;</code> should be <code>&gt;=</code>.</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var out = g('out');
    function dec(s) { var t = String(s).split('.'); return t.length > 1 ? t[1].length : 0; }
    function fmt(v, d) { return Number(v).toFixed(d); }
    function vals() {
      var mn = parseFloat(g('min').value), mx = parseFloat(g('max').value), st = parseFloat(g('step').value) || 1;
      var d = Math.max(dec(g('step').value), dec(g('min').value), dec(g('max').value));
      return {mn: mn, mx: mx, st: st, d: d};
    }
    function bva(v) {
      return [[v.mn - v.st, 'min-1', 0], [v.mn, 'min', 1], [v.mn + v.st, 'min+1', 1], [v.mx - v.st, 'max-1', 1], [v.mx, 'max', 1], [v.mx + v.st, 'max+1', 0]].map(function (r) { return [fmt(r[0], v.d), r[1], r[2]]; });
    }
    g('go').addEventListener('click', function () {
      var v = vals(), nm = g('name').value || 'Input', n = parseInt(g('n').value, 10) || 1;
      if (isNaN(v.mn) || isNaN(v.mx) || v.mn >= v.mx) { out.innerHTML = '<p>Enter numbers with min below max.</p>'; return; }
      var mid = fmt(Math.round(((v.mn + v.mx) / 2) / v.st) * v.st, v.d);
      var h = '<p><b>Equivalence classes for ' + nm + '</b></p><div class="tw"><table><tr><th>Class</th><th class="l">Condition</th><th>Test value</th><th class="l">Expected</th></tr>' +
        '<tr><td class="g">V1</td><td class="l">' + fmt(v.mn, v.d) + ' to ' + fmt(v.mx, v.d) + '</td><td>' + mid + '</td><td class="l">accept</td></tr>' +
        '<tr><td class="r">I1</td><td class="l">below ' + fmt(v.mn, v.d) + '</td><td>' + fmt(v.mn - 10 * v.st, v.d) + '</td><td class="l">reject</td></tr>' +
        '<tr><td class="r">I2</td><td class="l">above ' + fmt(v.mx, v.d) + '</td><td>' + fmt(v.mx + 10 * v.st, v.d) + '</td><td class="l">reject</td></tr>' +
        '<tr><td class="r">I3</td><td class="l">non-numeric</td><td>abc</td><td class="l">reject (format)</td></tr>' +
        '<tr><td class="r">I4</td><td class="l">blank</td><td>(empty)</td><td class="l">reject (empty)</td></tr></table></div>';
      h += '<p><b>Boundary values</b> (step ' + v.st + ')</p><div class="tw"><table><tr><th>TC</th><th>' + nm + '</th><th>Point</th><th class="l">Expected</th></tr>';
      bva(v).forEach(function (r, i) { h += '<tr><td>TC_0' + (i + 1) + '</td><td class="' + (r[2] ? 'g' : 'r') + '">' + r[0] + '</td><td>' + r[1] + '</td><td class="l">' + (r[2] ? 'accept' : 'reject') + '</td></tr>'; });
      h += '</table></div><p>For n = ' + n + ' variables: normal BVA ' + (4 * n + 1) + ', robustness ' + (6 * n + 1) + ', worst-case ' + Math.pow(5, n) + ', robust worst-case ' + Math.pow(7, n) + ' tests.</p>';
      out.innerHTML = h;
    });
    g('new').addEventListener('click', function () {
      var kinds = [[1, 0], [1, 0], [10, 0], [0.1, 1], [0.01, 2]];
      var k = kinds[Math.floor(Math.random() * kinds.length)];
      var a = Math.floor(Math.random() * 90) + 5, b = a + Math.floor(Math.random() * 200) + 20;
      if (k[0] === 10) { a = a * 100; b = b * 1000; }
      g('min').value = fmt(a, k[1]); g('max').value = fmt(b, k[1]); g('step').value = String(k[0]); g('name').value = 'Field'; g('ans').value = '';
      out.innerHTML = '<p>Practice: valid range ' + fmt(a, k[1]) + ' to ' + fmt(b, k[1]) + ', least significant step ' + k[0] + '. Type the six BVA values and press Check.</p>';
    });
    g('chk').addEventListener('click', function () {
      var v = vals(); if (isNaN(v.mn) || isNaN(v.mx)) { out.innerHTML = '<p>Set a range first.</p>'; return; }
      var want = bva(v).map(function (r) { return Number(r[0]); });
      var got = g('ans').value.split(/[,\s]+/).filter(function (x) { return x !== ''; }).map(function (x) { return Number(x.replace(/[^0-9.\-]/g, '')); });
      var miss = want.filter(function (w) { return !got.some(function (x) { return Math.abs(x - w) < v.st / 2; }); });
      var extra = got.filter(function (x) { return !want.some(function (w) { return Math.abs(x - w) < v.st / 2; }); });
      out.innerHTML = (miss.length === 0 && extra.length === 0 ? '<p><b>Correct.</b> ' : '<p><b>Not yet.</b> ') + 'Expected: ' + want.map(function (w) { return fmt(w, v.d); }).join(', ') + '.' + (miss.length ? ' Missing: ' + miss.map(function (w) { return fmt(w, v.d); }).join(', ') + '.' : '') + (extra.length ? ' Not boundary values: ' + extra.join(', ') + '.' : '') + '</p>';
    });
  }
});
