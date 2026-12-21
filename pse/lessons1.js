window.LESSONS=window.LESSONS||[];
(function(){const S=String.raw;
LESSONS.push(
{id:'1.0',mod:1,title:'SDLC and SLA',min:20,
 read:[['Your class notes, 2 December','the six-stage loop and the five reasons for SDLC']],
 body:S`<p>The <b>Software Development Life Cycle (SDLC)</b> is the process of developing software from an idea to a maintained product. Every process model you meet later (waterfall, spiral, agile) is a different way of ordering and repeating these stages.</p>
<h4>Why follow an SDLC</h4>
<ol><li>Higher quality, so the software meets the requirements.</li><li>Control of budget, risk and cost.</li><li>Better communication and collaboration.</li><li>Efficiency and productivity.</li><li>A more predictable project outcome.</li></ol>
<h4>The six stages from your class notes</h4>
<table><tr><th>Stage</th><th>What happens</th><th>Typical output</th></tr>
<tr><td>1 Requirement</td><td>Find out what the customer needs</td><td>SRS document</td></tr>
<tr><td>2 Design</td><td>Decide how to build it, model it</td><td>UML diagrams, architecture</td></tr>
<tr><td>3 Implementation</td><td>Write the code</td><td>Source code</td></tr>
<tr><td>4 Testing</td><td>Check it against the requirements</td><td>Test report</td></tr>
<tr><td>5 Deployment</td><td>Publish it to users</td><td>Released system</td></tr>
<tr><td>6 Maintenance</td><td>Fix, adapt, improve</td><td>Patches, new versions</td></tr></table>
<p>The arrow from Maintenance back to Requirement shows that software never really finishes: every change request starts the loop again. Maintenance is normally the longest and most expensive stage.</p>
<h4>Customer versus client</h4>
<p>From your notes: a customer pays for a product and does not do business with you beyond that. A client invests money and does business with you over time. Check this against what your lecturer said.</p>
<h4>SLA: service level agreement</h4>
<p>An SLA is a written contract that says what service the provider will deliver, how it is measured, and what happens if it is missed. Your lecturer put it in the middle of the cycle. A reasonable reading is that it covers the whole project, and it matters most at deployment and maintenance, where uptime and response times are promised.</p>
<table><tr><th>Term</th><th>Meaning</th><th>Example</th></tr><tr><td>SLI</td><td>the measured value</td><td>uptime this month was 99.95%</td></tr><tr><td>SLO</td><td>the internal target</td><td>aim for 99.9%</td></tr><tr><td>SLA</td><td>the contract, with penalties</td><td>below 99.9% means a 10% credit</td></tr></table>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> A host promises 99.9% uptime in a 30-day month. How much downtime is allowed?</p><ol><li>Minutes in the month: $30\times24\times60=43{,}200$.</li><li>Allowed downtime: $(1-0.999)\times43{,}200=43.2$ minutes.</li></ol></div>
<p class="note">UML (Unified Modelling Language) is the notation used for the design stage.</p>`,
 qs:[{q:'In your class loop, which stage does Maintenance lead back to?',o:['Design','Requirement','Testing','Deployment'],a:1,w:'Change requests restart the loop at Requirement.'},{q:'A 99.5% uptime SLA in a 30-day month allows about how much downtime?',o:['21.6 minutes','216 minutes','43.2 minutes','2.16 hours only'],a:1,w:'$0.005\\times43{,}200=216$ minutes.'}]},

{id:'1.1',mod:1,title:'Software, myths and the generic process',min:25,
 read:[['Pressman 9e Ch 1 slides','Pressman_SEPA_9e_Ch001_PPT.pptx'],['Study book','Module 1, sections 1.0 to 1.2']],
 body:S`<p><b>Software</b> is instructions plus the data structures they work on plus the documents that describe them. <b>Software engineering</b> is the systematic, disciplined and quantifiable approach to developing, operating and maintaining it.</p>
<h4>Three characteristics</h4>
<ul><li>It is <b>engineered</b>, not manufactured: nearly all the cost is design.</li><li>It <b>does not wear out but deteriorates</b>, because every change can add defects.</li><li>It is <b>mostly custom built</b>, not assembled from standard parts.</li></ul>
<p>Software has a <b>dual role</b>: it is a product (it transforms information) and the vehicle that delivers other products (operating systems, networks, tools).</p>
<h4>Categories and legacy</h4>
<p>System, application, engineering and scientific, embedded, product-line, web apps and AI software. <b>Legacy software</b> is old software still in use: rigid, tangled and thinly documented, yet it must keep evolving to run in new environments and meet new business needs.</p>
<h4>Myths</h4>
<p>Each myth comes from managers, customers or practitioners, and each is false. For example "adding people to a late project catches up" is wrong because new people need training and communication paths grow as $\frac{n(n-1)}{2}$.</p>
<h4>The generic process</h4>
<p>Whatever model you choose, the work consists of five <b>framework activities</b>: <b>communication, planning, modelling, construction, deployment</b>. <b>Umbrella activities</b> run across all five: tracking and control, risk management, quality assurance, technical reviews, configuration management, reuse management.</p>`,
 qs:[{q:'Which is NOT one of the five framework activities?',o:['Communication','Modelling','Deployment','Maintenance'],a:3,w:'The five are communication, planning, modelling, construction, deployment.'},{q:'Software deteriorates mainly because of',o:['hardware faults','repeated changes','age of the code only','power cuts'],a:1,w:'Each change risks introducing new defects.'}]},

{id:'1.2',mod:1,title:'Prescriptive models: waterfall, incremental, RAD',min:25,
 read:[['Module 1_1 Process Models.pdf','Pressman 9e Ch 2, from p. 20'],['Pressman 9e Ch 2 slides','Pressman_SEPA_9e_Ch002_PPT.pptx']],
 body:S`<h4>Waterfall (linear sequential)</h4>
<p>Requirements, design, implementation, testing, deployment and maintenance, each finished before the next starts.</p>
<table><tr><th>Use when</th><th>Advantage</th><th>Disadvantage</th></tr><tr><td>Requirements fixed, clear and small (e.g. porting a system)</td><td>Simple, well documented</td><td>No working software until late; changes are costly</td></tr></table>
<h4>Incremental</h4>
<p>The first increment is the <b>core product</b>. Each later increment adds features, so the customer has something usable early. It suits limited staff or an early-delivery need.</p>
<h4>RAD (Rapid Application Development)</h4>
<p>An incremental model with a very short cycle of <b>60 to 90 days</b>, using component-based construction and <b>several teams in parallel</b>. Modelling has business, data and process parts.</p>
<p><b>Limits:</b> needs many teams, strong commitment from both sides and a system that can be split into modules; unsuitable when technical risk is high.</p>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> A bank moves an old, fully documented payroll program to a new server with no change in behaviour. Which model?</p><ol><li>The requirements are fixed and complete.</li><li>A linear plan is cheap and safe, so choose <b>waterfall</b>.</li></ol></div>`,
 qs:[{q:'A typical RAD cycle lasts',o:['6 to 12 months','60 to 90 days','2 to 4 weeks','3 years'],a:1,w:'RAD is a high-speed model of 60 to 90 days.'},{q:'In the incremental model the first increment is the',o:['final product','core product','prototype only','test plan'],a:1,w:'It holds the essential features.'}]},

{id:'1.3',mod:1,title:'Evolutionary models: prototyping, spiral, concurrent, UP',min:30,
 read:[['Module 1_1 Process Models.pdf','Pressman 9e Ch 2, §2.3 to 2.4'],['Study book','Module 1, sections 1.4 to 1.5']],
 body:S`<p>Evolutionary models assume the requirements will change, so the software grows through repeated cycles.</p>
<h4>Prototyping</h4>
<p>Quick plan, quick design, build prototype, customer evaluation, refine, repeat. The prototype is usually <b>thrown away</b> and the real system built properly. <b>Risk:</b> customers may want to ship the prototype, keeping its poor design.</p>
<h4>Spiral (Boehm)</h4>
<p>Prototyping plus the control of the waterfall plus <b>risk analysis on every loop</b>. Each loop has four quadrants: set objectives, identify and resolve risks, develop and test, plan the next loop. Distance from the centre shows cost so far. Best for large, expensive, high-risk projects; costly for small ones.</p>
<h4>Concurrent development</h4>
<p>All framework activities exist at the same time, each in a different <b>state</b> (for example "awaiting changes"). An event such as a change request triggers state changes elsewhere.</p>
<h4>Unified Process</h4>
<p>Use-case driven, architecture-centric, iterative and incremental. Phases: <b>Inception</b> (scope, business case), <b>Elaboration</b> (architecture baseline), <b>Construction</b> (build the system), <b>Transition</b> (beta, deployment). Many diagrams add a fifth phase, <b>Production</b>.</p>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> A defence contractor builds a flight-control system with new technology. Which model?</p><ol><li>Failure is costly and the technology is new, so risk dominates.</li><li>Choose <b>spiral</b>: each loop begins with risk analysis.</li></ol></div>`,
 qs:[{q:'The spiral model is distinguished by',o:['no documentation','risk analysis in every loop','no customer','only one iteration'],a:1,w:'That is its key addition.'},{q:'Which UP phase produces the architecture baseline?',o:['Inception','Elaboration','Construction','Transition'],a:1,w:'Elaboration.'}]},

{id:'1.4',mod:1,title:'Process assessment and improvement: CMMI, PSP, TSP',min:20,
 read:[['Module 1_1 Process Models.pdf','Pressman 9e Ch 2 (process assessment and improvement)']],
 body:S`<p>You cannot improve what you do not measure. <b>Process assessment</b> does not judge the software or promise on-time delivery. It examines the current process so it can be <b>improved</b>.</p>
<h4>CMMI</h4>
<table><tr><th>Representation</th><th>How it works</th></tr><tr><td><b>Continuous</b></td><td>Pick the process areas to improve; each rated by a <b>capability level 0 to 5</b></td></tr><tr><td><b>Staged</b></td><td>A recommended order of improvement; the organisation gets a <b>maturity level</b>. Use it when you do not know where to start.</td></tr></table>
<p>Capability levels: 0 Incomplete, 1 Performed, 2 Managed, 3 Defined, 4 Quantitatively managed, 5 Optimizing.</p>
<h4>Other approaches</h4>
<p>SCAMPI (the standard CMMI assessment), CBA IPI, <b>SPICE (ISO/IEC 15504)</b> and ISO 9001:2000 for software.</p>
<h4>PSP and TSP</h4>
<p><b>PSP</b> (Personal Software Process) applies discipline to one developer: planning, high-level design, design review, development, postmortem. <b>TSP</b> (Team Software Process) builds self-directed teams and aims to make CMM level 5 behaviour normal.</p>
<p><b>Process patterns</b> record a proven process solution: name, intent, type, initial context, problem, solution, resulting context, related patterns.</p>`,
 qs:[{q:'Which CMMI representation gives a recommended order of improvement?',o:['Continuous','Staged','SCAMPI','SPICE'],a:1,w:'The staged model, rated by maturity level.'},{q:'CMMI capability level 4 is',o:['Defined','Managed','Quantitatively managed','Optimizing'],a:2,w:'Level 5 is Optimizing.'}]},

{id:'1.5',mod:1,title:'Agility, Extreme Programming and Scrum',min:35,
 read:[['Module 1_1 Agility Process and Principles.pdf','Pressman 9e Ch 3, from p. 37'],['Pressman 9e Ch 3 slides','Pressman_SEPA_9e_Ch003_PPT.pptx']],
 body:S`<h4>The Agile Manifesto</h4>
<p>It values: <b>individuals and interactions</b> over processes and tools; <b>working software</b> over comprehensive documentation; <b>customer collaboration</b> over contract negotiation; <b>responding to change</b> over following a plan. The items on the right still matter, the left simply matter more.</p>
<p>Principles include early and continuous delivery, welcoming changing requirements, delivering working software in weeks, daily business and developer contact, a sustainable pace, and regular reflection.</p>
<p><b>Advantages:</b> frequent delivery, face-to-face talk with clients, changes accepted any time. <b>Disadvantages:</b> thin documentation causes confusion, and maintenance is hard once the developers leave.</p>
<h4>Extreme Programming (XP)</h4>
<table><tr><th>Activity</th><th>Practices</th></tr><tr><td>Planning</td><td>Customer writes <b>user stories</b>; team estimates; plan the next release</td></tr><tr><td>Design</td><td>Keep it simple (KISS); CRC cards; <b>spike solution</b> for risky designs</td></tr><tr><td>Coding</td><td><b>Pair programming</b> and <b>refactoring</b> (clean code, same behaviour)</td></tr><tr><td>Testing</td><td>Write the unit test first (<b>TDD</b>); continuous integration; acceptance tests</td></tr></table>
<h4>Scrum</h4>
<table><tr><th>Roles</th><th>Artefacts</th><th>Events</th></tr><tr><td>Product Owner (orders the backlog, maximises value), Scrum Master, Developers</td><td>Product Backlog, Sprint Backlog, Increment</td><td>Sprint (2 to 4 weeks, fixed length), Sprint Planning, Daily Scrum (15 min), Sprint Review, Retrospective</td></tr></table>
<p>The team is cross-functional and self-organising, about seven members. A sprint is never extended; unfinished items return to the backlog. <b>Crystal</b> is another agile family whose idea is <b>people over process</b>.</p>
<p>XP is engineering practice; Scrum is a management framework. That contrast is a common question.</p>`,
 qs:[{q:'Which is an XP practice?',o:['Daily Scrum','Pair programming','Sprint review','Product backlog'],a:1,w:'The others are Scrum.'},{q:'Who orders the product backlog?',o:['Scrum Master','Product Owner','Developers','Customer support'],a:1,w:'The Product Owner.'}]},

{id:'1.6',mod:1,title:'Choosing a model for a scenario',min:20,
 read:[['Study book','Module 1, section 1.11 and the worked example']],
 body:S`<p>The most common Module 1 question is "choose a model for this scenario and justify it". Tie the choice to one fact in the scenario.</p>
<table><tr><th>If the scenario says</th><th>Choose</th><th>Because</th></tr>
<tr><td>Requirements fixed, small, well known</td><td>Waterfall</td><td>A linear plan is cheap and safe</td></tr>
<tr><td>Need something usable early, few staff</td><td>Incremental</td><td>Core product first</td></tr>
<tr><td>Customer cannot state detailed needs</td><td>Prototyping</td><td>Show and refine</td></tr>
<tr><td>Large, costly, high technical risk</td><td>Spiral</td><td>Risk analysis in every loop</td></tr>
<tr><td>Requirements change every few weeks</td><td>Agile (Scrum)</td><td>Short sprints with feedback</td></tr>
<tr><td>Fast delivery, modular system, many teams</td><td>RAD</td><td>60 to 90 days, parallel teams</td></tr></table>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> A startup is building a food-delivery app, and the founders keep changing which features matter. Pick a model.</p><ol><li>The requirements will change every few weeks.</li><li>Short sprints with customer feedback absorb that change, so choose <b>agile (Scrum)</b>.</li></ol></div>
<p>Write one sentence of justification that names the deciding fact, then one sentence on the main drawback of your choice.</p>`,
 qs:[{q:'A hospital wants a safety-critical system with unproven technology. Best model?',o:['Waterfall','Spiral','RAD','Scrum only'],a:1,w:'High risk points to spiral.'},{q:'Requirements change weekly. Best model?',o:['Waterfall','Spiral','Agile','Big bang'],a:2,w:'Short iterations with feedback.'}]}
);})();
