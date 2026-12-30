/* PSE Module 6: IIT and BITS-style challenge set (original questions in their style, linked to the hub lessons) */
COURSE.lessons.push({
  id: 'm6-10',
  mod: 6,
  title: "IIT and BITS-style challenge set: case studies, estimation, scheduling and testing",
  min: 75,
  hy: true,
  html: String.raw`
<p class="lead">Questions written in the style of BITS Pilani's IS F341 (Software Engineering) and IIT software engineering courses. They lean on case studies (choose and defend a model), numerical estimation and scheduling, and testing questions with exact test-case counts. All numbers here were checked in Python.</p>
<div class="box tip"><p class="t">Where these questions come from</p><ul><li><b>BITS Pilani, IS F341 Software Engineering</b>: Process models, agile methods, requirements and modelling, design, testing, and project management with estimation and scheduling.</li><li><b>IIT software engineering courses (for example IIT Kharagpur CS20006 and NPTEL's software engineering course)</b>: Case-based model selection, function points and COCOMO, CPM, white-box testing with cyclomatic complexity, and coupling and cohesion.</li></ul><p>The questions are written fresh in the style of those courses, not copied from their papers. Each one is tied to the lesson in this hub that teaches it, and the answers use the same methods and notation as your own course.</p></div>
<h2>How this fits your course</h2><p>Each question below starts with a link to the lesson it builds on. If a question feels hard, open that lesson first, then come back.</p><div class="tw"><table><tr><th class="l">Your module</th><th class="l">Lessons these questions use</th></tr><tr><td class="l">1. Software process models and agile development</td><td class="l"><a href="#m1-6">1.6 Comparing process models and choosing one for a project</a>, <a href="#m1-9">1.9 Scrum, and XP vs Scrum</a></td></tr><tr><td class="l">3. Software modeling and architecture</td><td class="l"><a href="#m3-10">3.10 Coupling and cohesion: types, ranking, and designing for low coupling and high cohesion</a></td></tr><tr><td class="l">4. Software testing</td><td class="l"><a href="#m4-1">4.1 Testing fundamentals: purpose, V and V, testing principles</a>, <a href="#m4-2">4.2 Testing strategy, unit testing, class testing and writing test cases</a>, <a href="#m4-6">4.6 Boundary value analysis (BVA) with EP: test-case tables</a></td></tr><tr><td class="l">5. Software project management</td><td class="l"><a href="#m5-3">5.3 Project scheduling: principles, WBS, task networks and time-line (Gantt) charts</a>, <a href="#m5-4">5.4 PERT and CPM: forward and backward pass, slack and the critical path</a>, <a href="#m5-5">5.5 Estimation I: decomposition, LOC-based and function-point estimation</a>, <a href="#m5-6">5.6 Estimation II: COCOMO, agile estimation, make/buy and data analytics</a></td></tr></table></div>
<div class="box warn"><p class="t">What IIT and BITS ask that your course touches only lightly</p><ul><li><b>Cyclomatic complexity and basis paths.</b> White-box testing: V(G) = E − N + 2 = decisions + 1 tells you how many independent paths to test. IIT papers ask it almost every year; your course mostly tests black-box methods.</li><li><b>Earned value analysis.</b> SPI and CPI tell a manager whether a project is behind schedule or over budget. Pressman covers it in project tracking.</li><li><b>Defect removal efficiency.</b> DRE = E / (E + D), where E is errors found before delivery and D defects found after. A quality metric BITS asks about.</li><li><b>Defending a choice.</b> Case questions give marks for the reason, not the model name. Always link the choice to two facts from the scenario.</li></ul></div>
<h2>Module 1: Software process models and agile development</h2>
<div class="box exam"><p class="t">Q1. Choose a process model and defend it (6 marks) <span class="tag">BITS IS F341 case question</span></p><p>A state transport department wants a bus-pass app. The core (apply, pay, download the pass) must be live in 3 months before the new academic year; concessions, renewals and a conductor-side scanner can follow. The department is unsure how students will use the scanner. Which process model would you choose? Justify it with facts from the scenario.</p><p><small>Learn it first: <a href="#m1-6">1.6 Comparing process models and choosing one for a project</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>The fixed date for a working core, with other features later, points to an incremental model: increment 1 is apply, pay and download.</li><li>Requirements for the core are clear, so each increment can be planned like a small waterfall.</li><li>The scanner is uncertain, so build a throwaway prototype of it during increment 1 and show it to conductors before building it for real.</li><li>Why not plain waterfall: nothing usable would exist until everything is done, missing the date.</li><li>Why not spiral alone: the risk is mainly about one feature, not the whole project, so full spiral risk analysis is too heavy.</li></ol><p class="ans">Answer: Incremental model with a prototype for the scanner. Marks come from linking each choice to the deadline, the clear core and the unclear scanner.</p></div></div></div>
<div class="box exam"><p class="t">Q2. Scrum velocity and release planning (4 marks) <span class="tag">BITS IS F341 style</span></p><p>A Scrum team finished 21, 25 and 23 story points in its first three 2-week sprints. The release backlog has 184 points left. Estimate how many more sprints and weeks the release needs.</p><p><small>Learn it first: <a href="#m1-9">1.9 Scrum, and XP vs Scrum</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Velocity = average of recent sprints = (21 + 25 + 23) / 3 = 23 points per sprint.</li><li>Sprints needed = 184 / 23 = 8.</li><li>Weeks = 8 × 2 = 16.</li><li>Velocity is an estimate for this team only; do not compare it between teams.</li></ol><p class="ans">Answer: 8 sprints, about 16 weeks.</p></div></div></div>
<h2>Module 3: Software modeling and architecture</h2>
<div class="box exam"><p class="t">Q3. Name the coupling and cohesion (5 marks) <span class="tag">IIT quiz style</span></p><p>Classify each: (a) <code>printReport(rec, flag)</code> prints a summary if flag is 1 and a full report if flag is 2. (b) Module P and Q both read and write a global array <code>stock[]</code>. (c) A module <code>startup()</code> opens the log, loads the config and resets counters because they all happen at start time. (d) <code>tax(income)</code> takes one number and returns one number.</p><p><small>Learn it first: <a href="#m3-10">3.10 Coupling and cohesion: types, ranking, and designing for low coupling and high cohesion</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) A flag that tells the called module what to do: control coupling. (Inside, the two jobs are only loosely related: logical cohesion.)</li><li>(b) Shared global data: common coupling, one of the worst kinds.</li><li>(c) Tasks grouped only because they happen at the same time: temporal cohesion.</li><li>(d) Only plain data passed: data coupling, the best kind; and it does one job, so functional cohesion.</li></ol><p class="ans">Answer: (a) control coupling (b) common coupling (c) temporal cohesion (d) data coupling, functional cohesion.</p></div></div></div>
<h2>Module 4: Software testing</h2>
<div class="box exam"><p class="t">Q4. Boundary value analysis for two inputs (5 marks) <span class="tag">IIT quiz style</span></p><p>A loan form accepts age 21 to 60 and salary ₹15 000 to ₹2 00 000 (whole numbers). How many test cases do (a) normal BVA (b) robustness testing (c) worst-case testing need? List the age values used in (b).</p><p><small>Learn it first: <a href="#m4-6">4.6 Boundary value analysis (BVA) with EP: test-case tables</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>n = 2 inputs.</li><li>(a) Normal BVA holds one input at its nominal value and varies the other through min, min+, max−, max: $4n + 1 = 9$ cases.</li><li>(b) Robustness adds min − 1 and max + 1: $6n + 1 = 13$ cases.</li><li>Age values in (b): 20, 21, 22, 40 (nominal), 59, 60, 61.</li><li>(c) Worst case combines all five values of each input: $5^n = 25$ cases.</li></ol><p class="ans">Answer: (a) 9 (b) 13; ages 20, 21, 22, 40, 59, 60, 61 (c) 25</p></div></div></div>
<div class="box exam"><p class="t">Q5. Cyclomatic complexity and basis paths (6 marks) <span class="tag">IIT end-semester style</span></p><p>Find the cyclomatic complexity of this function and list a set of basis paths.</p><pre><code>int grade(int marks, int attendance) {
    if (attendance &lt; 75)            /* d1 */
        return 0;
    int g = 0;
    while (marks &gt;= 10) {           /* d2 */
        marks -= 10;
        g++;
    }
    if (g &gt; 9 || marks &lt; 0)        /* d3, d4 */
        g = 9;
    return g;
}</code></pre><p><small>Learn it first: <a href="#m4-2">4.2 Testing strategy, unit testing, class testing and writing test cases</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Count the simple decisions. <code>||</code> is really two decisions, so there are 4: d1, d2, d3 and d4.</li><li>V(G) = decisions + 1 = 4 + 1 = 5.</li><li>So 5 independent paths are needed. One set:</li><li>P1: attendance &lt; 75 → return 0.</li><li>P2: attendance ≥ 75, loop not entered (marks &lt; 10), g &gt; 9 false, marks &lt; 0 false → return 0.</li><li>P3: as P2 but the loop runs at least once.</li><li>P4: loop runs and g &gt; 9 is true (marks ≥ 100).</li><li>P5: marks &lt; 0 is true (a negative mark), loop not entered.</li></ol><p class="ans">Answer: V(G) = 5; five test cases, one per basis path, for example (50, 60), (5, 80), (45, 80), (120, 80), (−5, 80).</p></div></div></div>
<div class="box exam"><p class="t">Q6. Defect removal efficiency (3 marks) <span class="tag">BITS IS F341 style</span></p><p>Reviews and testing found 90 errors before release. Users reported 10 defects in the first month. Find the DRE. Another team found 45 before and 5 after; is its quality process better?</p><p><small>Learn it first: <a href="#m4-1">4.1 Testing fundamentals: purpose, V and V, testing principles</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>DRE = E / (E + D) = 90 / (90 + 10) = 0.90.</li><li>Second team: 45 / 50 = 0.90.</li><li>Same DRE. Both remove 90% of defects before release, even though the totals differ.</li></ol><p class="ans">Answer: DRE = 0.9 for both; neither process is better by this measure.</p></div></div></div>
<h2>Module 5: Software project management</h2>
<div class="box exam"><p class="t">Q7. Function points from counts (6 marks) <span class="tag">IIT quiz style</span></p><p>A system has 24 external inputs, 16 external outputs, 22 external inquiries, 4 internal logical files and 2 external interface files, all of average complexity. The 14 adjustment factors add to 46. Find the unadjusted and adjusted function points. (Average weights: EI 4, EO 5, EQ 4, ILF 10, EIF 7.)</p><p><small>Learn it first: <a href="#m5-5">5.5 Estimation I: decomposition, LOC-based and function-point estimation</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>EI: 24 × 4 = 96. EO: 16 × 5 = 80. EQ: 22 × 4 = 88. ILF: 4 × 10 = 40. EIF: 2 × 7 = 14.</li><li>Count total (UFP) = 96 + 80 + 88 + 40 + 14 = 318.</li><li>VAF = 0.65 + 0.01 × 46 = 1.11.</li><li>FP = 318 × 1.11 = 352.98 ≈ 353.</li></ol><p class="ans">Answer: UFP 318, FP ≈ 353.</p></div></div></div>
<div class="box exam"><p class="t">Q8. Basic COCOMO for a semi-detached project (5 marks) <span class="tag">IIT quiz style</span></p><p>A semi-detached project is estimated at 50 KLOC. Using basic COCOMO ($E = 3.0\,\text{KLOC}^{1.12}$, $D = 2.5\,E^{0.35}$), find the effort, duration, average staff and productivity.</p><p><small>Learn it first: <a href="#m5-6">5.6 Estimation II: COCOMO, agile estimation, make/buy and data analytics</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>$E = 3.0 \times 50^{1.12}$. $50^{1.12} \approx 79.96$, so $E \approx 239.9$ person-months.</li><li>$D = 2.5 \times 239.9^{0.35} \approx 2.5 \times 6.81 \approx 17.0$ months.</li><li>Staff $= E / D \approx 239.9 / 17.0 \approx 14$ people.</li><li>Productivity $= 50\,000 / 239.9 \approx 208$ LOC per person-month.</li><li>Compare your course's organic example (32 KLOC): semi-detached projects cost more effort per line.</li></ol><p class="ans">Answer: E ≈ 240 PM, D ≈ 17 months, about 14 people, about 208 LOC/PM.</p></div></div></div>
<div class="box exam"><p class="t">Q9. Critical path and slack (8 marks) <span class="tag">BITS IS F341 style</span></p><p>Tasks (duration in days, predecessors): A 3 (–), B 4 (A), C 2 (A), D 5 (B), E 3 (C), F 2 (C), G 4 (D, E), H 3 (F, G). Find the earliest finish of the project, the critical path, and the slack of every task.</p><p><small>Learn it first: <a href="#m5-4">5.4 PERT and CPM: forward and backward pass, slack and the critical path</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Forward pass (ES, EF): A 0, 3. B 3, 7. C 3, 5. D 7, 12. E 5, 8. F 5, 7. G max(12, 8) = 12, 16. H max(7, 16) = 16, 19.</li><li>Project finishes on day 19.</li><li>Backward pass (LS, LF) from 19: H 16, 19. G 12, 16. F 14, 16. D 7, 12. E 9, 12. C min(9, 14) − 2 = 7, 9. B 3, 7. A 0, 3.</li><li>Slack = LS − ES: A 0, B 0, C 4, D 0, E 4, F 9, G 0, H 0.</li><li>Critical path (zero slack): A → B → D → G → H, length 3 + 4 + 5 + 4 + 3 = 19.</li></ol><p class="ans">Answer: 19 days; critical path A–B–D–G–H; slack C 4, E 4, F 9, all others 0.</p></div></div></div>
<div class="box exam"><p class="t">Q10. Earned value: behind or over budget? (6 marks) <span class="tag">IIT style</span></p><p>A project has a budget (BAC) of ₹10 lakh. At the review date the plan said 50% of the work should be done; 40% is actually done; ₹4.5 lakh has been spent. Find SV, CV, SPI, CPI and the estimate at completion.</p><p><small>Learn it first: <a href="#m5-3">5.3 Project scheduling: principles, WBS, task networks and time-line (Gantt) charts</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Planned value BCWS = 50% × 10 = ₹5 lakh. Earned value BCWP = 40% × 10 = ₹4 lakh. Actual cost ACWP = ₹4.5 lakh.</li><li>Schedule variance SV = BCWP − BCWS = −1 lakh. SPI = 4 / 5 = 0.8: behind schedule.</li><li>Cost variance CV = BCWP − ACWP = −0.5 lakh. CPI = 4 / 4.5 ≈ 0.89: over budget.</li><li>Estimate at completion EAC = BAC / CPI = 10 / 0.889 = ₹11.25 lakh.</li></ol><p class="ans">Answer: SV −1 lakh, CV −0.5 lakh, SPI 0.8, CPI 0.89, EAC ₹11.25 lakh: behind schedule and over budget.</p></div></div></div>
<div class="box note"><p class="t">Next step</p><p>Do the quiz below, then try the exam questions with a timer: about 1.5 minutes per mark, as in your CATs. They also appear in the Practice centre under the lessons they test.</p></div>
`,
  quiz: [
 {
  "q": "Core features must ship by a fixed date, the rest later, and one feature's requirements are unclear. The best fit is",
  "o": [
   "Incremental, with a prototype for the unclear feature",
   "Spiral for the whole project",
   "Waterfall",
   "Big-bang"
  ],
  "a": 0,
  "w": "Increments meet the date; the prototype handles the one uncertain part."
 },
 {
  "q": "UFP = 318 and the adjustment factors sum to 46. FP is about",
  "o": [
   "318",
   "353",
   "364",
   "207"
  ],
  "a": 1,
  "w": "318 × (0.65 + 0.46) = 352.98."
 },
 {
  "q": "In basic COCOMO, a semi-detached 50 KLOC project needs about",
  "o": [
   "600 person-months",
   "50 person-months",
   "240 person-months",
   "91 person-months"
  ],
  "a": 2,
  "w": "3.0 × 50^1.12 ≈ 240."
 },
 {
  "q": "A task's slack is",
  "o": [
   "The task's duration",
   "EF − ES",
   "LF − ES",
   "LS − ES (or LF − EF)"
  ],
  "a": 3,
  "w": "How long it can slip without delaying the project."
 },
 {
  "q": "Robustness BVA for 3 inputs needs",
  "o": [
   "19 test cases",
   "125 test cases",
   "7 test cases",
   "13 test cases"
  ],
  "a": 0,
  "w": "6n + 1 = 19."
 },
 {
  "q": "Code with an if, a while, and an if whose condition is <code>a || b</code> has cyclomatic complexity",
  "o": [
   "6",
   "5",
   "4",
   "3"
  ],
  "a": 1,
  "w": "Four simple decisions (|| counts as two), plus 1."
 },
 {
  "q": "Two modules read and write the same global variable. This is",
  "o": [
   "Common coupling",
   "Stamp coupling",
   "Data coupling",
   "Control coupling"
  ],
  "a": 0,
  "w": "Shared global data is common coupling, one of the worst kinds."
 },
 {
  "q": "Velocity 23 points per sprint and 184 points left. Sprints needed:",
  "o": [
   "9",
   "23",
   "8",
   "7"
  ],
  "a": 2,
  "w": "184 / 23 = 8."
 },
 {
  "q": "SPI = 0.8 and CPI = 0.89 means the project is",
  "o": [
   "Behind schedule but under budget",
   "Ahead of schedule and under budget",
   "Behind schedule and over budget",
   "On track"
  ],
  "a": 2,
  "w": "Both indices below 1 are bad news."
 },
 {
  "q": "90 errors found before release and 10 after. The DRE is",
  "o": [
   "0.10",
   "0.11",
   "0.90",
   "9"
  ],
  "a": 2,
  "w": "E / (E + D) = 90 / 100."
 }
],
  exam: [
 {
  "q": "A transport department wants a bus-pass app whose core must be live in 3 months, with more features later and an uncertain conductor scanner. Recommend a process model, justify it, and say why two other models are worse. (8 marks)",
  "m": 8,
  "ans": "<p>Incremental model: increment 1 delivers apply, pay and download by the deadline; later increments add concessions, renewals and the scanner.</p><p>Prototype the scanner early with conductors, because its requirements are unclear.</p><p>Waterfall delivers nothing until the end and cannot meet the date. Full spiral is too heavy because the risk sits in one feature. RAD needs very clear modular requirements and many skilled people.</p>"
 },
 {
  "q": "For tasks A 3 (–), B 4 (A), C 2 (A), D 5 (B), E 3 (C), F 2 (C), G 4 (D, E), H 3 (F, G): draw the network, do the forward and backward passes, find the critical path and the slack of each task. If E is delayed by 5 days, what happens? (10 marks)",
  "m": 10,
  "ans": "<p>ES/EF: A 0/3, B 3/7, C 3/5, D 7/12, E 5/8, F 5/7, G 12/16, H 16/19. LS/LF: A 0/3, B 3/7, C 7/9, D 7/12, E 9/12, F 14/16, G 12/16, H 16/19.</p><p>Critical path A–B–D–G–H (19 days). Slack: C 4, E 4, F 9, others 0.</p><p>E has 4 days of slack, so a 5-day delay pushes G and H back 1 day: the project ends on day 20, and E–G becomes critical.</p>"
 },
 {
  "q": "Explain cyclomatic complexity, give two ways to compute it, and find it for code with one if, one while and one if with a compound condition <code>(a || b)</code>. Write the basis-path test cases. (8 marks)",
  "m": 8,
  "ans": "<p>Cyclomatic complexity V(G) is the number of independent paths through the program's flow graph, so the minimum number of test cases to run every statement and branch.</p><p>V(G) = E − N + 2 (edges and nodes of the flow graph) = number of regions = simple decisions + 1.</p><p>Here the compound condition counts as two, so 4 decisions and V(G) = 5. Five basis paths: each new path flips one decision compared with an earlier path (see the worked example for a full set).</p>"
 },
 {
  "q": "Calculate UFP and FP for 24 EI, 16 EO, 22 EQ, 4 ILF and 2 EIF (all average) with ΣFi = 46, and then the effort if the team produces 6.5 FP per person-month. (6 marks)",
  "m": 6,
  "ans": "<p>UFP = 96 + 80 + 88 + 40 + 14 = 318. FP = 318 × 1.11 = 352.98.</p><p>Effort = 352.98 / 6.5 ≈ 54.3 person-months.</p>"
 },
 {
  "q": "BAC ₹10 lakh; planned 50% done, actually 40% done, ₹4.5 lakh spent. Compute SV, CV, SPI, CPI and EAC, and advise the manager. (6 marks)",
  "m": 6,
  "ans": "<p>BCWS 5, BCWP 4, ACWP 4.5 (lakh). SV = −1, CV = −0.5, SPI = 0.8, CPI ≈ 0.89, EAC = 10 / 0.889 ≈ ₹11.25 lakh.</p><p>The project is 20% behind schedule and about 11% over budget. Re-plan the remaining work, look at the cause of the cost overrun, and warn the customer early.</p>"
 }
]
});
