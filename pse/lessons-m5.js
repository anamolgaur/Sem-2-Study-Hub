COURSE.lessons.push({
  id: 'm5-1',
  mod: 5,
  title: 'Project management concepts: the 4 Ps, people and agile teams',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Module 5 starts with the <b>management spectrum</b>: effective software project management focuses on four P's, <b>People, Product, Process and Project</b>. This lesson covers the 4 Ps, the stakeholders, what makes a good team leader, how software teams are structured (Constantine's four paradigms), what a <b>jelled</b> team and an <b>agile team</b> are, and why communication cost grows so fast as a team gets bigger.</p>

<h2>1. The management spectrum: the four P's</h2>
<div class="box def"><p class="t">Definition (Pressman ch. 24.1)</p>
<p><b>Software project management</b> is the planning, organising, monitoring and controlling of the <b>people</b>, the <b>process</b> and the <b>events</b> that occur as software evolves from a preliminary concept to an operational system. Effective management focuses on the <b>four P's: people, product, process and project</b>, and the order is not arbitrary: people come first.</p></div>

<svg viewBox="0 0 640 300" class="fig" role="img" aria-label="The four P's of the management spectrum arranged around project management">
<defs><marker id="m5a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="230" y="120" width="180" height="60" rx="30" class="s-acc f-acc" stroke-width="2"/>
<text x="320" y="146" text-anchor="middle" font-size="14" class="t-acc" font-weight="bold">Project</text>
<text x="320" y="164" text-anchor="middle" font-size="12" class="t-acc">management</text>
<rect x="20" y="20" width="200" height="80" rx="10" class="s-blue f-blue" stroke-width="2"/>
<text x="120" y="44" text-anchor="middle" font-size="14" class="t-blue" font-weight="bold">1. PEOPLE</text>
<text x="120" y="64" text-anchor="middle" font-size="11" fill="currentColor">stakeholders, team leaders,</text>
<text x="120" y="80" text-anchor="middle" font-size="11" fill="currentColor">team structure, People-CMM</text>
<rect x="420" y="20" width="200" height="80" rx="10" class="s-green f-green" stroke-width="2"/>
<text x="520" y="44" text-anchor="middle" font-size="14" class="t-green" font-weight="bold">2. PRODUCT</text>
<text x="520" y="64" text-anchor="middle" font-size="11" fill="currentColor">objectives and scope,</text>
<text x="520" y="80" text-anchor="middle" font-size="11" fill="currentColor">alternatives, constraints</text>
<rect x="20" y="200" width="200" height="80" rx="10" class="s-purple f-purple" stroke-width="2"/>
<text x="120" y="224" text-anchor="middle" font-size="14" class="t-purple" font-weight="bold">3. PROCESS</text>
<text x="120" y="244" text-anchor="middle" font-size="11" fill="currentColor">framework activities, task sets,</text>
<text x="120" y="260" text-anchor="middle" font-size="11" fill="currentColor">umbrella activities (SQA, SCM)</text>
<rect x="420" y="200" width="200" height="80" rx="10" class="s-amber f-amber" stroke-width="2"/>
<text x="520" y="224" text-anchor="middle" font-size="14" class="t-amber" font-weight="bold">4. PROJECT</text>
<text x="520" y="244" text-anchor="middle" font-size="11" fill="currentColor">plan, track and control;</text>
<text x="520" y="260" text-anchor="middle" font-size="11" fill="currentColor">avoid warning signs</text>
<line x1="220" y1="80" x2="262" y2="124" stroke="currentColor" stroke-width="1.5" marker-end="url(#m5a1)"/>
<line x1="420" y1="80" x2="378" y2="124" stroke="currentColor" stroke-width="1.5" marker-end="url(#m5a1)"/>
<line x1="220" y1="220" x2="262" y2="176" stroke="currentColor" stroke-width="1.5" marker-end="url(#m5a1)"/>
<line x1="420" y1="220" x2="378" y2="176" stroke="currentColor" stroke-width="1.5" marker-end="url(#m5a1)"/>
</svg>

<div class="tw"><table>
<tr><th>P</th><th class="l">What it means</th><th class="l">What goes wrong if the manager ignores it</th></tr>
<tr><td class="b"><b>People</b></td><td class="l">Recruit, motivate, organise and retain skilled people. SEI's <b>People-CMM</b> lists key practice areas: staffing, communication and coordination, work environment, performance management, training, compensation, competency development, career development, team/culture development.</td><td class="l">"Software engineering is an intensely human endeavour": a manager who forgets this will never succeed.</td></tr>
<tr><td class="g"><b>Product</b></td><td class="l">Before planning: set product <b>objectives</b> (goals from the stakeholders' view) and <b>scope</b> (primary data, functions and behaviour, bounded quantitatively); consider <b>alternative solutions</b>; identify technical and management <b>constraints</b>.</td><td class="l">Without scope you cannot estimate cost, break down tasks or build a schedule; you risk an elegant solution for the wrong problem.</td></tr>
<tr><td class="p"><b>Process</b></td><td class="l">The framework (communication, planning, modelling, construction, deployment) adapted through <b>task sets</b> (tasks, milestones, work products, QA points), overlaid by <b>umbrella activities</b> (SQA, configuration management, measurement).</td><td class="l">Good methods and tools inserted "into a vacuum" with no process to hold them.</td></tr>
<tr><td class="y"><b>Project</b></td><td class="l">A planned and controlled project is "the only known way to manage complexity". Plan, monitor and control; avoid the common warning signs.</td><td class="l">Capers Jones: of 250 large projects only about 25 met schedule, cost and quality; about 175 had major delays or were cancelled.</td></tr>
</table></div>

<h2>2. People: the five stakeholder groups</h2>
<div class="cards">
<div class="card2 blue"><b>1. Senior managers</b>define the business issues that strongly influence the project.</div>
<div class="card2 teal"><b>2. Project (technical) managers</b>plan, motivate, organise and control the practitioners.</div>
<div class="card2 green"><b>3. Practitioners</b>deliver the technical skills to engineer the product.</div>
<div class="card2 amber"><b>4. Customers</b>specify the requirements; other stakeholders have a peripheral interest.</div>
<div class="card2 purple"><b>5. End users</b>interact with the software once it is released.</div>
</div>

<h3>Team leaders: the MOI model (Weinberg)</h3>
<div class="box def"><p class="t">MOI model of leadership</p>
<ul>
<li><b>M - Motivation</b>: the ability to encourage (by "push or pull") technical people to produce to their best ability.</li>
<li><b>O - Organization</b>: the ability to mould existing processes (or invent new ones) that turn the initial concept into a final product.</li>
<li><b>I - Ideas or innovation</b>: the ability to encourage people to create and feel creative even within the bounds of a particular product.</li>
</ul>
<p>Edgemon's <b>four key traits</b> of an effective project manager: <b>problem solving</b>, <b>managerial identity</b> (takes charge), <b>achievement</b> (rewards initiative, does not punish controlled risk taking) and <b>influence and team building</b> (reads people, stays calm under stress).</p></div>
<div class="box warn"><p class="t">Common mistake</p><p>"The best programmer should be the project manager." Pressman warns that competent practitioners often make <b>poor</b> team leaders because they lack people skills; many become "accidental project managers".</p></div>

<h2>3. The software team</h2>
<h3>Mantei's seven project factors for choosing a team structure</h3>
<ol>
<li>Difficulty of the problem to be solved</li>
<li>"Size" of the resultant program(s) in LOC or function points</li>
<li>Time the team will stay together (team lifetime)</li>
<li>Degree to which the problem can be modularised</li>
<li>Required quality and reliability of the system</li>
<li>Rigidity of the delivery date</li>
<li>Degree of sociability (communication) required</li>
</ol>

<h3>Constantine's four organisational paradigms</h3>
<svg viewBox="0 0 640 230" class="fig" role="img" aria-label="Four team paradigms drawn as small network shapes: closed hierarchy, random, open, synchronous">
<rect x="5" y="5" width="150" height="220" rx="10" class="s-blue f-blue" stroke-width="1.5"/>
<text x="80" y="26" text-anchor="middle" font-size="13" class="t-blue" font-weight="bold">Closed</text>
<circle cx="80" cy="60" r="10" class="s-blue d-blue"/>
<circle cx="45" cy="110" r="9" class="s-blue f-bg" stroke-width="2"/><circle cx="115" cy="110" r="9" class="s-blue f-bg" stroke-width="2"/>
<circle cx="30" cy="160" r="8" class="s-blue f-bg" stroke-width="2"/><circle cx="60" cy="160" r="8" class="s-blue f-bg" stroke-width="2"/><circle cx="100" cy="160" r="8" class="s-blue f-bg" stroke-width="2"/><circle cx="130" cy="160" r="8" class="s-blue f-bg" stroke-width="2"/>
<path d="M80,70 L45,101 M80,70 L115,101 M45,119 L30,152 M45,119 L60,152 M115,119 L100,152 M115,119 L130,152" stroke="currentColor" fill="none"/>
<text x="80" y="192" text-anchor="middle" font-size="11" fill="currentColor">hierarchy of</text>
<text x="80" y="207" text-anchor="middle" font-size="11" fill="currentColor">authority</text>
<rect x="165" y="5" width="150" height="220" rx="10" class="s-red f-red" stroke-width="1.5"/>
<text x="240" y="26" text-anchor="middle" font-size="13" class="t-red" font-weight="bold">Random</text>
<circle cx="195" cy="65" r="9" class="s-red f-bg" stroke-width="2"/><circle cx="280" cy="55" r="9" class="s-red f-bg" stroke-width="2"/><circle cx="240" cy="105" r="9" class="s-red f-bg" stroke-width="2"/><circle cx="190" cy="150" r="9" class="s-red f-bg" stroke-width="2"/><circle cx="285" cy="145" r="9" class="s-red f-bg" stroke-width="2"/>
<path d="M204,68 L232,100 M248,100 L278,64" stroke="currentColor" fill="none" stroke-dasharray="3 3"/>
<text x="240" y="192" text-anchor="middle" font-size="11" fill="currentColor">loose, individual</text>
<text x="240" y="207" text-anchor="middle" font-size="11" fill="currentColor">initiative</text>
<rect x="325" y="5" width="150" height="220" rx="10" class="s-green f-green" stroke-width="1.5"/>
<text x="400" y="26" text-anchor="middle" font-size="13" class="t-green" font-weight="bold">Open</text>
<circle cx="400" cy="55" r="9" class="s-green f-bg" stroke-width="2"/><circle cx="355" cy="95" r="9" class="s-green f-bg" stroke-width="2"/><circle cx="445" cy="95" r="9" class="s-green f-bg" stroke-width="2"/><circle cx="370" cy="150" r="9" class="s-green f-bg" stroke-width="2"/><circle cx="430" cy="150" r="9" class="s-green f-bg" stroke-width="2"/>
<path d="M400,55 L355,95 L370,150 L430,150 L445,95 Z M400,55 L370,150 M400,55 L430,150 M355,95 L445,95 M355,95 L430,150 M445,95 L370,150" class="s-green" fill="none" stroke-width="1.2"/>
<text x="400" y="192" text-anchor="middle" font-size="11" fill="currentColor">collaborative,</text>
<text x="400" y="207" text-anchor="middle" font-size="11" fill="currentColor">consensus</text>
<rect x="485" y="5" width="150" height="220" rx="10" class="s-purple f-purple" stroke-width="1.5"/>
<text x="560" y="26" text-anchor="middle" font-size="13" class="t-purple" font-weight="bold">Synchronous</text>
<rect x="500" y="50" width="55" height="40" rx="4" class="s-purple f-bg" stroke-width="2"/><rect x="565" y="50" width="55" height="40" rx="4" class="s-purple f-bg" stroke-width="2"/>
<rect x="500" y="100" width="55" height="40" rx="4" class="s-purple f-bg" stroke-width="2"/><rect x="565" y="100" width="55" height="40" rx="4" class="s-purple f-bg" stroke-width="2"/>
<text x="527" y="74" text-anchor="middle" font-size="11" fill="currentColor">part 1</text><text x="592" y="74" text-anchor="middle" font-size="11" fill="currentColor">part 2</text>
<text x="527" y="124" text-anchor="middle" font-size="11" fill="currentColor">part 3</text><text x="592" y="124" text-anchor="middle" font-size="11" fill="currentColor">part 4</text>
<text x="560" y="192" text-anchor="middle" font-size="11" fill="currentColor">problem split,</text>
<text x="560" y="207" text-anchor="middle" font-size="11" fill="currentColor">little talk</text>
</svg>
<div class="tw"><table>
<tr><th>Paradigm</th><th class="l">Structure</th><th class="l">Works well when</th><th class="l">Weakness</th></tr>
<tr><td class="b">Closed</td><td class="l">Traditional hierarchy of authority (e.g. the <b>chief programmer team</b>)</td><td class="l">Software similar to past efforts</td><td class="l">Less innovative</td></tr>
<tr><td class="r">Random</td><td class="l">Loose; depends on individual initiative ("innovative anarchy")</td><td class="l">Innovation or a technological breakthrough is needed</td><td class="l">Struggles when "orderly performance" is required</td></tr>
<tr><td class="g">Open</td><td class="l">Mix of closed control and random innovation; collaborative, heavy communication, consensus decisions</td><td class="l">Complex problems</td><td class="l">May be less efficient than other teams</td></tr>
<tr><td class="p">Synchronous</td><td class="l">Relies on natural compartmentalisation; members work on separate pieces</td><td class="l">The problem splits cleanly into parts</td><td class="l">Little active communication between members</td></tr>
</table></div>
<p><b>Chief programmer team</b> (Mills, Baker 1972), the earliest closed structure: a <b>senior engineer</b> (chief programmer) who plans, coordinates and reviews all technical work; <b>technical staff</b> (two to five people); a <b>backup engineer</b> who can replace the chief; supported by specialists, support staff and a <b>software librarian</b>.</p>

<h3>Jelled teams and team toxicity</h3>
<div class="box def"><p class="t">Jelled team (DeMarco and Lister, Peopleware)</p><p>A group of people <b>so strongly knit that the whole is greater than the sum of the parts</b>. Members share a common goal, a common culture and often a "sense of eliteness"; they are more productive and more motivated, and do not need to be managed or motivated in the traditional way. For a high-performance team: members trust one another, the skill mix fits the problem, and mavericks may have to be excluded to keep cohesiveness.</p></div>
<div class="tw"><table>
<tr><th>Jackman's five team toxins</th><th class="l">How the manager avoids it</th></tr>
<tr><td class="r">1. Frenzied work atmosphere</td><td class="l">Give the team all information needed; do not change goals once defined unless absolutely necessary</td></tr>
<tr><td class="r">2. High frustration causing friction</td><td class="l">Give the team as much responsibility for decision making as possible</td></tr>
<tr><td class="r">3. Fragmented or poorly coordinated process</td><td class="l">Understand the product and people; let the team select the process model</td></tr>
<tr><td class="r">4. Unclear definition of roles</td><td class="l">Team sets its own accountability mechanisms (technical reviews) and corrective approaches</td></tr>
<tr><td class="r">5. Continuous exposure to failure</td><td class="l">Team-based techniques for feedback and problem solving</td></tr>
</table></div>

<h2>4. Agile teams</h2>
<div class="box def"><p class="t">Agile team (syllabus topic)</p><p>A <b>small, highly motivated, self-organising team</b> that has <b>autonomy to plan and make technical decisions</b>. It stresses individual competency plus group collaboration. A self-organising team does not keep one fixed structure: it uses elements of Constantine's <b>random, open and synchronous</b> paradigms as the work demands.</p></div>
<ul>
<li><b>"People trump process"</b>: good people can use almost any process; no process repairs inadequate people. But <b>"politics trump people"</b>: lack of user and executive support can kill a project (Cockburn and Highsmith).</li>
<li>Planning is kept to a minimum; the team selects its own process, methods and tools, constrained only by business requirements and organisational standards.</li>
<li><b>Daily team meetings</b> (the Scrum daily stand-up) coordinate and synchronise the day's work; the team adapts to produce an increment.</li>
<li><b>Collective ownership</b>: the product is attributed to the team, not to individuals (Highsmith).</li>
<li>In the SafeHome example the manager still sets constraints: marketing defines the increments, UML is the modelling notation, and one member (the tech lead) is the liaison.</li>
</ul>
<div class="cards">
<div class="card2 blue"><b>Traditional team</b>Manager assigns tasks; detailed upfront plan; fixed roles; communication mostly formal (documents, structured meetings); closed paradigm common.</div>
<div class="card2 green"><b>Agile team</b>Team decides who does what and when; minimal plan, re-planned each iteration; roles shift; informal daily communication; random/open/synchronous mix.</div>
</div>

<h2>5. Coordination and communication</h2>
<p>Modern software brings <b>scale, uncertainty and interoperability</b>, so coordination is essential. <b>Formal</b> communication: writing, structured meetings and other non-interactive channels. <b>Informal</b> communication: ad hoc sharing of ideas, asking for help, daily interaction.</p>
<div class="box formula"><p class="t">Formula: communication paths</p>
<p>In a team of $n$ people where everyone may talk to everyone:</p>
$$C = \frac{n(n-1)}{2}$$
<p>Paths grow roughly with $n^2$, people only with $n$. This is why "adding people to a late software project makes it later" (Brooks' law): new people need training and add many new paths.</p></div>

<svg viewBox="0 0 640 210" class="fig" role="img" aria-label="Communication paths for teams of 3, 4 and 5 people: 3, 6 and 10 links">
<g>
<circle cx="90" cy="60" r="12" class="s-blue f-blue" stroke-width="2"/><circle cx="45" cy="140" r="12" class="s-blue f-blue" stroke-width="2"/><circle cx="135" cy="140" r="12" class="s-blue f-blue" stroke-width="2"/>
<path d="M90,72 L45,128 M90,72 L135,128 M57,140 L123,140" class="s-blue" stroke-width="1.5" fill="none"/>
<text x="90" y="190" text-anchor="middle" font-size="13" class="t-blue">n = 3: 3 paths</text>
</g>
<g>
<circle cx="260" cy="50" r="12" class="s-green f-green" stroke-width="2"/><circle cx="350" cy="50" r="12" class="s-green f-green" stroke-width="2"/><circle cx="260" cy="140" r="12" class="s-green f-green" stroke-width="2"/><circle cx="350" cy="140" r="12" class="s-green f-green" stroke-width="2"/>
<path d="M272,50 L338,50 M272,140 L338,140 M260,62 L260,128 M350,62 L350,128 M268,59 L342,131 M342,59 L268,131" class="s-green" stroke-width="1.5" fill="none"/>
<text x="305" y="190" text-anchor="middle" font-size="13" class="t-green">n = 4: 6 paths</text>
</g>
<g>
<circle cx="520" cy="35" r="12" class="s-red f-red" stroke-width="2"/><circle cx="590" cy="85" r="12" class="s-red f-red" stroke-width="2"/><circle cx="565" cy="155" r="12" class="s-red f-red" stroke-width="2"/><circle cx="475" cy="155" r="12" class="s-red f-red" stroke-width="2"/><circle cx="450" cy="85" r="12" class="s-red f-red" stroke-width="2"/>
<path d="M520,35 L590,85 L565,155 L475,155 L450,85 Z M520,35 L565,155 M520,35 L475,155 M590,85 L475,155 M590,85 L450,85 M565,155 L450,85" class="s-red" stroke-width="1.3" fill="none"/>
<text x="520" y="190" text-anchor="middle" font-size="13" class="t-red">n = 5: 10 paths</text>
</g>
</svg>

<div class="wex"><p class="lab">Worked example 1: counting communication paths</p>
<p class="q">A team of 6 developers is late. The manager adds 3 more. How many communication paths are there before and after, and by what factor did they grow?</p>
<p class="sol">Solution</p>
<ol><li>Before: $C = \frac{6 \times 5}{2} = 15$ paths.</li>
<li>After: $n = 9$, so $C = \frac{9 \times 8}{2} = 36$ paths.</li>
<li>People grew by $9/6 = 1.5$ times; paths grew by $36/15 = 2.4$ times.</li></ol>
<p class="ans">Answer: 15 paths before, 36 after; paths grew 2.4 times while people grew only 1.5 times.</p></div>

<div class="wex"><p class="lab">Worked example 2: effective effort after communication overhead</p>
<p class="q">Each developer works 40 hours a week. Assume every communication path costs 2 person-hours of meetings per week. Compare the useful hours of a 6-person team with a 9-person team.</p>
<p class="sol">Solution</p>
<ol><li>6 people: total $6 \times 40 = 240$ h; overhead $15 \times 2 = 30$ h; useful $= 210$ h (35 h per person).</li>
<li>9 people: total $9 \times 40 = 360$ h; overhead $36 \times 2 = 72$ h; useful $= 288$ h (32 h per person).</li>
<li>50% more people gave only $288/210 \approx 1.37$, i.e. about 37% more useful work, before even counting the time to train the newcomers.</li></ol>
<p class="ans">Answer: 210 h versus 288 h per week; the gain is 37%, not 50%. This is the arithmetic behind Brooks' law.</p></div>

<div class="wex"><p class="lab">Worked example 3: splitting a big team</p>
<p class="q">A team of 8 is reorganised into two sub-teams of 4, and only the two sub-team leads talk to each other across teams. How many paths now?</p>
<p class="sol">Solution</p>
<ol><li>One flat team of 8: $\frac{8 \times 7}{2} = 28$ paths.</li>
<li>Two teams of 4: $2 \times \frac{4 \times 3}{2} = 12$ paths, plus 1 path between the leads: 13 paths.</li>
<li>Paths fall from 28 to 13, more than halved. This is why large projects use several small teams (a synchronous split of the problem).</li></ol>
<p class="ans">Answer: 13 paths instead of 28.</p></div>

<div class="wex"><p class="lab">Worked example 4: choosing a team paradigm</p>
<p class="q">Choose a team paradigm for (a) a bank's yearly update of a payroll system very similar to last year's, (b) a start-up building a first-of-its-kind AR navigation app, (c) a 4-module e-commerce site where modules are independent, (d) a complex hospital information system with many interacting parts.</p>
<p class="sol">Solution</p>
<ol><li>(a) Similar to past efforts, orderly work: <b>closed</b> paradigm.</li>
<li>(b) Innovation and breakthrough needed: <b>random</b> paradigm.</li>
<li>(c) Natural compartmentalisation into modules: <b>synchronous</b> paradigm.</li>
<li>(d) Complex problem needing collaboration and consensus: <b>open</b> paradigm.</li></ol>
<p class="ans">Answer: closed, random, synchronous, open. If the question says "agile", say self-organising: a mix of random, open and synchronous.</p></div>

<div class="box tip"><p class="t">Exam tip</p><p>For "Explain the management spectrum" (5 to 10 marks): draw the 4 P diagram, one paragraph per P with the "what goes wrong" line, and mention People-CMM, scope, task sets and umbrella activities. For "agile teams" always use the words <b>self-organising</b> and <b>autonomy</b>, and name Constantine's paradigms it borrows from.</p></div>

<div class="steps">
<div class="st"><b>Step 1.</b> Identify the stakeholders: senior managers, project managers, practitioners, customers, end users.</div>
<div class="st"><b>Step 2.</b> Pick a leader with the MOI qualities (motivation, organisation, ideas) rather than simply the best coder.</div>
<div class="st"><b>Step 3.</b> Check Mantei's seven factors (difficulty, size, team lifetime, modularity, quality needed, deadline rigidity, sociability).</div>
<div class="st"><b>Step 4.</b> Choose a paradigm: closed, random, open, synchronous (or self-organising agile).</div>
<div class="st"><b>Step 5.</b> Keep teams small; split large teams so communication paths stay manageable.</div>
<div class="st"><b>Step 6.</b> Remove the five toxins and build trust so the team can jell.</div>
</div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">The four P's</div><div class="bk">People, Product, Process, Project (in that order of importance).</div></div>
<div class="flip"><div class="fr">MOI model</div><div class="bk">Motivation, Organization, Ideas/innovation (Weinberg's leadership model).</div></div>
<div class="flip"><div class="fr">Closed paradigm</div><div class="bk">Traditional hierarchy; good for work like past projects; less innovative.</div></div>
<div class="flip"><div class="fr">Random paradigm</div><div class="bk">Loose, individual initiative; good for innovation; weak on orderly work.</div></div>
<div class="flip"><div class="fr">Open paradigm</div><div class="bk">Collaborative, consensus-based; good for complex problems; less efficient.</div></div>
<div class="flip"><div class="fr">Synchronous paradigm</div><div class="bk">Problem compartmentalised; members work on pieces with little communication.</div></div>
<div class="flip"><div class="fr">Jelled team</div><div class="bk">So strongly knit that the whole is greater than the sum of its parts.</div></div>
<div class="flip"><div class="fr">Agile team</div><div class="bk">Small, motivated, self-organising team with autonomy to plan and make technical decisions.</div></div>
<div class="flip"><div class="fr">Communication paths</div><div class="bk">n(n-1)/2: 5 people give 10 paths, 10 people give 45.</div></div>
<div class="flip"><div class="fr">Brooks' law</div><div class="bk">Adding people to a late software project makes it later.</div></div>
</div>
`,
  quiz: [
    {q: 'The management spectrum focuses on the four P\'s. Which list is correct?', o: ['People, Product, Process, Project', 'Plan, Product, Price, People', 'People, Policy, Process, Profit', 'Product, Program, Plan, Process'], a: 0, w: 'Pressman: people, product, process and project; the order is deliberate, people first.'},
    {q: 'Which P is concerned with setting objectives and scope before planning?', o: ['People', 'Product', 'Process', 'Project'], a: 1, w: 'Product: objectives, scope, alternative solutions and constraints must be known before estimates or schedules.'},
    {q: 'Umbrella activities such as SQA and configuration management belong to which P?', o: ['People', 'Product', 'Process', 'Project'], a: 2, w: 'The process P: framework activities plus task sets plus umbrella activities that overlay the process.'},
    {q: 'In Weinberg\'s MOI model, the "I" stands for', o: ['Integration', 'Ideas or innovation', 'Inspection', 'Influence'], a: 1, w: 'Motivation, Organization, Ideas (innovation). Influence is one of Edgemon\'s four traits, a different list.'},
    {q: 'A team that must produce a breakthrough product with no precedent should follow which paradigm?', o: ['Closed', 'Random', 'Synchronous', 'Chief programmer'], a: 1, w: 'The random paradigm relies on individual initiative and excels when innovation is required.'},
    {q: 'Which paradigm relies on natural compartmentalisation of the problem, with little communication?', o: ['Open', 'Closed', 'Synchronous', 'Random'], a: 2, w: 'Synchronous: members work on separate pieces of a well-divided problem.'},
    {q: 'The chief programmer team is an example of which paradigm?', o: ['Closed', 'Open', 'Random', 'Synchronous'], a: 0, w: 'It is a hierarchy with the chief programmer at the top: the earliest closed-paradigm structure.'},
    {q: 'A team of 7 people where everyone may talk to everyone has how many communication paths?', o: ['14', '21', '42', '49'], a: 1, w: '7 x 6 / 2 = 21.'},
    {q: 'A team grows from 4 to 8 people. Communication paths grow from 6 to', o: ['12', '16', '28', '56'], a: 2, w: '8 x 7 / 2 = 28, nearly five times as many paths for twice the people.'},
    {q: 'An agile team is best described as', o: ['a large team managed by a strict hierarchy', 'a small self-organising team with autonomy to plan and make technical decisions', 'a team with no constraints at all', 'a team that never meets'], a: 1, w: 'Pressman 24.2.4: small, highly motivated, self-organising, autonomous; still constrained by business requirements and organisational standards.'},
    {q: 'A self-organising agile team borrows elements from which of Constantine\'s paradigms?', o: ['Closed only', 'Random, open and synchronous', 'Closed and open only', 'None of them'], a: 1, w: 'It does not keep a single structure; it uses random, open and synchronous elements as needed.'},
    {q: 'Which is NOT one of Jackman\'s team toxins?', o: ['Frenzied work atmosphere', 'Unclear definition of roles', 'Daily stand-up meetings', 'Continuous exposure to failure'], a: 2, w: 'Daily meetings help coordination. The five toxins: frenzy, frustration, fragmented process, unclear roles, repeated failure.'},
    {q: '"People trump process" but "politics trump people" means', o: ['process is all that matters', 'good people can use almost any process, but lack of management and user support can still kill the project', 'politics should be ignored', 'teams should avoid users'], a: 1, w: 'Cockburn and Highsmith: competence beats process, but inadequate support beats competence.'},
    {q: 'Spot the error: "Since 5 developers have 25 communication paths, adding one more gives 36."', o: ['The numbers are correct', 'It used n squared; the correct values are 10 and 15', 'It should be 20 and 30', 'Paths do not change when people are added'], a: 1, w: 'Paths are n(n-1)/2: 5 gives 10, 6 gives 15.'},
    {q: 'Which of Mantei\'s factors would push you towards a synchronous team?', o: ['High degree to which the problem can be modularised', 'Very rigid delivery date', 'Very short team lifetime', 'Low required quality'], a: 0, w: 'If the problem splits cleanly into modules, members can work in parallel with little communication.'}
  ],
  exam: [
    {q: 'Explain the management spectrum (the four P\'s) of software project management with a neat diagram. Why is the order of the P\'s important?', m: 10, ans: String.raw`<p><b>Definition (1 mark).</b> Software project management plans, organises, monitors and controls the people, process and events as software evolves from concept to operation. Pressman's management spectrum says effective management focuses on four P's: <b>People, Product, Process, Project</b>.</p>
<p><b>Diagram (2 marks):</b> four boxes (People, Product, Process, Project) around a central "project management" node, as drawn in the lesson.</p>
<p><b>The four P's (6 marks):</b></p>
<ol><li><b>People</b>: the most important element. The SEI People-CMM lists practice areas: staffing, communication and coordination, work environment, performance management, training, compensation, competency and career development, team/culture development. Stakeholders: senior managers, project managers, practitioners, customers, end users.</li>
<li><b>Product</b>: before planning, define objectives (stakeholder goals) and scope (data, functions, behaviour, quantitatively bounded), consider alternative solutions and identify constraints (deadline, budget, people, interfaces). Without scope no estimate or schedule is possible.</li>
<li><b>Process</b>: a framework of activities (communication, planning, modelling, construction, deployment) adapted through task sets (tasks, milestones, work products, QA points), overlaid by umbrella activities (SQA, SCM, measurement).</li>
<li><b>Project</b>: planned and controlled projects are the only known way to manage complexity. Capers Jones found only about 25 of 250 large projects met schedule, cost and quality targets. The manager must avoid warning signs, know success factors and plan, monitor and control.</li></ol>
<p><b>Why the order matters (1 mark):</b> a manager who forgets that software is a human endeavour never succeeds; one who skips product definition builds an elegant solution to the wrong problem; one who ignores process puts methods into a vacuum; one without a project plan jeopardises success.</p>`},
    {q: 'Describe Constantine\'s four organisational paradigms for software teams. Recommend a paradigm, with reasons, for (i) a routine payroll upgrade, (ii) an innovative AR game, (iii) a large hospital information system.', m: 10, ans: String.raw`<p><b>Four paradigms (2 marks each = 8 marks):</b></p>
<ol><li><b>Closed</b>: traditional hierarchy of authority (e.g. chief programmer team). Works well for software similar to past efforts; less innovative.</li>
<li><b>Random</b>: loose structure depending on individual initiative. Excels at innovation and breakthroughs; struggles with orderly performance.</li>
<li><b>Open</b>: combines some controls of the closed paradigm with the innovation of the random one; collaborative, heavy communication, consensus decisions. Suits complex problems; may be less efficient.</li>
<li><b>Synchronous</b>: relies on natural compartmentalisation; members work on separate pieces with little active communication.</li></ol>
<p><b>Recommendations (2 marks):</b> (i) payroll upgrade, similar to past work: <b>closed</b>. (ii) innovative AR game: <b>random</b> (or a self-organising agile team). (iii) hospital system, complex with many interacting modules: <b>open</b> for the core architecture team, and <b>synchronous</b> sub-teams for well-separated modules (billing, pharmacy, lab).</p>
<p>A diagram of the four shapes (hierarchy, scattered nodes, fully connected nodes, separate blocks) earns presentation marks.</p>`},
    {q: 'What is an agile team? How does it differ from a traditional software team? Explain with reference to self-organisation, autonomy and communication.', m: 10, ans: String.raw`<p><b>Definition (2 marks).</b> An agile team is a small, highly motivated, <b>self-organising</b> project team that has <b>autonomy to plan and make technical decisions</b>. The agile philosophy stresses individual competency coupled with group collaboration as critical success factors.</p>
<p><b>Characteristics (4 marks):</b></p>
<ul><li>Self-organising: does not keep one fixed structure; uses elements of Constantine's random, open and synchronous paradigms as needed.</li>
<li>Autonomy: selects its own process, methods and tools, constrained only by business requirements and organisational standards; planning kept to a minimum.</li>
<li>Daily team meetings coordinate and synchronise work; the team adapts each day to complete an increment.</li>
<li>Collective ownership: the product belongs to the team, not individuals.</li>
<li>"People trump process; politics trump people": competence matters most, but management and user support are essential.</li></ul>
<p><b>Comparison (4 marks):</b></p>
<div class="tw"><table><tr><th>Aspect</th><th class="l">Traditional</th><th class="l">Agile</th></tr>
<tr><td>Decisions</td><td class="l">Manager assigns tasks</td><td class="l">Team decides who does what and when</td></tr>
<tr><td>Planning</td><td class="l">Detailed upfront plan</td><td class="l">Minimal; re-planned every iteration</td></tr>
<tr><td>Structure</td><td class="l">Fixed (often closed hierarchy)</td><td class="l">Fluid mix of random, open, synchronous</td></tr>
<tr><td>Communication</td><td class="l">Formal: documents, structured meetings</td><td class="l">Informal and daily: stand-ups, co-location</td></tr>
<tr><td>Size</td><td class="l">Can be large</td><td class="l">Small (typically under 10)</td></tr>
<tr><td>Documentation</td><td class="l">Comprehensive</td><td class="l">Minimal, only what adds value</td></tr></table></div>`},
    {q: 'A project manager plans to rescue a late project by growing the team from 5 to 10 developers. Calculate the communication paths before and after, and explain, using Brooks\' law, whether this is a good idea. Suggest an alternative.', m: 5, ans: String.raw`<p><b>Calculation (2 marks):</b> $C = n(n-1)/2$. Before: $5 \times 4 / 2 = 10$ paths. After: $10 \times 9 / 2 = 45$ paths: 4.5 times as many paths for twice the people.</p>
<p><b>Explanation (2 marks):</b> Brooks' law: adding people to a late project makes it later. New members need time to learn the system and must be trained by existing members, who then produce less; communication and coordination overhead grows roughly with $n^2$. The project gets slower before (if ever) it gets faster.</p>
<p><b>Alternative (1 mark):</b> renegotiate scope or the delivery date, deliver incrementally (most important features first), or add people only to well-separated modules in a separate sub-team so that only the team leads communicate (two teams of 5 give $10 + 10 + 1 = 21$ paths instead of 45).</p>`},
    {q: 'Write short notes on: (a) the five categories of stakeholders, (b) the MOI model of leadership, (c) a jelled team and team toxicity.', m: 10, ans: String.raw`<p><b>(a) Stakeholders (3 marks):</b> senior managers (define business issues), project/technical managers (plan, motivate, organise, control practitioners), practitioners (deliver technical skills), customers (specify requirements; other peripheral stakeholders), end users (use the released software).</p>
<p><b>(b) MOI model (3 marks):</b> Weinberg's model of technical leadership: <b>Motivation</b> (encourage people to produce their best by push or pull), <b>Organization</b> (mould or invent processes that turn the concept into a product), <b>Ideas or innovation</b> (let people feel creative within the product's bounds). Successful leaders apply a problem-solving style. Edgemon adds four traits: problem solving, managerial identity, achievement, influence and team building.</p>
<p><b>(c) Jelled team and toxicity (4 marks):</b> a jelled team (DeMarco and Lister) is so strongly knit that the whole is greater than the sum of its parts; members share goals and culture, are more productive and self-motivated. Not all teams jell: Jackman's five toxins are a frenzied atmosphere, high frustration and friction, a fragmented or poorly coordinated process, unclear roles, and continuous exposure to failure. Remedies: give full information and stable goals, give decision-making responsibility, let the team choose its process, let it set accountability through technical reviews, and use team-based feedback and problem solving.</p>`},
    {q: 'List Mantei\'s seven factors that should be considered when choosing the structure of a software team, and explain how any three of them influence the choice.', m: 5, ans: String.raw`<p><b>Seven factors (3.5 marks):</b> difficulty of the problem; size of the program (LOC or FP); team lifetime; degree to which the problem can be modularised; required quality and reliability; rigidity of the delivery date; degree of sociability (communication) required.</p>
<p><b>Influence (1.5 marks, any three):</b></p>
<ul><li><b>Difficulty</b>: a hard, novel problem favours open or random structures that encourage ideas; an easy, familiar one suits a closed hierarchy.</li>
<li><b>Modularity</b>: a highly modular problem allows a synchronous team, each member owning a module.</li>
<li><b>Rigid delivery date</b>: favours structures with clear authority and coordination (closed) so the schedule can be controlled.</li>
<li><b>High sociability needed</b>: favours open (collaborative) teams with heavy communication.</li></ul>`}
  ]
});

