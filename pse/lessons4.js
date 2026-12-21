(function(){const S=String.raw;
LESSONS.push(
{id:'5.1',mod:5,title:'Project management and the W5HH principle',min:20,
 read:[['Study book','Module 5, sections 5.1 to 5.2']],
 body:S`<p>Project management plans, monitors and controls people, process and product. The four P's are <b>People, Product, Process, Project</b>.</p>
<h4>W5HH (Boehm)</h4>
<p>Seven questions that define the plan:</p>
<table><tr><th>Question</th><th>Asks</th></tr><tr><td>Why is the system being developed?</td><td>business reason</td></tr><tr><td>What will be done?</td><td>scope and tasks</td></tr><tr><td>When will it be done?</td><td>schedule</td></tr><tr><td>Who is responsible?</td><td>roles</td></tr><tr><td>Where are they located?</td><td>organisational and customer location</td></tr><tr><td>How will the work be done?</td><td>technical approach</td></tr><tr><td>How much of each resource?</td><td>effort, cost, tools</td></tr></table>
<p>Project scope is fixed first, then estimates, risks, schedule and tracking follow.</p>`,
 qs:[{q:'W5HH has how many questions?',o:['5','6','7','8'],a:2,w:'Why, What, When, Who, Where, How, How much.'},{q:'The four P\'s are',o:['People, Product, Process, Project','Plan, Product, Price, People','Process, Program, Plan, Profit','People, Policy, Process, Product'],a:0,w:'People, Product, Process, Project.'}]},

{id:'5.2',mod:5,title:'Estimation: function points and COCOMO',min:40,
 read:[['Study book','Module 5, sections 5.3 to 5.4 and worked examples']],
 body:S`<h4>Function points (FP)</h4>
<p>FP measure size from the user's view, independent of language. Count five items: external inputs, external outputs, external inquiries, internal logical files, external interface files; weight each as simple, average or complex.</p>
$$FP=UFP\times VAF,\qquad VAF=0.65+0.01\sum F_i$$
<p>The 14 factors $F_i$ are each rated 0 to 5, so $VAF$ lies between 0.65 and 1.35.</p>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> UFP = 120 and the 14 factors sum to 40. Find FP.</p><ol><li>$VAF=0.65+0.01\times40=1.05$.</li><li>$FP=120\times1.05=126$.</li></ol></div>
<h4>Basic COCOMO</h4>
$$E=a\,(KLOC)^b\ \text{person-months},\qquad D=c\,E^d\ \text{months}$$
<table><tr><th>Mode</th><th>a</th><th>b</th><th>c</th><th>d</th></tr><tr><td>Organic</td><td>2.4</td><td>1.05</td><td>2.5</td><td>0.38</td></tr><tr><td>Semi-detached</td><td>3.0</td><td>1.12</td><td>2.5</td><td>0.35</td></tr><tr><td>Embedded</td><td>3.6</td><td>1.20</td><td>2.5</td><td>0.32</td></tr></table>
<p>Organic: small teams, familiar problems. Embedded: tight hardware and operational constraints. People needed $=E/D$.</p>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> An organic project of 32 KLOC. Find effort, time and team size.</p><ol><li>$E=2.4\times32^{1.05}\approx91$ person-months.</li><li>$D=2.5\times91^{0.38}\approx13.9$ months.</li><li>People $=91/13.9\approx6.5$, about 7.</li></ol></div>
<p>Check your values with a calculator in the exam hall: the exponents are the usual place to slip.</p>`,
 qs:[{q:'UFP = 100, sum of factors = 30. FP is',o:['95','100','130','65'],a:0,w:'VAF = 0.95, so FP = 95.'},{q:'Which COCOMO mode has the largest exponent b?',o:['Organic','Semi-detached','Embedded','All equal'],a:2,w:'Embedded: 1.20.'}]},

{id:'5.3',mod:5,title:'Scheduling: PERT, CPM, WBS and Gantt',min:40,
 read:[['Study book','Module 5, sections 5.5 and the PERT worked example']],
 body:S`<p>A <b>work breakdown structure (WBS)</b> divides the project into deliverables and tasks. A <b>Gantt chart</b> shows tasks as bars against time. A <b>network diagram</b> shows dependencies.</p>
<h4>PERT</h4>
<p>Each activity has an optimistic $o$, most likely $m$ and pessimistic $p$ time:</p>
$$t_e=\frac{o+4m+p}{6},\qquad \sigma=\frac{p-o}{6}$$
<h4>Critical path method</h4>
<p>Forward pass gives earliest start/finish, backward pass gives latest. <b>Slack = LS − ES</b>. The <b>critical path</b> is the longest path; its activities have zero slack and its length is the project duration.</p>
<figure><img src="fig/pert.svg" alt="PERT network"><figcaption>A PERT network; the critical path is the longest route.</figcaption></figure>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> $o=2$, $m=5$, $p=14$. Expected time?</p><ol><li>$t_e=(2+20+14)/6=6$ days.</li><li>$\sigma=(14-2)/6=2$ days.</li></ol></div>`,
 qs:[{q:'o=3, m=6, p=9. Expected time is',o:['5','6','7','9'],a:1,w:'(3+24+9)/6 = 6.'},{q:'Activities on the critical path have',o:['maximum slack','zero slack','negative duration','no dependencies'],a:1,w:'Any delay delays the project.'}]},

{id:'5.4',mod:5,title:'Software quality assurance and reviews',min:30,
 read:[['Study book','Module 5, sections 5.6 to 5.7']],
 body:S`<p><b>Quality assurance (QA)</b> prevents defects by controlling the process; <b>quality control (QC)</b> finds defects in the product. SQA activities: standards, reviews and audits, testing, error and defect collection, change control, security and risk management.</p>
<table><tr><th>Review</th><th>Formality</th><th>Led by</th></tr><tr><td>Informal / walkthrough</td><td>Low: author presents to peers</td><td>Author</td></tr><tr><td>Technical review</td><td>Medium: finds errors against standards</td><td>Moderator</td></tr><tr><td>Inspection</td><td>High: roles, checklists, metrics</td><td>Trained moderator</td></tr></table>
<p><b>Cost of quality</b> has prevention, appraisal and failure costs. The later a defect is found, the more it costs to fix: it is cheapest at requirements time.</p>
<p><b>Standards:</b> ISO 9001 for quality management, CMMI for process maturity, and ISO/IEC 25010 for product quality characteristics (functionality, reliability, usability, efficiency, maintainability, portability).</p>`,
 qs:[{q:'QA focuses on',o:['finding defects in the product','preventing defects through the process','writing code','marketing'],a:1,w:'QC finds defects; QA prevents them.'},{q:'The most formal review type is',o:['walkthrough','inspection','pair review','self check'],a:1,w:'Inspection has roles and checklists.'}]},

{id:'5.5',mod:5,title:'Reliability, availability and maintenance',min:30,
 read:[['Study book','Module 5, sections 5.8 and the availability example']],
 body:S`<p>Software reliability is the probability of failure-free operation for a specified time.</p>
$$MTBF=MTTF+MTTR,\qquad Availability=\frac{MTTF}{MTTF+MTTR}\times100\%$$
<p>MTTF = mean time to failure, MTTR = mean time to repair. Failure intensity is $1/MTTF$ for a constant rate.</p>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> MTTF = 200 h, MTTR = 20 h.</p><ol><li>MTBF = 220 h.</li><li>Availability = $200/220=90.9\%$.</li></ol></div>
<h4>Maintenance types</h4>
<table><tr><th>Type</th><th>Purpose</th></tr><tr><td>Corrective</td><td>Fix faults</td></tr><tr><td>Adaptive</td><td>Adapt to a new environment</td></tr><tr><td>Perfective</td><td>Add or improve features</td></tr><tr><td>Preventive</td><td>Restructure to avoid future problems</td></tr></table>
<p>Also see the SLA lesson (1.0): uptime figures in an SLA are availability targets.</p>`,
 qs:[{q:'MTTF 90 h, MTTR 10 h. Availability is',o:['80%','90%','10%','99%'],a:1,w:'90/100 = 90%.'},{q:'Changing software for a new operating system is',o:['corrective','adaptive','perfective','preventive'],a:1,w:'Adaptive maintenance.'}]},

{id:'5.6',mod:5,title:'Risk management',min:25,
 read:[['Study book','Module 5, section 5.9']],
 body:S`<p>A <b>risk</b> is a possible future problem. Categories: project, technical, business. The process: <b>identify, analyse, plan, monitor</b>.</p>
$$RE=P\times C$$
<p>Risk exposure is probability times cost of loss. Rank risks by RE and mitigate the top ones first.</p>
<table><tr><th>Strategy</th><th>Meaning</th></tr><tr><td>Avoid</td><td>Remove the cause</td></tr><tr><td>Mitigate</td><td>Reduce probability or impact</td></tr><tr><td>Transfer</td><td>Insurance, contracts</td></tr><tr><td>Accept</td><td>Plan a contingency and carry on</td></tr></table>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> A key developer might leave: P = 0.3, loss = 6 person-months.</p><ol><li>$RE=0.3\times6=1.8$ person-months.</li><li>Mitigation: documentation and pair work.</li></ol></div>`,
 qs:[{q:'P = 0.4, cost = 10 weeks. RE is',o:['4','10','0.4','25'],a:0,w:'0.4 × 10 = 4.'},{q:'Buying insurance is which strategy?',o:['avoid','mitigate','transfer','accept'],a:2,w:'Transfer the risk.'}]}
);})();
