(function(){const S=String.raw;
LESSONS.push(
{id:'2.1',mod:2,title:'Design, coding and modelling principles',min:20,
 read:[['Module 2_1 Design Principles.pdf','Pressman 9e §9.4.1, from p. 174'],['Module 2_2 Coding Principles.pdf','coding and testing principles'],['Module 2_3 Modeling Principles.pdf','§6.2.3 to 6.2.4, pp. 93 to 95']],
 body:S`<p>Principles are the habits that let a design survive change.</p>
<table><tr><th>Group</th><th>Key ideas</th></tr>
<tr><td>Design</td><td><b>Abstraction</b> (hide detail), <b>modularity</b>, <b>information hiding</b> (small interface, private internals), <b>separation of concerns</b> (one part, one job), reuse and low change impact</td></tr>
<tr><td>Coding</td><td>Meaningful names, short functions, comment <i>why</i> not <i>what</i>, <b>DRY</b> (don't repeat yourself), <b>KISS</b> (keep it simple), validate input, handle errors, review code</td></tr>
<tr><td>Modelling</td><td>Keep models simple and only as detailed as needed; show several views (data, function, behaviour); discard models that no longer help; a model exists to communicate and test understanding</td></tr></table>
<p>A design model has data design, architectural design, interface design and component-level design elements, moving from the big picture to detail.</p>`,
 qs:[{q:'DRY stands for',o:['Do Repeat Yourself','Don\'t Repeat Yourself','Debug Run Yield','Design Review Yearly'],a:1,w:'Avoid duplication.'},{q:'Information hiding means',o:['encrypting data','exposing a small interface and keeping internals private','deleting old code','hiding bugs'],a:1,w:'The module\'s inside stays private.'}]},

{id:'2.2',mod:2,title:'Design patterns',min:20,
 read:[['Module 2_4 Design Patterns.pdf','Pressman 9e §14.1, pp. 290 to 294'],['Module 2_5 Machine Learning and Pattern Discoverty.pdf','§14.1.4, p. 294 onwards']],
 body:S`<p>A <b>design pattern</b> is a proven, named solution to a recurring problem in a given context. It is a template, not finished code, and the name gives the team a shared vocabulary. Pressman describes a pattern by its context, problem and solution.</p>
<table><tr><th>Category</th><th>Purpose</th><th>Examples</th></tr><tr><td>Creational</td><td>How objects are created</td><td>Singleton (one instance), Factory</td></tr><tr><td>Structural</td><td>How classes and objects are composed</td><td>Adapter (convert one interface to another), Facade</td></tr><tr><td>Behavioural</td><td>How objects interact and share work</td><td>Observer (notify dependants), Strategy</td></tr></table>
<p>A pattern description also records forces, consequences, implementation issues, known uses and related patterns. <b>Frameworks</b> are larger skeletons that patterns help you use.</p>
<p><b>Machine learning and pattern discovery:</b> ML can mine large codebases and defect histories to find recurring structures and likely bug locations, so tools can suggest designs or refactorings.</p>`,
 qs:[{q:'Singleton belongs to which category?',o:['Creational','Structural','Behavioural','Architectural'],a:0,w:'It controls object creation.'},{q:'The Adapter pattern',o:['ensures one instance','converts one interface into the one clients expect','notifies dependants','creates objects'],a:1,w:'It adapts interfaces.'}]},

{id:'2.3',mod:2,title:'Requirement engineering: the seven tasks',min:25,
 read:[['Module 2_6 Requirement Engineering.pdf','Pressman 9e §7.1, from p. 103 (inception to management)']],
 body:S`<p>Requirement engineering finds out, analyses, documents and checks what the customer needs. It runs through seven overlapping tasks:</p>
<ol><li><b>Inception:</b> understand the problem and who wants it solved.</li><li><b>Elicitation:</b> collect requirements from stakeholders.</li><li><b>Elaboration:</b> refine into a model of function, data and behaviour.</li><li><b>Negotiation:</b> resolve conflicts and rank by priority, cost and risk.</li><li><b>Specification:</b> write the SRS.</li><li><b>Validation:</b> check it is complete, consistent and testable.</li><li><b>Management:</b> track and control changes.</li></ol>
<p class="note">Memory aid: I Eat Every Night, So Very Much (Inception, Elicitation, Elaboration, Negotiation, Specification, Validation, Management).</p>
<p><b>Two levels:</b> <b>user requirements</b> are short statements for managers ("generate monthly cost reports"); <b>system requirements</b> give the exact detail developers need.</p>`,
 qs:[{q:'Which task ranks requirements and resolves conflicts?',o:['Elicitation','Elaboration','Negotiation','Validation'],a:2,w:'Negotiation.'},{q:'The SRS is produced during',o:['Inception','Specification','Management','Testing'],a:1,w:'Specification writes it down.'}]},

{id:'2.4',mod:2,title:'Gathering requirements; functional and non-functional',min:30,
 read:[['Module 2_8 Requirement Gathering.pdf','Pressman 9e §7.3, pp. 111 to 114'],['Module 2_8 Non Functional Requirements.pdf','§7.2.5, p. 109']],
 body:S`<p><b>Gathering techniques:</b> interviews, questionnaires, observation, workshops (JAD), brainstorming, prototyping, use cases and studying existing documents. Most projects combine two or three.</p>
<table><tr><th></th><th>Functional</th><th>Non-functional</th></tr><tr><td>Says</td><td>What the system <b>does</b></td><td>How <b>well</b> it does it</td></tr><tr><td>Test</td><td>Yes/no check</td><td>Needs a number or quality word</td></tr><tr><td>Example</td><td>User can reset a password by email</td><td>Pages load in under 2 seconds</td></tr></table>
<p>Non-functional types: <b>product</b> (speed, memory, reliability, security, usability), <b>organisational</b> (company policy, language to use), <b>external</b> (laws, regulators).</p>
<p>The common mistake is a vague goal. "Easy to use" cannot be tested. Turn each goal into a measurable form.</p>
<table><tr><th>Vague</th><th>Measurable</th></tr><tr><td>Fast</td><td>95% of searches return in under 2 s</td></tr><tr><td>Reliable</td><td>Availability of at least 99.9% per month</td></tr><tr><td>Easy to use</td><td>A new user completes checkout in under 3 minutes with no help</td></tr></table>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> Classify: (a) the system sends an SMS on booking; (b) the app must be available 99.9% of the time.</p><ol><li>(a) describes something the system does, so it is <b>functional</b>.</li><li>(b) states a quality level with a number, so it is <b>non-functional</b> (reliability).</li></ol></div>`,
 qs:[{q:'"Pages must load in under 2 seconds" is',o:['functional','a use case','non-functional (performance)','a class attribute'],a:2,w:'It states a quality level.'},{q:'A requirement set by law is',o:['product','organisational','external','functional'],a:2,w:'External requirements come from outside the organisation.'}]},

{id:'2.5',mod:2,title:'Requirement analysis and use cases',min:30,
 read:[['Module 2_7 Requirement Analysis.pdf','Pressman 9e §8.1, pp. 128 to 129'],['Module 2_8 Requirement Modeling.pdf','§8.1.3 to 8.2, pp. 129 to 135 (use cases)']],
 body:S`<p>The analysis model is a bridge between the system description and the design. A system model is an abstract view that leaves out detail, and each model shows one <b>perspective</b>: external (context), interaction, structural or behavioural.</p>
<h4>Use cases</h4>
<p>A use case is one task that involves interaction with the outside. <b>Actors</b> may be people or other systems. Documented with a diagram and a table (actors, description, data, stimulus, response, comments).</p>
<ul><li><b>Actor:</b> stick figure. <b>Use case:</b> oval. <b>System boundary:</b> rectangle.</li><li><b>&lt;&lt;include&gt;&gt;:</b> the base use case always calls the other (Withdraw includes Verify PIN).</li><li><b>&lt;&lt;extend&gt;&gt;:</b> optional extra behaviour (Print Receipt).</li></ul>
<figure><img src="fig/usecase.svg" alt="Use case diagram for an ATM"><figcaption>ATM use case diagram: actors Customer and Bank System.</figcaption></figure>
<div class="we"><span class="tag">Worked example</span><p><b>Q.</b> Draw the use cases for an ATM.</p><ol><li>Actors: Customer and Bank System.</li><li>Use cases: Withdraw Cash, Check Balance, Change PIN.</li><li>Withdraw Cash includes Verify PIN, and is extended by the optional Print Receipt.</li></ol></div>`,
 qs:[{q:'In a use case diagram, <<include>> means',o:['one use case always calls another','a use case is optional','an actor inherits','a class has parts'],a:0,w:'Include is mandatory reuse; extend is optional.'},{q:'An actor can be',o:['only a person','a person or another system','only a database','only the developer'],a:1,w:'External systems are actors too.'}]},

{id:'2.6',mod:2,title:'Context diagram and data flow diagrams',min:30,
 read:[['Module 3_1 Context diagram.pdf','Pressman 9e §10.6, pp. 196 to 197 (architectural context)'],['Study book','Module 2, sections 2.5 and the blood-bank DFD']],
 body:S`<p>A <b>context diagram</b> (level-0 DFD) shows the whole system as one process with the external entities around it and the data flowing in and out. It answers: what is inside, what is outside? Where the boundary sits strongly affects the requirements.</p>
<p>A <b>level-1 DFD</b> splits that process into main processes and data stores.</p>
<table><tr><th>Symbol</th><th>Meaning</th></tr><tr><td>Rectangle</td><td>External entity (source or sink)</td></tr><tr><td>Circle or rounded box</td><td>Process (transforms data)</td></tr><tr><td>Open-ended bar</td><td>Data store</td></tr><tr><td>Arrow</td><td>Data flow, labelled with the data</td></tr></table>
<p><b>Rules:</b> data cannot flow directly between two stores or two entities; every process has an input and an output; level-1 flows must balance with the context diagram.</p>
<figure><img src="fig/ctx.svg" alt="Context diagram of a blood bank"><figcaption>Context diagram of a blood bank system.</figcaption></figure>
<figure><img src="fig/level1.svg" alt="Level 1 DFD of a blood bank"><figcaption>Level-1 DFD: three processes and two data stores.</figcaption></figure>`,
 qs:[{q:'A context diagram shows',o:['internal classes','the system as one process with external entities','message order','object states'],a:1,w:'It is the level-0 DFD.'},{q:'Data may NOT flow directly',o:['from entity to process','from process to store','between two data stores','from store to process'],a:2,w:'A process must sit between stores.'}]},

{id:'2.7',mod:2,title:'Activity and sequence diagrams',min:35,
 read:[['Module 2_8 Requirement Modeling.pdf','flow and behaviour modelling pages'],['Study book','Module 2, sections 2.5 and the hospital worked examples']],
 body:S`<h4>Activity diagram (data-driven)</h4>
<p>A flowchart of a process. Filled circle = start, rounded box = action, diamond = decision, thick bar = fork or join (parallel work), circled dot = end. <b>Swimlanes</b> show who does each action.</p>
<figure><img src="fig/activity.svg" alt="Hospital appointment activity diagram"><figcaption>Hospital appointment: five swimlanes and four decisions.</figcaption></figure>
<h4>Sequence diagram</h4>
<p>Objects and actors sit along the top with dotted vertical <b>lifelines</b>; arrows show messages in time order from top to bottom. Solid arrows are calls, dashed arrows are replies, and an <code>alt</code> frame shows an alternative path.</p>
<figure><img src="fig/sequence.svg" alt="Sequence diagram"><figcaption>The same hospital scenario as a sequence diagram: seven lifelines and fifteen numbered calls.</figcaption></figure>
<p><b>Method for scenario questions:</b> list the nouns (these become actors, lifelines or swimlanes), list the verbs (these become actions or messages), mark every decision with yes and no branches, then draw.</p>`,
 qs:[{q:'Which diagram shows lifelines and messages in time order?',o:['Class','Sequence','State','Use case'],a:1,w:'Sequence diagram.'},{q:'In an activity diagram, a diamond is',o:['an action','a start','a decision','an end'],a:2,w:'Diamonds branch on a condition.'}]},

{id:'2.8',mod:2,title:'Class and state diagrams, and model-driven engineering',min:30,
 read:[['Module 2_8 Requirement Modeling.pdf','class-based and behavioural modelling pages'],['Study book','Module 2, sections 2.5']],
 body:S`<h4>Class diagram</h4>
<p>Each class is a box with <b>name, attributes, operations</b>. Visibility: <code>+</code> public, <code>-</code> private, <code>#</code> protected. Relationships: <b>association</b>, <b>generalisation</b> (inheritance), <b>aggregation</b> ("part-of").</p>
<figure><img src="fig/classdiag.svg" alt="Class diagram"><figcaption>Account and Customer, with SavingsAccount and CurrentAccount as subclasses.</figcaption></figure>
<h4>State diagram (event-driven)</h4>
<p>A finite set of states, with events moving the system between them. Typical examples are a login with lock-out and a microwave oven.</p>
<figure><img src="fig/state.svg" alt="Login state diagram"><figcaption>Login: five states and six transitions.</figcaption></figure>
<h4>Model-driven engineering</h4>
<p>Models, not programs, are the main output and code is generated from them. MDA uses <b>CIM</b> (domain), <b>PIM</b> (platform independent) and <b>PSM</b> (platform specific). Advantage: higher abstraction, cheaper porting. Disadvantage: the translators are costly to build.</p>`,
 qs:[{q:'Event-driven behaviour is modelled with',o:['activity diagram','class diagram','state diagram','context diagram'],a:2,w:'States and transitions.'},{q:'In MDA the platform independent model is',o:['CIM','PIM','PSM','MDE'],a:1,w:'PIM.'}]}
);})();
