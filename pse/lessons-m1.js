COURSE.lessons.push({
  id: 'm1-1',
  mod: 1,
  title: 'Software, software engineering and the generic process model',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Before you can compare waterfall, spiral or Scrum you need the common vocabulary every process model is built from: what software is, what "engineering" adds, and the generic process framework (five framework activities plus umbrella activities). This is the base of Module 1 and of FAT question 1 (generic model vs spiral).</p>

<h2>1. What is software?</h2>
<div class="box"><p class="t">Definition (Pressman, your Module I slides)</p>
<p><b>Software = Instructions + Data structures + Documents.</b></p>
<ul>
<li><b>Instructions</b> (computer programs) that when executed provide the desired features, function and performance.</li>
<li><b>Data structures</b> that let the programs manipulate information adequately.</li>
<li><b>Documentation</b> (descriptive information, hard copy and virtual) that describes the operation and use of the programs.</li>
</ul></div>
<h3>Characteristics of software (3 points, asked often)</h3>
<ol>
<li><b>Software is developed or engineered; it is not manufactured</b> in the classical sense. Cost is in engineering (people), not in making copies.</li>
<li><b>Software does not wear out, but it does deteriorate.</b> Hardware follows a "bathtub" failure curve and wears out. Software's idealised curve falls and flattens, but every change introduces side-effect defects, giving spikes; the actual curve slowly rises, so software deteriorates because of change.</li>
<li><b>Most software is still custom-built</b>, even though the industry is moving toward component-based construction.</li>
</ol>

<svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Software failure curves: the idealised curve falls and flattens; the actual curve spikes at every change and its floor slowly rises">
<defs><marker id="p11a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-amber"/></marker></defs>
<line x1="50" y1="190" x2="540" y2="190" stroke="currentColor"/><line x1="50" y1="190" x2="50" y2="20" stroke="currentColor"/>
<text x="295" y="214" fill="currentColor" font-size="12" text-anchor="middle">Time</text>
<text x="18" y="110" fill="currentColor" font-size="12" transform="rotate(-90 18 110)" text-anchor="middle">Failure rate</text>
<path d="M60 40 Q90 150 140 160 L530 160" class="s-green" stroke-width="2" fill="none" stroke-dasharray="6 4"/>
<path d="M60 40 Q90 150 140 160 L180 156 L190 100 L205 150 L260 146 L270 85 L285 138 L340 132 L350 70 L365 125 L420 118 L430 60 L445 110 L500 104" class="s-red" stroke-width="2" fill="none"/>
<path d="M140 160 L500 104" class="s-red" stroke-width="1" stroke-dasharray="2 3" fill="none"/>
<line x1="190" y1="40" x2="190" y2="92" class="s-amber" stroke-width="1.5" marker-end="url(#p11a)"/>
<line x1="270" y1="40" x2="270" y2="78" class="s-amber" stroke-width="1.5" marker-end="url(#p11a)"/>
<line x1="350" y1="30" x2="350" y2="63" class="s-amber" stroke-width="1.5" marker-end="url(#p11a)"/>
<text x="270" y="32" font-size="12" class="t-amber" text-anchor="middle">change requests (side-effect defects)</text>
<text x="420" y="178" font-size="12" class="t-green">idealised curve</text>
<text x="452" y="90" font-size="12" class="t-red">actual curve</text>
<text x="300" y="155" font-size="11" class="t-red">rising floor = deterioration</text>
<text x="66" y="36" font-size="11" class="t-mute">latent defects</text>
</svg>

<h3>Software application domains (Pressman's 7 categories)</h3>
<div class="tw"><table>
<tr><th class="l">Category</th><th class="l">What it is</th><th class="l">Example</th></tr>
<tr><td class="l">System software</td><td class="l">Programs written to service other programs</td><td class="l">Compilers, OS, drivers</td></tr>
<tr><td class="l">Application software</td><td class="l">Stand-alone programs that solve a specific business need</td><td class="l">Payroll, VTOP</td></tr>
<tr><td class="l">Engineering / scientific</td><td class="l">"Number-crunching" algorithms</td><td class="l">CAD, MATLAB, weather models</td></tr>
<tr><td class="l">Embedded software</td><td class="l">Resides in read-only memory, controls products and systems</td><td class="l">Washing machine, ABS brakes, drone flight controller</td></tr>
<tr><td class="l">Product-line software</td><td class="l">Reusable components for many customers</td><td class="l">MS Office, Tally</td></tr>
<tr><td class="l">Web / mobile applications</td><td class="l">Network-centric apps running in a browser or on a phone</td><td class="l">Swiggy, Instagram</td></tr>
<tr><td class="l"><b>Artificial intelligence software</b></td><td class="l">Uses <b>non-numerical algorithms</b> to solve complex problems that are not amenable to computation or straightforward analysis</td><td class="l">Robotics, expert systems, pattern (image, voice) recognition, neural networks, theorem proving, game playing</td></tr>
</table></div>

<div class="box"><p class="t">AI software (syllabus topic)</p>
<p>AI software makes use of <b>non-numeric algorithms</b> (search, rules, learning from data) to solve problems that cannot be solved by a fixed formula. Its special engineering concerns: behaviour is learned from <b>data</b> rather than fully coded, so requirements must include data quality; outputs are <b>probabilistic</b>, so "correct" means "accurate enough"; and the model must be monitored and retrained after deployment. This is why evolutionary, iterative process models suit AI projects better than a strict waterfall. (Testing AI systems is Module 4.)</p></div>

<h3>Legacy software</h3>
<p>Older programs built decades ago, often with poor design, convoluted code and missing documentation, yet still business-critical. They must evolve because the software must be <b>adapted</b> to new computing environments, <b>enhanced</b> for new business requirements, <b>extended</b> to interoperate with modern systems or databases, and <b>re-architected</b> to work in a network environment.</p>

<h2>2. What is software engineering?</h2>
<div class="box"><p class="t">IEEE definition</p>
<p>Software engineering is (1) the application of a <b>systematic, disciplined, quantifiable approach</b> to the development, operation and maintenance of software; that is, the application of engineering to software; and (2) the study of approaches as in (1).</p></div>

<h3>Software engineering is a layered technology</h3>
<svg viewBox="0 0 520 200" class="fig" role="img" aria-label="Software engineering as a layered technology: a quality focus at the bottom, then process, methods and tools on top">
<rect x="180" y="10" width="160" height="34" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="260" y="32" font-size="13" text-anchor="middle" class="t-teal">Tools</text>
<rect x="140" y="50" width="240" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="260" y="72" font-size="13" text-anchor="middle" class="t-blue">Methods</text>
<rect x="100" y="90" width="320" height="34" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="260" y="112" font-size="13" text-anchor="middle" class="t-purple">Process</text>
<rect x="60" y="130" width="400" height="34" rx="6" class="s-green f-green" stroke-width="2"/><text x="260" y="152" font-size="13" text-anchor="middle" class="t-green">A quality focus</text>
<text x="350" y="32" font-size="11" class="t-mute">CASE, IDE, Git, JIRA</text>
<text x="390" y="72" font-size="11" class="t-mute">technical how-to's</text>
<text x="430" y="112" font-size="11" class="t-mute">the glue</text>
<text x="260" y="186" font-size="12" text-anchor="middle" class="t-green">bedrock: TQM, Six Sigma, commitment to quality</text>
</svg>
<ul>
<li><b>Quality focus</b>: the bedrock; every engineering approach must rest on an organisational commitment to quality (TQM, Six Sigma).</li>
<li><b>Process</b>: the foundation; the glue that holds the layers together and lets software be developed in a timely way. It defines the framework, work products, milestones and change management.</li>
<li><b>Methods</b>: the technical "how-to's": communication, requirements analysis, design modelling, construction, testing, support.</li>
<li><b>Tools</b>: automated or semi-automated support for the process and methods (CASE tools, IDEs, Git, JIRA).</li>
</ul>

<h2>3. The generic process model</h2>
<div class="box"><p class="t">Software process</p>
<p>A <b>software process</b> is a framework for the <b>activities, actions and tasks</b> required to build high-quality software.</p>
<ul>
<li><b>Activity</b>: a broad objective (e.g. communication with stakeholders), applied regardless of project size.</li>
<li><b>Action</b>: a set of tasks producing a major work product (e.g. architectural design, elicitation).</li>
<li><b>Task</b>: a small, well-defined objective with a tangible outcome (e.g. conduct a unit test).</li>
</ul></div>

<h3>Five framework activities</h3>
<div class="tw"><table>
<tr><th>#</th><th class="l">Framework activity</th><th class="l">Purpose</th></tr>
<tr><td>1</td><td class="l">Communication</td><td class="l">Talk to the customer and stakeholders to understand objectives and gather requirements</td></tr>
<tr><td>2</td><td class="l">Planning</td><td class="l">Create the "map": technical tasks, risks, resources, work products, schedule (the software project plan)</td></tr>
<tr><td>3</td><td class="l">Modeling</td><td class="l">Analysis of requirements and design: sketches and models to understand the problem and the solution</td></tr>
<tr><td>4</td><td class="l">Construction</td><td class="l">Code generation (manual or automated) and testing</td></tr>
<tr><td>5</td><td class="l">Deployment</td><td class="l">Deliver the increment, support it, get customer feedback</td></tr>
</table></div>

<h3>Umbrella activities (applied throughout the whole process)</h3>
<ol>
<li>Software project tracking and control</li>
<li>Risk management</li>
<li>Software quality assurance (SQA)</li>
<li>Technical reviews (formal technical reviews)</li>
<li>Measurement</li>
<li>Software configuration management (SCM)</li>
<li>Reusability management</li>
<li>Work product preparation and production (documents, logs, forms)</li>
</ol>

<svg viewBox="0 0 560 260" class="fig" role="img" aria-label="Generic process framework: umbrella activities span the framework; each framework activity contains actions, each action is defined by a task set">
<rect x="10" y="10" width="540" height="240" rx="10" class="s-gray f-bg" stroke-width="2"/>
<text x="22" y="29" font-size="13" class="t-mute" font-weight="bold">Software process</text>
<rect x="25" y="38" width="510" height="30" rx="6" class="s-amber f-amber" stroke-width="2" stroke-dasharray="6 3"/>
<text x="280" y="58" font-size="12" text-anchor="middle" class="t-amber">Umbrella activities: tracking, risk, SQA, reviews, measurement, SCM, reuse, work products</text>
<rect x="25" y="78" width="510" height="162" rx="8" class="s-blue" fill="none" stroke-width="2"/>
<text x="35" y="96" font-size="12" class="t-blue" font-weight="bold">Process framework</text>
<rect x="40" y="104" width="225" height="126" rx="8" class="s-blue f-blue"/>
<text x="52" y="122" font-size="12" class="t-blue">Framework activity 1</text>
<rect x="52" y="130" width="200" height="90" rx="6" class="s-purple f-purple"/>
<text x="62" y="148" font-size="11" class="t-purple">SE actions 1.1 ... 1.k</text>
<text x="62" y="166" font-size="11" fill="currentColor">Task set: work tasks,</text>
<text x="62" y="182" font-size="11" fill="currentColor">work products, QA points,</text>
<text x="62" y="198" font-size="11" fill="currentColor">project milestones</text>
<rect x="295" y="104" width="225" height="126" rx="8" class="s-blue f-blue"/>
<text x="307" y="122" font-size="12" class="t-blue">Framework activity n</text>
<rect x="307" y="130" width="200" height="90" rx="6" class="s-purple f-purple"/>
<text x="317" y="148" font-size="11" class="t-purple">SE actions n.1 ... n.m</text>
<text x="317" y="166" font-size="11" fill="currentColor">Task set: work tasks,</text>
<text x="317" y="182" font-size="11" fill="currentColor">work products, QA points,</text>
<text x="317" y="198" font-size="11" fill="currentColor">project milestones</text>
<text x="280" y="170" font-size="16" text-anchor="middle" class="t-blue">...</text>
</svg>

<h3>Task set</h3>
<p>A <b>task set</b> defines the actual work needed for one software engineering action. It is a list of (1) tasks to be accomplished, (2) work products to be produced, (3) quality assurance filters to be applied. A small project and a large project perform the same action (e.g. requirements gathering) with very different task sets; you pick the task set that fits the project and the team.</p>

<h3>Process flow: how the activities are ordered in time</h3>
<svg viewBox="0 0 560 310" class="fig" role="img" aria-label="Four process flows: linear, iterative, evolutionary and parallel">
<defs>
<marker id="p11b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-blue"/></marker>
<marker id="p11g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-green"/></marker>
<marker id="p11t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-teal"/></marker>
</defs>
<g font-size="10" text-anchor="middle">
<text x="5" y="23" font-size="12" text-anchor="start" class="t-blue" font-weight="bold">(a) Linear</text>
<rect x="100" y="8" width="70" height="22" rx="4" class="s-blue f-blue"/><text x="135" y="23" fill="currentColor">Comm.</text>
<rect x="190" y="8" width="70" height="22" rx="4" class="s-blue f-blue"/><text x="225" y="23" fill="currentColor">Planning</text>
<rect x="280" y="8" width="70" height="22" rx="4" class="s-blue f-blue"/><text x="315" y="23" fill="currentColor">Modeling</text>
<rect x="370" y="8" width="80" height="22" rx="4" class="s-blue f-blue"/><text x="410" y="23" fill="currentColor">Construction</text>
<rect x="470" y="8" width="80" height="22" rx="4" class="s-blue f-blue"/><text x="510" y="23" fill="currentColor">Deployment</text>
<line x1="170" y1="19" x2="188" y2="19" class="s-blue" stroke-width="1.5" marker-end="url(#p11b)"/><line x1="260" y1="19" x2="278" y2="19" class="s-blue" stroke-width="1.5" marker-end="url(#p11b)"/><line x1="350" y1="19" x2="368" y2="19" class="s-blue" stroke-width="1.5" marker-end="url(#p11b)"/><line x1="450" y1="19" x2="468" y2="19" class="s-blue" stroke-width="1.5" marker-end="url(#p11b)"/>
<text x="5" y="95" font-size="12" text-anchor="start" class="t-green" font-weight="bold">(b) Iterative</text>
<rect x="100" y="80" width="70" height="22" rx="4" class="s-green f-green"/><text x="135" y="95" fill="currentColor">Comm.</text>
<rect x="190" y="80" width="70" height="22" rx="4" class="s-green f-green"/><text x="225" y="95" fill="currentColor">Planning</text>
<rect x="280" y="80" width="70" height="22" rx="4" class="s-green f-green"/><text x="315" y="95" fill="currentColor">Modeling</text>
<rect x="370" y="80" width="80" height="22" rx="4" class="s-green f-green"/><text x="410" y="95" fill="currentColor">Construction</text>
<rect x="470" y="80" width="80" height="22" rx="4" class="s-green f-green"/><text x="510" y="95" fill="currentColor">Deployment</text>
<path d="M170 91 H188 M260 91 H278 M350 91 H368 M450 91 H468" class="s-green" stroke-width="1.5"/>
<path d="M225 80 V64 H135 V78" class="s-green" fill="none" stroke-width="1.5" marker-end="url(#p11g)"/>
<path d="M410 102 V118 H135 V104" class="s-green" fill="none" stroke-width="1.5" marker-end="url(#p11g)"/>
<text x="180" y="60" class="t-green">repeat</text><text x="270" y="130" class="t-green">repeat</text>
<text x="5" y="178" font-size="12" text-anchor="start" class="t-purple" font-weight="bold">(c) Evolutionary</text>
<ellipse cx="330" cy="178" rx="180" ry="32" class="s-purple f-purple" stroke-width="1.5"/>
<text x="190" y="174" fill="currentColor">Comm.</text><text x="270" y="160" fill="currentColor">Planning</text><text x="390" y="160" fill="currentColor">Modeling</text><text x="465" y="174" fill="currentColor">Construction</text><text x="330" y="202" fill="currentColor">Deployment</text>
<text x="330" y="226" class="t-purple">each circuit releases a more complete version</text>
<text x="5" y="270" font-size="12" text-anchor="start" class="t-teal" font-weight="bold">(d) Parallel</text>
<rect x="100" y="244" width="70" height="22" rx="4" class="s-teal f-teal"/><text x="135" y="259" fill="currentColor">Comm.</text>
<rect x="190" y="244" width="70" height="22" rx="4" class="s-teal f-teal"/><text x="225" y="259" fill="currentColor">Planning</text>
<rect x="190" y="280" width="70" height="22" rx="4" class="s-teal f-teal"/><text x="225" y="295" fill="currentColor">Modeling</text>
<rect x="290" y="280" width="80" height="22" rx="4" class="s-teal f-teal"/><text x="330" y="295" fill="currentColor">Construction</text>
<rect x="400" y="280" width="80" height="22" rx="4" class="s-teal f-teal"/><text x="440" y="295" fill="currentColor">Deployment</text>
<line x1="170" y1="255" x2="188" y2="255" class="s-teal" stroke-width="1.5" marker-end="url(#p11t)"/><line x1="260" y1="291" x2="288" y2="291" class="s-teal" stroke-width="1.5" marker-end="url(#p11t)"/><line x1="370" y1="291" x2="398" y2="291" class="s-teal" stroke-width="1.5" marker-end="url(#p11t)"/>
<path d="M150 266 V291 H188" class="s-teal" stroke-width="1.5" fill="none" marker-end="url(#p11t)"/>
<text x="330" y="262" class="t-teal">modeling one part while constructing another</text>
</g>
</svg>
<ul>
<li><b>Linear</b>: each activity once, in sequence (waterfall).</li>
<li><b>Iterative</b>: one or more activities are repeated before moving on.</li>
<li><b>Evolutionary</b>: activities run in a circular manner; each circuit gives a more complete version (spiral).</li>
<li><b>Parallel</b>: one or more activities run in parallel with others (modeling one part while constructing another).</li>
</ul>

<h3>Process patterns</h3>
<p>A <b>process pattern</b> describes a process-related problem met during software engineering, the environment in which it occurs and a proven solution. Template (Ambler): <b>pattern name, intent, type</b> (task pattern, stage pattern, phase pattern), <b>initial context, problem, solution, resulting context, related patterns, known uses</b>. Example: pattern "RequirementsUnclear": context = stakeholders have only general objectives; solution = build a prototype; resulting context = a prototype that identifies basic requirements.</p>

<h3>Polya's essence of practice (Pressman ch. 1)</h3>
<p>1. Understand the problem (communication, analysis). 2. Plan a solution (modeling, design). 3. Carry out the plan (code generation). 4. Examine the result for accuracy (testing, QA).</p>

<h3>Software myths (from your Module I slides)</h3>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">Myth</th><th class="l">Reality</th></tr>
<tr><td class="l">Management</td><td class="l">If we are behind schedule, add more programmers</td><td class="l">Adding people to a late project makes it later (Brooks): newcomers must be trained, communication paths grow</td></tr>
<tr><td class="l">Management</td><td class="l">If we outsource, we can relax</td><td class="l">An organisation that cannot manage a project in-house will struggle when it outsources</td></tr>
<tr><td class="l">Customer</td><td class="l">A general statement of objectives is enough to start coding</td><td class="l">Ambiguous objectives are a recipe for disaster; detailed requirements come from continuous communication</td></tr>
<tr><td class="l">Customer</td><td class="l">Software is flexible, so changes are easy</td><td class="l">Cost of change rises sharply the later it is introduced</td></tr>
<tr><td class="l">Practitioner</td><td class="l">Once the program works, the job is done</td><td class="l">60 to 80% of effort is spent after first delivery</td></tr>
<tr><td class="l">Practitioner</td><td class="l">Quality cannot be judged until the program runs</td><td class="l">Technical reviews find defects from day one</td></tr>
<tr><td class="l">Practitioner</td><td class="l">SE creates voluminous, useless documents and slows us down</td><td class="l">SE is about quality; better quality means less rework and faster delivery</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">Define a task set for the action "requirements gathering" for (a) a small project requested by one person and (b) a large project with many stakeholders.</p>
<p class="sol">Solution</p>
<ol>
<li>(a) Small project: make a list of stakeholders; invite them to an informal meeting; ask each to list required features and functions; discuss and build a final list; prioritise; note areas of uncertainty.</li>
<li>(b) Large project: list stakeholders; interview each separately; build a preliminary list of functions; schedule facilitated application specification meetings; conduct them; produce informal user scenarios; refine scenarios with feedback; build a revised requirements list; prioritise with quality function deployment; package requirements for incremental delivery; note constraints; discuss validation methods.</li>
<li>Both achieve the same action; they differ in depth and formality. The team chooses the task set that meets the goal while keeping quality and agility.</li>
</ol>
<p class="ans">Answer: same action, different task sets; choose by project size and team.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Classify each into a software application domain: (i) the firmware in a digital thermostat, (ii) a chess engine that learns from games, (iii) GCC compiler, (iv) a finite-element stress solver, (v) a food delivery app.</p>
<p class="sol">Solution</p>
<ol>
<li>(i) Lives in ROM and controls a product: embedded software.</li>
<li>(ii) Non-numerical search and learning, game playing: AI software.</li>
<li>(iii) Services other programs: system software.</li>
<li>(iv) Number crunching: engineering/scientific software.</li>
<li>(v) Network-centric, runs on phones: web/mobile application.</li>
</ol>
<p class="ans">Answer: embedded, AI, system, engineering/scientific, web/mobile.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A team says: "We will follow waterfall, so we don't need risk management or configuration management until deployment." Is this right?</p>
<p class="sol">Solution</p>
<ol>
<li>Risk management and SCM are umbrella activities.</li>
<li>Umbrella activities apply across the whole process, whatever the process flow (linear or evolutionary).</li>
<li>So risks must be tracked and versions controlled from communication onwards.</li>
</ol>
<p class="ans">Answer: wrong. Umbrella activities run throughout every process model.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Listing "requirements, design, coding, testing, maintenance" when the question asks for Pressman's generic framework activities. The five are <b>communication, planning, modeling, construction, deployment</b>.</li>
<li>Calling umbrella activities "phases". They are not done once; they span the whole process.</li>
<li>Writing "software wears out". It does not wear out; it <b>deteriorates</b> because of change.</li>
<li>Mixing up activity, action and task: activity &gt; action &gt; task (task set).</li>
</ul></div>

<h2>4. Going deeper</h2>
<h3>Hardware vs software: why the curves differ</h3>
<div class="tw"><table>
<tr><th class="l">Aspect</th><th class="l">Hardware</th><th class="l">Software</th></tr>
<tr><td class="l">How it is made</td><td class="l y">Manufactured; quality problems can enter in manufacturing; cost is per unit made</td><td class="l g">Engineered; copies are almost free, so cost is in people (engineering)</td></tr>
<tr><td class="l">Failure pattern</td><td class="l r">"Bathtub" curve: early failures, a flat period, then wear-out (dust, heat, vibration)</td><td class="l g">No wear-out; idealised curve flattens. Real curve rises slowly because of change</td></tr>
<tr><td class="l">Repair</td><td class="l g">Replace the worn part with a spare</td><td class="l r">No spare parts: every failure is a design or coding error, so maintenance is harder</td></tr>
<tr><td class="l">Built from</td><td class="l g">Standard catalogue components</td><td class="l y">Mostly custom built (component reuse is growing)</td></tr>
</table></div>

<div class="cards">
<div class="card2 blue"><b>Software as a product</b>Transforms information: produces, manages, acquires, modifies, displays and transmits it (a spreadsheet, a game, VTOP).</div>
<div class="card2 purple"><b>Software as a vehicle</b>Delivers the product: controls the computer (operating system), communicates information (networks) and creates other programs (compilers, tools).</div>
</div>
<p>Your Module I slides call this the <b>dual role of software</b>.</p>

<h3>From activity to task: one activity opened up</h3>
<p>For a complex project Pressman splits the communication activity into six actions. Each action is then carried out with a task set chosen to suit the project.</p>
<svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Communication activity split into six actions; the elicitation action has two possible task sets, a small one and a large one">
<rect x="160" y="10" width="240" height="34" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="280" y="32" font-size="13" text-anchor="middle" class="t-blue" font-weight="bold">Communication (framework activity)</text>
<g font-size="11" text-anchor="middle">
<line x1="280" y1="44" x2="280" y2="62" stroke="currentColor"/><line x1="52" y1="62" x2="502" y2="62" stroke="currentColor"/>
<line x1="52" y1="62" x2="52" y2="80" stroke="currentColor"/><line x1="142" y1="62" x2="142" y2="80" stroke="currentColor"/><line x1="232" y1="62" x2="232" y2="80" stroke="currentColor"/><line x1="322" y1="62" x2="322" y2="80" stroke="currentColor"/><line x1="412" y1="62" x2="412" y2="80" stroke="currentColor"/><line x1="502" y1="62" x2="502" y2="80" stroke="currentColor"/>
<rect x="10" y="80" width="84" height="28" rx="6" class="s-purple f-purple"/><text x="52" y="98" class="t-purple">Inception</text>
<rect x="100" y="80" width="84" height="28" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="142" y="98" class="t-amber">Elicitation</text>
<rect x="190" y="80" width="84" height="28" rx="6" class="s-purple f-purple"/><text x="232" y="98" class="t-purple">Elaboration</text>
<rect x="280" y="80" width="84" height="28" rx="6" class="s-purple f-purple"/><text x="322" y="98" class="t-purple">Negotiation</text>
<rect x="370" y="80" width="84" height="28" rx="6" class="s-purple f-purple"/><text x="412" y="98" class="t-purple">Specification</text>
<rect x="460" y="80" width="84" height="28" rx="6" class="s-purple f-purple"/><text x="502" y="98" class="t-purple">Validation</text>
<text x="280" y="126" class="t-mute">SE actions (each is defined by a task set)</text>
<line x1="142" y1="108" x2="140" y2="146" class="s-amber"/><line x1="142" y1="108" x2="410" y2="146" class="s-amber"/>
</g>
<rect x="15" y="146" width="250" height="94" rx="8" class="s-green f-green"/>
<text x="25" y="164" font-size="12" class="t-green" font-weight="bold">Task set A: small project (6 tasks)</text>
<text x="25" y="182" font-size="11" fill="currentColor">list stakeholders; informal meeting;</text>
<text x="25" y="198" font-size="11" fill="currentColor">each lists features; build final list;</text>
<text x="25" y="214" font-size="11" fill="currentColor">prioritise; note uncertainty</text>
<rect x="285" y="146" width="260" height="94" rx="8" class="s-red f-red"/>
<text x="295" y="164" font-size="12" class="t-red" font-weight="bold">Task set B: large project (12 tasks)</text>
<text x="295" y="182" font-size="11" fill="currentColor">separate interviews; facilitated meetings;</text>
<text x="295" y="198" font-size="11" fill="currentColor">user scenarios; QFD prioritisation;</text>
<text x="295" y="214" font-size="11" fill="currentColor">package for incremental delivery;</text>
<text x="295" y="230" font-size="11" fill="currentColor">constraints; validation methods</text>
</svg>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">A small project is requested by one person at a remote location and the requirements are simple. What action and task set does the communication activity need?</p>
<p class="sol">Solution</p>
<ol>
<li>One stakeholder, simple needs: a single action, a phone conversation, is enough.</li>
<li>Task set: (1) make contact with the stakeholder by telephone; (2) discuss requirements and develop notes; (3) organise the notes into a brief written statement of requirements; (4) e-mail it to the stakeholder for review and approval.</li>
<li>Contrast: a complex project with many stakeholders (with conflicting needs) would need six actions: inception, elicitation, elaboration, negotiation, specification and validation.</li>
</ol>
<p class="ans">Answer: one action (phone conversation) with a four-task set; scale the actions and tasks to the project.</p></div>

<h3>Step through: one project through the generic framework</h3>
<p>Click through how a team building a <b>VIT canteen pre-order app</b> would use the five framework activities, with the umbrella activities running alongside.</p>
<div class="steps">
<div class="st"><b>Communication.</b> Meet the canteen manager, a few students and the cashier. Gather needs: browse menu, order ahead, pay with the student wallet, pickup token. Note the peak-hour constraint (12:30 to 1:30).</div>
<div class="st"><b>Planning.</b> Write the project plan: tasks (menu module, ordering, payment, token display), estimates, a 6-week schedule, risks (payment gateway approval may be slow), resources (3 developers).</div>
<div class="st"><b>Modeling.</b> Analysis model (use cases: Place order, Cancel order, Mark ready) and design model (screens, database tables Menu, Order, Payment, architecture: mobile app + server).</div>
<div class="st"><b>Construction.</b> Code the modules and test them: unit tests for price totals, integration tests for app + payment, a load test for 500 orders in the lunch hour.</div>
<div class="st"><b>Deployment.</b> Release to one canteen first, support it, collect feedback ("show estimated wait time"), which feeds the next communication.</div>
<div class="st"><b>Umbrella activities all the way.</b> Tracking and control (weekly progress vs plan), risk management (gateway risk watched from week 1), SQA and technical reviews (design review before coding), measurement (defects found per week), SCM (Git branches, versioned releases), reuse (a login component from an earlier project), work products (plan, models, test reports).</div>
</div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Classify each item as a framework activity, an umbrella activity, an SE action or a task: (i) risk management, (ii) modeling, (iii) elicitation, (iv) conduct a unit test of the login module, (v) software configuration management, (vi) deployment, (vii) architectural design.</p>
<p class="sol">Solution</p>
<ol>
<li>Framework activities are the five broad stages: (ii) modeling and (vi) deployment.</li>
<li>Umbrella activities span the whole process: (i) risk management and (v) SCM.</li>
<li>SE actions produce a major work product inside an activity: (iii) elicitation (inside communication) and (vii) architectural design (inside modeling).</li>
<li>A task is small with a tangible outcome: (iv) conduct a unit test.</li>
</ol>
<p class="ans">Answer: framework = ii, vi; umbrella = i, v; action = iii, vii; task = iv.</p></div>

<div class="box tip"><p class="t">Exam tip: the "generic process" answer that scores</p>
<p>Write: definition (process = framework for activities, actions and tasks) &rarr; the 5 activities, one line each &rarr; 6 to 8 umbrella activities &rarr; the framework diagram &rarr; one line on process flow. Most 10-mark answers lose marks by skipping the diagram or by listing umbrella activities as phases.</p></div>

<div class="box exam"><p class="t">Asked in CSI1007 FAT April 2025 (slot B1), Q1</p>
<p>"Compare and contrast the generic process model with the spiral model by providing a specific example of when each process would be more appropriate." You need this lesson for the generic half; the spiral half and a full model answer are in lesson m1-4.</p></div>

<h3>More myths from your Module I slides</h3>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">Myth</th><th class="l">Reality</th></tr>
<tr><td class="l b">Management</td><td class="l r">We already have a book of standards and procedures; that is enough</td><td class="l g">Is it used? Is it complete, modern and adaptable? Often it is none of these</td></tr>
<tr><td class="l b">Management</td><td class="l r">We have the latest computers, so we have state-of-the-art development</td><td class="l g">Good tools and process matter far more than the newest hardware</td></tr>
<tr><td class="l p">Practitioner</td><td class="l r">The only deliverable is the working program</td><td class="l g">Models, documents, test plans and guidance for support are also deliverables</td></tr>
</table></div>

<h3>Try it first</h3>
<div class="reveal"><p>Q1. Why is "process" called the foundation of software engineering, if quality focus is the bedrock?</p><button type="button" class="btn">Show answer</button><div hidden><p>Quality focus is the organisational commitment that everything rests on. Process sits on it and holds the technology layers together: it defines the framework of activities, the work products to produce, milestones, how quality is ensured and how change is managed. Methods and tools only work when a process tells you when and why to use them.</p></div></div>
<div class="reveal"><p>Q2. Two stakeholders give conflicting requirements. Write a short process pattern for it.</p><button type="button" class="btn">Show answer</button><div hidden><p><b>Pattern name:</b> ConflictingRequirements. <b>Type:</b> task pattern. <b>Initial context:</b> communication has started; at least two stakeholders disagree. <b>Problem:</b> requirements cannot be finalised and the team risks building for one side. <b>Solution:</b> list each stakeholder's needs separately, hold a facilitated negotiation meeting, rank needs by business value and cost, look for win-win compromises, and get both to sign the agreed list. <b>Resulting context:</b> one prioritised, agreed requirements list. <b>Related patterns:</b> Negotiation, RequirementsUnclear (prototype). <b>Known uses:</b> any project with marketing and engineering sponsors.</p></div></div>
<div class="reveal"><p>Q3. A legacy payroll system must now run on the cloud and talk to a new HR database. Which of the four legacy-evolution reasons apply?</p><button type="button" class="btn">Show answer</button><div hidden><p>Adapted (new computing environment: the cloud), extended (interoperate with the new HR database) and possibly re-architected (to run in a network environment). It is enhanced only if new business features are added.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Software = ?</div><div class="bk">Instructions (programs) + data structures + documentation.</div></div>
<div class="flip"><div class="fr">IEEE definition of software engineering</div><div class="bk">Application of a systematic, disciplined, quantifiable approach to the development, operation and maintenance of software; and the study of such approaches.</div></div>
<div class="flip"><div class="fr">The 4 layers, bottom up</div><div class="bk">Quality focus, process, methods, tools.</div></div>
<div class="flip"><div class="fr">5 generic framework activities</div><div class="bk">Communication, planning, modeling, construction, deployment.</div></div>
<div class="flip"><div class="fr">8 umbrella activities</div><div class="bk">Tracking and control, risk management, SQA, technical reviews, measurement, SCM, reusability management, work product preparation.</div></div>
<div class="flip"><div class="fr">Activity vs action vs task</div><div class="bk">Activity = broad objective; action = set of tasks giving a major work product; task = small objective with a tangible outcome.</div></div>
<div class="flip"><div class="fr">4 process flows</div><div class="bk">Linear, iterative, evolutionary, parallel.</div></div>
<div class="flip"><div class="fr">Why software deteriorates</div><div class="bk">Each change adds side-effect defects; the failure-rate floor rises. It never wears out.</div></div>
</div>
`,
  quiz: [
    {q: 'Pressman defines software as', o: ['Programs only', 'Instructions + data structures + documentation', 'Code + hardware', 'Algorithms + testing'], a: 1, w: 'Software is programs (instructions), data structures and descriptive documentation.'},
    {q: 'Which layer is the "bedrock" of software engineering as a layered technology?', o: ['Tools', 'Methods', 'Process', 'Quality focus'], a: 3, w: 'Quality focus is the bottom layer; process is the foundation above it.'},
    {q: 'Which is NOT one of the five generic framework activities?', o: ['Communication', 'Risk management', 'Modeling', 'Deployment'], a: 1, w: 'Risk management is an umbrella activity applied throughout.'},
    {q: 'Software "deteriorates" mainly because', o: ['Of physical wear', 'Of dust and heat', 'Changes introduce side-effect defects', 'Compilers age'], a: 2, w: 'Each change causes a spike in failure rate; the actual curve slowly rises.'},
    {q: 'AI software is characterised by', o: ['Number-crunching algorithms', 'Non-numerical algorithms for problems not amenable to straightforward computation', 'Residing in ROM', 'Servicing other programs'], a: 1, w: 'Pressman: AI software uses non-numerical algorithms, e.g. robotics, expert systems, pattern recognition.'},
    {q: 'In which process flow does each circuit of the activities produce a more complete version of the software?', o: ['Linear', 'Iterative', 'Evolutionary', 'Parallel'], a: 2, w: 'Evolutionary flow is circular, each circuit giving a fuller version.'},
    {q: 'A task set contains', o: ['Only code modules', 'Work tasks, work products, QA points and milestones', 'Only test cases', 'The project budget'], a: 1, w: 'A task set lists tasks, work products and quality assurance filters (and milestones).'},
    {q: String.raw`Which of these is an umbrella activity rather than a framework activity?`, o: [String.raw`Planning`, String.raw`Software configuration management`, String.raw`Construction`, String.raw`Communication`], a: 1, w: String.raw`SCM runs across the whole process. Planning, construction and communication are three of the five framework activities.`},
    {q: String.raw`In the layered view, which layer provides the technical "how-to's" (requirements analysis, design, testing)?`, o: [String.raw`Tools`, String.raw`Methods`, String.raw`Process`, String.raw`Quality focus`], a: 1, w: String.raw`Methods give the how-to's. Tools automate them, process holds the layers together and quality focus is the bedrock.`},
    {q: String.raw`"Elicitation" is best described as`, o: [String.raw`A framework activity`, String.raw`An umbrella activity`, String.raw`A software engineering action inside communication`, String.raw`A single task`], a: 2, w: String.raw`Elicitation (requirements gathering) is an action of the communication activity and is carried out by a task set. It is not one of the five activities, and it is bigger than one task.`},
    {q: String.raw`Embedded software is software that`, o: [String.raw`Uses non-numerical algorithms`, String.raw`Resides in read-only memory and controls products and systems`, String.raw`Services other programs`, String.raw`Runs only in a browser`], a: 1, w: String.raw`Embedded software lives in ROM/flash and controls devices. Non-numerical algorithms describe AI software; servicing other programs is system software.`},
    {q: String.raw`Which management myth is answered by Brooks' observation?`, o: [String.raw`Standards books are enough`, String.raw`Adding programmers to a late project helps it catch up`, String.raw`Outsourcing lets us relax`, String.raw`Software is easy to change`], a: 1, w: String.raw`Adding people to a late project makes it later: newcomers need training and communication paths grow. The other options are different myths.`},
    {q: String.raw`Modeling the payment module while constructing the catalogue module is an example of which process flow?`, o: [String.raw`Linear`, String.raw`Iterative`, String.raw`Evolutionary`, String.raw`Parallel`], a: 3, w: String.raw`Parallel flow runs activities at the same time for different parts. Iterative repeats an activity; evolutionary repeats whole circuits; linear runs each once.`},
    {q: String.raw`A legacy system is moved to a cloud platform without new features. This evolution is called`, o: [String.raw`Enhancement`, String.raw`Adaptation`, String.raw`Extension`, String.raw`Re-engineering for new business rules`], a: 1, w: String.raw`Adapting meets a new computing environment. Enhancement adds business requirements; extension adds interoperability with modern systems or databases.`},
    {q: String.raw`Which element is NOT part of Ambler's process pattern template?`, o: [String.raw`Initial context`, String.raw`Resulting context`, String.raw`Known uses`, String.raw`Source code listing`], a: 3, w: String.raw`The template has name, intent, type, initial context, problem, solution, resulting context, related patterns and known uses. Code is not part of a process pattern.`},
    {q: String.raw`Spot the error: "Umbrella activities are done once, after deployment, to check quality."`, o: [String.raw`Nothing is wrong`, String.raw`They run throughout the process, not once at the end`, String.raw`They run only during planning`, String.raw`They are part of construction only`], a: 1, w: String.raw`Umbrella activities (risk, SQA, SCM, reviews, ...) apply across the entire process from the start, so they are not a final phase or limited to one activity.`}
  ],
  exam: [
    {q: 'Explain the generic process framework for software engineering. Describe the five framework activities and any six umbrella activities. Draw a neat diagram.', m: 10, ans: String.raw`<p><b>Definition (1 mark).</b> A software process is a framework for the activities, actions and tasks needed to build high-quality software. The generic process framework defines a small set of framework activities that apply to every project, plus umbrella activities that span the whole process.</p>
<p><b>Diagram (2 marks).</b> Draw the box "Software process" containing "Umbrella activities" across the top and "Process framework" below with Framework activity 1..n, each containing SE actions, each defined by a task set (work tasks, work products, QA points, milestones).</p>
<p><b>Five framework activities (5 marks, one each):</b></p>
<ol><li><b>Communication</b>: understand stakeholders' objectives and gather requirements.</li>
<li><b>Planning</b>: software project plan: tasks, risks, resources, work products, schedule.</li>
<li><b>Modeling</b>: analysis and design models to understand requirements and the solution.</li>
<li><b>Construction</b>: code generation and testing.</li>
<li><b>Deployment</b>: deliver, support, collect feedback.</li></ol>
<p><b>Umbrella activities (2 marks, any six):</b> project tracking and control; risk management; software quality assurance; technical reviews; measurement; software configuration management; reusability management; work product preparation and production.</p>
<p>Conclude: different process models (waterfall, spiral, UP, agile) use the same activities but arrange them in different process flows: linear, iterative, evolutionary or parallel.</p>`},
    {q: 'State the characteristics of software. Explain with a neat graph why software does not wear out but deteriorates.', m: 6, ans: String.raw`<p><b>Characteristics (3 marks):</b> (1) software is developed or engineered, not manufactured; (2) software does not wear out but deteriorates; (3) most software is custom built rather than assembled from components (though component reuse is increasing).</p>
<p><b>Graph and explanation (3 marks):</b> plot failure rate against time. The <i>idealised</i> curve starts high (latent defects found and fixed) and flattens. In reality, each change request introduces new defects as side effects, causing a spike; before the curve can settle, another change arrives. The minimum failure rate slowly rises: the software has deteriorated. Hardware, by contrast, follows the bathtub curve and physically wears out; software has no spare parts, so every failure points to a design or coding error.</p>`},
    {q: 'Differentiate the four process flows with sketches and give one suitable type of project for each.', m: 8, ans: String.raw`<div class="tw"><table><tr><th class="l">Flow</th><th class="l">How activities are ordered</th><th class="l">Suitable project</th></tr>
<tr><td class="l">Linear</td><td class="l">Communication to deployment once, in sequence</td><td class="l">Well-understood enhancement, e.g. a tax-rule update to accounting software</td></tr>
<tr><td class="l">Iterative</td><td class="l">One or more activities repeated before proceeding</td><td class="l">Projects where design must be refined before coding, e.g. a library management system</td></tr>
<tr><td class="l">Evolutionary</td><td class="l">Circular; each circuit releases a more complete version</td><td class="l">Product that grows, e.g. a mobile app released in versions</td></tr>
<tr><td class="l">Parallel</td><td class="l">One or more activities run at the same time as others</td><td class="l">Large system split among teams, e.g. modeling the payment module while constructing the catalogue module</td></tr></table></div>
<p>Sketch each flow as boxes C, P, M, Cn, D with: straight arrows (linear); back-arrows (iterative); an ellipse with "increment released" (evolutionary); a fork where modeling and construction overlap (parallel). 2 marks per flow (1 sketch, 1 explanation/example).</p>`},
    {q: String.raw`What are software myths? Explain any two management myths, one customer myth and two practitioner myths, giving the reality for each.`, m: 10, ans: String.raw`<p><b>Definition (1 mark).</b> Software myths are widely held but false beliefs about software and how it is built. They spread misinformation and lead to bad management and technical decisions. Your slides group them as management, customer and practitioner myths.</p>
<div class="tw"><table><tr><th class="l">Type</th><th class="l">Myth</th><th class="l">Reality</th></tr>
<tr><td class="l">Management</td><td class="l">We have a book of standards; that is enough</td><td class="l">Often unused, out of date or incomplete; a standard helps only if practised</td></tr>
<tr><td class="l">Management</td><td class="l">If late, add more programmers</td><td class="l">Adding people to a late project makes it later (training, more communication paths)</td></tr>
<tr><td class="l">Customer</td><td class="l">A general statement of objectives is enough to start coding</td><td class="l">Ambiguous objectives cause failure; detailed requirements need continuous communication</td></tr>
<tr><td class="l">Practitioner</td><td class="l">Once the program runs, the job is done</td><td class="l">60 to 80% of effort is spent after first delivery (maintenance)</td></tr>
<tr><td class="l">Practitioner</td><td class="l">SE creates useless documentation and slows us down</td><td class="l">SE is about quality; better quality means less rework and faster delivery</td></tr></table></div>
<p><b>Marks:</b> definition 1; each myth with reality about 1.8 (5 myths = 9). End with: recognising myths early avoids poor planning, unrealistic schedules and quality problems.</p>`},
    {q: String.raw`Explain software engineering as a layered technology with a neat diagram. Why is process called the foundation layer?`, m: 5, ans: String.raw`<p><b>Diagram (1 mark):</b> four stacked layers, bottom to top: a quality focus, process, methods, tools.</p>
<ul><li><b>Quality focus</b> (bedrock): organisational commitment to quality (TQM, Six Sigma); continuous improvement culture.</li>
<li><b>Process</b> (foundation): glue that holds the layers together; defines the framework, the work products, milestones, quality assurance and change management.</li>
<li><b>Methods</b>: technical how-to's: communication, requirements analysis, design modelling, construction, testing, support.</li>
<li><b>Tools</b>: automated or semi-automated support (CASE tools, IDEs, version control).</li></ul>
<p><b>Why foundation (1 mark):</b> methods and tools are applied inside the process; the process decides which method is used when, what is produced and how progress and quality are controlled, enabling rational and timely development.</p>`},
    {q: String.raw`What is a task set? Give suitable task sets for the requirements-gathering action of (a) a small project and (b) a large, complex project.`, m: 6, ans: String.raw`<p><b>Definition (1 mark):</b> a task set defines the actual work needed to achieve the objectives of a software engineering action: the work tasks, the work products, the quality assurance points and the project milestones.</p>
<p><b>(a) Small project (2 marks):</b> 1. make a list of stakeholders; 2. invite them to an informal meeting; 3. ask each to list required features and functions; 4. discuss and build a final list; 5. prioritise; 6. note areas of uncertainty.</p>
<p><b>(b) Large project (3 marks):</b> 1. list stakeholders; 2. interview each separately; 3. build a preliminary list of functions and features; 4. schedule facilitated application specification meetings; 5. conduct them; 6. produce informal user scenarios in each; 7. refine scenarios with feedback; 8. build a revised requirements list; 9. prioritise using quality function deployment; 10. package requirements for incremental delivery; 11. note constraints and restrictions; 12. discuss validation methods.</p>
<p>Both achieve requirements gathering; they differ in depth and formality. The team picks the task set that fits the project and team while keeping quality and agility.</p>`},
    {q: String.raw`What is artificial intelligence software? Explain why its development raises special software engineering concerns and which kind of process model suits it.`, m: 5, ans: String.raw`<p><b>Definition (1 mark):</b> AI software uses non-numerical algorithms to solve complex problems that are not amenable to computation or straightforward analysis: robotics, expert systems, pattern (image and voice) recognition, neural networks, theorem proving and game playing.</p>
<p><b>Concerns (3 marks):</b> (1) behaviour is learned from data, so data quality and quantity become requirements; (2) results are probabilistic, so acceptance criteria are accuracy targets ("at least 95% of images classified correctly") rather than exact outputs; (3) models drift after deployment, so monitoring and retraining must be planned; (4) explainability and bias must be reviewed.</p>
<p><b>Process (1 mark):</b> an iterative, evolutionary process (prototyping or spiral, or agile sprints) suits it, because the achievable accuracy is unknown at the start and the model must be refined in cycles; a strict waterfall does not.</p>`},
    {q: String.raw`What is a process pattern? Give its template and develop a process pattern for the problem "two stakeholders have mutually conflicting requirements".`, m: 8, ans: String.raw`<p><b>Definition (2 marks):</b> a process pattern describes a process-related problem met during software engineering, the environment in which it is met, and one or more proven solutions. Patterns can be combined to describe a whole process. Types: <b>task</b> pattern (one action or task), <b>stage</b> pattern (one framework activity), <b>phase</b> pattern (the sequence of activities, e.g. spiral or prototyping).</p>
<p><b>Template (2 marks):</b> pattern name, intent, type, initial context, problem, solution, resulting context, related patterns, known uses.</p>
<p><b>Pattern (4 marks):</b></p>
<ul><li><b>Name:</b> ResolveConflictingRequirements. <b>Intent:</b> reach one agreed requirements set. <b>Type:</b> task pattern.</li>
<li><b>Initial context:</b> stakeholders identified; requirements collected; two of them conflict.</li>
<li><b>Problem:</b> the team cannot proceed without risking rework or building for one side.</li>
<li><b>Solution:</b> record each view with its business reason; hold a facilitated negotiation meeting; rank options by value, cost and risk; propose a win-win compromise or prototype both options; record the decision and get sign-off.</li>
<li><b>Resulting context:</b> an agreed, prioritised requirement with rationale.</li>
<li><b>Related patterns:</b> Negotiation, RequirementsUnclear (prototype). <b>Known uses:</b> products with both marketing and engineering sponsors.</li></ul>`}
  ]
});

COURSE.lessons.push({
  id: 'm1-2',
  mod: 1,
  title: 'Process assessment and process improvement (CMMI, SPICE, PSP, TSP, SPI)',
  min: 25,
  hy: true,
  html: String.raw`
<p class="lead">Having a process does not guarantee good software. Process assessment checks how good the current process is; process improvement (SPI) uses that result to make it better. CMMI levels are the classic exam item.</p>

<h2>1. Process assessment</h2>
<div class="box"><p class="t">Key idea</p>
<p>The existence of a software process is no guarantee that software will be delivered on time, meet the customer's needs or have long-term quality. <b>Process assessment</b> examines the current state of the process against a set of basic criteria known to be essential for successful software engineering, <b>with the intention of improving it</b>. It does not rate the product itself. Modern practice assesses processes with <b>numeric measures (metrics, software analytics)</b>.</p></div>
<p>From your slides: Software process &rarr; is examined by &rarr; <b>process assessment</b> &rarr; which identifies capabilities and risk (leads to <b>capability determination</b>) and identifies modifications to (leads to <b>process improvement</b>); capability determination motivates process improvement.</p>
<svg viewBox="0 0 520 175" class="fig" role="img" aria-label="Software process is examined by process assessment, which leads to capability determination and process improvement; capability determination motivates improvement">
<defs><marker id="p12a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-acc"/></marker></defs>
<rect x="190" y="8" width="140" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="260" y="28" font-size="12" text-anchor="middle" class="t-blue">Software process</text>
<rect x="175" y="70" width="170" height="30" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="260" y="90" font-size="12" text-anchor="middle" class="t-amber">Process assessment</text>
<rect x="10" y="132" width="180" height="30" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="100" y="152" font-size="12" text-anchor="middle" class="t-purple">Capability determination</text>
<rect x="330" y="132" width="180" height="30" rx="6" class="s-green f-green" stroke-width="2"/><text x="420" y="152" font-size="12" text-anchor="middle" class="t-green">Process improvement</text>
<line x1="260" y1="38" x2="260" y2="68" class="s-acc" stroke-width="1.5" marker-end="url(#p12a)"/>
<line x1="215" y1="100" x2="132" y2="130" class="s-acc" stroke-width="1.5" marker-end="url(#p12a)"/>
<line x1="305" y1="100" x2="388" y2="130" class="s-acc" stroke-width="1.5" marker-end="url(#p12a)"/>
<line x1="190" y1="147" x2="328" y2="147" class="s-acc" stroke-width="1.5" marker-end="url(#p12a)"/>
<text x="268" y="58" font-size="11" class="t-mute">is examined by</text>
<text x="105" y="112" font-size="11" class="t-mute">identifies capabilities and risk</text>
<text x="330" y="112" font-size="11" class="t-mute">identifies modifications</text>
<text x="226" y="141" font-size="11" class="t-mute">motivates</text>
</svg>

<h3>Approaches to software process assessment (from your slides)</h3>
<div class="tw"><table>
<tr><th class="l">Approach</th><th class="l">What it is</th></tr>
<tr><td class="l">SCAMPI (Standard CMMI Assessment Method for Process Improvement)</td><td class="l">Five-step assessment: initiating, diagnosing, establishing, acting, learning. Uses the SEI CMMI as the basis.</td></tr>
<tr><td class="l">CBA IPI (CMM-Based Appraisal for Internal Process Improvement)</td><td class="l">Diagnostic technique for an organisation's relative maturity, based on the SEI CMM.</td></tr>
<tr><td class="l">SPICE (ISO/IEC 15504)</td><td class="l">International standard defining requirements for software process assessment; helps an organisation make an objective evaluation of a process.</td></tr>
<tr><td class="l">ISO 9001:2000 for software</td><td class="l">Generic quality-management standard applied to software organisations to improve the quality of products, systems or services.</td></tr>
</table></div>

<h2>2. CMMI: Capability Maturity Model Integration</h2>
<p>Developed by the <b>SEI (Software Engineering Institute, Carnegie Mellon)</b>. It assesses the process an organisation follows and rates it by levels. It is a process meta-model that can be used in two ways:</p>
<div class="tw"><table>
<tr><th class="l"></th><th class="l">Continuous representation</th><th class="l">Staged representation</th></tr>
<tr><td class="l">Levels called</td><td class="l"><b>Capability levels</b> 0 to 5</td><td class="l"><b>Maturity levels</b> 1 to 5</td></tr>
<tr><td class="l">Rated</td><td class="l">Each <b>process area</b> separately, against specific goals and practices (2 dimensions)</td><td class="l">The organisation as a whole</td></tr>
<tr><td class="l">Use when</td><td class="l">You want to pick the improvements that best meet business objectives and minimise risk</td><td class="l">You have no clue how to start improving; it suggests what others found helpful to do first</td></tr>
</table></div>

<h3>Capability levels (continuous model, from your slides)</h3>
<svg viewBox="0 0 520 215" class="fig" role="img" aria-label="CMMI capability levels as a staircase from 0 Incomplete to 5 Optimized">
<g font-size="11" text-anchor="middle">
<rect x="10" y="170" width="80" height="35" rx="4" class="s-red f-red"/><text x="50" y="184" class="t-red" font-weight="bold">0</text><text x="50" y="198" class="t-red">Incomplete</text>
<rect x="95" y="140" width="80" height="65" rx="4" class="s-amber f-amber"/><text x="135" y="154" class="t-amber" font-weight="bold">1</text><text x="135" y="168" class="t-amber">Performed</text>
<rect x="180" y="110" width="80" height="95" rx="4" class="s-teal f-teal"/><text x="220" y="124" class="t-teal" font-weight="bold">2</text><text x="220" y="138" class="t-teal">Managed</text>
<rect x="265" y="80" width="80" height="125" rx="4" class="s-blue f-blue"/><text x="305" y="94" class="t-blue" font-weight="bold">3</text><text x="305" y="108" class="t-blue">Defined</text>
<rect x="350" y="50" width="80" height="155" rx="4" class="s-purple f-purple"/><text x="390" y="64" class="t-purple" font-weight="bold">4</text><text x="390" y="78" class="t-purple">Quantitatively</text><text x="390" y="91" class="t-purple">managed</text>
<rect x="435" y="20" width="80" height="185" rx="4" class="s-green f-green"/><text x="475" y="34" class="t-green" font-weight="bold">5</text><text x="475" y="48" class="t-green">Optimized</text>
<text x="135" y="40" class="t-mute">more control, measurement and</text><text x="135" y="54" class="t-mute">improvement as you climb</text>
</g></svg>
<div class="tw"><table>
<tr><th>Level</th><th class="l">Name</th><th class="l">Meaning</th></tr>
<tr><td>0</td><td class="l">Incomplete</td><td class="l">Process is ad hoc; objectives and goals of the process area are not known or not met</td></tr>
<tr><td>1</td><td class="l">Performed</td><td class="l">Goals, objectives, work tasks and work products are carried out</td></tr>
<tr><td>2</td><td class="l">Managed</td><td class="l">Activities are monitored, reviewed, evaluated and controlled</td></tr>
<tr><td>3</td><td class="l">Defined</td><td class="l">Activities are standardised, integrated and documented (tailored from the organisation's standard process)</td></tr>
<tr><td>4</td><td class="l">Quantitatively managed</td><td class="l">Metrics and indicators measure the process and product quality</td></tr>
<tr><td>5</td><td class="l">Optimized</td><td class="l">Continuous process improvement from quantitative feedback; innovative ideas, statistical quality control</td></tr>
</table></div>
<p><b>Staged maturity levels</b> (not on your slides but asked in some papers): 1 Initial, 2 Managed, 3 Defined, 4 Quantitatively managed, 5 Optimizing. Memory hook: "I Must Do Quality Optimisation".</p>

<h2>3. Personal and Team Software Process</h2>
<div class="tw"><table>
<tr><th class="l">PSP (Personal Software Process)</th><th class="l">TSP (Team Software Process)</th></tr>
<tr><td class="l">Discipline for one engineer: measure your own work products and quality.<br>Framework activities: <b>Planning, High-level design, High-level design review, Development, Postmortem</b>.</td>
<td class="l">Goals: build <b>self-directed teams</b> (3 to about 20 engineers) that plan and track their work; motivate the teams; make <b>CMM level 5 behaviour normal</b> to accelerate SPI; give improvement guidance to high-maturity organisations; help universities teach team skills.<br>Activities: project launch, high-level design, implementation, integration and test, postmortem.</td></tr>
</table></div>

<h2>4. Software process improvement (SPI)</h2>
<div class="box"><p class="t">SPI framework (Pressman)</p>
<p>An SPI framework defines (1) the characteristics an effective process must have, (2) a method to assess whether they are present, (3) a mechanism to summarise the assessment results, and (4) a strategy to help the organisation implement the characteristics found weak or missing. SPI implies a defined process, an organisational approach and a strategy for improvement.</p></div>
<h3>The SPI road map (5 iterative activities)</h3>
<ol>
<li><b>Assessment and gap analysis</b> ("look in the mirror"): find strengths and weaknesses of the current process; the gap is between current practice and best practice.</li>
<li><b>Education and training</b> ("get smarter"): train managers and practitioners in the concepts and methods.</li>
<li><b>Selection and justification</b>: choose the process model, methods and tools that best fit, and justify the cost (return on investment).</li>
<li><b>Installation / migration</b>: install a new process or migrate step by step from the "as-is" process through a transitional process to the "to-be" process (software process redesign).</li>
<li><b>Evaluation</b>: measure whether the changes were adopted and whether quality, cost and time improved; feed back into the next cycle.</li>
</ol>
<p>The SEI's <b>IDEAL</b> model gives a similar roadmap: <b>I</b>nitiating, <b>D</b>iagnosing, <b>E</b>stablishing, <b>A</b>cting, <b>L</b>earning. Risk management for SPI and critical success factors (management commitment, staff involvement, process integration, a customised SPI strategy) round it off.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A company plans every project in detail, tracks schedule and cost weekly and reviews work products, but each team uses its own procedures and nothing is written as an organisation standard. No metrics are collected. Which CMMI capability level fits, and what must it do to move up one level?</p>
<p class="sol">Solution</p>
<ol>
<li>Activities are monitored, reviewed, evaluated and controlled: that is level 2, Managed.</li>
<li>Not standardised or documented across the organisation, so it is not yet level 3.</li>
<li>To reach level 3 (Defined) it must document a standard organisational process and integrate it, then tailor it for each project.</li>
</ol>
<p class="ans">Answer: Level 2 Managed; standardise and document the process to reach Level 3 Defined.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A start-up with no idea where to start improving asks whether to use the continuous or staged CMMI representation. Advise.</p>
<p class="sol">Solution</p>
<ol>
<li>The continuous representation lets you choose particular process areas; this assumes you know which areas matter.</li>
<li>The staged representation suggests the order other organisations found helpful (maturity levels 1 to 5).</li>
<li>The start-up does not know where to begin.</li>
</ol>
<p class="ans">Answer: staged representation.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Map these SPI actions to road-map activities: (a) running a two-day workshop on code reviews, (b) measuring defect density for six months after adopting reviews, (c) interviewing teams to find that testing is skipped under deadline pressure, (d) moving one team at a time to the new review process.</p>
<p class="sol">Solution</p>
<ol>
<li>(a) Education and training.</li>
<li>(b) Evaluation.</li>
<li>(c) Assessment and gap analysis.</li>
<li>(d) Installation/migration (incremental migration).</li>
</ol>
<p class="ans">Answer: (a) training, (b) evaluation, (c) assessment, (d) migration.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying assessment checks whether the <i>software</i> is good. It checks the <i>process</i>.</li>
<li>Mixing the two scales: capability levels run 0 to 5 (continuous, per process area); maturity levels run 1 to 5 (staged, whole organisation). Level 0 exists only in the continuous model.</li>
<li>Your slides spell level 5 "Optimized"; CMMI documents use "Optimizing". Either is accepted.</li>
<li>PSP is for an individual, TSP for a team. Do not swap them.</li>
</ul></div>

<h2>5. Going deeper</h2>
<h3>The SPI road map and the SEI IDEAL model side by side</h3>
<svg viewBox="0 0 600 210" class="fig" role="img" aria-label="SPI road map: assessment, education, selection, installation, evaluation, repeated; below it the IDEAL model: initiating, diagnosing, establishing, acting, learning">
<defs><marker id="p12b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-acc"/></marker></defs>
<g font-size="11" text-anchor="middle">
<rect x="6" y="20" width="108" height="42" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="60" y="38" class="t-amber">1 Assessment &amp;</text><text x="60" y="53" class="t-amber">gap analysis</text>
<rect x="126" y="20" width="108" height="42" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="180" y="38" class="t-blue">2 Education &amp;</text><text x="180" y="53" class="t-blue">training</text>
<rect x="246" y="20" width="108" height="42" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="300" y="38" class="t-purple">3 Selection &amp;</text><text x="300" y="53" class="t-purple">justification</text>
<rect x="366" y="20" width="108" height="42" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="420" y="38" class="t-teal">4 Installation /</text><text x="420" y="53" class="t-teal">migration</text>
<rect x="486" y="20" width="108" height="42" rx="6" class="s-green f-green" stroke-width="2"/><text x="540" y="38" class="t-green">5 Evaluation</text><text x="540" y="53" class="t-green">(measure gains)</text>
<line x1="114" y1="41" x2="124" y2="41" class="s-acc" stroke-width="1.5" marker-end="url(#p12b)"/>
<line x1="234" y1="41" x2="244" y2="41" class="s-acc" stroke-width="1.5" marker-end="url(#p12b)"/>
<line x1="354" y1="41" x2="364" y2="41" class="s-acc" stroke-width="1.5" marker-end="url(#p12b)"/>
<line x1="474" y1="41" x2="484" y2="41" class="s-acc" stroke-width="1.5" marker-end="url(#p12b)"/>
<path d="M540 62 V84 H60 V64" class="s-acc" fill="none" stroke-width="1.5" marker-end="url(#p12b)"/>
<text x="300" y="98" class="t-mute">repeat the cycle: continuous improvement</text>
<text x="300" y="126" class="t-acc" font-weight="bold" font-size="12">SEI IDEAL model</text>
<circle cx="60" cy="160" r="20" class="s-amber f-amber" stroke-width="2"/><text x="60" y="165" class="t-amber" font-size="14" font-weight="bold">I</text><text x="60" y="198" fill="currentColor">Initiating</text>
<circle cx="180" cy="160" r="20" class="s-red f-red" stroke-width="2"/><text x="180" y="165" class="t-red" font-size="14" font-weight="bold">D</text><text x="180" y="198" fill="currentColor">Diagnosing</text>
<circle cx="300" cy="160" r="20" class="s-purple f-purple" stroke-width="2"/><text x="300" y="165" class="t-purple" font-size="14" font-weight="bold">E</text><text x="300" y="198" fill="currentColor">Establishing</text>
<circle cx="420" cy="160" r="20" class="s-teal f-teal" stroke-width="2"/><text x="420" y="165" class="t-teal" font-size="14" font-weight="bold">A</text><text x="420" y="198" fill="currentColor">Acting</text>
<circle cx="540" cy="160" r="20" class="s-green f-green" stroke-width="2"/><text x="540" y="165" class="t-green" font-size="14" font-weight="bold">L</text><text x="540" y="198" fill="currentColor">Learning</text>
</g></svg>
<p>The SCAMPI assessment on your slide follows the same five IDEAL steps (initiating, diagnosing, establishing, acting, learning).</p>

<h3>Which framework rates what?</h3>
<div class="tw"><table>
<tr><th class="l">Approach</th><th class="l">What is assessed</th><th class="l">Result</th></tr>
<tr><td class="l b">CMMI staged (SCAMPI)</td><td class="l">The whole organisation</td><td class="l g">One maturity level 1 to 5</td></tr>
<tr><td class="l b">CMMI continuous</td><td class="l">Each process area separately</td><td class="l g">A capability level 0 to 5 per area (a profile)</td></tr>
<tr><td class="l p">SPICE ISO/IEC 15504</td><td class="l">Individual processes, international standard</td><td class="l y">Capability rating per process</td></tr>
<tr><td class="l p">ISO 9001:2000</td><td class="l">The quality-management system</td><td class="l y">Certified or not (pass/fail)</td></tr>
<tr><td class="l">PSP</td><td class="l">One engineer's own work</td><td class="l">Personal measures: time, size, defects</td></tr>
<tr><td class="l">TSP</td><td class="l">A self-directed team (about 3 to 20)</td><td class="l">Team plan and tracked quality data</td></tr>
</table></div>

<h3>Step through: one company climbs the capability levels</h3>
<p>Follow the <b>testing</b> process area at a small firm as it improves.</p>
<div class="steps">
<div class="st"><b>Level 0, Incomplete.</b> Testing happens only "if there is time". Nobody knows what testing is supposed to achieve.</div>
<div class="st"><b>Level 1, Performed.</b> Every release is now tested and a test report is produced: the goals of the area are met, though each tester works differently.</div>
<div class="st"><b>Level 2, Managed.</b> Test work is planned, the lead monitors progress weekly, test reports are reviewed and the activity is controlled against the plan.</div>
<div class="st"><b>Level 3, Defined.</b> The firm writes one organisation-wide test process (templates, entry and exit criteria); each project tailors it. Activities are standardised, integrated and documented.</div>
<div class="st"><b>Level 4, Quantitatively managed.</b> Metrics are collected: defects found per test hour, defect leakage to customers. Targets are set and the process is controlled with these numbers.</div>
<div class="st"><b>Level 5, Optimized.</b> The data show many defects come from unclear requirements, so the firm pilots test-first development, measures the effect, and adopts it: continuous, data-driven improvement.</div>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Two engineers argue. A: "Our team is CMMI level 3." B: "No, our requirements management area is at capability level 3 but configuration management is at level 1." Which representation is each using, and can both be right?</p>
<p class="sol">Solution</p>
<ol>
<li>A gives one number for the whole organisation: the staged representation (maturity level).</li>
<li>B gives a level per process area: the continuous representation (capability profile).</li>
<li>Under the staged model an organisation needs all level-2 and level-3 process areas satisfied to be maturity level 3. A level-1 configuration management area means it cannot be maturity level 3.</li>
</ol>
<p class="ans">Answer: A is staged, B is continuous; B's data shows A's claim is wrong.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Place these in IDEAL order and name the phase: (a) pilot the new review process on one project; (b) get the director to sponsor the effort and set goals; (c) write the improvement action plan; (d) run an assessment that finds design reviews are skipped; (e) record lessons and decide the next improvement.</p>
<p class="sol">Solution</p>
<ol>
<li>Initiating: (b) sponsorship and goals.</li>
<li>Diagnosing: (d) assessment of the current state.</li>
<li>Establishing: (c) priorities and action plan.</li>
<li>Acting: (a) pilot and deploy the solution.</li>
<li>Learning: (e) analyse and plan the next cycle.</li>
</ol>
<p class="ans">Answer: b, d, c, a, e.</p></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>For a 10-mark CMMI question: definition of assessment (1), CMMI origin SEI (1), the two representations with a 3-row comparison (2), six levels with one line each plus the staircase diagram (6). The staircase diagram earns marks quickly.</p></div>

<h3>Try it first</h3>
<div class="reveal"><p><b>Q1.</b> A team measures defects per KLOC and uses the numbers to control its process, but does not yet run experiments to improve it. Which capability level?</p><button type="button" class="btn">Show answer</button><div hidden><p>Level 4, Quantitatively managed. Level 5 would add continuous improvement driven by that quantitative feedback (innovation, piloting changes).</p></div></div>
<div class="reveal"><p><b>Q2.</b> Why can a CMMI level-5 company still ship a late, buggy product?</p><button type="button" class="btn">Show answer</button><div hidden><p>Assessment rates the process, not a specific product. A mature process makes good results more likely and predictable, but poor requirements, a weak team on one project, or an unmanaged risk can still cause failure. "The existence of a process is no guarantee" of on-time, high-quality software.</p></div></div>
<div class="reveal"><p><b>Q3.</b> Give two critical success factors for SPI.</p><button type="button" class="btn">Show answer</button><div hidden><p>Any two of: management commitment and support; staff involvement; process integration and understanding; a customised SPI strategy; good management of the SPI project itself.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Process assessment checks...</div><div class="bk">The current state of the process against essential criteria, to improve it. Not the product.</div></div>
<div class="flip"><div class="fr">CMMI capability levels 0-5</div><div class="bk">Incomplete, Performed, Managed, Defined, Quantitatively managed, Optimized.</div></div>
<div class="flip"><div class="fr">Continuous vs staged</div><div class="bk">Continuous: capability level per process area (0-5). Staged: one maturity level for the organisation (1-5).</div></div>
<div class="flip"><div class="fr">4 assessment approaches on your slide</div><div class="bk">SCAMPI, CBA IPI, SPICE (ISO/IEC 15504), ISO 9001:2000.</div></div>
<div class="flip"><div class="fr">PSP activities</div><div class="bk">Planning, high-level design, high-level design review, development, postmortem.</div></div>
<div class="flip"><div class="fr">TSP goal in one line</div><div class="bk">Self-directed teams that plan and track work, making CMM level-5 behaviour normal.</div></div>
<div class="flip"><div class="fr">SPI road map (5)</div><div class="bk">Assessment and gap analysis, education and training, selection and justification, installation/migration, evaluation.</div></div>
<div class="flip"><div class="fr">IDEAL</div><div class="bk">Initiating, Diagnosing, Establishing, Acting, Learning.</div></div>
</div>
`,
  quiz: [
    {q: 'Process assessment primarily evaluates', o: ['The quality of the delivered software', 'The current state of the software process, in order to improve it', 'Programmer salaries', 'Hardware performance'], a: 1, w: 'It does not specify product quality; it checks the process with the intention of improving it.'},
    {q: 'CMMI was developed by', o: ['IEEE', 'ISO', 'SEI (Carnegie Mellon)', 'ACM'], a: 2, w: 'The Software Engineering Institute.'},
    {q: 'In the CMMI continuous model, "metrics and indicators are available to measure the process" describes level', o: ['2 Managed', '3 Defined', '4 Quantitatively managed', '5 Optimized'], a: 2, w: 'Level 4 is quantitatively managed.'},
    {q: 'Which CMMI representation uses capability levels for each process area?', o: ['Staged', 'Continuous', 'SPICE', 'IDEAL'], a: 1, w: 'Continuous model: capability levels 0 to 5 per process area.'},
    {q: 'SPICE is', o: ['ISO/IEC 15504', 'ISO 9001', 'IEEE 830', 'SCAMPI'], a: 0, w: 'SPICE = ISO/IEC 15504 standard for process assessment.'},
    {q: 'Which is a PSP framework activity?', o: ['Sprint review', 'High-level design review', 'Inception', 'Refactoring'], a: 1, w: 'PSP: planning, high-level design, high-level design review, development, postmortem.'},
    {q: 'The first activity of the SPI road map is', o: ['Evaluation', 'Installation', 'Assessment and gap analysis', 'Selection and justification'], a: 2, w: 'You must know where you are (look in the mirror) before improving.'},
    {q: String.raw`"Activities are standardised, integrated and documented" describes CMMI level`, o: [String.raw`1 Performed`, String.raw`2 Managed`, String.raw`3 Defined`, String.raw`4 Quantitatively managed`], a: 2, w: String.raw`Level 3 Defined. Level 2 is about monitoring and control; level 4 adds metrics; level 1 only means the work gets done.`},
    {q: String.raw`Which level exists only in the continuous representation?`, o: [String.raw`Level 0 Incomplete`, String.raw`Level 2 Managed`, String.raw`Level 3 Defined`, String.raw`Level 5 Optimizing`], a: 0, w: String.raw`Capability levels start at 0; staged maturity levels start at 1 (Initial). Levels 2, 3 and 5 exist in both.`},
    {q: String.raw`The "D" in the SEI IDEAL model stands for`, o: [String.raw`Defining`, String.raw`Diagnosing`, String.raw`Deploying`, String.raw`Documenting`], a: 1, w: String.raw`IDEAL = Initiating, Diagnosing, Establishing, Acting, Learning. Diagnosing is the assessment of the current state.`},
    {q: String.raw`An organisation that wants to improve only its testing and requirements areas first should use`, o: [String.raw`Staged CMMI`, String.raw`Continuous CMMI`, String.raw`PSP`, String.raw`ISO 9001 certification`], a: 1, w: String.raw`The continuous representation lets you choose specific process areas. Staged fixes an order; PSP is personal; ISO 9001 certifies a whole quality system.`},
    {q: String.raw`Which is NOT a goal of TSP?`, o: [String.raw`Build self-directed teams`, String.raw`Make CMM level 5 behaviour normal`, String.raw`Measure one engineer's personal defect rate only`, String.raw`Give improvement guidance to high-maturity organisations`], a: 2, w: String.raw`Personal measurement is PSP. The other three are listed TSP goals.`},
    {q: String.raw`In the SPI road map, choosing a new review tool and showing its return on investment is`, o: [String.raw`Assessment and gap analysis`, String.raw`Education and training`, String.raw`Selection and justification`, String.raw`Evaluation`], a: 2, w: String.raw`Selection and justification picks the process, methods and tools and justifies their cost. Evaluation measures results after installation.`},
    {q: String.raw`Spot the error: "Process assessment certifies that the delivered software will be on time and bug-free."`, o: [String.raw`Correct as stated`, String.raw`Assessment checks the process, not the product's timeliness or quality`, String.raw`Assessment only applies to hardware`, String.raw`Assessment is done only after delivery`], a: 1, w: String.raw`Your slide: assessment does not specify the quality of the software or whether it will be delivered on time; it checks the process in order to improve it.`},
    {q: String.raw`Moving from the "as-is" process through a transitional process to the "to-be" process is called`, o: [String.raw`Gap analysis`, String.raw`Installation / migration`, String.raw`Capability determination`, String.raw`Postmortem`], a: 1, w: String.raw`Migration (process redesign) moves step by step to the new process. Gap analysis only finds the difference; postmortem is a PSP activity.`}
  ],
  exam: [
    {q: 'What is process assessment? Explain the CMMI with its two representations and the six capability levels.', m: 10, ans: String.raw`<p><b>Process assessment (2 marks):</b> examines the current software process against criteria known to be essential for success, with the intent of improving it; it does not judge the product's quality or timeliness. It leads to capability determination and process improvement. Approaches: SCAMPI, CBA IPI, SPICE (ISO/IEC 15504), ISO 9001:2000 for software.</p>
<p><b>CMMI (2 marks):</b> developed by SEI; assesses an organisation's process and rates it by levels. Two representations: <b>continuous</b> (capability levels 0 to 5 for each process area, choose improvements that meet business objectives) and <b>staged</b> (maturity levels 1 to 5 for the organisation; use when you do not know where to start).</p>
<p><b>Levels (6 marks, 1 each):</b> 0 Incomplete (ad hoc, goals unknown); 1 Performed (goals and work products achieved); 2 Managed (monitored, reviewed, evaluated, controlled); 3 Defined (standardised, integrated, documented); 4 Quantitatively managed (metrics measure process and quality); 5 Optimized (continuous improvement from quantitative feedback, innovation, statistical quality control). Draw the staircase.</p>`},
    {q: 'Explain the software process improvement (SPI) framework and its road map. How do PSP and TSP support SPI?', m: 10, ans: String.raw`<p><b>SPI framework (2 marks):</b> defines characteristics of an effective process, a method to assess them, a way to summarise results, and a strategy to fix weak areas.</p>
<p><b>Road map (5 marks):</b> (1) assessment and gap analysis; (2) education and training; (3) selection and justification (with ROI); (4) installation/migration (as-is, here-to-there, to-be process); (5) evaluation. Applied cyclically for continuous improvement. Mention IDEAL (initiating, diagnosing, establishing, acting, learning).</p>
<p><b>PSP and TSP (3 marks):</b> PSP improves the individual through planning, high-level design, design review, development and postmortem with personal measurement. TSP builds self-directed teams that plan and track work, makes CMM level 5 behaviour normal, and guides high-maturity organisations. Together they push improvement down to people and teams.</p>`},
    {q: String.raw`Differentiate the Personal Software Process (PSP) and the Team Software Process (TSP).`, m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">PSP</th><th class="l">TSP</th></tr>
<tr><td class="l">Scope</td><td class="l">One engineer</td><td class="l">A self-directed team (about 3 to 20 engineers)</td></tr>
<tr><td class="l">Aim</td><td class="l">Personal discipline: measure and improve own planning, size, time and defects</td><td class="l">Teams that plan and track their own work; CMM level 5 behaviour as normal</td></tr>
<tr><td class="l">Activities</td><td class="l">Planning, high-level design, high-level design review, development, postmortem</td><td class="l">Launch, high-level design, implementation, integration and test, postmortem</td></tr>
<tr><td class="l">Output</td><td class="l">Personal process data</td><td class="l">Team plan, team quality data, guidance for high-maturity organisations</td></tr></table></div>
<p>1 mark per row plus 1 for the conclusion: PSP improves individuals; TSP builds on PSP-trained engineers to improve teams, both feeding SPI.</p>`},
    {q: String.raw`List and explain the approaches to software process assessment given in your course.`, m: 6, ans: String.raw`<ol><li><b>SCAMPI</b> (Standard CMMI Assessment Method for Process Improvement): five steps (initiating, diagnosing, establishing, acting, learning) using the SEI CMMI as the basis. (1.5)</li>
<li><b>CBA IPI</b> (CMM-Based Appraisal for Internal Process Improvement): a diagnostic technique for judging an organisation's relative maturity, based on the SEI CMM. (1.5)</li>
<li><b>SPICE</b> (ISO/IEC 15504): an international standard defining requirements for software process assessment, helping objective evaluation of a process. (1.5)</li>
<li><b>ISO 9001:2000 for software</b>: a generic quality-management standard applied to software organisations to improve the quality of products, systems or services. (1.5)</li></ol>
<p>Introduce with one line: assessment examines the process against essential criteria to improve it; it leads to capability determination and process improvement.</p>`},
    {q: String.raw`A company documents every project's requirements in an organisation-wide template, reviews them, and tracks requirement changes weekly, but collects no numerical data. (a) What CMMI capability level is its requirements management area? (b) What must it do to reach the next two levels? (c) Would you advise the staged or continuous representation for this company and why?`, m: 8, ans: String.raw`<p><b>(a) 3 marks:</b> work is performed (level 1), monitored and controlled (level 2), and follows an organisation-wide standard (level 3 Defined). No metrics, so not level 4. Answer: <b>capability level 3, Defined</b>.</p>
<p><b>(b) 3 marks:</b> level 4 Quantitatively managed: define and collect metrics (requirements volatility per month, defects traced to requirements) and control the process with targets. Level 5 Optimized: use the data to drive continuous improvement, e.g. pilot prototyping for unstable areas and keep it if volatility drops.</p>
<p><b>(c) 2 marks:</b> continuous, because it already knows which area it wants to improve and can raise that area independently; staged would suit a company that has no idea where to start.</p>`},
    {q: String.raw`Differentiate the continuous and staged representations of CMMI.`, m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Continuous</th><th class="l">Staged</th></tr>
<tr><td class="l">Levels</td><td class="l">Capability levels 0 to 5</td><td class="l">Maturity levels 1 to 5</td></tr>
<tr><td class="l">Unit rated</td><td class="l">Each process area separately (2 dimensions: area and level)</td><td class="l">The organisation as a whole</td></tr>
<tr><td class="l">Result</td><td class="l">A capability profile</td><td class="l">One maturity number</td></tr>
<tr><td class="l">Use when</td><td class="l">Choosing improvements that meet business objectives and reduce risk</td><td class="l">No idea where to start: follow the order others found helpful</td></tr>
<tr><td class="l">Names</td><td class="l">0 Incomplete, 1 Performed, 2 Managed, 3 Defined, 4 Quantitatively managed, 5 Optimized</td><td class="l">1 Initial, 2 Managed, 3 Defined, 4 Quantitatively managed, 5 Optimizing</td></tr></table></div>`},
    {q: String.raw`"The existence of a software process is no guarantee that software will be delivered on time or meet the customer's needs." Explain this statement and describe how process assessment and improvement address it.`, m: 6, ans: String.raw`<p><b>Explanation (2 marks):</b> a process written on paper may not be followed, may be unsuitable for the project, or may be weak in key areas (testing skipped under pressure, no risk management). Process patterns must also be coupled with solid engineering practice.</p>
<p><b>Assessment (2 marks):</b> examines the actual process against criteria known to be essential (CMMI, SPICE, ISO 9001, SCAMPI), finds strengths and weaknesses and determines capability.</p>
<p><b>Improvement (2 marks):</b> SPI uses the results: assessment and gap analysis, training, selection and justification, installation/migration, evaluation, repeated. Success needs management commitment, staff involvement and a customised strategy. Measured processes make delivery more predictable.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm1-3',
  mod: 1,
  title: 'Prescriptive models: waterfall, incremental and RAD',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Prescriptive (traditional) process models prescribe a set of process elements and a predictable work flow. The waterfall model is the oldest; incremental and RAD keep its order but deliver in pieces. These three are half of CAT-1 question 1(b).</p>

<div class="box"><p class="t">Prescriptive process model</p>
<p>A model that defines a <b>predefined set of process elements</b> (framework activities, actions, tasks, work products, QA and change control) and a <b>predictable process flow</b>. They strive for structure and order. Process models may be <b>linear, incremental or evolutionary</b>.</p></div>

<h2>1. The waterfall model (classic life cycle, linear sequential model)</h2>
<svg viewBox="0 0 560 235" class="fig" role="img" aria-label="Waterfall model: communication, planning, modeling, construction, deployment as a descending staircase">
<defs><marker id="p13w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-acc"/></marker></defs>
<g font-size="12" text-anchor="middle">
<rect x="10" y="10" width="140" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="80" y="27" class="t-blue">Communication</text><text x="80" y="43" font-size="10" fill="currentColor">initiation, req. gathering</text>
<rect x="110" y="55" width="140" height="40" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="180" y="72" class="t-teal">Planning</text><text x="180" y="88" font-size="10" fill="currentColor">estimate, schedule, track</text>
<rect x="210" y="100" width="140" height="40" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="280" y="117" class="t-purple">Modeling</text><text x="280" y="133" font-size="10" fill="currentColor">analysis, design</text>
<rect x="310" y="145" width="140" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="380" y="162" class="t-amber">Construction</text><text x="380" y="178" font-size="10" fill="currentColor">code, test</text>
<rect x="410" y="190" width="140" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="480" y="207" class="t-green">Deployment</text><text x="480" y="223" font-size="10" fill="currentColor">delivery, support, feedback</text>
<path d="M150 30 H170 V53" class="s-acc" fill="none" stroke-width="1.5" marker-end="url(#p13w)"/>
<path d="M250 75 H270 V98" class="s-acc" fill="none" stroke-width="1.5" marker-end="url(#p13w)"/>
<path d="M350 120 H370 V143" class="s-acc" fill="none" stroke-width="1.5" marker-end="url(#p13w)"/>
<path d="M450 165 H470 V188" class="s-acc" fill="none" stroke-width="1.5" marker-end="url(#p13w)"/>
<text x="120" y="150" font-size="11" class="t-red">errors found late, at testing</text>
<text x="120" y="166" font-size="11" class="t-red">or review of working program</text>
</g></svg>
<p>Used when requirements are <b>well understood and reasonably stable</b>, work flows from communication to deployment in a linear way, e.g. well-defined adaptations to an existing system (accounting software changed for new government regulations). Royce's original 1970 model had feedback loops, but most organisations apply it strictly linearly.</p>
<div class="tw"><table>
<tr><th class="l">Strengths</th><th class="l">Weaknesses (Pressman's four problems first)</th></tr>
<tr><td class="l">1. Simple, easy to understand, plan and use<br>2. Well-defined stages and clear documentation (milestones)<br>3. Easy to manage; progress measurable at each phase<br>4. Works for small, well-understood projects with stable requirements<br>5. Analysis and testing are straightforward</td>
<td class="l">1. Real projects rarely follow the sequential flow<br>2. Customer finds it hard to state all requirements explicitly at the start<br>3. Customer must be patient: no working version until late<br>4. Major blunders may not be detected until the working program is reviewed<br>5. Testing late, customer approval at the end; poor at accommodating change; "blocking states" where team members wait for others</td></tr>
</table></div>
<h3>The V-model (a variation of waterfall)</h3>
<p>Pressman draws the waterfall as a <b>V</b> to show how quality assurance actions relate to earlier engineering work. Moving <b>down the left side</b>, requirements are refined into more detailed technical models; once code is generated the team moves <b>up the right side</b>, running tests that validate each model made on the way down.</p>
<svg viewBox="0 0 560 260" class="fig" role="img" aria-label="V-model: going down the left, requirements modeling, architectural design, component design, code generation; going up the right, unit, integration, system and acceptance testing, each validating the model at the same level">
<defs><marker id="p13v" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<g font-size="12" text-anchor="middle">
<rect x="10" y="15" width="140" height="32" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="80" y="36" class="t-blue">Requirements modeling</text>
<rect x="410" y="15" width="140" height="32" rx="6" class="s-green f-green" stroke-width="2"/><text x="480" y="36" class="t-green">Acceptance testing</text>
<line x1="408" y1="31" x2="152" y2="31" class="s-gray" stroke-dasharray="5 4" marker-end="url(#p13v)"/>
<rect x="45" y="65" width="140" height="32" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="115" y="86" class="t-blue">Architectural design</text>
<rect x="375" y="65" width="140" height="32" rx="6" class="s-green f-green" stroke-width="2"/><text x="445" y="86" class="t-green">System testing</text>
<line x1="373" y1="81" x2="187" y2="81" class="s-gray" stroke-dasharray="5 4" marker-end="url(#p13v)"/>
<rect x="80" y="115" width="140" height="32" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="150" y="136" class="t-blue">Component design</text>
<rect x="340" y="115" width="140" height="32" rx="6" class="s-green f-green" stroke-width="2"/><text x="410" y="136" class="t-green">Integration testing</text>
<line x1="338" y1="131" x2="222" y2="131" class="s-gray" stroke-dasharray="5 4" marker-end="url(#p13v)"/>
<rect x="115" y="165" width="140" height="32" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="185" y="186" class="t-amber">Code generation</text>
<rect x="305" y="165" width="140" height="32" rx="6" class="s-green f-green" stroke-width="2"/><text x="375" y="186" class="t-green">Unit testing</text>
<line x1="303" y1="181" x2="257" y2="181" class="s-gray" stroke-dasharray="5 4" marker-end="url(#p13v)"/>
<line x1="80" y1="47" x2="115" y2="65" class="s-blue" stroke-width="1.5"/>
<line x1="115" y1="97" x2="150" y2="115" class="s-blue" stroke-width="1.5"/>
<line x1="150" y1="147" x2="185" y2="165" class="s-blue" stroke-width="1.5"/>
<line x1="480" y1="47" x2="445" y2="65" class="s-green" stroke-width="1.5"/>
<line x1="445" y1="97" x2="410" y2="115" class="s-green" stroke-width="1.5"/>
<line x1="410" y1="147" x2="375" y2="165" class="s-green" stroke-width="1.5"/>
<rect x="210" y="215" width="140" height="30" rx="15" class="s-purple f-purple" stroke-width="2"/><text x="280" y="235" class="t-purple">Executable software</text>
<line x1="185" y1="197" x2="235" y2="215" class="s-amber" stroke-width="1.5"/><line x1="325" y1="215" x2="375" y2="197" class="s-green" stroke-width="1.5"/>
<text x="90" y="215" class="t-blue" font-size="11">down: refine models</text><text x="470" y="215" class="t-green" font-size="11">up: test each model</text>
</g></svg>
<p>Each test level on the right validates the model at the same height on the left (dashed arrows): acceptance tests check the requirements model, system tests the architecture, integration tests the component design and unit tests the code. Pressman: "there is no fundamental difference between the classic life cycle and the V-model"; the V only <b>visualises</b> how verification and validation are applied to earlier work. It is still linear.</p>
<div class="box note"><p class="t">Other books</p><p>Some texts draw a three-level V (requirements with acceptance, design with integration, detailed design with unit testing). Any consistent pairing that shows left-side models validated by right-side tests is accepted; label your levels.</p></div>

<h2>2. The incremental model</h2>
<svg viewBox="0 0 580 215" class="fig" role="img" aria-label="Incremental model: staggered linear sequences, each delivering an increment over calendar time">
<g font-size="11">
<line x1="40" y1="190" x2="570" y2="190" stroke="currentColor"/><text x="300" y="207" text-anchor="middle" fill="currentColor">Project calendar time</text>
<line x1="40" y1="190" x2="40" y2="10" stroke="currentColor"/><text x="14" y="100" transform="rotate(-90 14 100)" text-anchor="middle" fill="currentColor">Functionality and features</text>
<rect x="50" y="150" width="210" height="24" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="155" y="166" text-anchor="middle" class="t-blue">C | P | M | Cn | D</text><text x="266" y="166" class="t-blue">1st increment = core product</text>
<rect x="150" y="105" width="210" height="24" rx="4" class="s-teal f-teal" stroke-width="2"/><text x="255" y="121" text-anchor="middle" class="t-teal">C | P | M | Cn | D</text><text x="366" y="121" class="t-teal">2nd increment</text>
<rect x="250" y="60" width="210" height="24" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="355" y="76" text-anchor="middle" class="t-purple">C | P | M | Cn | D</text><text x="466" y="76" class="t-purple">increment n</text>
<text x="60" y="28" class="t-mute">C = communication, P = planning, M = modeling,</text><text x="60" y="42" class="t-mute">Cn = construction, D = deployment</text>
<path d="M260 150 Q280 140 285 131" class="s-amber" fill="none" stroke-dasharray="3 3"/><text x="290" y="145" class="t-amber" font-size="10">feedback plans next</text>
</g></svg>
<ul>
<li>Combines linear and parallel flows: a series of linear sequences staggered in time, each producing a deliverable <b>increment</b>.</li>
<li>The <b>first increment is the core product</b>: basic requirements addressed, supplementary features left out. The customer uses and evaluates it; the plan for the next increment is based on that feedback. Repeat until the complete product is delivered.</li>
<li>Use when initial requirements are reasonably well defined but there is a compelling need to provide limited functionality quickly, or when staff is not available for a full implementation by the deadline. Example: word processor: increment 1 file management, editing, document production; increment 2 more sophisticated editing; increment 3 spelling and grammar; increment 4 advanced page layout.</li>
</ul>
<div class="tw"><table>
<tr><th class="l">Strengths</th><th class="l">Weaknesses</th></tr>
<tr><td class="l">1. Working software early and continuously<br>2. Risk easier to manage, functionality added in pieces<br>3. Customer feedback after each increment<br>4. Changes accommodated between increments<br>5. Fewer people needed for the first increment</td><td class="l">1. Needs good planning and a sound architecture up front<br>2. Integration of increments can be complex<br>3. Total cost may be higher than waterfall<br>4. Not suitable if the system cannot be modularised</td></tr>
</table></div>

<h2>3. RAD: Rapid Application Development</h2>
<p>An incremental model with a <b>short development cycle</b>: a "high-speed" adaptation of the waterfall using <b>component-based construction</b>. A fully functional system in about <b>60 to 90 days</b> when requirements are well understood and scope is constrained.</p>
<svg viewBox="0 0 560 225" class="fig" role="img" aria-label="RAD model: communication and planning, then several teams each doing modeling and construction in parallel within 60 to 90 days, then deployment">
<defs><marker id="p13r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-acc"/></marker></defs>
<g font-size="11">
<rect x="6" y="80" width="86" height="36" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="49" y="102" text-anchor="middle" class="t-blue">Communication</text>
<rect x="104" y="80" width="70" height="36" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="139" y="102" text-anchor="middle" class="t-teal">Planning</text>
<rect x="190" y="10" width="270" height="56" rx="6" class="s-purple f-purple"/><text x="200" y="26" class="t-purple">Team 1: Modeling (business, data, process)</text><text x="200" y="42" fill="currentColor">Construction (component reuse,</text><text x="200" y="57" fill="currentColor">automatic code generation, testing)</text>
<rect x="190" y="72" width="270" height="56" rx="6" class="s-purple f-purple"/><text x="200" y="104" class="t-purple">Team 2: Modeling + Construction</text>
<rect x="190" y="134" width="270" height="56" rx="6" class="s-purple f-purple"/><text x="200" y="166" class="t-purple">Team n: Modeling + Construction</text>
<rect x="472" y="80" width="82" height="36" rx="6" class="s-green f-green" stroke-width="2"/><text x="513" y="95" text-anchor="middle" class="t-green">Deployment</text><text x="513" y="109" text-anchor="middle" font-size="9" fill="currentColor">integration, delivery</text>
<line x1="92" y1="98" x2="102" y2="98" class="s-acc" stroke-width="1.5" marker-end="url(#p13r)"/>
<path d="M174 98 H182 V38 H188 M182 98 H188 M182 98 V162 H188" class="s-acc" fill="none" stroke-width="1.5"/>
<path d="M460 38 H466 V98 M460 162 H466 V98" class="s-acc" fill="none" stroke-width="1.5"/>
<line x1="460" y1="98" x2="470" y2="98" class="s-acc" stroke-width="1.5" marker-end="url(#p13r)"/>
<path d="M190 205 H460" class="s-amber" stroke-width="2" stroke-dasharray="5 3"/>
<text x="325" y="220" text-anchor="middle" class="t-amber">60 to 90 days</text>
</g></svg>
<ul>
<li>Multiple RAD teams work <b>in parallel</b> on different functions.</li>
<li>Modeling has three phases: <b>business modeling, data modeling, process modeling</b>.</li>
<li>Construction uses <b>reusable components, automatic code generation</b> and testing.</li>
</ul>
<div class="tw"><table>
<tr><th class="l">Strengths</th><th class="l">Weaknesses (from your slides)</th></tr>
<tr><td class="l">1. Very fast development using reusable components<br>2. High user involvement<br>3. Reduces development time significantly<br>4. Encourages component reuse<br>5. Good for time-critical, modular business applications</td><td class="l">1. Large projects need many RAD teams (sufficient human resources)<br>2. Needs commitment from both developers and customers to rapid-fire activities<br>3. System must be modularisable<br>4. Not suited when technical risks are high (new technology, high performance tuning)<br>5. Expensive skilled staff and tools</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">The tax department changes GST slabs. An existing, well-documented billing system must be updated before the date the rule takes effect. Choose a model and justify.</p>
<p class="sol">Solution</p>
<ol>
<li>Requirements: fixed by the government notice, well understood and stable.</li>
<li>It is an adaptation to an existing system, exactly Pressman's example for waterfall.</li>
<li>Low risk, no need for early partial delivery.</li>
</ol>
<p class="ans">Answer: waterfall (linear sequential). Drawback to mention: any misunderstanding is found only at testing.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A college wants a new attendance system before the semester starts in 6 weeks, but the full system (attendance, marks, timetable, parent SMS) needs 6 months. Choose a model.</p>
<p class="sol">Solution</p>
<ol>
<li>Requirements are reasonably well defined.</li>
<li>There is a compelling need for limited functionality quickly (attendance by the start of semester).</li>
<li>Increment 1 (core) = attendance; increment 2 = marks; increment 3 = timetable; increment 4 = parent SMS, each planned using feedback on the previous one.</li>
</ol>
<p class="ans">Answer: incremental model.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A bank wants an internal loan-tracking web app in 75 days. It is a standard business application, splits cleanly into customer, loan and report modules, and the bank has three teams and a component library. Is RAD suitable? When would it not be?</p>
<p class="sol">Solution</p>
<ol>
<li>Well-understood requirements, constrained scope, 60 to 90 day window: fits RAD.</li>
<li>Modular (three modules), so three RAD teams can work in parallel; reusable components exist.</li>
<li>RAD would not suit if the app needed new, untested technology or heavy performance tuning (high technical risk) or if the bank's users could not commit time to rapid feedback.</li>
</ol>
<p class="ans">Answer: yes, RAD; but not if technical risk is high or the system cannot be modularised.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling the incremental model "evolutionary". Pressman 9e treats incremental as producing planned increments of a mostly known product; evolutionary models (prototyping, spiral) are designed for requirements that are not yet known.</li>
<li>Writing that RAD suits high-risk or large performance-critical systems. It is the opposite.</li>
<li>Drawing waterfall with old phase names only. Pressman's version uses the five generic activities; the classic version is requirements, design, implementation, verification, maintenance. Label whichever your answer uses.</li>
</ul></div>

<h2>5. Going deeper</h2>
<div class="box def"><p class="t">Definition: three words that get mixed up</p>
<p><b>Linear</b>: each framework activity is done once, in order (waterfall). <b>Incremental</b>: the product is delivered in pieces; each piece is a small linear sequence and adds working features (incremental, RAD). <b>Iterative</b>: the same work is repeated to improve it (prototyping, spiral). Incremental adds; iterative refines.</p></div>

<h3>When does the customer first see working software?</h3>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="Timeline comparison: waterfall delivers working software only at the end; incremental delivers increment 1 early and more increments later; RAD delivers a full system within 60 to 90 days using parallel teams">
<g font-size="12">
<line x1="110" y1="170" x2="545" y2="170" stroke="currentColor"/><text x="330" y="192" text-anchor="middle" class="t-mute">calendar time</text>
<text x="10" y="45" class="t-blue" font-weight="bold">Waterfall</text>
<rect x="110" y="30" width="390" height="24" rx="5" class="s-blue f-blue"/><text x="305" y="47" text-anchor="middle" class="t-blue">C - P - M - Cons - (one long pass)</text>
<circle cx="520" cy="42" r="9" class="s-green d-green"/><text x="520" y="22" text-anchor="middle" font-size="11" class="t-green">release</text>
<text x="10" y="95" class="t-purple" font-weight="bold">Incremental</text>
<rect x="110" y="80" width="120" height="24" rx="5" class="s-purple f-purple"/><text x="170" y="97" text-anchor="middle" class="t-purple">increment 1</text>
<circle cx="238" cy="92" r="7" class="s-green d-green"/>
<rect x="195" y="108" width="120" height="20" rx="5" class="s-purple f-purple"/><text x="255" y="123" text-anchor="middle" font-size="11" class="t-purple">increment 2</text>
<circle cx="323" cy="118" r="7" class="s-green d-green"/>
<rect x="280" y="80" width="120" height="24" rx="5" class="s-purple f-purple"/><text x="340" y="97" text-anchor="middle" class="t-purple">increment 3</text>
<circle cx="408" cy="92" r="7" class="s-green d-green"/>
<text x="10" y="150" class="t-amber" font-weight="bold">RAD</text>
<rect x="110" y="138" width="40" height="22" rx="5" class="s-amber f-amber"/><text x="130" y="153" text-anchor="middle" font-size="10" class="t-amber">C+P</text>
<rect x="152" y="134" width="110" height="10" rx="3" class="s-amber f-amber"/><rect x="152" y="146" width="110" height="10" rx="3" class="s-amber f-amber"/><rect x="152" y="158" width="110" height="8" rx="3" class="s-amber f-amber"/>
<text x="275" y="153" font-size="11" class="t-amber">3 teams in parallel, 60-90 days</text>
<circle cx="268" cy="150" r="7" class="s-green d-green"/>
</g></svg>
<p>Green dots are points where the customer gets <b>working</b> software. Waterfall has one dot at the very end; this is exactly Pressman's complaint "a working version will not be available until late in the project time span".</p>

<h3>Waterfall, incremental and RAD side by side</h3>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Waterfall</th><th class="l">Incremental</th><th class="l">RAD</th></tr>
<tr><td class="l">Flow</td><td class="l b">Linear, once</td><td class="l p">Several small linear sequences, staggered</td><td class="l y">Linear but compressed, parallel teams</td></tr>
<tr><td class="l">Requirements</td><td class="l g">Must be complete and stable at the start</td><td class="l g">Core well defined; details may come later</td><td class="l y">Well understood and project scope constrained</td></tr>
<tr><td class="l">First working software</td><td class="l r">At the end</td><td class="l g">After increment 1 (core product)</td><td class="l g">Whole system in 60-90 days</td></tr>
<tr><td class="l">Handling change</td><td class="l r">Hard and costly after a phase is signed off</td><td class="l g">Changes go into the next increment's plan</td><td class="l y">Only small changes; time-box is fixed</td></tr>
<tr><td class="l">Staffing</td><td class="l g">One team</td><td class="l g">Fewer people early; add for later increments</td><td class="l r">Many skilled teams, committed customer</td></tr>
<tr><td class="l">Typical use</td><td class="l l">Adaptations to an existing system, well-defined enhancements, contracts with fixed scope</td><td class="l l">Products that can ship a core first (word processor, app MVP)</td><td class="l l">Business information systems that can be modularised and built from reusable components</td></tr>
</table></div>

<div class="box formula"><p class="t">Rule to memorise</p>
<p><b>RAD = waterfall at high speed + component-based construction + several teams in parallel</b>, each team doing modeling (business, data, process) and construction (reuse, automatic code generation, testing) for one function, all inside a 60-90 day time-box.</p>
<p><b>Incremental = linear sequences staggered over time; increment 1 = core product.</b></p></div>

<h3>Worked example 4: planning the increments of a canteen app (click through)</h3>
<p>A college canteen wants an ordering app before the next semester, but only two developers are free. Requirements are clear. Build an incremental plan.</p>
<div class="steps">
<div class="st"><b>Step 1: find the core.</b> What is the smallest thing that is useful on its own? Viewing the menu and placing an order with pay-at-counter. That is increment 1, the <i>core product</i>.</div>
<div class="st"><b>Step 2: deliver and evaluate.</b> Students use increment 1 for two weeks. Feedback: "we want to know when the order is ready". This feedback goes into the plan for the next increment (exactly the slide: "the core product undergoes detailed evaluation by the customer; as a result a plan is developed for the next increment").</div>
<div class="st"><b>Step 3: increment 2.</b> Order-ready notifications plus online payment (UPI). A full communication, planning, modeling, construction, deployment sequence, but small.</div>
<div class="st"><b>Step 4: increment 3.</b> Staff dashboard: daily sales report and stock alerts.</div>
<div class="st"><b>Step 5: increment 4.</b> Loyalty points and ratings. The process repeats until the complete product is produced.</div>
<div class="st"><b>Why not waterfall?</b> With waterfall the canteen sees nothing until everything is done; with two developers that may miss the semester. <b>Why not RAD?</b> RAD needs several teams working in parallel; two developers cannot form multiple RAD teams. Incremental fits a small team with a hard deadline.</div>
</div>

<div class="wex"><p class="lab">Worked example 5 (CAT-style: spot the wrong choice)</p>
<p class="q">A team chose RAD for a new flight-control module that uses a brand-new sensor chip and must meet hard real-time limits. Is this a good choice?</p>
<p class="sol">Solution</p>
<ol><li>RAD assumes the system can be modularised and built from reusable components.</li>
<li>Flight control must be tuned for performance (hard real-time deadlines); Pressman: RAD is not appropriate when high performance is an issue and achieved by tuning interfaces.</li>
<li>A brand-new sensor chip means high technical risk; RAD is not appropriate when technical risks are high.</li>
<li>Better: the spiral model, which analyses risk in every circuit.</li></ol>
<p class="ans">Answer: no. Two of the RAD failure conditions apply (high technical risk, performance tuning). Use spiral.</p></div>

<div class="box tip"><p class="t">Exam tip: strengths and weaknesses questions</p>
<p>For a "bring out the strengths and weaknesses" question, write 3-4 points each, as a two-column table per model. Examiners give marks per correct point, and a table is quicker to mark. Always add one line saying <b>when</b> the model suits (that is usually the last mark).</p></div>
<div class="box exam"><p class="t">Asked in CAT-1 B1 Winter 2025-26 (CSI1007)</p>
<p>Q1(b): "Bring out the strengths and weaknesses of the following process models: waterfall, incremental, prototype, RAD and spiral." Q1(a) of the same paper was a match-the-following of process models to software systems. Both are worked in the exam questions below and in the "Comparing process models" lesson.</p></div>

<div class="box warn"><p class="t">More common mistakes</p>
<ul><li>Saying "incremental model = iterative model". An increment adds new working features; iteration reworks existing work.</li>
<li>Drawing the incremental model as a single loop. Draw staggered copies of the five activities along a time axis, each ending in a delivered increment.</li>
<li>Writing that RAD takes "6 to 9 months". Your slides say 60 to 90 days.</li>
<li>Forgetting the V-model is still linear: it is a way of drawing waterfall that pairs each test level with a design level.</li></ul></div>

<h3>Try it first</h3>
<div class="reveal"><p>Q1. In the V-model, which test level validates the architectural design, and why does that pairing make sense?</p><button type="button" class="btn">Show answer</button><div hidden><p>System testing. The architecture describes how the whole system is split into subsystems and how they interact; system tests exercise the whole integrated system against those interactions and the overall behaviour.</p></div></div>
<div class="reveal"><p>Q2. A word processor team ships file handling and basic editing first. What is that first release called, and what happens next?</p><button type="button" class="btn">Show answer</button><div hidden><p>The core product (increment 1). The customer uses and evaluates it; the evaluation produces a plan for increment 2 that modifies the core and adds features. This repeats until the full product is delivered.</p></div></div>
<div class="reveal"><p>Q3. Give two reasons the waterfall model still exists in industry.</p><button type="button" class="btn">Show answer</button><div hidden><p>(1) For well-understood, stable requirements (adapting an existing system to a new regulation) it is simple and easy to manage, with clear milestones and documents. (2) Fixed-price contracts and regulated domains often need signed-off phase documents, which waterfall produces naturally.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Other names for waterfall</div><div class="bk">Classic life cycle; linear sequential model.</div></div>
<div class="flip"><div class="fr">Three problems of waterfall (slides)</div><div class="bk">Real projects rarely follow a sequential flow; requirements must be stated explicitly at the start; working software appears only late.</div></div>
<div class="flip"><div class="fr">V-model pairs</div><div class="bk">Requirements - acceptance test; architecture - system test; component design - integration test; code - unit test.</div></div>
<div class="flip"><div class="fr">Increment 1 is the ...</div><div class="bk">Core product: basic requirements addressed, many supplementary features left out.</div></div>
<div class="flip"><div class="fr">RAD time-box</div><div class="bk">60 to 90 days for a fully functional system.</div></div>
<div class="flip"><div class="fr">RAD modeling phases</div><div class="bk">Business modeling, data modeling, process modeling.</div></div>
<div class="flip"><div class="fr">RAD construction uses</div><div class="bk">Component reuse, automatic code generation, testing.</div></div>
<div class="flip"><div class="fr">RAD fails when</div><div class="bk">Not enough people for many teams; customer/developer not committed; system not modular; high performance tuning needed; high technical risk.</div></div>
</div>
`,
  quiz: [
    {q: 'The waterfall model is best suited when', o: ['Requirements are unclear', 'Requirements are well understood and stable', 'High technical risk exists', 'The customer wants frequent releases'], a: 1, w: 'Linear flow works only when requirements are known up front.'},
    {q: 'Which is one of Pressman\'s problems with the waterfall model?', o: ['Too many releases', 'A working version is not available until late in the project', 'Too much customer involvement', 'Needs many teams'], a: 1, w: 'The customer must be patient; blunders are found late.'},
    {q: 'In the incremental model, the first increment is usually', o: ['A throwaway prototype', 'The core product', 'The complete product', 'Only documentation'], a: 1, w: 'The core product addresses basic requirements.'},
    {q: 'RAD typically delivers a fully functional system in about', o: ['1 week', '60 to 90 days', '1 to 2 years', '6 months'], a: 1, w: 'Your slides: a very short span of 60 to 90 days.'},
    {q: 'Which is NOT one of the three RAD modeling phases?', o: ['Business modeling', 'Data modeling', 'Risk modeling', 'Process modeling'], a: 2, w: 'Business, data and process modeling.'},
    {q: 'RAD is NOT suited when', o: ['The system is modular', 'Technical risks are high', 'Reusable components exist', 'Time is short'], a: 1, w: 'High technical risk (new technology) rules RAD out.'},
    {q: String.raw`In the V-model, unit testing validates`, o: [String.raw`The requirements model`, String.raw`The architectural design`, String.raw`The code / component-level work`, String.raw`The deployment plan`], a: 2, w: String.raw`Unit tests sit at the bottom of the V, opposite code generation and component work. Acceptance tests pair with requirements; system tests with architecture.`},
    {q: String.raw`Pressman says the V-model differs from the classic waterfall life cycle in that it`, o: [String.raw`Adds risk analysis to every phase`, String.raw`Is iterative`, String.raw`Only visualises how verification and validation apply to earlier work; there is no fundamental difference`, String.raw`Removes the planning activity`], a: 2, w: String.raw`The V is a different drawing of the same linear process. It is not iterative and adds no risk analysis (that is spiral).`},
    {q: String.raw`Which situation best fits the incremental model?`, o: [String.raw`Requirements are fuzzy and the customer cannot describe inputs and outputs`, String.raw`Requirements are reasonably well defined but limited functionality is needed quickly`, String.raw`A safety-critical system with unproven technology`, String.raw`A one-line change to an existing report`], a: 1, w: String.raw`That is the slide's condition for incremental. Fuzzy requirements suggest prototyping; high risk suggests spiral; a tiny change needs no special model.`},
    {q: String.raw`Which phrase describes RAD on your slides?`, o: [String.raw`A risk-driven meta-model`, String.raw`A high-speed adaptation of the waterfall model using component-based construction`, String.raw`A throwaway mock-up`, String.raw`A model where all activities exist in states at once`], a: 1, w: String.raw`RAD is high-speed waterfall with component reuse. Risk-driven is spiral; mock-up is prototyping; states describe the concurrent model.`},
    {q: String.raw`A team of 2 developers must build a modular business system in 75 days. Why is RAD a poor fit?`, o: [String.raw`75 days is too long for RAD`, String.raw`RAD needs enough people to form several parallel teams`, String.raw`RAD forbids component reuse`, String.raw`RAD cannot build business systems`], a: 1, w: String.raw`RAD's speed comes from several teams working in parallel; two people cannot do that. 75 days is inside the 60-90 day window, and RAD is meant for business systems with reuse.`},
    {q: String.raw`Spot the error: "In the incremental model, each increment is a throwaway prototype."`, o: [String.raw`No error`, String.raw`Each increment is an operational, working product, not a throwaway`, String.raw`Increments are only documents`, String.raw`Increments are delivered all at once at the end`], a: 1, w: String.raw`Each increment delivers working, usable software (the first is the core product). Throwaway versions belong to prototyping.`},
    {q: String.raw`Why is customer patience needed in waterfall?`, o: [String.raw`Because the customer writes the code`, String.raw`Because no working version is available until late, and a blunder found then can be disastrous`, String.raw`Because increments arrive every week`, String.raw`Because the customer must do risk analysis`], a: 1, w: String.raw`Pressman: the customer must have patience; a working version comes late and a major blunder undetected until review can be disastrous.`},
    {q: String.raw`"Blocking states" in a linear project refer to`, o: [String.raw`Team members waiting for others to finish dependent tasks`, String.raw`Security locks on the code repository`, String.raw`States in the concurrent model`, String.raw`Failed unit tests`], a: 0, w: String.raw`Pressman notes that in linear projects some team members wait for others to complete dependent tasks, and waiting time can exceed productive time. The concurrent model's states are a different idea.`}
  ],
  exam: [
    {q: 'With neat diagrams, explain the waterfall and incremental process models. Bring out the strengths and weaknesses of each.', m: 10, ans: String.raw`<p><b>Waterfall (5 marks):</b> diagram of communication (project initiation, requirements gathering), planning (estimating, scheduling, tracking), modeling (analysis, design), construction (code, test), deployment (delivery, support, feedback) as a staircase. Systematic, sequential; used when requirements are well understood and stable (e.g. adapting accounting software to new regulations). Strengths: simple, easy to manage, clear milestones and documentation, measurable progress. Weaknesses: real projects are not sequential; hard to state all requirements up front; working version only late; blunders detected late; poor at change.</p>
<p><b>Incremental (5 marks):</b> diagram of staggered linear sequences against calendar time, each delivering an increment. First increment is the core product; customer evaluates it; plan for next increment developed from feedback. Used when requirements are reasonably clear but limited functionality is needed quickly. Strengths: early working software, feedback after each increment, lower initial risk, fewer staff for first increment. Weaknesses: needs sound architecture and planning up front, integration of increments complex, total cost may be higher, system must be divisible.</p>`},
    {q: 'Explain the RAD model with a diagram. Under what conditions does RAD fail?', m: 8, ans: String.raw`<p><b>Model (5 marks):</b> incremental model with short cycle, high-speed waterfall using component-based construction, 60 to 90 days. Communication and planning, then multiple teams in parallel each do modeling (business, data, process modeling) and construction (component reuse, automatic code generation, testing), then deployment (integration, delivery, feedback). Draw the parallel team boxes.</p>
<p><b>Drawbacks (3 marks):</b> large projects need sufficient human resources for many RAD teams; developers and customers must commit to rapid-fire activities or the project fails; system must be modularisable; unsuitable when technical risk is high (new technology, heavy performance tuning); expensive tools and skilled staff.</p>`},
    {q: String.raw`Bring out the strengths and weaknesses of the waterfall, incremental and RAD process models. [Part of CAT-1 B1 Winter 2025-26, CSI1007, Q1(b); the paper also asked prototype and spiral]`, m: 10, ans: String.raw`<div class="tw"><table><tr><th class="l">Model</th><th class="l">Strengths</th><th class="l">Weaknesses</th></tr>
<tr><td class="l">Waterfall</td><td class="l g">Simple, easy to understand and manage; well-defined stages with documentation at each; progress measurable phase by phase; good for small projects with stable, well-understood requirements</td><td class="l r">Inflexible once a phase is complete; errors found late (testing at the end); customer sees working software only at the end; risky if requirements are misunderstood; poor for long or complex projects</td></tr>
<tr><td class="l">Incremental</td><td class="l g">Working software early (core product); customer feedback after each increment; risk spread across increments; changes go into the next increment; fewer staff needed early</td><td class="l r">Needs good planning and an architecture up front; integrating increments can be complex; total cost may exceed waterfall; system must split into increments</td></tr>
<tr><td class="l">RAD</td><td class="l g">Very fast (60-90 days); component reuse; high user involvement; parallel teams; suits time-critical business systems</td><td class="l r">Needs many skilled people and committed customers; system must be modular; unsuitable for high technical risk or heavy performance tuning; expensive tools and staff</td></tr></table></div>
<p><b>Marking:</b> about 3 marks per model (1.5 strengths, 1.5 weaknesses) + 1 mark for stating when each fits (waterfall: stable requirements; incremental: core needed quickly; RAD: modular business system with tight deadline).</p>`},
    {q: String.raw`What is the V-model? Draw it and explain how it relates to the waterfall model.`, m: 5, ans: String.raw`<p><b>Diagram (2 marks):</b> left arm going down: requirements modeling, architectural design, component design, code generation; right arm going up: unit testing, integration testing, system testing, acceptance testing; horizontal links pair each test level with the model at the same height; executable software at the bottom point.</p>
<p><b>Explanation (3 marks):</b> going down the left side, basic requirements are refined into progressively more detailed technical representations. After code is generated, the team moves up the right side doing tests that validate each model created on the way down: unit tests the code/components, integration tests the component design, system tests the architecture, acceptance tests the requirements. Pressman: there is no fundamental difference between the classic life cycle and the V-model; the V gives a way of visualising how verification and validation are applied to earlier engineering work. It remains linear, so it shares waterfall's problems (late working software, change is costly).</p>`},
    {q: String.raw`A state transport corporation wants online bus-pass renewal before the new academic year (10 weeks away). Requirements are clear, the system can be split into login, renewal, payment and admin reports, and the IT wing has three small teams who have built similar systems before. Recommend a process model and justify; state one risk.`, m: 8, ans: String.raw`<p><b>Recommendation (2 marks):</b> RAD.</p>
<p><b>Justification (4 marks):</b></p><ul><li>Requirements are clear and scope is constrained (RAD precondition).</li>
<li>10 weeks is about 70 days, within RAD's 60-90 day time-box.</li>
<li>The system is modular: one RAD team can take renewal, one payment, one admin reports (login shared), in parallel.</li>
<li>The teams have built similar systems, so reusable components and code generators exist; it is a business information system, RAD's home ground.</li></ul>
<p><b>Risk (2 marks):</b> RAD fails if the customer (the corporation) is not committed to rapid-fire reviews and decisions, or if the payment gateway integration turns out to need performance tuning or new technology. Mitigation: fix a review calendar with the corporation at the start; prototype the gateway interface in week 1.</p>
<p>(An incremental answer is acceptable if well justified, for example core renewal first, payment second, but RAD best uses the three parallel teams.)</p>`},
    {q: String.raw`Explain with an example the difference between incremental and iterative development. Which of waterfall, incremental, RAD, prototyping and spiral are incremental, and which are iterative?`, m: 6, ans: String.raw`<p><b>Incremental (2 marks):</b> the product is built and delivered in pieces; each piece adds new working functionality. Example: word processor increment 1 file handling and basic editing, increment 2 advanced editing, increment 3 spell check, increment 4 page layout.</p>
<p><b>Iterative (2 marks):</b> the same work is repeated to refine and improve it. Example: a login screen prototype shown to users, changed, shown again until the design is right.</p>
<p><b>Classification (2 marks):</b> waterfall: neither (linear); incremental: incremental; RAD: incremental (Pressman lists it among incremental models; parallel teams each build a function); prototyping: iterative; spiral: both (each circuit is an iteration, later circuits produce increasingly complete versions).</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm1-4',
  mod: 1,
  title: 'Evolutionary models: prototyping, spiral and concurrent',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Business and product requirements change as development proceeds, and tight deadlines may force a limited first version. Evolutionary models are iterative: they are designed for a product that grows and changes. Your slides list three: prototyping, spiral and concurrent development. The spiral model appeared in the April 2025 FAT.</p>

<div class="box"><p class="t">Evolutionary process model</p>
<p>An iterative model in which software <b>evolves over a period of time</b>; each iteration produces an increasingly complete version. Used when a straight-line path to the end product is unrealistic because requirements are not fully known or will change. Types: <b>prototyping, spiral model, concurrent development model</b>.</p></div>

<h2>1. Prototyping</h2>
<p>A <b>prototype</b> is a mock-up or early model of the software. Use prototyping when:</p>
<ul>
<li>the customer defines general objectives but not detailed input, processing or output requirements; or</li>
<li>the developer is unsure of the efficiency of an algorithm, the adaptability of an operating system, or the form of human-machine interaction.</li>
</ul>
<p>It can be a stand-alone process model, but is more often used as a <b>technique inside any other model</b> to clarify fuzzy requirements.</p>
<svg viewBox="0 0 420 260" class="fig" role="img" aria-label="Prototyping cycle: communication, quick plan, modeling quick design, construction of prototype, deployment delivery and feedback, back to communication">
<g font-size="11" fill="currentColor">
<circle cx="210" cy="130" r="88" class="s-blue f-blue" stroke-width="2" stroke-dasharray="3 3"/>
<rect x="150" y="18" width="120" height="30" class="s-teal f-teal" stroke-width="2"/><text x="210" y="37" text-anchor="middle">Communication</text>
<rect x="300" y="78" width="110" height="30" class="s-purple f-purple" stroke-width="2"/><text x="355" y="97" text-anchor="middle">Quick plan</text>
<rect x="282" y="178" width="130" height="36" class="s-amber f-amber" stroke-width="2"/><text x="347" y="193" text-anchor="middle">Modeling</text><text x="347" y="207" text-anchor="middle">quick design</text>
<rect x="100" y="216" width="160" height="36" class="s-green f-green" stroke-width="2"/><text x="180" y="231" text-anchor="middle">Construction</text><text x="180" y="245" text-anchor="middle">of prototype</text>
<rect x="5" y="100" width="130" height="36" class="s-pink f-pink" stroke-width="2"/><text x="70" y="115" text-anchor="middle">Deployment</text><text x="70" y="129" text-anchor="middle">delivery and feedback</text>
</g></svg>
<h3>Steps</h3>
<ol>
<li><b>Communication</b>: meet stakeholders, define overall objectives, identify known requirements, outline areas needing more definition.</li>
<li><b>Quick plan</b>: a prototyping iteration is planned quickly.</li>
<li><b>Quick design</b> (modeling): focuses on what users see (screen layouts, output formats).</li>
<li><b>Construction of prototype</b>: built fast, often from existing program fragments or generator tools.</li>
<li><b>Deployment, delivery and feedback</b>: stakeholders evaluate it; feedback refines the requirements; iterate until the prototype satisfies their needs.</li>
</ol>
<div class="tw"><table>
<tr><th class="l">Kind</th><th class="l">Meaning</th></tr>
<tr><td class="l">Throwaway (rapid) prototype</td><td class="l">Built only to discover requirements, then discarded; the real system is engineered properly</td></tr>
<tr><td class="l">Evolutionary prototype</td><td class="l">Refined step by step until it becomes the final product</td></tr>
<tr><td class="l">Low-fidelity / high-fidelity</td><td class="l">Paper sketches or wireframes vs clickable, realistic screens</td></tr>
</table></div>
<div class="tw"><table>
<tr><th class="l">Strengths</th><th class="l">Weaknesses</th></tr>
<tr><td class="l">1. Clarifies requirements when they are fuzzy<br>2. Customer involved early and often<br>3. Reduced impact of requirement changes<br>4. Reduced likelihood of product rejection<br>5. Users get a feel for the system; developers build something immediately</td>
<td class="l">1. Stakeholders think the prototype is the working product, unaware that quality and maintainability were ignored<br>2. Developers make implementation compromises (wrong OS or language, inefficient algorithm) that become part of the system<br>3. Temptation to "ship" the prototype; work lost if thrown away<br>4. Hard to plan and manage; customer involvement may cause delays</td></tr>
</table></div>
<p>The key: <b>define the rules of the game at the beginning</b>; all stakeholders agree that the prototype is built to define requirements.</p>

<h2>2. The spiral model (Barry Boehm, 1988)</h2>
<div class="box"><p class="t">Definition</p>
<p>An evolutionary, <b>risk-driven</b> process model that couples the <b>iterative nature of prototyping</b> with the <b>controlled and systematic aspects of the waterfall model</b>. Software is developed in a series of evolutionary releases; early iterations may be a model or prototype, later iterations increasingly complete versions. New element: <b>risk analysis</b> in every circuit.</p></div>
<svg viewBox="0 0 480 310" class="fig" role="img" aria-label="Spiral model: a clockwise spiral starting at the centre passing through communication, planning, modeling, construction and deployment sectors">
<g fill="currentColor" font-size="11">
<polyline points="234,165 233,164 233,163 232,161 232,160 232,158 232,157 233,155 234,153 236,152 237,150 239,149 242,149 244,148 247,148 250,148 252,149 255,151 258,152 260,154 262,157 264,160 265,163 266,167 266,171 266,175 265,178 264,182 262,186 259,190 256,193 252,196 248,198 244,200 239,201 234,201 228,201 223,199 218,198 213,195 209,191 205,187 201,182 198,177 196,171 195,165 194,159 195,152 196,145 199,139 202,133 206,127 211,122 217,118 224,114 231,112 238,110 246,109 254,110 262,112 269,114 277,118 283,123 289,129 295,136 299,144 302,152 304,160 305,170 305,179 303,188 300,197 296,206 290,213 284,221 276,227 267,232 258,236 248,239 237,240 227,240 216,238 206,235 196,230 187,224 178,217 171,208 165,198 160,188 157,177 155,165 155,153 157,141 160,129 165,118 172,108 180,98 189,90 200,83 211,77 224,73 237,71 250,70 263,72 276,75 289,80 301,87 312,96 321,106 329,117 336,130 341,144 344,158 345,172 343,187 340,201 335,215 328,229 319,241 308,252 295,261 282,269 267,274 252,278 236,279 220,279 204,275 189,270 174,263 161,253 148,242 138,229 129,214 122,199 118,182 116,165" class="s-acc" fill="none" stroke-width="2"/>
<path d="M240 165 L118 205 M240 165 L165 61 M240 165 L315 61 M240 165 L362 205 M240 165 L240 293" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="70" y="115" text-anchor="middle" class="t-blue">Communication</text>
<text x="240" y="16" text-anchor="middle" class="t-teal">Planning</text><text x="240" y="29" text-anchor="middle" font-size="9">estimation, scheduling, risk analysis</text>
<text x="405" y="115" text-anchor="middle" class="t-purple">Modeling</text><text x="405" y="128" text-anchor="middle" font-size="9">analysis, design</text>
<text x="380" y="282" text-anchor="middle" class="t-amber">Construction</text><text x="380" y="295" text-anchor="middle" font-size="9">code, test</text>
<text x="100" y="282" text-anchor="middle" class="t-green">Deployment</text><text x="100" y="295" text-anchor="middle" font-size="9">delivery, feedback</text>
<text x="236" y="182" text-anchor="middle" font-size="9">start</text>
</g></svg>
<ul>
<li>The team moves <b>clockwise</b> around the spiral, <b>beginning at the centre</b>. Each segment is a framework activity (Pressman uses the generic five; Boehm's original quadrants were: determine objectives, alternatives and constraints; evaluate alternatives, identify and resolve risks; develop and verify; plan the next iteration).</li>
<li><b>Risk is considered on every revolution</b>; prototyping is used as a risk-reduction mechanism.</li>
<li><b>Anchor point milestones</b>: a combination of work products and conditions attained along the spiral, noted for each pass.</li>
<li>First circuit might produce a <b>product specification</b>; later circuits a <b>prototype</b>, then progressively more sophisticated versions.</li>
<li>Each pass through planning adjusts the <b>project plan, cost and schedule</b> using customer feedback; the project manager adjusts the number of iterations.</li>
<li>Unlike models that end at delivery, the spiral can continue for the <b>whole life of the software</b> (maintenance circuits).</li>
</ul>
<div class="tw"><table>
<tr><th class="l">Strengths</th><th class="l">Weaknesses</th></tr>
<tr><td class="l">1. Strong risk analysis and management; reduces risks before they become problems<br>2. Realistic approach for large-scale, complex systems<br>3. Continuous customer involvement; better developer-customer understanding<br>4. Combines benefits of waterfall (control) and prototyping (iteration)<br>5. Works well for extensible products; usable over the whole life cycle</td>
<td class="l">1. Hard to convince customers (especially in fixed contracts) that the evolutionary approach is controllable<br>2. Demands considerable risk-assessment expertise; a missed major risk dooms the project<br>3. Complex, hard to manage; expensive<br>4. Not suitable for small or low-risk projects<br>5. Requires an expert development team</td></tr>
</table></div>

<h2>3. The concurrent development model (concurrent engineering)</h2>
<p>Represents framework activities, actions and tasks and their associated <b>states</b>. All activities exist <b>concurrently</b> but reside in different states; <b>events</b> generated at one point trigger transitions between states. It is applicable to all types of software development and gives an accurate picture of a project's current state.</p>
<svg viewBox="0 0 520 250" class="fig" role="img" aria-label="Concurrent model: states of the modeling activity: inactive, under development, awaiting changes, under review, under revision, baselined, done">
<g font-size="11" fill="currentColor">
<text x="10" y="18">One element: the modeling activity</text>
<rect x="20" y="35" width="100" height="28" rx="12" class="s-blue f-blue" stroke-width="2"/><text x="70" y="53" text-anchor="middle">Inactive</text>
<rect x="160" y="35" width="130" height="28" rx="12" class="s-teal f-teal" stroke-width="2"/><text x="225" y="53" text-anchor="middle">Under development</text>
<rect x="340" y="35" width="140" height="28" rx="12" class="s-purple f-purple" stroke-width="2"/><text x="410" y="53" text-anchor="middle">Awaiting changes</text>
<rect x="160" y="110" width="130" height="28" rx="12" class="s-amber f-amber" stroke-width="2"/><text x="225" y="128" text-anchor="middle">Under review</text>
<rect x="340" y="110" width="140" height="28" rx="12" class="s-green f-green" stroke-width="2"/><text x="410" y="128" text-anchor="middle">Under revision</text>
<rect x="160" y="185" width="130" height="28" rx="12" class="s-pink f-pink" stroke-width="2"/><text x="225" y="203" text-anchor="middle">Baselined</text>
<rect x="340" y="185" width="140" height="28" rx="12" class="s-red f-red" stroke-width="2"/><text x="410" y="203" text-anchor="middle">Done</text>
<path d="M120 49 H160 M290 49 H340 M225 63 V110 M290 124 H340 M410 110 V63 M225 138 V185 M290 199 H340" class="s-acc" fill="none" stroke-width="2"/>
<text x="300" y="240">events (e.g. "analysis model correction") cause transitions</text>
</g></svg>
<p>Example: early in a project, communication is "awaiting changes" while modeling moves from "inactive" to "under development". If the customer requests a change, the event "analysis model correction" moves modeling from "done" to "awaiting changes".</p>

<h3>A final comment on evolutionary processes (from your slides)</h3>
<ul>
<li>Project planning is difficult: the number of cycles is uncertain.</li>
<li>The speed of evolution is not known: too fast gives chaos, too slow hurts productivity.</li>
<li>They focus on flexibility and extensibility rather than high quality; the challenge is to <b>balance</b> quality with flexibility, extensibility and speed.</li>
</ul>

<div class="wex"><p class="lab">Worked example 1 (FAT April 2025, CSI1007, Q1)</p>
<p class="q">Compare and contrast the generic process model with the spiral model, giving a specific example of when each would be more appropriate.</p>
<p class="sol">Solution</p>
<ol>
<li>Generic process model: a framework of five activities (communication, planning, modeling, construction, deployment) plus umbrella activities, with any process flow; applied linearly it executes each activity once.</li>
<li>Spiral model: an evolutionary instance of the same activities, executed in repeated clockwise circuits with explicit risk analysis and anchor-point milestones; each circuit gives a fuller release.</li>
<li>Contrast: linear generic flow assumes stable requirements and low risk, produces one release at the end, plan fixed; spiral assumes uncertainty and high risk, produces many releases, plan and cost re-estimated every circuit, needs risk expertise.</li>
<li>Example for the generic (linear) model: adding a new statutory deduction to an existing payroll system: requirements fixed by law, low risk.</li>
<li>Example for spiral: ground-control software for a new autonomous drone fleet: large, safety-critical, unproven technology; each circuit retires a risk (sensor fusion prototype, then communication link, then full release).</li>
</ol>
<p class="ans">Answer: same activities; the spiral adds iteration and risk analysis. Use linear/generic for stable, low-risk work; spiral for large, high-risk evolving systems.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A hospital wants a patient-portal app but cannot say what the screens should look like or which reports doctors need. Which model, and what would the first iteration produce?</p>
<p class="sol">Solution</p>
<ol>
<li>General objectives are known, detailed input/output requirements are not: Pressman's condition for prototyping.</li>
<li>First iteration: quick plan and quick design of the visible parts: login, appointment booking screen, a sample report layout.</li>
<li>Doctors evaluate it; their feedback refines requirements; iterate.</li>
<li>Agree at the start that the prototype is for discovering requirements (likely thrown away), to avoid shipping it.</li>
</ol>
<p class="ans">Answer: prototyping (throwaway), first output is a clickable mock-up of the main screens.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">As you move outward along the spiral, what can you say about the software being developed? (Pressman problem 2.7)</p>
<p class="sol">Solution</p>
<ol>
<li>Each outward circuit builds on the previous one, so the product becomes more complete (specification, then prototype, then sophisticated versions).</li>
<li>Cost and effort spent so far grow with the radius.</li>
<li>Risks are reduced with each circuit because they are analysed and resolved.</li>
<li>Later circuits may cover maintenance and enhancement of the delivered product.</li>
</ol>
<p class="ans">Answer: more complete, more costly, less risky; outer circuits can represent maintenance.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Drawing the spiral without labelling sectors or the starting point. Mark "start" at the centre, clockwise direction, the five activities and "risk analysis" in planning.</li>
<li>Writing "spiral is good for small projects". It is for large, complex, high-risk projects.</li>
<li>Forgetting that prototyping is usually a technique used inside another model.</li>
<li>Saying the concurrent model is about many teams coding in parallel. It is about activities being in different <b>states</b> at the same time, driven by events.</li>
</ul></div>

<h2>4. Going deeper</h2>
<h3>Throwaway or evolutionary? Two paths after the prototype</h3>
<svg viewBox="0 0 560 210" class="fig" role="img" aria-label="Two paths from a prototype: throwaway path discards the prototype and engineers the real system with proper design; evolutionary path refines the prototype repeatedly until it becomes the delivered product">
<defs><marker id="p14a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<g font-size="12" text-anchor="middle">
<rect x="10" y="85" width="120" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="70" y="102" class="t-blue">Quick prototype</text><text x="70" y="117" font-size="10" fill="currentColor">screens, flows</text>
<line x1="130" y1="95" x2="185" y2="45" class="s-gray" marker-end="url(#p14a)"/>
<line x1="130" y1="115" x2="185" y2="165" class="s-gray" marker-end="url(#p14a)"/>
<rect x="190" y="22" width="130" height="40" rx="8" class="s-red f-red" stroke-width="2"/><text x="255" y="39" class="t-red">Throw away</text><text x="255" y="54" font-size="10" fill="currentColor">keep only the requirements</text>
<line x1="320" y1="42" x2="375" y2="42" class="s-gray" marker-end="url(#p14a)"/>
<rect x="380" y="22" width="170" height="40" rx="8" class="s-green f-green" stroke-width="2"/><text x="465" y="39" class="t-green">Engineer real system</text><text x="465" y="54" font-size="10" fill="currentColor">proper design, quality, docs</text>
<rect x="190" y="145" width="130" height="40" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="255" y="162" class="t-purple">Refine prototype</text><text x="255" y="177" font-size="10" fill="currentColor">feedback, iterate</text>
<path d="M255 145 C230 115 280 115 262 143" class="s-purple" fill="none" marker-end="url(#p14a)"/>
<line x1="320" y1="165" x2="375" y2="165" class="s-gray" marker-end="url(#p14a)"/>
<rect x="380" y="145" width="170" height="40" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="465" y="162" class="t-amber">Becomes the product</text><text x="465" y="177" font-size="10" fill="currentColor">risk: early shortcuts stay</text>
<text x="255" y="100" font-size="11" class="t-mute">same start, different ends</text>
</g></svg>

<h3>What the spiral produces on each pass</h3>
<svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Spiral passes as growing rings: pass 1 product specification, pass 2 prototype, pass 3 first operational version, pass 4 and later enhancements and maintenance; risk analysis happens on every pass">
<g font-size="12">
<circle cx="130" cy="115" r="25" class="s-blue f-blue" stroke-width="2"/>
<circle cx="130" cy="115" r="50" class="s-teal" fill="none" stroke-width="2"/>
<circle cx="130" cy="115" r="75" class="s-purple" fill="none" stroke-width="2"/>
<circle cx="130" cy="115" r="100" class="s-amber" fill="none" stroke-width="2" stroke-dasharray="6 4"/>
<text x="130" y="119" text-anchor="middle" font-size="11" class="t-blue">1</text>
<text x="130" y="76" text-anchor="middle" font-size="11" class="t-teal">2</text>
<text x="130" y="52" text-anchor="middle" font-size="11" class="t-purple">3</text>
<text x="130" y="27" text-anchor="middle" font-size="11" class="t-amber">4+</text>
<circle cx="155" cy="115" r="5" class="d-red"/><circle cx="180" cy="115" r="5" class="d-red"/><circle cx="205" cy="115" r="5" class="d-red"/><circle cx="230" cy="115" r="5" class="d-red"/>
<text x="250" y="40" class="t-blue">Pass 1: product specification (concept development)</text>
<text x="250" y="72" class="t-teal">Pass 2: prototype to test the riskiest parts</text>
<text x="250" y="104" class="t-purple">Pass 3: first operational, more complete version</text>
<text x="250" y="136" class="t-amber">Pass 4+: enhancements and maintenance circuits</text>
<text x="250" y="176" class="t-red">Red dots: risk analysis on every pass, inside planning</text>
<text x="250" y="200" font-size="11" class="t-mute">Each pass ends at an anchor point milestone; cost and schedule are re-planned.</text>
</g></svg>

<div class="cards">
<div class="card2 blue"><b>Prototyping</b>Iterates on what users see, to discover requirements. Best when requirements are fuzzy.</div>
<div class="card2 purple"><b>Spiral</b>Iterates on the whole product, with explicit risk analysis each pass. Best when risk is high and the system is large.</div>
<div class="card2 teal"><b>Concurrent</b>Not a sequence at all: every activity has a state; events move activities between states. Best for describing projects where many things happen at once.</div>
</div>

<div class="box formula"><p class="t">Rule to memorise</p>
<p><b>Spiral = iterative nature of prototyping + controlled, systematic aspects of waterfall + risk analysis on every circuit.</b> It is called a <b>meta-model</b> because it can contain other models: one circuit can be a prototype, one a waterfall-like build.</p>
<p><b>Concurrent model states (modeling activity):</b> inactive, under development, awaiting changes, under review, under revision, baselined, done.</p></div>

<h3>Worked example 4: tracing the concurrent model (click through)</h3>
<p>Follow the <b>modeling</b> activity of a library app through events.</p>
<div class="steps">
<div class="st"><b>Start.</b> Communication has finished its first round. Modeling is <span class="tag">inactive</span>.</div>
<div class="st"><b>Event: requirements agreed.</b> Modeling moves to <span class="tag blue">under development</span>; the analysis model is being drawn.</div>
<div class="st"><b>Event: model submitted for review.</b> Modeling moves to <span class="tag purple">under review</span>. Meanwhile construction for an earlier increment can be running: activities are concurrent.</div>
<div class="st"><b>Event: review finds errors.</b> Modeling moves to <span class="tag amber">under revision</span>, then back to under review.</div>
<div class="st"><b>Event: review passed.</b> Modeling becomes <span class="tag green">baselined</span>, then <span class="tag green">done</span>.</div>
<div class="st"><b>Event: customer asks for a fine-payment feature.</b> This is the "analysis model correction" event from Pressman: modeling goes from done to <span class="tag red">awaiting changes</span>, and communication becomes active again. The model shows exactly where every activity stands at any moment.</div>
</div>

<div class="wex"><p class="lab">Worked example 5 (CAT-style: risk-driven planning)</p>
<p class="q">A hospital wants a drug-dosage advisor that uses a new machine-learning library and must never suggest an unsafe dose. Show the first two spiral passes.</p>
<p class="sol">Solution</p>
<ol><li>Pass 1, communication and planning: objectives (correct, explainable dose advice), constraints (patient safety, hospital data rules). Risk analysis: top risks are wrong advice from the ML library and doctors not trusting the tool.</li>
<li>Pass 1, modeling and construction: a product specification plus a small proof-of-concept of the ML library on old anonymised data. Anchor point: go/no-go on the library.</li>
<li>Pass 2, planning: re-estimate cost and schedule using pass 1 results. Risk analysis: usability with doctors.</li>
<li>Pass 2, construction: a prototype screen tried by three doctors; safety rules coded as hard limits outside the ML part.</li></ol>
<p class="ans">Answer: risk decides what each pass builds: first the riskiest technical question, then the riskiest human question. A wrong library choice is caught after weeks, not after a year.</p></div>

<div class="box tip"><p class="t">Exam tip: drawing the spiral fast</p>
<p>Draw 4-5 lines from a centre point to make sectors, label them with the five generic activities (communication at top-left, then clockwise), then draw a spiral starting at the centre going clockwise. Write "risk analysis" inside planning and mark "start" at the centre. Two minutes, full diagram marks.</p></div>
<div class="box exam"><p class="t">Asked in CAT-1 B1 Winter 2025-26 (CSI1007)</p>
<p>Q1(b) asked strengths and weaknesses of prototype and spiral (with waterfall, incremental and RAD). Q3 asked "the role of prototyping in requirements engineering with a suitable example". Both are answered in full below.</p></div>

<div class="box warn"><p class="t">More common mistakes</p>
<ul><li>Drawing the spiral anticlockwise or starting it from outside. Pressman: clockwise, beginning at the centre.</li>
<li>Saying the spiral "ends at delivery". It can continue through the software's whole life with enhancement circuits.</li>
<li>Listing "inactive, active, finished" as the concurrent states. Learn the seven states in the formula box.</li>
<li>Saying prototyping always throws the prototype away. Evolutionary prototypes are kept and refined.</li></ul></div>

<h3>Try it first</h3>
<div class="reveal"><p>Q1. Why is the spiral model hard to sell in a fixed-price contract?</p><button type="button" class="btn">Show answer</button><div hidden><p>The number of circuits, and so the cost and schedule, is decided as the project goes on (re-planned after each pass). A fixed contract wants cost and schedule fixed at signing, so customers doubt the evolutionary approach is controllable.</p></div></div>
<div class="reveal"><p>Q2. What should be agreed at the very start of a prototyping project, and why?</p><button type="button" class="btn">Show answer</button><div hidden><p>The "rules of the game": all stakeholders agree the prototype exists to define requirements and will be discarded (or reworked) before the real product is engineered. This stops the customer from demanding the prototype be shipped with a few fixes.</p></div></div>
<div class="reveal"><p>Q3. In the concurrent model, communication is "awaiting changes" while modeling is "under development". Is that allowed?</p><button type="button" class="btn">Show answer</button><div hidden><p>Yes. All activities exist concurrently in different states; that is the point of the model. Events (for example a customer change request) move each activity between states.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Three evolutionary models on your slides</div><div class="bk">Prototyping, spiral, concurrent development.</div></div>
<div class="flip"><div class="fr">When to prototype</div><div class="bk">Customer has general objectives only; developer unsure of algorithm efficiency, OS adaptability or human-machine interaction.</div></div>
<div class="flip"><div class="fr">Prototyping steps</div><div class="bk">Communication, quick plan, quick design, construction of prototype, deployment/delivery/feedback, repeat.</div></div>
<div class="flip"><div class="fr">Biggest prototyping danger</div><div class="bk">Customer treats the prototype as the product; developer compromises become permanent.</div></div>
<div class="flip"><div class="fr">Spiral's new element</div><div class="bk">Risk analysis on every circuit.</div></div>
<div class="flip"><div class="fr">Anchor point milestones</div><div class="bk">Combinations of work products and conditions reached on each pass of the spiral.</div></div>
<div class="flip"><div class="fr">Spiral direction</div><div class="bk">Clockwise, starting at the centre.</div></div>
<div class="flip"><div class="fr">Concurrent model idea</div><div class="bk">All activities exist at once in different states; events trigger state transitions.</div></div>
</div>
`,
  quiz: [
    {q: 'Which model combines the iterative nature of prototyping with the controlled aspects of waterfall?', o: ['RAD', 'Spiral', 'Incremental', 'V-model'], a: 1, w: 'Boehm\'s spiral model.'},
    {q: 'The element that the spiral model adds to every circuit is', o: ['Pair programming', 'Risk analysis', 'Daily stand-up', 'Code generation'], a: 1, w: 'Risk is considered as each revolution is made.'},
    {q: 'A quick design in prototyping focuses on', o: ['Database tuning', 'Aspects visible to end users (screens, output formats)', 'Network protocols', 'Test plans'], a: 1, w: 'Human interface layout and output display formats.'},
    {q: 'The biggest danger of prototyping is', o: ['Too much documentation', 'Stakeholders treat the prototype as the final product, ignoring quality', 'It needs many teams', 'It ignores the customer'], a: 1, w: 'Compromises made for speed may become part of the system.'},
    {q: 'In the concurrent development model, all activities', o: ['Run one after another', 'Exist concurrently but in different states', 'Are skipped', 'Are done by one person'], a: 1, w: 'Events trigger transitions among states.'},
    {q: 'Anchor point milestones are associated with', o: ['Scrum', 'XP', 'Spiral model', 'Waterfall'], a: 2, w: 'They are noted for each evolutionary pass of the spiral.'},
    {q: 'Which is NOT listed as an evolutionary model on your slides?', o: ['Prototyping', 'Spiral', 'Concurrent development', 'Waterfall'], a: 3, w: 'Waterfall is linear.'},
    {q: String.raw`A prototype built only to discover requirements and then discarded is called`, o: [String.raw`Evolutionary prototype`, String.raw`Throwaway prototype`, String.raw`Core product`, String.raw`Baseline`], a: 1, w: String.raw`Throwaway prototypes are discarded after requirements are learnt. Evolutionary prototypes are refined into the product; the core product belongs to the incremental model.`},
    {q: String.raw`The spiral model is called a meta-model because`, o: [String.raw`It has no activities`, String.raw`It can include other models (for example a prototyping circuit or a waterfall-like circuit)`, String.raw`It is only used for metadata`, String.raw`It is the same as the concurrent model`], a: 1, w: String.raw`Each circuit can follow a different style, so the spiral contains other models. It certainly has activities, and it differs from the concurrent model.`},
    {q: String.raw`Which is a concurrent-model state of the modeling activity?`, o: [String.raw`Sprinting`, String.raw`Baselined`, String.raw`Elaboration`, String.raw`Velocity`], a: 1, w: String.raw`Baselined is one of the seven states. Sprinting/velocity are agile terms; elaboration is a UP phase.`},
    {q: String.raw`In the spiral model, the first circuit typically produces`, o: [String.raw`The final release`, String.raw`A product specification`, String.raw`Only test cases`, String.raw`A user manual`], a: 1, w: String.raw`Pressman: the first circuit might result in a product specification; later passes develop a prototype and then more sophisticated versions.`},
    {q: String.raw`Which problem is common to all evolutionary models (your slides' final comment)?`, o: [String.raw`They forbid customer feedback`, String.raw`Planning is hard because the number of cycles is uncertain`, String.raw`They need 60-90 day time-boxes`, String.raw`They cannot produce working software`], a: 1, w: String.raw`The slide lists uncertain number of cycles, unknown speed of evolution and focus on flexibility over quality. Time-boxes are RAD; evolutionary models encourage feedback and produce working versions.`},
    {q: String.raw`Spot the error: "The spiral model is best for a small, low-risk website with a fixed budget."`, o: [String.raw`No error`, String.raw`Spiral is costly and needs risk expertise; it suits large, high-risk projects`, String.raw`Spiral can only build embedded systems`, String.raw`Spiral cannot handle budgets`], a: 1, w: String.raw`Spiral's overhead (risk analysis each pass, expert team) is wasted on small low-risk projects; it is meant for large, complex, risky ones.`},
    {q: String.raw`In the concurrent model, what moves modeling from "done" to "awaiting changes"?`, o: [String.raw`A timer`, String.raw`An event such as an analysis model correction requested by the customer`, String.raw`The end of a sprint`, String.raw`Unit test success`], a: 1, w: String.raw`Transitions are triggered by events; Pressman's example is the analysis model correction event. Sprints and test results are not the trigger here.`},
    {q: String.raw`A quick design in prototyping is a quick design of`, o: [String.raw`The database indexes`, String.raw`Aspects visible to the user (layouts, output formats)`, String.raw`The network protocol`, String.raw`The test plan`], a: 1, w: String.raw`The quick design focuses on what end users will see, so they can react to it. Internal details are left for real engineering.`}
  ],
  exam: [
    {q: 'Compare and contrast the generic process model with the spiral model by providing a specific example of when each process would be more appropriate. [FAT April 2025, CSI1007, Q1]', m: 10, ans: String.raw`<p><b>Generic process model (3 marks):</b> five framework activities (communication, planning, modeling, construction, deployment), umbrella activities (tracking, risk management, SQA, reviews, measurement, SCM, reuse, work products), actions and task sets. It can be executed with a linear, iterative, evolutionary or parallel flow. Diagram of framework with umbrella bar.</p>
<p><b>Spiral model (3 marks):</b> Boehm's risk-driven evolutionary model; clockwise circuits from the centre through the same activities; risk analysis in planning each circuit; anchor point milestones; first circuit gives a specification, later ones prototypes and fuller versions; plan, cost and number of iterations adjusted every pass; can span the whole life of the software. Diagram of spiral.</p>
<p><b>Comparison table (2 marks):</b></p>
<div class="tw"><table><tr><th class="l">Aspect</th><th class="l">Generic (linear use)</th><th class="l">Spiral</th></tr>
<tr><td class="l">Flow</td><td class="l">Each activity once</td><td class="l">Repeated circuits</td></tr>
<tr><td class="l">Risk</td><td class="l">Umbrella activity, not built into flow</td><td class="l">Explicit in every circuit</td></tr>
<tr><td class="l">Releases</td><td class="l">One at the end</td><td class="l">Many evolutionary releases</td></tr>
<tr><td class="l">Plan</td><td class="l">Fixed early</td><td class="l">Re-estimated each pass</td></tr>
<tr><td class="l">Requirements</td><td class="l">Stable</td><td class="l">Evolving, uncertain</td></tr>
<tr><td class="l">Team</td><td class="l">Normal</td><td class="l">Needs risk expertise</td></tr></table></div>
<p><b>Examples (2 marks):</b> generic linear: updating an existing payroll system for a new tax rule (stable, low-risk). Spiral: control software for a new autonomous delivery drone or a large core-banking migration (large, high technical risk, requirements evolving).</p>`},
    {q: 'Explain the prototyping model with a neat diagram. What are its problems and how can they be overcome?', m: 10, ans: String.raw`<p><b>When used (2 marks):</b> customer gives general objectives but not detailed I/O/processing requirements; developer unsure of algorithm efficiency, OS adaptability or human-machine interaction. Can be stand-alone or a technique within other models.</p>
<p><b>Diagram and steps (4 marks):</b> cycle communication &rarr; quick plan &rarr; modeling (quick design) &rarr; construction of prototype &rarr; deployment, delivery and feedback &rarr; back to communication. Explain each step; iterate until the prototype satisfies stakeholders.</p>
<p><b>Problems (2 marks):</b> stakeholders see an apparently working version and demand it be shipped, though quality and maintainability were ignored; developers make implementation compromises (inappropriate OS or language, inefficient algorithm) that become permanent; hard to plan; work lost in throwaway.</p>
<p><b>Remedy (2 marks):</b> define the rules at the start: all agree the prototype is a requirements-definition mechanism, to be discarded (at least in part) and the real system engineered for quality; or design it deliberately as an evolutionary prototype with proper architecture.</p>`},
    {q: 'Explain the spiral model with a neat diagram. Why is it called a meta-model / risk-driven model? List its advantages and disadvantages.', m: 10, ans: String.raw`<p><b>Diagram (3 marks):</b> spiral from centre, clockwise, sectors communication, planning (estimation, scheduling, risk analysis), modeling (analysis, design), construction (code, test), deployment (delivery, feedback).</p>
<p><b>Explanation (3 marks):</b> couples prototyping's iteration with waterfall's control; each circuit begins with objectives, risks are identified and resolved (often by building a prototype), then development and planning of the next circuit; anchor point milestones; first circuit gives specification, later prototypes and versions; cost, schedule and number of iterations adjusted after customer feedback; continues through maintenance. It is risk-driven because risk analysis decides what each circuit does; it is a meta-model because it can contain the others (a circuit may follow waterfall or build a prototype).</p>
<p><b>Advantages (2 marks):</b> risk management, large complex systems, continuous customer involvement, extensible, realistic.</p>
<p><b>Disadvantages (2 marks):</b> needs risk-assessment expertise, hard to convince customers it is controllable, complex and costly, unsuitable for small projects.</p>`},
    {q: String.raw`Explain the role of prototyping in requirements engineering with a suitable example. [CAT-1 B1 Winter 2025-26, CSI1007, Q3]`, m: 10, ans: String.raw`<p><b>Intro (1 mark):</b> prototyping builds an early, simplified version of the system so that users and analysts can understand, validate and refine requirements before full development.</p>
<ol><li><b>Clarifies requirements:</b> users find it hard to state needs in words; a visible prototype exposes missing, unclear or wrong requirements.</li>
<li><b>Improves communication:</b> a common reference for users, analysts and developers; less jargon, more user participation in elicitation.</li>
<li><b>Validates requirements early:</b> users check expectations before coding, preventing costly late changes.</li>
<li><b>Finds usability and UI requirements:</b> layout, navigation and workflow issues show up early.</li>
<li><b>Reduces risk and cost:</b> errors found early; features users do not need are dropped.</li>
<li><b>Helps prioritise:</b> users see which features are must-have vs optional.</li>
<li><b>Handles change:</b> prototypes are cheap to modify as needs change.</li></ol>
<p><b>Example (2 marks):</b> hospital management system: doctors had not specified report formats; a prototype patient-record screen let them request a lab-trend chart and a drug-allergy banner. Or an e-commerce prototype showing a confusing checkout, leading to a simpler checkout requirement.</p>
<p><b>Caution (1 mark):</b> agree that the prototype is for requirements only, so it is not shipped as the product.</p>`},
    {q: String.raw`Bring out the strengths and weaknesses of the prototyping and spiral models. [Part of CAT-1 B1 Winter 2025-26, CSI1007, Q1(b)]`, m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Model</th><th class="l">Strengths</th><th class="l">Weaknesses</th></tr>
<tr><td class="l">Prototyping</td><td class="l g">Clear understanding of user requirements; early user involvement and satisfaction; less risk of requirement mismatch; useful when requirements are incomplete; early visibility</td><td class="l r">Users mistake the prototype for the final system; poorly designed prototype leads to an inefficient final system; extra time and cost; documentation neglected; not ideal for very large systems</td></tr>
<tr><td class="l">Spiral</td><td class="l g">Strong risk analysis and management; flexible, supports change; combines waterfall control with prototyping iteration; good for large, complex, high-risk projects; continuous customer involvement</td><td class="l r">Complex, hard to manage; needs risk-assessment expertise; expensive and time consuming; not for small or low-risk projects; heavy planning and documentation</td></tr></table></div>
<p><b>Marking:</b> 3 marks per model; any 3 correct strengths and 3 weaknesses.</p>`},
    {q: String.raw`Explain the concurrent development model with a state diagram for the modeling activity. Give one example of an event causing a transition.`, m: 8, ans: String.raw`<p><b>Idea (2 marks):</b> the concurrent model (concurrent engineering) represents framework activities, actions and tasks together with their states. All activities exist concurrently but are in different states; events trigger transitions. It applies to all types of software development and gives an accurate picture of the current state of a project, defining a process network rather than a sequence.</p>
<p><b>Diagram (3 marks):</b> boxes for inactive, under development, awaiting changes, under review, under revision, baselined, done, with arrows: inactive to under development; under development to under review; under review to under revision and back; under review to baselined; baselined to done; done to awaiting changes; awaiting changes to under development.</p>
<p><b>Event example (2 marks):</b> early in the project, communication completes its first iteration and is "awaiting changes"; modeling moves from inactive to under development. Later the customer asks for a change: the event "analysis model correction" moves modeling from done to awaiting changes.</p>
<p><b>Use (1 mark):</b> good for projects where different parts are at different stages at the same time (client-server or team-based work).</p>`},
    {q: String.raw`A start-up wants a mobile app for farmers to diagnose crop disease from a photo. Farmers cannot describe the screens they want, and the team is unsure the image-recognition algorithm will be fast enough on cheap phones. Which evolutionary model(s) would you use? Justify.`, m: 8, ans: String.raw`<p><b>Recommendation (2 marks):</b> spiral, using prototyping inside its early circuits (spiral is a meta-model, so this is allowed).</p>
<p><b>Why prototyping (2 marks):</b> farmers have only general objectives and cannot specify input/output; a quick-design prototype of the camera and result screens, tested in a village, discovers the real UI requirements (local language, large buttons, offline use).</p>
<p><b>Why spiral (3 marks):</b> the algorithm's speed on low-end phones is a high technical risk. Pass 1: specification plus a benchmark of the algorithm on a cheap phone (anchor point: is it fast enough?). Pass 2: UI prototype with farmers. Pass 3: first operational version. Cost and schedule are re-planned after each pass.</p>
<p><b>Why not waterfall/RAD (1 mark):</b> requirements are fuzzy and technical risk is high, both conditions where those fail.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm1-5',
  mod: 1,
  title: 'The Unified Process (UP)',
  min: 25,
  hy: true,
  html: String.raw`
<p class="lead">The Unified Process draws on the best features of traditional models but implements many agile principles. It is "use-case driven, architecture-centric, iterative and incremental". CAT-1 (Winter 2025-26, CSI1007) asked a full 10-mark question on it.</p>

<div class="box"><p class="t">Definition</p>
<p>The <b>Unified Process (UP)</b> is a use-case driven, architecture-centric, iterative and incremental software process, designed as a framework for UML methods and tools. It was developed by <b>Ivar Jacobson, Grady Booch and James Rumbaugh</b> (Rational Software), who also created <b>UML</b> (Unified Modeling Language) to support their work. The commercial version is the <b>Rational Unified Process (RUP)</b>.</p></div>

<h2>1. Key characteristics</h2>
<ol>
<li><b>Use-case driven</b>: requirements are captured as use cases (the customer's view); use cases drive analysis, design, implementation and acceptance testing.</li>
<li><b>Architecture-centric</b>: a robust architecture (an architectural baseline) is set up early and refined, focusing on understandability, resilience to change and reuse.</li>
<li><b>Iterative and incremental</b>: each phase is split into iterations; each iteration delivers an executable increment.</li>
<li><b>Risk-focused</b>: major risks are identified in inception and attacked early in elaboration.</li>
</ol>

<h2>2. Phases and how they map to the generic activities</h2>
<svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Unified Process phases: inception covers communication and planning, elaboration covers planning and modeling, construction covers construction, transition covers construction and deployment, production covers deployment; release of software increment">
<g font-size="11" fill="currentColor">
<rect x="10" y="20" width="100" height="40" class="s-blue f-blue" stroke-width="2"/><text x="60" y="44" text-anchor="middle">Inception</text>
<rect x="115" y="20" width="110" height="40" class="s-teal f-teal" stroke-width="2"/><text x="170" y="44" text-anchor="middle">Elaboration</text>
<rect x="230" y="20" width="120" height="40" class="s-purple f-purple" stroke-width="2"/><text x="290" y="44" text-anchor="middle">Construction</text>
<rect x="355" y="20" width="100" height="40" class="s-amber f-amber" stroke-width="2"/><text x="405" y="44" text-anchor="middle">Transition</text>
<rect x="460" y="20" width="90" height="40" class="s-green f-green" stroke-width="2"/><text x="505" y="44" text-anchor="middle">Production</text>
<text x="10" y="90">Generic activities covered:</text>
<text x="60" y="112" text-anchor="middle">communication</text><text x="60" y="126" text-anchor="middle">planning</text>
<text x="170" y="112" text-anchor="middle">planning</text><text x="170" y="126" text-anchor="middle">modeling</text>
<text x="290" y="112" text-anchor="middle">construction</text>
<text x="405" y="112" text-anchor="middle">construction (late)</text><text x="405" y="126" text-anchor="middle">deployment (early)</text>
<text x="505" y="112" text-anchor="middle">deployment</text>
<text x="10" y="160">Iterations inside every phase:</text>
<rect x="20" y="170" width="38" height="18" class="s-pink f-pink" stroke-width="2"/><rect x="62" y="170" width="38" height="18" class="s-red f-red" stroke-width="2"/>
<rect x="125" y="170" width="44" height="18" class="s-blue f-blue" stroke-width="2"/><rect x="173" y="170" width="44" height="18" class="s-teal f-teal" stroke-width="2"/>
<rect x="240" y="170" width="32" height="18" class="s-purple f-purple" stroke-width="2"/><rect x="276" y="170" width="32" height="18" class="s-amber f-amber" stroke-width="2"/><rect x="312" y="170" width="32" height="18" class="s-green f-green" stroke-width="2"/>
<rect x="365" y="170" width="38" height="18" class="s-pink f-pink" stroke-width="2"/><rect x="407" y="170" width="38" height="18" class="s-red f-red" stroke-width="2"/>
<path d="M455 200 L505 230" stroke="currentColor"/><text x="300" y="242">release: software increment</text>
</g></svg>

<div class="tw"><table>
<tr><th class="l">Phase</th><th class="l">What happens</th><th class="l">Work products (your slides)</th></tr>
<tr><td class="l"><b>Inception</b></td><td class="l">Customer communication and planning. Business requirements described as <b>preliminary use cases</b>; scope; feasibility; resources identified; <b>major risks assessed</b>; preliminary schedule for increments</td><td class="l">Vision document, initial use-case model, initial risk assessment, project plan (also business case, prototypes)</td></tr>
<tr><td class="l"><b>Elaboration</b></td><td class="l">Planning and modeling. Refines and expands use cases; creates the <b>architectural baseline</b> with five views: use-case model, analysis model, design model, implementation model, deployment model; plan revised</td><td class="l">Use-case model, analysis model, software architecture description, executable architectural prototype, preliminary design model, revised risk list and project plan</td></tr>
<tr><td class="l"><b>Construction</b></td><td class="l">Same as the generic construction activity: all features for the increment coded; <b>unit tests</b> for each component; integration and integration testing; use cases used to derive <b>acceptance tests</b></td><td class="l">Design model, software components, integrated increment, test plan and procedure, test cases, user manuals, installation manuals</td></tr>
<tr><td class="l"><b>Transition</b></td><td class="l">Late construction and early deployment. Software and documentation given to end users for <b>beta testing</b>; feedback reports defects and changes; increment becomes a <b>usable release</b></td><td class="l">Delivered software increment, beta test reports, general user feedback</td></tr>
<tr><td class="l"><b>Production</b></td><td class="l">Coincides with deployment: ongoing use monitored, operating environment supported, defect reports and change requests evaluated</td><td class="l">(maintenance records)</td></tr>
</table></div>
<p><b>Staggered concurrency</b>: while construction, transition and production of one increment are going on, work may already have started on the next increment, so the five phases do not occur in strict sequence. Not every task is done on every project: the team adapts the process.</p>
<p>Your class slides list the four classic phases (inception, elaboration, construction, transition); Pressman 9e adds a fifth, <b>production</b>. Write all five and note that production is the ongoing-use phase.</p>

<h2>3. Strengths and weaknesses (Pressman's slides)</h2>
<div class="tw"><table>
<tr><th class="l">Strengths</th><th class="l">Weaknesses</th></tr>
<tr><td class="l">1. Quality documentation emphasised<br>2. Continuous customer involvement<br>3. Accommodates requirement changes<br>4. Works well for maintenance projects<br>5. Early risk reduction; early executable software; continuous testing improves quality<br>6. Suitable for large, complex projects</td><td class="l">1. Use cases are not always precise<br>2. Tricky integration of software increments<br>3. Overlapping phases can cause problems<br>4. Requires an expert development team<br>5. Heavyweight for small projects</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Place each work product in its UP phase: (a) beta test report, (b) vision document, (c) executable architectural prototype, (d) test cases and user manual, (e) initial risk assessment, (f) software architecture description.</p>
<p class="sol">Solution</p>
<ol>
<li>(b) vision and (e) initial risk assessment: inception.</li>
<li>(c) architectural prototype and (f) architecture description: elaboration.</li>
<li>(d) test cases and manual: construction.</li>
<li>(a) beta test report: transition.</li>
</ol>
<p class="ans">Answer: inception b, e; elaboration c, f; construction d; transition a.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">An airline is rebuilding its reservation system in an object-oriented language. It wants UML models, a stable architecture before heavy coding, and releases every few months. Justify the UP.</p>
<p class="sol">Solution</p>
<ol>
<li>Object-oriented with UML: UP is the framework for UML methods.</li>
<li>Stable architecture early: UP is architecture-centric; elaboration produces the architectural baseline.</li>
<li>Releases every few months: UP is iterative and incremental; each transition delivers a usable increment.</li>
<li>Reservation rules are complex: use cases capture each booking scenario and later become acceptance tests.</li>
</ol>
<p class="ans">Answer: UP fits all four needs; mention that it needs an expert team and careful integration.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Are the Unified Process and UML the same thing? (Pressman problem 2.11)</p>
<p class="sol">Solution</p>
<ol>
<li>UML is a modeling <b>notation</b> (use case, class, sequence, activity diagrams).</li>
<li>UP is a <b>process</b>: phases, iterations, activities and work products.</li>
<li>UP uses UML to express its models, and the same three authors produced both.</li>
</ol>
<p class="ans">Answer: no. UML is the language; UP is the process that uses it.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Your Module I slide says the UP was "developed by Rumbaugh and Booch". It was developed by <b>Jacobson, Booch and Rumbaugh</b> (Jacobson led the process work). Name all three.</li>
<li>Saying the architectural baseline is a throwaway prototype. It is not discarded; it is fleshed out in the next phase.</li>
<li>Mixing phases up: beta testing belongs to <b>transition</b>, not construction.</li>
<li>Forgetting the four characteristics; a full-mark answer (CAT-1 key) lists use-case driven, architecture-centric, iterative and incremental, risk-focused.</li>
</ul></div>

<h2>4. Going deeper</h2>
<h3>Phases end in milestones</h3>
<svg viewBox="0 0 560 150" class="fig" role="img" aria-label="UP phases on a time line, each ending in a milestone: inception ends with lifecycle objectives, elaboration with lifecycle architecture, construction with initial operational capability, transition with product release">
<g font-size="12" text-anchor="middle">
<rect x="10" y="30" width="90" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="55" y="55" class="t-blue">Inception</text>
<rect x="105" y="30" width="135" height="40" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="172" y="55" class="t-purple">Elaboration</text>
<rect x="245" y="30" width="200" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="345" y="55" class="t-amber">Construction</text>
<rect x="450" y="30" width="100" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="500" y="55" class="t-green">Transition</text>
<polygon points="102,78 96,90 108,90" class="d-blue"/><polygon points="242,78 236,90 248,90" class="d-purple"/><polygon points="447,78 441,90 453,90" class="d-amber"/><polygon points="548,78 542,90 554,90" class="d-green"/>
<text x="102" y="106" font-size="10" class="t-blue">Lifecycle</text><text x="102" y="119" font-size="10" class="t-blue">objectives</text>
<text x="242" y="106" font-size="10" class="t-purple">Lifecycle</text><text x="242" y="119" font-size="10" class="t-purple">architecture</text>
<text x="420" y="106" font-size="10" class="t-amber">Initial operational</text><text x="420" y="119" font-size="10" class="t-amber">capability</text>
<text x="520" y="106" font-size="10" class="t-green">Product</text><text x="520" y="119" font-size="10" class="t-green">release</text>
<text x="280" y="18" font-size="11" class="t-mute">each phase is split into one or more iterations</text>
<text x="280" y="143" font-size="11" class="t-mute">(production phase, Pressman 9e: ongoing use after release)</text>
</g></svg>
<div class="box note"><p class="t">Beyond the syllabus</p><p>The milestone names come from the Rational Unified Process (RUP), the commercial version of UP. Pressman's slides do not ask for them, but writing them in a 10-mark answer shows depth.</p></div>

<h3>Effort over time: the "hump" picture</h3>
<p>Every UP phase contains some of every kind of work; only the mix changes. Requirements work peaks early, implementation peaks in construction, deployment work peaks in transition.</p>
<svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Effort humps: requirements effort peaks in inception and elaboration, analysis and design peaks in elaboration, implementation peaks in construction, testing rises through construction and transition, deployment peaks in transition">
<g font-size="11">
<line x1="130" y1="20" x2="130" y2="205" class="s-gray"/><line x1="220" y1="20" x2="220" y2="205" class="s-gray" stroke-dasharray="3 3"/><line x1="340" y1="20" x2="340" y2="205" class="s-gray" stroke-dasharray="3 3"/><line x1="480" y1="20" x2="480" y2="205" class="s-gray" stroke-dasharray="3 3"/>
<text x="175" y="220" text-anchor="middle" class="t-blue">Inception</text><text x="280" y="220" text-anchor="middle" class="t-purple">Elaboration</text><text x="410" y="220" text-anchor="middle" class="t-amber">Construction</text><text x="518" y="220" text-anchor="middle" class="t-green">Transition</text>
<text x="10" y="45" class="t-blue">Requirements</text><path d="M130 55 C160 20 230 20 260 45 C300 52 400 52 550 54" class="s-blue f-blue" stroke-width="2"/>
<text x="10" y="85" class="t-purple">Analysis, design</text><path d="M130 95 C170 90 220 60 280 62 C330 64 380 88 550 93" class="s-purple f-purple" stroke-width="2"/>
<text x="10" y="125" class="t-amber">Implementation</text><path d="M130 135 C230 133 300 120 340 104 C390 95 440 104 480 128 C510 134 530 135 550 135" class="s-amber f-amber" stroke-width="2"/>
<text x="10" y="165" class="t-teal">Testing</text><path d="M130 175 C230 172 300 165 360 152 C420 140 470 140 550 160" class="s-teal f-teal" stroke-width="2"/>
<text x="10" y="200" class="t-green">Deployment</text><path d="M130 204 C330 204 440 203 470 190 C500 176 530 178 550 202" class="s-green f-green" stroke-width="2"/>
</g></svg>

<div class="box formula"><p class="t">Rule to memorise</p>
<p><b>UP = use-case driven + architecture-centric + iterative and incremental + risk-focused.</b></p>
<p><b>Phase to generic activity:</b> inception = communication + planning; elaboration = planning + modeling; construction = construction; transition = construction (late) + deployment (early); production = deployment.</p>
<p><b>Five models of the architectural baseline:</b> use-case, analysis, design, implementation, deployment.</p></div>

<h3>Worked example 4: the Online Examination System through the UP (click through)</h3>
<p>The scenario from your CAT-1 paper (Q4): a university wants an Online Examination System for remote exams with many simultaneous users, security and quick response.</p>
<div class="steps">
<div class="st"><b>Inception.</b> Meet the exam cell. Vision document: "students take timed exams remotely". Preliminary use cases: Login, View exams, Attempt exam, Submit answers, Create exam (admin), Publish results. Major risks: 10,000 concurrent users; cheating; data security. Rough plan: three increments. Milestone: lifecycle objectives agreed.</div>
<div class="st"><b>Elaboration.</b> Refine use cases (Attempt exam gets alternate flows: network drop, time over). Build the architectural baseline: web front end, exam service, question bank, result service, load balancer. Executable architectural prototype: a load test showing 10,000 simulated logins. Risk list revised. Milestone: lifecycle architecture.</div>
<div class="st"><b>Construction, iteration 1.</b> Login, view exams, attempt and submit MCQs. Unit tests for each component; integration tests. Acceptance tests derived from the use cases.</div>
<div class="st"><b>Construction, iteration 2.</b> Admin exam creation, timer auto-submit, descriptive answers, result processing. Meanwhile transition of iteration 1 can start (staggered concurrency).</div>
<div class="st"><b>Transition.</b> Beta test with one department's mock exam. Feedback: "auto-save every 30 seconds". Fix, then deliver the usable release with user manual and release notes.</div>
<div class="st"><b>Production.</b> Monitor response time during real exams; log change requests (for example proctoring) for the next increment.</div>
</div>

<div class="wex"><p class="lab">Worked example 5 (spot the error)</p>
<p class="q">A student writes: "In the UP, all coding happens in construction, and elaboration produces only documents." Correct it.</p>
<p class="sol">Solution</p>
<ol><li>Elaboration produces an <b>executable architectural prototype</b>: real code that proves the architecture works and attacks the main risks.</li>
<li>Coding also continues in transition (defect fixes after beta testing).</li>
<li>So the UP is iterative: every phase contains some requirements, design, code and test work; only the emphasis changes.</li></ol>
<p class="ans">Answer: wrong on both counts; elaboration includes executable code, and code changes continue into transition.</p></div>

<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Unified Process</th><th class="l">Waterfall</th><th class="l">Spiral</th></tr>
<tr><td class="l">Flow</td><td class="l g">Iterative, incremental phases</td><td class="l r">Linear</td><td class="l g">Iterative circuits</td></tr>
<tr><td class="l">Driven by</td><td class="l b">Use cases and architecture</td><td class="l b">Documents per phase</td><td class="l b">Risk</td></tr>
<tr><td class="l">Notation</td><td class="l g">UML throughout</td><td class="l y">Any</td><td class="l y">Any</td></tr>
<tr><td class="l">Risk handling</td><td class="l g">Major risks attacked in elaboration</td><td class="l r">Found late</td><td class="l g">Every circuit</td></tr>
<tr><td class="l">Best for</td><td class="l l">Large object-oriented systems</td><td class="l l">Stable, well-understood requirements</td><td class="l l">Large, high-risk systems</td></tr>
</table></div>

<div class="box tip"><p class="t">Exam tip</p><p>For the 10-mark UP question, use this skeleton: definition (1), four characteristics (2), phase diagram (2), each phase with its work products (4), advantages (1). That is the exact shape of the answer key for CAT-1 B1 2025-26 Q2.</p></div>
<div class="box exam"><p class="t">Asked in CAT-1 B1 Winter 2025-26 (CSI1007)</p><p>Q2: "Explain the Unified Process (UP) model in software engineering. Describe its phases, key characteristics, and advantages." (10 marks)</p></div>
<div class="box warn"><p class="t">More common mistakes</p>
<ul><li>Naming the phases "requirements, design, coding, testing". Those are waterfall stages; UP phases are inception, elaboration, construction, transition (and production).</li>
<li>Putting the architectural baseline in inception. It is created in elaboration.</li>
<li>Saying beta testing is in construction. Beta testing by users is transition.</li></ul></div>

<h3>Try it first</h3>
<div class="reveal"><p>Q1. Why attack the biggest risks in elaboration rather than leaving them for construction?</p><button type="button" class="btn">Show answer</button><div hidden><p>If a risk (for example the system cannot handle the load) is found during construction, much code has been written on a wrong architecture and rework is expensive. Tackling it in elaboration, with an executable prototype, changes the architecture while it is still cheap.</p></div></div>
<div class="reveal"><p>Q2. Which UP phase would include writing the installation manual, and which would include the vision document?</p><button type="button" class="btn">Show answer</button><div hidden><p>Installation manual: construction (with user manuals and test cases). Vision document: inception.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">UP's four key characteristics</div><div class="bk">Use-case driven, architecture-centric, iterative and incremental, risk-focused.</div></div>
<div class="flip"><div class="fr">UP phases</div><div class="bk">Inception, elaboration, construction, transition (+ production in Pressman 9e).</div></div>
<div class="flip"><div class="fr">Inception work products</div><div class="bk">Vision document, initial use-case model, initial risk assessment, project plan, business case.</div></div>
<div class="flip"><div class="fr">Elaboration creates</div><div class="bk">Architectural baseline (use-case, analysis, design, implementation, deployment models) and executable architectural prototype.</div></div>
<div class="flip"><div class="fr">Construction work products</div><div class="bk">Components, integrated increment, test plan, test cases, user and installation manuals.</div></div>
<div class="flip"><div class="fr">Transition</div><div class="bk">Beta testing by end users, feedback, usable release.</div></div>
<div class="flip"><div class="fr">Staggered concurrency</div><div class="bk">Next increment's work starts while the current one is in construction or transition.</div></div>
<div class="flip"><div class="fr">UP authors</div><div class="bk">Jacobson, Booch and Rumbaugh (also the creators of UML).</div></div>
</div>
`,
  quiz: [
    {q: 'The UP is described as', o: ['Document driven, linear', 'Use-case driven, architecture-centric, iterative and incremental', 'Code-and-fix', 'Test driven only'], a: 1, w: 'Pressman\'s exact phrase.'},
    {q: 'In which UP phase is the architectural baseline created?', o: ['Inception', 'Elaboration', 'Construction', 'Transition'], a: 1, w: 'Elaboration refines use cases and creates the architectural baseline with five views.'},
    {q: 'Beta testing by end users happens in', o: ['Inception', 'Elaboration', 'Construction', 'Transition'], a: 3, w: 'Transition gives software to users for beta testing.'},
    {q: 'The vision document is a work product of', o: ['Inception', 'Elaboration', 'Construction', 'Production'], a: 0, w: 'Inception: vision, initial use-case model, risk assessment, project plan.'},
    {q: 'Which phase coincides with the deployment activity and monitors ongoing use?', o: ['Transition', 'Production', 'Construction', 'Elaboration'], a: 1, w: 'Production phase (Pressman 9e).'},
    {q: 'Who developed the UP and UML?', o: ['Boehm', 'Beck', 'Jacobson, Booch and Rumbaugh', 'Royce'], a: 2, w: 'The "three amigos" at Rational.'},
    {q: String.raw`"Use-case driven" means`, o: [String.raw`Use cases are written after testing`, String.raw`Use cases capture requirements and guide analysis, design, implementation and testing`, String.raw`Only the user writes code`, String.raw`Every class is a use case`], a: 1, w: String.raw`Use cases are the thread through the whole process, including deriving acceptance tests. They are not an afterthought, and classes are a design concept.`},
    {q: String.raw`Which is NOT one of the five models in the UP architectural baseline?`, o: [String.raw`Use-case model`, String.raw`Deployment model`, String.raw`Risk model`, String.raw`Implementation model`], a: 2, w: String.raw`The five are use-case, analysis, design, implementation and deployment. Risks are tracked in a risk list, not a baseline model.`},
    {q: String.raw`Unit tests for each component are designed and run in`, o: [String.raw`Inception`, String.raw`Elaboration`, String.raw`Construction`, String.raw`Production`], a: 2, w: String.raw`Construction codes the features and unit-tests each component, then integrates. Elaboration builds the architectural prototype; production monitors use.`},
    {q: String.raw`Transition maps to which generic activities?`, o: [String.raw`Communication and planning`, String.raw`Planning and modeling`, String.raw`Late construction and early deployment`, String.raw`Only communication`], a: 2, w: String.raw`Transition covers the latter part of construction and the first part of deployment (delivery and feedback).`},
    {q: String.raw`Spot the error: "UP is a linear process: inception, then elaboration, then construction, then transition, with no overlap."`, o: [String.raw`No error`, String.raw`UP phases are iterative and overlap through staggered concurrency`, String.raw`UP has only two phases`, String.raw`UP has no construction phase`], a: 1, w: String.raw`Phases are split into iterations, and work on the next increment can begin while the current one is in construction or transition.`},
    {q: String.raw`Which is a weakness of UP listed on Pressman's slides?`, o: [String.raw`No documentation`, String.raw`Use cases are not always precise`, String.raw`No customer involvement`, String.raw`Cannot handle change`], a: 1, w: String.raw`The slide lists imprecise use cases, tricky integration, overlapping phases and need for an expert team. UP emphasises documentation, customer involvement and accommodates change.`},
    {q: String.raw`An executable architectural prototype is produced in`, o: [String.raw`Inception`, String.raw`Elaboration`, String.raw`Transition`, String.raw`Production`], a: 1, w: String.raw`Elaboration builds the architectural baseline and proves it with executable code.`},
    {q: String.raw`Which notation is closely linked with the UP?`, o: [String.raw`Data flow diagrams only`, String.raw`UML`, String.raw`Flowcharts only`, String.raw`PERT charts`], a: 1, w: String.raw`UP was developed with UML by Jacobson, Booch and Rumbaugh; UP models are drawn in UML.`}
  ],
  exam: [
    {q: 'Explain the Unified Process (UP) model in software engineering. Describe its phases, key characteristics and advantages. [CAT-1 B1 Winter 2025-26, CSI1007, Q2]', m: 10, ans: String.raw`<p><b>Introduction (1 mark):</b> UP is an iterative and incremental process framework, use-case driven, architecture-centric and risk-focused, developed by Jacobson, Booch and Rumbaugh at Rational; basis of RUP; uses UML.</p>
<p><b>Key characteristics (2 marks):</b> (1) use-case driven: requirements as use cases guide analysis, design, implementation and testing; (2) architecture-centric: robust architecture established early and refined; (3) iterative and incremental: iterations each deliver an executable partial system; (4) risk-focused: high-risk elements addressed early.</p>
<p><b>Phases with diagram (5 marks):</b> draw the phase strip mapped to generic activities.</p>
<ol><li><b>Inception</b>: scope and objectives, key use cases and stakeholders, feasibility, cost and schedule estimate. Deliverables: vision document, initial use cases, risk assessment, project plan.</li>
<li><b>Elaboration</b>: establish architecture, refine requirements and use cases, mitigate major risks, detailed plan. Deliverables: architecture document, refined use cases, architectural prototype.</li>
<li><b>Construction</b>: coding in iterations, unit and integration testing, acceptance tests from use cases. Deliverables: executable increments, test cases, manuals.</li>
<li><b>Transition</b>: deployment to users, beta testing, training, bug fixing, tuning. Deliverables: release, user manuals, beta reports.</li>
<li>(Pressman 9e) <b>Production</b>: monitor use, support environment, handle change requests.</li></ol>
<p><b>Advantages (2 marks):</b> early risk reduction; supports changing requirements; early delivery of working software; quality through continuous testing and documentation; suitable for large and complex projects; good for maintenance. (Optionally list weaknesses: imprecise use cases, tricky integration, overlapping phases, needs experts.)</p>`},
    {q: 'List the work products of each phase of the Unified Process. What is meant by staggered concurrency in the UP?', m: 6, ans: String.raw`<p><b>Work products (4 marks):</b> Inception: vision document, initial use-case model, initial risk assessment, project plan. Elaboration: use-case model, analysis model, software architecture description, preliminary design model, executable architectural prototype. Construction: design model, software components, test plan and procedure, test cases, user manual. Transition: delivered software increment, beta test results, general user feedback.</p>
<p><b>Staggered concurrency (2 marks):</b> the phases of successive increments overlap: while increment k is in construction, transition or production, work on increment k+1 may already be in inception or elaboration. So the phases do not occur in strict sequence.</p>`},
    {q: String.raw`With a neat diagram, show how the phases of the Unified Process map to Pressman's generic framework activities. What is the architectural baseline?`, m: 6, ans: String.raw`<p><b>Diagram (2 marks):</b> five generic activities across the top (communication, planning, modeling, construction, deployment); UP phases below: inception under communication and planning, elaboration under planning and modeling, construction under construction, transition spanning construction and deployment, production under deployment; arrow "release: software increment".</p>
<p><b>Mapping (2 marks):</b> inception = communication + planning; elaboration = planning + modeling; construction = construction; transition = late construction + early deployment; production = deployment.</p>
<p><b>Architectural baseline (2 marks):</b> created in elaboration: the stable first architecture of the system, expressed as five models (use-case, analysis, design, implementation, deployment) and often proved by an executable architectural prototype. Later work builds on it.</p>`},
    {q: String.raw`Apply the Unified Process to an Online Examination System (students log in, view exams, attempt timed questions, submit; many concurrent users, security, fast response). For each phase give two activities and one work product.`, m: 10, ans: String.raw`<div class="tw"><table><tr><th class="l">Phase</th><th class="l">Activities</th><th class="l">Work product</th></tr>
<tr><td class="l">Inception</td><td class="l">Identify stakeholders (students, exam cell, admin); preliminary use cases (Login, Attempt exam, Submit, Create exam); assess major risks (load, cheating, security); feasibility and rough plan</td><td class="l">Vision document, initial use-case model, initial risk assessment</td></tr>
<tr><td class="l">Elaboration</td><td class="l">Refine use cases with alternate flows (network drop, time over); design the architecture (front end, exam service, question bank, results, load balancer); load-test prototype for 10,000 users</td><td class="l">Software architecture description, executable architectural prototype, revised risk list</td></tr>
<tr><td class="l">Construction</td><td class="l">Code features in iterations (attempt/submit first, then admin and results); unit and integration testing; derive acceptance tests from use cases</td><td class="l">Integrated increment, test cases, user manual</td></tr>
<tr><td class="l">Transition</td><td class="l">Beta test with a mock exam; collect feedback; fix defects; train users</td><td class="l">Delivered release, beta test report, release notes</td></tr>
<tr><td class="l">Production</td><td class="l">Monitor response time during real exams; handle change requests</td><td class="l">Defect and change reports</td></tr></table></div>
<p><b>Marking:</b> 2 marks per phase (4 phases) + 2 marks for linking risks (load, security) to elaboration.</p>`},
    {q: String.raw`State the advantages and disadvantages of the Unified Process. For which kind of project is it not a good choice?`, m: 5, ans: String.raw`<p><b>Advantages (2 marks):</b> early risk reduction; supports changing requirements; early delivery of executable software; quality through continuous testing; good documentation; continuous customer involvement; suitable for large, complex OO projects; works for maintenance.</p>
<p><b>Disadvantages (2 marks):</b> use cases not always precise; integration of increments is tricky; overlapping phases can cause confusion; needs an expert team; heavyweight process.</p>
<p><b>Not suitable (1 mark):</b> a small, short project with a two-person team (the process overhead outweighs the benefit; an agile method fits better).</p>`},
    {q: String.raw`Distinguish between the Unified Process and UML. Name the people behind them.`, m: 3, ans: String.raw`<p><b>UML</b> is a <b>notation</b> (a modeling language: use-case, class, sequence, activity, deployment diagrams and others). <b>UP</b> is a <b>process framework</b> saying what to do in which phase. UP uses UML to express its models, but UML can be used with any process (1 mark each).</p>
<p>Both came from Ivar Jacobson, Grady Booch and James Rumbaugh (1 mark).</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm1-6',
  mod: 1,
  title: 'Comparing process models and choosing one for a project',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">The most common Module 1 question is "compare these models" or "choose a model for this scenario and justify it". This lesson puts every model side by side, gives a decision procedure and a chooser tool, and solves CAT-1 question 1 in full.</p>

<h2>1. Master comparison table</h2>
<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">Waterfall</th><th class="l">Incremental</th><th class="l">RAD</th><th class="l">Prototyping</th><th class="l">Spiral</th><th class="l">UP</th><th class="l">Agile (XP, Scrum)</th></tr>
<tr><td class="l">Flow</td><td class="l">Linear</td><td class="l">Linear sequences, staggered</td><td class="l">Parallel teams, incremental</td><td class="l">Iterative cycle</td><td class="l">Evolutionary circuits</td><td class="l">Iterative, incremental phases</td><td class="l">Short iterations (1 to 4 weeks)</td></tr>
<tr><td class="l">Requirements</td><td class="l">Clear, stable</td><td class="l">Mostly clear</td><td class="l">Clear, scope constrained</td><td class="l">Fuzzy</td><td class="l">Evolving</td><td class="l">Evolving, captured as use cases</td><td class="l">Changing often</td></tr>
<tr><td class="l">Risk handling</td><td class="l">Low; late discovery</td><td class="l">Moderate (small increments)</td><td class="l">Poor for technical risk</td><td class="l">Reduces requirement risk</td><td class="l">Explicit every circuit</td><td class="l">Early, in elaboration</td><td class="l">Short feedback loops</td></tr>
<tr><td class="l">Customer involvement</td><td class="l">Start and end</td><td class="l">After each increment</td><td class="l">High (workshops)</td><td class="l">High, continuous</td><td class="l">Each circuit</td><td class="l">Continuous</td><td class="l">Daily / every sprint</td></tr>
<tr><td class="l">First working software</td><td class="l">Very late</td><td class="l">Early (core)</td><td class="l">60 to 90 days</td><td class="l">Prototype early (may be thrown away)</td><td class="l">Prototype in early circuits</td><td class="l">End of first construction iteration</td><td class="l">End of first iteration</td></tr>
<tr><td class="l">Documentation</td><td class="l">Heavy</td><td class="l">Moderate</td><td class="l">Light</td><td class="l">Light</td><td class="l">Heavy</td><td class="l">Heavy (UML models)</td><td class="l">Minimal (stories, tests)</td></tr>
<tr><td class="l">Project size</td><td class="l">Small, well-understood</td><td class="l">Medium to large, divisible</td><td class="l">Medium, modular</td><td class="l">Small to medium</td><td class="l">Large, complex</td><td class="l">Large, OO</td><td class="l">Small to medium teams</td></tr>
<tr><td class="l">Typical use</td><td class="l">Regulatory update, payroll change</td><td class="l">Word processor, college ERP</td><td class="l">Business information system</td><td class="l">UI-heavy app with unclear needs</td><td class="l">Defence, aerospace, new tech</td><td class="l">Airline reservations, banking</td><td class="l">Start-up apps, web products</td></tr>
</table></div>

<h2>2. Decision procedure for "choose a model and justify"</h2>
<ol>
<li><b>Find the deciding facts</b> in the scenario: clarity of requirements, expected change, technical risk, size and modularity, deadline and need for early delivery, customer availability.</li>
<li><b>Apply the rules</b>:
<ul>
<li>Clear, stable, small, low risk &rarr; <b>waterfall</b>.</li>
<li>Clear but needs a usable core early &rarr; <b>incremental</b>.</li>
<li>Clear, modular business system, 60 to 90 days, component library &rarr; <b>RAD</b>.</li>
<li>Customer cannot state detailed requirements; UI uncertain &rarr; <b>prototyping</b>.</li>
<li>Large, expensive, high technical risk &rarr; <b>spiral</b>.</li>
<li>Large object-oriented system, architecture matters, UML models wanted &rarr; <b>UP</b>.</li>
<li>Requirements change every few weeks, customer available, small co-located team &rarr; <b>agile (Scrum / XP)</b>.</li>
</ul></li>
<li><b>Write the answer</b>: model name, 3 to 4 justifications each tied to a fact, a short sketch of how the model would run for this project, one drawback and how to control it.</li>
</ol>

<div class="tool"><p class="tt">Process-model chooser <span>set the project facts, then press Rank</span></p>
<div class="row">
<label>Requirements <select data-x="req"><option value="clear">clear and stable</option><option value="partial">mostly known</option><option value="fuzzy">fuzzy / unknown</option></select></label>
<label>Expected change <select data-x="chg"><option value="low">low</option><option value="med">medium</option><option value="high">high (weekly)</option></select></label>
<label>Technical risk <select data-x="risk"><option value="low">low</option><option value="high">high / new technology</option></select></label>
</div>
<div class="row">
<label>Size <select data-x="size"><option value="small">small</option><option value="med">medium</option><option value="large">large</option></select></label>
<label>Early partial delivery needed <select data-x="early"><option value="no">no</option><option value="yes">yes</option></select></label>
<label>Very short deadline, modular system <select data-x="rad"><option value="no">no</option><option value="yes">yes (60 to 90 days)</option></select></label>
</div>
<div class="row">
<label>Customer available often <select data-x="cust"><option value="yes">yes</option><option value="no">no</option></select></label>
<label>OO system, architecture-first, UML wanted <select data-x="arch"><option value="no">no</option><option value="yes">yes</option></select></label>
<button class="btn" data-x="go">Rank</button>
</div>
<div class="out" data-x="out">Choose the facts and press Rank.</div>
</div>

<div class="wex"><p class="lab">Worked example 1 (CAT-1 style match-the-following)</p>
<p class="q">Match each model to the best-suited system: Models: (a) Waterfall, (b) Prototyping, (c) Spiral, (d) RAD, (e) Agile Scrum. Systems: (i) a mobile game whose features change after every user test, (ii) a satellite-control system using new hardware, (iii) a payroll update for a new statutory deduction, (iv) a hospital app whose doctors cannot describe the screens, (v) an inventory web app needed in 75 days, built from existing components by three teams.</p>
<p class="sol">Solution</p>
<ol>
<li>(a) Waterfall needs stable requirements: (iii).</li>
<li>(b) Prototyping clarifies fuzzy UI requirements: (iv).</li>
<li>(c) Spiral handles high technical risk: (ii).</li>
<li>(d) RAD: short deadline, modular, reusable components: (v).</li>
<li>(e) Scrum handles frequently changing features: (i).</li>
</ol>
<p class="ans">Answer: a-iii, b-iv, c-ii, d-v, e-i.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">VIT wants an app for students to attend remote lectures and work on group projects. The faculty is not sure which collaboration features students will actually use, and the app must be usable by next semester with more features added later. Choose a process model.</p>
<p class="sol">Solution</p>
<ol>
<li>Requirements for collaboration features are uncertain: prototype the group-project screens first.</li>
<li>Usable core needed by next semester, features later: incremental or agile delivery.</li>
<li>Students and faculty are available to give feedback each iteration.</li>
<li>Choice: agile (Scrum) with prototyping as a technique: sprint 1 to 2 deliver login and live lecture; prototypes of group features are tested with students; later sprints add chat, file sharing, project boards.</li>
<li>Drawback: scope creep; controlled by the product owner prioritising the backlog.</li>
</ol>
<p class="ans">Answer: agile (Scrum) plus prototyping; incremental is also acceptable if justified the same way.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Is it possible to combine process models? Give an example. (Pressman problem 2.8)</p>
<p class="sol">Solution</p>
<ol>
<li>Yes; no single process is perfect, so teams adapt and combine models.</li>
<li>Example 1: prototyping used inside the spiral (each circuit builds a prototype to retire a risk).</li>
<li>Example 2: incremental model where each increment is built with Scrum sprints.</li>
<li>Example 3: UP with agile practices (Agile Unified Process).</li>
</ol>
<p class="ans">Answer: yes, e.g. spiral + prototyping, incremental + Scrum.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Naming a model without tying it to facts in the scenario. Each justification must quote a fact ("requirements change weekly, so ...").</li>
<li>Giving only strengths. Examiners expect the main drawback and how you would control it.</li>
<li>Choosing waterfall for anything "important" or "safety-critical". Safety-critical with new technology is high risk: spiral (or a V-model only if requirements are completely fixed).</li>
</ul></div>

<h2>3. Going deeper</h2>
<h3>A decision flowchart</h3>
<svg viewBox="0 0 560 300" class="fig" role="img" aria-label="Decision flowchart: are requirements clear? If no, is technical risk high? yes spiral, no prototyping. If yes, do requirements change often? yes agile. If no, is early partial delivery needed? if no waterfall; if yes, modular with parallel teams and 60 to 90 days? yes RAD, no incremental. Large object-oriented with architecture focus gives UP">
<defs><marker id="p16a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<g font-size="11" text-anchor="middle">
<rect x="200" y="8" width="160" height="30" rx="15" class="s-acc f-acc" stroke-width="2"/><text x="280" y="27" class="t-acc">Requirements clear?</text>
<line x1="200" y1="23" x2="105" y2="68" class="s-gray" marker-end="url(#p16a)"/><text x="140" y="38" class="t-red">no</text>
<line x1="360" y1="23" x2="420" y2="68" class="s-gray" marker-end="url(#p16a)"/><text x="400" y="38" class="t-green">yes</text>
<rect x="30" y="70" width="150" height="30" rx="15" class="s-gray f-gray"/><text x="105" y="89" fill="currentColor">Technical risk high?</text>
<line x1="70" y1="100" x2="55" y2="140" class="s-gray" marker-end="url(#p16a)"/><text x="50" y="122" class="t-green">yes</text>
<line x1="140" y1="100" x2="160" y2="140" class="s-gray" marker-end="url(#p16a)"/><text x="162" y="122" class="t-red">no</text>
<rect x="10" y="142" width="90" height="30" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="55" y="161" class="t-purple">Spiral</text>
<rect x="115" y="142" width="100" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="165" y="161" class="t-blue">Prototyping</text>
<rect x="335" y="70" width="170" height="30" rx="15" class="s-gray f-gray"/><text x="420" y="89" fill="currentColor">Change every few weeks?</text>
<line x1="505" y1="85" x2="520" y2="140" class="s-gray" marker-end="url(#p16a)"/><text x="530" y="112" class="t-green">yes</text>
<rect x="470" y="142" width="85" height="30" rx="6" class="s-green f-green" stroke-width="2"/><text x="512" y="161" class="t-green">Agile</text>
<line x1="400" y1="100" x2="370" y2="140" class="s-gray" marker-end="url(#p16a)"/><text x="372" y="122" class="t-red">no</text>
<rect x="270" y="142" width="180" height="30" rx="15" class="s-gray f-gray"/><text x="360" y="161" fill="currentColor">Need working parts early?</text>
<line x1="290" y1="172" x2="250" y2="210" class="s-gray" marker-end="url(#p16a)"/><text x="258" y="190" class="t-red">no</text>
<line x1="430" y1="172" x2="455" y2="210" class="s-gray" marker-end="url(#p16a)"/><text x="455" y="190" class="t-green">yes</text>
<rect x="190" y="212" width="110" height="30" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="245" y="231" class="t-teal">Waterfall</text>
<rect x="370" y="212" width="180" height="30" rx="15" class="s-gray f-gray"/><text x="460" y="231" fill="currentColor">Modular, many teams, 90 days?</text>
<line x1="410" y1="242" x2="380" y2="262" class="s-gray" marker-end="url(#p16a)"/><text x="384" y="256" class="t-green">yes</text>
<line x1="510" y1="242" x2="520" y2="262" class="s-gray" marker-end="url(#p16a)"/><text x="530" y="256" class="t-red">no</text>
<rect x="330" y="264" width="90" height="30" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="375" y="283" class="t-amber">RAD</text>
<rect x="455" y="264" width="100" height="30" rx="6" class="s-pink f-pink" stroke-width="2"/><text x="505" y="283" class="t-pink">Incremental</text>
<text x="95" y="210" class="t-mute">Large OO system, architecture</text><text x="95" y="224" class="t-mute">and UML models central?</text>
<rect x="45" y="234" width="100" height="30" rx="6" class="s-red f-red" stroke-width="2"/><text x="95" y="253" class="t-red">Unified Process</text>
</g></svg>
<p>The flowchart is a starting point. Real answers weigh several facts; the chooser tool above lets you change them and see the ranking move.</p>

<h3>Where each model sits: requirement clarity vs technical risk</h3>
<svg viewBox="0 0 560 270" class="fig" role="img" aria-label="Map with requirement clarity on the horizontal axis and technical risk on the vertical axis: spiral at low clarity high risk, prototyping at low clarity low risk, agile at medium-low clarity with frequent change, UP at medium clarity medium-high risk, incremental and RAD at high clarity low to medium risk, waterfall at high clarity low risk">
<g font-size="12">
<line x1="60" y1="235" x2="540" y2="235" stroke="currentColor"/><line x1="60" y1="235" x2="60" y2="15" stroke="currentColor"/>
<text x="300" y="260" text-anchor="middle" class="t-mute">requirement clarity and stability &#8594;</text>
<text x="20" y="125" text-anchor="middle" class="t-mute" transform="rotate(-90 20 125)">technical risk &#8594;</text>
<circle cx="120" cy="50" r="30" class="s-purple f-purple" stroke-width="2"/><text x="120" y="54" text-anchor="middle" class="t-purple">Spiral</text>
<circle cx="125" cy="185" r="34" class="s-blue f-blue" stroke-width="2"/><text x="125" y="189" text-anchor="middle" class="t-blue">Prototyping</text>
<circle cx="230" cy="130" r="32" class="s-green f-green" stroke-width="2"/><text x="230" y="134" text-anchor="middle" class="t-green">Agile</text>
<circle cx="320" cy="75" r="38" class="s-red f-red" stroke-width="2"/><text x="320" y="79" text-anchor="middle" class="t-red">UP</text>
<circle cx="390" cy="160" r="36" class="s-pink f-pink" stroke-width="2"/><text x="390" y="164" text-anchor="middle" class="t-pink">Incremental</text>
<circle cx="470" cy="120" r="26" class="s-amber f-amber" stroke-width="2"/><text x="470" y="124" text-anchor="middle" class="t-amber">RAD</text>
<circle cx="490" cy="200" r="30" class="s-teal f-teal" stroke-width="2"/><text x="490" y="204" text-anchor="middle" class="t-teal">Waterfall</text>
</g></svg>
<p>Read it as a rough map, not a law: RAD sits at clear requirements but should avoid high technical risk; spiral is the only model built around high risk with unclear requirements.</p>

<h3>Scorecard (green good, amber medium, red poor)</h3>
<div class="tw"><table>
<tr><th class="l">Need</th><th>Waterfall</th><th>Incremental</th><th>RAD</th><th>Prototyping</th><th>Spiral</th><th>UP</th><th>Agile</th></tr>
<tr><td class="l">Handles changing requirements</td><td class="r">poor</td><td class="y">medium</td><td class="r">poor</td><td class="g">good</td><td class="g">good</td><td class="g">good</td><td class="g">best</td></tr>
<tr><td class="l">Early working software</td><td class="r">poor</td><td class="g">good</td><td class="g">good</td><td class="y">prototype only</td><td class="y">medium</td><td class="y">medium</td><td class="g">best</td></tr>
<tr><td class="l">Manages technical risk</td><td class="r">poor</td><td class="y">medium</td><td class="r">poor</td><td class="y">medium</td><td class="g">best</td><td class="g">good</td><td class="y">medium</td></tr>
<tr><td class="l">Easy to manage / predict</td><td class="g">best</td><td class="g">good</td><td class="y">medium</td><td class="r">poor</td><td class="r">poor</td><td class="y">medium</td><td class="y">medium</td></tr>
<tr><td class="l">Documentation produced</td><td class="g">heavy</td><td class="y">moderate</td><td class="r">light</td><td class="r">light</td><td class="g">heavy</td><td class="g">heavy</td><td class="r">minimal</td></tr>
<tr><td class="l">Low staffing needs</td><td class="g">good</td><td class="g">good</td><td class="r">many teams</td><td class="g">good</td><td class="r">experts</td><td class="r">experts</td><td class="y">small skilled team</td></tr>
</table></div>
<div class="box warn"><p class="t">Note on "documentation"</p><p>Heavy documentation is coloured green because it helps audits and maintenance, but it costs time. In an exam, say which way it cuts for the scenario: a defence contract wants it; a start-up does not.</p></div>

<h3>Worked example 4: choosing step by step (click through)</h3>
<p>Scenario: a state government wants a land-records portal. The legal rules are fixed by an act, but the system is large (30 districts), must integrate with a new GIS mapping service nobody has used before, and the first district must go live in 6 months.</p>
<div class="steps">
<div class="st"><b>Step 1: list the facts.</b> Requirements: clear and stable (set by law). Size: large. Technical risk: high (new GIS service). Delivery: first district in 6 months, others later.</div>
<div class="st"><b>Step 2: rule out.</b> Prototyping: requirements are not fuzzy. Agile: requirements are not changing every few weeks, and a government contract wants documents. Pure waterfall: nothing usable until all 30 districts are done, and GIS risk is found late. RAD: high technical risk.</div>
<div class="st"><b>Step 3: shortlist.</b> Incremental (district by district) and spiral (risk). UP is also reasonable if the team is OO-centric.</div>
<div class="st"><b>Step 4: decide.</b> Spiral for the first circuits (pass 1: specification and GIS proof-of-concept; pass 2: pilot district), then incremental roll-out of districts. Spiral is a meta-model, so this combination is legitimate.</div>
<div class="st"><b>Step 5: write the drawback and control.</b> Spiral needs risk expertise and is costly: hire one experienced risk/architecture lead and fix the number of circuits for year 1 in the contract.</div>
</div>

<div class="wex"><p class="lab">Worked example 5 (CAT-style: justify, do not just name)</p>
<p class="q">"A bank adds a field for a new PAN-Aadhaar linking rule to its existing loan system. Choose a model." A student wrote only "waterfall". Improve the answer to get full marks.</p>
<p class="sol">Solution</p>
<ol><li>Model: waterfall (linear sequential).</li>
<li>Fact 1: requirements are fixed by the regulator, well understood and stable.</li>
<li>Fact 2: it is an adaptation of an existing, documented system: Pressman's own example for waterfall.</li>
<li>Fact 3: low technical risk and no need for early partial releases.</li>
<li>Drawback and control: errors found late; control with a review at the end of each phase and early test-case design from the rule.</li></ol>
<p class="ans">Answer: name + three facts + one drawback with control. A bare model name usually earns 1 mark out of 5.</p></div>

<div class="box tip"><p class="t">Exam tip</p><p>In "choose a model" questions, quote the scenario's own words next to each reason ("the faculty is not sure which features students will use" &#8594; requirements unclear). It shows the examiner you matched facts to the model, not memorised a sentence.</p></div>
<div class="box exam"><p class="t">Asked in CAT-1 B1 Winter 2025-26 (CSI1007)</p><p>Q1(a) was "Match the following software process models with software systems" (key: a-iv, b-i, c-v, d-ii, e-iii; the question text itself is not in the supplied file, so worked example 1 uses its own systems). Q1(b) asked strengths and weaknesses of waterfall, incremental, prototype, RAD and spiral.</p></div>

<h3>Try it first</h3>
<div class="reveal"><p>Q1. A self-driving shuttle for a campus, with new lidar hardware and strict safety rules. Model?</p><button type="button" class="btn">Show answer</button><div hidden><p>Spiral: large, safety-critical and high technical risk (new hardware). Risk analysis each circuit; early circuits test the lidar integration. Not RAD (high risk) and not plain agile (safety certification wants documents).</p></div></div>
<div class="reveal"><p>Q2. A food-delivery start-up changes features after each weekly user test; five developers sit together. Model?</p><button type="button" class="btn">Show answer</button><div hidden><p>Agile (Scrum with XP practices): requirements change every week, the customer (product owner) is available, small co-located team, working software every 1-2 week sprint.</p></div></div>
<div class="reveal"><p>Q3. Can you combine prototyping with waterfall? How?</p><button type="button" class="btn">Show answer</button><div hidden><p>Yes: use a throwaway prototype during communication/modeling to pin down unclear UI requirements, then run the rest as waterfall with the now-stable requirements. Prototyping is often a technique inside another model.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Clear, stable, small, low risk</div><div class="bk">Waterfall.</div></div>
<div class="flip"><div class="fr">Clear, need usable core early</div><div class="bk">Incremental.</div></div>
<div class="flip"><div class="fr">Clear, modular, 60-90 days, many teams, reuse</div><div class="bk">RAD.</div></div>
<div class="flip"><div class="fr">Customer cannot state details</div><div class="bk">Prototyping.</div></div>
<div class="flip"><div class="fr">Large, high technical risk</div><div class="bk">Spiral.</div></div>
<div class="flip"><div class="fr">Large OO system, architecture first, UML</div><div class="bk">Unified Process.</div></div>
<div class="flip"><div class="fr">Requirements change every few weeks</div><div class="bk">Agile (Scrum, XP).</div></div>
<div class="flip"><div class="fr">Full-mark "choose" answer</div><div class="bk">Model + 3-4 facts from the scenario + how it runs + one drawback and its control.</div></div>
</div>
`,
  quiz: [
    {q: 'A start-up keeps changing its feature list every two weeks. Best model?', o: ['Waterfall', 'Agile (Scrum)', 'RAD', 'V-model'], a: 1, w: 'Short sprints with feedback absorb frequent change.'},
    {q: 'A safety-critical system using unproven technology, large budget. Best model?', o: ['Waterfall', 'Spiral', 'RAD', 'Code-and-fix'], a: 1, w: 'High technical risk calls for explicit risk analysis.'},
    {q: 'Customer has only general objectives and cannot describe screens. Best model?', o: ['Prototyping', 'Waterfall', 'RAD', 'Incremental'], a: 0, w: 'Prototyping clarifies fuzzy requirements.'},
    {q: 'Which model gives the latest first working software?', o: ['Incremental', 'Waterfall', 'Scrum', 'RAD'], a: 1, w: 'Waterfall delivers only at the end.'},
    {q: 'A large OO system where a stable architecture and UML models are required early. Best model?', o: ['Unified Process', 'Prototyping', 'Waterfall', 'Kanban'], a: 0, w: 'UP is architecture-centric and built around UML.'},
    {q: 'Which models can be combined?', o: ['None', 'Only waterfall and V', 'Many, e.g. spiral with prototyping, incremental with Scrum', 'Only agile models'], a: 2, w: 'Teams adapt and combine models to fit the project.'},
    {q: String.raw`A payroll system must be updated for a new statutory deduction; rules are fixed and documented. Best model?`, o: [String.raw`Spiral`, String.raw`Waterfall`, String.raw`Prototyping`, String.raw`Scrum`], a: 1, w: String.raw`Stable, well-understood requirements on an existing system is the classic waterfall case. Spiral and prototyping add needless overhead; Scrum suits frequent change.`},
    {q: String.raw`An inventory web app is needed in 75 days; three teams can build it from existing components. Best model?`, o: [String.raw`RAD`, String.raw`Spiral`, String.raw`Waterfall`, String.raw`Concurrent`], a: 0, w: String.raw`Modular system, reusable components, parallel teams and a 60-90 day window are all RAD conditions.`},
    {q: String.raw`Which model has the LOWEST ability to handle requirement changes late in the project?`, o: [String.raw`Agile`, String.raw`Spiral`, String.raw`Waterfall`, String.raw`Prototyping`], a: 2, w: String.raw`Waterfall signs off each phase; a late change means going back through all phases. The others are iterative.`},
    {q: String.raw`Which pair is a legitimate combination?`, o: [String.raw`Prototyping used inside spiral circuits`, String.raw`RAD with no teams`, String.raw`Waterfall with no requirements`, String.raw`Scrum with no backlog`], a: 0, w: String.raw`Spiral is a meta-model and often uses prototyping to reduce risk in early circuits. The other options remove what defines each model.`},
    {q: String.raw`A satellite-control system with new hardware is best matched to`, o: [String.raw`RAD`, String.raw`Spiral`, String.raw`Incremental`, String.raw`Waterfall`], a: 1, w: String.raw`High technical risk and high cost call for spiral's risk analysis. RAD explicitly fails under high technical risk.`},
    {q: String.raw`Spot the error: "Agile is best for every project because it is modern."`, o: [String.raw`No error`, String.raw`Agile suits changing requirements and small co-located teams; regulated, fixed or very large projects may need other models`, String.raw`Agile cannot produce software`, String.raw`Agile is older than waterfall`], a: 1, w: String.raw`Model choice depends on project facts. Agile has limits (documentation, scale, customer availability).`},
    {q: String.raw`In a "choose a model" answer, which earns the most marks?`, o: [String.raw`Naming the model only`, String.raw`Naming it and drawing the diagram only`, String.raw`Naming it, tying 3-4 reasons to scenario facts, sketching how it runs and noting a drawback`, String.raw`Listing all models`], a: 2, w: String.raw`Examiners mark justification tied to the scenario; naming alone gets little.`},
    {q: String.raw`A hospital's doctors cannot describe the screens they want. First step?`, o: [String.raw`Freeze requirements and code`, String.raw`Build a quick prototype of the screens for feedback`, String.raw`Start a 90-day RAD time-box`, String.raw`Do a full risk analysis of hardware`], a: 1, w: String.raw`Fuzzy UI requirements are the prototyping case; freezing or RAD assumes clear requirements.`}
  ],
  exam: [
    {q: 'Bring out the strengths and weaknesses of the following process models: waterfall, incremental, prototype, RAD and spiral. [CAT-1 B1 Winter 2025-26, CSI1007, Q1(b)]', m: 8, ans: String.raw`<p>The key awards marks for about four to five strengths and weaknesses per model. A table is the fastest full-mark layout.</p>
<div class="tw"><table><tr><th class="l">Model</th><th class="l">Strengths</th><th class="l">Weaknesses</th></tr>
<tr><td class="l">Waterfall</td><td class="l">Simple, easy to use; well-defined stages with clear documentation; easy to manage; suits small projects with stable, well-understood requirements; progress measurable per phase</td><td class="l">Inflexible to change; errors found late (testing late); unsuitable for complex/long projects; minimal customer involvement after requirements; high risk if requirements misunderstood</td></tr>
<tr><td class="l">Incremental</td><td class="l">Working software early and continuously; risk easier to manage; feedback after each increment; changes accommodated between increments; suits large systems split into modules</td><td class="l">Needs good planning and architecture up front; integration of increments complex; total cost may exceed waterfall; unsuitable if system cannot be modularised</td></tr>
<tr><td class="l">Prototyping</td><td class="l">Clear understanding of user requirements; early user involvement and satisfaction; reduces requirement-mismatch risk; useful when requirements are unclear; early visibility</td><td class="l">Users mistake prototype for final system; poor prototypes lead to inefficient final systems; more time and cost; documentation neglected; not ideal for very large systems</td></tr>
<tr><td class="l">RAD</td><td class="l">Very fast using reusable components; high user involvement; reduces development time; encourages reuse; suits time-critical applications</td><td class="l">Needs highly skilled developers; unsuitable for large, complex or performance-critical systems; depends on user availability; expensive tools and staff; not for high technical risk</td></tr>
<tr><td class="l">Spiral</td><td class="l">Strong risk analysis; flexible, supports change; combines waterfall and prototyping; suits large, complex, high-risk projects; continuous customer involvement</td><td class="l">Complex to manage; needs risk-assessment expertise; expensive, time-consuming; not for small/low-risk projects; heavy documentation and planning</td></tr></table></div>`},
    {q: 'Match the following software process models with suitable software systems and justify each match in one line: (a) Waterfall (b) Incremental (c) Prototyping (d) Spiral (e) RAD; systems: (i) nuclear-plant monitoring software using a new sensor network, (ii) an interactive e-learning portal whose UI is unclear, (iii) a library system update for a new fine rule, (iv) a modular inventory system needed in 80 days with reusable components, (v) a word processor released as core editing first and spell-check later. [CAT-1 style, modelled on Q1(a)]', m: 5, ans: String.raw`<p>a-iii: requirements fixed and well understood, low risk, linear flow is enough.</p>
<p>b-v: core product first, more features in later increments.</p>
<p>c-ii: UI requirements fuzzy; a prototype lets users react to screens.</p>
<p>d-i: safety-critical and new technology means high risk; spiral analyses risk every circuit.</p>
<p>e-iv: well-understood, modular, short deadline (60 to 90 days), component reuse, parallel teams.</p>
<p>(1 mark per correct match with justification. The actual CAT-1 item gave a-iv, b-i, c-v, d-ii, e-iii for its own list of systems, which is not reproduced in the key.)</p>`},
    {q: 'A university wants a system allowing remote students to attend lectures and participate in group projects. Which process model would you recommend? Justify your choice and explain how the project would proceed under it.', m: 10, ans: String.raw`<p><b>Choice (1 mark):</b> agile (Scrum) with prototyping for unclear features (incremental also acceptable with the same reasoning).</p>
<p><b>Justification (4 marks):</b> (1) collaboration and group-project needs are uncertain, so they must be discovered through prototypes; (2) the university needs a usable core (login, live lectures) quickly, with features added later; (3) students and faculty are available to review each increment; (4) requirements will change as usage data comes in (e.g. bandwidth issues, new assessment rules).</p>
<p><b>How it proceeds (4 marks):</b> product owner (academic coordinator) builds a product backlog: authentication, live lecture streaming, recording playback, group creation, chat, file sharing, project board, grading. Sprint 1 to 2: login and live lecture; sprint review with faculty. Low-fidelity prototypes of group features tested with students; feedback reorders the backlog. Later sprints add chat, file sharing and boards. Daily scrums; retrospective after every sprint. Non-functional needs (support 2000 concurrent users, low-bandwidth mode) become acceptance criteria.</p>
<p><b>Drawback and control (1 mark):</b> scope creep and light documentation; control by a strict product owner, definition of done that includes documentation, and periodic architectural review.</p>`},
    {q: String.raw`A state government wants a land-records portal: rules are fixed by law, 30 districts, a brand-new GIS mapping service must be integrated, and the first district must go live in 6 months. Recommend a process model (or combination) and justify. State one risk and its control.`, m: 10, ans: String.raw`<p><b>Recommendation (2 marks):</b> spiral for the first circuits, then incremental roll-out district by district (spiral is a meta-model, so combining is allowed).</p>
<p><b>Justification (5 marks):</b></p><ul><li>Large system and high technical risk (unfamiliar GIS service): spiral's risk analysis each circuit; circuit 1 = specification + GIS proof-of-concept; circuit 2 = pilot district.</li>
<li>Requirements are clear and stable (set by law), so after the risky parts are settled, increments (groups of districts) can follow a linear sequence each.</li>
<li>First district in 6 months: the pilot is the first increment (core product).</li>
<li>Government contract needs documentation and milestones: anchor point milestones of the spiral and increment releases give them.</li>
<li>Why not others: waterfall delays everything to the end and finds GIS problems late; RAD fails with high technical risk; prototyping is for fuzzy requirements; agile fits frequent change and small teams, not a fixed legal scope.</li></ul>
<p><b>Risk and control (3 marks):</b> spiral needs risk-assessment expertise and can overrun cost; control by appointing an experienced architect, fixing the number of circuits and budget for year 1, and reviewing at each anchor point.</p>`},
    {q: String.raw`Compare waterfall, incremental, prototyping, spiral and agile on: flow, requirements, customer involvement, risk handling, and when first working software appears. Present as a table.`, m: 10, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Waterfall</th><th class="l">Incremental</th><th class="l">Prototyping</th><th class="l">Spiral</th><th class="l">Agile</th></tr>
<tr><td class="l">Flow</td><td class="l">Linear</td><td class="l">Staggered linear sequences</td><td class="l">Iterative loop</td><td class="l">Evolutionary circuits</td><td class="l">Short iterations</td></tr>
<tr><td class="l">Requirements</td><td class="l">Clear, stable</td><td class="l">Mostly clear</td><td class="l">Fuzzy</td><td class="l">Evolving</td><td class="l">Changing often</td></tr>
<tr><td class="l">Customer involvement</td><td class="l">Start and end</td><td class="l">After each increment</td><td class="l">Continuous evaluation</td><td class="l">Each circuit</td><td class="l">Daily / each sprint</td></tr>
<tr><td class="l">Risk handling</td><td class="l">Poor, late discovery</td><td class="l">Spread over increments</td><td class="l">Reduces requirement risk</td><td class="l">Explicit every circuit</td><td class="l">Short feedback loops</td></tr>
<tr><td class="l">First working software</td><td class="l">End</td><td class="l">After increment 1</td><td class="l">Prototype early (may be discarded)</td><td class="l">Prototypes in early circuits</td><td class="l">End of first iteration</td></tr></table></div>
<p><b>Marking:</b> 2 marks per model (correct on all five points). Add one line: no model is best for all projects; choose by project facts.</p>`},
    {q: String.raw`Give one real-world example system for each: waterfall, incremental, RAD, prototyping, spiral, UP, Scrum. One-line reason each.`, m: 7, ans: String.raw`<ul><li><b>Waterfall:</b> GST-rate update to an existing billing system: stable legal requirements.</li>
<li><b>Incremental:</b> word processor or college ERP: core first, features later.</li>
<li><b>RAD:</b> inventory or HR business system in 60-90 days from reusable components with several teams.</li>
<li><b>Prototyping:</b> hospital patient-record UI where doctors cannot describe screens.</li>
<li><b>Spiral:</b> satellite or defence control software with new hardware: high risk.</li>
<li><b>UP:</b> airline reservation or core banking rebuilt in an OO language: architecture and UML models matter.</li>
<li><b>Scrum:</b> start-up mobile app with weekly feature changes.</li></ul><p>1 mark each (example + reason).</p>`},
    {q: String.raw`"There is no single best process model." Discuss with reference to at least four models.`, m: 5, ans: String.raw`<p>Each model makes assumptions that hold only for some projects (1 mark):</p>
<ul><li>Waterfall assumes stable requirements; it fails when they change (1).</li>
<li>Prototyping assumes the customer will react to a mock-up; it risks a shipped prototype if rules are not agreed (1).</li>
<li>Spiral assumes risk expertise and budget; it is wasteful for small low-risk work (1).</li>
<li>Agile assumes an available customer and a small skilled team; it struggles where heavy documentation or large distributed teams are required (1).</li></ul>
<p>So the model is chosen per project (requirements clarity, risk, size, deadline, customer availability), and models can be combined.</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    g('go').addEventListener('click', function () {
      var f = {}; ['req', 'chg', 'risk', 'size', 'early', 'rad', 'cust', 'arch'].forEach(function (k) { f[k] = g(k).value; });
      var M = [
        {n: 'Waterfall', s: 0, r: []}, {n: 'Incremental', s: 0, r: []}, {n: 'RAD', s: 0, r: []},
        {n: 'Prototyping', s: 0, r: []}, {n: 'Spiral', s: 0, r: []}, {n: 'Unified Process', s: 0, r: []}, {n: 'Agile (Scrum / XP)', s: 0, r: []}
      ];
      function add(i, v, why) { M[i].s += v; if (v > 0) M[i].r.push(why); }
      if (f.req === 'clear') { add(0, 3, 'requirements clear and stable'); add(1, 2, 'requirements well defined'); add(2, 2, 'requirements well understood'); }
      if (f.req === 'partial') { add(1, 2, 'requirements mostly known'); add(5, 1, 'use cases can be refined in elaboration'); add(3, 1, 'prototype can clarify the unknown part'); add(6, 1, 'stories can evolve'); }
      if (f.req === 'fuzzy') { add(0, -3); add(2, -2); add(3, 3, 'requirements fuzzy: build a prototype to discover them'); add(4, 1, 'early circuits can produce a specification'); add(6, 1, 'requirements emerge through iterations'); }
      if (f.chg === 'low') { add(0, 2, 'little change expected'); }
      if (f.chg === 'med') { add(1, 1, 'changes absorbed between increments'); add(4, 1, 'plan adjusted each circuit'); add(5, 1, 'iterations absorb change'); add(0, -1); }
      if (f.chg === 'high') { add(0, -3); add(6, 3, 'frequent change handled by short iterations'); add(4, 1, 'evolutionary releases'); add(3, 1, 'prototype tuned by feedback'); }
      if (f.risk === 'high') { add(4, 3, 'high technical risk needs risk analysis every circuit'); add(5, 1, 'risks attacked early in elaboration'); add(2, -3); add(0, -2); }
      if (f.size === 'small') { add(0, 1, 'small project'); add(6, 1, 'small team suits agile'); add(4, -2); add(5, -1); }
      if (f.size === 'med') { add(1, 1, 'medium system can be split into increments'); add(6, 1, 'manageable by a few agile teams'); }
      if (f.size === 'large') { add(4, 2, 'large, complex system'); add(5, 2, 'large system benefits from architecture-centric process'); add(1, 1, 'large system delivered in increments'); add(6, -1); add(3, -1); }
      if (f.early === 'yes') { add(1, 3, 'core product delivered early'); add(6, 1, 'working software every iteration'); add(0, -1); }
      if (f.rad === 'yes') { add(2, 3, 'short deadline, modular, parallel teams, reuse'); }
      if (f.cust === 'yes') { add(6, 2, 'customer available for frequent feedback'); add(3, 1, 'customer can evaluate prototypes'); }
      if (f.cust === 'no') { add(6, -2); add(3, -1); add(2, -1); add(0, 1, 'needs customer mainly at the start'); }
      if (f.arch === 'yes') { add(5, 2, 'architecture-centric, UML-based'); }
      M.sort(function (a, b) { return b.s - a.s; });
      var h = '<ol>';
      M.forEach(function (m, i) {
        h += '<li><b>' + m.n + '</b> (score ' + m.s + ')' + (i < 3 && m.r.length ? ': ' + m.r.join('; ') : '') + '</li>';
      });
      h += '</ol><p>Write the top choice with 3 to 4 of these reasons, then one drawback and how you would control it.</p>';
      g('out').innerHTML = h;
    });
  }
});

COURSE.lessons.push({
  id: 'm1-7',
  mod: 1,
  title: 'Agility: the agile process and its principles',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Agility is an effective, rapid response to change. In 2001 seventeen developers signed the Agile Manifesto; its four values and twelve principles are a favourite short and long question. This lesson covers what agility is, the cost of change, what an agile process assumes, the principles and the debate around agile.</p>

<h2>1. The Agile Manifesto (2001)</h2>
<div class="box"><p class="t">Four values: we value ...</p>
<ol>
<li><b>Individuals and interactions</b> over processes and tools</li>
<li><b>Working software</b> over comprehensive documentation</li>
<li><b>Customer collaboration</b> over contract negotiation</li>
<li><b>Responding to change</b> over following a plan</li>
</ol>
<p>"While there is value in the items on the right, we value the items on the left more." Agile does not ban documents or plans; it ranks them lower.</p></div>

<h2>2. What is agility?</h2>
<p>Pressman's slide: agility is</p>
<ul>
<li>an effective (rapid and adaptive) response to change;</li>
<li>effective communication among all stakeholders;</li>
<li>drawing the customer onto the team (removing the "us and them" attitude);</li>
<li>organising a team so that it is in control of the work performed;</li>
<li>rapid, incremental delivery of software.</li>
</ul>
<p>Jacobson: the pervasiveness of change is the primary driver for agility. Agility can be applied to <b>any</b> process if the team can adapt and streamline tasks, plan for fluidity, keep only essential work products and deliver incrementally.</p>

<h2>3. Agility and the cost of change</h2>
<svg viewBox="0 0 500 230" class="fig" role="img" aria-label="Cost of change against development schedule progress: conventional process rises steeply, agile process stays nearly flat">
<g font-size="11" fill="currentColor">
<line x1="50" y1="200" x2="480" y2="200" stroke="currentColor"/><line x1="50" y1="200" x2="50" y2="15" stroke="currentColor"/>
<text x="265" y="222" text-anchor="middle">Development schedule progress</text>
<text x="18" y="110" transform="rotate(-90 18 110)" text-anchor="middle">Development cost of change</text>
<path d="M55 195 C200 190 320 160 440 25" class="s-red" fill="none" stroke-width="2"/>
<path d="M55 195 C200 175 330 160 460 140" class="s-green" fill="none" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M55 195 C150 178 300 172 460 168" class="s-teal" fill="none" stroke-width="2" stroke-dasharray="2 3"/>
<text x="300" y="60" class="t-red">conventional process</text>
<text x="380" y="132" class="t-green">agile process</text>
<text x="330" y="186" class="t-teal">idealised agile</text>
</g></svg>
<p>Conventional wisdom: the cost of change rises <b>non-linearly</b> as a project progresses. A change during requirements gathering is cheap (edit a document); the same change during validation testing may require architectural changes, new components and new tests. A well-designed agile process <b>flattens the curve</b> through incremental delivery combined with continuous unit testing and pair programming, so late changes are much cheaper.</p>

<h2>4. What is an agile process?</h2>
<p>It addresses three key assumptions (Fowler) about most projects:</p>
<ol>
<li>It is difficult to predict which requirements will persist and which will change, or how priorities will change.</li>
<li>Design and construction are interleaved; it is hard to predict how much design is needed before construction proves it.</li>
<li>Analysis, design, construction and testing are not as predictable as we would like.</li>
</ol>
<p>So the process must be <b>adaptable</b>, and must adapt <b>incrementally</b>, using <b>customer feedback on software increments</b> (executable prototypes) delivered in <b>short time periods</b>. Pressman's slide: an agile process is driven by customer scenarios; customer feedback is frequent and acted on; recognises that plans are short-lived; develops iteratively with heavy emphasis on construction; delivers multiple increments; adapts as changes occur.</p>

<h2>5. The twelve agility principles (Agile Alliance)</h2>
<div class="tw"><table>
<tr><th>#</th><th class="l">Principle (short form)</th></tr>
<tr><td>1</td><td class="l">Highest priority: satisfy the customer through early and continuous delivery of valuable software</td></tr>
<tr><td>2</td><td class="l">Welcome changing requirements, even late in development; harness change for the customer's competitive advantage</td></tr>
<tr><td>3</td><td class="l">Deliver working software frequently, from a couple of weeks to a couple of months, preferring the shorter timescale</td></tr>
<tr><td>4</td><td class="l">Business people and developers work together daily throughout the project</td></tr>
<tr><td>5</td><td class="l">Build projects around motivated individuals; give them the environment and support, and trust them</td></tr>
<tr><td>6</td><td class="l">Face-to-face conversation is the most efficient and effective way to convey information</td></tr>
<tr><td>7</td><td class="l">Working software is the primary measure of progress</td></tr>
<tr><td>8</td><td class="l">Agile processes promote sustainable development; sponsors, developers and users keep a constant pace indefinitely</td></tr>
<tr><td>9</td><td class="l">Continuous attention to technical excellence and good design enhances agility</td></tr>
<tr><td>10</td><td class="l">Simplicity, the art of maximising the amount of work not done, is essential</td></tr>
<tr><td>11</td><td class="l">The best architectures, requirements and designs emerge from self-organising teams</td></tr>
<tr><td>12</td><td class="l">At regular intervals the team reflects on how to become more effective, then tunes and adjusts its behaviour</td></tr>
</table></div>
<p>Pressman summarises them in three paragraphs: <b>customer satisfaction</b> through rapid delivery and welcomed change; a <b>motivated, face-to-face team</b> pursuing technical excellence, simplicity and a sustainable pace; and a <b>self-organising, introspective team</b>.</p>

<h3>Human factors in an agile team (Pressman)</h3>
<p>Competence, common focus, collaboration, decision-making ability, fuzzy problem-solving ability, mutual trust and respect, self-organisation.</p>

<h2>6. Phases of the agile model (your Module I slides)</h2>
<ol>
<li><b>Requirements gathering</b>: define requirements, business opportunity, time and effort; evaluate technical and economic feasibility.</li>
<li><b>Design the requirements</b>: with stakeholders; user-flow diagrams or high-level UML.</li>
<li><b>Construction / iteration</b>: designers and developers build a working product with minimal functionality, improved over iterations.</li>
<li><b>Testing / quality assurance</b>: QA examines performance and looks for bugs.</li>
<li><b>Deployment</b>: the product is issued into the users' work environment.</li>
<li><b>Feedback</b>: the team receives feedback and works through it in the next iteration.</li>
</ol>
<div class="tw"><table>
<tr><th class="l">Advantages (your slides)</th><th class="l">Disadvantages (your slides)</th></tr>
<tr><td class="l">1. Frequent delivery<br>2. Face-to-face communication with clients<br>3. Efficient design that fulfils the business requirement<br>4. Changes acceptable at any time<br>5. Reduces total development time</td><td class="l">1. Shortage of formal documents causes confusion; decisions taken in different phases can be misinterpreted by team members<br>2. Lack of documentation makes maintenance hard once developers move to other projects<br>3. (Pressman) Hard to scale to large teams; depends on skilled, committed people; customer must be available</td></tr>
</table></div>

<h2>7. The politics of agile development</h2>
<p>Highsmith's two caricatures: agilists call traditionalists "stick-in-the-muds who prefer flawless documentation to working systems"; traditionalists call agilists "glorified hackers" who will be surprised when they scale up. Pressman's conclusion: <b>no one is against agility</b>; the real question is how best to achieve it while still delivering reliability, usability and maintainability. Take the best of both schools.</p>

<h3>Other agile frameworks (brief)</h3>
<div class="tw"><table>
<tr><th class="l">Framework</th><th class="l">Core idea</th></tr>
<tr><td class="l">XP</td><td class="l">Engineering practices: stories, pair programming, test-first, refactoring (next lesson)</td></tr>
<tr><td class="l">Scrum</td><td class="l">Time-boxed sprints, product owner, Scrum master (lesson after next)</td></tr>
<tr><td class="l">Crystal (your slides)</td><td class="l">People over processes; teams find their own solutions; focus on people, interaction, community, skills and talents; method chosen by team size and criticality</td></tr>
<tr><td class="l">Kanban</td><td class="l">Visualise work on a board, limit work in progress, explicit policies and definition of done, continuous improvement</td></tr>
<tr><td class="l">DevOps</td><td class="l">Developers plus operations: continuous development, testing, integration, deployment and monitoring</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">For each situation name the manifesto value or principle it violates: (a) the team spends three weeks writing a 200-page design document before any code; (b) the client is told "that change is not in the signed contract"; (c) the team works 80-hour weeks every sprint; (d) progress is reported as "documents completed".</p>
<p class="sol">Solution</p>
<ol>
<li>(a) Working software over comprehensive documentation; principle 10 (simplicity).</li>
<li>(b) Customer collaboration over contract negotiation; principle 2 (welcome change).</li>
<li>(c) Principle 8: sustainable pace.</li>
<li>(d) Principle 7: working software is the primary measure of progress.</li>
</ol>
<p class="ans">Answer: (a) value 2 / P10, (b) value 3 / P2, (c) P8, (d) P7.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Explain with the cost-of-change curve why a stakeholder asking for a major functional change during validation testing hurts a waterfall project more than an agile one.</p>
<p class="sol">Solution</p>
<ol>
<li>In waterfall, validation testing is near the end; the change may need architectural redesign, three new components, changes to five others and new tests: the conventional curve is steep here.</li>
<li>In agile, the system is built in small increments with continuous unit tests and refactoring; the change becomes a new story in the next iteration, touching a small, well-tested increment.</li>
<li>Regression tests run automatically, so side effects are found quickly: the agile curve stays flatter.</li>
</ol>
<p class="ans">Answer: incremental delivery plus continuous testing flattens the cost-of-change curve.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A defence contractor must build flight-control software for a fighter jet under a fixed government contract with formal certification. Should it use a pure agile process?</p>
<p class="sol">Solution</p>
<ol>
<li>Certification demands formal documentation and traceability: conflicts with minimal documentation.</li>
<li>A fixed contract limits "welcome changing requirements".</li>
<li>Safety-critical with high technical risk: spiral or V-model with formal reviews is safer.</li>
<li>Agile practices (continuous integration, automated tests) can still be used inside that framework.</li>
</ol>
<p class="ans">Answer: not pure agile; use a plan-driven/spiral process and borrow agile practices.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Your Module I slide (copied from a web tutorial) says agile "does not involve long-term planning" yet also that "project scope and requirements are laid down at the beginning". Read it as: the overall scope, iteration length and number of iterations are planned up front, but <b>detailed requirements evolve</b> every iteration. Never write that agile fixes all requirements at the start.</li>
<li>Writing "agile means no documentation". The manifesto values working software <i>more</i> than documentation, not instead of it.</li>
<li>Listing the four values as "principles". Values = 4 lines of the manifesto; principles = 12 statements.</li>
</ul></div>

<h2>8. Going deeper</h2>
<h3>The agile cycle (your Module I slides' six phases)</h3>
<svg viewBox="0 0 560 260" class="fig" role="img" aria-label="Agile cycle: requirements, design, construction or iteration, testing, deployment, feedback, then back to requirements for the next iteration; each loop delivers a working increment">
<defs><marker id="p17a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-acc"/></marker></defs>
<g font-size="12" text-anchor="middle">
<circle cx="280" cy="130" r="95" class="s-acc" fill="none" stroke-width="2" stroke-dasharray="4 4"/>
<rect x="225" y="15" width="110" height="32" rx="16" class="s-blue f-blue" stroke-width="2"/><text x="280" y="36" class="t-blue">Requirements</text>
<rect x="355" y="62" width="100" height="32" rx="16" class="s-purple f-purple" stroke-width="2"/><text x="405" y="83" class="t-purple">Design</text>
<rect x="355" y="168" width="120" height="32" rx="16" class="s-amber f-amber" stroke-width="2"/><text x="415" y="189" class="t-amber">Construction</text>
<rect x="230" y="213" width="100" height="32" rx="16" class="s-teal f-teal" stroke-width="2"/><text x="280" y="234" class="t-teal">Testing / QA</text>
<rect x="85" y="168" width="110" height="32" rx="16" class="s-green f-green" stroke-width="2"/><text x="140" y="189" class="t-green">Deployment</text>
<rect x="95" y="62" width="100" height="32" rx="16" class="s-pink f-pink" stroke-width="2"/><text x="145" y="83" class="t-pink">Feedback</text>
<path d="M336 36 C360 40 380 50 395 60" class="s-acc" fill="none" marker-end="url(#p17a)"/>
<path d="M410 95 C425 120 425 145 418 166" class="s-acc" fill="none" marker-end="url(#p17a)"/>
<path d="M380 200 C360 215 345 225 332 228" class="s-acc" fill="none" marker-end="url(#p17a)"/>
<path d="M229 228 C205 222 185 212 170 201" class="s-acc" fill="none" marker-end="url(#p17a)"/>
<path d="M135 167 C125 140 128 115 138 96" class="s-acc" fill="none" marker-end="url(#p17a)"/>
<path d="M170 61 C185 50 205 40 223 34" class="s-acc" fill="none" marker-end="url(#p17a)"/>
<text x="280" y="126" class="t-acc" font-weight="bold">one iteration</text><text x="280" y="143" font-size="11" fill="currentColor">1-4 weeks, ends in</text><text x="280" y="158" font-size="11" fill="currentColor">working software</text>
</g></svg>

<h3>Plan-driven vs agile: what is fixed and what flexes</h3>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="Two triangles: in plan-driven development scope is fixed and time and cost are estimated; in agile development time and cost are fixed per iteration and scope is estimated and flexes">
<g font-size="12" text-anchor="middle">
<polygon points="140,30 40,170 240,170" class="s-blue f-blue" stroke-width="2"/>
<text x="140" y="22" class="t-blue" font-weight="bold">Scope: FIXED</text>
<text x="40" y="190" class="t-mute">time: estimated</text><text x="240" y="190" class="t-mute">cost: estimated</text>
<text x="140" y="130" class="t-blue">Plan-driven</text><text x="140" y="146" font-size="11" fill="currentColor">(waterfall)</text>
<polygon points="320,30 520,30 420,170" class="s-green f-green" stroke-width="2"/>
<text x="320" y="20" class="t-green" font-weight="bold">Time: FIXED</text><text x="520" y="20" class="t-green" font-weight="bold">Cost: FIXED</text>
<text x="420" y="190" class="t-amber" font-weight="bold">Scope: estimated, flexes</text>
<text x="420" y="75" class="t-green">Agile</text><text x="420" y="91" font-size="11" fill="currentColor">(sprints, time-boxes)</text>
</g></svg>
<div class="box note"><p class="t">Beyond the syllabus</p><p>This "inverted triangle" is a common way to explain agile (time-boxes fix time and team cost; the backlog decides how much scope fits). It is not on your slides, but it explains why agile "welcomes change": change only reorders the backlog.</p></div>

<div class="box formula"><p class="t">Rule to memorise: the four values</p>
<p><b>Individuals and interactions</b> over processes and tools; <b>working software</b> over comprehensive documentation; <b>customer collaboration</b> over contract negotiation; <b>responding to change</b> over following a plan. "While there is value in the items on the right, we value the items on the left more."</p>
<p><b>Fowler's three assumptions:</b> requirements and priorities are unpredictable; design and construction are interleaved; analysis, design, construction and testing are not predictable.</p></div>

<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Plan-driven (prescriptive)</th><th class="l">Agile</th></tr>
<tr><td class="l">Planning</td><td class="l b">Detailed plan up front</td><td class="l g">Plan per iteration; plan is flexible</td></tr>
<tr><td class="l">Change</td><td class="l r">Controlled, expensive late</td><td class="l g">Welcomed, even late</td></tr>
<tr><td class="l">Customer</td><td class="l y">Contract, involved at start and end</td><td class="l g">Part of the team, daily</td></tr>
<tr><td class="l">Main work product</td><td class="l b">Documents per phase</td><td class="l g">Operational software increment; user stories and test cases</td></tr>
<tr><td class="l">Progress measured by</td><td class="l y">Phases and documents completed</td><td class="l g">Working software</td></tr>
<tr><td class="l">Team</td><td class="l y">Managed, role-based</td><td class="l g">Self-organising, in control of its work</td></tr>
<tr><td class="l">Suits</td><td class="l l">Stable requirements, large regulated projects</td><td class="l l">Changing requirements, small co-located teams</td></tr>
</table></div>

<h3>Worked example 4: agility in action (click through)</h3>
<p>A student team builds a college fest app in three 2-week iterations. Watch the principles at work.</p>
<div class="steps">
<div class="st"><b>Iteration 1 plan.</b> The fest committee head joins the team (customer on the team; principle 4). Top stories: event list, schedule. No 50-page spec (value 2: working software over documentation).</div>
<div class="st"><b>Iteration 1 end.</b> Working app with the event list shown at the committee meeting (principles 1, 3, 7: early delivery, frequent delivery, working software as progress).</div>
<div class="st"><b>Change arrives.</b> Committee: "we need live seat counts for workshops". The team adds it to the top of the list for iteration 2 rather than arguing about the original plan (value 4; principle 2: welcome change).</div>
<div class="st"><b>Iteration 2.</b> Seat counts built. The team works normal hours (principle 8, sustainable pace) and keeps design simple: no admin dashboard until asked (principle 10, simplicity).</div>
<div class="st"><b>Retrospective.</b> "Testing at the end of the iteration was rushed." They decide to write tests with each story next time (principle 12: reflect and adjust; principle 9: technical excellence).</div>
<div class="st"><b>Iteration 3.</b> Ticket QR codes, with tests written alongside. The cost of each change stayed small because every increment was tested and integrated: the flattened cost-of-change curve.</div>
</div>

<div class="wex"><p class="lab">Worked example 5 (spot the error)</p>
<p class="q">"Agile means no planning, no design and no documentation." Correct the statement.</p>
<p class="sol">Solution</p>
<ol><li>Agile keeps all five framework activities; Pressman calls it "software engineering lite": they morph into a minimal task set.</li>
<li>Planning happens every iteration (release and iteration planning); design is kept simple and refined (for example by refactoring).</li>
<li>Documentation is kept lean: the most important documents are user stories and their test cases (Pressman).</li></ol>
<p class="ans">Answer: agile reduces, not removes, planning, design and documentation; it values working software <b>more</b>, not exclusively.</p></div>

<div class="box tip"><p class="t">Exam tip</p><p>When asked for "agility principles", write the principle and a one-line example for each. Eight principles with examples beat twelve bare lines. Group them as Pressman does: customer satisfaction, team, self-organisation.</p></div>
<div class="box warn"><p class="t">More common mistakes</p>
<ul><li>Writing the manifesto values in the wrong direction ("processes over individuals").</li>
<li>Saying agile cannot be combined with other models. Pressman: agility can be applied to any software process.</li>
<li>Saying the agile cost-of-change curve is zero. It is flattened, not zero; how flat is still debated.</li></ul></div>

<h3>Try it first</h3>
<div class="reveal"><p>Q1. Which manifesto value does a daily stand-up support, and why?</p><button type="button" class="btn">Show answer</button><div hidden><p>"Individuals and interactions over processes and tools": problems are raised face to face every day instead of through tickets or status reports (also principle 6).</p></div></div>
<div class="reveal"><p>Q2. Why does incremental delivery plus continuous testing flatten the cost-of-change curve?</p><button type="button" class="btn">Show answer</button><div hidden><p>Each increment is small, tested and integrated, so a change touches little untested code and is found quickly. There is no long period where many unverified components pile up, which is what makes late change expensive in a linear process.</p></div></div>
<div class="reveal"><p>Q3. Name three human factors Pressman lists for agile teams.</p><button type="button" class="btn">Show answer</button><div hidden><p>Any three of: competence, common focus, collaboration, decision-making ability, fuzzy problem-solving ability, mutual trust and respect, self-organisation.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Agile Manifesto year</div><div class="bk">2001 (Kent Beck and 16 others).</div></div>
<div class="flip"><div class="fr">Four values (left side)</div><div class="bk">Individuals and interactions; working software; customer collaboration; responding to change.</div></div>
<div class="flip"><div class="fr">Primary measure of progress</div><div class="bk">Working software.</div></div>
<div class="flip"><div class="fr">Simplicity means</div><div class="bk">The art of maximising the amount of work not done.</div></div>
<div class="flip"><div class="fr">Primary driver for agility (Jacobson)</div><div class="bk">The pervasiveness of change.</div></div>
<div class="flip"><div class="fr">Agile and cost of change</div><div class="bk">A well-designed agile process flattens the curve (incremental delivery + continuous testing + pair programming).</div></div>
<div class="flip"><div class="fr">Six agile phases (slides)</div><div class="bk">Requirements, design, construction/iteration, testing/QA, deployment, feedback.</div></div>
<div class="flip"><div class="fr">Most important agile documents</div><div class="bk">User stories and their test cases.</div></div>
</div>
`,
  quiz: [
    {q: 'Which is one of the four Agile Manifesto values?', o: ['Processes and tools over individuals', 'Comprehensive documentation over working software', 'Customer collaboration over contract negotiation', 'Following a plan over responding to change'], a: 2, w: 'The left-hand items are valued more: individuals, working software, collaboration, responding to change.'},
    {q: 'A well-designed agile process makes the cost-of-change curve', o: ['Steeper', 'Flatter', 'Zero', 'Negative'], a: 1, w: 'Incremental delivery with continuous testing flattens it.'},
    {q: 'According to the agile principles, the primary measure of progress is', o: ['Lines of code', 'Documents signed off', 'Working software', 'Hours worked'], a: 2, w: 'Principle 7.'},
    {q: '"The art of maximizing the amount of work not done" describes', o: ['Refactoring', 'Simplicity', 'Velocity', 'Sustainable pace'], a: 1, w: 'Principle 10: simplicity.'},
    {q: 'Which is a disadvantage of agile listed on your slides?', o: ['Late delivery', 'Shortage of formal documents causes confusion and hard maintenance', 'No customer contact', 'Too much up-front design'], a: 1, w: 'Lack of documentation hurts communication and maintenance.'},
    {q: 'Crystal methods focus mainly on', o: ['Formal proofs', 'People, interaction and skills over rigid process', 'Risk analysis circuits', 'Use-case driven phases'], a: 1, w: 'Crystal places people over processes.'},
    {q: 'The Agile Manifesto was signed in', o: ['1970', '1988', '2001', '2010'], a: 2, w: 'February 2001, Snowbird, Utah.'},
    {q: String.raw`Which pairing reflects a manifesto value correctly?`, o: [String.raw`Comprehensive documentation over working software`, String.raw`Customer collaboration over contract negotiation`, String.raw`Following a plan over responding to change`, String.raw`Processes and tools over individuals`], a: 1, w: String.raw`Only this option keeps the valued item on the left. The others reverse the manifesto.`},
    {q: String.raw`According to Jacobson, the primary driver for agility is`, o: [String.raw`Cheap hardware`, String.raw`The pervasiveness of change`, String.raw`Large teams`, String.raw`Government regulation`], a: 1, w: String.raw`Pressman quotes Jacobson: the pervasiveness of change is the primary driver for agility.`},
    {q: String.raw`Which is one of Fowler's three key assumptions behind agile processes?`, o: [String.raw`Requirements never change`, String.raw`Design and construction are interleaved`, String.raw`Testing is fully predictable`, String.raw`Customers dislike feedback`], a: 1, w: String.raw`The assumptions are: unpredictable requirements and priorities; design and construction interleaved; analysis, design, construction and testing not predictable.`},
    {q: String.raw`Pressman calls agile development`, o: [String.raw`Software engineering lite`, String.raw`Code and fix`, String.raw`Heavyweight engineering`, String.raw`Formal methods`], a: 0, w: String.raw`The framework activities remain but morph into a minimal task set, hence "software engineering lite". It is not code-and-fix.`},
    {q: String.raw`Principle 3 says deliver working software frequently, from`, o: [String.raw`A couple of days to a week`, String.raw`A couple of weeks to a couple of months, preferring the shorter`, String.raw`Six months to a year`, String.raw`Only at the end`], a: 1, w: String.raw`The Agile Alliance principle says a couple of weeks to a couple of months, with a preference for the shorter timescale.`},
    {q: String.raw`Spot the error: "Agile processes ask the team to work overtime every sprint to deliver faster."`, o: [String.raw`No error`, String.raw`Agile promotes a sustainable, constant pace indefinitely`, String.raw`Agile has no sprints`, String.raw`Overtime is required by the manifesto`], a: 1, w: String.raw`Principle 8: sustainable development, a constant pace that can be maintained indefinitely.`},
    {q: String.raw`Which is a human factor Pressman lists for agile teams?`, o: [String.raw`Strict hierarchy`, String.raw`Fuzzy problem-solving ability`, String.raw`Separate customer team`, String.raw`Long written status reports`], a: 1, w: String.raw`The list is competence, common focus, collaboration, decision-making ability, fuzzy problem-solving ability, mutual trust and respect, self-organisation.`},
    {q: String.raw`In agile, the most important work product is`, o: [String.raw`A requirements specification`, String.raw`An operational software increment delivered on the commitment date`, String.raw`A Gantt chart`, String.raw`A UML class diagram`], a: 1, w: String.raw`Pressman's slide: the most important work product is an operational software increment; key documents are user stories and test cases.`}
  ],
  exam: [
    {q: 'What is agility? State the four values of the Agile Manifesto and explain any eight agility principles.', m: 10, ans: String.raw`<p><b>Agility (2 marks):</b> effective (rapid, adaptive) response to change; effective communication among stakeholders; customer drawn onto the team; team in control of its work; rapid incremental delivery. Change is the primary driver.</p>
<p><b>Four values (2 marks):</b> individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan.</p>
<p><b>Principles (6 marks, any eight with a line each):</b> early and continuous delivery satisfies the customer; welcome changing requirements; deliver working software frequently (weeks); business people and developers work together daily; motivated individuals, trusted; face-to-face conversation; working software is the primary measure of progress; sustainable pace; technical excellence and good design; simplicity; self-organising teams; regular reflection and adjustment.</p>`},
    {q: 'Explain the agile process model with its phases. Discuss its advantages and disadvantages, and explain how agility affects the cost of change.', m: 10, ans: String.raw`<p><b>Model (2 marks):</b> iterative development; work split into small iterations; each produces a working increment; customer feedback drives the next iteration.</p>
<p><b>Phases (3 marks):</b> requirements gathering (business opportunity, feasibility); design the requirements (user flows, high-level UML); construction/iteration (minimal working product improved); testing/QA; deployment; feedback.</p>
<p><b>Advantages (2 marks):</b> frequent delivery; face-to-face communication; efficient design meeting business need; changes accepted any time; shorter development time.</p>
<p><b>Disadvantages (1 mark):</b> few formal documents cause confusion; maintenance hard after team moves; needs skilled team and available customer; scaling difficult.</p>
<p><b>Cost of change (2 marks):</b> sketch the curve: conventional cost rises non-linearly as the schedule progresses; agile incremental delivery, continuous unit testing and pair programming flatten it so late changes cost less.</p>`},
    {q: String.raw`Compare plan-driven (prescriptive) development with agile development under six headings. When would you prefer each?`, m: 8, ans: String.raw`<div class="tw"><table><tr><th class="l">Heading</th><th class="l">Plan-driven</th><th class="l">Agile</th></tr>
<tr><td class="l">Planning</td><td class="l">Detailed up-front plan</td><td class="l">Per iteration, flexible</td></tr>
<tr><td class="l">Change</td><td class="l">Controlled, costly late</td><td class="l">Welcomed, cost curve flattened</td></tr>
<tr><td class="l">Customer</td><td class="l">Contract; start and end</td><td class="l">On the team, daily</td></tr>
<tr><td class="l">Documents</td><td class="l">Heavy, per phase</td><td class="l">Lean: stories and tests</td></tr>
<tr><td class="l">Progress</td><td class="l">Phases/documents completed</td><td class="l">Working software</td></tr>
<tr><td class="l">Team</td><td class="l">Role-based, managed</td><td class="l">Self-organising</td></tr></table></div>
<p><b>Prefer plan-driven (1 mark):</b> stable requirements, safety-critical or regulated work, large distributed teams, fixed contracts. <b>Prefer agile (1 mark):</b> requirements change often, customer available, small co-located team, need for frequent releases.</p>`},
    {q: String.raw`What is an agile process? Explain the three assumptions it addresses and how it manages unpredictability.`, m: 6, ans: String.raw`<p><b>Definition (1 mark):</b> a process driven by customer descriptions of what is required (scenarios/stories), that recognises plans are short-lived, develops software iteratively with heavy emphasis on construction, and delivers multiple software increments.</p>
<p><b>Assumptions (3 marks, Fowler):</b> (1) it is hard to predict which requirements will persist or change and how priorities will change; (2) design and construction are interleaved, so design is proven by construction; (3) analysis, design, construction and testing are not as predictable as we would like.</p>
<p><b>Managing unpredictability (2 marks):</b> the process must be adaptable, and adapt incrementally: deliver software increments (executable prototypes) in short periods and use customer feedback on each to adjust. Continual adaptation without forward progress achieves little, so each adaptation must come with a delivered increment.</p>`},
    {q: String.raw`Explain the phases of the agile model as given in your Module I slides with a diagram. List three advantages and three disadvantages.`, m: 10, ans: String.raw`<p><b>Diagram (2 marks):</b> cycle: requirements gathering, design, construction/iteration, testing/QA, deployment, feedback, back to requirements; each loop yields a working increment.</p>
<ol><li><b>Requirements gathering:</b> define requirements, business opportunity, time and effort; evaluate technical and economic feasibility.</li>
<li><b>Design the requirements:</b> work with stakeholders; user-flow diagrams or high-level UML.</li>
<li><b>Construction/iteration:</b> build a working product with minimal functionality, improve it each iteration.</li>
<li><b>Testing/QA:</b> examine performance and find bugs.</li>
<li><b>Deployment:</b> release into the users' work environment.</li>
<li><b>Feedback:</b> collect feedback and work through it in the next iteration.</li></ol>
<p>(5 marks for phases.)</p>
<p><b>Advantages (1.5):</b> frequent delivery; face-to-face communication with clients; changes accepted any time; reduced total development time. <b>Disadvantages (1.5):</b> little formal documentation, so confusion and hard handover; difficult for new members to join; depends heavily on customer availability and skilled people; hard to estimate effort for large projects.</p>`},
    {q: String.raw`"Agility can be applied to any software process." Explain what a process must do to be agile, with an example.`, m: 5, ans: String.raw`<p>Pressman: to apply agility to any process, the team must (1 mark each):</p>
<ul><li>adapt and streamline tasks;</li><li>plan in a way that understands the fluidity of agile work;</li><li>eliminate all but the most essential work products and keep them lean;</li><li>emphasise incremental delivery that gets working software to the customer as fast as feasible.</li></ul>
<p><b>Example (1 mark):</b> an organisation using the UP shortens its construction iterations to two weeks, keeps only the use-case model and a light architecture description, and demos each iteration to the customer: an "agile UP".</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm1-8',
  mod: 1,
  title: 'Extreme Programming (XP)',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">XP, created by Kent Beck, is the most engineering-focused agile method: user stories, simple design, test-first coding, pair programming, refactoring and continuous integration. It suits small teams facing vague and changing requirements.</p>

<div class="box"><p class="t">Definition</p>
<p><b>Extreme Programming (XP)</b> is a lightweight, efficient, low-risk, flexible, predictable, scientific and fun way to develop software (your slides). It was conceived for <b>small teams in the face of vague and changing requirements</b>. It provides values and principles to guide team behaviour; the team self-organises. Each practice is simple and self-complete; combining practices produces more complex, emergent behaviour.</p></div>

<h2>1. XP values (Beck)</h2>
<div class="tw"><table>
<tr><th class="l">Value</th><th class="l">In practice</th></tr>
<tr><td class="l">Communication</td><td class="l">Close, informal (verbal) collaboration between customer and developers; on-site customer</td></tr>
<tr><td class="l">Simplicity</td><td class="l">Design only for immediate needs (KIS); no speculative features</td></tr>
<tr><td class="l">Feedback</td><td class="l">From the software (unit tests), the customer (acceptance tests, increments) and the team (estimates)</td></tr>
<tr><td class="l">Courage</td><td class="l">Discipline to design for today, to refactor, to throw code away</td></tr>
<tr><td class="l">Respect</td><td class="l">Among team members and for the software; earned through successful increments</td></tr>
</table></div>

<h2>2. The XP process: four framework activities</h2>
<svg viewBox="0 0 560 260" class="fig" role="img" aria-label="XP process: planning, design, coding, testing in a loop; release of software increment and project velocity computed">
<g font-size="10" fill="currentColor">
<rect x="10" y="20" width="125" height="120" class="s-blue f-blue" stroke-width="2"/><text x="72" y="38" text-anchor="middle" font-size="12">Planning</text>
<text x="18" y="58">user stories</text><text x="18" y="74">values (priorities)</text><text x="18" y="90">acceptance test criteria</text><text x="18" y="106">iteration plan</text>
<rect x="150" y="20" width="125" height="120" class="s-teal f-teal" stroke-width="2"/><text x="212" y="38" text-anchor="middle" font-size="12">Design</text>
<text x="158" y="58">simple design (KIS)</text><text x="158" y="74">CRC cards</text><text x="158" y="90">spike solutions</text><text x="158" y="106">prototypes</text>
<rect x="290" y="20" width="125" height="120" class="s-purple f-purple" stroke-width="2"/><text x="352" y="38" text-anchor="middle" font-size="12">Coding</text>
<text x="298" y="58">unit tests first</text><text x="298" y="74">pair programming</text><text x="298" y="90">refactoring</text><text x="298" y="106">continuous integration</text>
<rect x="430" y="20" width="125" height="120" class="s-amber f-amber" stroke-width="2"/><text x="492" y="38" text-anchor="middle" font-size="12">Testing</text>
<text x="438" y="58">automated unit tests</text><text x="438" y="74">regression testing</text><text x="438" y="90">acceptance (customer)</text><text x="438" y="106">tests</text>
<path d="M135 80 H150 M275 80 H290 M415 80 H430" stroke="currentColor"/>
<path d="M492 140 V200 H72 V140" class="s-acc" fill="none" stroke-width="2"/>
<text x="280" y="218" text-anchor="middle">software increment released; project velocity computed; next iteration</text>
</g></svg>

<h3>Planning (the planning game)</h3>
<ul>
<li>Begins with <b>listening</b>, a requirements activity that produces <b>user stories</b> describing required output, features and functionality. Each story is written by the <b>customer</b> on an <b>index card</b>.</li>
<li>The customer assigns a <b>value (priority)</b> based on business value; the XP team assigns a <b>cost in development weeks</b>. If a story needs more than 3 weeks, the customer splits it. New stories can be written any time.</li>
<li>Customers and developers group stories into the next <b>release</b>, agree a commitment (stories, delivery date), then order them: (1) all stories implemented immediately (within a few weeks), (2) highest-value stories first, or (3) riskiest stories first.</li>
<li>After the first release the team computes <b>project velocity</b> = number of customer stories implemented during the first release. Velocity estimates delivery dates for later releases and detects over-commitment.</li>
</ul>
<h3>Design</h3>
<ul>
<li>Follows <b>KIS (keep it simple)</b>; designing extra functionality "because it will be needed later" is discouraged.</li>
<li><b>CRC cards</b> (class-responsibility-collaborator) organise the object-oriented classes of the current increment; they are the <b>only design work product</b> of XP.</li>
<li>A difficult design problem triggers a <b>spike solution</b>: an immediate operational prototype of that part of the design, to lower risk.</li>
<li><b>Refactoring</b>: changing the code to improve its internal structure <b>without changing external behaviour</b>. Design therefore happens continuously, before and after coding.</li>
</ul>
<h3>Coding</h3>
<ul>
<li><b>Test-first</b>: after stories and preliminary design, the team writes <b>unit tests</b> for each story before the code, then writes just enough code to pass them; immediate feedback.</li>
<li><b>Pair programming</b>: two people at one computer: real-time problem solving and real-time quality assurance (code reviewed as written). Typically one "drives" (types), the other "navigates" (reviews, thinks ahead).</li>
<li><b>Continuous integration</b>: pair code is integrated with others' work frequently (often daily), uncovering interface errors early.</li>
</ul>
<h3>Testing</h3>
<ul>
<li>Unit tests use an <b>automated framework</b>, so they run easily and repeatedly; this supports <b>regression testing</b> whenever code is refactored.</li>
<li><b>Acceptance tests</b> (customer tests) are specified by the customer, focus on visible features, and are derived from implemented user stories.</li>
</ul>

<h2>3. Pros and cons (Pressman's slide)</h2>
<div class="tw"><table>
<tr><th class="l">Pros</th><th class="l">Cons</th></tr>
<tr><td class="l">Emphasises customer involvement<br>Establishes rational plans and schedules<br>High developer commitment<br>Reduced likelihood of product rejection</td><td class="l">Temptation to "ship" a prototype<br>Requires frequent meetings about increasing costs<br>Allows excessive changes<br>Depends on highly skilled team members</td></tr>
</table></div>
<p><b>Industrial XP (IXP)</b>, a refinement for large organisations, adds readiness assessment, project community, project chartering, test-driven management, retrospectives and continuous learning.</p>

<div class="tool"><p class="tt">Velocity and release estimator <span>story points or stories finished per iteration</span></p>
<div class="row"><label>Done in past iterations (comma separated) <input data-x="done" value="21, 18, 24" size="14"></label>
<label>Remaining work <input data-x="rem" value="105" size="6"></label>
<label>Iteration length (weeks) <input data-x="len" value="2" size="4"></label>
<button class="btn" data-x="calc">Estimate</button></div>
<div class="out" data-x="out">Enter values and press Estimate.</div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">An XP team finished its first release of 4 weeks with 15 user stories implemented. 45 stories remain. Using Pressman's definition, how many more releases of the same length are needed, and when will the product be complete?</p>
<p class="sol">Solution</p>
<ol>
<li>Project velocity = stories implemented in the first release = 15 stories per release.</li>
<li>Releases needed = $45 \div 15 = 3$.</li>
<li>Time = $3 \times 4 = 12$ weeks after the first release (16 weeks in total).</li>
</ol>
<p class="ans">Answer: 3 more releases, 12 more weeks (if velocity stays the same; re-compute after each release).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A team using story points completed 21, 18 and 24 points in three 2-week iterations. 105 points remain. Estimate the finish.</p>
<p class="sol">Solution</p>
<ol>
<li>Average velocity = $(21+18+24)/3 = 63/3 = 21$ points per iteration.</li>
<li>Iterations needed = $105/21 = 5$.</li>
<li>Time = $5 \times 2 = 10$ weeks.</li>
</ol>
<p class="ans">Answer: 5 iterations, about 10 weeks.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Write two XP user stories with acceptance tests for a library app, and show a CRC card for one class.</p>
<p class="sol">Solution</p>
<ol>
<li>Story 1: "As a student, I want to search books by title so that I can find whether a book is available." Acceptance test: searching "Pressman" lists all matching titles with availability within 2 seconds.</li>
<li>Story 2: "As a librarian, I want to issue a book to a student so that the loan is recorded." Acceptance test: issuing a book marks it unavailable and sets a due date 14 days later; a student with 3 loans cannot borrow a fourth.</li>
<li>CRC card, class Loan: responsibilities: record issue date, compute due date, compute fine; collaborators: Book, Student.</li>
</ol>
<p class="ans">Answer: stories in "As a ... I want ... so that ..." form; tests written by the customer; CRC card = class, responsibilities, collaborators.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying XP writes code first and tests later. XP writes <b>unit tests before code</b>.</li>
<li>Defining refactoring as "adding features" or "fixing bugs". Refactoring changes internal structure, <b>not external behaviour</b>.</li>
<li>Writing that XP produces UML design documents. The only design work product is <b>CRC cards</b> (plus spike prototypes).</li>
<li>XP's four activities are planning, design, coding, testing; not the generic five.</li>
</ul></div>

<h2>4. Going deeper</h2>
<h3>Test-first as a loop: red, green, refactor</h3>
<svg viewBox="0 0 560 220" class="fig" role="img" aria-label="Test-first cycle: write a failing unit test (red), write just enough code to pass (green), refactor without changing behaviour while tests stay green, then the next test">
<defs><marker id="p18a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs>
<g font-size="12" text-anchor="middle">
<circle cx="110" cy="105" r="60" class="s-red f-red" stroke-width="2"/><text x="110" y="98" class="t-red" font-weight="bold">RED</text><text x="110" y="116" font-size="11" fill="currentColor">write a test</text><text x="110" y="130" font-size="11" fill="currentColor">that fails</text>
<circle cx="280" cy="105" r="60" class="s-green f-green" stroke-width="2"/><text x="280" y="98" class="t-green" font-weight="bold">GREEN</text><text x="280" y="116" font-size="11" fill="currentColor">just enough code</text><text x="280" y="130" font-size="11" fill="currentColor">to pass</text>
<circle cx="450" cy="105" r="60" class="s-blue f-blue" stroke-width="2"/><text x="450" y="98" class="t-blue" font-weight="bold">REFACTOR</text><text x="450" y="116" font-size="11" fill="currentColor">clean the design,</text><text x="450" y="130" font-size="11" fill="currentColor">tests stay green</text>
<line x1="172" y1="105" x2="216" y2="105" class="s-gray" stroke-width="2" marker-end="url(#p18a)"/>
<line x1="342" y1="105" x2="386" y2="105" class="s-gray" stroke-width="2" marker-end="url(#p18a)"/>
<path d="M450 167 C430 215 130 215 112 168" class="s-gray" fill="none" stroke-width="2" marker-end="url(#p18a)"/>
<text x="280" y="210" class="t-mute">next story or next case</text>
<text x="280" y="25" class="t-mute">automated unit tests run every time: this is also XP's regression safety net</text>
</g></svg>

<h3>A CRC card (the only XP design work product)</h3>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="CRC index card for class Loan: responsibilities on the left such as record issue date, compute due date, compute fine, mark returned; collaborators on the right: Book, Member, FinePolicy">
<g font-size="12">
<rect x="80" y="15" width="400" height="170" rx="6" class="s-amber f-amber" stroke-width="2"/>
<line x1="80" y1="50" x2="480" y2="50" class="s-amber" stroke-width="2"/><line x1="320" y1="50" x2="320" y2="185" class="s-amber" stroke-width="2"/>
<text x="95" y="38" class="t-amber" font-weight="bold">Class: Loan</text>
<text x="95" y="70" class="t-blue" font-weight="bold">Responsibilities</text>
<text x="95" y="92" fill="currentColor">record issue date</text><text x="95" y="112" fill="currentColor">compute due date</text><text x="95" y="132" fill="currentColor">compute fine if late</text><text x="95" y="152" fill="currentColor">mark book returned</text>
<text x="335" y="70" class="t-purple" font-weight="bold">Collaborators</text>
<text x="335" y="92" fill="currentColor">Book</text><text x="335" y="112" fill="currentColor">Member</text><text x="335" y="132" fill="currentColor">FinePolicy</text>
</g></svg>
<p>Class name on top, what the class knows or does (responsibilities) on the left, other classes it needs (collaborators) on the right. The team moves cards around a table to explore the design of the current increment only.</p>

<h3>Worked example 4: test-first on a library fine rule (click through)</h3>
<p>Story (written by the librarian): "As a librarian I want late fines calculated: Rs 2 per day for the first 7 days late, Rs 5 per day after that."</p>
<div class="steps">
<div class="st"><b>RED 1.</b> Write the first test before any code: <code>fine(0) == 0</code> and <code>fine(3) == 6</code>. Run: it fails, because <code>fine</code> does not exist yet.</div>
<div class="st"><b>GREEN 1.</b> Just enough code: return 0 if days &lt;= 0, else 2 * days. Tests pass.</div>
<div class="st"><b>RED 2.</b> New test from the story's second rule: <code>fine(10)</code> should be 7 &times; 2 + 3 &times; 5 = 14 + 15 = 29. Run: fails (code gives 20).</div>
<div class="st"><b>GREEN 2.</b> Add the branch: if days &lt;= 7 return 2 * days, else return 14 + 5 * (days - 7). All tests pass, including the boundary <code>fine(7) == 14</code>.</div>
<div class="st"><b>REFACTOR.</b> Replace the magic numbers 2, 5, 7 with named constants (or a FinePolicy class from the CRC card). Behaviour does not change, and the automated tests prove it.</div>
<div class="st"><b>Acceptance test.</b> The librarian checks: "a book 10 days late costs Rs 29" in the running increment. The story is done.</div>
</div>
<pre><code>def fine(days_late):
    if days_late &lt;= 0:
        return 0
    if days_late &lt;= 7:
        return 2 * days_late
    return 14 + 5 * (days_late - 7)

def test_fine():
    assert fine(0) == 0
    assert fine(-3) == 0
    assert fine(3) == 6
    assert fine(7) == 14     # boundary
    assert fine(10) == 29    # 7*2 + 3*5</code></pre>
<p>(Run and checked: all assertions pass.)</p>

<h3>Beck's twelve XP practices, mapped to Pressman's four activities</h3>
<div class="tw"><table>
<tr><th class="l">Activity</th><th class="l">Practices</th></tr>
<tr><td class="l b">Planning</td><td class="l">Planning game (stories, value, cost), small releases, on-site customer</td></tr>
<tr><td class="l p">Design</td><td class="l">Simple design (KIS), system metaphor, refactoring, CRC cards, spike solutions</td></tr>
<tr><td class="l y">Coding</td><td class="l">Pair programming, coding standards, collective code ownership, continuous integration, sustainable pace (40-hour week)</td></tr>
<tr><td class="l g">Testing</td><td class="l">Test-first automated unit tests, customer acceptance tests</td></tr>
</table></div>
<div class="box note"><p class="t">Beyond the syllabus: Industrial XP (IXP)</p><p>Pressman (7e) describes IXP for large organisations: readiness assessment, a project community, project chartering, test-driven management, retrospectives and continuous learning added to XP.</p></div>

<div class="box formula"><p class="t">Rule to memorise</p>
<p><b>XP values:</b> communication, simplicity, feedback, courage, respect.</p>
<p><b>Velocity</b> (Pressman) = number of customer stories implemented during the first release. Remaining releases $\approx \lceil \text{stories left} / \text{velocity} \rceil$.</p>
<p><b>A story costing more than 3 development weeks is split by the customer.</b></p></div>

<div class="wex"><p class="lab">Worked example 5 (velocity and over-commitment)</p>
<p class="q">Release 1 (3 weeks) implemented 12 stories. 40 stories remain. The customer's commitment date is 9 weeks away. Can the team make it? If not, what are the options?</p>
<p class="sol">Solution</p>
<ol><li>Velocity = 12 stories per 3-week release.</li>
<li>9 weeks = 9 / 3 = 3 releases, so capacity = 3 &times; 12 = 36 stories.</li>
<li>36 &lt; 40, so the team is over-committed by 40 - 36 = 4 stories.</li>
<li>Releases needed for all 40: $\lceil 40/12 \rceil = 4$ releases = 12 weeks.</li></ol>
<p class="ans">Answer: no. Either postpone the 4 lowest-value stories to a later release, or move the date to 12 weeks. This is exactly Pressman's use of velocity: "to determine whether an over-commitment has been made".</p></div>

<div class="box tip"><p class="t">Exam tip</p><p>For the 10-mark XP question, draw the four-activity loop, then under each activity write its keywords: planning (stories, value, cost, velocity), design (KIS, CRC, spike, refactoring), coding (test-first, pair programming, continuous integration), testing (automated unit tests, acceptance tests). Keywords carry the marks.</p></div>
<div class="box warn"><p class="t">More common mistakes</p>
<ul><li>Saying the developer writes user stories. The customer writes them; developers estimate the cost.</li>
<li>Saying refactoring adds features. It changes internal structure only; behaviour stays the same.</li>
<li>Confusing a spike solution with a sprint. A spike is a quick prototype of a hard design problem.</li></ul></div>

<h3>Try it first</h3>
<div class="reveal"><p>Q1. Why does refactoring need automated unit tests?</p><button type="button" class="btn">Show answer</button><div hidden><p>Refactoring must not change behaviour. Re-running the automated tests after each change proves behaviour is the same (regression testing). Without them, refactoring is risky guesswork.</p></div></div>
<div class="reveal"><p>Q2. A story is estimated at 5 development weeks. What happens?</p><button type="button" class="btn">Show answer</button><div hidden><p>Stories over 3 weeks are too big: the customer is asked to split it into smaller stories, each estimated again.</p></div></div>
<div class="reveal"><p>Q3. Give two ways pair programming improves quality.</p><button type="button" class="btn">Show answer</button><div hidden><p>Real-time code review (the navigator spots errors as code is typed) and real-time problem solving (two minds on a design decision). Knowledge also spreads, supporting collective ownership.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">XP four activities</div><div class="bk">Planning, design, coding, testing.</div></div>
<div class="flip"><div class="fr">Who writes user stories?</div><div class="bk">The customer, on index cards; the team assigns cost in weeks.</div></div>
<div class="flip"><div class="fr">Project velocity</div><div class="bk">Stories implemented in the first release; used to estimate later delivery dates.</div></div>
<div class="flip"><div class="fr">Only XP design work product</div><div class="bk">CRC cards.</div></div>
<div class="flip"><div class="fr">Spike solution</div><div class="bk">Immediate operational prototype of a hard part of the design.</div></div>
<div class="flip"><div class="fr">Refactoring</div><div class="bk">Improve internal structure without changing external behaviour.</div></div>
<div class="flip"><div class="fr">Before coding a story</div><div class="bk">Write its unit tests (test-first).</div></div>
<div class="flip"><div class="fr">Acceptance tests come from</div><div class="bk">The customer, based on implemented user stories.</div></div>
</div>
`,
  quiz: [
    {q: 'In XP, user stories are written by', o: ['The project manager', 'The customer', 'The tester', 'The architect'], a: 1, w: 'Each story is written by the customer on an index card.'},
    {q: 'Project velocity in Pressman\'s XP description is', o: ['Lines of code per day', 'Number of customer stories implemented during the first release', 'Number of bugs fixed', 'Sprint length'], a: 1, w: 'Used to estimate delivery dates of later releases.'},
    {q: 'The only design work product in XP is', o: ['UML class diagram', 'CRC cards', 'Data flow diagram', 'SRS'], a: 1, w: 'Class-responsibility-collaborator cards.'},
    {q: 'Refactoring means', o: ['Rewriting with new features', 'Changing internal structure without changing external behaviour', 'Translating to another language', 'Deleting tests'], a: 1, w: 'Fowler\'s definition.'},
    {q: 'A spike solution is', o: ['A production release', 'An operational prototype of a difficult part of the design', 'A load test', 'A sprint goal'], a: 1, w: 'Built immediately to reduce design risk.'},
    {q: 'Which is NOT an XP value?', o: ['Courage', 'Feedback', 'Bureaucracy', 'Simplicity'], a: 2, w: 'Values: communication, simplicity, feedback, courage, respect.'},
    {q: 'In XP coding, what is created before the code?', o: ['User manual', 'Unit tests', 'Deployment script', 'Gantt chart'], a: 1, w: 'Test-first development.'},
    {q: String.raw`A story is estimated at 4 development weeks. In XP the customer should`, o: [String.raw`Accept it as is`, String.raw`Split it into smaller stories`, String.raw`Delete it`, String.raw`Give it to a different team`], a: 1, w: String.raw`Stories needing more than 3 weeks are split by the customer and re-estimated.`},
    {q: String.raw`Which XP value is shown when a developer throws away a working but messy design to refactor it?`, o: [String.raw`Courage`, String.raw`Respect`, String.raw`Communication`, String.raw`Velocity`], a: 0, w: String.raw`Courage (discipline) is designing for today and being willing to refactor or discard code. Velocity is a metric, not a value.`},
    {q: String.raw`In pair programming, the "navigator"`, o: [String.raw`Types the code`, String.raw`Reviews the code as it is written and thinks ahead`, String.raw`Writes user stories`, String.raw`Deploys the release`], a: 1, w: String.raw`The driver types; the navigator reviews in real time and considers design and edge cases.`},
    {q: String.raw`A test-first cycle in order is`, o: [String.raw`Code, test, refactor`, String.raw`Failing test, minimal code to pass, refactor`, String.raw`Refactor, test, code`, String.raw`Deploy, test, code`], a: 1, w: String.raw`Red (failing test), green (pass with minimal code), refactor (tests stay green).`},
    {q: String.raw`Continuous integration in XP mainly helps to`, o: [String.raw`Avoid writing tests`, String.raw`Find interface and compatibility errors early`, String.raw`Write user stories`, String.raw`Remove the customer`], a: 1, w: String.raw`Integrating pair code frequently (often daily) exposes interface errors early and supports a "smoke testing" environment.`},
    {q: String.raw`Release 1 delivered 10 stories; 35 remain and no new stories arrive. Releases still needed?`, o: [String.raw`3`, String.raw`3.5`, String.raw`4`, String.raw`5`], a: 2, w: String.raw`35/10 = 3.5, rounded up to 4 releases: after 3 releases 5 stories remain and need a fourth. You cannot do half a release.`},
    {q: String.raw`Spot the error: "Acceptance tests in XP are written by developers from the code."`, o: [String.raw`No error`, String.raw`Acceptance tests are specified by the customer and focus on visible features from user stories`, String.raw`XP has no acceptance tests`, String.raw`Acceptance tests replace unit tests`], a: 1, w: String.raw`Customer tests come from the customer and the stories; developers write the unit tests.`},
    {q: String.raw`Which is one of Beck's original XP practices?`, o: [String.raw`Collective code ownership`, String.raw`Big design up front`, String.raw`Annual releases`, String.raw`Separate QA department signs off`], a: 0, w: String.raw`Collective ownership means anyone can improve any code. The other options contradict XP.`}
  ],
  exam: [
    {q: 'Explain the Extreme Programming (XP) process with a neat diagram. Describe the key activities and practices in each framework activity.', m: 10, ans: String.raw`<p><b>Introduction (1 mark):</b> Kent Beck; agile method for small teams with vague, changing requirements; values communication, simplicity, feedback, courage, respect.</p>
<p><b>Diagram (2 marks):</b> planning (user stories, values, acceptance test criteria, iteration plan) &rarr; design (simple design, CRC cards, spike solutions, prototypes) &rarr; coding (unit test first, pair programming, refactoring, continuous integration) &rarr; testing (unit tests, acceptance tests) &rarr; software increment, project velocity computed, loop back.</p>
<p><b>Planning (2 marks):</b> listening; customer writes stories on index cards and assigns value; team assigns cost in weeks (split if over 3 weeks); stories grouped into a release; ordered by all-at-once, highest value first, or riskiest first; velocity computed after first release.</p>
<p><b>Design (2 marks):</b> KIS principle; CRC cards only design product; spike solution for hard problems; refactoring makes design continuous.</p>
<p><b>Coding (2 marks):</b> unit tests written before code; pair programming for real-time problem solving and QA; continuous integration finds interface errors early.</p>
<p><b>Testing (1 mark):</b> automated unit tests enable regression testing; customer-specified acceptance tests derived from stories.</p>`},
    {q: 'Explain pair programming, refactoring, test-first development and continuous integration. How does each improve software quality?', m: 8, ans: String.raw`<p><b>Pair programming (2):</b> two developers at one workstation, driver and navigator; real-time problem solving and continuous code review, fewer defects, shared knowledge.</p>
<p><b>Refactoring (2):</b> improving internal structure without changing external behaviour; keeps design simple and code clean as the system grows; safe because of automated tests.</p>
<p><b>Test-first (2):</b> unit tests written before code define the expected behaviour; developer codes only what is needed to pass; immediate feedback; tests form a regression suite.</p>
<p><b>Continuous integration (2):</b> code merged and built frequently (daily or more) with all tests run; compatibility and interface errors found early when cheap to fix; always a working build.</p>`},
    {q: String.raw`An XP team implemented 12 stories in a 3-week first release. 40 stories remain and the commitment date is 9 weeks away. Compute the project velocity, decide whether the team is over-committed, and say what XP does about it.`, m: 6, ans: String.raw`<p><b>Velocity (1 mark):</b> 12 stories per release (Pressman: number of customer stories implemented during the first release).</p>
<p><b>Capacity (2 marks):</b> 9 weeks / 3 weeks = 3 releases; 3 &times; 12 = 36 stories &lt; 40. Over-committed by 4 stories. All 40 would need $\lceil 40/12 \rceil = 4$ releases = 12 weeks.</p>
<p><b>What XP does (3 marks):</b> customer and team renegotiate the commitment: the customer chooses which 4 lowest-value stories move to a later release, or the delivery date moves to 12 weeks. The team does not work overtime to hide the gap (sustainable pace). Velocity is recomputed after each release, so the estimate improves as the project goes on.</p>`},
    {q: String.raw`Write two user stories for a college library app with acceptance tests, and a CRC card for one class. Show test-first for one rule.`, m: 10, ans: String.raw`<p><b>Stories (3 marks):</b> (1) "As a student I want to search books by title so I can find them." Acceptance: searching "Pressman" lists all books whose title contains it; empty search shows a message. (2) "As a librarian I want late fines calculated: Rs 2 per day for the first 7 days, Rs 5 per day after." Acceptance: 3 days late = Rs 6; 7 days = Rs 14; 10 days = Rs 29.</p>
<p><b>CRC card (3 marks):</b> Class Loan. Responsibilities: record issue date, compute due date, compute fine, mark returned. Collaborators: Book, Member, FinePolicy.</p>
<p><b>Test-first (4 marks):</b> write failing tests fine(0)=0, fine(3)=6; write code return 2*days; pass. Add test fine(10)=29; fails (gives 20); add branch 14 + 5*(days-7); all pass incl. boundary fine(7)=14. Refactor magic numbers into FinePolicy constants; tests stay green.</p>`},
    {q: String.raw`Explain spike solutions, CRC cards and the KIS principle in XP design. Why does XP discourage designing for future needs?`, m: 6, ans: String.raw`<ul><li><b>KIS (1.5):</b> keep it simple: design only what the current stories need.</li>
<li><b>CRC cards (1.5):</b> class-responsibility-collaborator index cards organise the OO classes of the current increment; the only design work product XP produces.</li>
<li><b>Spike solution (1.5):</b> when a design problem is hard, build an immediate operational prototype of that part to evaluate it and lower risk before committing.</li></ul>
<p><b>Why no future design (1.5):</b> future requirements may change or never come (Fowler's assumption); extra design costs effort now and adds complexity. Refactoring later is cheap because automated tests protect behaviour.</p>`},
    {q: String.raw`List the XP values and explain how each shows up in daily practice.`, m: 5, ans: String.raw`<ul><li><b>Communication:</b> on-site customer, informal verbal collaboration, pair programming.</li>
<li><b>Simplicity:</b> design for immediate needs only; refactor later.</li>
<li><b>Feedback:</b> from unit tests (software), acceptance tests and increments (customer), estimates and velocity (team).</li>
<li><b>Courage:</b> discipline to design for today, refactor and throw away code.</li>
<li><b>Respect:</b> among team members and stakeholders, and for the software; grows with each successful increment.</li></ul><p>1 mark each.</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    g('calc').addEventListener('click', function () {
      var arr = g('done').value.split(',').map(function (s) { return parseFloat(s); }).filter(function (v) { return !isNaN(v) && v >= 0; });
      var rem = parseFloat(g('rem').value), len = parseFloat(g('len').value);
      if (!arr.length || isNaN(rem) || isNaN(len) || len <= 0) { g('out').textContent = 'Enter at least one completed value, the remaining work and a positive iteration length.'; return; }
      var sum = arr.reduce(function (a, b) { return a + b; }, 0), v = sum / arr.length;
      if (v <= 0) { g('out').textContent = 'Velocity is zero, so no estimate is possible.'; return; }
      var it = Math.ceil(rem / v - 1e-9);
      g('out').innerHTML = 'Average velocity = ' + sum + ' / ' + arr.length + ' = <b>' + (Math.round(v * 100) / 100) + '</b> per iteration.<br>Iterations needed = ceil(' + rem + ' / ' + (Math.round(v * 100) / 100) + ') = <b>' + it + '</b>.<br>Estimated time = ' + it + ' x ' + len + ' = <b>' + (it * len) + ' weeks</b>. Re-estimate after every iteration.';
    });
  }
});

COURSE.lessons.push({
  id: 'm1-9',
  mod: 1,
  title: 'Scrum, and XP vs Scrum',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Scrum is the most popular agile framework: a product owner orders a backlog, a self-organising team delivers an increment in each time-boxed sprint, and a Scrum master removes obstacles. Know the three roles, three artifacts and five events, and be able to draw the Scrum cycle.</p>

<div class="box"><p class="t">Definition</p>
<p><b>Scrum</b> (named after a rugby formation) is an agile method conceived by <b>Jeff Sutherland</b> in the early 1990s, further developed by Schwaber and Beedle. It sustains strong collaboration among people working on complex products whose details keep changing. Work happens in short, <b>time-boxed</b> periods called <b>sprints</b> (2 to 4 weeks) within the framework activities requirements, analysis, design, evolution and delivery.</p></div>

<h2>1. The Scrum cycle</h2>
<svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Scrum: product backlog to sprint planning to sprint backlog to a 2 to 4 week sprint containing a 24 hour daily scrum loop, producing a potentially shippable increment, then sprint review and retrospective">
<g font-size="11" fill="currentColor">
<rect x="10" y="80" width="105" height="90" class="s-blue f-blue" stroke-width="2"/><text x="62" y="98" text-anchor="middle">Product</text><text x="62" y="112" text-anchor="middle">backlog</text>
<line x1="22" y1="124" x2="103" y2="124" stroke="currentColor"/><line x1="22" y1="136" x2="103" y2="136" stroke="currentColor"/><line x1="22" y1="148" x2="103" y2="148" stroke="currentColor"/><line x1="22" y1="160" x2="103" y2="160" stroke="currentColor"/>
<text x="62" y="190" text-anchor="middle" font-size="9">prioritised by</text><text x="62" y="202" text-anchor="middle" font-size="9">product owner</text>
<path d="M115 125 H140" stroke="currentColor"/><text x="128" y="70" text-anchor="middle" font-size="9">sprint</text><text x="128" y="82" text-anchor="middle" font-size="9">planning</text>
<rect x="140" y="95" width="90" height="60" class="s-teal f-teal" stroke-width="2"/><text x="185" y="120" text-anchor="middle">Sprint</text><text x="185" y="134" text-anchor="middle">backlog</text>
<path d="M230 125 H260" stroke="currentColor"/>
<circle cx="340" cy="125" r="78" class="s-purple f-purple" stroke-width="2"/>
<text x="340" y="65" text-anchor="middle">Sprint: 2 to 4 weeks</text>
<circle cx="340" cy="132" r="30" class="s-amber f-amber" stroke-width="2"/><text x="340" y="129" text-anchor="middle" font-size="9">24 hours</text><text x="340" y="141" text-anchor="middle" font-size="9">daily scrum</text><text x="340" y="185" text-anchor="middle" font-size="9">(15 minutes)</text>
<path d="M418 125 H445" stroke="currentColor"/>
<rect x="445" y="90" width="105" height="70" class="s-green f-green" stroke-width="2"/><text x="497" y="112" text-anchor="middle">Potentially</text><text x="497" y="126" text-anchor="middle">shippable</text><text x="497" y="140" text-anchor="middle">increment</text>
<path d="M497 160 V230 H62 V205" class="s-acc" fill="none" stroke-width="2"/>
<text x="280" y="244" text-anchor="middle">sprint review (demo) and retrospective; backlog refined; next sprint</text>
</g></svg>

<h2>2. Roles (the Scrum team)</h2>
<div class="tw"><table>
<tr><th class="l">Role</th><th class="l">Responsibility</th></tr>
<tr><td class="l"><b>Product owner</b></td><td class="l">Usually the customer or a stakeholder representative. Conveys the product vision, owns and <b>orders the product backlog</b>, states the goal for each sprint, accepts or rejects the increment, gives timely feedback after every sprint. The only person who may end a sprint early or extend it.</td></tr>
<tr><td class="l"><b>Scrum master</b></td><td class="l">Facilitator and coach. <b>Removes obstacles</b> that stop the team working efficiently; runs the daily Scrum; helps the product owner manage the backlog and keep items clear.</td></tr>
<tr><td class="l"><b>Development team</b></td><td class="l">Cross-functional, self-organising, small (Pressman 3 to 6; your slides "up to 7"). Decides how to build the increment and when it is done.</td></tr>
</table></div>

<h2>3. Artifacts</h2>
<ul>
<li><b>Product backlog</b>: prioritised list of requirements or features that give business value. Items added any time with the product owner's approval; never complete while the product evolves.</li>
<li><b>Sprint backlog</b>: the subset of product backlog items selected for the current sprint, plus the plan to deliver them. <b>No new features</b> can be added during the sprint unless it is cancelled and restarted.</li>
<li><b>Increment</b> (code increment): the union of all backlog items completed in previous sprints and the current one: a potentially shippable product.</li>
</ul>

<h2>4. Events (meetings)</h2>
<div class="tw"><table>
<tr><th class="l">Event</th><th class="l">When / length</th><th class="l">Purpose</th></tr>
<tr><td class="l">Backlog refinement</td><td class="l">Ongoing</td><td class="l">Developers and stakeholders create, rank and clarify product backlog items (by business value and complexity)</td></tr>
<tr><td class="l">Sprint planning</td><td class="l">Start of each sprint</td><td class="l">Product owner states the sprint goal; team selects items into the sprint backlog and plans the work within the time-box</td></tr>
<tr><td class="l">Daily Scrum</td><td class="l">Every day, <b>15 minutes</b>, same time</td><td class="l">Synchronise; each member answers: (1) What did you do since the last meeting? (2) What obstacles are you encountering? (3) What will you do by the next meeting? Not a problem-solving meeting; builds "knowledge socialisation".</td></tr>
<tr><td class="l">Sprint review</td><td class="l">End of sprint, about 4 hours for a 4-week sprint</td><td class="l">Demo of the increment to product owner and stakeholders; owner accepts or not; backlog updated</td></tr>
<tr><td class="l">Sprint retrospective</td><td class="l">After review, about 3 hours for a 4-week sprint</td><td class="l">Team discusses what went well, what could improve, what it commits to improve next sprint; may refine the definition of done</td></tr>
</table></div>

<div class="tw"><table>
<tr><th class="l">Scrum pros (Pressman)</th><th class="l">Scrum cons</th></tr>
<tr><td class="l">Product owner sets priorities<br>Team owns decision making<br>Documentation is lightweight<br>Supports frequent updating</td><td class="l">Difficult to control the cost of changes<br>May not be suitable for large teams<br>Requires expert team members<br>(Pressman's Doug) downplays analysis and design</td></tr>
</table></div>

<h2>5. XP vs Scrum</h2>
<div class="tw"><table>
<tr><th class="l">Aspect</th><th class="l">XP</th><th class="l">Scrum</th></tr>
<tr><td class="l">Focus</td><td class="l">Engineering practices (how to code)</td><td class="l">Project management framework (how to organise work)</td></tr>
<tr><td class="l">Iteration</td><td class="l">Release/iteration of 1 to 3 weeks</td><td class="l">Sprint of 2 to 4 weeks</td></tr>
<tr><td class="l">Requirements</td><td class="l">User stories on index cards, valued by customer</td><td class="l">Product backlog items ordered by product owner</td></tr>
<tr><td class="l">Change during iteration</td><td class="l">Stories of equal size can be swapped in if work has not started</td><td class="l">No new items in a running sprint</td></tr>
<tr><td class="l">Roles</td><td class="l">Customer (on-site), programmers, coach, tracker</td><td class="l">Product owner, Scrum master, development team</td></tr>
<tr><td class="l">Prescribed practices</td><td class="l">Pair programming, test-first, refactoring, CI, simple design, CRC</td><td class="l">None for coding; prescribes events and artifacts</td></tr>
<tr><td class="l">Order of work</td><td class="l">By value or risk; team may decide</td><td class="l">Strictly by product owner's priority</td></tr>
<tr><td class="l">Progress measure</td><td class="l">Project velocity</td><td class="l">Velocity, burndown chart</td></tr>
</table></div>
<p>The two are often combined: Scrum for organisation, XP practices for engineering.</p>

<div class="tool"><p class="tt">Sprint planner <span>items in priority order: name, points; one per line</span></p>
<textarea data-x="bl" rows="6">Login and authentication, 5
Join live lecture, 8
Recording playback, 5
Group chat, 8
Attendance report, 3
Assignment upload, 5</textarea>
<div class="row"><label>Team capacity (points) <input data-x="cap" value="20" size="5"></label>
<label><input type="checkbox" data-x="fill"> allow lower items to fill leftover capacity</label>
<button class="btn" data-x="plan">Plan sprint</button></div>
<div class="out" data-x="out">Press Plan sprint.</div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A Scrum team's capacity is 20 points. The product backlog in priority order is: login 5, join live lecture 8, recording playback 5, group chat 8, attendance report 3, assignment upload 5. Build the sprint backlog (strict priority order).</p>
<p class="sol">Solution</p>
<ol>
<li>Login 5: total 5.</li>
<li>Join live lecture 8: total 13.</li>
<li>Recording playback 5: total 18.</li>
<li>Group chat 8 would make 26 &gt; 20: stop here in strict order.</li>
<li>Leftover 2 points; if the product owner agrees, a smaller lower item could fill it, but the 3-point attendance report does not fit (21 &gt; 20).</li>
</ol>
<p class="ans">Answer: sprint backlog = login, live lecture, playback (18 points).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Identify the Scrum role or event: (a) a developer says "I am blocked waiting for the test server"; who acts? (b) the team decides to add code review to the definition of done; (c) marketing wants a new feature added halfway through a sprint; (d) the increment is demonstrated to stakeholders.</p>
<p class="sol">Solution</p>
<ol>
<li>(a) Raised in the daily Scrum; the Scrum master removes the obstacle.</li>
<li>(b) Sprint retrospective.</li>
<li>(c) Goes to the product owner, who adds it to the product backlog for a future sprint (no change to the running sprint unless it is cancelled).</li>
<li>(d) Sprint review.</li>
</ol>
<p class="ans">Answer: (a) Scrum master via daily Scrum, (b) retrospective, (c) product owner / product backlog, (d) sprint review.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A 4-person student team (Team Crimson style) builds a hackathon app in 48 hours. Would you use Scrum events as written? Adapt them.</p>
<p class="sol">Solution</p>
<ol>
<li>Full sprint lengths (2 to 4 weeks) do not fit; use mini-sprints of about 6 hours.</li>
<li>Keep a product backlog of features ranked by the team lead acting as product owner.</li>
<li>Daily Scrum becomes a 5-minute stand-up at the start of each mini-sprint with the three questions.</li>
<li>Review = quick demo at the end of each mini-sprint; retrospective = 5 minutes on what to change.</li>
<li>Borrow XP: pair programming on the hardest feature, simple design.</li>
</ol>
<p class="ans">Answer: yes, scaled down: short time-boxes, same roles, artifacts and questions.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling the Scrum master the project manager or boss. The Scrum master facilitates and removes obstacles; the team self-organises.</li>
<li>Saying the daily Scrum solves problems. Problems are noted and solved offline by the people affected.</li>
<li>Mixing up product backlog (whole product, owned by product owner) and sprint backlog (current sprint, owned by team).</li>
<li>Sprint length: Pressman says 2 to 4 weeks (his figure shows 30 days). Your slides limit the team to about 7; Pressman says 3 to 6. Quote a range.</li>
</ul></div>

<h2>6. Going deeper</h2>
<h3>Tracking a sprint: the burndown chart</h3>
<p>A burndown chart plots the work (story points) still remaining in the sprint against the days of the sprint. The straight "ideal" line goes from the committed total to zero; the actual line shows reality.</p>
<svg viewBox="0 0 560 260" class="fig" role="img" aria-label="Burndown chart for a 10-day sprint of 40 points: ideal line falls 4 points per day; actual remaining points are 40, 38, 35, 35, 30, 26, 24, 18, 12, 6, 0, above the ideal line in the middle of the sprint and reaching zero on day 10">
<g font-size="11">
<line x1="60" y1="220" x2="530" y2="220" stroke="currentColor"/><line x1="60" y1="220" x2="60" y2="15" stroke="currentColor"/>
<text x="295" y="250" text-anchor="middle" class="t-mute">sprint day</text>
<text x="20" y="120" text-anchor="middle" class="t-mute" transform="rotate(-90 20 120)">points remaining</text>
<text x="52" y="24" text-anchor="end" fill="currentColor">40</text><text x="52" y="124" text-anchor="end" fill="currentColor">20</text><text x="52" y="224" text-anchor="end" fill="currentColor">0</text>
<line x1="60" y1="120" x2="530" y2="120" class="s-gray" stroke-dasharray="2 4"/>
<text x="60" y="236" text-anchor="middle" fill="currentColor">0</text><text x="290" y="236" text-anchor="middle" fill="currentColor">5</text><text x="520" y="236" text-anchor="middle" fill="currentColor">10</text>
<line x1="60" y1="20" x2="520" y2="220" class="s-blue" stroke-width="2" stroke-dasharray="7 5"/>
<polyline points="60,20 106,30 152,45 198,45 244,70 290,90 336,100 382,130 428,160 474,190 520,220" class="s-amber" fill="none" stroke-width="3"/>
<circle cx="198" cy="45" r="5" class="d-red"/><text x="205" y="38" class="t-red">day 3: blocked, 0 done</text>
<circle cx="290" cy="90" r="5" class="d-amber"/><text x="300" y="84" class="t-amber">day 5: 26 left (ideal 20)</text>
<text x="420" y="60" class="t-blue">ideal: 4 points/day</text><text x="420" y="76" class="t-amber">actual</text>
</g></svg>

<h3>The Scrum task board</h3>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="Scrum task board with three columns: to do, in progress and done; sprint backlog items move from left to right during the sprint">
<g font-size="11">
<rect x="10" y="10" width="175" height="180" rx="8" class="s-gray f-gray"/><rect x="192" y="10" width="175" height="180" rx="8" class="s-amber f-amber"/><rect x="374" y="10" width="175" height="180" rx="8" class="s-green f-green"/>
<text x="97" y="30" text-anchor="middle" font-size="13" fill="currentColor" font-weight="bold">To do</text><text x="279" y="30" text-anchor="middle" font-size="13" class="t-amber" font-weight="bold">In progress</text><text x="461" y="30" text-anchor="middle" font-size="13" class="t-green" font-weight="bold">Done</text>
<rect x="25" y="45" width="145" height="30" rx="4" class="s-blue f-bg"/><text x="35" y="64" fill="currentColor">Attendance report (3)</text>
<rect x="25" y="85" width="145" height="30" rx="4" class="s-blue f-bg"/><text x="35" y="104" fill="currentColor">Group chat UI (5)</text>
<rect x="207" y="45" width="145" height="30" rx="4" class="s-purple f-bg"/><text x="217" y="64" fill="currentColor">Recording playback (5)</text>
<rect x="207" y="85" width="145" height="30" rx="4" class="s-red f-bg" stroke-width="2"/><text x="217" y="104" class="t-red">Blocked: test server</text>
<rect x="389" y="45" width="145" height="30" rx="4" class="s-green f-bg"/><text x="399" y="64" fill="currentColor">Login (5)</text>
<rect x="389" y="85" width="145" height="30" rx="4" class="s-green f-bg"/><text x="399" y="104" fill="currentColor">Join live lecture (8)</text>
<text x="279" y="150" text-anchor="middle" class="t-mute">the daily Scrum walks this board;</text><text x="279" y="166" text-anchor="middle" class="t-mute">the Scrum master removes the red blocker</text>
</g></svg>

<div class="box formula"><p class="t">Rule to memorise</p>
<p><b>3 roles:</b> product owner, Scrum master, development team. <b>3 artifacts:</b> product backlog, sprint backlog, increment. <b>5 events:</b> sprint (container), sprint planning, daily Scrum (15 min), sprint review, sprint retrospective (+ backlog refinement, ongoing).</p>
<p><b>Ideal burndown:</b> remaining on day $d$ = $P - \frac{P}{D} d$ for $P$ committed points over $D$ days. <b>Velocity:</b> points completed per sprint.</p></div>

<h3>Worked example 4: reading the burndown (click through)</h3>
<p>The team committed 40 points for a 10-day sprint. Points completed each day: 2, 3, 0, 5, 4, 2, 6, 6, 6, 6.</p>
<div class="steps">
<div class="st"><b>Ideal line.</b> 40 / 10 = 4 points per day: 40, 36, 32, ..., 0.</div>
<div class="st"><b>Actual remaining.</b> 40 &#8594; 38 &#8594; 35 &#8594; 35 &#8594; 30 &#8594; 26 &#8594; 24 &#8594; 18 &#8594; 12 &#8594; 6 &#8594; 0. (Check: 2+3+0+5+4+2+6+6+6+6 = 40.)</div>
<div class="st"><b>Day 3.</b> Zero points done: the line is flat. At the daily Scrum someone says "I am blocked waiting for the test server" (question 2: obstacles). The <b>Scrum master</b> gets it fixed.</div>
<div class="st"><b>Day 5.</b> Ideal 20, actual 26: the team is 6 points behind. Options discussed by the team itself (self-organising): swarm on the largest item, pair up.</div>
<div class="st"><b>Day 10.</b> Actual reaches 0: all 40 points done. Velocity for this sprint = 40 points, used to plan the next sprint.</div>
<div class="st"><b>Retrospective.</b> Lesson: the shared test server is a single point of failure. Commitment for next sprint: set up a second test environment. That is the retrospective's job: improve how the team works, not what it builds.</div>
</div>

<div class="wex"><p class="lab">Worked example 5 (spot the errors in a Scrum description)</p>
<p class="q">"In our Scrum project the Scrum master assigns tasks to each developer, the daily Scrum lasts an hour, and the CEO added a new feature to the sprint backlog on day 4." Find three errors.</p>
<p class="sol">Solution</p>
<ol><li>The Scrum master does not assign tasks; the development team is self-organising and decides who does what. The Scrum master facilitates and removes obstacles.</li>
<li>The daily Scrum is time-boxed to about 15 minutes, held standing, at the same time each day.</li>
<li>No new features enter a running sprint. The CEO's request goes to the product owner, who places it in the product backlog for a future sprint (or, if truly urgent, the sprint is cancelled and re-planned).</li></ol>
<p class="ans">Answer: role error (Scrum master), time-box error (daily Scrum), artifact rule error (sprint backlog is frozen).</p></div>

<div class="cards">
<div class="card2 blue"><b>Product owner</b>Decides <i>what</i> and in which order: owns and orders the product backlog, accepts the increment.</div>
<div class="card2 green"><b>Development team</b>Decides <i>how</i>: self-organising, cross-functional, builds the increment.</div>
<div class="card2 purple"><b>Scrum master</b>Protects the process: facilitates events, removes obstacles, coaches.</div>
</div>

<div class="box tip"><p class="t">Exam tip</p><p>For "Scrum with a neat diagram": draw product backlog &#8594; sprint planning &#8594; sprint backlog &#8594; sprint (2-4 weeks) with a small 24-hour loop for the daily Scrum &#8594; potentially shippable increment &#8594; review and retrospective feeding back. Then write three headings: roles, artifacts, events. That layout matches how marks are split.</p></div>
<div class="box warn"><p class="t">More common mistakes</p>
<ul><li>Calling the Scrum master a project manager. There is no project manager role in Scrum.</li>
<li>Mixing review and retrospective: review inspects the <b>product</b> with stakeholders; retrospective inspects the <b>way of working</b>, team only.</li>
<li>Saying the increment is only this sprint's work. It is the sum of all completed items so far.</li></ul></div>

<h3>Try it first</h3>
<div class="reveal"><p>Q1. On day 6 of 10, a sprint with 30 committed points shows 21 remaining. Is the team ahead of or behind the ideal line, by how much?</p><button type="button" class="btn">Show answer</button><div hidden><p>Ideal remaining = 30 - 3 &times; 6 = 12. Actual 21, so the team is 9 points behind.</p></div></div>
<div class="reveal"><p>Q2. Why does Scrum freeze the sprint backlog during a sprint?</p><button type="button" class="btn">Show answer</button><div hidden><p>To give the team a stable target for a short time-box so it can focus and finish a potentially shippable increment. Change is still welcome, but it enters through the product backlog and is planned into the next sprint, which is only 2-4 weeks away.</p></div></div>
<div class="reveal"><p>Q3. Name one thing Scrum gives that XP does not, and one that XP gives that Scrum does not.</p><button type="button" class="btn">Show answer</button><div hidden><p>Scrum: defined management roles and events (product owner, Scrum master, sprint review, retrospective). XP: engineering practices (pair programming, test-first, refactoring, continuous integration). That is why teams combine them.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Sprint length</div><div class="bk">2 to 4 weeks (a time-box).</div></div>
<div class="flip"><div class="fr">Three daily Scrum questions</div><div class="bk">What did you do since last meeting? What obstacles are you encountering? What will you do by the next meeting?</div></div>
<div class="flip"><div class="fr">Who orders the product backlog?</div><div class="bk">The product owner.</div></div>
<div class="flip"><div class="fr">Scrum master's main job</div><div class="bk">Remove obstacles; facilitate events; coach the team.</div></div>
<div class="flip"><div class="fr">Sprint review vs retrospective</div><div class="bk">Review: demo the increment to stakeholders. Retrospective: team improves its own process.</div></div>
<div class="flip"><div class="fr">Increment</div><div class="bk">All completed backlog items so far: a potentially shippable product.</div></div>
<div class="flip"><div class="fr">Burndown chart</div><div class="bk">Remaining work vs sprint days, compared with an ideal straight line.</div></div>
<div class="flip"><div class="fr">XP vs Scrum in one line</div><div class="bk">XP = engineering practices; Scrum = management framework; often combined.</div></div>
</div>
`,
  quiz: [
    {q: 'Who orders the product backlog in Scrum?', o: ['Scrum master', 'Product owner', 'Development team', 'Stakeholders by vote'], a: 1, w: 'The product owner orders items to meet the most important goals.'},
    {q: 'The daily Scrum lasts about', o: ['15 minutes', '1 hour', '4 hours', 'A full day'], a: 0, w: 'A 15-minute event at the start of each workday.'},
    {q: 'Which is NOT one of the three daily Scrum questions?', o: ['What did you do since the last meeting?', 'What obstacles are you encountering?', 'What will you do next?', 'How much budget is left?'], a: 3, w: 'Budget is not discussed at the daily Scrum.'},
    {q: 'The main job of the Scrum master is to', o: ['Write all code', 'Remove obstacles and facilitate', 'Set business priorities', 'Approve the budget'], a: 1, w: 'Eliminate obstacles that prevent efficient work.'},
    {q: 'Which event inspects how the team worked and plans improvements?', o: ['Sprint review', 'Sprint retrospective', 'Sprint planning', 'Daily Scrum'], a: 1, w: 'Retrospective: what went well, what to improve, commitments.'},
    {q: 'Compared with Scrum, XP mainly prescribes', o: ['Meetings', 'Engineering practices like pair programming and test-first', 'Gantt charts', 'Contracts'], a: 1, w: 'XP focuses on engineering; Scrum on project organisation.'},
    {q: 'Can new features be added to the sprint backlog during a running sprint?', o: ['Yes, any time', 'Only by the Scrum master', 'No, unless the sprint is cancelled and restarted', 'Only on Fridays'], a: 2, w: 'Pressman: no new features unless the sprint is cancelled and restarted.'},
    {q: String.raw`A sprint has 50 points over 10 days. The ideal remaining on day 4 is`, o: [String.raw`40`, String.raw`30`, String.raw`20`, String.raw`46`], a: 1, w: String.raw`Ideal burn rate = 50/10 = 5 per day; after 4 days 50 - 20 = 30 remain. 40 is day 2; 46 would be a burn of 1 per day.`},
    {q: String.raw`Who decides how the sprint backlog items are built and who does which task?`, o: [String.raw`Product owner`, String.raw`Scrum master`, String.raw`The development team`, String.raw`The CEO`], a: 2, w: String.raw`The development team is self-organising. The product owner decides what; the Scrum master facilitates.`},
    {q: String.raw`The sprint review is mainly for`, o: [String.raw`Improving the team's way of working`, String.raw`Demonstrating the increment to stakeholders and updating the backlog`, String.raw`Assigning blame for delays`, String.raw`Writing the product vision`], a: 1, w: String.raw`Review inspects the product with stakeholders. Improving the process is the retrospective.`},
    {q: String.raw`A burndown line that stays flat for two days usually means`, o: [String.raw`The team is ahead`, String.raw`No work items were completed, often because of an obstacle`, String.raw`The sprint ended`, String.raw`Scope was removed`], a: 1, w: String.raw`Flat means remaining work did not fall. Removing scope makes the line drop; being ahead puts it below the ideal line.`},
    {q: String.raw`Spot the error: "The increment is only the work done in the current sprint."`, o: [String.raw`No error`, String.raw`The increment is the union of all completed items in previous sprints and the current one`, String.raw`The increment is the product backlog`, String.raw`Scrum has no increment`], a: 1, w: String.raw`Each increment adds to all previous ones and should be potentially shippable.`},
    {q: String.raw`Pressman's Scrum team size is about`, o: [String.raw`1 to 2`, String.raw`3 to 6`, String.raw`20 to 30`, String.raw`50 or more`], a: 1, w: String.raw`Pressman says 3 to 6 people; your slides say up to 7. Large teams are listed as a Scrum weakness.`},
    {q: String.raw`A team completed 18, 22 and 20 points in its last three sprints. A reasonable capacity for the next sprint is`, o: [String.raw`60 points`, String.raw`20 points`, String.raw`10 points`, String.raw`30 points`], a: 1, w: String.raw`Average velocity = (18 + 22 + 20) / 3 = 20 points. 60 is the three-sprint total.`},
    {q: String.raw`Which is a Scrum weakness on Pressman's slide?`, o: [String.raw`Product owner sets priorities`, String.raw`Difficult to control the cost of changes`, String.raw`Lightweight documentation`, String.raw`Supports frequent updating`], a: 1, w: String.raw`The other three are listed as pros; difficulty controlling the cost of change (and large teams, expert team needed) are cons.`}
  ],
  exam: [
    {q: 'Explain the Scrum framework with a neat diagram. Describe its roles, artifacts and meetings.', m: 10, ans: String.raw`<p><b>Intro (1 mark):</b> agile framework by Sutherland; time-boxed sprints of 2 to 4 weeks; self-organising team.</p>
<p><b>Diagram (2 marks):</b> product backlog &rarr; sprint planning &rarr; sprint backlog &rarr; sprint (2 to 4 weeks) with a 24-hour daily Scrum loop &rarr; potentially shippable increment &rarr; review and retrospective &rarr; back to backlog.</p>
<p><b>Roles (2 marks):</b> product owner (vision, orders backlog, accepts increment); Scrum master (facilitates, removes obstacles, runs daily Scrum); development team (3 to 7, cross-functional, self-organising).</p>
<p><b>Artifacts (2 marks):</b> product backlog (prioritised features, never complete); sprint backlog (items for this sprint, frozen during sprint); increment (all completed items).</p>
<p><b>Meetings (3 marks):</b> backlog refinement; sprint planning (goal and selection); daily Scrum (15 min, three questions); sprint review (demo, accept/reject, backlog updated; about 4 h for a 4-week sprint); sprint retrospective (what went well, what to improve, commitments; about 3 h).</p>`},
    {q: 'Compare Extreme Programming and Scrum. When would you combine them?', m: 8, ans: String.raw`<p><b>Comparison (6 marks, any six rows):</b> focus (engineering practices vs project management); iteration length (1 to 3 weeks vs 2 to 4 weeks); requirements (user stories on cards vs product backlog items); change in iteration (swap unstarted stories vs frozen sprint); roles (customer, programmers, coach, tracker vs product owner, Scrum master, team); practices (pair programming, test-first, refactoring, CI, CRC vs none prescribed for coding); ordering (by value or risk vs strictly by product owner); progress (velocity vs velocity and burndown).</p>
<p><b>Combination (2 marks):</b> Scrum provides the organisational shell (roles, sprints, events); XP supplies the engineering discipline inside each sprint. Common in industry, e.g. a product team running two-week sprints with pair programming and continuous integration.</p>`},
    {q: 'A college project team of five must build a remote-lecture app in 10 weeks. Show how you would run it with Scrum: roles, sprint length, backlog, first sprint plan and meetings.', m: 10, ans: String.raw`<p><b>Roles (2):</b> product owner = faculty coordinator (or one student acting for the faculty); Scrum master = one student who also codes part-time; development team = remaining students.</p>
<p><b>Sprint length (1):</b> 2-week sprints: 5 sprints in 10 weeks.</p>
<p><b>Product backlog (2):</b> login (5), join live lecture (8), recording playback (5), group chat (8), attendance report (3), assignment upload (5), group project board (8), notifications (3) with points and priority.</p>
<p><b>Sprint 1 plan (2):</b> capacity 20 points; select login 5, live lecture 8, playback 5 = 18 points; sprint goal "a student can log in and attend and replay a lecture"; tasks broken down and estimated in hours.</p>
<p><b>Meetings (3):</b> daily 15-minute stand-up (three questions); sprint review demo to faculty at end of each sprint; retrospective after review; backlog refinement mid-sprint. Velocity from sprint 1 re-plans later sprints.</p>`},
    {q: String.raw`A team commits 40 story points for a 10-day sprint and completes 2, 3, 0, 5, 4, 2, 6, 6, 6, 6 points on successive days. Draw the burndown chart with the ideal line. On which day is the team furthest behind? What Scrum mechanisms deal with it?`, m: 8, ans: String.raw`<p><b>Remaining (2 marks):</b> day 0 to 10: 40, 38, 35, 35, 30, 26, 24, 18, 12, 6, 0. Ideal: 40, 36, 32, 28, 24, 20, 16, 12, 8, 4, 0.</p>
<p><b>Gap actual - ideal (2 marks):</b> 0, 2, 3, 7, 6, 6, 8, 6, 4, 2, 0. Furthest behind on <b>day 6</b> (24 vs 16, 8 points). Day 3 shows a flat line (0 points done).</p>
<p><b>Chart (2 marks):</b> x-axis days 0-10, y-axis points 0-40; dashed straight ideal line from (0,40) to (10,0); actual line through the points above.</p>
<p><b>Mechanisms (2 marks):</b> the daily Scrum surfaces obstacles (question 2); the Scrum master removes them; the team self-organises (swarm, pair); the retrospective fixes the root cause (for example a shared test server). Velocity 40 is used to plan the next sprint.</p>`},
    {q: String.raw`Explain the three Scrum roles. Why does Scrum separate the product owner from the Scrum master?`, m: 5, ans: String.raw`<p><b>Roles (3 marks):</b> product owner: conveys the vision, owns and orders the product backlog, sets sprint goals, accepts or rejects the increment. Scrum master: facilitator and coach, runs the daily Scrum, removes obstacles, helps keep backlog items clear. Development team: small (3-6/up to 7), cross-functional, self-organising; decides how to build and delivers the increment.</p>
<p><b>Separation (2 marks):</b> the product owner represents business value (what to build), while the Scrum master protects the process and the team (how the team works). Combining them creates a conflict of interest: the person pushing for more features would also be the one meant to shield the team from disruption.</p>`},
    {q: String.raw`Distinguish between the product backlog and the sprint backlog. Can a new feature be added during a sprint? Explain.`, m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Product backlog</th><th class="l">Sprint backlog</th></tr>
<tr><td class="l">All features/requirements giving business value, ordered by the product owner</td><td class="l">Subset selected for the current sprint plus the plan to deliver them</td></tr>
<tr><td class="l">Changes any time (with product owner's approval)</td><td class="l">Frozen for the sprint: no new features</td></tr>
<tr><td class="l">Lives as long as the product</td><td class="l">Lives for one sprint</td></tr></table></div>
<p>(3 marks.) <b>New feature (2 marks):</b> no; it goes to the product backlog and is considered at the next sprint planning. Only if it makes the sprint goal obsolete can the product owner cancel the sprint and re-plan.</p>`},
    {q: String.raw`Your team of six must build a campus event-booking app in 8 weeks using Scrum with XP practices. Describe sprint length, events, the first sprint backlog and two XP practices you would add.`, m: 10, ans: String.raw`<p><b>Set-up (2 marks):</b> 2-week sprints, so 4 sprints. Product owner: student-council representative. Scrum master: one team member. Five developers.</p>
<p><b>Events (3 marks):</b> sprint planning (2 h) on day 1 of each sprint; daily Scrum 15 min at 9 a.m.; sprint review with the council at the end of each sprint (demo); retrospective after each review; backlog refinement weekly.</p>
<p><b>First sprint backlog (3 marks):</b> product backlog ordered by value: login (5), event list (5), book a seat (8), cancel booking (3), admin event creation (8), reminders (5). Velocity unknown, so commit to about 18-20 points: login, event list, book a seat (18 points). Sprint goal: "a student can log in and book a seat".</p>
<p><b>XP practices (2 marks):</b> test-first unit tests for booking rules (no double booking); pair programming on the booking logic; continuous integration so every merge runs the tests.</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    g('plan').addEventListener('click', function () {
      var cap = parseFloat(g('cap').value), fill = g('fill').checked;
      if (isNaN(cap) || cap <= 0) { g('out').textContent = 'Enter a positive capacity.'; return; }
      var items = g('bl').value.split('\n').map(function (l) {
        var i = l.lastIndexOf(','); if (i < 0) return null;
        var p = parseFloat(l.slice(i + 1)); var n = l.slice(0, i).trim();
        return (n && !isNaN(p) && p > 0) ? {n: n, p: p} : null;
      }).filter(function (x) { return x; });
      if (!items.length) { g('out').textContent = 'Write each item as: name, points'; return; }
      var tot = 0, take = [], left = [], stopped = false;
      items.forEach(function (it) {
        if (!stopped && tot + it.p <= cap) { take.push(it); tot += it.p; }
        else { if (!fill) stopped = true; left.push(it); }
      });
      var h = '<b>Sprint backlog (' + tot + ' of ' + cap + ' points):</b><ul>';
      take.forEach(function (t) { h += '<li>' + t.n + ' (' + t.p + ')</li>'; });
      h += '</ul>';
      if (left.length) { h += 'Stays in product backlog: ' + left.map(function (t) { return t.n + ' (' + t.p + ')'; }).join(', ') + '.'; }
      h += '<br>' + (fill ? 'Lower items were pulled in to use spare capacity: agree this with the product owner.' : 'Strict priority order: planning stops at the first item that does not fit.');
      g('out').innerHTML = h;
    });
  }
});