COURSE.lessons.push({
  id: 'm5-2',
  mod: 5,
  title: 'Boehm\'s W5HH principle, scope, decomposition and project warning signs',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Barry Boehm's <b>W5HH principle</b> is seven questions whose answers form a complete outline of a project plan, for a tiny app or a huge system. This lesson teaches W5HH with full scenario answers (the way VIT asks it), then the product side (scope and problem decomposition), the process side (melding product and process), and the project side (Reel's ten warning signs, the 90-90 rule and the five-part commonsense approach).</p>

<h2>1. The W5HH principle</h2>
<div class="box def"><p class="t">Definition (Boehm 1996, Pressman 24.6)</p>
<p>Boehm wanted "an organizing principle that scales down to provide simple [project] plans for simple projects". He called it <b>W5HH</b> after the question words: <b>five W's</b> (Why, What, When, Who, Where) and <b>two H's</b> (How, How much). The answers define the key project characteristics and the resulting project plan, regardless of project size or complexity.</p></div>

<svg viewBox="0 0 640 330" class="fig" role="img" aria-label="W5HH wheel: seven questions around the project plan">
<circle cx="320" cy="165" r="58" class="s-acc f-acc" stroke-width="2.5"/>
<text x="320" y="160" text-anchor="middle" font-size="14" class="t-acc" font-weight="bold">Project</text>
<text x="320" y="178" text-anchor="middle" font-size="14" class="t-acc" font-weight="bold">plan</text>
<g stroke="currentColor" stroke-width="1.2"><line x1="320" y1="107" x2="320" y2="62"/><line x1="365" y1="129" x2="440" y2="90"/><line x1="378" y1="175" x2="460" y2="190"/><line x1="350" y1="215" x2="410" y2="268"/><line x1="290" y1="215" x2="230" y2="268"/><line x1="262" y1="175" x2="180" y2="190"/><line x1="275" y1="129" x2="200" y2="90"/></g>
<rect x="245" y="12" width="150" height="50" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="320" y="33" text-anchor="middle" font-size="13" class="t-blue" font-weight="bold">WHY</text><text x="320" y="51" text-anchor="middle" font-size="11" fill="currentColor">business reason</text>
<rect x="440" y="62" width="160" height="50" rx="8" class="s-teal f-teal" stroke-width="2"/>
<text x="520" y="83" text-anchor="middle" font-size="13" class="t-teal" font-weight="bold">WHAT</text><text x="520" y="101" text-anchor="middle" font-size="11" fill="currentColor">task set, scope</text>
<rect x="460" y="168" width="160" height="50" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="540" y="189" text-anchor="middle" font-size="13" class="t-green" font-weight="bold">WHEN</text><text x="540" y="207" text-anchor="middle" font-size="11" fill="currentColor">schedule, milestones</text>
<rect x="390" y="268" width="160" height="50" rx="8" class="s-amber f-amber" stroke-width="2"/>
<text x="470" y="289" text-anchor="middle" font-size="13" class="t-amber" font-weight="bold">WHO</text><text x="470" y="307" text-anchor="middle" font-size="11" fill="currentColor">roles, responsibility</text>
<rect x="90" y="268" width="160" height="50" rx="8" class="s-red f-red" stroke-width="2"/>
<text x="170" y="289" text-anchor="middle" font-size="13" class="t-red" font-weight="bold">WHERE</text><text x="170" y="307" text-anchor="middle" font-size="11" fill="currentColor">organisational location</text>
<rect x="20" y="168" width="160" height="50" rx="8" class="s-purple f-purple" stroke-width="2"/>
<text x="100" y="189" text-anchor="middle" font-size="13" class="t-purple" font-weight="bold">HOW</text><text x="100" y="207" text-anchor="middle" font-size="11" fill="currentColor">technical + managerial</text>
<rect x="40" y="62" width="160" height="50" rx="8" class="s-pink f-pink" stroke-width="2"/>
<text x="120" y="83" text-anchor="middle" font-size="13" class="t-pink" font-weight="bold">HOW MUCH</text><text x="120" y="101" text-anchor="middle" font-size="11" fill="currentColor">resources, estimates</text>
</svg>

<div class="tw"><table>
<tr><th>Question</th><th class="l">Pressman's wording</th><th class="l">Plan element it produces</th></tr>
<tr><td class="b"><b>Why</b> is the system being developed?</td><td class="l">All stakeholders assess the validity of the business reasons. Does the business purpose justify the expenditure of people, time and money?</td><td class="l">Business case, objectives</td></tr>
<tr><td class="b"><b>What</b> will be done?</td><td class="l">The task set required for the project is defined.</td><td class="l">Scope, functions, WBS</td></tr>
<tr><td class="g"><b>When</b> will it be done?</td><td class="l">The team establishes a schedule: when tasks are conducted and when milestones are reached.</td><td class="l">Schedule, Gantt chart, milestones</td></tr>
<tr><td class="y"><b>Who</b> is responsible for a function?</td><td class="l">The role and responsibility of each team member is defined.</td><td class="l">Roles, team structure</td></tr>
<tr><td class="r"><b>Where</b> are they located organisationally?</td><td class="l">Not all roles reside within the software team: customers, users and other stakeholders also have responsibilities.</td><td class="l">Stakeholder responsibilities</td></tr>
<tr><td class="p"><b>How</b> will the job be done technically and managerially?</td><td class="l">Once scope is established, a management and technical strategy is defined.</td><td class="l">Process model, architecture, tools</td></tr>
<tr><td class="p"><b>How much</b> of each resource is needed?</td><td class="l">Derived by developing estimates based on the answers to the earlier questions.</td><td class="l">Effort, cost, people, hardware</td></tr>
</table></div>
<div class="box warn"><p class="t">Common mistake</p><p>Students write "Where will the software be deployed?" for the Where question. In Boehm's principle <b>Where</b> means <b>where the people with responsibilities are located organisationally</b> (customer, users, other departments, vendors). Mentioning deployment sites as an extra is fine, but give the organisational meaning first. Also: "How much" is answered <b>last</b>, because estimates depend on the other answers.</p></div>

<div class="wex"><p class="lab">Worked example 1: W5HH for a Retail Inventory Management System</p>
<p class="q">A supermarket chain wants a Retail Inventory Management System (RIMS) for stock tracking, order management and sales monitoring across 40 stores. Apply the W5HH principle.</p>
<p class="sol">Solution</p>
<ol><li><b>Why</b>: frequent stock-outs and over-stocking cost sales and waste perishables; manual stock registers cannot be reconciled across 40 stores. Target: cut stock-outs by 30% and waste by 20%, justifying the investment.</li>
<li><b>What</b>: modules for product catalogue, stock tracking (barcode/RFID), purchase orders and supplier integration, point-of-sale sales feed, reorder alerts, reports and dashboards, user management.</li>
<li><b>When</b>: 9-month plan: requirements (month 1), design (2), increment 1 stock tracking (3-4), increment 2 ordering and suppliers (5-6), increment 3 reports (7), testing and pilot store (8), rollout (9). Milestones: SRS sign-off, design review, each increment demo, pilot go-live.</li>
<li><b>Who</b>: project manager; 2 analysts; 5 developers (backend, mobile scanner app, POS integration); 2 testers; DBA; store managers as product owners for acceptance.</li>
<li><b>Where</b>: development team at head office IT; store managers and staff in 40 stores (data entry, acceptance testing); suppliers (EDI/API data); the finance department (purchase approval); the hardware vendor (scanners).</li>
<li><b>How</b>: incremental model with 2-week iterations inside each increment; web plus mobile app, central cloud database; REST APIs for suppliers; reviews at each milestone; pilot then phased rollout.</li>
<li><b>How much</b>: about 60 person-months of effort (from FP or COCOMO estimates), 11 people, scanners for 40 stores, cloud hosting, training budget.</li></ol>
<p class="ans">Answer: seven labelled answers, each specific to the scenario, with "How much" last.</p></div>

<div class="wex"><p class="lab">Worked example 2: W5HH for a small project</p>
<p class="q">Show that W5HH "scales down": apply it to a two-week college fest registration web page built by two students.</p>
<p class="sol">Solution</p>
<ol><li>Why: paper forms are lost; the club wants online registration and payment before the fest.</li>
<li>What: registration form, event list, payment link, confirmation email, admin list export.</li>
<li>When: week 1 build, week 2 test and launch; launch 10 days before the fest.</li>
<li>Who: student A front end, student B back end and database.</li>
<li>Where: the club secretary approves events; the college IT cell hosts the site.</li>
<li>How: simple web framework, shared repository, daily 10-minute check-in.</li>
<li>How much: about 2 person-weeks each, free hosting, no extra hardware.</li></ol>
<p class="ans">Answer: the same seven questions give a one-page plan, which is exactly Boehm's point.</p></div>

<h2>2. The product: scope and problem decomposition</h2>
<div class="box def"><p class="t">Software scope</p><p>Scope is defined by answering: <b>Context</b> (how does the software fit into a larger system, product or business, and what constraints follow?), <b>Information objectives</b> (what customer-visible data objects are produced as output and required as input?), <b>Function and performance</b> (what functions transform input to output, and what performance characteristics apply?). Scope must be <b>unambiguous and understandable</b> at management and technical levels, and <b>bounded</b> (quantitative data such as number of users, response time are stated explicitly).</p></div>
<p><b>Problem decomposition</b> (partitioning or problem elaboration) is applied in two areas: the <b>functionality and content</b> to be delivered, and the <b>process</b> used to deliver it. A complex problem is divided into smaller, more manageable sub-problems (divide and conquer) so that each can be estimated and scheduled.</p>

<h2>3. The process: melding product and process</h2>
<p>Each product function is crossed with each framework activity, giving a matrix of work tasks. The team chooses a process model, then decides which tasks are needed in each cell.</p>
<svg viewBox="0 0 640 250" class="fig" role="img" aria-label="Melding matrix: product functions in rows, framework activities in columns, each cell a set of tasks">
<rect x="10" y="10" width="150" height="40" class="s-gray f-gray"/>
<text x="85" y="35" text-anchor="middle" font-size="12" fill="currentColor" font-weight="bold">Function \ Activity</text>
<g font-size="11" text-anchor="middle">
<rect x="160" y="10" width="94" height="40" class="s-blue f-blue"/><text x="207" y="35" class="t-blue">Communication</text>
<rect x="254" y="10" width="94" height="40" class="s-teal f-teal"/><text x="301" y="35" class="t-teal">Planning</text>
<rect x="348" y="10" width="94" height="40" class="s-green f-green"/><text x="395" y="35" class="t-green">Modelling</text>
<rect x="442" y="10" width="94" height="40" class="s-amber f-amber"/><text x="489" y="35" class="t-amber">Construction</text>
<rect x="536" y="10" width="94" height="40" class="s-purple f-purple"/><text x="583" y="35" class="t-purple">Deployment</text>
</g>
<g font-size="12" fill="currentColor">
<rect x="10" y="50" width="150" height="45" class="s-gray f-bg"/><text x="20" y="77">Stock tracking</text>
<rect x="10" y="95" width="150" height="45" class="s-gray f-bg"/><text x="20" y="122">Purchase orders</text>
<rect x="10" y="140" width="150" height="45" class="s-gray f-bg"/><text x="20" y="167">Sales monitoring</text>
<rect x="10" y="185" width="150" height="45" class="s-gray f-bg"/><text x="20" y="212">Reports</text>
</g>
<g class="s-gray" fill="none">
<rect x="160" y="50" width="470" height="180"/>
<line x1="254" y1="50" x2="254" y2="230"/><line x1="348" y1="50" x2="348" y2="230"/><line x1="442" y1="50" x2="442" y2="230"/><line x1="536" y1="50" x2="536" y2="230"/>
<line x1="160" y1="95" x2="630" y2="95"/><line x1="160" y1="140" x2="630" y2="140"/><line x1="160" y1="185" x2="630" y2="185"/>
</g>
<rect x="352" y="99" width="86" height="37" rx="4" class="s-red f-red" stroke-width="2"/>
<text x="395" y="115" text-anchor="middle" font-size="10" class="t-red">task set for</text>
<text x="395" y="129" text-anchor="middle" font-size="10" class="t-red">"model orders"</text>
<text x="320" y="246" text-anchor="middle" font-size="11" class="t-mute">every cell holds the work tasks for one function in one framework activity</text>
</svg>
<p><b>Process decomposition</b>: a small, simple project may do the communication activity with 5 tasks (develop a list of clarification issues, meet stakeholders, jointly develop a statement of scope, review it, modify it). A complex project needs about 10 tasks (review the request, plan a facilitated meeting, research, prepare a working document, conduct the meeting, jointly develop mini-specs or use cases, review them, assemble a scoping document, review it with all concerned, modify it). Same framework activity, twice the work tasks.</p>

<h2>4. The project: warning signs and the commonsense approach</h2>
<div class="tw"><table>
<tr><th>#</th><th class="l">Reel's 10 signs that a project is in jeopardy</th></tr>
<tr><td class="r">1</td><td class="l">Software people don't understand their customer's needs</td></tr>
<tr><td class="r">2</td><td class="l">The product scope is poorly defined</td></tr>
<tr><td class="r">3</td><td class="l">Changes are managed poorly</td></tr>
<tr><td class="r">4</td><td class="l">The chosen technology changes</td></tr>
<tr><td class="r">5</td><td class="l">Business needs change (or are ill defined)</td></tr>
<tr><td class="r">6</td><td class="l">Deadlines are unrealistic</td></tr>
<tr><td class="r">7</td><td class="l">Users are resistant</td></tr>
<tr><td class="r">8</td><td class="l">Sponsorship is lost (or was never properly obtained)</td></tr>
<tr><td class="r">9</td><td class="l">The project team lacks people with appropriate skills</td></tr>
<tr><td class="r">10</td><td class="l">Managers and practitioners avoid best practices and lessons learned</td></tr>
</table></div>
<div class="box note"><p class="t">The 90-90 rule</p><p>"The first 90 percent of a system absorbs 90 percent of the allotted effort and time. The last 10 percent takes another 90 percent." In other words a project that looks almost finished can still need nearly as much time again; its seeds are the ten signs above.</p></div>
<div class="cards">
<div class="card2 blue"><b>1. Start on the right foot</b>Understand the problem; set realistic objectives and expectations; build the right team and give it autonomy, authority and technology.</div>
<div class="card2 green"><b>2. Maintain momentum</b>Incentives to keep turnover minimal; emphasise quality in every task; senior management stays out of the team's way.</div>
<div class="card2 teal"><b>3. Track progress</b>Track work products as they are produced and approved through technical reviews; collect process and project measures.</div>
<div class="card2 amber"><b>4. Make smart decisions</b>"Keep it simple": use COTS and reuse, avoid custom interfaces, avoid obvious risks, allocate extra time to risky tasks.</div>
<div class="card2 purple"><b>5. Conduct a postmortem</b>Compare planned and actual schedules, analyse metrics, get feedback, write down lessons learned.</div>
</div>
<p><b>Critical practices</b> (Airlie Council): metric-based project management, empirical cost and schedule estimation, earned value tracking, defect tracking against quality targets, and people-aware management.</p>

<div class="wex"><p class="lab">Worked example 3: spotting warning signs</p>
<p class="q">A food-delivery app project: the client keeps adding features by phone with no record; the team switched from Flutter to React Native in month 3; the client's sponsor has moved to another company; the launch date was fixed before requirements were known. Which of Reel's signs apply and what should the manager do?</p>
<p class="sol">Solution</p>
<ol><li>Features added by phone with no record: sign 3 (changes managed poorly) and sign 2 (scope poorly defined). Remedy: formal change control, a change log, impact analysis before accepting changes.</li>
<li>Framework switch: sign 4 (chosen technology changes). Remedy: freeze the technology after an early spike/prototype.</li>
<li>Sponsor left: sign 8 (sponsorship lost). Remedy: find and brief a new sponsor at once.</li>
<li>Date fixed before requirements: sign 6 (unrealistic deadline). Remedy: re-estimate and renegotiate, or deliver incrementally with the most important features first.</li></ol>
<p class="ans">Answer: signs 2, 3, 4, 6 and 8; apply the commonsense approach (start right, track progress, smart decisions).</p></div>

<div class="wex"><p class="lab">Worked example 4: making a scope statement bounded</p>
<p class="q">Rewrite "The system should handle many users quickly and store lots of data" as a bounded scope statement for an online exam system.</p>
<p class="sol">Solution</p>
<ol><li>Identify the vague words: "many", "quickly", "lots".</li>
<li>Bound each with a number from the stakeholders: 5,000 concurrent students; page response within 2 s for 95% of requests; 3 years of results for 20,000 students.</li>
<li>Bounded statement: "The OES shall support 5,000 concurrent candidates, respond within 2 seconds for 95% of requests, and retain results of up to 20,000 students for 3 years."</li></ol>
<p class="ans">Answer: a scope statement with explicit quantities, which can now be estimated.</p></div>

<div class="box tip"><p class="t">Exam tip: how to score 10/10 on a W5HH question</p><p>Give the one-line definition with Boehm's name, then a <b>table of seven rows</b> (question, meaning, answer for the scenario). Make every answer specific (names of modules, months, roles, numbers). End with one line: "the answers form the project plan; How much is derived from the estimates." That is usually 1 + 7 + 2 marks.</p></div>

<div class="reveal"><button type="button" class="btn">Try it: W5HH for an online exam system</button><div hidden>
<p><b>Why</b>: university must conduct exams remotely, securely and at scale. <b>What</b>: login, exam scheduling, question bank, timed attempt, auto-submit, auto-grading, results. <b>When</b>: 6 months, pilot before mid-term exams. <b>Who</b>: PM, 4 developers, 2 testers, security expert, exam cell as product owner. <b>Where</b>: university IT (hosting), exam cell (question papers), faculty (grading descriptive answers), students (users), proctoring vendor. <b>How</b>: incremental agile process, web app with load-balanced servers, security reviews, load testing with 10,000 virtual users. <b>How much</b>: about 30 person-months, cloud servers for peak load, licence for proctoring tool.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">W5HH stands for</div><div class="bk">Why, What, When, Who, Where, How, How much (Boehm).</div></div>
<div class="flip"><div class="fr">"Where" in W5HH means</div><div class="bk">Where the people with responsibilities are located organisationally (customers, users, other stakeholders).</div></div>
<div class="flip"><div class="fr">Which W5HH question is answered last?</div><div class="bk">How much: it comes from estimates based on the other answers.</div></div>
<div class="flip"><div class="fr">Three parts of scope</div><div class="bk">Context; information objectives; function and performance. Must be bounded.</div></div>
<div class="flip"><div class="fr">90-90 rule</div><div class="bk">First 90% takes 90% of the time; the last 10% takes another 90%.</div></div>
<div class="flip"><div class="fr">Reel's 5-part approach</div><div class="bk">Start on the right foot; maintain momentum; track progress; make smart decisions; conduct a postmortem.</div></div>
<div class="flip"><div class="fr">Melding product and process</div><div class="bk">Matrix of product functions (rows) by framework activities (columns); each cell holds a task set.</div></div>
<div class="flip"><div class="fr">Two of Reel's warning signs</div><div class="bk">e.g. poorly defined scope; unrealistic deadlines (also: poor change management, lost sponsorship, resistant users...).</div></div>
</div>
`,
  quiz: [
    {q: 'W5HH was proposed by', o: ['Barry Boehm', 'Fred Brooks', 'Watts Humphrey', 'Roger Pressman'], a: 0, w: 'Boehm (1996) proposed it as an organising principle that scales down to simple plans for simple projects.'},
    {q: 'How many questions make up W5HH?', o: ['5', '6', '7', '8'], a: 2, w: 'Five W\'s (why, what, when, who, where) and two H\'s (how, how much) = 7.'},
    {q: '"Does the business purpose justify the expenditure of people, time and money?" belongs to', o: ['What', 'Why', 'How much', 'Who'], a: 1, w: 'Why is the system being developed: all stakeholders assess the validity of the business reasons.'},
    {q: 'In W5HH, "Where are they located?" refers to', o: ['the server location', 'the organisational location of people with responsibilities (customers, users, other stakeholders)', 'the city of the company', 'the code repository'], a: 1, w: 'Not all roles and responsibilities reside within the software team; customers and users also have responsibilities.'},
    {q: 'Which W5HH question is answered by developing estimates?', o: ['When', 'How', 'How much', 'What'], a: 2, w: 'How much of each resource is needed is derived from estimates based on the answers to the earlier questions.'},
    {q: 'Defining the task set required for the project answers', o: ['What will be done?', 'Who is responsible?', 'Why?', 'Where?'], a: 0, w: 'What will be done: the task set is defined.'},
    {q: 'Which is NOT one of Reel\'s ten warning signs?', o: ['Deadlines are unrealistic', 'Users are resistant', 'The team holds daily stand-ups', 'Sponsorship is lost'], a: 2, w: 'Stand-ups are good practice; the other three are warning signs.'},
    {q: 'The 90-90 rule says', o: ['90% of defects are in 10% of modules', 'the first 90% of a system takes 90% of the time, and the last 10% takes another 90%', '90% of users use 10% of features', 'testing takes 90% of effort'], a: 1, w: 'It describes how "almost finished" projects drag on; Pareto-type statements are different rules.'},
    {q: 'Software scope must be', o: ['vague so it can change', 'bounded with quantitative data where possible', 'written only in code', 'decided after coding'], a: 1, w: 'Scope must be unambiguous, understandable and bounded (e.g. number of users, response time).'},
    {q: 'In the melding of product and process, the rows and columns of the matrix are', o: ['risks and probabilities', 'product functions and framework activities', 'people and tasks', 'tests and modules'], a: 1, w: 'Each function is crossed with each framework activity; each cell holds the work tasks.'},
    {q: 'Which is part of Reel\'s five-part commonsense approach?', o: ['Avoid all reviews', 'Conduct a postmortem analysis', 'Add people when late', 'Skip tracking to save time'], a: 1, w: 'The five parts: start on the right foot, maintain momentum, track progress, make smart decisions, conduct a postmortem.'},
    {q: 'Spot the error: "In W5HH, How much is decided first so the team knows its budget, then the other questions are answered."', o: ['Correct', 'Wrong: How much is derived last from estimates that depend on the other answers', 'Wrong: How much is not part of W5HH', 'Wrong: Why is answered last'], a: 1, w: 'Pressman: How much is derived by developing estimates based on answers to earlier questions.'},
    {q: '"Make smart decisions" in Reel\'s approach includes', o: ['always building custom interfaces', 'using COTS and reusable components, avoiding obvious risks and allowing extra time for risky tasks', 'never using existing software', 'cutting testing time'], a: 1, w: 'Keep it simple: reuse, standard interfaces, avoid obvious risks, extra time for complex tasks.'}
  ],
  exam: [
    {q: 'Explain Boehm\'s W5HH principle. Apply it to a Retail Inventory Management System (RIMS) for a supermarket chain that wants stock tracking, order management and sales monitoring.', m: 10, ans: String.raw`<p><b>Definition (2 marks).</b> Boehm's W5HH principle is an organising principle for project planning that scales from small to large projects. Its seven questions (Why, What, When, Who, Where, How, How much) define the key project characteristics, and their answers form the project plan.</p>
<p><b>Application to RIMS (7 marks, one per question):</b></p>
<div class="tw"><table><tr><th>Question</th><th class="l">RIMS answer</th></tr>
<tr><td>Why is it being developed?</td><td class="l">Manual registers cause stock-outs, over-stocking and waste across stores; RIMS gives real-time stock visibility and automatic reordering, justifying the cost.</td></tr>
<tr><td>What will be done?</td><td class="l">Product catalogue, barcode/RFID stock tracking, purchase orders with supplier integration, POS sales feed, reorder alerts, reports, user roles.</td></tr>
<tr><td>When will it be done?</td><td class="l">About 9 months: SRS (M1), design (M2), increments for tracking, ordering, reports (M3-M7), pilot store (M8), rollout (M9); milestone reviews after each.</td></tr>
<tr><td>Who is responsible?</td><td class="l">PM, analysts, developers (backend, mobile, POS integration), testers, DBA; store managers as product owners.</td></tr>
<tr><td>Where are they located?</td><td class="l">IT team at head office; store staff in each branch; suppliers (external systems); finance for approvals; hardware vendor.</td></tr>
<tr><td>How will it be done?</td><td class="l">Incremental process with short iterations; cloud database, web dashboard, mobile scanner app, supplier APIs; reviews and testing each increment; pilot then phased changeover.</td></tr>
<tr><td>How much is needed?</td><td class="l">Effort from FP/COCOMO estimates (e.g. about 60 person-months, 10-11 people), scanners for every store, cloud hosting, training budget.</td></tr></table></div>
<p><b>Conclusion (1 mark):</b> the seven answers give objectives, scope, schedule, responsibilities, stakeholder roles, strategy and resources: a complete plan outline.</p>`},
    {q: 'List the signs that indicate an information systems project is in jeopardy. What is the 90-90 rule?', m: 5, ans: String.raw`<p><b>Reel's ten signs (4 marks):</b> (1) software people don't understand the customer's needs; (2) product scope is poorly defined; (3) changes are managed poorly; (4) the chosen technology changes; (5) business needs change or are ill defined; (6) deadlines are unrealistic; (7) users are resistant; (8) sponsorship is lost or never obtained; (9) the team lacks people with the right skills; (10) managers and practitioners avoid best practices and lessons learned.</p>
<p><b>90-90 rule (1 mark):</b> the first 90% of a system absorbs 90% of the allotted effort and time; the last 10% takes another 90%. The warning signs above are the seeds of this overrun.</p>`},
    {q: 'Describe Reel\'s five-part commonsense approach to software projects.', m: 5, ans: String.raw`<ol><li><b>Start on the right foot</b>: work hard to understand the problem; set realistic objectives and expectations; build the right team and give it autonomy, authority and technology.</li>
<li><b>Maintain momentum</b>: give incentives to keep turnover minimal; emphasise quality in every task; senior management stays out of the team's way (minimal bureaucracy).</li>
<li><b>Track progress</b>: track work products (models, code, test cases) as they are produced and approved through technical reviews; collect process and project measures and compare with organisational averages.</li>
<li><b>Make smart decisions</b>: keep it simple: use COTS or existing components and patterns, avoid custom interfaces, avoid obvious risks, allocate more time than you think to complex or risky tasks.</li>
<li><b>Conduct a postmortem analysis</b>: compare planned and actual schedules, analyse metrics, get feedback from team and customers, record lessons learned in writing.</li></ol>
<p>(1 mark each.)</p>`},
    {q: 'What is software scope? Explain problem decomposition and how product and process are melded during project planning, with a diagram.', m: 10, ans: String.raw`<p><b>Scope (3 marks):</b> scope describes the functions and features to be delivered to end users, the data that is input and output, the content presented, and the performance, constraints, interfaces and reliability that bound the system. It is defined by answering: context (how the software fits into a larger system and what constraints result), information objectives (customer-visible inputs and outputs), function and performance. It must be unambiguous and bounded quantitatively.</p>
<p><b>Problem decomposition (3 marks):</b> partitioning a complex problem into smaller, manageable sub-problems (divide and conquer), applied to (i) the functionality and content to be delivered and (ii) the process used to deliver it. Each piece can then be estimated and scheduled. Example: RIMS decomposed into stock tracking, purchase orders, sales monitoring and reports.</p>
<p><b>Melding product and process (4 marks):</b> draw a matrix with product functions as rows and framework activities (communication, planning, modelling, construction, deployment) as columns. Each cell holds the work tasks needed for that function in that activity. The team selects a process model, then refines the task set in each cell according to project size: a small project may do communication in 5 tasks, a large one in about 10 (facilitated meetings, mini-specs or use cases, scoping document reviews).</p>`},
    {q: 'A small mobile app is being built by a team of three in six weeks. Show that W5HH scales down by producing a one-page plan for it.', m: 5, ans: String.raw`<p>Example: a canteen pre-order app.</p>
<ul><li><b>Why</b>: long queues at lunch; pre-orders cut waiting time and food waste.</li>
<li><b>What</b>: menu display, order and pay, order-ready notification, canteen dashboard.</li>
<li><b>When</b>: week 1 requirements and design, weeks 2-4 build, week 5 test, week 6 launch.</li>
<li><b>Who</b>: member 1 app UI, member 2 backend and payments, member 3 testing and canteen dashboard.</li>
<li><b>Where</b>: canteen manager (menu, acceptance), college IT (hosting), students (users).</li>
<li><b>How</b>: agile with weekly sprints, cross-platform framework, shared repository, weekly demo to canteen manager.</li>
<li><b>How much</b>: about 18 person-weeks, free-tier cloud hosting, payment gateway fees.</li></ul>
<p>Seven short answers make a complete plan; this is what "scales down" means.</p>`},
    {q: 'A college ERP project shows these symptoms: requirements change every week by phone, the student-affairs dean who sponsored it has retired, and testers say they cannot test because no one knows what the system must do. Identify the warning signs and propose corrective actions using Reel\'s approach.', m: 10, ans: String.raw`<p><b>Signs identified (4 marks):</b> changes managed poorly (sign 3); business needs ill defined and changing (sign 5); scope poorly defined (sign 2); sponsorship lost (sign 8); team does not understand customer needs (sign 1).</p>
<p><b>Corrective actions (6 marks):</b></p>
<ol><li><b>Start on the right foot again</b>: run facilitated requirement workshops; produce a bounded scope document and SRS; get it signed off.</li>
<li><b>Change control</b>: all changes through written change requests, impact analysis and a change control board; no changes by phone.</li>
<li><b>Restore sponsorship</b>: identify the new dean or registrar as sponsor; brief them on business value and progress.</li>
<li><b>Track progress</b>: milestone reviews of work products; testers derive test cases from the signed SRS.</li>
<li><b>Smart decisions</b>: deliver the ERP in increments (admissions first, then fees, then exams) to show value early; reuse an existing ERP module where possible.</li>
<li><b>Postmortem</b> at each increment to record lessons.</li></ol>`}
  ]
});

COURSE.lessons.push({
  id: 'm5-3',
  mod: 5,
  title: 'Project scheduling: principles, WBS, task networks and time-line (Gantt) charts',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Scheduling distributes the estimated effort over the planned duration by allocating it to specific tasks. Your class slides teach three tools: the <b>work breakdown structure</b> (WBS), the <b>Gantt (time-line) chart</b> and the <b>PERT chart</b> (next lesson). This lesson covers why projects are late, Pressman's seven scheduling principles, the people-effort relationship (Brooks, the PNR curve), the 40-20-40 rule, WBS, task networks, Gantt charts and tracking with earned value.</p>

<h2>1. Why software is delivered late</h2>
<div class="cards">
<div class="card2 red"><b>Unrealistic deadline</b>set by someone outside the team and forced on it</div>
<div class="card2 amber"><b>Changing requirements</b>not reflected in schedule changes</div>
<div class="card2 amber"><b>Honest underestimate</b>of effort or resources</div>
<div class="card2 purple"><b>Risks not considered</b>predictable or unpredictable</div>
<div class="card2 blue"><b>Technical or human difficulties</b>that could not be foreseen</div>
<div class="card2 teal"><b>Miscommunication</b>among project staff</div>
<div class="card2 pink"><b>No recognition</b>that the project is falling behind, and no corrective action</div>
</div>
<p>Brooks, asked how projects fall behind: <b>"One day at a time."</b> The manager's job is to define all tasks, build a network of their dependencies, find the <b>critical</b> tasks and track them so delay is noticed one day at a time. Early in planning a <b>macroscopic schedule</b> (major framework activities and functions) is drawn; it is later refined into a <b>detailed schedule</b> of specific tasks.</p>
<div class="box tip"><p class="t">Facing an impossible deadline (Pressman's advice)</p><p>(1) Do a detailed estimate from historical data. (2) Use an <b>incremental</b> strategy that delivers critical functions by the deadline and the rest later. (3) Meet the customer, explain with the estimate why the date is unrealistic and what improvement it would require, and offer options: more budget and people, incremental delivery, or a later date. Never just "try our best" and fail.</p></div>

<h2>2. Seven basic principles of scheduling</h2>
<div class="tw"><table>
<tr><th>Principle</th><th class="l">Meaning</th></tr>
<tr><td class="b">Compartmentalization</td><td class="l">Divide the project into manageable activities and tasks (refine product and process).</td></tr>
<tr><td class="b">Interdependency</td><td class="l">Find which tasks must be sequential and which can run in parallel.</td></tr>
<tr><td class="g">Time allocation</td><td class="l">Give each task work units (person-days) and a start and finish date.</td></tr>
<tr><td class="g">Effort validation</td><td class="l">Never schedule more people at a time than the team has.</td></tr>
<tr><td class="y">Defined responsibilities</td><td class="l">Every task is assigned to a specific team member.</td></tr>
<tr><td class="y">Defined outcomes</td><td class="l">Every task has an outcome, normally a work product.</td></tr>
<tr><td class="p">Defined milestones</td><td class="l">Tasks are tied to milestones; a milestone is reached when work products have been <b>reviewed for quality and approved</b>.</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1: effort validation (Pressman's example)</p>
<p class="q">A project has 3 software engineers. On one day the schedule shows 7 concurrent tasks, each needing 0.5 person-days. Is the schedule valid?</p>
<p class="sol">Solution</p>
<ol><li>Effort available per day: 3 engineers x 1 person-day = 3 person-days.</li>
<li>Effort scheduled that day: $7 \times 0.5 = 3.5$ person-days.</li>
<li>$3.5 &gt; 3$: more effort is allocated than there are people.</li></ol>
<p class="ans">Answer: invalid; move at least one task (0.5 person-days) to another day or add a person.</p></div>

<h2>3. People and effort</h2>
<p>The myth: "if we fall behind, we can always add more programmers". New people must learn the system from the people doing the work, and communication paths increase (lesson 5.1), so the schedule slips further (Brooks' law). Schedules are <b>elastic</b> only to a point.</p>
<div class="box formula"><p class="t">Putnam-Norden-Rayleigh (PNR) curve</p>
<p>If effort $E_d$ gives a nominal delivery time $t_d$, then delivering in a different time $t_a$ needs about</p>
$$E_a = E_d \left(\frac{t_d}{t_a}\right)^4$$
<p>The project cannot be compressed much beyond $t_{min} = 0.75\,t_d$ (the "impossible region"). The least-cost delivery time is about $t_o = 2\,t_d$. Putnam's software equation gives the same fourth power: $E = \dfrac{L^3}{P^3 t^4}$.</p></div>
<svg viewBox="0 0 560 250" class="fig" role="img" aria-label="PNR curve: effort falls steeply as delivery time increases; impossible region left of 0.75 td">
<rect x="60" y="20" width="75" height="190" class="f-red"/>
<text x="97" y="40" text-anchor="middle" font-size="11" class="t-red">impossible</text>
<text x="97" y="54" text-anchor="middle" font-size="11" class="t-red">region</text>
<line x1="60" y1="210" x2="540" y2="210" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="210" x2="60" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="300" y="240" text-anchor="middle" font-size="12" fill="currentColor">development time</text>
<text x="22" y="115" font-size="12" fill="currentColor" transform="rotate(-90 22 115)" text-anchor="middle">effort / cost</text>
<path d="M140,25 C170,120 200,160 250,175 C320,192 420,198 530,200" class="s-purple" fill="none" stroke-width="3"/>
<line x1="135" y1="210" x2="135" y2="20" class="s-red" stroke-dasharray="4 3"/>
<line x1="230" y1="210" x2="230" y2="168" class="s-blue" stroke-dasharray="4 3"/>
<line x1="420" y1="210" x2="420" y2="197" class="s-green" stroke-dasharray="4 3"/>
<text x="135" y="225" text-anchor="middle" font-size="11" class="t-red">0.75 td</text>
<text x="230" y="225" text-anchor="middle" font-size="11" class="t-blue">td</text>
<text x="420" y="225" text-anchor="middle" font-size="11" class="t-green">to = 2 td</text>
<circle cx="230" cy="168" r="5" class="d-blue"/><text x="240" y="160" font-size="11" class="t-blue">Ed (nominal)</text>
<circle cx="420" cy="197" r="5" class="d-green"/><text x="420" y="188" font-size="11" class="t-green" text-anchor="middle">least cost</text>
</svg>

<div class="wex"><p class="lab">Worked example 2: compressing a schedule</p>
<p class="q">A project is estimated at 50 person-months with a nominal delivery of 10 months. Marketing wants it in 8 months. Estimate the effort, and say whether 7 months is possible.</p>
<p class="sol">Solution</p>
<ol><li>$E_a = 50 \times (10/8)^4 = 50 \times 1.25^4 = 50 \times 2.441 = 122.1$ person-months.</li>
<li>So a 20% shorter schedule needs about 2.4 times the effort.</li>
<li>$t_{min} = 0.75 \times 10 = 7.5$ months; 7 months lies in the impossible region.</li></ol>
<p class="ans">Answer: about 122 person-months for 8 months; 7 months is not feasible (below 7.5 months).</p></div>

<h3>Effort distribution: the 40-20-40 rule</h3>
<svg viewBox="0 0 600 90" class="fig" role="img" aria-label="40-20-40 bar: 40 percent analysis and design, 20 percent coding, 40 percent testing">
<rect x="20" y="20" width="224" height="40" class="s-blue f-blue" stroke-width="2"/><text x="132" y="45" text-anchor="middle" font-size="13" class="t-blue">40% analysis + design</text>
<rect x="244" y="20" width="112" height="40" class="s-amber f-amber" stroke-width="2"/><text x="300" y="45" text-anchor="middle" font-size="13" class="t-amber">20% coding</text>
<rect x="356" y="20" width="224" height="40" class="s-green f-green" stroke-width="2"/><text x="468" y="45" text-anchor="middle" font-size="13" class="t-green">40% testing + debugging</text>
<text x="300" y="82" text-anchor="middle" font-size="11" class="t-mute">a guideline only: planning 2-3%, requirements 10-25%, design 20-25%, coding 15-20%, testing 30-40%</text>
</svg>

<div class="wex"><p class="lab">Worked example 3: applying 40-20-40</p>
<p class="q">A project is estimated at 60 person-months. Distribute the effort by the 40-20-40 rule. If the team has 5 people, how long would coding take?</p>
<p class="sol">Solution</p>
<ol><li>Front end (analysis and design): $0.40 \times 60 = 24$ person-months.</li>
<li>Coding: $0.20 \times 60 = 12$ person-months.</li>
<li>Testing: $0.40 \times 60 = 24$ person-months.</li>
<li>Coding with 5 people: $12 / 5 = 2.4$ months.</li></ol>
<p class="ans">Answer: 24, 12 and 24 person-months; coding about 2.4 months for 5 people.</p></div>

<h2>4. Work Breakdown Structure (from your slides)</h2>
<div class="box def"><p class="t">Definition</p><p>A <b>WBS</b> divides a large, complex project into simpler, manageable and independent tasks. The <b>root</b> of the tree is labelled with the <b>project name</b>; each node is recursively decomposed into sub-activities until, at the leaf level, activities are <b>undividable and independent</b> (typically under two weeks of work).</p>
<p><b>Steps:</b> (1) identify the major activities; (2) identify the sub-activities of each; (3) repeat until undividable, simple, independent activities remain.</p>
<p><b>Uses:</b> precise cost estimation of each activity, precise time estimation, easier project management, and better project organisation by top management.</p></div>
<svg viewBox="0 0 660 250" class="fig" role="img" aria-label="Work breakdown structure tree for a retail inventory management system">
<rect x="250" y="10" width="160" height="36" rx="6" class="s-acc f-acc" stroke-width="2"/><text x="330" y="33" text-anchor="middle" font-size="13" class="t-acc" font-weight="bold">RIMS project</text>
<g stroke="currentColor" fill="none"><path d="M330,46 V66 M70,66 H590 M70,66 V80 M200,66 V80 M330,66 V80 M460,66 V80 M590,66 V80"/></g>
<g font-size="11" text-anchor="middle">
<rect x="10" y="80" width="120" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="70" y="101" class="t-blue">1 Requirements</text>
<rect x="140" y="80" width="120" height="34" rx="5" class="s-teal f-teal" stroke-width="2"/><text x="200" y="101" class="t-teal">2 Design</text>
<rect x="270" y="80" width="120" height="34" rx="5" class="s-green f-green" stroke-width="2"/><text x="330" y="101" class="t-green">3 Construction</text>
<rect x="400" y="80" width="120" height="34" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="460" y="101" class="t-amber">4 Testing</text>
<rect x="530" y="80" width="120" height="34" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="590" y="101" class="t-purple">5 Deployment</text>
</g>
<g stroke="currentColor" fill="none"><path d="M330,114 V130 M270,130 H390 M270,130 V140 M390,130 V140 M330,130 V190"/><path d="M590,114 V140"/><path d="M70,114 V140"/></g>
<g font-size="10" text-anchor="middle" fill="currentColor">
<rect x="10" y="140" width="120" height="28" rx="4" class="s-blue f-bg"/><text x="70" y="158">1.1 Interview stores</text>
<rect x="10" y="174" width="120" height="28" rx="4" class="s-blue f-bg"/><text x="70" y="192">1.2 Write SRS</text>
<rect x="215" y="140" width="110" height="28" rx="4" class="s-green f-bg"/><text x="270" y="158">3.1 Stock module</text>
<rect x="335" y="140" width="110" height="28" rx="4" class="s-green f-bg"/><text x="390" y="158">3.2 Order module</text>
<rect x="275" y="190" width="110" height="28" rx="4" class="s-green f-bg"/><text x="330" y="208">3.3 POS interface</text>
<rect x="530" y="140" width="120" height="28" rx="4" class="s-purple f-bg"/><text x="590" y="158">5.1 Data migration</text>
<rect x="530" y="174" width="120" height="28" rx="4" class="s-purple f-bg"/><text x="590" y="192">5.2 Staff training</text>
</g>
<path d="M70,168 V174 M590,168 V174" stroke="currentColor"/>
<text x="330" y="242" text-anchor="middle" font-size="11" class="t-mute">leaves = undividable, independent work packages (each under about two weeks)</text>
</svg>

<h2>5. Task network</h2>
<p>A <b>task (activity) network</b> is a graphic representation of the task flow: tasks and their dependencies, including parallel tasks. It is the input to automated scheduling tools and is used to find the <b>critical path</b>: the tasks that must finish on time for the whole project to finish on time. PERT and CPM (next lesson) work on this network.</p>

<h2>6. Time-line (Gantt) charts</h2>
<div class="box def"><p class="t">Gantt chart (slides)</p><p>A Gantt chart manages the timelines of the project. Tasks are arranged (usually in date order) on the <b>vertical axis</b> and time on the <b>horizontal axis</b>; each task is a horizontal bar from its start to its finish date, so tasks carried out simultaneously are clearly visible. Pressman calls it a <b>time-line chart</b>; it can be drawn for the whole project or separately for each function or person.</p>
<p><b>Components (slides):</b> task list, timeline, dateline (today), bars, milestones, dependencies, progress, resource assigned.</p></div>
<div class="tw"><table>
<tr><th>Task</th><th>Duration (weeks)</th><th>Depends on</th><th>Start (end of week)</th><th>Finish</th></tr>
<tr><td class="l">T1 Requirements</td><td>2</td><td>-</td><td>0</td><td>2</td></tr>
<tr><td class="l">T2 Design</td><td>3</td><td>T1</td><td>2</td><td>5</td></tr>
<tr><td class="l">T3 Database</td><td>2</td><td>T2</td><td>5</td><td>7</td></tr>
<tr><td class="l">T4 Stock module</td><td>4</td><td>T2</td><td>5</td><td>9</td></tr>
<tr><td class="l">T5 Order module</td><td>3</td><td>T3</td><td>7</td><td>10</td></tr>
<tr><td class="l">T6 Testing</td><td>2</td><td>T4, T5</td><td>10</td><td>12</td></tr>
<tr><td class="l">T7 Deployment</td><td>1</td><td>T6</td><td>12</td><td>13</td></tr>
</table></div>
<svg viewBox="0 0 700 330" class="fig" role="img" aria-label="Gantt chart of seven tasks over 13 weeks with critical tasks in red, slack for the stock module, milestones and a today line">
<defs><marker id="m5a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<g font-size="10" text-anchor="middle" fill="currentColor">
<text x="150" y="22">0</text><text x="230" y="22">2</text><text x="310" y="22">4</text><text x="390" y="22">6</text><text x="470" y="22">8</text><text x="550" y="22">10</text><text x="630" y="22">12</text><text x="670" y="22">13</text>
</g>
<g class="s-gray" stroke-dasharray="2 4"><line x1="150" y1="28" x2="150" y2="280"/><line x1="230" y1="28" x2="230" y2="280"/><line x1="310" y1="28" x2="310" y2="280"/><line x1="390" y1="28" x2="390" y2="280"/><line x1="470" y1="28" x2="470" y2="280"/><line x1="550" y1="28" x2="550" y2="280"/><line x1="630" y1="28" x2="630" y2="280"/></g>
<g font-size="11" fill="currentColor"><text x="8" y="50">T1 Requirements</text><text x="8" y="84">T2 Design</text><text x="8" y="118">T3 Database</text><text x="8" y="152">T4 Stock module</text><text x="8" y="186">T5 Order module</text><text x="8" y="220">T6 Testing</text><text x="8" y="254">T7 Deployment</text></g>
<rect x="150" y="36" width="80" height="20" rx="3" class="s-red f-red" stroke-width="2"/>
<rect x="150" y="36" width="80" height="20" rx="3" class="d-red" opacity="0.55"/>
<rect x="230" y="70" width="120" height="20" rx="3" class="s-red f-red" stroke-width="2"/>
<rect x="230" y="70" width="120" height="20" rx="3" class="d-red" opacity="0.55"/>
<rect x="350" y="104" width="80" height="20" rx="3" class="s-red f-red" stroke-width="2"/>
<rect x="350" y="104" width="40" height="20" rx="3" class="d-red" opacity="0.55"/>
<rect x="350" y="138" width="160" height="20" rx="3" class="s-blue f-blue" stroke-width="2"/>
<rect x="350" y="138" width="40" height="20" rx="3" class="d-blue" opacity="0.55"/>
<rect x="510" y="138" width="40" height="20" rx="3" class="s-blue" fill="none" stroke-dasharray="4 3"/>
<text x="530" y="152" text-anchor="middle" font-size="9" class="t-blue">slack</text>
<rect x="430" y="172" width="120" height="20" rx="3" class="s-red f-red" stroke-width="2"/>
<rect x="550" y="206" width="80" height="20" rx="3" class="s-red f-red" stroke-width="2"/>
<rect x="630" y="240" width="40" height="20" rx="3" class="s-red f-red" stroke-width="2"/>
<path d="M230,56 V80" stroke="currentColor" fill="none" marker-end="url(#m5a3)"/>
<path d="M350,90 V114" stroke="currentColor" fill="none" marker-end="url(#m5a3)"/>
<path d="M430,124 V180" stroke="currentColor" fill="none" marker-end="url(#m5a3)"/>
<path d="M550,192 V214" stroke="currentColor" fill="none" marker-end="url(#m5a3)"/>
<path d="M630,226 V248" stroke="currentColor" fill="none" marker-end="url(#m5a3)"/>
<polygon points="350,290 358,298 350,306 342,298" class="d-purple"/><text x="350" y="320" text-anchor="middle" font-size="10" class="t-purple">design review</text>
<polygon points="670,290 678,298 670,306 662,298" class="d-purple"/><text x="650" y="320" text-anchor="middle" font-size="10" class="t-purple">go-live</text>
<line x1="390" y1="28" x2="390" y2="284" class="s-green" stroke-width="2.5"/><text x="390" y="290" text-anchor="middle" font-size="10" class="t-green">today (end wk 6)</text>
<rect x="160" y="300" width="12" height="10" class="d-red" opacity="0.55"/><text x="176" y="309" font-size="10" fill="currentColor">done</text>
<rect x="210" y="300" width="12" height="10" class="s-red f-red"/><text x="226" y="309" font-size="10" fill="currentColor">critical</text>
<rect x="270" y="300" width="12" height="10" class="s-blue f-blue"/><text x="286" y="309" font-size="10" fill="currentColor">has slack</text>
</svg>
<div class="box warn"><p class="t">Common mistake (your slides)</p><p>"GANTT charts do <b>not</b> show the critical path"; dependencies can be indicated by lines linking tasks. Above, the critical tasks were coloured only <b>after</b> a CPM calculation. A Gantt chart shows <i>when</i>; a PERT/CPM network shows <i>which tasks are critical and why</i>.</p></div>
<div class="steps">
<div class="st"><b>Gantt step 1 (slides).</b> List every task needed to finish the project (e.g. backend configuration, database integration, testing and validation, deployment).</div>
<div class="st"><b>Step 2.</b> Put tasks in chronological order and identify which depend on others.</div>
<div class="st"><b>Step 3.</b> Estimate how long each task takes at the quality level defined during requirements.</div>
<div class="st"><b>Step 4.</b> Assign realistic start and due dates, allowing extra time where needed.</div>
<div class="st"><b>Step 5.</b> Draw the bars and keep updating the chart with actual progress.</div>
</div>

<div class="wex"><p class="lab">Worked example 4: building the Gantt chart above</p>
<p class="q">Using the task table, find each task's start week, the project length, and any task that can slip without delaying the project.</p>
<p class="sol">Solution</p>
<ol><li>T1 starts at 0, ends 2. T2 starts when T1 ends: 2 to 5.</li>
<li>T3 and T4 both need only T2: T3 5 to 7, T4 5 to 9 (they run in parallel).</li>
<li>T5 needs T3: 7 to 10. T6 needs both T4 (ends 9) and T5 (ends 10): starts at the later, 10, ends 12.</li>
<li>T7: 12 to 13, so the project takes 13 weeks.</li>
<li>T4 ends at 9 but T6 cannot start before 10, so T4 has 1 week of slack. All other tasks are on the chain T1-T2-T3-T5-T6-T7 with no slack.</li></ol>
<p class="ans">Answer: 13 weeks; T4 (stock module) can slip 1 week; the rest are critical.</p></div>

<h2>7. Tracking the schedule and earned value</h2>
<p>Tracking methods: periodic status meetings, reviews of results at milestones, comparing actual and planned start dates, informal meetings with practitioners, earned value analysis. Control: when a problem appears, redirect resources, reorganise, or revise the schedule (time-boxing if the deadline is fixed).</p>
<div class="box formula"><p class="t">Earned value analysis (Pressman 27.6)</p>
<p>BCWS = budgeted cost of work scheduled (planned so far); BAC = sum of all BCWS (budget at completion); BCWP = budgeted cost of work performed (earned value); ACWP = actual cost of work performed.</p>
$$SPI = \frac{BCWP}{BCWS},\quad SV = BCWP - BCWS,\quad CPI = \frac{BCWP}{ACWP},\quad CV = BCWP - ACWP$$
<p>Percent scheduled for completion $= BCWS/BAC$; percent complete $= BCWP/BAC$. SPI or CPI below 1 means behind schedule or over budget.</p></div>
<div class="wex"><p class="lab">Worked example 5: earned value</p>
<p class="q">BAC = 200 person-days. At the end of week 6: BCWS = 80, BCWP = 64, ACWP = 72 person-days. Compute SPI, SV, CPI, CV, percent scheduled, percent complete and interpret.</p>
<p class="sol">Solution</p>
<ol><li>$SPI = 64/80 = 0.80$; $SV = 64 - 80 = -16$ person-days.</li>
<li>$CPI = 64/72 = 0.889$; $CV = 64 - 72 = -8$ person-days.</li>
<li>Percent scheduled $= 80/200 = 40\%$; percent complete $= 64/200 = 32\%$.</li>
<li>Estimate at completion if efficiency continues: $BAC/CPI = 200/0.889 = 225$ person-days.</li></ol>
<p class="ans">Answer: the project is 20% behind schedule (SPI 0.8) and about 11% over cost (CPI 0.89); 32% done against 40% planned.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">How do projects fall behind?</div><div class="bk">"One day at a time" (Brooks).</div></div>
<div class="flip"><div class="fr">Seven scheduling principles</div><div class="bk">Compartmentalization, interdependency, time allocation, effort validation, defined responsibilities, defined outcomes, defined milestones.</div></div>
<div class="flip"><div class="fr">PNR effort formula</div><div class="bk">Ea = Ed (td/ta)^4; cannot compress below 0.75 td; least cost near 2 td.</div></div>
<div class="flip"><div class="fr">40-20-40 rule</div><div class="bk">40% analysis and design, 20% coding, 40% testing.</div></div>
<div class="flip"><div class="fr">WBS root</div><div class="bk">The project name; leaves are undividable, independent tasks.</div></div>
<div class="flip"><div class="fr">Gantt chart axes</div><div class="bk">Tasks on the vertical axis, time on the horizontal; bars show start to finish.</div></div>
<div class="flip"><div class="fr">Does a Gantt chart show the critical path?</div><div class="bk">No (slides); PERT/CPM does. Dependencies may be drawn as links.</div></div>
<div class="flip"><div class="fr">SPI and CPI</div><div class="bk">SPI = BCWP/BCWS (schedule); CPI = BCWP/ACWP (cost). Below 1 is bad.</div></div>
<div class="flip"><div class="fr">Milestone</div><div class="bk">Reached when work products have been reviewed for quality and approved.</div></div>
</div>
`,
  quiz: [
    {q: 'Which scheduling principle says no more people should be allocated at any time than the team has?', o: ['Compartmentalization', 'Effort validation', 'Defined outcomes', 'Interdependency'], a: 1, w: 'Effort validation checks that scheduled effort never exceeds available people.'},
    {q: 'A milestone is accomplished when', o: ['a task starts', 'one or more work products have been reviewed for quality and approved', 'half the budget is spent', 'the manager says so'], a: 1, w: 'Pressman: milestones are tied to reviewed and approved work products.'},
    {q: 'The root of a Work Breakdown Structure is labelled with', o: ['the first task', 'the project name', 'the manager\'s name', 'the deadline'], a: 1, w: 'Slides: the root of the tree is labelled by the project name itself.'},
    {q: 'In a Gantt chart, tasks are normally placed on', o: ['the horizontal axis', 'the vertical axis', 'the diagonal', 'a separate table only'], a: 1, w: 'Tasks on the vertical axis in date order; time runs horizontally.'},
    {q: 'According to your slides, a Gantt chart', o: ['always shows the critical path', 'does not show the critical path, though dependencies can be drawn as links', 'cannot show milestones', 'shows only costs'], a: 1, w: 'Slide 26: GANTT charts do not show the critical path.'},
    {q: 'By the 40-20-40 rule, a 50 person-month project should spend on coding about', o: ['20 pm', '10 pm', '25 pm', '40 pm'], a: 1, w: '20% of 50 = 10 person-months.'},
    {q: 'Effort is 40 pm for a nominal 10 months. By the PNR relation, delivering in 5 months would need', o: ['80 pm', '160 pm', '640 pm', 'impossible: below 0.75 td'], a: 3, w: '0.75 x 10 = 7.5 months is the minimum; 5 months lies in the impossible region.'},
    {q: 'Effort 30 pm for nominal 12 months. Delivering in 10 months needs about', o: ['36 pm', '43 pm', '62 pm', '25 pm'], a: 2, w: '30 x (12/10)^4 = 30 x 2.0736 = 62.2 pm (10 months is above the 9-month minimum).'},
    {q: 'BCWS = 100, BCWP = 90, ACWP = 120. Which is true?', o: ['Ahead of schedule and under budget', 'Behind schedule (SPI 0.9) and over budget (CPI 0.75)', 'On schedule, over budget', 'Behind schedule, under budget'], a: 1, w: 'SPI = 90/100 = 0.9; CPI = 90/120 = 0.75; both below 1.'},
    {q: 'BCWP is', o: ['the budget of work that was planned', 'the budget of work actually completed (earned value)', 'the actual cost spent', 'the total budget'], a: 1, w: 'BCWP = sum of BCWS values for tasks actually completed.'},
    {q: 'Which is a root cause of late delivery according to Pressman?', o: ['Using a Gantt chart', 'An unrealistic deadline set by someone outside the team', 'Holding milestone reviews', 'Writing an SRS'], a: 1, w: 'Other causes: changing requirements, underestimates, unconsidered risks, unforeseen difficulties, miscommunication, not noticing slippage.'},
    {q: 'A day has 4 engineers and 9 concurrent tasks of 0.5 person-days each. The schedule is', o: ['valid with 0.5 pd spare', 'over-allocated by 0.5 person-days', 'exactly balanced', 'over-allocated by 5 pd'], a: 1, w: '9 x 0.5 = 4.5 > 4 available.'},
    {q: 'Spot the error: "Leaves of a WBS should be large phases such as Design and Testing so the chart stays short."', o: ['Correct', 'Wrong: leaves are undividable, simple, independent tasks, usually under two weeks of work', 'Wrong: WBS has no leaves', 'Wrong: leaves are milestones only'], a: 1, w: 'Decomposition continues until undividable, independent activities remain.'},
    {q: 'A macroscopic schedule identifies', o: ['individual lines of code', 'major framework activities and the product functions they apply to', 'only the critical path', 'the cost per hour'], a: 1, w: 'It is refined later into a detailed schedule of tasks.'}
  ],
  exam: [
    {q: 'What is a Work Breakdown Structure? Explain the steps to construct it and its uses. Draw a WBS for an online food ordering system.', m: 10, ans: String.raw`<p><b>Definition (2 marks).</b> A WBS divides a large, complex project into simpler, manageable and independent tasks arranged as a tree. The root is the project name; each node is decomposed recursively into sub-activities until the leaves are undividable, simple and independent (typically under two weeks of work).</p>
<p><b>Steps (2 marks):</b> (1) identify the major activities (deliverables) with top management; (2) identify the sub-activities of each; (3) repeat until undividable, independent activities are created. The depth depends on the project and the organisation.</p>
<p><b>Uses (2 marks):</b> precise cost estimation per activity; precise time estimation; easier management (each leaf can be assigned and tracked); better organisation of the project; basis for Gantt and PERT charts.</p>
<p><b>WBS for online food ordering (4 marks):</b></p>
<svg viewBox="0 0 620 200" class="fig" role="img" aria-label="WBS for online food ordering"><rect x="230" y="8" width="160" height="32" rx="6" class="s-acc f-acc" stroke-width="2"/><text x="310" y="29" text-anchor="middle" font-size="12" class="t-acc">Food ordering system</text><path d="M310,40 V56 M70,56 H550 M70,56 V66 M230,56 V66 M390,56 V66 M550,56 V66" stroke="currentColor" fill="none"/><g font-size="11" text-anchor="middle"><rect x="10" y="66" width="120" height="30" rx="5" class="s-blue f-blue"/><text x="70" y="85" class="t-blue">1 Requirements</text><rect x="170" y="66" width="120" height="30" rx="5" class="s-green f-green"/><text x="230" y="85" class="t-green">2 Customer app</text><rect x="330" y="66" width="120" height="30" rx="5" class="s-amber f-amber"/><text x="390" y="85" class="t-amber">3 Restaurant/admin</text><rect x="490" y="66" width="120" height="30" rx="5" class="s-purple f-purple"/><text x="550" y="85" class="t-purple">4 Test + deploy</text></g><g font-size="10" text-anchor="middle" fill="currentColor"><text x="70" y="118">1.1 Interviews</text><text x="70" y="134">1.2 SRS</text><text x="230" y="118">2.1 Menu browse</text><text x="230" y="134">2.2 Cart + payment</text><text x="230" y="150">2.3 Order tracking</text><text x="390" y="118">3.1 Menu management</text><text x="390" y="134">3.2 Order queue</text><text x="390" y="150">3.3 Reports</text><text x="550" y="118">4.1 System test</text><text x="550" y="134">4.2 Deployment</text><text x="550" y="150">4.3 Training</text></g></svg>`},
    {q: 'What is a Gantt chart? List its components and the steps to create one. A project has tasks A (3 days), B (4 days, after A), C (2 days, after A), D (5 days, after B and C) and E (2 days, after C). Draw the Gantt chart and find the project duration.', m: 10, ans: String.raw`<p><b>Definition (2 marks).</b> A Gantt (time-line) chart shows tasks on the vertical axis and time on the horizontal axis, each task a bar from start to finish, so parallel tasks and overall timing are visible at a glance. It does not show the critical path by itself.</p>
<p><b>Components (2 marks):</b> task list, timeline, dateline (today line), bars, milestones, dependencies, progress, resources assigned.</p>
<p><b>Steps (2 marks):</b> list all tasks; order them and find dependencies; estimate durations; assign realistic start and due dates; draw bars and update with actual progress.</p>
<p><b>Schedule (2 marks):</b> A 0-3; B 3-7; C 3-5; D starts after the later of B (7) and C (5), so 7-12; E after C: 5-7. Duration = 12 days.</p>
<svg viewBox="0 0 520 190" class="fig" role="img" aria-label="Gantt chart for tasks A to E over 12 days"><g font-size="10" fill="currentColor" text-anchor="middle"><text x="60" y="16">0</text><text x="165" y="16">3</text><text x="235" y="16">5</text><text x="305" y="16">7</text><text x="480" y="16">12</text></g><g class="s-gray" stroke-dasharray="2 4"><line x1="60" y1="20" x2="60" y2="170"/><line x1="165" y1="20" x2="165" y2="170"/><line x1="235" y1="20" x2="235" y2="170"/><line x1="305" y1="20" x2="305" y2="170"/><line x1="480" y1="20" x2="480" y2="170"/></g><g font-size="11" fill="currentColor"><text x="10" y="40">A</text><text x="10" y="70">B</text><text x="10" y="100">C</text><text x="10" y="130">D</text><text x="10" y="160">E</text></g><rect x="60" y="28" width="105" height="18" class="s-red f-red"/><rect x="165" y="58" width="140" height="18" class="s-red f-red"/><rect x="165" y="88" width="70" height="18" class="s-blue f-blue"/><rect x="305" y="118" width="175" height="18" class="s-red f-red"/><rect x="235" y="148" width="70" height="18" class="s-blue f-blue"/><text x="270" y="186" font-size="10" class="t-mute" text-anchor="middle">35 px = 1 day; red = longest chain A-B-D, blue = tasks with slack</text></svg>
<p><b>Result (2 marks):</b> project duration 12 days. A, B and D form the longest chain (3 + 4 + 5 = 12); C can slip 2 days and E can slip 5 days (E only has to finish by day 12).</p>`},
    {q: 'State and explain Pressman\'s basic principles of software project scheduling.', m: 10, ans: String.raw`<ol><li><b>Compartmentalization</b>: the project is divided into manageable activities and tasks by refining both product and process.</li>
<li><b>Interdependency</b>: the dependencies between tasks are determined; some must be sequential, others can run in parallel; some cannot start until another's work product exists.</li>
<li><b>Time allocation</b>: each task is allocated work units (e.g. person-days) and given start and completion dates based on dependencies and on full- or part-time work.</li>
<li><b>Effort validation</b>: the number of people scheduled at any time must not exceed the team size. Example: 3 engineers give 3 person-days per day; 7 concurrent tasks of 0.5 person-days (3.5) is over-allocated.</li>
<li><b>Defined responsibilities</b>: every scheduled task is assigned to a specific team member.</li>
<li><b>Defined outcomes</b>: every task has a defined outcome, normally a work product (e.g. a component design); work products are combined into deliverables.</li>
<li><b>Defined milestones</b>: every task or group of tasks is linked to a milestone, reached when work products have been reviewed for quality and approved.</li></ol>
<p>(About 1.4 marks each; add the effort validation example for full marks.)</p>`},
    {q: 'Explain the relationship between people and effort in software projects. A project is estimated at 36 person-months for a nominal 9 months. Use the PNR relationship to estimate the effort if delivery is required in 7.5 months, and comment on a request for 6 months.', m: 10, ans: String.raw`<p><b>Explanation (5 marks):</b> adding people late is disruptive: newcomers must learn the system from the people who were doing the work, and communication paths grow as $n(n-1)/2$ (Brooks' law: adding people to a late project makes it later). Schedules are elastic only within limits. The Putnam-Norden-Rayleigh curve shows effort rising very steeply as delivery time is shortened: $E_a = E_d (t_d/t_a)^4$. Compression beyond about $0.75\,t_d$ puts the project in the impossible region; the least-cost delivery is near $2\,t_d$, so a modest delay can greatly reduce cost.</p>
<p><b>Calculation (4 marks):</b> $E_a = 36 \times (9/7.5)^4 = 36 \times 1.2^4 = 36 \times 2.0736 = 74.6$ person-months: about twice the effort for a 17% shorter schedule.</p>
<p><b>Comment (1 mark):</b> $t_{min} = 0.75 \times 9 = 6.75$ months, so 6 months is in the impossible region; the manager should offer incremental delivery of critical functions by 6 months and the rest later.</p>`},
    {q: 'Define BCWS, BCWP, ACWP and BAC. For a project with BAC = 400 person-hours, at a review BCWS = 160, BCWP = 140 and ACWP = 175. Compute SPI, SV, CPI, CV, percent scheduled for completion and percent complete. Interpret the results.', m: 10, ans: String.raw`<p><b>Definitions (4 marks):</b> BCWS: budgeted cost (planned effort) of work scheduled to be completed by now. BAC: sum of BCWS for all tasks (budget at completion). BCWP: sum of BCWS values of tasks actually completed (earned value). ACWP: effort actually spent on the completed tasks.</p>
<p><b>Computation (4 marks):</b></p>
<ul><li>$SPI = 140/160 = 0.875$; $SV = 140 - 160 = -20$ person-hours.</li>
<li>$CPI = 140/175 = 0.80$; $CV = 140 - 175 = -35$ person-hours.</li>
<li>Percent scheduled $= 160/400 = 40\%$; percent complete $= 140/400 = 35\%$.</li></ul>
<p><b>Interpretation (2 marks):</b> SPI below 1: the project is behind schedule (only 87.5% of planned work done). CPI 0.8: each hour of work earns only 0.8 hours of budgeted value, so it is over cost; at this rate the estimate at completion is $400/0.8 = 500$ person-hours. Corrective action: find the late tasks, check whether they are critical, re-plan or reduce scope.</p>`},
    {q: 'List the root causes of late software delivery. How should a project manager respond to an unrealistic deadline?', m: 5, ans: String.raw`<p><b>Root causes (3 marks):</b> unrealistic deadline set from outside; changing requirements not reflected in the schedule; honest underestimate of effort or resources; risks not considered; unforeseeable technical difficulties; unforeseeable human difficulties; miscommunication among staff; failure to recognise slippage and act.</p>
<p><b>Response (2 marks):</b> perform a detailed estimate from historical data; propose an incremental strategy that delivers critical functions by the deadline and the rest later; meet the customer, show the estimate, explain why the date is unrealistic and what improvement it would demand, and offer options (more budget and people, incremental delivery, or a revised date).</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm5-4',
  mod: 5,
  title: 'PERT and CPM: forward and backward pass, slack and the critical path',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">This is the main numerical topic of Module 5 and of lab experiment 11. Given activities, durations and predecessors you must draw an activity-on-node (AON) network, do a <b>forward pass</b> (ES, EF) and a <b>backward pass</b> (LS, LF), compute <b>slack</b>, mark the <b>critical path</b>, and, for PERT, turn three time estimates into an expected time, a variance and a probability of finishing by a deadline. Everything here follows your class slides, including their worked example (which has one error you must not copy).</p>

<h2>1. PERT and CPM</h2>
<div class="box def"><p class="t">Definitions (slides)</p>
<p><b>PERT</b> (Program Evaluation and Review Technique) is a scheduling technique used to schedule, organise and integrate tasks within a project; it gives a blueprint of the project. A <b>PERT chart</b> has <b>nodes</b> (tasks or milestones, with name and duration) and <b>arrows</b> (sequence and dependencies: an arrow from A to B means A must finish before B starts).</p>
<p><b>CPM</b> (Critical Path Method) identifies the <b>longest path</b> through the project, and therefore the <b>minimum time</b> in which the project can be completed. PERT charts are similar to CPM; PERT adds three time estimates to handle uncertainty.</p>
<p><b>Critical path</b>: the longest path through the network; its length is the shortest possible project duration. Any delay to a critical task delays the whole project.</p>
<p><b>Milestones</b>: key points in the timeline that represent significant events or deadlines.</p></div>
<div class="cards">
<div class="card2 blue"><b>Use 1</b>Set a realistic timetable for project completion.</div>
<div class="card2 red"><b>Use 2</b>Keep focus on the critical tasks: any delay to them delays the project.</div>
<div class="card2 amber"><b>Use 3</b>Identify tasks to shorten if the project time must be reduced.</div>
<div class="card2 green"><b>Use 4</b>Identify tasks that can be carried out simultaneously.</div>
<div class="card2 purple"><b>Use 5</b>Identify slack time where tasks are not time-critical.</div>
</div>
<div class="tw"><table>
<tr><th>Feature</th><th class="l">PERT</th><th class="l">CPM</th></tr>
<tr><td>Time estimates</td><td class="l">Three (O, M, P): probabilistic</td><td class="l">One fixed duration: deterministic</td></tr>
<tr><td>Best for</td><td class="l">New, uncertain work (R&amp;D, software)</td><td class="l">Repetitive, well-known work (construction)</td></tr>
<tr><td>Output</td><td class="l">Expected duration, variance, probability of meeting a date</td><td class="l">Duration, slack, critical path; time-cost trade-off (crashing)</td></tr>
<tr><td>Focus</td><td class="l">Time</td><td class="l">Time and cost</td></tr>
</table></div>

<h2>2. Three time estimates (PERT)</h2>
<div class="box formula"><p class="t">Formula (slides)</p>
<ul><li><b>Optimistic time O</b>: the shortest time the activity is likely to take; small probability (under 5%).</li>
<li><b>Most likely time M</b>: the manager is fairly certain the task will be done in this time.</li>
<li><b>Pessimistic time P</b>: the manager is almost certain (e.g. 99%) the task will be done within this time.</li></ul>
$$T_E = \frac{O + 4M + P}{6} \qquad \sigma = \frac{P - O}{6} \qquad \sigma^2 = \left(\frac{P - O}{6}\right)^2$$
<p>For the whole project: $T = \sum T_E$ along the critical path, $\sigma_T^2 = \sum \sigma^2$ of the critical activities, and</p>
$$Z = \frac{D - T}{\sigma_T}, \qquad P(\text{finish by } D) = \Phi(Z)$$</div>
<div class="box note"><p class="t">Why (O + 4M + P)/6?</p><p>PERT assumes each activity time follows a <b>beta distribution</b> between O and P with mode M; the weighted average approximates its mean, and the range $P - O$ covers about six standard deviations. The same formula is used in estimation for a three-point size estimate (lesson 5.5).</p></div>

<h2>3. Rules for an AON network (slides)</h2>
<ol>
<li>Only <b>one start node</b> and <b>one end node</b> (add a dummy Start or End node of duration 0 if needed).</li>
<li>Each node represents an activity and has a duration.</li>
<li>Arrows show precedence relationships and have <b>no duration</b>.</li>
<li>Time flows from <b>left to right</b>.</li>
<li>No <b>loops</b> and no <b>dangling</b> activities.</li>
</ol>
<svg viewBox="0 0 560 170" class="fig" role="img" aria-label="Node notation: top row ES, duration, EF; middle activity name; bottom row LS, slack, LF">
<rect x="180" y="20" width="200" height="120" rx="8" class="s-acc f-acc" stroke-width="2.5"/>
<line x1="180" y1="55" x2="380" y2="55" class="s-acc" stroke-width="1.5"/><line x1="180" y1="105" x2="380" y2="105" class="s-acc" stroke-width="1.5"/>
<line x1="246.7" y1="20" x2="246.7" y2="55" class="s-acc"/><line x1="313.3" y1="20" x2="313.3" y2="55" class="s-acc"/>
<line x1="246.7" y1="105" x2="246.7" y2="140" class="s-acc"/><line x1="313.3" y1="105" x2="313.3" y2="140" class="s-acc"/>
<text x="213" y="43" text-anchor="middle" font-size="13" class="t-blue" font-weight="bold">ES</text>
<text x="280" y="43" text-anchor="middle" font-size="13" fill="currentColor">Dur</text>
<text x="347" y="43" text-anchor="middle" font-size="13" class="t-blue" font-weight="bold">EF</text>
<text x="280" y="86" text-anchor="middle" font-size="15" class="t-acc" font-weight="bold">Activity</text>
<text x="213" y="128" text-anchor="middle" font-size="13" class="t-green" font-weight="bold">LS</text>
<text x="280" y="128" text-anchor="middle" font-size="13" class="t-red" font-weight="bold">Slack</text>
<text x="347" y="128" text-anchor="middle" font-size="13" class="t-green" font-weight="bold">LF</text>
<text x="90" y="43" text-anchor="middle" font-size="11" class="t-blue">forward pass</text>
<text x="90" y="128" text-anchor="middle" font-size="11" class="t-green">backward pass</text>
<text x="470" y="80" text-anchor="middle" font-size="11" class="t-red">Slack = LS - ES</text>
<text x="470" y="96" text-anchor="middle" font-size="11" class="t-red">= LF - EF</text>
</svg>

<h2>4. Forward pass, backward pass, slack</h2>
<div class="box formula"><p class="t">Rules (slides)</p>
<ul>
<li><b>Forward pass</b> (left to right): $ES = 0$ for the start activity; $ES = \max(EF \text{ of all predecessors})$; $EF = ES + t$.</li>
<li>Project duration $T = \max(EF)$ of the end activities.</li>
<li><b>Backward pass</b> (right to left): $LF = T$ for the end activity; $LF = \min(LS \text{ of all successors})$; $LS = LF - t$.</li>
<li><b>Slack (float)</b> $= LS - ES = LF - EF$: how long an activity can be delayed without delaying the project.</li>
<li><b>Critical activities</b>: slack $= 0$ (ES = LS). The critical path is the chain of zero-slack activities from start to end. There may be more than one.</li>
</ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Forward pass: taking the <b>minimum</b> EF at a merge. It must be the <b>maximum</b> (a task cannot start until all predecessors finish).</li>
<li>Backward pass: taking the <b>maximum</b> LS at a burst. It must be the <b>minimum</b> of the successors' LS.</li>
<li>Giving an activity LF = T just because it is near the end, when it actually has a successor. LF = T only for activities with <b>no successor</b>.</li></ul></div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides): forward and backward pass</p>
<p class="q">Activities (expected times TE in days): A 6; B 3 after A; C 10 after B; D 6, E 4 and H 8 each after C; F 4 after E; G 3 after D, F and H. Find ES, EF, LS, LF, slack and the critical path.</p>
<p class="sol">Solution</p>
<ol><li>Forward pass: A 0-6, B 6-9, C 9-19. D, E, H all start at 19: D 19-25, E 19-23, H 19-27. F after E: 23-27.</li>
<li>G after D, F, H: $ES = \max(25, 27, 27) = 27$, $EF = 30$. Project duration $T = 30$ days.</li>
<li>Backward pass: G: LF 30, LS 27. D, F and H each have the single successor G, so each has $LF = 27$: D LS 21, F LS 23, H LS 19.</li>
<li>E: LF = LS of F = 23, LS 19. C: LF = min(LS of D, E, H) = min(21, 19, 19) = 19, LS 9. B: 6-9. A: 0-6.</li>
<li>Slack: D = 21 - 19 = 2; every other activity has slack 0.</li></ol>
<p class="ans">Answer: T = 30 days; two critical paths, A-B-C-E-F-G and A-B-C-H-G (both 30 days); only D has slack (2 days).</p></div>
<svg viewBox="0 0 690 285" class="fig" role="img" aria-label="AON network for the slide example; critical activities A B C E F H G in red, D in blue with slack 2">
<defs><marker id="m5n1r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-red"/></marker><marker id="m5n1g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<line x1="92" y1="141.0" x2="113" y2="141.0" class="s-red" stroke-width="3" marker-end="url(#m5n1r)"/>
<line x1="199" y1="141.0" x2="223" y2="141.0" class="s-red" stroke-width="3" marker-end="url(#m5n1r)"/>
<line x1="309" y1="141.0" x2="408" y2="41.0" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 3" marker-end="url(#m5n1g)"/>
<line x1="309" y1="141.0" x2="343" y2="141.0" class="s-red" stroke-width="3" marker-end="url(#m5n1r)"/>
<line x1="429" y1="141.0" x2="468" y2="141.0" class="s-red" stroke-width="3" marker-end="url(#m5n1r)"/>
<line x1="309" y1="141.0" x2="408" y2="241.0" class="s-red" stroke-width="3" marker-end="url(#m5n1r)"/>
<line x1="494" y1="41.0" x2="598" y2="141.0" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 3" marker-end="url(#m5n1g)"/>
<line x1="554" y1="141.0" x2="598" y2="141.0" class="s-red" stroke-width="3" marker-end="url(#m5n1r)"/>
<line x1="494" y1="241.0" x2="598" y2="141.0" class="s-red" stroke-width="3" marker-end="url(#m5n1r)"/>
<rect x="8" y="110" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="8" y1="128" x2="92" y2="128" class="s-red"/><line x1="8" y1="154" x2="92" y2="154" class="s-red"/>
<line x1="36.0" y1="110" x2="36.0" y2="128" class="s-red"/><line x1="64.0" y1="110" x2="64.0" y2="128" class="s-red"/>
<line x1="36.0" y1="154" x2="36.0" y2="172" class="s-red"/><line x1="64.0" y1="154" x2="64.0" y2="172" class="s-red"/>
<text x="22.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="50.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="78.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="50.0" y="146.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">A</text>
<text x="22.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="50.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="78.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<rect x="115" y="110" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="115" y1="128" x2="199" y2="128" class="s-red"/><line x1="115" y1="154" x2="199" y2="154" class="s-red"/>
<line x1="143.0" y1="110" x2="143.0" y2="128" class="s-red"/><line x1="171.0" y1="110" x2="171.0" y2="128" class="s-red"/>
<line x1="143.0" y1="154" x2="143.0" y2="172" class="s-red"/><line x1="171.0" y1="154" x2="171.0" y2="172" class="s-red"/>
<text x="129.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="157.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<text x="185.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">9</text>
<text x="157.0" y="146.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">B</text>
<text x="129.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="157.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="185.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">9</text>
<rect x="225" y="110" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="225" y1="128" x2="309" y2="128" class="s-red"/><line x1="225" y1="154" x2="309" y2="154" class="s-red"/>
<line x1="253.0" y1="110" x2="253.0" y2="128" class="s-red"/><line x1="281.0" y1="110" x2="281.0" y2="128" class="s-red"/>
<line x1="253.0" y1="154" x2="253.0" y2="172" class="s-red"/><line x1="281.0" y1="154" x2="281.0" y2="172" class="s-red"/>
<text x="239.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">9</text>
<text x="267.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<text x="295.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">19</text>
<text x="267.0" y="146.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">C</text>
<text x="239.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">9</text>
<text x="267.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="295.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">19</text>
<rect x="410" y="10" width="84" height="62" rx="6" class="s-blue f-blue" stroke-width="2"/>
<line x1="410" y1="28" x2="494" y2="28" class="s-blue"/><line x1="410" y1="54" x2="494" y2="54" class="s-blue"/>
<line x1="438.0" y1="10" x2="438.0" y2="28" class="s-blue"/><line x1="466.0" y1="10" x2="466.0" y2="28" class="s-blue"/>
<line x1="438.0" y1="54" x2="438.0" y2="72" class="s-blue"/><line x1="466.0" y1="54" x2="466.0" y2="72" class="s-blue"/>
<text x="424.0" y="23" text-anchor="middle" font-size="11" fill="currentColor">19</text>
<text x="452.0" y="23" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="480.0" y="23" text-anchor="middle" font-size="11" fill="currentColor">25</text>
<text x="452.0" y="46.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-blue">D</text>
<text x="424.0" y="67" text-anchor="middle" font-size="11" fill="currentColor">21</text>
<text x="452.0" y="67" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="480.0" y="67" text-anchor="middle" font-size="11" fill="currentColor">27</text>
<rect x="345" y="110" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="345" y1="128" x2="429" y2="128" class="s-red"/><line x1="345" y1="154" x2="429" y2="154" class="s-red"/>
<line x1="373.0" y1="110" x2="373.0" y2="128" class="s-red"/><line x1="401.0" y1="110" x2="401.0" y2="128" class="s-red"/>
<line x1="373.0" y1="154" x2="373.0" y2="172" class="s-red"/><line x1="401.0" y1="154" x2="401.0" y2="172" class="s-red"/>
<text x="359.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">19</text>
<text x="387.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="415.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">23</text>
<text x="387.0" y="146.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">E</text>
<text x="359.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">19</text>
<text x="387.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="415.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">23</text>
<rect x="470" y="110" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="470" y1="128" x2="554" y2="128" class="s-red"/><line x1="470" y1="154" x2="554" y2="154" class="s-red"/>
<line x1="498.0" y1="110" x2="498.0" y2="128" class="s-red"/><line x1="526.0" y1="110" x2="526.0" y2="128" class="s-red"/>
<line x1="498.0" y1="154" x2="498.0" y2="172" class="s-red"/><line x1="526.0" y1="154" x2="526.0" y2="172" class="s-red"/>
<text x="484.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">23</text>
<text x="512.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="540.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">27</text>
<text x="512.0" y="146.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">F</text>
<text x="484.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">23</text>
<text x="512.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="540.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">27</text>
<rect x="410" y="210" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="410" y1="228" x2="494" y2="228" class="s-red"/><line x1="410" y1="254" x2="494" y2="254" class="s-red"/>
<line x1="438.0" y1="210" x2="438.0" y2="228" class="s-red"/><line x1="466.0" y1="210" x2="466.0" y2="228" class="s-red"/>
<line x1="438.0" y1="254" x2="438.0" y2="272" class="s-red"/><line x1="466.0" y1="254" x2="466.0" y2="272" class="s-red"/>
<text x="424.0" y="223" text-anchor="middle" font-size="11" fill="currentColor">19</text>
<text x="452.0" y="223" text-anchor="middle" font-size="11" fill="currentColor">8</text>
<text x="480.0" y="223" text-anchor="middle" font-size="11" fill="currentColor">27</text>
<text x="452.0" y="246.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">H</text>
<text x="424.0" y="267" text-anchor="middle" font-size="11" fill="currentColor">19</text>
<text x="452.0" y="267" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="480.0" y="267" text-anchor="middle" font-size="11" fill="currentColor">27</text>
<rect x="600" y="110" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="600" y1="128" x2="684" y2="128" class="s-red"/><line x1="600" y1="154" x2="684" y2="154" class="s-red"/>
<line x1="628.0" y1="110" x2="628.0" y2="128" class="s-red"/><line x1="656.0" y1="110" x2="656.0" y2="128" class="s-red"/>
<line x1="628.0" y1="154" x2="628.0" y2="172" class="s-red"/><line x1="656.0" y1="154" x2="656.0" y2="172" class="s-red"/>
<text x="614.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">27</text>
<text x="642.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<text x="670.0" y="123" text-anchor="middle" font-size="11" fill="currentColor">30</text>
<text x="642.0" y="146.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">G</text>
<text x="614.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">27</text>
<text x="642.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="670.0" y="167" text-anchor="middle" font-size="11" fill="currentColor">30</text>
</svg>
<div class="tw"><table>
<tr><th>Task</th><th>TE</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Slack</th><th>Critical?</th></tr>
<tr><td>A</td><td>6</td><td>0</td><td>6</td><td>0</td><td>6</td><td class="g">0</td><td class="r">yes</td></tr>
<tr><td>B</td><td>3</td><td>6</td><td>9</td><td>6</td><td>9</td><td class="g">0</td><td class="r">yes</td></tr>
<tr><td>C</td><td>10</td><td>9</td><td>19</td><td>9</td><td>19</td><td class="g">0</td><td class="r">yes</td></tr>
<tr><td>D</td><td>6</td><td>19</td><td>25</td><td>21</td><td>27</td><td class="b">2</td><td>no</td></tr>
<tr><td>E</td><td>4</td><td>19</td><td>23</td><td>19</td><td>23</td><td class="g">0</td><td class="r">yes</td></tr>
<tr><td>F</td><td>4</td><td>23</td><td>27</td><td>23</td><td>27</td><td class="g">0</td><td class="r">yes</td></tr>
<tr class="hl"><td>H</td><td>8</td><td>19</td><td>27</td><td>19</td><td>27</td><td class="g">0</td><td class="r">yes</td></tr>
<tr><td>G</td><td>3</td><td>27</td><td>30</td><td>27</td><td>30</td><td class="g">0</td><td class="r">yes</td></tr>
</table></div>
<div class="box danger"><p class="t">Slide check</p><p>The backward-pass table on your slide gives H: LF = 30, LS = 22, slack = 3. That is wrong: H is a predecessor of G (the slide itself writes ES of G = max(EF of D, F, H)), so H's LF must be G's LS = 27, giving LS = 19 and slack 0. H is critical: A-B-C-H-G = 6 + 3 + 10 + 8 + 3 = 30 days, the same as A-B-C-E-F-G. If you copied slack 3, you would wrongly believe H could slip 3 days; in fact any delay to H delays the project.</p></div>

<div class="wex"><p class="lab">Worked example 2: using slack</p>
<p class="q">In worked example 1, what happens to the project if (a) D is delayed by 2 days, (b) D is delayed by 3 days, (c) H is delayed by 3 days?</p>
<p class="sol">Solution</p>
<ol><li>(a) D has slack 2: D finishes at 27, G still starts at 27. Project stays 30 days.</li>
<li>(b) D becomes 9 days: D finishes at 28, so G starts at 28 and ends at 31. Project 31 days; the delay beyond slack (3 - 2 = 1 day) is passed on, and the critical path becomes A-B-C-D-G.</li>
<li>(c) H is critical (slack 0): H ends at 30, G ends at 33. Project delayed by the full 3 days.</li></ol>
<p class="ans">Answer: 30, 31 and 33 days. Delay beyond an activity's slack adds directly to the project.</p></div>

<div class="wex"><p class="lab">Worked example 3: two start activities (dummy start node)</p>
<p class="q">P 3 (none), Q 5 (none), R 2 (after P), S 4 (after P, Q), T 6 (after Q), U 3 (after R, S), V 2 (after T, U). Find the duration, slacks and critical path.</p>
<p class="sol">Solution</p>
<ol><li>Two activities have no predecessor, so add a dummy Start (duration 0) linked to P and Q (rule: one start node).</li>
<li>Forward: P 0-3, Q 0-5, R 3-5, S max(3, 5) = 5 to 9, T 5-11, U max(5, 9) = 9 to 12, V max(11, 12) = 12 to 14. T = 14.</li>
<li>Backward: V 12-14; U LF 12, LS 9; T LF 12, LS 6; S LF 9, LS 5; R LF 9, LS 7; Q LF = min(LS S, LS T) = min(5, 6) = 5, LS 0; P LF = min(LS R, LS S) = min(7, 5) = 5, LS 2.</li>
<li>Slack: P 2, Q 0, R 4, S 0, T 1, U 0, V 0.</li></ol>
<p class="ans">Answer: 14 days; critical path Start-Q-S-U-V; P, R and T have slack 2, 4 and 1.</p></div>

<h2>5. PERT with three estimates and probability</h2>
<div class="wex"><p class="lab">Worked example 4: PERT expected time, variance and probability</p>
<p class="q">A software project has: A Requirements (O, M, P = 2, 4, 6) no predecessor; B UI design (3, 5, 13) after A; C DB design (2, 3, 4) after A; D Code UI (4, 6, 8) after B; E Code DB (3, 5, 7) after C; F Integrate (1, 2, 3) after D and E; G Test (3, 4, 11) after F. Times in weeks. Find the expected duration, critical path, project standard deviation, and the probability of finishing within 25 weeks.</p>
<p class="sol">Solution</p>
<ol><li>$T_E$: A $(2+16+6)/6 = 4$; B $(3+20+13)/6 = 6$; C $(2+12+4)/6 = 3$; D $(4+24+8)/6 = 6$; E $(3+20+7)/6 = 5$; F $(1+8+3)/6 = 2$; G $(3+16+11)/6 = 5$.</li>
<li>Paths: A-B-D-F-G $= 4+6+6+2+5 = 23$; A-C-E-F-G $= 4+3+5+2+5 = 19$. Critical path A-B-D-F-G, $T = 23$ weeks (C and E have slack 4).</li>
<li>Variances on the critical path: A $(4/6)^2 = 0.444$; B $(10/6)^2 = 2.778$; D $(4/6)^2 = 0.444$; F $(2/6)^2 = 0.111$; G $(8/6)^2 = 1.778$. Sum $\sigma_T^2 = 5.556$, so $\sigma_T = 2.357$ weeks.</li>
<li>$Z = (25 - 23)/2.357 = 0.85$; from the normal table $\Phi(0.85) \approx 0.80$.</li></ol>
<p class="ans">Answer: expected 23 weeks on A-B-D-F-G, $\sigma_T \approx 2.36$ weeks, about 80% chance of finishing within 25 weeks (50% for 23 weeks; about 90% for 26 weeks, Z = 1.27).</p></div>
<svg viewBox="0 0 610 225" class="fig" role="img" aria-label="PERT network with expected times; critical path A B D F G in red">
<defs><marker id="m5n2r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-red"/></marker><marker id="m5n2g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<line x1="92" y1="116.0" x2="128" y2="51.0" class="s-red" stroke-width="3" marker-end="url(#m5n2r)"/>
<line x1="92" y1="116.0" x2="128" y2="181.0" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 3" marker-end="url(#m5n2g)"/>
<line x1="214" y1="51.0" x2="258" y2="51.0" class="s-red" stroke-width="3" marker-end="url(#m5n2r)"/>
<line x1="214" y1="181.0" x2="258" y2="181.0" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 3" marker-end="url(#m5n2g)"/>
<line x1="344" y1="51.0" x2="388" y2="116.0" class="s-red" stroke-width="3" marker-end="url(#m5n2r)"/>
<line x1="344" y1="181.0" x2="388" y2="116.0" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 3" marker-end="url(#m5n2g)"/>
<line x1="474" y1="116.0" x2="513" y2="116.0" class="s-red" stroke-width="3" marker-end="url(#m5n2r)"/>
<rect x="8" y="85" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="8" y1="103" x2="92" y2="103" class="s-red"/><line x1="8" y1="129" x2="92" y2="129" class="s-red"/>
<line x1="36.0" y1="85" x2="36.0" y2="103" class="s-red"/><line x1="64.0" y1="85" x2="64.0" y2="103" class="s-red"/>
<line x1="36.0" y1="129" x2="36.0" y2="147" class="s-red"/><line x1="64.0" y1="129" x2="64.0" y2="147" class="s-red"/>
<text x="22.0" y="98" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="50.0" y="98" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="78.0" y="98" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="50.0" y="121.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">A</text>
<text x="22.0" y="142" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="50.0" y="142" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="78.0" y="142" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<rect x="130" y="20" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="130" y1="38" x2="214" y2="38" class="s-red"/><line x1="130" y1="64" x2="214" y2="64" class="s-red"/>
<line x1="158.0" y1="20" x2="158.0" y2="38" class="s-red"/><line x1="186.0" y1="20" x2="186.0" y2="38" class="s-red"/>
<line x1="158.0" y1="64" x2="158.0" y2="82" class="s-red"/><line x1="186.0" y1="64" x2="186.0" y2="82" class="s-red"/>
<text x="144.0" y="33" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="172.0" y="33" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="200.0" y="33" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<text x="172.0" y="56.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">B</text>
<text x="144.0" y="77" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="172.0" y="77" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="200.0" y="77" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<rect x="130" y="150" width="84" height="62" rx="6" class="s-blue f-blue" stroke-width="2"/>
<line x1="130" y1="168" x2="214" y2="168" class="s-blue"/><line x1="130" y1="194" x2="214" y2="194" class="s-blue"/>
<line x1="158.0" y1="150" x2="158.0" y2="168" class="s-blue"/><line x1="186.0" y1="150" x2="186.0" y2="168" class="s-blue"/>
<line x1="158.0" y1="194" x2="158.0" y2="212" class="s-blue"/><line x1="186.0" y1="194" x2="186.0" y2="212" class="s-blue"/>
<text x="144.0" y="163" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="172.0" y="163" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<text x="200.0" y="163" text-anchor="middle" font-size="11" fill="currentColor">7</text>
<text x="172.0" y="186.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-blue">C</text>
<text x="144.0" y="207" text-anchor="middle" font-size="11" fill="currentColor">8</text>
<text x="172.0" y="207" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="200.0" y="207" text-anchor="middle" font-size="11" fill="currentColor">11</text>
<rect x="260" y="20" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="260" y1="38" x2="344" y2="38" class="s-red"/><line x1="260" y1="64" x2="344" y2="64" class="s-red"/>
<line x1="288.0" y1="20" x2="288.0" y2="38" class="s-red"/><line x1="316.0" y1="20" x2="316.0" y2="38" class="s-red"/>
<line x1="288.0" y1="64" x2="288.0" y2="82" class="s-red"/><line x1="316.0" y1="64" x2="316.0" y2="82" class="s-red"/>
<text x="274.0" y="33" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<text x="302.0" y="33" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="330.0" y="33" text-anchor="middle" font-size="11" fill="currentColor">16</text>
<text x="302.0" y="56.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">D</text>
<text x="274.0" y="77" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<text x="302.0" y="77" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="330.0" y="77" text-anchor="middle" font-size="11" fill="currentColor">16</text>
<rect x="260" y="150" width="84" height="62" rx="6" class="s-blue f-blue" stroke-width="2"/>
<line x1="260" y1="168" x2="344" y2="168" class="s-blue"/><line x1="260" y1="194" x2="344" y2="194" class="s-blue"/>
<line x1="288.0" y1="150" x2="288.0" y2="168" class="s-blue"/><line x1="316.0" y1="150" x2="316.0" y2="168" class="s-blue"/>
<line x1="288.0" y1="194" x2="288.0" y2="212" class="s-blue"/><line x1="316.0" y1="194" x2="316.0" y2="212" class="s-blue"/>
<text x="274.0" y="163" text-anchor="middle" font-size="11" fill="currentColor">7</text>
<text x="302.0" y="163" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<text x="330.0" y="163" text-anchor="middle" font-size="11" fill="currentColor">12</text>
<text x="302.0" y="186.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-blue">E</text>
<text x="274.0" y="207" text-anchor="middle" font-size="11" fill="currentColor">11</text>
<text x="302.0" y="207" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="330.0" y="207" text-anchor="middle" font-size="11" fill="currentColor">16</text>
<rect x="390" y="85" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="390" y1="103" x2="474" y2="103" class="s-red"/><line x1="390" y1="129" x2="474" y2="129" class="s-red"/>
<line x1="418.0" y1="85" x2="418.0" y2="103" class="s-red"/><line x1="446.0" y1="85" x2="446.0" y2="103" class="s-red"/>
<line x1="418.0" y1="129" x2="418.0" y2="147" class="s-red"/><line x1="446.0" y1="129" x2="446.0" y2="147" class="s-red"/>
<text x="404.0" y="98" text-anchor="middle" font-size="11" fill="currentColor">16</text>
<text x="432.0" y="98" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="460.0" y="98" text-anchor="middle" font-size="11" fill="currentColor">18</text>
<text x="432.0" y="121.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">F</text>
<text x="404.0" y="142" text-anchor="middle" font-size="11" fill="currentColor">16</text>
<text x="432.0" y="142" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="460.0" y="142" text-anchor="middle" font-size="11" fill="currentColor">18</text>
<rect x="515" y="85" width="84" height="62" rx="6" class="s-red f-red" stroke-width="2"/>
<line x1="515" y1="103" x2="599" y2="103" class="s-red"/><line x1="515" y1="129" x2="599" y2="129" class="s-red"/>
<line x1="543.0" y1="85" x2="543.0" y2="103" class="s-red"/><line x1="571.0" y1="85" x2="571.0" y2="103" class="s-red"/>
<line x1="543.0" y1="129" x2="543.0" y2="147" class="s-red"/><line x1="571.0" y1="129" x2="571.0" y2="147" class="s-red"/>
<text x="529.0" y="98" text-anchor="middle" font-size="11" fill="currentColor">18</text>
<text x="557.0" y="98" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<text x="585.0" y="98" text-anchor="middle" font-size="11" fill="currentColor">23</text>
<text x="557.0" y="121.0" text-anchor="middle" font-size="14" font-weight="bold" class="t-red">G</text>
<text x="529.0" y="142" text-anchor="middle" font-size="11" fill="currentColor">18</text>
<text x="557.0" y="142" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="585.0" y="142" text-anchor="middle" font-size="11" fill="currentColor">23</text>
</svg>
<div class="box tip"><p class="t">Exam tip: layout that earns full marks</p><p>(1) Table of TE (and variance if PERT). (2) Neat AON network with the node box (ES, t, EF / LS, slack, LF). (3) Forward-pass and backward-pass tables, writing the max and min at merges and bursts. (4) Slack column. (5) Critical path highlighted (double line or colour) and the project duration. (6) For PERT: $\sigma_T$, Z and probability. Do not skip the merge calculation lines: they carry method marks.</p></div>

<div class="tool"><p class="tt">PERT / CPM calculator <span>one activity per line: name, duration (or O,M,P), predecessors (comma list or -)</span></p>
<textarea data-x="in" rows="9">A 6 -
B 3 A
C 10 B
D 6 C
E 4 C
F 4 E
H 8 C
G 3 D,F,H</textarea>
<div class="row"><label>Deadline (optional, for PERT probability) <input data-x="dl" type="number" step="any" style="width:7em"></label>
<button class="btn p" data-x="go" type="button">Calculate</button>
<button class="btn" data-x="ex1" type="button">Load slide example</button>
<button class="btn" data-x="ex2" type="button">Load PERT (O,M,P) example</button></div>
<div class="out" data-x="out"></div>
<div data-x="net"></div>
</div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">TE formula</div><div class="bk">(O + 4M + P) / 6</div></div>
<div class="flip"><div class="fr">Activity variance</div><div class="bk">((P - O)/6)^2</div></div>
<div class="flip"><div class="fr">ES at a merge</div><div class="bk">Maximum EF of all predecessors.</div></div>
<div class="flip"><div class="fr">LF at a burst</div><div class="bk">Minimum LS of all successors.</div></div>
<div class="flip"><div class="fr">Slack</div><div class="bk">LS - ES = LF - EF. Zero on the critical path.</div></div>
<div class="flip"><div class="fr">Critical path</div><div class="bk">Longest path; its length is the minimum project duration.</div></div>
<div class="flip"><div class="fr">AON rules</div><div class="bk">One start, one end; nodes have durations; arrows have none; left to right; no loops or dangling activities.</div></div>
<div class="flip"><div class="fr">Project probability</div><div class="bk">Z = (D - T)/sigma_T with sigma_T^2 = sum of critical variances.</div></div>
<div class="flip"><div class="fr">Slide error</div><div class="bk">H precedes G, so LF(H) = 27, slack 0 (not 3). Two critical paths.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`For O = 2, M = 5, P = 14 days, the PERT expected time is`, o: ['5 days', '6 days', '7 days', '7.5 days'], a: 1, w: '(2 + 20 + 14)/6 = 36/6 = 6.'},
    {q: 'For the same activity (O = 2, P = 14), the variance is', o: ['2', '4', '12', '0.33'], a: 1, w: 'sigma = (14 - 2)/6 = 2, variance = 4.'},
    {q: 'In the forward pass, ES of an activity with several predecessors is', o: ['the minimum EF of its predecessors', 'the maximum EF of its predecessors', 'the sum of predecessor durations', 'always 0'], a: 1, w: 'It cannot start until all predecessors have finished.'},
    {q: 'In the backward pass, LF of an activity with several successors is', o: ['the maximum LS of its successors', 'the minimum LS of its successors', 'always the project duration', 'EF + slack of the successors'], a: 1, w: 'It must finish before the earliest-needed successor has to start.'},
    {q: 'An activity has ES = 12, EF = 18, LS = 15, LF = 21. Its slack is', o: ['0', '3', '6', '9'], a: 1, w: 'LS - ES = 3 (= LF - EF).'},
    {q: 'The critical path is', o: ['the shortest path', 'the longest path, which sets the minimum project duration', 'the path with most activities', 'the path with the largest variance only'], a: 1, w: 'Longest path through the network; zero-slack activities.'},
    {q: 'Which is NOT an AON network rule from the slides?', o: ['One start and one end node', 'Arrows have no duration', 'Loops are allowed if short', 'Time flows left to right'], a: 2, w: 'The network must contain no loops or dangling activities.'},
    {q: 'A has 4 days, B 5 days after A, C 3 days after A, D 2 days after B and C. Project duration?', o: ['9', '11', '14', '7'], a: 1, w: 'A-B-D = 4 + 5 + 2 = 11 is the longest path; A-C-D = 9.'},
    {q: 'In the previous question, the slack of C is', o: ['0', '1', '2', '3'], a: 2, w: 'C: ES 4, EF 7; D starts at 9 so LF(C) = 9, LS = 6; slack = 2.'},
    {q: 'An activity with 4 days of slack is delayed by 6 days. The project is delayed by', o: ['0 days', '2 days', '4 days', '6 days'], a: 1, w: 'Only the delay beyond the slack (6 - 4 = 2) passes to the project, assuming no other path changes.'},
    {q: 'Critical path variances are 1, 4 and 4 weeks squared and T = 30 weeks. The probability of finishing in 33 weeks is about', o: ['50%', '84%', '98%', '16%'], a: 1, w: 'sigma_T = sqrt(9) = 3; Z = (33 - 30)/3 = 1; Phi(1) = 0.84.'},
    {q: 'Spot the error: "Project sigma = sum of the standard deviations of critical activities."', o: ['Correct', 'Wrong: add the variances, then take the square root', 'Wrong: multiply the deviations', 'Wrong: use the largest deviation only'], a: 1, w: 'Variances of independent activities add; deviations do not.'},
    {q: 'Your slide gives H (predecessor of G, LS of G = 27) an LF of 30 and slack 3. The correct slack of H is', o: ['3', '2', '0', '8'], a: 2, w: 'LF(H) = LS(G) = 27, LS = 19 = ES, slack 0; H is critical.'},
    {q: 'PERT differs from CPM mainly because PERT', o: ['uses one fixed time per activity', 'uses three time estimates and gives a probability of meeting a date', 'cannot find a critical path', 'is only for construction'], a: 1, w: 'PERT is probabilistic (O, M, P); CPM is deterministic.'},
    {q: 'Two activities have no predecessors. Under the AON rules you should', o: ['leave two start nodes', 'add a dummy Start node of zero duration', 'merge them into one activity', 'delete one'], a: 1, w: 'Only one start node is allowed; a dummy start of duration 0 fixes it.'},
    {q: 'If TE values on the critical path are 4, 6, 6, 2, 5 the expected project time is', o: ['20', '23', '25', '6'], a: 1, w: 'Sum along the critical path: 23.'}
  ],
  exam: [
    {q: String.raw`A project has the following activities (times in days): A 6 (start); B 3 after A; C 10 after B; D 6 after C; E 4 after C; F 4 after E; H 8 after C; G 3 after D, F and H. Draw the AON network, perform the forward and backward pass, compute slack and identify the critical path(s). [Class slide example]`, m: 10, ans: String.raw`<p><b>Network (2 marks):</b> A to B to C; C bursts to D, E and H; E to F; D, F and H merge into G. Use the node box (ES, t, EF / LS, slack, LF).</p>
<p><b>Forward pass (3 marks):</b> A 0-6; B 6-9; C 9-19; D 19-25; E 19-23; H 19-27; F 23-27; G: ES = max(25, 27, 27) = 27, EF = 30. Duration 30 days.</p>
<p><b>Backward pass (3 marks):</b> G LF 30, LS 27. D, F, H: LF = 27 (their only successor is G): LS 21, 23, 19. E: LF = LS(F) = 23, LS 19. C: LF = min(21, 19, 19) = 19, LS 9. B 6-9, A 0-6.</p>
<p><b>Slack and critical path (2 marks):</b> D has slack 2; all others 0. Critical paths: A-B-C-E-F-G and A-B-C-H-G, each 30 days.</p>
<p>Note: the slide's backward table gives H an LF of 30 and slack 3; this is an error because H precedes G. Correct LF(H) = 27, slack 0.</p>`},
    {q: String.raw`For a software project the activities and three time estimates (weeks) are: A (2, 4, 6) start; B (3, 5, 13) after A; C (2, 3, 4) after A; D (4, 6, 8) after B; E (3, 5, 7) after C; F (1, 2, 3) after D and E; G (3, 4, 11) after F. (a) Compute expected times and variances. (b) Find the critical path and expected duration. (c) What is the probability of completing the project within 25 weeks? (d) What deadline gives 95% confidence?`, m: 15, ans: String.raw`<p><b>(a) Expected times and variances (5 marks):</b></p>
<div class="tw"><table><tr><th>Act</th><th>O, M, P</th><th>TE</th><th>Variance</th></tr>
<tr><td>A</td><td>2, 4, 6</td><td>4</td><td>0.444</td></tr><tr><td>B</td><td>3, 5, 13</td><td>6</td><td>2.778</td></tr><tr><td>C</td><td>2, 3, 4</td><td>3</td><td>0.111</td></tr><tr><td>D</td><td>4, 6, 8</td><td>6</td><td>0.444</td></tr><tr><td>E</td><td>3, 5, 7</td><td>5</td><td>0.444</td></tr><tr><td>F</td><td>1, 2, 3</td><td>2</td><td>0.111</td></tr><tr><td>G</td><td>3, 4, 11</td><td>5</td><td>1.778</td></tr></table></div>
<p><b>(b) Critical path (4 marks):</b> forward pass: A 0-4, B 4-10, C 4-7, D 10-16, E 7-12, F max(16, 12) = 16 to 18, G 18-23. Backward: G 18-23, F 16-18, D 10-16, E LF 16 LS 11, B 4-10, C LF 11 LS 8, A 0-4. Slack: C 4, E 4, others 0. Critical path A-B-D-F-G, expected duration 23 weeks.</p>
<p><b>(c) Probability (4 marks):</b> $\sigma_T^2 = 0.444 + 2.778 + 0.444 + 0.111 + 1.778 = 5.556$; $\sigma_T = 2.357$. $Z = (25 - 23)/2.357 = 0.85$; $P \approx 0.80$ (80%).</p>
<p><b>(d) 95% deadline (2 marks):</b> $D = T + 1.645\,\sigma_T = 23 + 1.645 \times 2.357 = 26.9$ weeks, about 27 weeks.</p>`},
    {q: 'Explain PERT. Describe the three time estimates and the formula for expected time. List five uses of PERT charts for a project manager.', m: 5, ans: String.raw`<p><b>PERT (1 mark):</b> Program Evaluation and Review Technique: a scheduling technique to schedule, organise and integrate tasks, drawn as a network of nodes (tasks/milestones with durations) and arrows (dependencies).</p>
<p><b>Estimates (2 marks):</b> optimistic O (shortest likely time, under 5% probability), most likely M (high certainty), pessimistic P (almost certain, e.g. 99%). $T_E = (O + 4M + P)/6$, $\sigma = (P - O)/6$.</p>
<p><b>Uses (2 marks):</b> realistic timetable; focus on critical tasks; identify tasks to shorten if time must be reduced; identify parallel tasks; identify slack in non-critical tasks.</p>`},
    {q: 'Activities: P 3 (start), Q 5 (start), R 2 after P, S 4 after P and Q, T 6 after Q, U 3 after R and S, V 2 after T and U (days). Draw the network following the AON rules, compute ES, EF, LS, LF and slack, and give the critical path.', m: 10, ans: String.raw`<p><b>Network rules (1 mark):</b> P and Q both have no predecessor, so add a dummy Start node (0 days) feeding P and Q; V is the single end node.</p>
<p><b>Table (7 marks):</b></p>
<div class="tw"><table><tr><th>Act</th><th>t</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Slack</th></tr>
<tr><td>P</td><td>3</td><td>0</td><td>3</td><td>2</td><td>5</td><td>2</td></tr>
<tr><td>Q</td><td>5</td><td>0</td><td>5</td><td>0</td><td>5</td><td class="g">0</td></tr>
<tr><td>R</td><td>2</td><td>3</td><td>5</td><td>7</td><td>9</td><td>4</td></tr>
<tr><td>S</td><td>4</td><td>5</td><td>9</td><td>5</td><td>9</td><td class="g">0</td></tr>
<tr><td>T</td><td>6</td><td>5</td><td>11</td><td>6</td><td>12</td><td>1</td></tr>
<tr><td>U</td><td>3</td><td>9</td><td>12</td><td>9</td><td>12</td><td class="g">0</td></tr>
<tr><td>V</td><td>2</td><td>12</td><td>14</td><td>12</td><td>14</td><td class="g">0</td></tr></table></div>
<p>Merge calculations: ES(S) = max(3, 5) = 5; ES(U) = max(5, 9) = 9; ES(V) = max(11, 12) = 12. Burst calculations: LF(Q) = min(LS S, LS T) = min(5, 6) = 5; LF(P) = min(LS R, LS S) = min(7, 5) = 5.</p>
<p><b>Critical path (2 marks):</b> Start-Q-S-U-V, 14 days.</p>`},
    {q: 'Differentiate between PERT and CPM. Why is a Gantt chart alone not enough to manage a schedule?', m: 5, ans: String.raw`<div class="tw"><table><tr><th>PERT</th><th>CPM</th></tr>
<tr><td class="l">Three estimates (O, M, P); probabilistic</td><td class="l">Single fixed duration; deterministic</td></tr>
<tr><td class="l">Uncertain, new work (R&amp;D, software)</td><td class="l">Repetitive, well-known work</td></tr>
<tr><td class="l">Gives expected time, variance, probability of meeting a date</td><td class="l">Gives critical path, slack, time-cost trade-off (crashing)</td></tr>
<tr><td class="l">Event/time oriented</td><td class="l">Activity, time and cost oriented</td></tr></table></div>
<p><b>Gantt (1 mark):</b> a Gantt chart shows when each task runs, but (slides) it does not show the critical path; dependencies can only be indicated by links. Without CPM the manager cannot tell which tasks have slack and which delays will push the end date.</p>`},
    {q: 'In the slide example (critical paths A-B-C-E-F-G and A-B-C-H-G, T = 30, slack of D = 2), the manager can shorten exactly one activity by 2 days at equal cost. Which activity should be chosen and what is the new duration? Justify.', m: 5, ans: String.raw`<p>Shortening a non-critical activity (D) gives nothing. Shortening an activity on only one of the two critical paths (E, F or H) leaves the other path at 30 days, so the project stays 30 days. The activity must lie on <b>both</b> critical paths: A, B, C or G. Choose, say, C (10 to 8 days).</p>
<p>New lengths: A-B-C-E-F-G = 28, A-B-C-H-G = 28, A-B-C-D-G = 6 + 3 + 8 + 6 + 3 = 26. New duration <b>28 days</b>; D's slack stays 2.</p>
<p>Principle: to reduce project time, shorten activities common to all critical paths (or shorten every critical path).</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var EX1 = 'A 6 -\nB 3 A\nC 10 B\nD 6 C\nE 4 C\nF 4 E\nH 8 C\nG 3 D,F,H';
    var EX2 = 'A 2,4,6 -\nB 3,5,13 A\nC 2,3,4 A\nD 4,6,8 B\nE 3,5,7 C\nF 1,2,3 D,E\nG 3,4,11 F';
    function f(x) { var r = Math.round(x * 100) / 100; return String(r); }
    function phi(z) { var x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x); var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y); }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
    function run() {
      var out = q('out'), netEl = q('net'), A = [], idx = {}, err = [], eps = 1e-9;
      netEl.innerHTML = '';
      q('in').value.split('\n').forEach(function (L, i) {
        L = L.trim(); if (!L) return;
        var p = L.split(/\s+/);
        if (p.length < 2) { err.push('Line ' + (i + 1) + ': give a name and a duration.'); return; }
        var nm = p[0], dv = p[1].split(','), d, v = 0, three = false;
        if (dv.length === 3) { var o = +dv[0], m = +dv[1], pe = +dv[2]; if (!(o <= m && m <= pe)) err.push(nm + ': need O <= M <= P.'); d = (o + 4 * m + pe) / 6; v = Math.pow((pe - o) / 6, 2); three = true; }
        else d = +dv[0];
        if (isNaN(d) || d < 0) { err.push(nm + ': bad duration.'); return; }
        if (idx[nm] !== undefined) { err.push('Duplicate activity ' + nm + '.'); return; }
        var pr = (p[2] && p[2] !== '-') ? p[2].split(',').filter(function (s) { return s; }) : [];
        idx[nm] = A.length; A.push({n: nm, d: d, v: v, t: three, pr: pr, su: []});
      });
      A.forEach(function (a) { a.pr.forEach(function (x) { if (idx[x] === undefined) err.push(a.n + ': unknown predecessor ' + x + '.'); else A[idx[x]].su.push(a.n); }); });
      if (!A.length) err.push('Enter at least one activity.');
      if (err.length) { out.innerHTML = '<b>Check input:</b> ' + esc(err.join(' ')); return; }
      var indeg = {}, order = [], qu = [];
      A.forEach(function (a) { indeg[a.n] = a.pr.length; if (!a.pr.length) qu.push(a.n); });
      while (qu.length) { var n = qu.shift(); order.push(n); A[idx[n]].su.forEach(function (s) { indeg[s]--; if (indeg[s] === 0) qu.push(s); }); }
      if (order.length < A.length) { out.innerHTML = '<b>The network has a loop</b> (not allowed in an AON network).'; return; }
      order.forEach(function (n) { var a = A[idx[n]]; a.es = 0; a.lay = 0; a.pr.forEach(function (x) { var b = A[idx[x]]; a.es = Math.max(a.es, b.ef); a.lay = Math.max(a.lay, b.lay + 1); }); a.ef = a.es + a.d; });
      var T = 0; A.forEach(function (a) { T = Math.max(T, a.ef); });
      order.slice().reverse().forEach(function (n) { var a = A[idx[n]]; a.lf = T; a.su.forEach(function (s) { a.lf = Math.min(a.lf, A[idx[s]].ls); }); a.ls = a.lf - a.d; a.sl = a.ls - a.es; a.cr = Math.abs(a.sl) < eps; });
      var paths = [];
      function dfs(n, path) {
        if (paths.length >= 12) return;
        var a = A[idx[n]];
        if (!a.su.length) { paths.push(path.slice()); return; }
        a.su.forEach(function (s) { var b = A[idx[s]]; if (b.cr && Math.abs(b.es - a.ef) < eps) { path.push(s); dfs(s, path); path.pop(); } });
      }
      A.forEach(function (a) { if (!a.pr.length && a.cr) dfs(a.n, [a.n]); });
      var anyT = A.some(function (a) { return a.t; });
      var h = '<div class="tw"><table><tr><th>Act</th><th>t</th>' + (anyT ? '<th>var</th>' : '') + '<th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Slack</th></tr>';
      A.forEach(function (a) { h += '<tr><td>' + esc(a.n) + '</td><td>' + f(a.d) + '</td>' + (anyT ? '<td>' + f(a.v) + '</td>' : '') + '<td>' + f(a.es) + '</td><td>' + f(a.ef) + '</td><td>' + f(a.ls) + '</td><td>' + f(a.lf) + '</td><td class="' + (a.cr ? 'r' : 'g') + '">' + f(a.sl) + '</td></tr>'; });
      h += '</table></div><p><b>Project duration:</b> ' + f(T) + '. <b>Critical path' + (paths.length > 1 ? 's' : '') + ':</b> ' + paths.map(function (p) { return esc(p.join('-')); }).join(' ; ') + '</p>';
      if (anyT) {
        var best = 0; paths.forEach(function (p) { var s = 0; p.forEach(function (n) { s += A[idx[n]].v; }); best = Math.max(best, s); });
        var sd = Math.sqrt(best);
        h += '<p>Variance along the critical path = ' + f(best) + ' (largest if several), sigma = ' + f(sd) + '.';
        var D = parseFloat(q('dl').value);
        if (!isNaN(D) && sd > 0) { var z = (D - T) / sd; h += ' For deadline ' + f(D) + ': Z = ' + f(z) + ', probability = ' + f(phi(z) * 100) + '%.'; }
        h += '</p>';
      }
      out.innerHTML = h;
      var cols = {}, W = 0, H = 0, bw = 86, bh = 56, gx = 112, gy = 72, pos = {};
      A.forEach(function (a) { var c = cols[a.lay] || 0; cols[a.lay] = c + 1; pos[a.n] = {x: 10 + a.lay * gx, y: 10 + c * gy}; W = Math.max(W, pos[a.n].x + bw + 10); H = Math.max(H, pos[a.n].y + bh + 10); });
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="fig" role="img" aria-label="Generated AON network; critical activities in red"><defs><marker id="m5pt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
      A.forEach(function (a) { a.su.forEach(function (sn) { var b = A[idx[sn]], p1 = pos[a.n], p2 = pos[sn], cr = a.cr && b.cr && Math.abs(b.es - a.ef) < eps; s += '<line x1="' + (p1.x + bw) + '" y1="' + (p1.y + bh / 2) + '" x2="' + (p2.x - 2) + '" y2="' + (p2.y + bh / 2) + '" ' + (cr ? 'class="s-red" stroke-width="3"' : 'stroke="currentColor" stroke-dasharray="4 3"') + ' marker-end="url(#m5pt)"/>'; }); });
      A.forEach(function (a) { var p = pos[a.n], c = a.cr ? 'red' : 'blue';
        s += '<rect x="' + p.x + '" y="' + p.y + '" width="' + bw + '" height="' + bh + '" rx="6" class="s-' + c + ' f-' + c + '" stroke-width="2"/>';
        s += '<text x="' + (p.x + bw / 2) + '" y="' + (p.y + 14) + '" text-anchor="middle" font-size="10" fill="currentColor">' + f(a.es) + ' | ' + f(a.d) + ' | ' + f(a.ef) + '</text>';
        s += '<text x="' + (p.x + bw / 2) + '" y="' + (p.y + 33) + '" text-anchor="middle" font-size="13" font-weight="bold" class="t-' + c + '">' + esc(a.n) + '</text>';
        s += '<text x="' + (p.x + bw / 2) + '" y="' + (p.y + 50) + '" text-anchor="middle" font-size="10" fill="currentColor">' + f(a.ls) + ' | ' + f(a.sl) + ' | ' + f(a.lf) + '</text>'; });
      netEl.innerHTML = s + '</svg>';
    }
    q('go').addEventListener('click', run);
    q('ex1').addEventListener('click', function () { q('in').value = EX1; q('dl').value = ''; run(); });
    q('ex2').addEventListener('click', function () { q('in').value = EX2; q('dl').value = '25'; run(); });
    run();
  }
});

COURSE.lessons.push({
  id: 'm5-5',
  mod: 5,
  title: 'Estimation I: decomposition, LOC-based and function-point estimation',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">"How much?" (the last W5HH question) is answered by estimation. Pressman's decomposition techniques size the software in <b>lines of code (LOC)</b> or <b>function points (FP)</b>, then turn size into effort and cost using historical productivity. This lesson covers the estimation options, three-point sizing, a full LOC-based example, function-point counting with all 14 adjustment factors, process-based estimation and reconciling estimates. An FP calculator is at the end.</p>

<h2>1. Why estimation is hard, and the options</h2>
<p>Estimation needs experience, access to historical data and the courage to commit to quantitative predictions when qualitative information is all that exists. Estimation risk grows with <b>project complexity</b>, <b>project size</b> and the degree of <b>structural uncertainty</b>; the availability of <b>historical information</b> reduces it.</p>
<div class="cards">
<div class="card2 red"><b>1. Delay estimation</b>until late in the project (100% accurate after it ends, but useless for planning).</div>
<div class="card2 blue"><b>2. Base on similar projects</b>already completed (works if the new project is truly similar).</div>
<div class="card2 green"><b>3. Decomposition techniques</b>divide and conquer: estimate parts (LOC, FP, process tasks, use cases).</div>
<div class="card2 purple"><b>4. Empirical models</b>formulas from historical data, e.g. COCOMO (next lesson).</div>
</div>
<p>Options 3 and 4 are used together, each as a cross-check on the other.</p>

<h2>2. Software sizing and problem-based estimation</h2>
<p>Size can be estimated by fuzzy-logic sizing (approximate reasoning against past projects), <b>function point sizing</b>, standard-component sizing (counts of screens, reports, modules) or change sizing (for modified software). In <b>problem-based estimation</b>, LOC or FP are used in two ways: as <b>estimation variables</b> to size each element, and as <b>baseline metrics</b> from past projects (LOC/pm or FP/pm) to turn size into effort and cost.</p>
<div class="box formula"><p class="t">Formula: three-point (expected) size</p>
$$S = \frac{s_{opt} + 4\,s_m + s_{pess}}{6}$$
<p>Then $\text{Effort (pm)} = \dfrac{\text{Size}}{\text{Productivity}}$ and $\text{Cost} = \text{Effort} \times \text{labour rate}$ (or $\text{Size} \times \text{cost per unit}$). The same beta-weighted average as PERT.</p></div>
<svg viewBox="0 0 640 120" class="fig" role="img" aria-label="Estimation pipeline: scope, decompose, size each part, apply productivity, effort and cost, cross-check">
<defs><marker id="m5a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<g font-size="11" text-anchor="middle">
<rect x="5" y="35" width="95" height="50" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="52" y="57" class="t-blue">Bounded</text><text x="52" y="72" class="t-blue">scope</text>
<rect x="130" y="35" width="95" height="50" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="177" y="57" class="t-teal">Decompose</text><text x="177" y="72" class="t-teal">functions</text>
<rect x="255" y="35" width="105" height="50" rx="8" class="s-green f-green" stroke-width="2"/><text x="307" y="57" class="t-green">Size each part</text><text x="307" y="72" class="t-green">(opt, m, pess)</text>
<rect x="390" y="35" width="110" height="50" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="445" y="57" class="t-amber">/ productivity</text><text x="445" y="72" class="t-amber">(LOC/pm, FP/pm)</text>
<rect x="530" y="35" width="105" height="50" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="582" y="57" class="t-purple">Effort, cost</text><text x="582" y="72" class="t-purple">cross-check</text>
</g>
<g stroke="currentColor" stroke-width="1.5"><line x1="100" y1="60" x2="128" y2="60" marker-end="url(#m5a5)"/><line x1="225" y1="60" x2="253" y2="60" marker-end="url(#m5a5)"/><line x1="360" y1="60" x2="388" y2="60" marker-end="url(#m5a5)"/><line x1="500" y1="60" x2="528" y2="60" marker-end="url(#m5a5)"/></g>
<text x="320" y="110" text-anchor="middle" font-size="11" class="t-mute">LOC needs detailed functional decomposition; FP decomposes by information domain values instead</text>
</svg>

<div class="wex"><p class="lab">Worked example 1 (Pressman's CAD example): three-point size</p>
<p class="q">For the 3D geometric analysis function of a mechanical CAD package, optimistic = 4600 LOC, most likely = 6900 LOC, pessimistic = 8600 LOC. Find the expected size.</p>
<p class="sol">Solution</p>
<ol><li>$S = (4600 + 4 \times 6900 + 8600)/6$.</li>
<li>$= (4600 + 27600 + 8600)/6 = 40800/6 = 6800$ LOC.</li></ol>
<p class="ans">Answer: 6800 LOC.</p></div>

<div class="wex"><p class="lab">Worked example 2 (Pressman): LOC-based estimation</p>
<p class="q">The CAD functions have expected sizes: user interface and control 2300; 2D geometric analysis 5300; 3D geometric analysis 6800; database management 3350; graphics display 4950; peripheral control 2100; design analysis 8400 LOC. Historical productivity is 620 LOC/pm and the burdened labour rate is Rs 1,00,000 per person-month. Estimate effort and cost.</p>
<p class="sol">Solution</p>
<ol><li>Total size $= 2300 + 5300 + 6800 + 3350 + 4950 + 2100 + 8400 = 33{,}200$ LOC.</li>
<li>Effort $= 33200 / 620 = 53.5 \approx 54$ person-months.</li>
<li>Cost per LOC $= 1{,}00{,}000 / 620 \approx$ Rs 161; total cost $\approx 53.5 \times 1{,}00{,}000 =$ Rs 53.5 lakh.</li>
<li>Round sensibly: estimates are not precise enough for more digits.</li></ol>
<p class="ans">Answer: about 33,200 LOC, 54 person-months, about Rs 54 lakh. (Pressman, with a labour rate of 8000 dollars/month, gets 54 pm and about 431,000 dollars.)</p></div>

<h2>3. Function points</h2>
<div class="box def"><p class="t">Function point (FP) metric (Albrecht; Pressman ch. 23)</p><p>FP measures the <b>functionality delivered</b> to the user, independent of programming language, from countable measures of the <b>information domain</b> and a qualitative assessment of complexity. Uses: estimate cost or effort, predict errors found in testing, forecast components or LOC.</p></div>
<div class="tw"><table>
<tr><th>Information domain value</th><th class="l">What to count</th><th>Simple</th><th>Average</th><th>Complex</th></tr>
<tr><td class="b">External inputs (EI)</td><td class="l">Distinct user or application inputs that provide data or control, often updating ILFs (forms, transactions)</td><td>3</td><td>4</td><td>6</td></tr>
<tr><td class="g">External outputs (EO)</td><td class="l">Derived data given to the user: reports, screens, error messages (not each data item)</td><td>4</td><td>5</td><td>7</td></tr>
<tr><td class="y">External inquiries (EQ)</td><td class="l">Online input that produces an immediate online output, often retrieved from an ILF</td><td>3</td><td>4</td><td>6</td></tr>
<tr><td class="p">Internal logical files (ILF)</td><td class="l">Logical groups of data inside the boundary, maintained via EIs (tables, master files)</td><td>7</td><td>10</td><td>15</td></tr>
<tr><td class="r">External interface files (EIF)</td><td class="l">Logical groups of data outside the boundary, used by the application</td><td>5</td><td>7</td><td>10</td></tr>
</table></div>
<div class="box formula"><p class="t">Formula</p>
$$\text{count total (UFP)} = \sum (\text{count} \times \text{weight}), \qquad FP = \text{count total} \times \left[0.65 + 0.01 \sum_{i=1}^{14} F_i\right]$$
<p>Each $F_i$ is rated 0 (not important) to 5 (absolutely essential), so $\sum F_i$ is 0 to 70 and the value adjustment factor $VAF = 0.65 + 0.01\sum F_i$ lies between <b>0.65 and 1.35</b> (FP can be 35% below or above the count total).</p></div>
<div class="tw"><table>
<tr><th>#</th><th class="l">The 14 value adjustment questions</th><th>#</th><th class="l"></th></tr>
<tr><td>1</td><td class="l">Reliable backup and recovery?</td><td>8</td><td class="l">ILFs updated online?</td></tr>
<tr><td>2</td><td class="l">Specialised data communications?</td><td>9</td><td class="l">Inputs, outputs, files or inquiries complex?</td></tr>
<tr><td>3</td><td class="l">Distributed processing?</td><td>10</td><td class="l">Internal processing complex?</td></tr>
<tr><td>4</td><td class="l">Performance critical?</td><td>11</td><td class="l">Code designed to be reusable?</td></tr>
<tr><td>5</td><td class="l">Runs in an existing heavily used environment?</td><td>12</td><td class="l">Conversion and installation in the design?</td></tr>
<tr><td>6</td><td class="l">Online data entry?</td><td>13</td><td class="l">Multiple installations in different organisations?</td></tr>
<tr><td>7</td><td class="l">Data entry over multiple screens or operations?</td><td>14</td><td class="l">Designed for change and ease of use?</td></tr>
</table></div>
<svg viewBox="0 0 640 200" class="fig" role="img" aria-label="Application boundary with external inputs, outputs and inquiries crossing it, internal logical files inside and external interface files outside">
<defs><marker id="m5a5b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="200" y="15" width="260" height="170" rx="12" class="s-acc f-acc" stroke-width="2" stroke-dasharray="6 4"/>
<text x="330" y="35" text-anchor="middle" font-size="12" class="t-acc" font-weight="bold">application boundary</text>
<rect x="260" y="115" width="140" height="45" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="330" y="142" text-anchor="middle" font-size="12" class="t-purple">ILF (inside)</text>
<rect x="500" y="115" width="130" height="45" rx="6" class="s-red f-red" stroke-width="2"/><text x="565" y="135" text-anchor="middle" font-size="12" class="t-red">EIF</text><text x="565" y="150" text-anchor="middle" font-size="10" class="t-red">other system's data</text>
<rect x="15" y="70" width="110" height="50" rx="6" class="s-gray f-gray" stroke-width="2"/><text x="70" y="100" text-anchor="middle" font-size="12" fill="currentColor">User</text>
<line x1="125" y1="62" x2="258" y2="62" class="s-blue" stroke-width="2" marker-end="url(#m5a5b)"/><text x="160" y="56" font-size="11" class="t-blue">EI</text>
<line x1="258" y1="92" x2="127" y2="92" class="s-green" stroke-width="2" marker-end="url(#m5a5b)"/><text x="160" y="86" font-size="11" class="t-green">EO</text>
<line x1="125" y1="112" x2="200" y2="112" class="s-amber" stroke-width="2"/><line x1="200" y1="118" x2="127" y2="118" class="s-amber" stroke-width="2" marker-end="url(#m5a5b)"/><text x="150" y="133" font-size="11" class="t-amber">EQ (in + out)</text>
<line x1="498" y1="137" x2="402" y2="137" class="s-red" stroke-width="2" marker-end="url(#m5a5b)"/>
</svg>

<div class="wex"><p class="lab">Worked example 3 (Pressman's SafeHome function): basic FP</p>
<p class="q">A function has 3 external inputs, 2 external outputs, 2 external inquiries, 1 internal logical file and 4 external interface files, all of simple complexity. The 14 factors sum to 46. Compute FP.</p>
<p class="sol">Solution</p>
<ol><li>Count total $= 3(3) + 2(4) + 2(3) + 1(7) + 4(5) = 9 + 8 + 6 + 7 + 20 = 50$.</li>
<li>$VAF = 0.65 + 0.01 \times 46 = 1.11$.</li>
<li>$FP = 50 \times 1.11 = 55.5 \approx 56$.</li></ol>
<p class="ans">Answer: FP = 56.</p></div>

<div class="wex"><p class="lab">Worked example 4: FP for a Retail Inventory Management System</p>
<p class="q">RIMS has 10 average EIs, 8 average EOs, 6 simple EQs, 5 average ILFs and 3 simple EIFs. The 14 factors sum to 42. Productivity is 8 FP per person-month. Find FP and effort.</p>
<p class="sol">Solution</p>
<ol><li>EI $10 \times 4 = 40$; EO $8 \times 5 = 40$; EQ $6 \times 3 = 18$; ILF $5 \times 10 = 50$; EIF $3 \times 5 = 15$. Count total $= 163$.</li>
<li>$VAF = 0.65 + 0.42 = 1.07$; $FP = 163 \times 1.07 = 174.4 \approx 174$.</li>
<li>Effort $= 174.4 / 8 = 21.8 \approx 22$ person-months.</li></ol>
<p class="ans">Answer: about 174 FP and 22 person-months.</p></div>

<div class="wex"><p class="lab">Worked example 5 (Pressman's CAD example): FP-based estimation</p>
<p class="q">Three-point counts (opt, likely, pess) for the CAD package: EI (20, 24, 30), EO (12, 15, 22), EQ (16, 22, 28), ILF (4, 4, 5), EIF (2, 2, 3), all average. The 14 factors are 4, 2, 0, 4, 3, 4, 5, 3, 5, 5, 4, 3, 5, 5. Productivity 6.5 FP/pm. Estimate FP and effort.</p>
<p class="sol">Solution</p>
<ol><li>Expected counts: EI $(20+96+30)/6 = 24.33$; EO $(12+60+22)/6 = 15.67$; EQ $(16+88+28)/6 = 22$; ILF $(4+16+5)/6 = 4.17$; EIF $(2+8+3)/6 = 2.17$.</li>
<li>Weighted (average weights 4, 5, 4, 10, 7): $97.3 + 78.3 + 88.0 + 41.7 + 15.2 = 320.5 \approx 320$.</li>
<li>$\sum F_i = 52$, so $VAF = 1.17$ and $FP = 320 \times 1.17 = 374.4 \approx 375$.</li>
<li>Effort $= 375 / 6.5 = 57.7 \approx 58$ person-months.</li></ol>
<p class="ans">Answer: about 375 FP and 58 person-months (compare 54 pm from the LOC estimate).</p></div>
<div class="box danger"><p class="t">Textbook check</p><p>Pressman's Figure 26.3 prints a weight of 5 for external inquiries, but the average EQ weight is 4, and his own FP column (88 = 22 x 4) uses 4. Use the standard weights table: EQ average = 4.</p></div>

<h2>4. Process-based and use-case-based estimation</h2>
<p><b>Process-based estimation</b>: decompose the process into a small set of tasks; for each <b>product function</b> estimate the effort for each <b>framework activity</b> (communication, planning, risk analysis, engineering, construction/release, customer evaluation). Apply labour rates (senior staff cost more in early activities). Pressman's CAD example gives about 46 person-months this way.</p>
<p><b>Use-case-based estimation</b> sizes from use cases (number of use cases, scenarios, pages, adjusted for the level of the use case in the structural hierarchy); it is less reliable because use cases have no standard size or form.</p>

<h2>5. Reconciling estimates</h2>
<div class="tw"><table>
<tr><th>Technique (CAD example)</th><th>Effort (person-months)</th></tr>
<tr><td class="l">LOC-based</td><td>54</td></tr>
<tr><td class="l">FP-based</td><td>58</td></tr>
<tr><td class="l">Process-based</td><td>46</td></tr>
<tr class="hl"><td class="l">Average</td><td>about 53</td></tr>
</table></div>
<p>Variation from the average is about 13% at most, which is reasonable. If estimates differ widely, the usual causes are that the scope was not adequately understood or was misinterpreted, or that the productivity data is inappropriate, obsolete or misapplied. Then investigate before committing.</p>
<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Using the complex weights for everything: read the complexity given for each value.</li>
<li>Forgetting that FP = count total x VAF: the count total alone is the <b>unadjusted</b> FP.</li>
<li>Writing VAF as $0.65 \times 0.01 \sum F_i$ (multiply) instead of $0.65 + 0.01\sum F_i$ (add).</li>
<li>Dividing productivity by size: effort = size / productivity, not productivity / size.</li>
<li>Counting each field of a report as an output: a report is one EO.</li></ul></div>
<div class="cards">
<div class="card2 blue"><b>LOC: for</b>easy to count after the fact; many models and data use it.</div>
<div class="card2 red"><b>LOC: against</b>language dependent; penalises short well-designed programs; hard to estimate early.</div>
<div class="card2 green"><b>FP: for</b>language independent; based on data known early (requirements).</div>
<div class="card2 amber"><b>FP: against</b>counting is subjective; FP has no direct physical meaning.</div>
</div>

<div class="tool"><p class="tt">Function point calculator <span>counts, complexity, 14 factors, productivity</span></p>
<div class="row"><label>EI <input data-x="c0" type="number" min="0" value="10" style="width:5em"></label><select data-x="w0"><option value="0">simple</option><option value="1" selected>average</option><option value="2">complex</option></select>
<label>EO <input data-x="c1" type="number" min="0" value="8" style="width:5em"></label><select data-x="w1"><option value="0">simple</option><option value="1" selected>average</option><option value="2">complex</option></select></div>
<div class="row"><label>EQ <input data-x="c2" type="number" min="0" value="6" style="width:5em"></label><select data-x="w2"><option value="0" selected>simple</option><option value="1">average</option><option value="2">complex</option></select>
<label>ILF <input data-x="c3" type="number" min="0" value="5" style="width:5em"></label><select data-x="w3"><option value="0">simple</option><option value="1" selected>average</option><option value="2">complex</option></select></div>
<div class="row"><label>EIF <input data-x="c4" type="number" min="0" value="3" style="width:5em"></label><select data-x="w4"><option value="0" selected>simple</option><option value="1">average</option><option value="2">complex</option></select></div>
<div class="row"><label>14 factors F1..F14 (0-5, comma separated) <input data-x="fi" type="text" value="3,3,3,3,3,3,3,3,3,3,3,3,3,3" style="width:20em"></label></div>
<div class="row"><label>Productivity (FP/pm) <input data-x="pr" type="number" step="any" value="8" style="width:6em"></label><label>Cost per pm (Rs) <input data-x="rt" type="number" step="any" value="100000" style="width:8em"></label><button class="btn p" data-x="go" type="button">Compute FP</button></div>
<div class="out" data-x="out"></div>
</div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Expected size</div><div class="bk">S = (s_opt + 4 s_m + s_pess)/6</div></div>
<div class="flip"><div class="fr">FP formula</div><div class="bk">FP = count total x [0.65 + 0.01 x sum of 14 Fi]</div></div>
<div class="flip"><div class="fr">Range of VAF</div><div class="bk">0.65 to 1.35</div></div>
<div class="flip"><div class="fr">Five information domain values</div><div class="bk">EI, EO, EQ, ILF, EIF</div></div>
<div class="flip"><div class="fr">Average weights</div><div class="bk">EI 4, EO 5, EQ 4, ILF 10, EIF 7</div></div>
<div class="flip"><div class="fr">Simple weights</div><div class="bk">EI 3, EO 4, EQ 3, ILF 7, EIF 5</div></div>
<div class="flip"><div class="fr">Complex weights</div><div class="bk">EI 6, EO 7, EQ 6, ILF 15, EIF 10</div></div>
<div class="flip"><div class="fr">Effort from size</div><div class="bk">Effort (pm) = size / productivity (LOC/pm or FP/pm)</div></div>
<div class="flip"><div class="fr">Four estimation options</div><div class="bk">Delay; similar projects; decomposition; empirical models.</div></div>
<div class="flip"><div class="fr">Why estimates disagree</div><div class="bk">Scope misunderstood, or productivity data inappropriate, obsolete or misapplied.</div></div>
</div>
`,
  quiz: [
    {q: 'An ILF of average complexity has weight', o: ['4', '7', '10', '15'], a: 2, w: 'ILF weights: 7 simple, 10 average, 15 complex.'},
    {q: 'The value adjustment factor ranges from', o: ['0 to 1', '0.65 to 1.35', '0.5 to 1.5', '1 to 70'], a: 1, w: '0.65 + 0.01 x (0 to 70).'},
    {q: 'Count total = 200 and the 14 factors sum to 35. FP =', o: ['200', '170', '135', '270'], a: 0, w: 'VAF = 0.65 + 0.35 = 1.00, so FP = 200.'},
    {q: 'Count total = 120 and sum Fi = 40. FP =', o: ['126', '120', '162', '78'], a: 0, w: 'VAF = 1.05; 120 x 1.05 = 126.'},
    {q: 'Which is an external inquiry?', o: ['A monthly sales report', 'A search box that shows a product\'s stock immediately', 'The product master table', 'A supplier\'s price file read by the system'], a: 1, w: 'An EQ is an online input producing an immediate online output. Report = EO, table = ILF, supplier file = EIF.'},
    {q: 'A file maintained by another system but read by ours is a', o: ['ILF', 'EIF', 'EI', 'EO'], a: 1, w: 'External interface file: data outside the boundary used by the application.'},
    {q: 'Optimistic 300, most likely 450, pessimistic 900 LOC. Expected size?', o: ['450', '500', '550', '600'], a: 1, w: '(300 + 1800 + 900)/6 = 3000/6 = 500.'},
    {q: 'Size 24,000 LOC, productivity 600 LOC/pm. Effort?', o: ['40 pm', '400 pm', '14.4 pm', '4 pm'], a: 0, w: '24000 / 600 = 40 person-months.'},
    {q: 'FP = 300 and productivity is 7.5 FP/pm. Effort?', o: ['2250 pm', '40 pm', '30 pm', '22.5 pm'], a: 1, w: '300 / 7.5 = 40.'},
    {q: 'Which is an advantage of FP over LOC?', o: ['FP is language independent and can be estimated from requirements', 'FP can be counted automatically from code', 'FP has no subjectivity', 'FP equals LOC in every language'], a: 0, w: 'FP uses information-domain data known early and does not depend on language.'},
    {q: '4 simple EIs, 3 average EOs, 2 average ILFs, nothing else. Count total?', o: ['47', '50', '39', '62'], a: 0, w: '4x3 + 3x5 + 2x10 = 12 + 15 + 20 = 47.'},
    {q: 'Spot the error: "VAF = 0.65 x 0.01 x sum Fi, so with sum Fi = 50, VAF = 0.325."', o: ['Correct', 'Wrong: VAF = 0.65 + 0.01 x 50 = 1.15', 'Wrong: VAF = 0.65 + 50 = 50.65', 'Wrong: VAF = 0.01 x 50 = 0.5'], a: 1, w: 'It is an addition: 0.65 + 0.50 = 1.15.'},
    {q: 'In problem-based estimation, LOC and FP are used as', o: ['only test metrics', 'estimation variables to size each element, and baseline productivity metrics from past projects', 'risk drivers', 'schedule milestones'], a: 1, w: 'Pressman 26.6.2: two uses, sizing and baseline metrics.'},
    {q: 'LOC-based gives 54 pm, FP-based 58 pm, process-based 46 pm. A sensible conclusion is', o: ['the estimates disagree wildly; restart', 'they are reasonably close (average about 53 pm); proceed with checks', 'take the smallest to please the client', 'take the largest always'], a: 1, w: 'Maximum deviation about 13% from the average is reasonable agreement.'},
    {q: 'Which is NOT one of Pressman\'s four estimation options?', o: ['Delay estimation until late in the project', 'Base estimates on similar completed projects', 'Use decomposition techniques', 'Ask the customer to set the effort'], a: 3, w: 'The fourth option is empirical estimation models.'}
  ],
  exam: [
    {q: 'Explain the function point metric. List the information domain values with their weights and the 14 value adjustment factors. Give the formula for FP.', m: 10, ans: String.raw`<p><b>Definition (2 marks):</b> FP measures the functionality delivered by a system, independent of language, from countable information domain values and a qualitative complexity assessment (Albrecht). Used to estimate effort and cost, predict errors and forecast LOC.</p>
<p><b>Information domain values (3 marks):</b> EI (external inputs: data or control from users or other applications), EO (external outputs: reports, screens, error messages), EQ (external inquiries: online input with immediate output), ILF (internal logical files maintained inside the boundary), EIF (external interface files: data outside the boundary used by the application). Weights simple/average/complex: EI 3/4/6, EO 4/5/7, EQ 3/4/6, ILF 7/10/15, EIF 5/7/10.</p>
<p><b>14 factors (3 marks):</b> backup and recovery; data communications; distributed processing; performance critical; heavily used environment; online data entry; multi-screen input; online update of ILFs; complex inputs/outputs/files/inquiries; complex internal processing; reusable code; conversion and installation; multiple installations; designed for change and ease of use. Each rated 0 to 5.</p>
<p><b>Formula (2 marks):</b> $FP = \text{count total} \times [0.65 + 0.01\sum F_i]$, VAF between 0.65 and 1.35.</p>`},
    {q: 'A library management system has 8 external inputs (average), 6 external outputs (complex), 5 external inquiries (simple), 4 internal logical files (average) and 2 external interface files (average). All 14 adjustment factors are rated 3 (average). Compute the FP. If productivity is 6 FP per person-month and the labour rate is Rs 90,000 per person-month, estimate effort and cost.', m: 10, ans: String.raw`<p><b>Count total (4 marks):</b> EI $8 \times 4 = 32$; EO $6 \times 7 = 42$; EQ $5 \times 3 = 15$; ILF $4 \times 10 = 40$; EIF $2 \times 7 = 14$. Count total $= 143$.</p>
<p><b>VAF (2 marks):</b> $\sum F_i = 14 \times 3 = 42$; $VAF = 0.65 + 0.42 = 1.07$.</p>
<p><b>FP (2 marks):</b> $FP = 143 \times 1.07 = 153.0$ (153.01).</p>
<p><b>Effort and cost (2 marks):</b> effort $= 153.0/6 = 25.5$ person-months; cost $= 25.5 \times 90{,}000 \approx$ Rs 22.95 lakh.</p>`},
    {q: 'Describe LOC-based estimation with an example. The functions of a system have three-point size estimates (opt, likely, pess) in LOC: F1 (1500, 2000, 3100), F2 (2800, 3500, 4800), F3 (900, 1200, 1500). Productivity is 500 LOC/pm. Estimate total size and effort.', m: 10, ans: String.raw`<p><b>Method (4 marks):</b> bound the scope; decompose it into functions (decomposition must be detailed for LOC); estimate optimistic, most likely and pessimistic LOC for each; compute expected size $S = (s_{opt} + 4s_m + s_{pess})/6$; sum; divide by historical productivity (LOC/pm, from projects of the same domain) to get effort; multiply by labour rate for cost; cross-check with another technique.</p>
<p><b>Calculation (6 marks):</b></p>
<ul><li>F1: $(1500 + 8000 + 3100)/6 = 12600/6 = 2100$ LOC.</li>
<li>F2: $(2800 + 14000 + 4800)/6 = 21600/6 = 3600$ LOC.</li>
<li>F3: $(900 + 4800 + 1500)/6 = 7200/6 = 1200$ LOC.</li>
<li>Total $= 6900$ LOC; effort $= 6900/500 = 13.8 \approx 14$ person-months.</li></ul>`},
    {q: 'Compare LOC and FP as size measures for estimation.', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Aspect</th><th class="l">LOC</th><th class="l">FP</th></tr>
<tr><td>Basis</td><td class="l">Physical size of code</td><td class="l">Functionality from the user's view (information domain)</td></tr>
<tr><td>Language</td><td class="l">Dependent; penalises concise languages</td><td class="l">Independent</td></tr>
<tr><td>When available</td><td class="l">Accurate only after coding; hard to estimate early</td><td class="l">From requirements/analysis model, early</td></tr>
<tr><td>Counting</td><td class="l">Easy, automatic (but needs counting rules)</td><td class="l">Needs trained counters; partly subjective</td></tr>
<tr><td>Decomposition</td><td class="l">Detailed functional decomposition needed</td><td class="l">Decompose by information domain values</td></tr></table></div>`},
    {q: 'Explain why estimates from different techniques should be reconciled. The LOC, FP and process-based estimates for a project are 54, 58 and 46 person-months. Comment.', m: 5, ans: String.raw`<p>No estimation technique is reliable on its own; Pressman says every estimate must be cross-checked with another approach. If independent techniques agree, confidence increases; if they disagree widely, scope may be misunderstood or productivity data may be inappropriate, obsolete or misapplied, and must be investigated.</p>
<p>Average $= (54 + 58 + 46)/3 = 52.7 \approx 53$ pm. Largest deviation: $46$ is $6.7$ below the average (about 13%); 58 is about 10% above. This is reasonable agreement, so about 53 person-months can be used, with the spread kept as contingency.</p>`},
    {q: 'A small web app has 3 simple EIs, 2 simple EOs, 2 simple EQs, 1 simple ILF and 4 simple EIFs. The adjustment factors sum to 46. Compute FP and explain what the VAF value means.', m: 5, ans: String.raw`<p>Count total $= 3(3) + 2(4) + 2(3) + 1(7) + 4(5) = 50$. $VAF = 0.65 + 0.46 = 1.11$. $FP = 50 \times 1.11 = 55.5 \approx 56$.</p>
<p>VAF 1.11 means the system's general characteristics (backup, performance, online entry, etc.) make it about 11% more demanding than an average system with the same counts; VAF can adjust the count by -35% to +35%.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var W = [[3, 4, 6], [4, 5, 7], [3, 4, 6], [7, 10, 15], [5, 7, 10]], N = ['EI', 'EO', 'EQ', 'ILF', 'EIF'];
    function r2(x) { return Math.round(x * 100) / 100; }
    function run() {
      var tot = 0, rows = '';
      for (var i = 0; i < 5; i++) {
        var c = parseFloat(q('c' + i).value) || 0, w = W[i][+q('w' + i).value];
        tot += c * w; rows += '<tr><td>' + N[i] + '</td><td>' + c + '</td><td>' + w + '</td><td>' + r2(c * w) + '</td></tr>';
      }
      var F = q('fi').value.split(/[ ,]+/).filter(function (s) { return s !== ''; }).map(Number);
      if (F.length !== 14 || F.some(function (x) { return isNaN(x) || x < 0 || x > 5; })) { q('out').innerHTML = '<b>Enter exactly 14 factor values, each 0 to 5.</b> You gave ' + F.length + '.'; return; }
      var s = F.reduce(function (a, b) { return a + b; }, 0), vaf = 0.65 + 0.01 * s, fp = tot * vaf;
      var pr = parseFloat(q('pr').value), rt = parseFloat(q('rt').value), h = '<div class="tw"><table><tr><th>Value</th><th>Count</th><th>Weight</th><th>Product</th></tr>' + rows + '<tr class="hl"><td>Count total</td><td></td><td></td><td>' + r2(tot) + '</td></tr></table></div>';
      h += '<p>Sum of Fi = ' + s + ', VAF = 0.65 + 0.01 x ' + s + ' = ' + r2(vaf) + '. <b>FP = ' + r2(tot) + ' x ' + r2(vaf) + ' = ' + r2(fp) + '</b></p>';
      if (pr > 0) { var e = fp / pr; h += '<p>Effort = ' + r2(fp) + ' / ' + pr + ' = <b>' + r2(e) + ' person-months</b>' + (rt > 0 ? '; cost = Rs ' + Math.round(e * rt).toLocaleString('en-IN') : '') + '.</p>'; }
      q('out').innerHTML = h;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm5-6',
  mod: 5,
  title: 'Estimation II: COCOMO, agile estimation, make/buy and data analytics',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Empirical estimation models turn a size (KLOC or FP) into effort and duration using formulas fitted to data from past projects. This lesson covers the general structure of such models, <b>COCOMO</b> (basic and intermediate, with a look at COCOMO II), the software equation, estimation in agile projects, the make/buy decision tree, and the syllabus topic <b>data analytics and software project estimation</b> (regression, analogy, accuracy measures). A COCOMO calculator is at the end.</p>

<h2>1. Structure of empirical models</h2>
<div class="box formula"><p class="t">General form</p>
$$E = A + B \times (e_v)^C$$
<p>$A$, $B$, $C$ are constants fitted to historical data, $e_v$ is the estimation variable (LOC or FP). Because they come from a limited sample of projects, an empirical model <b>must be calibrated</b> to local conditions before use.</p></div>

<h2>2. Basic COCOMO (Boehm, 1981)</h2>
<div class="box def"><p class="t">Three development modes</p>
<div class="cards">
<div class="card2 green"><b>Organic</b>small team, familiar application, flexible requirements, in-house (e.g. payroll, library system). Up to about 50 KLOC.</div>
<div class="card2 amber"><b>Semi-detached</b>medium size, mixed experience, some rigid requirements (e.g. compiler, DBMS, inventory system).</div>
<div class="card2 red"><b>Embedded</b>tight hardware, software and operational constraints (e.g. avionics, ATM network, medical device, flight control).</div>
</div></div>
<div class="box formula"><p class="t">Basic COCOMO formulas</p>
$$E = a\,(KLOC)^{b} \text{ person-months}, \qquad D = c\,E^{d} \text{ months}, \qquad \text{Staff} = \frac{E}{D}, \qquad \text{Productivity} = \frac{KLOC}{E}$$
<div class="tw"><table><tr><th>Mode</th><th>a</th><th>b</th><th>c</th><th>d</th><th>Intermediate a</th></tr>
<tr><td class="g">Organic</td><td>2.4</td><td>1.05</td><td>2.5</td><td>0.38</td><td>3.2</td></tr>
<tr><td class="y">Semi-detached</td><td>3.0</td><td>1.12</td><td>2.5</td><td>0.35</td><td>3.0</td></tr>
<tr><td class="r">Embedded</td><td>3.6</td><td>1.20</td><td>2.5</td><td>0.32</td><td>2.8</td></tr></table></div>
<p>Because $b &gt; 1$, effort grows faster than size (diseconomy of scale): doubling the size more than doubles the effort.</p></div>
<svg viewBox="0 0 600 260" class="fig" role="img" aria-label="Basic COCOMO effort against KLOC for organic, semi-detached and embedded modes">
<line x1="60" y1="220" x2="570" y2="220" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="220" x2="60" y2="15" stroke="currentColor" stroke-width="1.5"/>
<g font-size="10" fill="currentColor" text-anchor="middle"><text x="60" y="235">0</text><text x="160" y="235">20</text><text x="260" y="235">40</text><text x="360" y="235">60</text><text x="460" y="235">80</text><text x="560" y="235">100</text></g>
<g font-size="10" fill="currentColor" text-anchor="end"><text x="55" y="223">0</text><text x="55" y="123">500</text><text x="55" y="23">1000</text></g>
<text x="315" y="254" text-anchor="middle" font-size="12" fill="currentColor">size (KLOC)</text>
<text x="18" y="120" text-anchor="middle" font-size="12" fill="currentColor" transform="rotate(-90 18 120)">effort (pm)</text>
<path d="M60,220.0 L110,214.6 L160,208.8 L210,202.9 L260,196.9 L310,190.8 L360,184.7 L410,178.4 L460,172.2 L510,165.9 L560,159.6" class="s-green" fill="none" stroke-width="3"/>
<path d="M60,220.0 L110,212.1 L160,202.8 L210,192.9 L260,182.6 L310,172.0 L360,161.2 L410,150.1 L460,138.8 L510,127.3 L560,115.7" class="s-amber" fill="none" stroke-width="3"/>
<path d="M60,220.0 L110,208.6 L160,193.8 L210,177.4 L260,159.8 L310,141.3 L360,122.0 L410,102.1 L460,81.6 L510,60.6 L560,39.1" class="s-red" fill="none" stroke-width="3"/>
<text x="565" y="160" font-size="11" class="t-green">organic 302</text>
<text x="565" y="116" font-size="11" class="t-amber">semi 523</text>
<text x="500" y="40" font-size="11" class="t-red" text-anchor="end">embedded 905</text>
</svg>

<div class="wex"><p class="lab">Worked example 1: basic COCOMO, organic</p>
<p class="q">An organic project is estimated at 32 KLOC. Find effort, duration, average staff and productivity.</p>
<p class="sol">Solution</p>
<ol><li>$E = 2.4 \times 32^{1.05}$. $32^{1.05} = 38.06$, so $E = 91.3$ person-months.</li>
<li>$D = 2.5 \times 91.3^{0.38}$. $91.3^{0.38} = 5.56$, so $D = 13.9$ months.</li>
<li>Staff $= 91.3/13.9 = 6.6$, about 7 people.</li>
<li>Productivity $= 32000/91.3 = 350$ LOC per person-month.</li></ol>
<p class="ans">Answer: about 91 pm, 13.9 months, 7 people, 350 LOC/pm.</p></div>

<div class="wex"><p class="lab">Worked example 2: the same size in three modes</p>
<p class="q">Compare a 50 KLOC project in all three modes.</p>
<p class="sol">Solution</p>
<ol><li>Organic: $E = 2.4 \times 50^{1.05} = 145.9$ pm; $D = 2.5 \times 145.9^{0.38} = 16.6$ months; staff 8.8.</li>
<li>Semi-detached: $E = 3.0 \times 50^{1.12} = 239.9$ pm; $D = 2.5 \times 239.9^{0.35} = 17.0$ months; staff 14.1.</li>
<li>Embedded: $E = 3.6 \times 50^{1.20} = 393.6$ pm; $D = 2.5 \times 393.6^{0.32} = 16.9$ months; staff 23.3.</li></ol>
<p class="ans">Answer: effort rises from 146 to 240 to 394 pm, but duration stays about 17 months; the extra effort shows up as a larger team.</p></div>

<h2>3. Intermediate COCOMO</h2>
<p>Basic COCOMO uses size alone. Intermediate COCOMO multiplies by an <b>effort adjustment factor (EAF)</b>, the product of 15 <b>cost drivers</b> rated very low to extra high (nominal = 1.00):</p>
$$E = a_i\,(KLOC)^{b}\times EAF$$
<div class="tw"><table><tr><th>Group</th><th class="l">Cost drivers (examples of multipliers)</th></tr>
<tr><td class="b">Product</td><td class="l">RELY required reliability (high 1.15); DATA database size; CPLX product complexity (high 1.15)</td></tr>
<tr><td class="p">Hardware</td><td class="l">TIME execution time constraint; STOR storage constraint; VIRT machine volatility; TURN turnaround time</td></tr>
<tr><td class="g">Personnel</td><td class="l">ACAP analyst capability (high 0.86); AEXP application experience; PCAP programmer capability; VEXP; LEXP language experience</td></tr>
<tr><td class="y">Project</td><td class="l">MODP modern practices; TOOL software tools (low 1.10); SCED required schedule</td></tr></table></div>
<div class="wex"><p class="lab">Worked example 3: intermediate COCOMO</p>
<p class="q">A 20 KLOC organic project needs high reliability (1.15) and has high complexity (1.15), a highly capable analyst team (0.86) and poor tools (1.10); all other drivers nominal. Find the effort and duration.</p>
<p class="sol">Solution</p>
<ol><li>$EAF = 1.15 \times 1.15 \times 0.86 \times 1.10 = 1.251$.</li>
<li>Nominal effort $= 3.2 \times 20^{1.05} = 3.2 \times 23.23 = 74.3$ pm.</li>
<li>$E = 74.3 \times 1.251 = 93.0$ pm; $D = 2.5 \times 93.0^{0.38} = 14.0$ months; staff about 6.6.</li></ol>
<p class="ans">Answer: about 93 person-months over 14 months; the drivers added 25% to the nominal effort.</p></div>

<div class="box note"><p class="t">COCOMO II (Pressman 26.7.2) and the software equation</p><p><b>COCOMO II</b> is a hierarchy of three models: <b>application composition</b> (early prototyping, sized in object points: screens, reports, components), <b>early design</b> (after requirements are stable) and <b>post-architecture</b> (during construction). Object point method: count screens, reports and 3GL components, weight by complexity, adjust for reuse (NOP = object points x (100 - %reuse)/100) and divide by a productivity rate (4 to 50 NOP per person-month). <b>Software equation</b> (Putnam): $E = \dfrac{LOC^3}{P^3\,t^4}\times B$, again showing effort falling with the fourth power of time.</p></div>

<h2>4. Estimation in agile projects and expert methods</h2>
<ul>
<li><b>Story points and velocity</b>: each user story is estimated in relative points (often by <b>planning poker</b>); velocity = points completed per sprint, averaged over recent sprints; remaining sprints = remaining points / velocity.</li>
<li>Pressman's agile approach: each user story is estimated separately (decomposition or experience), estimates are summed for the increment, and the result is used to decide what fits in the increment.</li>
<li><b>Delphi / wideband Delphi</b>: experts estimate anonymously, a coordinator shares the spread, experts re-estimate over several rounds until estimates converge.</li>
</ul>
<div class="wex"><p class="lab">Worked example 4: velocity</p>
<p class="q">The last three 2-week sprints completed 28, 32 and 30 story points. 240 points remain in the backlog. When will the backlog be finished?</p>
<p class="sol">Solution</p>
<ol><li>Velocity $= (28 + 32 + 30)/3 = 30$ points per sprint.</li>
<li>Sprints needed $= 240/30 = 8$ sprints.</li>
<li>Time $= 8 \times 2 = 16$ weeks.</li></ol>
<p class="ans">Answer: about 8 sprints (16 weeks).</p></div>

<h2>5. The make/buy decision</h2>
<p>Options: (1) <b>build</b> from scratch, (2) <b>reuse</b> existing components, (3) <b>buy</b> a product and modify it, (4) <b>contract</b> it out. A decision tree gives each option's expected cost:</p>
$$\text{Expected cost} = \sum (\text{path probability})_i \times (\text{estimated path cost})_i$$
<svg viewBox="0 0 640 290" class="fig" role="img" aria-label="Make-buy decision tree with expected costs: build 42.9, reuse 38.2, buy 26.7, contract 41.0 lakh">
<rect x="10" y="125" width="90" height="40" rx="6" class="s-acc f-acc" stroke-width="2"/><text x="55" y="149" text-anchor="middle" font-size="12" class="t-acc">System X</text>
<g stroke="currentColor" fill="none"><path d="M100,145 L150,40 M100,145 L150,110 M100,145 L150,180 M100,145 L150,250"/></g>
<g font-size="12" font-weight="bold"><text x="155" y="44" class="t-blue">Build</text><text x="155" y="114" class="t-purple">Reuse</text><text x="155" y="184" class="t-green">Buy</text><text x="155" y="254" class="t-amber">Contract</text></g>
<g stroke="currentColor" fill="none" stroke-width="0.9"><path d="M215,40 L280,22 M215,40 L280,58 M220,110 L280,92 M220,110 L280,128 M210,180 L280,165 M210,180 L280,198 M235,250 L280,235 M235,250 L280,268"/></g>
<g font-size="11" fill="currentColor">
<text x="285" y="26">simple (0.30): 38</text><text x="285" y="62">difficult (0.70): 45</text>
<text x="285" y="96">minor changes (0.40): 27.5</text><text x="285" y="132">major (0.60): simple 0.2 x 31, complex 0.8 x 49</text>
<text x="285" y="169">minor changes (0.70): 21</text><text x="285" y="202">major changes (0.30): 40</text>
<text x="285" y="239">no changes (0.60): 35</text><text x="285" y="272">with changes (0.40): 50</text>
</g>
<g font-size="12" font-weight="bold" text-anchor="end"><text x="630" y="44" class="t-blue">42.9</text><text x="630" y="114" class="t-purple">38.2</text><text x="630" y="184" class="t-green">26.7 lowest</text><text x="630" y="254" class="t-amber">41.0</text></g>
</svg>
<div class="wex"><p class="lab">Worked example 5 (Pressman's tree, costs in lakh rupees)</p>
<p class="q">Compute the expected cost of each option in the tree above and choose.</p>
<p class="sol">Solution</p>
<ol><li>Build: $0.30(38) + 0.70(45) = 11.4 + 31.5 = 42.9$.</li>
<li>Reuse: $0.40(27.5) + 0.60[0.20(31) + 0.80(49)] = 11.0 + 0.60(45.4) = 11.0 + 27.24 = 38.24$.</li>
<li>Buy: $0.70(21) + 0.30(40) = 14.7 + 12.0 = 26.7$.</li>
<li>Contract: $0.60(35) + 0.40(50) = 21.0 + 20.0 = 41.0$.</li></ol>
<p class="ans">Answer: buy has the lowest expected cost (26.7 lakh). Other criteria (vendor experience, delivery date, conformance to requirements, likelihood of change, politics) may still change the decision.</p></div>

<h2>6. Data analytics and software project estimation</h2>
<div class="box def"><p class="t">Idea (syllabus topic)</p><p>Organisations keep a <b>repository of past projects</b> (size, effort, duration, team, domain, defects). Data analytics fits models to this data to predict new projects: <b>regression</b> (effort against size and other drivers; COCOMO itself is a regression on Boehm's 63 projects), <b>analogy-based estimation</b> (find the k most similar past projects and average their effort), and <b>machine learning</b> (decision trees, neural networks, ensembles). Good practice: clean the data, group projects by domain, validate on projects not used for fitting, and recalibrate as new projects finish.</p></div>
<div class="box formula"><p class="t">Accuracy measures</p>
$$MRE_i = \frac{|\text{actual}_i - \text{predicted}_i|}{\text{actual}_i}, \qquad MMRE = \frac{1}{n}\sum MRE_i, \qquad PRED(25) = \frac{\#\{MRE_i \le 0.25\}}{n}$$
<p>A model is often considered acceptable if $MMRE \le 0.25$ and $PRED(25) \ge 0.75$.</p></div>
<svg viewBox="0 0 600 250" class="fig" role="img" aria-label="Scatter of five past projects, effort against function points, with the fitted regression line and a prediction at 220 FP">
<line x1="60" y1="220" x2="570" y2="220" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="220" x2="60" y2="15" stroke="currentColor" stroke-width="1.5"/>
<g font-size="10" fill="currentColor" text-anchor="middle"><text x="143" y="235">100</text><text x="227" y="235">150</text><text x="310" y="235">200</text><text x="393" y="235">250</text><text x="477" y="235">300</text></g>
<g font-size="10" fill="currentColor" text-anchor="end"><text x="55" y="223">0</text><text x="55" y="173">10</text><text x="55" y="123">20</text><text x="55" y="73">30</text><text x="55" y="23">40</text></g>
<text x="315" y="249" text-anchor="middle" font-size="11" fill="currentColor">size (FP)</text>
<line x1="60" y1="187.5" x2="560" y2="28.5" class="s-purple" stroke-width="2.5"/>
<g class="d-blue"><circle cx="143.3" cy="160" r="6"/><circle cx="226.7" cy="135" r="6"/><circle cx="310" cy="105" r="6"/><circle cx="393.3" cy="90" r="6"/><circle cx="476.7" cy="50" r="6"/></g>
<circle cx="343.3" cy="97.4" r="7" class="s-red f-red" stroke-width="2.5"/>
<text x="355" y="120" font-size="11" class="t-red">220 FP: 24.5 pm</text>
<text x="420" y="25" font-size="11" class="t-purple">effort = 1.2 + 0.106 FP</text>
<text x="80" y="30" font-size="11" class="t-blue">past projects</text>
</svg>
<div class="wex"><p class="lab">Worked example 6: regression on historical data</p>
<p class="q">Five past projects (FP, effort in pm): (100, 12), (150, 17), (200, 23), (250, 26), (300, 34). Fit effort = a + b FP by least squares, predict a 220 FP project, and compute MMRE and PRED(25) on the five projects.</p>
<p class="sol">Solution</p>
<ol><li>Means: $\bar{x} = 200$, $\bar{y} = 22.4$.</li>
<li>$\sum(x-\bar{x})(y-\bar{y}) = (-100)(-10.4) + (-50)(-5.4) + 0 + 50(3.6) + 100(11.6) = 1040 + 270 + 180 + 1160 = 2650$; $\sum(x-\bar{x})^2 = 25000$.</li>
<li>$b = 2650/25000 = 0.106$; $a = 22.4 - 0.106 \times 200 = 1.2$. Model: effort $= 1.2 + 0.106\,FP$.</li>
<li>Prediction: $1.2 + 0.106 \times 220 = 24.5$ person-months.</li>
<li>Fitted values 11.8, 17.1, 22.4, 27.7, 33.0; MRE 0.017, 0.006, 0.026, 0.065, 0.029; $MMRE = 0.029$ (2.9%); all MRE at most 0.25, so $PRED(25) = 100\%$.</li></ol>
<p class="ans">Answer: effort $\approx 24.5$ pm; the model fits its own data very well (MMRE 2.9%), but it must be validated on projects it was not fitted to.</p></div>
<div class="wex"><p class="lab">Worked example 7: analogy-based estimation</p>
<p class="q">A new 210 FP inventory project resembles three past inventory projects that took 40, 46 and 43 person-months. Estimate by analogy (k = 3).</p>
<p class="sol">Solution</p>
<ol><li>Average the effort of the k nearest analogues: $(40 + 46 + 43)/3 = 43$ pm.</li>
<li>Optionally adjust for size: if the analogues averaged 200 FP, scale by $210/200$: $43 \times 1.05 = 45.2$ pm.</li></ol>
<p class="ans">Answer: about 43 pm (about 45 pm after size adjustment).</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul><li>Using KLOC = 32000 instead of 32 in COCOMO. Size is in <b>thousands</b> of LOC.</li>
<li>Using the basic $a$ (2.4) in intermediate organic (3.2), or forgetting to multiply by EAF.</li>
<li>Computing $D$ from KLOC instead of from $E$.</li>
<li>Saying "staff = E x D": average staff is $E/D$.</li>
<li>Choosing the mode from size alone: the mode depends on the <b>constraints and experience</b>, not only size.</li></ul></div>

<div class="tool"><p class="tt">COCOMO calculator <span>basic or intermediate</span></p>
<div class="row"><label>Size (KLOC) <input data-x="k" type="number" step="any" value="32" style="width:6em"></label>
<label>Mode <select data-x="m"><option value="0">organic</option><option value="1">semi-detached</option><option value="2">embedded</option></select></label>
<label>Model <select data-x="t"><option value="b">basic</option><option value="i">intermediate</option></select></label>
<label>EAF <input data-x="eaf" type="number" step="any" value="1" style="width:5em"></label>
<button class="btn p" data-x="go" type="button">Estimate</button></div>
<div class="out" data-x="out"></div>
</div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Basic COCOMO effort</div><div class="bk">E = a (KLOC)^b; organic 2.4, 1.05; semi 3.0, 1.12; embedded 3.6, 1.20</div></div>
<div class="flip"><div class="fr">COCOMO duration</div><div class="bk">D = 2.5 E^d; d = 0.38, 0.35, 0.32</div></div>
<div class="flip"><div class="fr">Average staff</div><div class="bk">E / D</div></div>
<div class="flip"><div class="fr">Intermediate COCOMO</div><div class="bk">E = a_i (KLOC)^b x EAF; a_i = 3.2, 3.0, 2.8; EAF = product of 15 cost drivers</div></div>
<div class="flip"><div class="fr">Embedded mode example</div><div class="bk">Avionics, ATM network, medical device: tight hardware and operational constraints.</div></div>
<div class="flip"><div class="fr">COCOMO II sub-models</div><div class="bk">Application composition, early design, post-architecture.</div></div>
<div class="flip"><div class="fr">Expected cost (decision tree)</div><div class="bk">Sum of path probability x path cost.</div></div>
<div class="flip"><div class="fr">MMRE and PRED(25)</div><div class="bk">Mean magnitude of relative error; share of projects predicted within 25%.</div></div>
<div class="flip"><div class="fr">Velocity</div><div class="bk">Story points completed per sprint; sprints left = remaining points / velocity.</div></div>
</div>
`,
  quiz: [
    {q: 'In basic COCOMO, the organic-mode effort equation is', o: ['E = 2.4 (KLOC)^1.05', 'E = 3.0 (KLOC)^1.12', 'E = 3.6 (KLOC)^1.20', 'E = 2.5 (KLOC)^0.38'], a: 0, w: 'Organic: a = 2.4, b = 1.05. 2.5 and 0.38 are the duration constants.'},
    {q: 'Flight-control software for an aircraft would be classified in COCOMO as', o: ['organic', 'semi-detached', 'embedded', 'application composition'], a: 2, w: 'Tight hardware and operational constraints: embedded.'},
    {q: 'E = 60 person-months and D = 12 months. Average staff is', o: ['720', '5', '0.2', '72'], a: 1, w: 'Staff = E/D = 5 people.'},
    {q: 'In intermediate COCOMO, effort is multiplied by', o: ['the VAF', 'the effort adjustment factor (product of 15 cost drivers)', 'the number of staff', 'the duration'], a: 1, w: 'EAF = product of the cost-driver multipliers; nominal = 1.0.'},
    {q: 'Which cost driver belongs to the personnel group?', o: ['RELY', 'TIME', 'ACAP', 'TOOL'], a: 2, w: 'ACAP is analyst capability. RELY product, TIME hardware, TOOL project.'},
    {q: 'Two drivers are 1.15 and 0.87; others nominal. EAF is about', o: ['2.02', '1.00', '0.28', '1.15'], a: 1, w: '1.15 x 0.87 = 1.0005, almost exactly nominal.'},
    {q: 'Why does COCOMO effort grow faster than size?', o: ['The exponent b is greater than 1 (diseconomy of scale)', 'The constant a is greater than 1', 'Duration is fixed', 'It is linear'], a: 0, w: 'b = 1.05 to 1.20: larger projects need more communication and integration per line.'},
    {q: 'Build: 0.4 x 50 + 0.6 x 70. Buy: 0.5 x 40 + 0.5 x 80. Which has the lower expected cost?', o: ['Build (62)', 'Buy (60)', 'They are equal', 'Cannot tell'], a: 1, w: 'Build = 20 + 42 = 62; buy = 20 + 40 = 60.'},
    {q: 'Velocity over three sprints is 20, 25 and 30 points. 150 points remain. Sprints needed?', o: ['5', '6', '7.5', '30'], a: 1, w: 'Average 25; 150/25 = 6.'},
    {q: 'Actual effort 40 pm, predicted 50 pm. MRE is', o: ['0.20', '0.25', '10', '0.8'], a: 1, w: '|40 - 50| / 40 = 0.25.'},
    {q: 'PRED(25) = 0.8 means', o: ['80% of projects were predicted within 25% of their actual effort', 'the error is 25%', 'MMRE is 0.8', '25 projects were used'], a: 0, w: 'Share of predictions whose MRE is at most 0.25.'},
    {q: 'Analogy-based estimation predicts effort by', o: ['a fixed formula', 'averaging the effort of the most similar past projects', 'counting LOC', 'asking the customer'], a: 1, w: 'Find the k nearest past projects and use their effort.'},
    {q: 'Spot the error: "For a 20 KLOC organic project, E = 2.4 x 20000^1.05."', o: ['Correct', 'Wrong: KLOC should be 20, not 20000', 'Wrong: use 3.6', 'Wrong: exponent is 0.38'], a: 1, w: 'COCOMO takes size in thousands of lines.'},
    {q: 'COCOMO II\'s application composition model sizes software in', o: ['KLOC only', 'object points (screens, reports, components)', 'story points', 'use cases'], a: 1, w: 'Object points, adjusted for reuse.'},
    {q: 'Basic COCOMO organic, 10 KLOC: effort is about', o: ['24 pm', '27 pm', '40 pm', '57 pm'], a: 1, w: '2.4 x 10^1.05 = 2.4 x 11.22 = 26.9 pm.'},
    {q: 'An empirical estimation model must be', o: ['used exactly as published', 'calibrated to local conditions and historical data', 'used only for embedded systems', 'avoided'], a: 1, w: 'Constants come from a limited sample; calibration is essential.'}
  ],
  exam: [
    {q: 'Explain the basic COCOMO model with its three modes. A semi-detached project is estimated at 40 KLOC. Compute effort, development time, average staff and productivity.', m: 10, ans: String.raw`<p><b>Model (4 marks):</b> Boehm's Constructive Cost Model estimates effort from size: $E = a(KLOC)^b$ pm, $D = 2.5E^d$ months, staff $= E/D$. Modes: <b>organic</b> (small experienced team, familiar problem, flexible requirements: a = 2.4, b = 1.05, d = 0.38), <b>semi-detached</b> (medium, mixed experience, some rigid requirements: 3.0, 1.12, 0.35), <b>embedded</b> (tight hardware/software/operational constraints: 3.6, 1.20, 0.32).</p>
<p><b>Calculation (6 marks):</b></p>
<ul><li>$E = 3.0 \times 40^{1.12}$; $40^{1.12} = 62.3$; $E = 186.8$ person-months.</li>
<li>$D = 2.5 \times 186.8^{0.35}$; $186.9^{0.35} = 6.24$; $D = 15.6$ months.</li>
<li>Staff $= 186.8/15.6 = 12.0$ people.</li>
<li>Productivity $= 40000/186.8 = 214$ LOC per person-month.</li></ul>`},
    {q: 'What is intermediate COCOMO? An embedded project of 15 KLOC has cost drivers: RELY very high (1.40), CPLX high (1.15), PCAP high (0.86), all others nominal. Compute the effort and duration.', m: 10, ans: String.raw`<p><b>Intermediate COCOMO (4 marks):</b> refines basic COCOMO with 15 cost drivers in four groups (product: RELY, DATA, CPLX; hardware: TIME, STOR, VIRT, TURN; personnel: ACAP, AEXP, PCAP, VEXP, LEXP; project: MODP, TOOL, SCED). Each is rated very low to extra high; EAF is their product. $E = a_i (KLOC)^b \times EAF$ with $a_i$ = 3.2, 3.0, 2.8 for organic, semi-detached, embedded and the same $b$.</p>
<p><b>Calculation (6 marks):</b></p>
<ul><li>$EAF = 1.40 \times 1.15 \times 0.86 = 1.385$.</li>
<li>Nominal $E = 2.8 \times 15^{1.20} = 2.8 \times 25.78 = 72.2$ pm.</li>
<li>$E = 72.2 \times 1.385 = 100.0$ pm.</li>
<li>$D = 2.5 \times 100.0^{0.32} = 2.5 \times 4.36 = 10.9$ months; average staff $\approx 9.2$.</li></ul>`},
    {q: 'Explain the make/buy decision using a decision tree. Build: simple 0.3 at Rs 38 lakh, difficult 0.7 at Rs 45 lakh. Buy: minor changes 0.7 at Rs 21 lakh, major 0.3 at Rs 40 lakh. Contract: no changes 0.6 at Rs 35 lakh, changes 0.4 at Rs 50 lakh. Which option should be chosen?', m: 10, ans: String.raw`<p><b>Concept (4 marks):</b> acquiring software can be done by building it, reusing partial components, buying a product and modifying it, or contracting it out. A decision tree lists each option, the possible outcomes with probabilities and costs; expected cost $= \sum (\text{path probability})_i(\text{path cost})_i$. Choose the lowest expected cost, then check non-cost criteria (vendor experience, delivery date, requirements conformance, likelihood of change, local politics).</p>
<p><b>Calculation (5 marks):</b> build $= 0.3(38) + 0.7(45) = 42.9$; buy $= 0.7(21) + 0.3(40) = 26.7$; contract $= 0.6(35) + 0.4(50) = 41.0$ lakh.</p>
<p><b>Decision (1 mark):</b> buy (Rs 26.7 lakh), the lowest expected cost.</p>`},
    {q: 'How can data analytics be used for software project estimation? Fit a linear model to the past data (FP, effort pm): (100, 12), (150, 17), (200, 23), (250, 26), (300, 34) and predict the effort for a 220 FP project. Define MMRE and PRED(25).', m: 10, ans: String.raw`<p><b>Use of analytics (4 marks):</b> keep a repository of past project data (size, effort, duration, team, domain, defects); clean it and group it by domain; fit models: regression (effort from size and drivers), analogy (average of the most similar projects), machine-learning models (trees, neural networks); validate on hold-out projects; recalibrate as projects finish. Analytics also reveals productivity trends and estimation bias.</p>
<p><b>Regression (4 marks):</b> $\bar{x} = 200$, $\bar{y} = 22.4$; $S_{xy} = 2650$, $S_{xx} = 25000$; $b = 0.106$, $a = 22.4 - 21.2 = 1.2$. Effort $= 1.2 + 0.106 \times 220 = 24.5$ pm.</p>
<p><b>Accuracy (2 marks):</b> $MRE = |actual - predicted|/actual$; MMRE = mean MRE over projects; PRED(25) = fraction of projects with MRE at most 0.25. Acceptable: MMRE at most 0.25, PRED(25) at least 0.75.</p>`},
    {q: 'Describe how estimation is done for agile projects. A team\'s last four sprints delivered 18, 22, 20 and 24 story points; 210 points remain. With 2-week sprints, when will the work be done?', m: 5, ans: String.raw`<p><b>Agile estimation (3 marks):</b> each user story is estimated in relative story points (planning poker, or decomposition and experience); estimates are summed per increment; the team's velocity (points per sprint) measured from recent sprints is used to plan how many stories fit in a sprint and to forecast release dates; estimates are revised every sprint.</p>
<p><b>Calculation (2 marks):</b> velocity $= (18 + 22 + 20 + 24)/4 = 21$; sprints $= 210/21 = 10$; time $= 20$ weeks.</p>`},
    {q: 'Compare the three COCOMO modes for a 50 KLOC project (effort, duration, staff) and comment on the result.', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Mode</th><th>E (pm)</th><th>D (months)</th><th>Staff</th></tr>
<tr><td>Organic</td><td>145.9</td><td>16.6</td><td>8.8</td></tr>
<tr><td>Semi-detached</td><td>239.9</td><td>17.0</td><td>14.1</td></tr>
<tr><td>Embedded</td><td>393.6</td><td>16.9</td><td>23.3</td></tr></table></div>
<p>Effort increases sharply with the constraints of the mode (about 2.7 times from organic to embedded), but duration stays about 17 months, because the duration exponent falls (0.38, 0.35, 0.32). The extra effort appears as a much larger team, which in turn needs stronger coordination.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var B = [[2.4, 1.05, 2.5, 0.38, 3.2], [3.0, 1.12, 2.5, 0.35, 3.0], [3.6, 1.20, 2.5, 0.32, 2.8]], NM = ['organic', 'semi-detached', 'embedded'];
    function r(x) { return Math.round(x * 100) / 100; }
    function run() {
      var k = parseFloat(q('k').value), m = +q('m').value || 0, t = q('t').value, eaf = parseFloat(q('eaf').value);
      if (!(k > 0)) { q('out').innerHTML = 'Enter a size in KLOC greater than 0.'; return; }
      if (!(eaf > 0)) eaf = 1;
      var c = B[m], a = t === 'i' ? c[4] : c[0], en = a * Math.pow(k, c[1]), e = t === 'i' ? en * eaf : en, d = c[2] * Math.pow(e, c[3]);
      var h = '<p>' + (t === 'i' ? 'Intermediate' : 'Basic') + ' COCOMO, ' + NM[m] + ' mode.</p><p>E = ' + a + ' x ' + k + '<sup>' + c[1] + '</sup>' + (t === 'i' ? ' x ' + eaf : '') + ' = <b>' + r(e) + ' person-months</b>' + (t === 'i' ? ' (nominal ' + r(en) + ')' : '') + '</p>';
      h += '<p>D = 2.5 x ' + r(e) + '<sup>' + c[3] + '</sup> = <b>' + r(d) + ' months</b>; average staff = ' + r(e / d) + '; productivity = ' + Math.round(k * 1000 / e) + ' LOC per person-month.</p>';
      if (k > 300) h += '<p>Note: very large sizes are outside the range COCOMO was fitted on.</p>';
      q('out').innerHTML = h;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

