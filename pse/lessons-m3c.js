COURSE.lessons.push({
  id: 'm3-11',
  mod: 3,
  title: 'Lab case study: SRS and use case diagram (Scenario 32, Construction Project Monitoring)',
  min: 25,
  hy: true,
  html: String.raw`
<p class="lead">Your lab case study is the best revision for SRS and use case questions, because you built both yourself. This lesson turns it into a worked example you can reproduce in an exam.</p>

<h2>1. The SRS you wrote (IEEE 830 layout)</h2>
<div class="tw"><table><tr><th class="l">Section</th><th class="l">What goes in it</th></tr>
<tr><td class="l">1 Introduction</td><td class="l">Purpose, scope, definitions, references, overview</td></tr>
<tr><td class="l">2 Overall description</td><td class="l">Product perspective, functions, user classes, constraints, assumptions</td></tr>
<tr><td class="l">3 Specific requirements</td><td class="l">Functional (FR01-, FR02- …) and non-functional (NFR01- …), interfaces</td></tr>
<tr><td class="l">Appendices</td><td class="l">Permission matrix, task-status transitions, glossary</td></tr></table></div>
<div class="wex"><p class="lab">Worked example: one FR and one NFR from your SRS style</p>
<p><b>FR01-</b> The system shall allow a Project Manager to create a project with name, site location, start date and budget.</p>
<p><b>NFR01-</b> The system shall load the project dashboard within 3 seconds for up to 100 concurrent users.</p>
<p>A functional requirement says <i>what</i> the system does; a non-functional one says <i>how well</i> (performance, security, usability, reliability). Each should be testable.</p></div>
<p>Your document had 69 FRs and 28 NFRs, enough to show the scale expected in a real SRS.</p>

<h2>2. The use case diagram you drew</h2>
<div class="tw"><table><tr><th class="l">Actor</th><th class="l">Typical use cases</th></tr>
<tr><td class="l">Administrator</td><td class="l">Manage Users, Assign Roles</td></tr>
<tr><td class="l">Project Manager</td><td class="l">Create Project, Assign Task, Approve Report</td></tr>
<tr><td class="l">Site Engineer</td><td class="l">Update Progress, Upload Photos, Report Issue</td></tr>
<tr><td class="l">Contractor</td><td class="l">View Tasks, Submit Invoice</td></tr>
<tr><td class="l">Management Viewer</td><td class="l">View Dashboard, Export Report</td></tr></table></div>
<p>All five inherit from an abstract <b>User</b> actor (generalization), so shared use cases such as View Profile attach once to User.</p>
<div class="tw"><table><tr><th class="l">Relationship</th><th class="l">Arrow</th><th class="l">Meaning / example</th></tr>
<tr><td class="l">Association</td><td class="l">solid line</td><td class="l">Actor takes part: Site Engineer — Update Progress</td></tr>
<tr><td class="l">«include»</td><td class="l">dashed, base → included</td><td class="l">Always happens: Approve Report «include» View Report</td></tr>
<tr><td class="l">«extend»</td><td class="l">dashed, extension → base</td><td class="l">Optional, under a condition: Flag Delay «extend» Update Progress</td></tr>
<tr><td class="l">Generalization</td><td class="l">hollow triangle</td><td class="l">Site Engineer → User</td></tr>
<tr><td class="l">Realization</td><td class="l">—</td><td class="l">Not used here: it belongs to class diagrams (class implements interface)</td></tr></table></div>
<div class="box"><p class="t">Rules your faculty applied</p><ul><li>Use case names: verb + noun, at most three words, no "-ing" forms (Update Progress, not Updating Progress).</li><li>Log In is left out: it is a precondition, not a user goal.</li><li>The system boundary box holds the use cases; actors stay outside.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">include vs extend arrow direction</div><div class="bk">include: base → included; extend: extension → base</div></div>
<div class="flip"><div class="fr">FR vs NFR</div><div class="bk">What the system does vs how well it does it</div></div>
<div class="flip"><div class="fr">Why no Log In use case?</div><div class="bk">It is a precondition, not a goal that gives the actor value</div></div>
</div>
`,
  quiz: [
    {q: 'Which is a non-functional requirement?', o: ['Create a project', 'Assign a task', 'Dashboard loads within 3 s', 'Upload site photos'], a: 2, w: 'It states how well, not what.'},
    {q: 'The «extend» arrow points from', o: ['Base to extension', 'Extension to base', 'Actor to use case', 'Use case to actor'], a: 1, w: 'The optional behaviour extends the base.'},
    {q: 'Realization belongs mainly in', o: ['Use case diagrams', 'Class diagrams', 'Activity diagrams', 'Context diagrams'], a: 1, w: 'A class realises an interface.'},
    {q: 'A good use case name is', o: ['Updating Progress', 'Update Progress', 'Progress', 'The engineer updates the progress of the site'], a: 1, w: 'Short verb + noun, no -ing.'},
    {q: 'Five actors inheriting from an abstract User shows', o: ['Include', 'Extend', 'Generalization', 'Dependency'], a: 2, w: 'Hollow-triangle generalization between actors.'}
  ],
  exam: [
    {q: 'Draw a use case diagram for a Construction Project Monitoring system with at least four actors, and show one «include», one «extend» and one generalization.', m: 10, ans: String.raw`<p>Actors outside the system box: Administrator, Project Manager, Site Engineer, Contractor (and Management Viewer), all generalised to User. Use cases inside: Create Project, Assign Task, Update Progress, Report Issue, Approve Report, View Dashboard. Show Approve Report «include» View Report, Flag Delay «extend» Update Progress, and the hollow-triangle generalization to User. Marks: actors and boundary 3, use cases 3, relationships 3, neatness 1.</p>`},
    {q: 'List the sections of an IEEE SRS and write two functional and two non-functional requirements for a construction monitoring system.', m: 5, ans: String.raw`<p>Sections as in section 1. FR: create project; site engineer updates task percentage. NFR: dashboard under 3 s for 100 users; role-based access with encrypted passwords.</p>`}
  ]
});
