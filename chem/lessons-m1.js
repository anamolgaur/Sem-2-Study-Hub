COURSE.lessons.push({
  id: 'm1-1',
  mod: 1,
  title: 'Thermodynamics: terminology and the zeroth law',
  min: 30,
  hy: false,
  html: String.raw`
<p class="lead">Thermodynamics is the bookkeeping of energy: it tells you how much heat and work a change involves and whether the change can happen on its own. Every later formula depends on the words in this lesson, so learn them exactly.</p>

<h2>1. System, surroundings and boundary</h2>
<div class="box def"><p class="t">Definition</p>
<p>The <b>system</b> is the part of the universe we study (the gas in a cylinder, the solution in a beaker). Everything else is the <b>surroundings</b>. The real or imaginary wall between them is the <b>boundary</b>. System + surroundings = <b>universe</b>.</p></div>

<svg viewBox="0 0 600 190" class="fig" role="img" aria-label="Open, closed and isolated systems: which of matter and energy can cross the boundary">
<rect x="10" y="10" width="180" height="170" rx="10" class="s-gray f-bg" stroke-width="1"/>
<text x="100" y="32" text-anchor="middle" font-size="14" class="t-green">Open</text>
<rect x="55" y="55" width="90" height="75" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="100" y="97" text-anchor="middle" font-size="12" class="t-green">system</text>
<line x1="18" y1="78" x2="47" y2="78" class="s-blue" stroke-width="3"/>
<polygon points="47,72 55,78 47,84" class="d-blue"/>
<text x="33" y="68" text-anchor="middle" font-size="11" class="t-blue">matter</text>
<line x1="182" y1="112" x2="153" y2="112" class="s-red" stroke-width="3"/>
<polygon points="153,106 145,112 153,118" class="d-red"/>
<text x="168" y="104" text-anchor="middle" font-size="11" class="t-red">energy</text>
<text x="100" y="160" text-anchor="middle" font-size="12" class="t-mute">matter and energy cross</text>

<rect x="210" y="10" width="180" height="170" rx="10" class="s-gray f-bg" stroke-width="1"/>
<text x="300" y="32" text-anchor="middle" font-size="14" class="t-amber">Closed</text>
<rect x="255" y="55" width="90" height="75" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="300" y="97" text-anchor="middle" font-size="12" class="t-amber">system</text>
<line x1="218" y1="78" x2="247" y2="78" class="s-gray" stroke-width="3" stroke-dasharray="4 3"/>
<text x="233" y="68" text-anchor="middle" font-size="11" class="t-mute">matter</text>
<text x="251" y="83" text-anchor="middle" font-size="16" class="t-red">✗</text>
<line x1="382" y1="112" x2="353" y2="112" class="s-red" stroke-width="3"/>
<polygon points="353,106 345,112 353,118" class="d-red"/>
<text x="368" y="104" text-anchor="middle" font-size="11" class="t-red">energy</text>
<text x="300" y="160" text-anchor="middle" font-size="12" class="t-mute">energy only</text>

<rect x="410" y="10" width="180" height="170" rx="10" class="s-gray f-bg" stroke-width="1"/>
<text x="500" y="32" text-anchor="middle" font-size="14" class="t-red">Isolated</text>
<rect x="455" y="55" width="90" height="75" rx="6" class="s-red f-red" stroke-width="5"/>
<text x="500" y="97" text-anchor="middle" font-size="12" class="t-red">system</text>
<line x1="418" y1="78" x2="447" y2="78" class="s-gray" stroke-width="3" stroke-dasharray="4 3"/>
<text x="433" y="68" text-anchor="middle" font-size="11" class="t-mute">matter</text>
<text x="449" y="83" text-anchor="middle" font-size="16" class="t-red">✗</text>
<line x1="582" y1="112" x2="553" y2="112" class="s-gray" stroke-width="3" stroke-dasharray="4 3"/>
<text x="568" y="104" text-anchor="middle" font-size="11" class="t-mute">energy</text>
<text x="551" y="117" text-anchor="middle" font-size="16" class="t-red">✗</text>
<text x="500" y="160" text-anchor="middle" font-size="12" class="t-mute">neither crosses</text>
</svg>

<div class="cards">
<div class="card2 green"><b>Open</b>Exchanges energy and matter. Water boiling in an open pan; a human body; a car engine with fuel in and exhaust out.</div>
<div class="card2 amber"><b>Closed</b>Exchanges energy, not matter. Gas heated in a sealed steel cylinder; a pressure cooker with the whistle shut.</div>
<div class="card2 red"><b>Isolated</b>Exchanges neither. Hot tea in an ideal sealed thermos; the universe as a whole.</div>
</div>

<div class="reveal"><button type="button" class="btn">Try it first: is a sealed bottle of soda in a fridge open, closed or isolated?</button><div hidden><p>Closed. The cap keeps CO$_2$ and water in (no matter crosses), but the glass lets heat out to the cold fridge air (energy crosses).</p></div></div>

<h2>2. Properties: intensive and extensive</h2>
<p>A <b>property</b> is any measurable feature of the system (P, V, T, mass, U, H, S, G).</p>
<div class="tw"><table>
<tr><th>Kind</th><th class="l">Test</th><th class="l">Examples</th></tr>
<tr><td class="b"><b>Extensive</b></td><td class="l">Doubles when you double the system; additive</td><td class="l">mass, volume, moles, U, H, S, G, heat capacity (J K$^{-1}$)</td></tr>
<tr><td class="g"><b>Intensive</b></td><td class="l">Same for any amount of the sample</td><td class="l">T, P, density, molar volume, concentration, melting point, boiling point, specific heat, molar heat capacity, EMF, refractive index</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip</p><p>The ratio of two extensive properties is intensive: density = mass / volume, molar volume = V / n, molar enthalpy = H / n. "Molar" or "specific" in front of an extensive quantity makes it intensive.</p></div>

<h2>3. State functions and path functions</h2>
<div class="box def"><p class="t">Key idea</p>
<p>A <b>state function</b> depends only on the present state of the system, not on how it got there. Its change between two states is fixed: $\Delta X = X_2 - X_1$, and $\oint dX = 0$ for a cycle. Examples: P, V, T, U, H, S, G, A.</p>
<p>A <b>path function</b> depends on the route taken. Heat (q) and work (w) are path functions. We never write $\Delta q$ or $\Delta w$; we write q and w. Their differentials are inexact ($\delta q$, $\delta w$).</p>
</div>
<p>Analogy: the height gained when you climb from the hostel to the top of a hill is a state function. The distance you walked depends on which road you took, so it is a path function.</p>

<svg viewBox="0 0 600 220" class="fig" role="img" aria-label="Two paths between the same states on a P-V diagram enclose different areas, so work depends on path">
<line x1="50" y1="180" x2="560" y2="180" stroke="currentColor" stroke-width="1.5"/>
<line x1="50" y1="180" x2="50" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="555" y="198" text-anchor="end" font-size="12" fill="currentColor">V</text>
<text x="40" y="22" text-anchor="end" font-size="12" fill="currentColor">P</text>
<path d="M210 180 L210 34.5 L230 50.7 L250 63.6 L270 74.2 L290 83 L310 90.5 L330 96.9 L350 102.4 L370 107.3 L370 180 Z" class="f-blue" stroke="none"/>
<rect x="210" y="107.3" width="160" height="72.7" class="f-amber" stroke="none"/>
<path d="M210 34.5 L230 50.7 L250 63.6 L270 74.2 L290 83 L310 90.5 L330 96.9 L350 102.4 L370 107.3" fill="none" class="s-blue" stroke-width="2.5"/>
<path d="M210 34.5 L210 107.3 L370 107.3" fill="none" class="s-amber" stroke-width="2.5" stroke-dasharray="6 4"/>
<circle cx="210" cy="34.5" r="5" class="d-acc"/>
<circle cx="370" cy="107.3" r="5" class="d-acc"/>
<text x="200" y="30" text-anchor="end" font-size="12" class="t-acc">state 1 (2 bar)</text>
<text x="380" y="103" font-size="12" class="t-acc">state 2 (1 bar)</text>
<text x="300" y="72" font-size="12" class="t-blue">path a: reversible isotherm</text>
<text x="290" y="150" text-anchor="middle" font-size="12" class="t-amber">path b: drop P, then expand at 1 bar</text>
<text x="420" y="150" font-size="12" class="t-mute">|w| = area under path</text>
<text x="420" y="166" font-size="12" class="t-mute">a: 1729 J, b: 1247 J</text>
</svg>

<h2>4. Thermodynamic processes</h2>
<div class="tw"><table>
<tr><th>Process</th><th>What is constant</th><th>q</th><th>w</th><th>$\Delta U$ (ideal gas)</th></tr>
<tr><td class="b">Isothermal</td><td>T ($dT = 0$)</td><td>$-w$</td><td>$-nRT\ln\frac{V_2}{V_1}$ (rev.)</td><td class="g">0</td></tr>
<tr><td class="r">Adiabatic</td><td>no heat flow</td><td class="g">0</td><td>$\Delta U$</td><td>$nC_{v,m}\Delta T$</td></tr>
<tr><td class="y">Isobaric</td><td>P</td><td>$\Delta H = nC_{p,m}\Delta T$</td><td>$-P\Delta V$</td><td>$nC_{v,m}\Delta T$</td></tr>
<tr><td class="p">Isochoric</td><td>V</td><td>$\Delta U$</td><td class="g">0</td><td>$nC_{v,m}\Delta T$</td></tr>
<tr><td>Cyclic</td><td>returns to start</td><td>$-w$</td><td>$-$(enclosed area)</td><td class="g">0</td></tr>
</table></div>
<p>A <b>reversible process</b> is carried out in infinitely small steps, so the system is always in equilibrium with the surroundings ($P_{ext} = P \pm dP$). It is an ideal limit and gives the <b>maximum</b> work from an expansion. An <b>irreversible process</b> is a real, finite-speed process (gas pushing against a constant, lower external pressure). Your slides' examples of reversibility: two bodies in thermal equilibrium (a tiny temperature change sends heat either way) and a gas held by a piston with $P_{ext} = P$ (a tiny pressure change moves the piston either way).</p>
<div class="cards">
<div class="card2 blue"><b>Reversible</b>Infinitely slow; always at equilibrium; can be undone leaving no change anywhere; maximum work; ideal limit; $\Delta S_{univ} = 0$.</div>
<div class="card2 amber"><b>Irreversible</b>Finite speed; not at equilibrium in between; friction and heat losses; less work; all real processes; $\Delta S_{univ} &gt; 0$.</div>
</div>

<h2>5. Thermodynamic equilibrium</h2>
<p>A system is in thermodynamic equilibrium when its properties do not change with time. It needs three things at once: <b>thermal</b> equilibrium (same T everywhere), <b>mechanical</b> equilibrium (no unbalanced pressure) and <b>chemical</b> equilibrium (composition constant).</p>

<h2>6. The zeroth law</h2>
<div class="box formula"><p class="t">Zeroth law of thermodynamics</p>
<p>If body A is in thermal equilibrium with body C, and body B is also in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.</p>
<p>In symbols: if $T_A = T_C$ and $T_B = T_C$ then $T_A = T_B$.</p>
</div>
<p>Why it matters: it defines <b>temperature</b> as the property that is equal for bodies in thermal equilibrium, and it is the basis of every <b>thermometer</b>. C is the thermometer: if it reads the same in A and in B, A and B will exchange no heat when put in contact. It was named "zeroth" because it was recognised after the first and second laws but is more basic than both.</p>
<svg viewBox="0 0 420 160" class="fig" role="img" aria-label="Zeroth law: A and B each in equilibrium with thermometer C, hence with each other">
<rect x="20" y="40" width="90" height="60" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="65" y="76" font-size="15" text-anchor="middle" class="t-blue">A</text>
<rect x="310" y="40" width="90" height="60" rx="6" class="s-green f-green" stroke-width="2"/>
<text x="355" y="76" font-size="15" text-anchor="middle" class="t-green">B</text>
<rect x="175" y="40" width="70" height="60" rx="6" class="s-amber f-amber" stroke-width="2"/>
<text x="210" y="68" font-size="14" text-anchor="middle" class="t-amber">C</text>
<text x="210" y="86" font-size="11" text-anchor="middle" class="t-amber">thermometer</text>
<line x1="110" y1="70" x2="175" y2="70" class="s-acc" stroke-width="2"/>
<line x1="245" y1="70" x2="310" y2="70" class="s-acc" stroke-width="2"/>
<text x="142" y="62" font-size="11" text-anchor="middle" class="t-acc">T_A = T_C</text>
<text x="278" y="62" font-size="11" text-anchor="middle" class="t-acc">T_B = T_C</text>
<path d="M65 100 Q210 150 355 100" class="s-purple" fill="none" stroke-width="2" stroke-dasharray="5 4"/>
<text x="210" y="148" font-size="12" text-anchor="middle" class="t-purple">therefore T_A = T_B (no heat flows)</text>
</svg>

<h3>Applications of the zeroth law (from your slides)</h3>
<ul>
<li><b>Temperature measurement</b>: a thermometer placed in contact with a body reaches thermal equilibrium with it, so its reading is the body's temperature.</li>
<li><b>Calibration of thermometers</b>: several thermometers are calibrated against one standard; because thermal equilibrium is transitive, they all read the same for the same system.</li>
<li><b>Thermal control in engineering</b>: in spacecraft, electronics and climate control, every component in equilibrium with the thermostat is at the thermostat's temperature.</li>
</ul>
<p><b>Thermal equilibrium</b> (slide definition): two systems are in thermal equilibrium if there is no net flow of heat between them when they are connected by a path that lets heat through.</p>

<h2>7. Sign convention: the one your slides use</h2>
<div class="box formula"><p class="t">Your slides: $\Delta U = q + w$ (IUPAC convention)</p>
<p>Your class slides define <b>w = work done on the system</b> and <b>q = heat transferred to the system</b>, and say both are <b>positive when energy enters the system</b> and negative when energy leaves it. That is the IUPAC (chemistry) convention, so the first law on your slides is $\Delta U = q + w$ with $dw = -P_{ext}\,dV$.</p>
<p>$q &gt; 0$: heat absorbed. $q &lt; 0$: heat released. $w &gt; 0$: work done on the gas (compression). $w &lt; 0$: work done by the gas (expansion).</p>
<p>Check from the slides' own numerical: for water turning into steam the slides write $w = -3100$ J mol$^{-1}$, negative because the expanding system does work on the surroundings.</p>
</div>
<svg viewBox="0 0 520 170" class="fig" role="img" aria-label="Sign convention: energy entering the system is positive, energy leaving is negative">
<rect x="190" y="45" width="140" height="80" rx="8" class="s-acc f-acc" stroke-width="2"/>
<text x="260" y="82" text-anchor="middle" font-size="14" class="t-acc">system</text>
<text x="260" y="100" text-anchor="middle" font-size="12" class="t-acc">ΔU = q + w</text>
<line x1="40" y1="65" x2="182" y2="65" class="s-green" stroke-width="3"/>
<polygon points="182,59 190,65 182,71" class="d-green"/>
<text x="110" y="57" text-anchor="middle" font-size="12" class="t-green">q &gt; 0 (heat absorbed)</text>
<line x1="40" y1="108" x2="182" y2="108" class="s-green" stroke-width="3"/>
<polygon points="182,102 190,108 182,114" class="d-green"/>
<text x="110" y="128" text-anchor="middle" font-size="12" class="t-green">w &gt; 0 (compression)</text>
<line x1="330" y1="65" x2="472" y2="65" class="s-red" stroke-width="3"/>
<polygon points="472,59 480,65 472,71" class="d-red"/>
<text x="405" y="57" text-anchor="middle" font-size="12" class="t-red">q &lt; 0 (heat released)</text>
<line x1="330" y1="108" x2="472" y2="108" class="s-red" stroke-width="3"/>
<polygon points="472,102 480,108 472,114" class="d-red"/>
<text x="405" y="128" text-anchor="middle" font-size="12" class="t-red">w &lt; 0 (expansion)</text>
<text x="260" y="158" text-anchor="middle" font-size="12" class="t-mute">in = positive, out = negative</text>
</svg>
<div class="box danger"><p class="t">Slide check: one slide uses the other symbol</p>
<p>The slide on molar heat capacity at constant pressure writes $\Delta U = q - w$. There, w stands for work done <b>by</b> the system ($P\Delta V$), the physics-book convention. The physics is the same; only the symbol changes. In the exam write $\Delta U = q + w$ ("w = work done on the system") as the rest of your slides do, and never mix the two in one answer.</p>
</div>

<h2>8. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Classify each as open, closed or isolated: (a) a pressure cooker with the whistle shut, being heated; (b) a human body; (c) a sealed, perfectly insulated bomb calorimeter jacket and its contents taken together.</p>
<p class="sol">Solution</p>
<ol><li>(a) Heat enters but no steam escapes while the whistle is shut: closed.</li>
<li>(b) We breathe, eat and sweat (matter) and lose heat (energy): open.</li>
<li>(c) Neither heat nor matter crosses the outer insulated wall: isolated.</li></ol>
<p class="ans">Answer: (a) closed, (b) open, (c) isolated.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Show that work is a path function. One mole of an ideal gas at 300 K expands isothermally from 2.0 bar to 1.0 bar (a) reversibly, (b) irreversibly against a constant external pressure of 1.0 bar. Take R = 8.314 J mol$^{-1}$ K$^{-1}$.</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. Both paths have the same initial and final states (300 K, 2.0 bar to 300 K, 1.0 bar), so $\Delta U = 0$ for both (ideal gas, isothermal).</div>
<div class="st">Step 2. (a) Reversible: $w = -nRT\ln\frac{P_1}{P_2} = -(1)(8.314)(300)\ln 2 = -1729$ J.</div>
<div class="st">Step 3. (b) Irreversible: $V_1 = \frac{RT}{P_1}$, $V_2 = \frac{RT}{P_2}$, so $w = -P_{ext}(V_2 - V_1) = -P_2\left(\frac{RT}{P_2} - \frac{RT}{P_1}\right) = -RT\left(1 - \frac{P_2}{P_1}\right)$.</div>
<div class="st">Step 4. $w = -(8.314)(300)(0.5) = -1247$ J.</div>
<div class="st">Step 5. Same start, same end, different w (and hence different q, since $q = -w$ here). The reversible path gives more work (larger area on the P-V diagram above).</div>
</div>
<p class="ans">Answer: w = $-1.73$ kJ (reversible) and $-1.25$ kJ (irreversible), while $\Delta U = 0$ in both: w is a path function, U is a state function.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Which of these are intensive: mass, density, molar enthalpy, EMF of a cell, internal energy, boiling point, heat capacity, specific heat?</p>
<p class="sol">Solution</p>
<ol><li>Ask: does the value change if I take half the sample?</li>
<li>Mass, internal energy, heat capacity halve: extensive.</li>
<li>Density, molar enthalpy, EMF, boiling point, specific heat stay the same: intensive.</li></ol>
<p class="ans">Answer: density, molar enthalpy, EMF, boiling point, specific heat are intensive.</p></div>

<div class="wex"><p class="lab">Worked example 4 (sign convention)</p>
<p class="q">Using $\Delta U = q + w$, find $\Delta U$ in each case: (a) a gas absorbs 500 J of heat and does 200 J of work on the surroundings; (b) 150 J of work is done on a gas while 60 J of heat leaks out; (c) a gas expands adiabatically doing 320 J of work.</p>
<p class="sol">Solution</p>
<ol><li>(a) Heat in: $q = +500$ J. Work done by the gas: $w = -200$ J. $\Delta U = 500 - 200 = +300$ J.</li>
<li>(b) Heat out: $q = -60$ J. Work done on the gas: $w = +150$ J. $\Delta U = -60 + 150 = +90$ J.</li>
<li>(c) Adiabatic: $q = 0$, $w = -320$ J. $\Delta U = -320$ J (the gas cools).</li></ol>
<p class="ans">Answer: (a) +300 J, (b) +90 J, (c) $-320$ J.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your slides' CAT-1 model question 1b)</p>
<p class="q">Clarify the type of each property: melting point, density, volume and heat energy.</p>
<p class="sol">Solution</p>
<ol><li>Melting point: the same for a crystal or a sack of the same solid, so intensive.</li>
<li>Density: mass / volume, a ratio of extensive properties, so intensive.</li>
<li>Volume: doubles with the amount, so extensive.</li>
<li>Heat energy: the heat needed or stored grows with the amount of matter, so extensive. (Heat is also a path function, not a property of the state; the slide question treats "heat energy" as the energy content, which is extensive.)</li></ol>
<p class="ans">Answer: intensive: melting point, density; extensive: volume, heat energy.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing $\Delta q$ or $\Delta w$. Heat and work are not state functions, so they have no "change".</li>
<li>Confusing adiabatic (no heat flow, T changes) with isothermal (T fixed, heat flows).</li>
<li>Calling a closed system isolated. Closed systems still exchange heat.</li>
<li>Mixing the two sign conventions in one answer. Pick $\Delta U = q + w$ and keep it.</li>
<li>Thinking heat capacity is intensive. Heat capacity (J/K) is extensive; specific heat (J g$^{-1}$ K$^{-1}$) and molar heat capacity are intensive.</li>
<li>Saying "temperature is the heat content". Temperature is intensive and decides the direction of heat flow; heat is energy in transit.</li>
</ul></div>

<div class="box exam"><p class="t">In your sample question bank (Q1, Q2) and slides (model Q 1b, 15a)</p>
<p>Classify systems with examples, intensive vs extensive with examples, and the zeroth law as the basis of temperature measurement. These are 2-5 mark parts, usually inside a bigger 10-mark question.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Closed system</div><div class="bk">Exchanges energy but not matter with the surroundings.</div></div>
<div class="flip"><div class="fr">Is heat capacity intensive?</div><div class="bk">No, it is extensive (J K$^{-1}$). Specific and molar heat capacities are intensive.</div></div>
<div class="flip"><div class="fr">Two path functions</div><div class="bk">Heat q and work w.</div></div>
<div class="flip"><div class="fr">$\oint dU$ for a cycle</div><div class="bk">Zero, because U is a state function.</div></div>
<div class="flip"><div class="fr">Zeroth law in one line</div><div class="bk">If A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.</div></div>
<div class="flip"><div class="fr">Sign of w for an expanding gas (your slides)</div><div class="bk">Negative: the system does work on the surroundings, $w = -P_{ext}\Delta V$.</div></div>
<div class="flip"><div class="fr">Adiabatic vs isothermal</div><div class="bk">Adiabatic: q = 0, T changes. Isothermal: T constant, heat flows.</div></div>
<div class="flip"><div class="fr">Three parts of thermodynamic equilibrium</div><div class="bk">Thermal, mechanical and chemical equilibrium together.</div></div>
</div>
`,
  quiz: [
    {q: 'A sealed, non-insulated flask of gas placed on a hot plate is a(n)', o: ['open system', 'closed system', 'isolated system', 'adiabatic system'], a: 1, w: 'Energy (heat) crosses the wall, matter does not: closed. It is not isolated (heat enters) and not adiabatic (that word means no heat flow).'},
    {q: 'Which pair are both path functions?', o: ['U and H', 'q and w', 'S and G', 'P and T'], a: 1, w: 'Heat and work depend on the route; U, H, S, G, P and T are all state functions.'},
    {q: 'Which property is intensive?', o: ['Enthalpy', 'Volume', 'Molar volume', 'Heat capacity'], a: 2, w: 'Molar volume is V/n, a ratio of two extensive properties, so it is intensive. Enthalpy, volume and heat capacity all double with the amount.'},
    {q: 'The zeroth law is the basis of', o: ['the definition of entropy', 'temperature measurement (thermometry)', 'the conservation of energy', 'the Carnot efficiency'], a: 1, w: 'It defines temperature as the property shared by bodies in thermal equilibrium. Energy conservation is the first law; entropy and Carnot belong to the second.'},
    {q: String.raw`In an isochoric process, which is true?`, o: [String.raw`$q = 0$`, String.raw`$w = 0$`, String.raw`$\Delta T = 0$`, String.raw`$\Delta U = 0$`], a: 1, w: String.raw`$\Delta V = 0$ so $w = -P\Delta V = 0$ and $\Delta U = q_v$. q = 0 is adiabatic; $\Delta T = 0$ is isothermal.`},
    {q: String.raw`For a complete cycle, which is always zero?`, o: ['q', 'w', String.raw`$\Delta U$`, String.raw`$q + w$ only if reversible`], a: 2, w: String.raw`U is a state function, so it returns to its starting value: $\oint dU = 0$ for any cycle, reversible or not. q and w individually need not be zero.`},
    {q: 'Which of these is NOT a state function?', o: ['Enthalpy', 'Entropy', 'Heat', 'Gibbs energy'], a: 2, w: 'Heat depends on the path. H, S and G depend only on the state.'},
    {q: 'Which list contains only intensive properties?', o: ['Mass, density, pressure', 'Melting point, density, refractive index, pressure', 'Volume, temperature, EMF', 'Internal energy, molar volume, concentration'], a: 1, w: 'Every item in option B is independent of amount. Mass, volume and internal energy are extensive, which spoils the other lists.'},
    {q: String.raw`A gas absorbs 400 J of heat and does 150 J of work on the surroundings. Using $\Delta U = q + w$, $\Delta U$ is`, o: ['+550 J', '+250 J', '−250 J', '−550 J'], a: 1, w: String.raw`$q = +400$ J (in), $w = -150$ J (done by the gas). $\Delta U = 400 - 150 = +250$ J. +550 J comes from wrongly taking w as +150.`},
    {q: String.raw`A gas is compressed with 200 J of work done on it and it loses 80 J of heat. $\Delta U$ is`, o: ['+280 J', '+120 J', '−120 J', '−280 J'], a: 1, w: String.raw`$w = +200$ J (work on the gas), $q = -80$ J (heat out). $\Delta U = +120$ J.`},
    {q: 'When an ideal gas expands adiabatically (and does work), its temperature', o: ['rises', 'falls', 'stays constant', 'first rises then falls'], a: 1, w: String.raw`q = 0, so $\Delta U = w &lt; 0$; for an ideal gas U depends only on T, so T falls. Constant T would be isothermal.`},
    {q: 'A reversible process is one that', o: ['happens quickly and completely', 'proceeds through a series of equilibrium states and can be reversed by an infinitesimal change', 'always has q = 0', 'is the only kind that happens in nature'], a: 1, w: 'Reversible = infinitely slow, always at equilibrium, reversible by an infinitesimal change. Real processes are irreversible; q = 0 is adiabatic, a different idea.'},
    {q: 'Thermodynamic equilibrium requires', o: ['thermal equilibrium only', 'mechanical equilibrium only', 'thermal, mechanical and chemical equilibrium together', 'constant volume'], a: 2, w: 'All three must hold at once: uniform T, no unbalanced force or pressure, constant composition.'},
    {q: 'Spot the error: "Heat capacity is intensive because specific heat is intensive."', o: ['Nothing is wrong', 'Heat capacity is extensive; only per-gram or per-mole values are intensive', 'Specific heat is extensive', 'Both are path functions'], a: 1, w: 'Heat capacity C (J/K) doubles with the amount. Dividing by mass or moles gives the intensive specific or molar heat capacity.'},
    {q: 'Why is the zeroth law numbered "zero"?', o: ['It was discovered first', 'It was stated after the first and second laws but is logically more basic, since it defines temperature', 'It applies only at 0 K', 'It has no practical use'], a: 1, w: 'It was formulated later (1930s) but underlies the other laws, which use temperature. It has nothing special to do with 0 K (that is the third law).'}
  ],
  exam: [
    {q: 'Define system, surroundings and boundary. Distinguish open, closed and isolated systems with one example each. Explain intensive and extensive properties with two examples of each. (Sample question bank Q1-Q2 style)', m: 10, ans: String.raw`<p><b>System</b>: the part of the universe chosen for study. <b>Surroundings</b>: the rest of the universe that can interact with it. <b>Boundary</b>: the real or imaginary surface separating them. (2 marks)</p>
<p><b>Open</b> system exchanges both energy and matter (water boiling in an open vessel). <b>Closed</b> system exchanges energy but not matter (gas heated in a sealed cylinder). <b>Isolated</b> system exchanges neither (contents of an ideal thermos flask). A sketch of three boxes with matter and energy arrows earns full credit. (4 marks)</p>
<p><b>Extensive</b> properties depend on the amount of matter and are additive: mass, volume, U, H, S, G. <b>Intensive</b> properties are independent of amount: temperature, pressure, density, concentration, EMF. The ratio of two extensive properties is intensive (density = m/V). (4 marks)</p>`},
    {q: 'State and discuss the thermodynamic law which gives the basis for temperature measurement. Why is it called the "zeroth" law and how is it used in measuring temperature? (CAT-1 model question 15a on your slides)', m: 5, ans: String.raw`<p><b>Statement</b>: if two bodies A and B are each in thermal equilibrium with a third body C, then A and B are in thermal equilibrium with each other ($T_A = T_C$, $T_B = T_C \Rightarrow T_A = T_B$).</p>
<p><b>Name</b>: it was formulated after the first and second laws, but it is logically more basic (it defines temperature, which the other laws use), so it was numbered zero.</p>
<p><b>Thermometry</b>: the thermometer is body C. When it is put in contact with A and comes to equilibrium, its reading equals $T_A$. If it shows the same reading in B, then A and B are at the same temperature and no net heat flows when they touch. Without the zeroth law, a thermometer reading would not tell us anything about a third body. It also justifies calibrating many thermometers against one standard.</p>`},
    {q: 'Distinguish state functions and path functions. Show with a numerical example that work done is a path function: 1 mol of an ideal gas expands isothermally at 300 K from 2.0 bar to 1.0 bar (i) reversibly, (ii) against a constant external pressure of 1.0 bar.', m: 10, ans: String.raw`<p>A <b>state function</b> depends only on the state (P, V, T, U, H, S, G); its change is $X_2 - X_1$ and its cyclic integral is zero. A <b>path function</b> (q, w) depends on how the change is carried out; its value is written without $\Delta$.</p>
<p>(i) Reversible isothermal: $w = -nRT\ln(P_1/P_2) = -(1)(8.314)(300)\ln 2 = -1729$ J $= -1.73$ kJ.</p>
<p>(ii) Irreversible: $w = -P_{ext}(V_2 - V_1) = -RT(1 - P_2/P_1) = -(8.314)(300)(1 - 0.5) = -1247$ J $= -1.25$ kJ.</p>
<p>In both cases $\Delta U = 0$ (ideal gas, constant T) and $q = -w$, so q is also different: $+1.73$ kJ and $+1.25$ kJ. Same initial and final states, different work: work is a path function. Note the reversible path gives the larger work, the maximum possible.</p>`},
    {q: 'Clarify the type (intensive or extensive) of the following properties of a system: melting point, density, volume and heat energy. Give the general rule you used. (CAT-1 model question 1b on your slides)', m: 4, ans: String.raw`<p>Rule: a property that changes in proportion to the amount of matter is extensive; one that does not is intensive. The ratio of two extensive properties is intensive. (1 mark)</p>
<div class="tw"><table><tr><th>Property</th><th>Type</th><th class="l">Reason</th></tr>
<tr><td>Melting point</td><td class="g">intensive</td><td class="l">same for 1 g or 1 kg of the solid</td></tr>
<tr><td>Density</td><td class="g">intensive</td><td class="l">mass/volume, both extensive</td></tr>
<tr><td>Volume</td><td class="b">extensive</td><td class="l">doubles when the amount doubles</td></tr>
<tr><td>Heat energy</td><td class="b">extensive</td><td class="l">the energy content grows with the amount</td></tr></table></div>
<p>(3 marks, 0.75 each)</p>`},
    {q: 'Explain the isothermal, adiabatic, isobaric and isochoric processes for an ideal gas. For each, state what is held constant and give q, w and $\Delta U$. Sketch each on one P-V diagram. (Sample question bank Q6 style)', m: 10, ans: String.raw`<div class="tw"><table><tr><th>Process</th><th>Constant</th><th>q</th><th>w</th><th>$\Delta U$</th></tr>
<tr><td>Isothermal</td><td>T</td><td>$nRT\ln(V_2/V_1)$</td><td>$-nRT\ln(V_2/V_1)$</td><td>0</td></tr>
<tr><td>Adiabatic</td><td>q = 0</td><td>0</td><td>$nC_{v,m}(T_2-T_1)$</td><td>$nC_{v,m}(T_2-T_1)$</td></tr>
<tr><td>Isobaric</td><td>P</td><td>$nC_{p,m}\Delta T = \Delta H$</td><td>$-P(V_2-V_1)$</td><td>$nC_{v,m}\Delta T$</td></tr>
<tr><td>Isochoric</td><td>V</td><td>$nC_{v,m}\Delta T$</td><td>0</td><td>$nC_{v,m}\Delta T$</td></tr></table></div>
<p>(reversible values; 2 marks per process for constant quantity and the three entries)</p>
<p><b>Sketch</b> (2 marks): isobar = horizontal line, isochore = vertical line, isotherm = hyperbola $PV$ = const, adiabat = a steeper curve $PV^\gamma$ = const, crossing the isotherm through the same point.</p>
<svg viewBox="0 0 300 180" class="fig" role="img" aria-label="Isobar, isochore, isotherm and adiabat through one point">
<line x1="30" y1="160" x2="290" y2="160" stroke="currentColor"/><line x1="30" y1="160" x2="30" y2="10" stroke="currentColor"/>
<text x="285" y="175" font-size="11" fill="currentColor">V</text><text x="18" y="18" font-size="11" fill="currentColor">P</text>
<line x1="100" y1="60" x2="270" y2="60" class="s-amber" stroke-width="2"/><text x="200" y="54" font-size="11" class="t-amber">isobaric</text>
<line x1="100" y1="60" x2="100" y2="150" class="s-purple" stroke-width="2"/><text x="60" y="140" font-size="11" class="t-purple">isochoric</text>
<path d="M100 60 Q140 105 270 120" fill="none" class="s-blue" stroke-width="2"/><text x="215" y="113" font-size="11" class="t-blue">isothermal</text>
<path d="M100 60 Q125 125 270 145" fill="none" class="s-red" stroke-width="2"/><text x="205" y="154" font-size="11" class="t-red">adiabatic</text>
<circle cx="100" cy="60" r="4" class="d-acc"/>
</svg>`},
    {q: 'Distinguish reversible and irreversible processes. Give one example of each from your slides and explain why a reversible expansion gives the maximum work.', m: 5, ans: String.raw`<p><b>Reversible</b>: carried out infinitely slowly through a series of equilibrium states; it can be turned back so that system and surroundings both return to their original states with no change anywhere else; $P_{ext} = P \pm dP$. Ideal limit. Example (slides): a gas confined by a piston with $P_{ext} = P$; an infinitesimal change in $P_{ext}$ moves the piston either way. Also two bodies in thermal equilibrium. (2 marks)</p>
<p><b>Irreversible</b>: real, finite-speed change; intermediate states are not equilibrium states; involves friction, turbulence, heat flow across a finite temperature difference. Example: gas expanding suddenly against a constant lower external pressure; heat flowing from hot tea to the room. (1.5 marks)</p>
<p><b>Maximum work</b>: the work of expansion is $\int P_{ext}\,dV$. In a reversible expansion $P_{ext}$ is at every instant as large as it can be (just below P), so the area under the P-V path is the largest possible. Any finite drop in $P_{ext}$ reduces the area. (1.5 marks)</p>`},
    {q: String.raw`Using the convention $\Delta U = q + w$: (a) a system absorbs 500 J of heat and does 200 J of work on the surroundings; (b) 150 J of work is done on a gas while 60 J of heat leaks out; (c) in a cyclic process a gas absorbs 800 J of heat. Find $\Delta U$ in (a) and (b), and w in (c).`, m: 5, ans: String.raw`<p>(a) $q = +500$ J, $w = -200$ J, so $\Delta U = +300$ J. (1.5 marks)</p>
<p>(b) $q = -60$ J, $w = +150$ J, so $\Delta U = +90$ J. (1.5 marks)</p>
<p>(c) For a cycle $\Delta U = 0$ (state function), so $w = -q = -800$ J: the gas does 800 J of net work on the surroundings. (2 marks)</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm1-2',
  mod: 1,
  title: 'First law: internal energy and work of expansion',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The first law is conservation of energy written for chemistry. Its most examined use is calculating the work, heat and $\Delta U$ when an ideal gas expands isothermally or adiabatically, reversibly or against a constant pressure.</p>

<h2>1. Internal energy U</h2>
<div class="box def"><p class="t">Definition</p>
<p><b>Internal energy</b> is the total energy stored inside the system: translational, rotational and vibrational kinetic energy of molecules, plus electronic and nuclear energy and intermolecular potential energy. Its absolute value cannot be measured, but its change $\Delta U$ can. U is an extensive state function.</p></div>
<p>For an <b>ideal gas</b> there are no intermolecular forces, so U depends <b>only on temperature</b>: $\Delta U = nC_{v,m}\Delta T$ for any process. Hence for any isothermal change of an ideal gas, $\Delta U = 0$ and $\Delta H = 0$.</p>

<h2>2. Statement of the first law</h2>
<div class="box formula"><p class="t">First law of thermodynamics</p>
<p>Energy can neither be created nor destroyed; it can only change form. The energy of an isolated system is constant.</p>
<p>$$\Delta U = q + w \qquad (dU = \delta q + \delta w)$$</p>
<p>q = heat absorbed by the system, w = work done on the system (the convention on your slides). A perpetual motion machine of the first kind (work out with no energy in) is impossible.</p>
</div>
<div class="cards">
<div class="card2 blue"><b>Isolated system</b>q = 0, w = 0, so $\Delta U = 0$: energy is constant.</div>
<div class="card2 green"><b>Cyclic process</b>$\Delta U = 0$, so $q = -w$: net heat in equals net work out.</div>
<div class="card2 amber"><b>Constant volume</b>w = 0, so $\Delta U = q_v$ (bomb calorimeter).</div>
<div class="card2 red"><b>Adiabatic</b>q = 0, so $\Delta U = w$: work is paid from internal energy.</div>
</div>

<h2>3. Pressure-volume work</h2>
<p>When a gas expands by $dV$ against an external pressure $P_{ext}$, it pushes the piston and does work on the surroundings, so the work done on the system is negative:</p>
<p>$$dw = -P_{ext}\,dV \qquad w = -\int_{V_1}^{V_2} P_{ext}\,dV$$</p>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="Gas in a cylinder pushes a piston a distance dx against external pressure; work dw = -P_ext dV">
<rect x="40" y="50" width="300" height="100" class="s-gray f-bg" stroke-width="2"/>
<rect x="42" y="52" width="196" height="96" class="f-blue" stroke="none"/>
<text x="140" y="96" text-anchor="middle" font-size="14" class="t-blue">gas (system)</text>
<text x="140" y="116" text-anchor="middle" font-size="12" class="t-blue">pressure P, volume V</text>
<rect x="238" y="52" width="16" height="96" class="s-amber f-amber" stroke-width="2"/>
<rect x="254" y="52" width="40" height="96" class="f-green" stroke="none"/>
<rect x="294" y="52" width="16" height="96" class="s-amber" fill="none" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="274" y="44" text-anchor="middle" font-size="12" class="t-green">dV = A dx</text>
<line x1="254" y1="170" x2="294" y2="170" class="s-green" stroke-width="2"/>
<polygon points="288,165 296,170 288,175" class="d-green"/>
<text x="274" y="188" text-anchor="middle" font-size="12" class="t-green">dx</text>
<line x1="420" y1="100" x2="320" y2="100" class="s-red" stroke-width="3"/>
<polygon points="322,93 312,100 322,107" class="d-red"/>
<text x="430" y="90" font-size="13" class="t-red">P_ext</text>
<text x="430" y="108" font-size="12" class="t-red">(surroundings)</text>
<text x="380" y="150" font-size="13" class="t-acc">dw = −P_ext dV</text>
<text x="380" y="170" font-size="12" class="t-mute">expansion: dV &gt; 0, w &lt; 0</text>
</svg>
<div class="tw"><table>
<tr><th>Situation</th><th>Work done on the gas</th></tr>
<tr><td>Free expansion into vacuum ($P_{ext} = 0$)</td><td class="g">$w = 0$</td></tr>
<tr><td>Constant external pressure (irreversible)</td><td class="y">$w = -P_{ext}(V_2 - V_1)$</td></tr>
<tr><td>Constant volume</td><td class="g">$w = 0$</td></tr>
<tr><td>Reversible isothermal, ideal gas</td><td class="b">$w = -nRT\ln\dfrac{V_2}{V_1} = -nRT\ln\dfrac{P_1}{P_2}$</td></tr>
<tr><td>Reversible adiabatic, ideal gas</td><td class="p">$w = nC_{v,m}(T_2 - T_1) = \dfrac{P_2V_2 - P_1V_1}{\gamma - 1}$</td></tr>
<tr><td>Phase change at constant P (vapour = ideal gas)</td><td class="y">$w = -P\Delta V \approx -\Delta n_g RT$</td></tr>
</table></div>

<h3>Derivation: reversible isothermal expansion (click through)</h3>
<div class="steps">
<div class="st">Step 1. Reversible means $P_{ext} = P \pm dP \approx P$ at every step, and for an ideal gas $P = nRT/V$.</div>
<div class="st">Step 2. $w = -\int_{V_1}^{V_2} P\,dV = -\int_{V_1}^{V_2} \frac{nRT}{V}dV$.</div>
<div class="st">Step 3. T is constant, so it comes out of the integral: $w = -nRT\ln\frac{V_2}{V_1}$.</div>
<div class="st">Step 4. Boyle's law at constant T: $V_2/V_1 = P_1/P_2$, so $w = -nRT\ln\frac{P_1}{P_2} = -2.303\,nRT\log\frac{V_2}{V_1}$.</div>
<div class="st">Step 5. $\Delta U = 0$ (ideal gas, constant T), so $q = -w = nRT\ln\frac{V_2}{V_1}$: all the heat absorbed is turned into work. This is the <b>maximum</b> work for that volume change.</div>
</div>

<h3>Derivation: reversible adiabatic expansion (click through)</h3>
<div class="steps">
<div class="st">Step 1. $q = 0$, so $dU = \delta w$: $nC_{v,m}\,dT = -P\,dV = -\frac{nRT}{V}dV$.</div>
<div class="st">Step 2. Separate variables: $C_{v,m}\frac{dT}{T} = -R\frac{dV}{V}$. Integrate: $C_{v,m}\ln\frac{T_2}{T_1} = -R\ln\frac{V_2}{V_1}$.</div>
<div class="st">Step 3. Since $R/C_{v,m} = (C_{p,m} - C_{v,m})/C_{v,m} = \gamma - 1$: $\dfrac{T_2}{T_1} = \left(\dfrac{V_1}{V_2}\right)^{\gamma - 1}$, i.e. $TV^{\gamma-1}$ = const.</div>
<div class="st">Step 4. Substitute $T = PV/nR$: $PV^\gamma$ = constant. Substitute $V = nRT/P$: $T^\gamma P^{1-\gamma}$ = constant.</div>
<div class="st">Step 5. $w = \Delta U = nC_{v,m}(T_2 - T_1) = \frac{P_2V_2 - P_1V_1}{\gamma - 1}$. Expansion: $T_2 &lt; T_1$, the gas cools and w is negative.</div>
</div>
<div class="box formula"><p class="t">Adiabatic relations (reversible, ideal gas)</p>
<p>$$TV^{\gamma-1} = \text{const} \qquad PV^{\gamma} = \text{const} \qquad T^{\gamma}P^{1-\gamma} = \text{const}$$</p>
<p>$\gamma = C_p/C_v$: monatomic gas $\gamma = 5/3 = 1.67$ ($C_{v,m} = \tfrac32 R$); diatomic gas $\gamma = 7/5 = 1.40$ ($C_{v,m} = \tfrac52 R$). Pressure form: $T_2/T_1 = (P_2/P_1)^{(\gamma-1)/\gamma}$.</p>
</div>

<h2>4. Comparing the paths</h2>
<svg viewBox="0 0 560 215" class="fig" role="img" aria-label="Isotherm and steeper adiabat from the same point on a P-V diagram; area under each is the work done by the gas">
<path d="M170 190 L170.0 35.4 L185.0 52.6 L200.0 66.3 L215.0 77.6 L230.0 86.9 L245.0 94.9 L260.0 101.7 L275.0 107.5 L290.0 112.7 L305.0 117.2 L320.0 121.3 L335.0 124.9 L350.0 128.2 L365.0 131.1 L380.0 133.8 L395.0 136.2 L410.0 138.5 L410 190 Z" class="f-blue" stroke="none"/>
<path d="M170 190 L170.0 35.4 L185.0 63.0 L200.0 83.4 L215.0 99.1 L230.0 111.3 L245.0 121.2 L260.0 129.2 L275.0 135.8 L290.0 141.3 L305.0 146.0 L320.0 150.0 L335.0 153.4 L350.0 156.4 L365.0 159.1 L380.0 161.4 L395.0 163.4 L410.0 165.2 L410 190 Z" class="f-red" stroke="none"/>
<line x1="50" y1="190" x2="540" y2="190" stroke="currentColor" stroke-width="1.5"/>
<line x1="50" y1="190" x2="50" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="535" y="207" text-anchor="end" font-size="12" fill="currentColor">V</text>
<text x="40" y="22" text-anchor="end" font-size="12" fill="currentColor">P</text>
<path d="M170.0 35.4 L185.0 52.6 L200.0 66.3 L215.0 77.6 L230.0 86.9 L245.0 94.9 L260.0 101.7 L275.0 107.5 L290.0 112.7 L305.0 117.2 L320.0 121.3 L335.0 124.9 L350.0 128.2 L365.0 131.1 L380.0 133.8 L395.0 136.2 L410.0 138.5" fill="none" class="s-blue" stroke-width="2.5"/>
<path d="M170.0 35.4 L185.0 63.0 L200.0 83.4 L215.0 99.1 L230.0 111.3 L245.0 121.2 L260.0 129.2 L275.0 135.8 L290.0 141.3 L305.0 146.0 L320.0 150.0 L335.0 153.4 L350.0 156.4 L365.0 159.1 L380.0 161.4 L395.0 163.4 L410.0 165.2" fill="none" class="s-red" stroke-width="2.5"/>
<circle cx="170" cy="35.4" r="5" class="d-acc"/>
<text x="160" y="30" text-anchor="end" font-size="12" class="t-acc">P₁, V₁, T₁</text>
<text x="418" y="136" font-size="12" class="t-blue">isotherm PV = const</text>
<text x="418" y="168" font-size="12" class="t-red">adiabat PV^γ = const</text>
<text x="180" y="205" font-size="11" class="t-mute">V₁</text>
<text x="404" y="205" font-size="11" class="t-mute">V₂</text>
<text x="290" y="178" text-anchor="middle" font-size="12" class="t-red">adiabatic work (red)</text>
<text x="230" y="60" font-size="12" class="t-blue">extra isothermal work (blue band)</text>
</svg>
<ul>
<li>For the same volume change, <b>reversible isothermal</b> expansion gives the <b>maximum</b> work: the gas pushes against the largest possible opposing pressure at every step, and heat flows in to keep T up.</li>
<li>On a P-V diagram the adiabat is <b>steeper</b> than the isotherm through the same point (slope $-\gamma P/V$ versus $-P/V$), so an adiabatic expansion ends at a lower pressure and does less work.</li>
<li>Order of work done by the gas for the same $V_1 \to V_2$: reversible isothermal &gt; reversible adiabatic; reversible isothermal &gt; irreversible isothermal &gt; free expansion (= 0).</li>
<li>Useful units: $1\ \text{L atm} = 101.325$ J, $1\ \text{bar} = 10^5$ Pa, $1\ \text{L} = 1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$, 1 cal = 4.184 J.</li>
</ul>

<div class="tool"><p class="tt">Expansion work calculator <span>ideal gas, R = 8.314 J/mol/K</span></p>
<div class="row"><label>Process <select data-x="proc">
<option value="iso">Isothermal reversible</option>
<option value="irr">Isothermal irreversible (P_ext = final pressure)</option>
<option value="ad1">Adiabatic reversible, monatomic</option>
<option value="ad2">Adiabatic reversible, diatomic</option>
</select></label></div>
<div class="row"><label>n (mol) <input data-x="n" type="number" value="2" step="any"></label>
<label>T1 (K) <input data-x="t" type="number" value="300" step="any"></label></div>
<div class="row"><label>V1 (L) <input data-x="v1" type="number" value="10" step="any"></label>
<label>V2 (L) <input data-x="v2" type="number" value="50" step="any"></label>
<button class="btn" data-x="go">Calculate</button></div>
<div class="out" data-x="out">Choose a process and press Calculate.</div>
</div>

<h2>5. Worked examples (easy to hard)</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A system absorbs 500 J of heat and does 200 J of work on the surroundings. Find $\Delta U$.</p>
<p class="sol">Solution</p>
<ol><li>Heat absorbed: $q = +500$ J. Work done by the system: $w = -200$ J (IUPAC sign).</li>
<li>$\Delta U = q + w = 500 + (-200) = +300$ J.</li></ol>
<p class="ans">Answer: $\Delta U = +300$ J.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides, Example 2)</p>
<p class="q">1 mole of an ideal gas expands against a constant external pressure of 1 atm from a volume of 10 dm$^3$ to 30 dm$^3$. Calculate the work done by the gas in joules.</p>
<p class="sol">Solution</p>
<ol><li>Irreversible expansion against constant pressure: $w = -P_{ext}\Delta V$.</li>
<li>$P_{ext} = 1$ atm $= 101325$ Pa; $\Delta V = 30 - 10 = 20$ dm$^3$ $= 0.020$ m$^3$.</li>
<li>$w = -(101325)(0.020) = -2026.5$ J (or $-20$ L atm $\times 101.325$ J/(L atm)).</li></ol>
<p class="ans">Answer: work done on the gas $w = -2026.5$ J, so the gas does 2026.5 J (about 2.03 kJ) of work on the surroundings.</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides, Example 1)</p>
<p class="q">1 mol of water at 100 °C is converted into steam at 1 atm. Calculate the work done (treat steam as an ideal gas and neglect the volume of liquid water).</p>
<p class="sol">Solution</p>
<ol><li>The volume increases, so the system does work on the surroundings: w is negative.</li>
<li>$w = -P_{ext}(V_{steam} - V_{liquid}) \approx -P V_{steam} = -nRT$.</li>
<li>$w = -(1)(8.314)(373) = -3101$ J mol$^{-1}$.</li></ol>
<p class="ans">Answer: $w \approx -3100$ J mol$^{-1}$, as on the slide (with T = 373.15 K it is $-3102$ J).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">2.0 mol of an ideal gas expands isothermally and reversibly at 300 K from 10.0 L to 50.0 L. Calculate w, q, $\Delta U$ and $\Delta H$.</p>
<p class="sol">Solution</p>
<ol><li>$w = -nRT\ln\frac{V_2}{V_1} = -(2.0)(8.314)(300)\ln 5$.</li>
<li>$nRT = 4988.4$ J and $\ln 5 = 1.6094$, so $w = -8029$ J $\approx -8.03$ kJ.</li>
<li>Ideal gas, constant T: $\Delta U = 0$, $\Delta H = 0$.</li>
<li>$q = \Delta U - w = +8.03$ kJ.</li></ol>
<p class="ans">Answer: w = $-8.03$ kJ, q = $+8.03$ kJ, $\Delta U = \Delta H = 0$.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">The same gas (2.0 mol, 300 K, 10.0 L to 50.0 L) expands isothermally but irreversibly against a constant external pressure of 1.00 atm. Find w and q and compare with Example 4.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta V = 50.0 - 10.0 = 40.0$ L $= 0.0400$ m$^3$; $P_{ext} = 101325$ Pa.</li>
<li>$w = -P_{ext}\Delta V = -(101325)(0.0400) = -4053$ J.</li>
<li>$\Delta U = 0$ (isothermal ideal gas), so $q = +4053$ J.</li>
<li>Check: final pressure $= nRT/V_2 = (2)(0.08206)(300)/50 = 0.985$ atm, close to 1 atm, so the process is physically possible.</li></ol>
<p class="ans">Answer: w = $-4.05$ kJ, q = $+4.05$ kJ: about half the reversible work of 8.03 kJ.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides, Example 4)</p>
<p class="q">10 moles of an ideal gas expand reversibly and isothermally from a pressure of 10 atm to 2 atm at 300 K. Calculate the work done.</p>
<p class="sol">Solution</p>
<ol><li>$w = -nRT\ln\frac{P_1}{P_2} = -2.303\,nRT\log\frac{P_1}{P_2}$.</li>
<li>$nRT = (10)(8.314)(300) = 24\,942$ J; $\ln 5 = 1.6094$.</li>
<li>$w = -24\,942 \times 1.6094 = -40\,143$ J.</li></ol>
<p class="ans">Answer: $w = -4.01 \times 10^4$ J (the gas does 40.1 kJ of work; q = +40.1 kJ, $\Delta U = 0$).</p></div>

<div class="wex"><p class="lab">Worked example 7 (from your class slides, Example 3)</p>
<p class="q">1.00 mol of a monatomic ideal gas at 300 K expands reversibly and adiabatically from 10.0 L to 20.0 L. Find the final temperature, w, q and $\Delta U$.</p>
<p class="sol">Solution</p>
<ol><li>Monatomic: $\gamma = 5/3$, $\gamma - 1 = 2/3$, $C_{v,m} = \tfrac32 R = 12.471$ J mol$^{-1}$ K$^{-1}$.</li>
<li>$T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma-1} = 300 \times (0.5)^{2/3} = 300 \times 0.6300 = 189.0$ K.</li>
<li>$w = \Delta U = nC_{v,m}(T_2 - T_1) = (1)(12.471)(189.0 - 300) = -1384$ J.</li>
<li>$q = 0$ (adiabatic).</li></ol>
<p class="ans">Answer: $T_2 = 189$ K, w = $\Delta U = -1.38$ kJ, q = 0. The gas cools because it pays for the work out of its own internal energy.</p></div>
<p>Note: the copy of your slides shows only the answer of their Example 3 ($T_f = 189$ K); the question above is the standard version that gives exactly that answer.</p>

<div class="wex"><p class="lab">Worked example 8 (FAT F1 Nov/Dec 2025, Q8b)</p>
<p class="q">1 mole of an ideal monatomic gas ($C_v = 3R/2$) at 27 °C expands reversibly and adiabatically from 15 dm$^3$ to 45 dm$^3$. Calculate $\Delta U$, w and $\Delta H$ (R = 8.314 J mol$^{-1}$ K$^{-1}$).</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. $T_1 = 300$ K, $\gamma = 5/3$, $\gamma - 1 = 2/3$, $C_{v,m} = 12.471$, $C_{p,m} = 20.785$ J mol$^{-1}$ K$^{-1}$.</div>
<div class="st">Step 2. $T_2 = 300\left(\frac{15}{45}\right)^{2/3} = 300 \times (1/3)^{0.6667} = 300 \times 0.4807 = 144.2$ K.</div>
<div class="st">Step 3. $\Delta U = nC_{v,m}(T_2 - T_1) = 12.471 \times (144.2 - 300) = -1943$ J.</div>
<div class="st">Step 4. q = 0, so $w = \Delta U = -1943$ J (the gas does 1.94 kJ of work).</div>
<div class="st">Step 5. $\Delta H = nC_{p,m}\Delta T = 20.785 \times (-155.8) = -3238$ J. Check: $\Delta H = \gamma\,\Delta U$ = 1.667 × (−1943) = −3238 J.</div>
</div>
<p class="ans">Answer: $T_2 = 144$ K, $\Delta U = w = -1.94$ kJ, $\Delta H = -3.24$ kJ, q = 0.</p></div>

<div class="wex"><p class="lab">Worked example 9 (FAT G1 Nov 2025, Q8a)</p>
<p class="q">One mole of nitrogen gas in a cylinder at 300 K is allowed to expand irreversibly and isothermally against an external pressure of 5 atm from 5.0 dm$^3$ to 7.0 dm$^3$. Calculate w, $\Delta U$ and $\Delta H$ (treat N$_2$ as ideal).</p>
<p class="sol">Solution</p>
<ol><li>Constant external pressure: $w = -P_{ext}\Delta V = -(5 \times 101325)(7.0 - 5.0)\times 10^{-3} = -(506625)(0.0020) = -1013$ J.</li>
<li>Isothermal ideal gas: U and H depend only on T, so $\Delta U = 0$ and $\Delta H = 0$.</li>
<li>$q = \Delta U - w = +1013$ J.</li></ol>
<p class="ans">Answer: w = $-1.01$ kJ (10 L atm), $\Delta U = \Delta H = 0$, q = +1.01 kJ.</p></div>
<div class="box danger"><p class="t">Paper check</p>
<p>As printed, the numbers are not physically possible: 1 mol at 300 K in 5.0 dm$^3$ is at only $nRT/V = 4.92$ atm, so it cannot push back a 5 atm piston, and at 7.0 dm$^3$ it would be at 3.52 atm. In the exam, solve it as set (the formula is what is being marked) and add one line noting this.</p></div>

<div class="wex"><p class="lab">Worked example 10 (from your slides' CAT-1 model question 10b)</p>
<p class="q">0.1642 mol of argon occupies 18.5 dm$^3$ at 305 K. (a) Calculate the work done when the gas expands isothermally against a constant external pressure of 7.7 kPa until its volume has increased by 2.5 dm$^3$. (b) Calculate the work if the same expansion occurred reversibly.</p>
<p class="sol">Solution</p>
<ol><li>(a) $w = -P_{ext}\Delta V = -(7700)(2.5 \times 10^{-3}) = -19.25$ J.</li>
<li>(b) $V_2 = 18.5 + 2.5 = 21.0$ dm$^3$. $w = -nRT\ln\frac{V_2}{V_1} = -(0.1642)(8.314)(305)\ln\frac{21.0}{18.5}$.</li>
<li>$nRT = 416.4$ J; $\ln(1.1351) = 0.1267$; $w = -52.8$ J.</li>
<li>The reversible work is larger (gas pressure 22.5 kPa falls only to 19.8 kPa, always far above 7.7 kPa).</li></ol>
<p class="ans">Answer: (a) $-19.3$ J, (b) $-52.8$ J.</p></div>

<div class="wex"><p class="lab">Worked example 11 (from your slides' CAT-1 model question 9b)</p>
<p class="q">2 mol of a perfect gas with $C_{v,m} = \tfrac52 R$, initially at $P_1 = 111$ kPa and $T_1 = 277$ K, is heated reversibly to 356 K at constant volume. Calculate the final pressure, $\Delta U$, q and w.</p>
<p class="sol">Solution</p>
<ol><li>Constant V: $P_2 = P_1\frac{T_2}{T_1} = 111 \times \frac{356}{277} = 142.7$ kPa.</li>
<li>$w = 0$ (no volume change).</li>
<li>$\Delta U = nC_{v,m}\Delta T = (2)(2.5 \times 8.314)(79) = 3284$ J.</li>
<li>$q = \Delta U - w = 3284$ J.</li></ol>
<p class="ans">Answer: $P_2 = 143$ kPa, w = 0, $q = \Delta U = +3.28$ kJ.</p></div>

<div class="wex"><p class="lab">Worked example 12 (cyclic process, style of your slides' CAT-1 model questions 9a-12a)</p>
<p class="q">One mole of an ideal gas goes through the reversible cycle A → B → C → A shown on the V-T graph: A (22.4 L, 273 K), B (22.4 L, 546 K), C (44.8 L, 546 K), and C → A is a straight line through the origin. Find the pressure at A, B and C, name each step and find the net work done.</p>
<svg viewBox="0 0 600 215" class="fig" role="img" aria-label="Cycle drawn on a V-T graph and the same cycle on a P-V graph">
<line x1="60" y1="190" x2="320" y2="190" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="190" x2="60" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="315" y="207" text-anchor="end" font-size="12" fill="currentColor">T (K)</text>
<text x="55" y="22" text-anchor="end" font-size="12" fill="currentColor">V (L)</text>
<line x1="60" y1="190" x2="169.2" y2="113.8" class="s-gray" stroke-dasharray="3 3"/>
<line x1="169.2" y1="113.8" x2="278.4" y2="113.8" class="s-red" stroke-width="2.5"/>
<line x1="278.4" y1="113.8" x2="278.4" y2="37.7" class="s-blue" stroke-width="2.5"/>
<line x1="278.4" y1="37.7" x2="169.2" y2="113.8" class="s-green" stroke-width="2.5"/>
<circle cx="169.2" cy="113.8" r="5" class="d-acc"/><circle cx="278.4" cy="113.8" r="5" class="d-acc"/><circle cx="278.4" cy="37.7" r="5" class="d-acc"/>
<text x="160" y="108" text-anchor="end" font-size="12" class="t-acc">A (273 K, 22.4 L)</text>
<text x="284" y="130" font-size="12" class="t-acc">B (546, 22.4)</text>
<text x="284" y="34" font-size="12" class="t-acc">C (546, 44.8)</text>
<text x="215" y="106" font-size="11" class="t-red">A→B</text>
<text x="284" y="80" font-size="11" class="t-blue">B→C</text>
<text x="190" y="70" font-size="11" class="t-green">C→A</text>
<line x1="360" y1="190" x2="590" y2="190" stroke="currentColor" stroke-width="1.5"/>
<line x1="360" y1="190" x2="360" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="585" y="207" text-anchor="end" font-size="12" fill="currentColor">V (L)</text>
<text x="370" y="22" font-size="12" fill="currentColor">P (atm)</text>
<path d="M463.0 54.0 L475.9 69.1 L488.8 81.2 L501.7 91.1 L514.6 99.3 L527.4 106.3 L540.3 112.3 L553.2 117.5 L566.1 122.0 L463 122 Z" class="f-purple" stroke="none"/>
<line x1="463" y1="122" x2="463" y2="54" class="s-red" stroke-width="2.5"/>
<path d="M463.0 54.0 L475.9 69.1 L488.8 81.2 L501.7 91.1 L514.6 99.3 L527.4 106.3 L540.3 112.3 L553.2 117.5 L566.1 122.0" fill="none" class="s-blue" stroke-width="2.5"/>
<line x1="566.1" y1="122" x2="463" y2="122" class="s-green" stroke-width="2.5"/>
<circle cx="463" cy="122" r="5" class="d-acc"/><circle cx="463" cy="54" r="5" class="d-acc"/><circle cx="566.1" cy="122" r="5" class="d-acc"/>
<text x="455" y="138" text-anchor="end" font-size="12" class="t-acc">A (1 atm)</text>
<text x="455" y="52" text-anchor="end" font-size="12" class="t-acc">B (2 atm)</text>
<text x="566" y="140" text-anchor="middle" font-size="12" class="t-acc">C (1 atm)</text>
<text x="500" y="160" text-anchor="middle" font-size="11" class="t-purple">shaded = net work by gas</text>
</svg>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. Pressures from $P = RT/V$ (R = 0.08206 L atm): $P_A = \frac{0.08206 \times 273}{22.4} = 1.00$ atm; $P_B = \frac{0.08206 \times 546}{22.4} = 2.00$ atm; $P_C = \frac{0.08206 \times 546}{44.8} = 1.00$ atm.</div>
<div class="st">Step 2. A → B: V constant, so isochoric heating; $w_{AB} = 0$.</div>
<div class="st">Step 3. B → C: T constant at 546 K, so isothermal expansion; $w_{BC} = -RT\ln\frac{V_C}{V_B} = -(8.314)(546)\ln 2 = -3147$ J.</div>
<div class="st">Step 4. C → A: $V \propto T$ through the origin means P is constant (1 atm): isobaric compression. $w_{CA} = -P\Delta V = -(101325)(22.4 - 44.8)\times 10^{-3} = +2270$ J.</div>
<div class="st">Step 5. Net work on the gas: $w = 0 - 3147 + 2270 = -877$ J. For the cycle $\Delta U = 0$, so $q = +877$ J: net heat absorbed is turned into 877 J of work by the gas (the shaded area).</div>
</div>
<p class="ans">Answer: $P_A = 1$ atm, $P_B = 2$ atm, $P_C = 1$ atm; A→B isochoric, B→C isothermal, C→A isobaric; net $w = -877$ J (the gas does 877 J of work).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: 2 mol of an ideal gas is compressed by a constant external pressure of 5 atm from 50 dm³ to 20 dm³. Find w. (slides model Q15b)</button><div hidden><p>$w = -P_{ext}\Delta V = -(5 \times 101325)(20 - 50)\times 10^{-3} = +15\,199$ J $\approx +15.2$ kJ. Positive: work is done on the gas. The number of moles is not needed for a constant-pressure path.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: maximum work when 9.0 mol of ideal gas expands isothermally and reversibly at 30 °C from 30 L to 45 L (slides model Q2b)</button><div hidden><p>$w = -nRT\ln\frac{V_2}{V_1} = -(9.0)(8.314)(303.15)\ln 1.5 = -9197$ J. Maximum work done by the gas = 9.20 kJ.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: 2 mol of a diatomic perfect gas at 250 K is compressed reversibly and adiabatically to 300 K, $C_{v,m}$ = 27.5 J K⁻¹ mol⁻¹. Find q, w, ΔU, ΔS. (slides model Q11b)</button><div hidden><p>Adiabatic: q = 0. $\Delta U = nC_{v,m}\Delta T = (2)(27.5)(50) = +2750$ J and $w = \Delta U = +2750$ J (work done on the gas heats it). Reversible and adiabatic: $\Delta S = q_{rev}/T = 0$ (isentropic).</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using litres directly with R = 8.314: you must convert L to m$^3$ (or use R = 0.08206 L atm mol$^{-1}$ K$^{-1}$ and convert L atm to J).</li>
<li>Using log tables but forgetting the factor: $\ln x = 2.303\log x$.</li>
<li>Forgetting that $\Delta U = 0$ only for an <b>isothermal ideal gas</b>; it is not zero for an adiabatic change.</li>
<li>Using $\gamma - 1$ for a pressure ratio: $T_2/T_1 = (P_2/P_1)^{(\gamma-1)/\gamma}$, not $(P_2/P_1)^{\gamma-1}$.</li>
<li>Applying the reversible formula $nRT\ln(V_2/V_1)$ to an expansion against a constant external pressure. That one is $P_{ext}\Delta V$.</li>
<li>Using °C in $nRT$ or in $T V^{\gamma-1}$: always convert to kelvin.</li>
<li>Wrong sign for compression: work done on the gas is positive.</li>
</ul></div>

<div class="box exam"><p class="t">Asked in CAT-1 B1, B2 2026-27; CAT-1 G1, G2, D1 2025-26; FAT F1, G1 2025</p>
<p>The reversible isothermal work derivation (10 marks) and a 5-mark numerical on q, w, $\Delta U$, $\Delta H$ for an isothermal or adiabatic expansion appear in almost every CAT-1 paper you uploaded.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">First law (your slides)</div><div class="bk">$\Delta U = q + w$, w = work done on the system.</div></div>
<div class="flip"><div class="fr">Reversible isothermal work</div><div class="bk">$w = -nRT\ln(V_2/V_1) = -nRT\ln(P_1/P_2)$; $\Delta U = 0$, $q = -w$.</div></div>
<div class="flip"><div class="fr">Work against constant $P_{ext}$</div><div class="bk">$w = -P_{ext}(V_2 - V_1)$.</div></div>
<div class="flip"><div class="fr">Adiabatic T-V relation</div><div class="bk">$T_1V_1^{\gamma-1} = T_2V_2^{\gamma-1}$; also $PV^\gamma$ = const.</div></div>
<div class="flip"><div class="fr">Adiabatic work</div><div class="bk">$w = \Delta U = nC_{v,m}(T_2 - T_1) = (P_2V_2 - P_1V_1)/(\gamma - 1)$.</div></div>
<div class="flip"><div class="fr">γ for monatomic and diatomic gases</div><div class="bk">5/3 = 1.67 and 7/5 = 1.40.</div></div>
<div class="flip"><div class="fr">1 L atm in joules</div><div class="bk">101.325 J.</div></div>
<div class="flip"><div class="fr">Which is steeper on P-V: adiabat or isotherm?</div><div class="bk">The adiabat (slope $-\gamma P/V$).</div></div>
</div>
`,
  quiz: [
    {q: 'A gas absorbs 250 J of heat and has 100 J of work done on it. ΔU is', o: ['+150 J', '+350 J', '−150 J', '−350 J'], a: 1, w: 'ΔU = q + w = 250 + 100 = +350 J. +150 J would treat the work as done by the gas.'},
    {q: 'For the free expansion of an ideal gas into a vacuum', o: ['w = 0, ΔU = 0', 'w < 0, ΔU < 0', 'q > 0, w < 0', 'ΔU > 0'], a: 0, w: 'P_ext = 0 so w = 0; for an ideal gas T does not change, so q = 0 and ΔU = 0.'},
    {q: String.raw`The work done on 1 mol of ideal gas in a reversible isothermal expansion from $V$ to $2V$ at 300 K is about`, o: ['−1729 J', '+1729 J', '−2494 J', '−748 J'], a: 0, w: '−RT ln 2 = −8.314 × 300 × 0.6931 = −1729 J. The positive value is the work done BY the gas; −2494 J is −RT without the ln.'},
    {q: 'In a reversible adiabatic expansion of an ideal gas', o: ['temperature rises', 'temperature falls', 'temperature stays constant', 'ΔU = 0'], a: 1, w: 'q = 0, w is negative, so ΔU = w < 0 and T falls. ΔU = 0 belongs to an isothermal change.'},
    {q: 'γ for a diatomic ideal gas (ignoring vibration) is', o: ['1.67', '1.40', '1.33', '1.00'], a: 1, w: 'Cp = 7R/2, Cv = 5R/2, γ = 7/5 = 1.40. 1.67 is monatomic; 1.33 is a non-linear polyatomic gas.'},
    {q: 'For the same initial state and the same final volume, which expansion does the most work?', o: ['Reversible isothermal', 'Reversible adiabatic', 'Irreversible against constant P_ext', 'Free expansion'], a: 0, w: 'The reversible isothermal path keeps the opposing pressure as high as possible at every step, and T does not drop. Free expansion does zero work.'},
    {q: '1 mol of ideal gas expands against a constant 1 atm from 10 dm³ to 30 dm³. w equals', o: ['−20 J', '−2026.5 J', '−2.03 J', '+2026.5 J'], a: 1, w: 'w = −P_ext ΔV = −101325 Pa × 0.020 m³ = −2026.5 J. −20 J forgets to convert L atm to J.'},
    {q: 'A gas is heated at constant volume. Which is true?', o: ['q = 0', 'w = 0 and ΔU = q', 'ΔU = 0', 'q = −w'], a: 1, w: 'No volume change means no P-V work, so all the heat raises U.'},
    {q: String.raw`For a reversible adiabatic process of an ideal gas, which relation is correct?`, o: [String.raw`$PV$ = const`, String.raw`$TV^{\gamma-1}$ = const`, String.raw`$TV^{\gamma}$ = const`, String.raw`$P^{\gamma}V$ = const`], a: 1, w: String.raw`From $C_v\,dT/T = -R\,dV/V$: $TV^{\gamma-1}$ = const, equivalently $PV^\gamma$ = const. $PV$ = const is an isotherm.`},
    {q: 'Converting 1 mol of water at 100 °C to steam at 1 atm, the work done on the system is about', o: ['+3.1 kJ', '−3.1 kJ', '0', '−40.7 kJ'], a: 1, w: 'w ≈ −nRT = −8.314 × 373 = −3.10 kJ; negative because the system expands. −40.7 kJ is the enthalpy of vaporisation, not the work.'},
    {q: 'Spot the error: "For an adiabatic expansion of an ideal gas, ΔU = 0 because q = 0."', o: ['No error', 'q = 0 gives ΔU = w, which is negative, not zero', 'Adiabatic means T constant', 'ΔU = q in an adiabatic process'], a: 1, w: 'With q = 0 the first law gives ΔU = w. ΔU = 0 needs constant T (isothermal ideal gas).'},
    {q: '2 mol of a diatomic gas (Cv,m = 27.5 J/K/mol) is compressed adiabatically from 250 K to 300 K. w is', o: ['0', '+2750 J', '−2750 J', '+1375 J'], a: 1, w: 'q = 0, so w = ΔU = nCv,mΔT = 2 × 27.5 × 50 = +2750 J; positive because work is done on the gas.'},
    {q: 'In a cyclic process a gas does 877 J of net work on the surroundings. The net heat absorbed is', o: ['0', '+877 J', '−877 J', 'cannot be found'], a: 1, w: 'For a cycle ΔU = 0, so q = −w = −(−877) = +877 J.'},
    {q: 'The P-V area under a reversible isotherm from V₁ to V₂ represents', o: ['the heat lost', 'the magnitude of work done by the gas', 'ΔU', 'ΔH'], a: 1, w: 'Area = ∫P dV = work done by the gas (= −w in the IUPAC sign). For an isothermal ideal gas ΔU = ΔH = 0.'},
    {q: 'Why is an isothermal expansion of an ideal gas able to do more work than an adiabatic one between the same volumes?', o: ['Heat flows in to keep T and P higher during the isothermal path', 'The adiabatic gas gains heat', 'Isothermal work is zero', 'γ is smaller for the isothermal path'], a: 0, w: 'In the isothermal path the reservoir supplies heat, so P falls only as 1/V; in the adiabatic path the gas cools and P falls as 1/V^γ.'}
  ],
  exam: [
    {q: 'State and explain the first law of thermodynamics. Derive the mathematical expression for the work done during the isothermal reversible expansion of an ideal gas and discuss its practical significance. (Asked in CAT-1 B2 2026-27, Q1)', m: 10, ans: String.raw`<p><b>Statement</b> (2 marks): energy can neither be created nor destroyed, only converted from one form to another; the energy of an isolated system is constant. For a closed system, $\Delta U = q + w$, where q is heat given to the system and w is work done on the system (both positive when energy enters).</p>
<p><b>Derivation</b> (5 marks): work done on the gas $dw = -P_{ext}dV$. In a reversible change $P_{ext} = P \pm dP \approx P = nRT/V$. So $w = -\int_{V_1}^{V_2}\frac{nRT}{V}dV = -nRT\ln\frac{V_2}{V_1}$ (T constant). By Boyle's law $V_2/V_1 = P_1/P_2$, so $w = -nRT\ln\frac{P_1}{P_2} = -2.303\,nRT\log\frac{V_2}{V_1}$.</p>
<p>For an ideal gas U depends only on T, so $\Delta U = 0$, $\Delta H = 0$ and $q = -w = nRT\ln(V_2/V_1)$: all the heat absorbed is turned into work.</p>
<p><b>Practical significance</b> (3 marks): (1) it is the <b>maximum</b> work obtainable from an expansion between two volumes at a given T, a benchmark for real (irreversible) engines and compressors; (2) the reverse, reversible isothermal compression, is the <b>minimum</b> work needed to compress a gas, used in designing compressors and gas storage; (3) it gives the heat absorbed in the isothermal strokes of the Carnot cycle, and hence engine efficiency; (4) on a P-V diagram it is the area under the isotherm, larger than the rectangle for an expansion against constant pressure.</p>`},
    {q: 'Write down the expressions for the maximum work done in an isothermal and an adiabatic expansion of a reversible process with the help of a P-V diagram. (Asked in CAT-1 B1 2026-27, Q1)', m: 10, ans: String.raw`<p><b>P-V diagram</b> (2 marks; draw it): from the same initial point, the isotherm $PV$ = const falls gently; the adiabat $PV^\gamma$ = const falls more steeply (slope $-\gamma P/V$ against $-P/V$). The work done by the gas is the area under each curve; for the same final volume the area under the isotherm is larger.</p>
<p><b>Reversible isothermal</b> (4 marks): $\Delta U = 0$. $w = -\int P\,dV = -nRT\ln\frac{V_2}{V_1} = -nRT\ln\frac{P_1}{P_2}$; maximum work done by the gas $w_{max} = nRT\ln\frac{V_2}{V_1}$, supplied by heat $q = -w$ drawn from the surroundings.</p>
<p><b>Reversible adiabatic</b> (4 marks): $q = 0$, so $dU = dw$: $nC_{v,m}dT = -\frac{nRT}{V}dV$. Integrating, $C_{v,m}\ln\frac{T_2}{T_1} = R\ln\frac{V_1}{V_2}$, i.e. $T_1V_1^{\gamma-1} = T_2V_2^{\gamma-1}$ and $PV^\gamma$ = constant.</p>
<p>$w = \Delta U = nC_{v,m}(T_2 - T_1) = \frac{P_2V_2 - P_1V_1}{\gamma - 1}$. In an expansion $T_2 &lt; T_1$, so w is negative: the gas does work $nC_{v,m}(T_1 - T_2)$ at the expense of its internal energy and cools.</p>
<p>Comparison: for the same $V_1 \to V_2$, $|w_{iso}| &gt; |w_{adia}|$, because in the adiabatic path the pressure falls faster (the gas cools).</p>`},
    {q: 'Discuss the reversible and irreversible work done by one mole of gas in an isothermal process using a diagram and appropriate equations. What is the change in internal energy for an isothermal process for a mole of ideal gas? (Asked in CAT-1 G2 2025-26, Q1; also question bank Q29)', m: 10, ans: String.raw`<p><b>Reversible</b>: the external pressure is always only infinitesimally less than the gas pressure, so the gas passes through equilibrium states along the isotherm $P = RT/V$. $w_{rev} = -\int_{V_1}^{V_2}\frac{RT}{V}dV = -RT\ln\frac{V_2}{V_1}$. On the P-V diagram the work done by the gas is the whole area under the isotherm.</p>
<p><b>Irreversible</b>: the external pressure drops suddenly to the final pressure $P_2$ and the gas expands against it: $w_{irr} = -P_2(V_2 - V_1)$. On the diagram this is only the rectangle of height $P_2$ under the isotherm (the darker area on your slide).</p>
<p>Since the rectangle lies inside the area under the curve, $|w_{rev}| &gt; |w_{irr}|$: reversible work is the maximum. Example: 1 mol at 300 K, 2.0 bar to 1.0 bar: $w_{rev} = -1729$ J, $w_{irr} = -RT(1 - P_2/P_1) = -1247$ J. For compression the reversible work is the minimum work needed.</p>
<p><b>ΔU</b>: U of an ideal gas depends only on T. In an isothermal process $\Delta T = 0$, so $\Delta U = 0$ (and $\Delta H = 0$); by the first law $q = -w$ for both paths, but q differs because w differs (path functions).</p>`},
    {q: 'Explain the isothermal and adiabatic thermodynamic processes. For each process, determine the work done, heat exchanged and change in internal energy, and support your explanation with an appropriate diagram. (Asked in CAT-1 D1 2025-26, Q1)', m: 10, ans: String.raw`<p><b>Isothermal process</b>: T constant; the system is in thermal contact with a reservoir, so heat flows in or out to keep T fixed (P ∝ 1/V). For an ideal gas: $\Delta U = 0$; reversible $w = -nRT\ln(V_2/V_1)$; $q = -w = nRT\ln(V_2/V_1)$. In expansion the gas absorbs heat equal to the work it does; in compression it gives out heat.</p>
<p><b>Adiabatic process</b>: no heat exchange ($q = 0$), e.g. an insulated cylinder or a very fast expansion (CO$_2$ extinguisher gas cools as it expands). First law: $\Delta U = w$. Reversible: $T V^{\gamma-1}$ = const, $PV^\gamma$ = const, $w = \Delta U = nC_{v,m}(T_2 - T_1)$. Expansion: w &lt; 0, $\Delta U &lt; 0$, the gas cools; compression: the gas heats up. Irreversible adiabatic expansion against constant $P_{ext}$: $nC_{v,m}(T_2 - T_1) = -P_{ext}(V_2 - V_1)$; free expansion ($P_{ext} = 0$): w = 0, $\Delta U = 0$, $\Delta T = 0$.</p>
<p><b>Diagram</b>: P-V plot with an isotherm and a steeper adiabat from the same point; areas under them are the work.</p>
<div class="tw"><table><tr><th>Process</th><th>q</th><th>w</th><th>ΔU</th></tr>
<tr><td>Isothermal reversible</td><td>$nRT\ln(V_2/V_1)$</td><td>$-nRT\ln(V_2/V_1)$</td><td>0</td></tr>
<tr><td>Adiabatic reversible</td><td>0</td><td>$nC_{v,m}(T_2 - T_1)$</td><td>$nC_{v,m}(T_2 - T_1)$</td></tr></table></div>`},
    {q: '(a) Calculate q, w, ΔU and ΔH for 1.00 mol of an ideal gas expanding reversibly and isothermally at 273 K from 22.4 L to 44.8 L. (CAT-1 B1 2026-27, Q3a) (b) One mole of an ideal gas undergoes a reversible isothermal expansion at 300 K from 5 L to 20 L. Find w, q, ΔU and ΔH in joules. (CAT-1 G1 2025-26, Q3a) (c) 1 mole of an ideal gas expands reversibly and isothermally from 10 atm to 5 atm at 300 K. Calculate the work done. (CAT-1 G2 2025-26, Q3a)', m: 10, ans: String.raw`<p>All three are reversible isothermal changes of an ideal gas, so $\Delta U = \Delta H = 0$ and $q = -w$, with $w = -nRT\ln(V_2/V_1) = -nRT\ln(P_1/P_2)$.</p>
<p>(a) $w = -(1.00)(8.314)(273)\ln 2 = -(2269.7)(0.6931) = -1573$ J; q = +1573 J; ΔU = ΔH = 0.</p>
<p>(b) $w = -(1)(8.314)(300)\ln 4 = -(2494.2)(1.3863) = -3458$ J; q = +3458 J; ΔU = ΔH = 0.</p>
<p>(c) $w = -(1)(8.314)(300)\ln(10/5) = -1729$ J (the gas does 1.73 kJ of work); q = +1729 J.</p>`},
    {q: '(a) 1 mole of an ideal monatomic gas ($C_v$ = 3R/2) at 27 °C expands reversibly and adiabatically from a volume of 15 dm³ to 45 dm³. Calculate ΔU, w and ΔH. (FAT F1 Nov/Dec 2025, Q8b, 7 marks) (b) One mole of N₂ at 300 K expands irreversibly and isothermally against an external pressure of 5 atm from 5.0 dm³ to 7.0 dm³. Calculate w, ΔU and ΔH. (FAT G1 Nov 2025, Q8a)', m: 10, ans: String.raw`<p>(a) $\gamma = 5/3$. $T_2 = T_1(V_1/V_2)^{\gamma-1} = 300 \times (1/3)^{2/3} = 144.2$ K. (2 marks)</p>
<p>$\Delta U = nC_{v,m}\Delta T = (1)(12.471)(144.2 - 300) = -1943$ J; q = 0 so $w = \Delta U = -1943$ J. (2 marks)</p>
<p>$\Delta H = nC_{p,m}\Delta T = (20.785)(-155.8) = -3238$ J. (1 mark)</p>
<p>(b) $w = -P_{ext}\Delta V = -(5 \times 101325\ \text{Pa})(2.0 \times 10^{-3}\ \text{m}^3) = -1013$ J. Isothermal ideal gas: $\Delta U = \Delta H = 0$ and $q = +1013$ J. (4 marks) Note: as printed the gas pressure (4.92 atm at 5 dm³) is below the 5 atm external pressure, so the expansion could not really occur; the expected answer is the one above. (1 mark for the comment)</p>`},
    {q: 'One mole of an ideal gas goes through the reversible cycle A(22.4 L, 273 K) → B(22.4 L, 546 K) → C(44.8 L, 546 K) → A, where C → A is a straight line through the origin of the V-T graph. (a) Calculate the pressure at the three stages. (b) Identify the processes A→B, B→C and C→A. (c) Calculate the net work done in the cycle. (Style of your slides\' CAT-1 model questions 9a-12a)', m: 10, ans: String.raw`<p>(a) $P = RT/V$ with R = 0.08206 L atm K$^{-1}$ mol$^{-1}$: $P_A = 1.00$ atm, $P_B = 2.00$ atm, $P_C = 1.00$ atm. (3 marks)</p>
<p>(b) A→B: V constant, isochoric heating. B→C: T constant at 546 K, isothermal expansion. C→A: $V \propto T$ through the origin, so P is constant: isobaric compression at 1 atm. (3 marks)</p>
<p>(c) $w_{AB} = 0$; $w_{BC} = -RT\ln 2 = -(8.314)(546)(0.6931) = -3147$ J; $w_{CA} = -P\Delta V = -(101325)(-0.0224) = +2270$ J. Net $w = -877$ J, i.e. the gas does 877 J of net work, and since $\Delta U_{cycle} = 0$, $q = +877$ J. (4 marks)</p>`},
    {q: 'Calculate the work done in each case (R = 8.314 J/K/mol): (a) 2 moles of an ideal gas expand isothermally and reversibly from 5 L to 20 L at 300 K (question bank Q21); (b) 2 moles of an ideal gas are compressed by a constant external pressure of 5 atm from 50 dm³ to 20 dm³ (slides model Q15b); (c) at 27 °C one mole of an ideal gas is compressed isothermally and reversibly from 20 atm to 100 atm; find ΔU and q (R = 2 cal K⁻¹ mol⁻¹, question bank Q30).', m: 10, ans: String.raw`<p>(a) $w = -nRT\ln\frac{V_2}{V_1} = -(2)(8.314)(300)\ln 4 = -6915$ J. (3 marks)</p>
<p>(b) $w = -P_{ext}\Delta V = -(5 \times 101325)(20 - 50)\times 10^{-3} = +15\,199$ J $= +15.2$ kJ (work done on the gas). (3 marks)</p>
<p>(c) Isothermal ideal gas: $\Delta U = 0$. $w = -nRT\ln\frac{P_1}{P_2} = -(1)(2)(300)\ln\frac{20}{100} = +600 \times 1.6094 = +966$ cal (work done on the gas), so $q = -w = -966$ cal (about $-4.04$ kJ): the gas gives out heat while being compressed. (4 marks)</p>`}
  ],
  init: function (root) {
    var R = 8.314;
    function f(x) { if (!isFinite(x)) return '—'; var a = Math.abs(x); return (a !== 0 && (a < 1e-3 || a >= 1e6)) ? x.toExponential(3) : String(Number(x.toPrecision(4))); }
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    q('go').addEventListener('click', function () {
      var p = q('proc').value, n = parseFloat(q('n').value), T = parseFloat(q('t').value),
        V1 = parseFloat(q('v1').value), V2 = parseFloat(q('v2').value), out = q('out');
      if (!(n > 0 && T > 0 && V1 > 0 && V2 > 0)) { out.textContent = 'Enter positive values for n, T, V1 and V2.'; return; }
      var w, qq, dU, dH, T2 = T, extra = '';
      if (p === 'iso') { w = -n * R * T * Math.log(V2 / V1); dU = 0; dH = 0; qq = -w; }
      else if (p === 'irr') { var Pext = n * R * T / (V2 * 1e-3); w = -Pext * (V2 - V1) * 1e-3; dU = 0; dH = 0; qq = -w; extra = ' | P_ext = ' + f(Pext / 1e5) + ' bar'; }
      else { var cv = p === 'ad1' ? 1.5 * R : 2.5 * R, g = (cv + R) / cv; T2 = T * Math.pow(V1 / V2, g - 1); dU = n * cv * (T2 - T); w = dU; qq = 0; dH = n * (cv + R) * (T2 - T); extra = ' | γ = ' + f(g); }
      out.textContent = 'T2 = ' + f(T2) + ' K | w = ' + f(w) + ' J | q = ' + f(qq) + ' J | ΔU = ' + f(dU) + ' J | ΔH = ' + f(dH) + ' J' + extra;
    });
  }
});


COURSE.lessons.push({
  id: 'm1-3',
  mod: 1,
  title: 'Enthalpy, heat capacity and applications of the first law',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Most chemistry happens at constant pressure, so chemists use enthalpy H instead of U. This lesson gives H, the heat capacities $C_p$ and $C_v$, and the applications of the first law: $\Delta H$ versus $\Delta U$, phase changes, Hess's law, Kirchhoff's equation and the Joule-Thomson effect.</p>

<h2>1. Enthalpy</h2>
<div class="box def"><p class="t">Definition</p>
<p>$$H = U + PV$$</p>
<p>At constant pressure (only PV work): $\Delta H = \Delta U + P\Delta V = q_p$. Enthalpy change is the heat exchanged at constant pressure.</p></div>
<div class="box formula"><p class="t">Formula: $\Delta H$ and $\Delta U$ for reactions with gases</p>
<p>$$\Delta H = \Delta U + \Delta n_g RT$$</p>
<p>$\Delta n_g$ = moles of gaseous products − moles of gaseous reactants (solids and liquids are ignored). Constant volume (bomb calorimeter) measures $q_v = \Delta U$; constant pressure (coffee-cup calorimeter, open flask) measures $q_p = \Delta H$.</p>
</div>
<div class="tw"><table>
<tr><th>$\Delta n_g$</th><th>Relation</th><th class="l">Example</th></tr>
<tr><td class="g">0</td><td>$\Delta H = \Delta U$</td><td class="l">H$_2$(g) + Cl$_2$(g) → 2HCl(g)</td></tr>
<tr><td class="b">positive</td><td>$\Delta H &gt; \Delta U$</td><td class="l">CaCO$_3$(s) → CaO(s) + CO$_2$(g), $\Delta n_g = +1$</td></tr>
<tr><td class="r">negative</td><td>$\Delta H &lt; \Delta U$</td><td class="l">N$_2$ + 3H$_2$ → 2NH$_3$, $\Delta n_g = -2$</td></tr>
</table></div>
<p>$\Delta H &lt; 0$: exothermic. $\Delta H &gt; 0$: endothermic. H is an extensive state function.</p>
<svg viewBox="0 0 600 200" class="fig" role="img" aria-label="Enthalpy level diagrams: exothermic reaction with products below reactants, endothermic with products above">
<text x="150" y="20" text-anchor="middle" font-size="14" class="t-red">Exothermic (ΔH &lt; 0)</text>
<line x1="40" y1="30" x2="40" y2="185" stroke="currentColor"/><text x="34" y="40" text-anchor="end" font-size="12" fill="currentColor">H</text>
<line x1="70" y1="60" x2="200" y2="60" class="s-blue" stroke-width="3"/><text x="205" y="64" font-size="12" class="t-blue">reactants</text>
<line x1="70" y1="160" x2="200" y2="160" class="s-green" stroke-width="3"/><text x="205" y="164" font-size="12" class="t-green">products</text>
<line x1="135" y1="64" x2="135" y2="148" class="s-red" stroke-width="2.5"/><polygon points="129,148 135,157 141,148" class="d-red"/>
<text x="142" y="112" font-size="12" class="t-red">heat out</text>
<text x="450" y="20" text-anchor="middle" font-size="14" class="t-blue">Endothermic (ΔH &gt; 0)</text>
<line x1="340" y1="30" x2="340" y2="185" stroke="currentColor"/><text x="334" y="40" text-anchor="end" font-size="12" fill="currentColor">H</text>
<line x1="370" y1="160" x2="500" y2="160" class="s-blue" stroke-width="3"/><text x="505" y="164" font-size="12" class="t-blue">reactants</text>
<line x1="370" y1="60" x2="500" y2="60" class="s-green" stroke-width="3"/><text x="505" y="64" font-size="12" class="t-green">products</text>
<line x1="435" y1="156" x2="435" y2="72" class="s-amber" stroke-width="2.5"/><polygon points="429,72 435,63 441,72" class="d-amber"/>
<text x="442" y="112" font-size="12" class="t-amber">heat in</text>
</svg>

<div class="reveal"><button type="button" class="btn">Try it first: for CaCO₃(s) → CaO(s) + CO₂(g), is ΔH bigger or smaller than ΔU?</button><div hidden><p>$\Delta n_g = +1$ (only CO$_2$ is a gas), so $\Delta H = \Delta U + RT$: $\Delta H$ is larger by about 2.48 kJ mol$^{-1}$ at 298 K. At constant pressure some heat also pays for pushing back the atmosphere.</p></div></div>

<h2>2. Heat capacity</h2>
<div class="box def"><p class="t">Definition</p>
<p><b>Heat capacity</b> C is the heat needed to raise the temperature of a body by 1 K: $C = \delta q/dT$ (J K$^{-1}$, extensive). Per mole it is the <b>molar heat capacity</b> (J mol$^{-1}$ K$^{-1}$); per gram it is the <b>specific heat</b> (J g$^{-1}$ K$^{-1}$). Both are intensive.</p></div>
<div class="box formula"><p class="t">Two heat capacities</p>
<p>$$C_v = \left(\frac{\partial U}{\partial T}\right)_V \qquad C_p = \left(\frac{\partial H}{\partial T}\right)_P$$</p>
<p>So $\Delta U = nC_{v,m}\Delta T$ and $\Delta H = nC_{p,m}\Delta T$ (ideal gas, constant heat capacity). Ideal gas: $C_{p,m} - C_{v,m} = R$ (Mayer's relation), $\gamma = C_p/C_v$.</p>
</div>
<svg viewBox="0 0 600 190" class="fig" role="img" aria-label="Heating at constant volume puts all heat into U; heating at constant pressure also pays for expansion work, so Cp is larger than Cv">
<text x="150" y="20" text-anchor="middle" font-size="13" class="t-purple">Constant volume: heat → U only</text>
<rect x="90" y="40" width="120" height="90" class="s-purple f-purple" stroke-width="2"/>
<line x1="90" y1="40" x2="210" y2="40" stroke="currentColor" stroke-width="6"/>
<text x="150" y="90" text-anchor="middle" font-size="13" class="t-purple">q_v = ΔU</text>
<path d="M120 170 q5 -10 0 -20 q-5 -10 0 -20" class="s-red" fill="none" stroke-width="2"/>
<path d="M150 170 q5 -10 0 -20 q-5 -10 0 -20" class="s-red" fill="none" stroke-width="2"/>
<path d="M180 170 q5 -10 0 -20 q-5 -10 0 -20" class="s-red" fill="none" stroke-width="2"/>
<text x="450" y="20" text-anchor="middle" font-size="13" class="t-amber">Constant pressure: heat → U + work</text>
<rect x="390" y="40" width="120" height="90" class="s-amber f-amber" stroke-width="2"/>
<rect x="392" y="52" width="116" height="8" class="d-amber"/>
<line x1="450" y1="50" x2="450" y2="30" class="s-green" stroke-width="2"/><polygon points="444,32 450,24 456,32" class="d-green"/>
<text x="462" y="36" font-size="11" class="t-green">piston rises: −PΔV</text>
<text x="450" y="98" text-anchor="middle" font-size="13" class="t-amber">q_p = ΔH = ΔU + PΔV</text>
<path d="M420 170 q5 -10 0 -20 q-5 -10 0 -20" class="s-red" fill="none" stroke-width="2"/>
<path d="M450 170 q5 -10 0 -20 q-5 -10 0 -20" class="s-red" fill="none" stroke-width="2"/>
<path d="M480 170 q5 -10 0 -20 q-5 -10 0 -20" class="s-red" fill="none" stroke-width="2"/>
<text x="300" y="185" text-anchor="middle" font-size="12" class="t-mute">same ΔT needs more heat at constant P, so C_p &gt; C_v</text>
</svg>
<h3>Derivation of $C_p - C_v = R$ (click through)</h3>
<div class="steps">
<div class="st">Step 1. For 1 mol of ideal gas $H = U + PV = U + RT$.</div>
<div class="st">Step 2. Differentiate with respect to T: $\frac{dH}{dT} = \frac{dU}{dT} + R$.</div>
<div class="st">Step 3. For an ideal gas U and H depend only on T, so $\frac{dH}{dT} = C_{p,m}$ and $\frac{dU}{dT} = C_{v,m}$.</div>
<div class="st">Step 4. Hence $C_{p,m} - C_{v,m} = R$ = 8.314 J mol$^{-1}$ K$^{-1}$. Physical reason: at constant pressure part of the heat goes into expansion work $P\Delta V = R\Delta T$ per mole.</div>
</div>
<div class="tw"><table>
<tr><th>Gas</th><th>$C_{v,m}$</th><th>$C_{p,m}$</th><th>$\gamma$</th></tr>
<tr><td class="b">Monatomic (He, Ar)</td><td>$\tfrac32R$ = 12.47</td><td>$\tfrac52R$ = 20.79</td><td>1.67</td></tr>
<tr><td class="g">Diatomic (N$_2$, O$_2$)</td><td>$\tfrac52R$ = 20.79</td><td>$\tfrac72R$ = 29.10</td><td>1.40</td></tr>
<tr><td class="p">Non-linear polyatomic (CH$_4$)</td><td>$3R$ = 24.94</td><td>$4R$ = 33.26</td><td>1.33</td></tr>
</table></div>
<p>(Values in J mol$^{-1}$ K$^{-1}$, ignoring vibrations; each translational or rotational degree of freedom adds $\tfrac12R$ to $C_{v,m}$.)</p>

<h2>3. Applications of the first law</h2>
<h3>(a) Phase changes and open versus closed vessels</h3>
<p>At constant P, a phase change absorbs $\Delta H_{vap}$ (or $\Delta H_{fus}$). If vapour forms, the system pushes back the atmosphere: $w = -P\Delta V \approx -n_g RT$, so $\Delta U = \Delta H - n_g RT$.</p>
<div class="cards">
<div class="card2 purple"><b>Closed rigid vessel</b>Heating water at 100 °C: V fixed, so w = 0 and all heat raises U (and the pressure rises). $\Delta U = q$.</div>
<div class="card2 amber"><b>Open vessel</b>Steam escapes against 1 atm: $w = -P\Delta V &lt; 0$, $q = \Delta H$, $\Delta U = q + w &lt; q$. T stays at 100 °C while it boils.</div>
</div>

<h3>(b) Thermochemistry and Hess's law</h3>
<div class="box formula"><p class="t">Hess's law of constant heat summation</p>
<p>The enthalpy change of a reaction is the same whether it occurs in one step or several, because H is a state function. Thermochemical equations can be added and subtracted like algebraic equations, along with their $\Delta H$ values.</p>
<p>$\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$</p>
</div>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="Hess cycle: carbon to carbon dioxide directly equals carbon to carbon monoxide then to carbon dioxide">
<rect x="30" y="30" width="150" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="105" y="55" text-anchor="middle" font-size="13" class="t-blue">C(s) + O₂(g)</text>
<rect x="380" y="30" width="150" height="40" rx="8" class="s-amber f-amber" stroke-width="2"/>
<text x="455" y="55" text-anchor="middle" font-size="13" class="t-amber">CO(g) + ½O₂(g)</text>
<rect x="205" y="145" width="150" height="40" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="280" y="170" text-anchor="middle" font-size="13" class="t-green">CO₂(g)</text>
<line x1="180" y1="50" x2="372" y2="50" class="s-purple" stroke-width="2.5"/><polygon points="372,44 380,50 372,56" class="d-purple"/>
<text x="280" y="42" text-anchor="middle" font-size="12" class="t-purple">ΔH₁ = ? (−110.5 kJ)</text>
<line x1="105" y1="70" x2="215" y2="141" class="s-red" stroke-width="2.5"/><polygon points="208,143 218,146 214,136" class="d-red"/>
<text x="95" y="115" font-size="12" class="t-red">ΔH = −393.5 kJ</text>
<line x1="455" y1="70" x2="345" y2="141" class="s-red" stroke-width="2.5"/><polygon points="346,136 342,146 352,143" class="d-red"/>
<text x="405" y="115" font-size="12" class="t-red">ΔH₂ = −283.0 kJ</text>
<text x="280" y="105" text-anchor="middle" font-size="12" class="t-mute">ΔH₁ + ΔH₂ = −393.5</text>
</svg>
<p>Use: finding enthalpies that cannot be measured directly, such as $\Delta_f H$ of CO or of CH$_4$.</p>

<h3>(c) Kirchhoff's equation: $\Delta H$ at another temperature</h3>
<div class="box formula"><p class="t">Kirchhoff's equation</p>
<p>$$\left(\frac{\partial \Delta H}{\partial T}\right)_P = \Delta C_p \quad\Rightarrow\quad \Delta H_{T_2} = \Delta H_{T_1} + \Delta C_p(T_2 - T_1)$$</p>
<p>$$\Delta U_{T_2} = \Delta U_{T_1} + \Delta C_v(T_2 - T_1)$$</p>
<p>$\Delta C_p = \sum C_p(\text{products}) - \sum C_p(\text{reactants})$, each multiplied by its stoichiometric coefficient.</p>
</div>

<h3>(d) Joule-Thomson effect</h3>
<p>When a real gas is forced through a porous plug (throttle) from high to low pressure in an insulated tube, its temperature changes. The process is <b>isenthalpic</b> ($\Delta H = 0$), which follows from the first law with q = 0 and the work terms $P_1V_1 - P_2V_2$.</p>
<svg viewBox="0 0 560 150" class="fig" role="img" aria-label="Joule-Thomson porous plug experiment: gas at high pressure passes through a plug to low pressure in an insulated tube">
<rect x="20" y="40" width="520" height="70" class="s-gray f-bg" stroke-width="5"/>
<rect x="30" y="47" width="230" height="56" class="f-red" stroke="none"/>
<rect x="300" y="47" width="230" height="56" class="f-blue" stroke="none"/>
<rect x="260" y="44" width="40" height="62" class="s-amber f-amber" stroke-width="2" stroke-dasharray="3 2"/>
<text x="280" y="34" text-anchor="middle" font-size="12" class="t-amber">porous plug</text>
<text x="145" y="72" text-anchor="middle" font-size="13" class="t-red">P₁ (high), T₁</text>
<text x="415" y="72" text-anchor="middle" font-size="13" class="t-blue">P₂ (low), T₂ &lt; T₁</text>
<line x1="110" y1="90" x2="180" y2="90" class="s-red" stroke-width="2"/><polygon points="180,85 188,90 180,95" class="d-red"/>
<line x1="380" y1="90" x2="450" y2="90" class="s-blue" stroke-width="2"/><polygon points="450,85 458,90 450,95" class="d-blue"/>
<text x="280" y="135" text-anchor="middle" font-size="12" class="t-mute">insulated walls: q = 0, so H₁ = H₂ (isenthalpic)</text>
</svg>
<p>Joule-Thomson coefficient $\mu_{JT} = \left(\frac{\partial T}{\partial P}\right)_H$. If $\mu_{JT} &gt; 0$ the gas <b>cools</b> on expansion (most gases at room temperature: N$_2$, O$_2$, CO$_2$). H$_2$ and He have $\mu_{JT} &lt; 0$ at room temperature and warm up; they cool only below their <b>inversion temperature</b> (about 202 K for H$_2$, about 40 K for He). For an ideal gas $\mu_{JT} = 0$. Application: liquefaction of gases (Linde process), refrigeration.</p>

<h3>(e) Adiabatic processes</h3>
<p>Covered in the previous lesson: with q = 0, the first law gives $\Delta U = w$, leading to $TV^{\gamma-1}$ = constant.</p>

<div class="tool"><p class="tt">ΔH ↔ ΔU converter <span>ΔH = ΔU + Δn_g RT</span></p>
<div class="row"><label>Known value (kJ/mol) <input data-x="val" type="number" value="-890.4" step="any"></label>
<label>It is <select data-x="kind"><option value="h">ΔH (constant P)</option><option value="u">ΔU (constant V)</option></select></label></div>
<div class="row"><label>Δn_g <input data-x="dn" type="number" value="-2" step="any"></label>
<label>T (K) <input data-x="t" type="number" value="298" step="any"></label>
<button class="btn" data-x="go">Convert</button></div>
<div class="out" data-x="out">Enter the value, Δn_g (gas moles of products − reactants) and T.</div>
</div>

<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">The enthalpy of combustion of methane at 298 K is $-890.4$ kJ mol$^{-1}$: $\text{CH}_4(g) + 2\text{O}_2(g) \to \text{CO}_2(g) + 2\text{H}_2\text{O}(l)$. Calculate $\Delta U$.</p>
<p class="sol">Solution</p>
<ol><li>Gaseous moles: products 1 (CO$_2$; water is liquid), reactants 3. $\Delta n_g = 1 - 3 = -2$.</li>
<li>$\Delta n_g RT = (-2)(8.314)(298) = -4955$ J $= -4.955$ kJ.</li>
<li>$\Delta U = \Delta H - \Delta n_g RT = -890.4 - (-4.955) = -885.4$ kJ mol$^{-1}$.</li></ol>
<p class="ans">Answer: $\Delta U = -885.4$ kJ mol$^{-1}$ (less negative than $\Delta H$, because the surroundings do work on the shrinking gas).</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your slides' CAT-1 model question 6b)</p>
<p class="q">The heat of formation of methane at constant pressure and 25 °C is $-74.85$ kJ mol$^{-1}$. What will be the heat of formation at constant volume? (R = 8.314 J K$^{-1}$ mol$^{-1}$)</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. Formation reaction: C(s) + 2H$_2$(g) → CH$_4$(g). Heat at constant P is $\Delta H$; heat at constant V is $\Delta U$.</div>
<div class="st">Step 2. $\Delta n_g = 1 - 2 = -1$ (graphite is a solid and is not counted).</div>
<div class="st">Step 3. $\Delta n_g RT = (-1)(8.314)(298.15) = -2479$ J $= -2.479$ kJ.</div>
<div class="st">Step 4. $\Delta U = \Delta H - \Delta n_g RT = -74.85 - (-2.479) = -72.37$ kJ mol$^{-1}$.</div>
</div>
<p class="ans">Answer: heat of formation at constant volume $\Delta U = -72.37$ kJ mol$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your slides' CAT-1 model question 14b)</p>
<p class="q">Calculate w and $\Delta U$ for the conversion of 2 moles of ethanol at 78 °C to vapour at 1 atm. The heat of vaporisation of ethanol at 78 °C is 38 560 J mol$^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>T = 78 + 273.15 = 351.15 K. At constant P: $q = \Delta H = (2)(38\,560) = 77\,120$ J.</li>
<li>Neglect the liquid volume; vapour ideal: $w = -P\Delta V = -n_g RT = -(2)(8.314)(351.15) = -5839$ J.</li>
<li>$\Delta U = q + w = 77\,120 - 5839 = 71\,281$ J.</li></ol>
<p class="ans">Answer: w = $-5.84$ kJ, $\Delta U = +71.3$ kJ ($\Delta H$ = 77.1 kJ).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">2.00 mol of N$_2$ ($C_{p,m}$ = 29.1 J mol$^{-1}$ K$^{-1}$, ideal) is heated at constant pressure from 300 K to 400 K. Find q, $\Delta H$, $\Delta U$ and w.</p>
<p class="sol">Solution</p>
<ol><li>$q_p = \Delta H = nC_{p,m}\Delta T = (2.00)(29.1)(100) = 5820$ J.</li>
<li>$C_{v,m} = 29.1 - 8.314 = 20.786$; $\Delta U = (2.00)(20.786)(100) = 4157$ J.</li>
<li>$w = \Delta U - q = 4157 - 5820 = -1663$ J. Check: $w = -nR\Delta T = -(2)(8.314)(100) = -1663$ J.</li></ol>
<p class="ans">Answer: q = $\Delta H$ = 5.82 kJ, $\Delta U$ = 4.16 kJ, w = $-1.66$ kJ.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">How much heat is needed to raise 1 mol of helium from 300 K to 400 K (a) in a rigid container, (b) at constant pressure?</p>
<p class="sol">Solution</p>
<ol><li>(a) Constant V: $q_v = nC_{v,m}\Delta T = (1)(\tfrac32 \times 8.314)(100) = 1247$ J.</li>
<li>(b) Constant P: $q_p = nC_{p,m}\Delta T = (1)(\tfrac52 \times 8.314)(100) = 2079$ J.</li>
<li>Difference $= nR\Delta T = 831$ J, the expansion work done at constant pressure.</li></ol>
<p class="ans">Answer: 1.25 kJ at constant V, 2.08 kJ at constant P.</p></div>

<div class="wex"><p class="lab">Worked example 6 (bomb calorimeter)</p>
<p class="q">Combustion of 1 mol of liquid benzene in a bomb calorimeter at 298 K gives $\Delta U = -3263.9$ kJ: C$_6$H$_6$(l) + $\tfrac{15}{2}$O$_2$(g) → 6CO$_2$(g) + 3H$_2$O(l). Find $\Delta H$.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta n_g = 6 - 7.5 = -1.5$.</li>
<li>$\Delta n_g RT = (-1.5)(8.314)(298)/1000 = -3.716$ kJ.</li>
<li>$\Delta H = \Delta U + \Delta n_g RT = -3263.9 - 3.716 = -3267.6$ kJ.</li></ol>
<p class="ans">Answer: $\Delta_c H = -3267.6$ kJ mol$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 7 (Kirchhoff)</p>
<p class="q">For $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$, $\Delta H_{298} = -92.2$ kJ. $C_{p,m}$ (J mol$^{-1}$ K$^{-1}$): N$_2$ 29.1, H$_2$ 28.8, NH$_3$ 35.1. Find $\Delta H$ at 398 K.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta C_p = 2(35.1) - [29.1 + 3(28.8)] = 70.2 - 115.5 = -45.3$ J K$^{-1}$.</li>
<li>$\Delta H_{398} = \Delta H_{298} + \Delta C_p(398 - 298) = -92.2\ \text{kJ} + (-45.3)(100)\ \text{J}$.</li>
<li>$= -92.2 - 4.53 = -96.73$ kJ.</li></ol>
<p class="ans">Answer: $\Delta H_{398} = -96.7$ kJ.</p></div>

<div class="wex"><p class="lab">Worked example 8 (Hess)</p>
<p class="q">Given: C(s) + O$_2$(g) $\to$ CO$_2$(g), $\Delta H = -393.5$ kJ; CO(g) + ½O$_2$(g) $\to$ CO$_2$(g), $\Delta H = -283.0$ kJ. Find $\Delta H$ for C(s) + ½O$_2$(g) $\to$ CO(g).</p>
<p class="sol">Solution</p>
<ol><li>Keep equation 1. Reverse equation 2: CO$_2$ $\to$ CO + ½O$_2$, $\Delta H = +283.0$ kJ.</li>
<li>Add: C + O$_2$ + CO$_2$ $\to$ CO$_2$ + CO + ½O$_2$; cancel to C + ½O$_2$ $\to$ CO.</li>
<li>$\Delta H = -393.5 + 283.0 = -110.5$ kJ.</li></ol>
<p class="ans">Answer: $\Delta_f H(\text{CO}) = -110.5$ kJ mol$^{-1}$ (cannot be measured directly because some CO$_2$ always forms).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: ΔfH of C₂H₄ = +52.3 and of C₂H₆ = −84.7 kJ/mol. Find ΔH for C₂H₄ + H₂ → C₂H₆.</button><div hidden><p>$\Delta_r H = \Delta_f H(\text{C}_2\text{H}_6) - [\Delta_f H(\text{C}_2\text{H}_4) + \Delta_f H(\text{H}_2)] = -84.7 - (52.3 + 0) = -137.0$ kJ mol$^{-1}$. Elements in their standard state have $\Delta_f H = 0$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: water vaporises at 100 °C, latent heat 540 cal/g. Find ΔH and ΔU per mole.</button><div hidden><p>$\Delta H = 540 \times 18 \times 4.184 = 40\,668$ J mol$^{-1}$ = 40.67 kJ mol$^{-1}$. $\Delta U = \Delta H - RT = 40\,668 - (8.314)(373.15) = 37\,566$ J mol$^{-1}$ = 37.57 kJ mol$^{-1}$. (Its $\Delta S$ and $\Delta G$ come in the next lessons.)</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Counting liquid water or solids in $\Delta n_g$. Only gases count.</li>
<li>Mixing kJ and J: in $\Delta H - \Delta n_g RT$, RT is in J; divide by 1000 before subtracting from kJ.</li>
<li>Getting the sign of the conversion backwards: $\Delta U = \Delta H - \Delta n_g RT$, not plus.</li>
<li>In Kirchhoff's equation, forgetting stoichiometric coefficients in $\Delta C_p$.</li>
<li>Saying all gases cool on throttling. H$_2$ and He warm at room temperature.</li>
<li>Using $C_p$ for a constant-volume process; use $C_v$ for $\Delta U$.</li>
<li>Using °C in RT. Always kelvin.</li>
</ul></div>

<div class="box tip"><p class="t">Exam tip</p><p>For any "heat at constant volume / constant pressure" question, write the balanced equation with states, count gaseous moles only, and show $\Delta n_g$ explicitly: it is usually worth a full mark by itself.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$\Delta H$ in terms of $\Delta U$</div><div class="bk">$\Delta H = \Delta U + \Delta n_g RT$ (gases only).</div></div>
<div class="flip"><div class="fr">Heat at constant P and at constant V</div><div class="bk">$q_p = \Delta H$; $q_v = \Delta U$.</div></div>
<div class="flip"><div class="fr">Mayer's relation</div><div class="bk">$C_{p,m} - C_{v,m} = R$ for an ideal gas.</div></div>
<div class="flip"><div class="fr">$C_{v,m}$ of a monatomic and a diatomic gas</div><div class="bk">$\tfrac32R$ and $\tfrac52R$.</div></div>
<div class="flip"><div class="fr">Hess's law follows from</div><div class="bk">H being a state function.</div></div>
<div class="flip"><div class="fr">Kirchhoff's equation</div><div class="bk">$\Delta H_{T_2} = \Delta H_{T_1} + \Delta C_p(T_2 - T_1)$.</div></div>
<div class="flip"><div class="fr">Joule-Thomson expansion is</div><div class="bk">Isenthalpic ($\Delta H = 0$); most gases cool, H$_2$ and He warm above their inversion temperatures.</div></div>
<div class="flip"><div class="fr">Work when n mol of liquid vaporises</div><div class="bk">$w = -P\Delta V \approx -n_g RT$.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`For $\text{H}_2(g) + \text{Cl}_2(g) \to 2\text{HCl}(g)$,`, o: ['ΔH > ΔU', 'ΔH < ΔU', 'ΔH = ΔU', 'ΔH = 0'], a: 2, w: 'Δn_g = 2 − 2 = 0, so ΔH = ΔU. ΔH = 0 would mean no heat at all.'},
    {q: 'For an ideal gas, C_p,m − C_v,m equals', o: ['0', 'R', 'R/2', 'γR'], a: 1, w: 'Mayer relation: C_p,m − C_v,m = R = 8.314 J/mol/K.'},
    {q: 'Heat absorbed at constant pressure equals', o: ['ΔU', 'ΔH', 'ΔG', 'w'], a: 1, w: 'q_p = ΔH when only PV work is done. ΔU is the heat at constant volume.'},
    {q: 'The Joule-Thomson expansion is', o: ['isothermal', 'isochoric', 'isenthalpic', 'isentropic'], a: 2, w: 'Throttling through a porous plug in an insulated tube keeps H constant; T changes, so it is not isothermal.'},
    {q: 'Hess’s law is a consequence of the fact that', o: ['heat is a path function', 'enthalpy is a state function', 'entropy always increases', 'reactions are reversible'], a: 1, w: 'Because H is a state function, ΔH depends only on the start and end states, not on the number of steps.'},
    {q: 'If ΔC_p of a reaction is negative, raising the temperature makes ΔH', o: ['more negative', 'less negative', 'unchanged', 'zero'], a: 0, w: 'ΔH_T2 = ΔH_T1 + ΔC_p(T2 − T1); a negative ΔC_p and positive ΔT lower ΔH.'},
    {q: 'For C(s) + 2H₂(g) → CH₄(g), Δn_g is', o: ['+1', '−1', '−2', '0'], a: 1, w: 'Gas moles: 1 (CH₄) − 2 (H₂) = −1. Carbon is a solid and is not counted.'},
    {q: 'ΔfH of CH₄ at constant P is −74.85 kJ/mol at 298 K. At constant volume it is about', o: ['−77.3 kJ/mol', '−72.4 kJ/mol', '−74.85 kJ/mol', '−69.9 kJ/mol'], a: 1, w: 'ΔU = ΔH − Δn_g RT = −74.85 − (−1)(2.48) = −72.37 kJ/mol. −77.3 uses the wrong sign.'},
    {q: 'A bomb calorimeter directly measures', o: ['ΔH', 'ΔU', 'ΔG', 'ΔS'], a: 1, w: 'It is a sealed constant-volume vessel, so the heat measured is q_v = ΔU; ΔH is then found from Δn_g RT.'},
    {q: 'The molar heat capacity C_v,m of a monatomic ideal gas is', o: ['R/2', '3R/2', '5R/2', '7R/2'], a: 1, w: 'Three translational degrees of freedom, each ½R. 5R/2 is its C_p,m.'},
    {q: 'Heating water at 100 °C in a closed rigid vessel, which is true?', o: ['w = 0 and ΔU = q', 'ΔU = 0', 'q = 0', 'w = −PΔV is large and negative'], a: 0, w: 'Volume is fixed, so no PV work; all heat raises U. In an open vessel work would be done pushing back the air.'},
    {q: 'When 2 mol of ethanol vaporises at 351 K and 1 atm, the work done on the system is about', o: ['+5.84 kJ', '−5.84 kJ', '−77.1 kJ', '0'], a: 1, w: 'w = −n_g RT = −2 × 8.314 × 351.15 = −5839 J; negative because the vapour expands against the atmosphere.'},
    {q: 'An ideal gas passed through a porous plug shows', o: ['cooling', 'heating', 'no temperature change', 'liquefaction'], a: 2, w: 'For an ideal gas H depends only on T, and H is constant in throttling, so μ_JT = 0. Real gases cool or warm because of intermolecular forces.'},
    {q: 'Spot the error: "ΔU = ΔH + Δn_g RT, so for combustion of methane (Δn_g = −2) ΔU is more negative than ΔH."', o: ['No error', 'The formula should be ΔU = ΔH − Δn_g RT, so ΔU is less negative', 'Δn_g is +2', 'ΔU always equals ΔH for combustion'], a: 1, w: 'ΔH = ΔU + Δn_g RT. With Δn_g = −2, ΔU = ΔH + 2RT, which is less negative (−885.4 vs −890.4 kJ).'},
    {q: 'Why is C_p larger than C_v for a gas?', o: ['At constant P some heat is used for expansion work', 'At constant V the gas loses heat', 'C_p includes the latent heat', 'Because γ < 1'], a: 0, w: 'At constant P the gas expands and does work PΔV = nRΔT, so extra heat is needed for the same ΔT.'}
  ],
  exam: [
    {q: String.raw`Define enthalpy and show that $\Delta H = \Delta U + \Delta n_g RT$. The reaction $\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$ has $\Delta H = -92.2$ kJ at 298 K. Calculate $\Delta U$.`, m: 10, ans: String.raw`<p><b>Definition</b> (2 marks): $H = U + PV$; at constant pressure $\Delta H = q_p$.</p>
<p><b>Derivation</b> (4 marks): $\Delta H = \Delta U + \Delta(PV)$. For ideal gases $PV = nRT$, so at constant T, $\Delta(PV) = \Delta n_g RT$. Hence $\Delta H = \Delta U + \Delta n_g RT$ (solids and liquids have negligible PV change).</p>
<p><b>Numerical</b> (4 marks): $\Delta n_g = 2 - 4 = -2$. $\Delta n_g RT = (-2)(8.314)(298) = -4955$ J $= -4.955$ kJ.</p>
<p>$\Delta U = \Delta H - \Delta n_g RT = -92.2 + 4.955 = -87.2$ kJ.</p>`},
    {q: String.raw`Derive Kirchhoff’s equation. Using $C_{p,m}$ values N$_2$ = 29.1, H$_2$ = 28.8 and NH$_3$ = 35.1 J mol$^{-1}$ K$^{-1}$, find $\Delta H$ at 398 K for $\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$ given $\Delta H_{298} = -92.2$ kJ.`, m: 10, ans: String.raw`<p><b>Derivation</b> (5 marks): $\Delta H = H_{products} - H_{reactants}$. Differentiate with respect to T at constant P: $\left(\frac{\partial\Delta H}{\partial T}\right)_P = \left(\frac{\partial H_P}{\partial T}\right)_P - \left(\frac{\partial H_R}{\partial T}\right)_P = C_{p,P} - C_{p,R} = \Delta C_p$. If $\Delta C_p$ is constant over the range, integrate: $\Delta H_{T_2} - \Delta H_{T_1} = \Delta C_p(T_2 - T_1)$. Similarly $(\partial\Delta U/\partial T)_V = \Delta C_v$.</p>
<p><b>Numerical</b> (5 marks): $\Delta C_p = 2(35.1) - [29.1 + 3(28.8)] = -45.3$ J K$^{-1}$.</p>
<p>$\Delta H_{398} = -92.2 + (-45.3 \times 100)/1000 = -92.2 - 4.53 = -96.7$ kJ.</p>`},
    {q: 'State Hess’s law. The standard enthalpies of combustion of CH$_4$(g), C(graphite) and H$_2$(g) are −890.4, −393.5 and −285.8 kJ mol$^{-1}$ respectively. Calculate the standard enthalpy of formation of methane. Also explain the Joule-Thomson effect and inversion temperature.', m: 10, ans: String.raw`<p><b>Hess's law</b>: the total enthalpy change of a reaction is the same whether it takes place in one step or several, since H is a state function.</p>
<p><b>Target</b>: C(graphite) + 2H$_2$(g) $\to$ CH$_4$(g).</p>
<p>(1) C + O$_2$ $\to$ CO$_2$, $-393.5$; (2) H$_2$ + ½O$_2$ $\to$ H$_2$O(l), $-285.8$; (3) CH$_4$ + 2O$_2$ $\to$ CO$_2$ + 2H$_2$O, $-890.4$.</p>
<p>Target = (1) + 2×(2) − (3): $\Delta_f H = -393.5 + 2(-285.8) - (-890.4) = -393.5 - 571.6 + 890.4 = -74.7$ kJ mol$^{-1}$.</p>
<p><b>Joule-Thomson effect</b>: when a real gas expands adiabatically through a porous plug from high to low pressure, its temperature changes. Since q = 0 and the net work is $P_1V_1 - P_2V_2$, $U_2 + P_2V_2 = U_1 + P_1V_1$, i.e. $H_1 = H_2$: the process is isenthalpic. $\mu_{JT} = (\partial T/\partial P)_H$. Cooling happens because molecules do work against intermolecular attraction as they separate.</p>
<p><b>Inversion temperature</b>: the temperature at which $\mu_{JT}$ changes sign. Below it a gas cools on throttling; above it the gas warms. H$_2$ (about 202 K) and He (about 40 K) have low inversion temperatures, so they warm at room temperature and must be precooled before liquefaction.</p>`},
    {q: 'The heat of formation of methane at constant pressure and 25 °C is −74.85 kJ/mol. What will be the heat of formation at constant volume? Given R = 8.314 J/K/mol. (CAT-1 model question 6b on your slides)', m: 5, ans: String.raw`<p>C(s) + 2H$_2$(g) → CH$_4$(g); heat at constant P = $\Delta H$, at constant V = $\Delta U$. (1 mark)</p>
<p>$\Delta n_g = 1 - 2 = -1$. (1 mark)</p>
<p>$\Delta U = \Delta H - \Delta n_g RT = -74.85 - (-1)(8.314 \times 298.15)/1000 = -74.85 + 2.479 = -72.37$ kJ mol$^{-1}$. (3 marks)</p>`},
    {q: 'Calculate w and ΔU for the conversion of 2 moles of ethanol at 78 °C to vapour at 1 atm pressure. Heat of vaporisation of ethanol at 78 °C is 38560 J/mol. (CAT-1 model question 14b on your slides)', m: 5, ans: String.raw`<p>T = 351.15 K; $q_p = \Delta H = 2 \times 38\,560 = 77\,120$ J. (1 mark)</p>
<p>$w = -P(V_{vap} - V_{liq}) \approx -n_g RT = -(2)(8.314)(351.15) = -5839$ J. (2 marks)</p>
<p>$\Delta U = q + w = 77\,120 - 5839 = 71\,281$ J $\approx 71.3$ kJ. (2 marks)</p>`},
    {q: '(a) Discuss the internal energy change and work done when heat is continuously supplied to water at 100 °C in (i) a closed vessel, (ii) an open vessel. (b) A chemical reaction between two different reactants is carried out in an open container. Discuss the internal energy change and work done during the process, and how these are related to enthalpy. (CAT-1 model questions 13a and 16a on your slides)', m: 10, ans: String.raw`<p><b>(a)(i) Closed (rigid) vessel</b>: volume cannot change, so $w = -P\Delta V = 0$. By the first law all the heat raises the internal energy: $\Delta U = q_v$. Water evaporates into the fixed space, so the pressure and boiling point rise; T climbs above 100 °C. (2.5 marks)</p>
<p><b>(ii) Open vessel</b>: pressure stays 1 atm and T stays at 100 °C while water boils. The steam pushes back the atmosphere, so $w = -P\Delta V \approx -n_g RT$ (negative). The heat supplied is $q_p = \Delta H_{vap}$ per mole, and $\Delta U = q + w = \Delta H - n_g RT$, smaller than q; e.g. per mole $\Delta H$ = 40.7 kJ, $w = -3.1$ kJ, $\Delta U$ = 37.6 kJ. (2.5 marks)</p>
<p><b>(b) Open container</b> means constant pressure. The heat exchanged is $q_p = \Delta H$. If gas moles change, the system does (or receives) work $w = -P\Delta V = -\Delta n_g RT$. First law: $\Delta U = q_p + w = \Delta H - \Delta n_g RT$, i.e. $\Delta H = \Delta U + P\Delta V = \Delta U + \Delta n_g RT$. If $\Delta n_g &gt; 0$, the system does work and $\Delta H &gt; \Delta U$; if $\Delta n_g &lt; 0$, the surroundings do work on it and $\Delta H &lt; \Delta U$; if $\Delta n_g = 0$, $\Delta H = \Delta U$. (5 marks)</p>`},
    {q: 'Define heat capacity, molar heat capacity and specific heat. Define $C_p$ and $C_v$ and derive $C_p - C_v = R$ for an ideal gas. Explain why $C_p &gt; C_v$. Calculate the heat needed to raise 1 mol of He from 300 K to 400 K at constant volume and at constant pressure.', m: 10, ans: String.raw`<p><b>Definitions</b> (2 marks): heat capacity $C = \delta q/dT$ (J K$^{-1}$, extensive); molar heat capacity = C per mole (J mol$^{-1}$ K$^{-1}$); specific heat = C per gram (J g$^{-1}$ K$^{-1}$).</p>
<p>$C_v = (\partial U/\partial T)_V$, $C_p = (\partial H/\partial T)_P$. (1 mark)</p>
<p><b>Derivation</b> (3 marks): for 1 mol of ideal gas $H = U + RT$; differentiate: $dH/dT = dU/dT + R$, so $C_{p,m} = C_{v,m} + R$.</p>
<p><b>Reason</b> (1 mark): at constant P part of the heat does expansion work ($P\Delta V = R\Delta T$ per mole).</p>
<p><b>Numerical</b> (3 marks): $q_v = \tfrac32R \times 100 = 1247$ J; $q_p = \tfrac52R \times 100 = 2079$ J; difference 831 J = $R\Delta T$.</p>`}
  ],
  init: function (root) {
    var R = 8.314;
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    q('go').addEventListener('click', function () {
      var v = parseFloat(q('val').value), dn = parseFloat(q('dn').value), T = parseFloat(q('t').value), out = q('out');
      if (!isFinite(v) || !isFinite(dn) || !(T > 0)) { out.textContent = 'Enter a value, Δn_g and a positive T.'; return; }
      var c = dn * R * T / 1000;
      if (q('kind').value === 'h') { out.textContent = 'Δn_g RT = ' + c.toFixed(3) + ' kJ/mol  →  ΔU = ΔH − Δn_g RT = ' + (v - c).toFixed(2) + ' kJ/mol'; }
      else { out.textContent = 'Δn_g RT = ' + c.toFixed(3) + ' kJ/mol  →  ΔH = ΔU + Δn_g RT = ' + (v + c).toFixed(2) + ' kJ/mol'; }
    });
  }
});

COURSE.lessons.push({
  id: 'm1-4',
  mod: 1,
  title: 'Second law, entropy and the Carnot cycle',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">The first law says energy is conserved, but not which way a change goes or how much heat can become work. The second law answers both, through entropy and the Carnot efficiency $\eta = 1 - T_c/T_h$. The Carnot cycle is the single most asked 10-mark question in your CAT-1 papers.</p>

<h2>1. Why we need a second law</h2>
<ul>
<li>Heat flows from hot to cold on its own, never the reverse, though both obey the first law.</li>
<li>Gases spread into a vacuum; they never gather back by themselves.</li>
<li>No engine turns all the heat it takes in into work.</li>
<li>Water runs downhill by itself; carrying it up a hill needs outside work, so that is not a natural process.</li>
</ul>
<p>Such one-way, natural changes are called <b>spontaneous</b> (they need no continuous outside help; they may still be slow). All natural processes are <b>irreversible</b>.</p>

<h2>2. Statements of the second law</h2>
<div class="box formula"><p class="t">Second law of thermodynamics</p>
<p><b>Kelvin-Planck</b>: it is impossible to build a cyclic engine that takes heat from a single reservoir and converts it completely into work. (No 100 % efficient heat engine; no perpetual motion machine of the second kind.)</p>
<p><b>Clausius</b>: heat cannot flow by itself from a colder body to a hotter body; a refrigerator needs work input.</p>
<p><b>Entropy form</b>: in any spontaneous process the entropy of the universe increases: $\Delta S_{univ} = \Delta S_{sys} + \Delta S_{surr} &gt; 0$ (= 0 at equilibrium / reversible).</p>
</div>
<svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Heat engine between a hot reservoir and a cold reservoir: takes q_h, gives out work, rejects q_c">
<rect x="180" y="10" width="200" height="40" rx="8" class="s-red f-red" stroke-width="2"/>
<text x="280" y="35" text-anchor="middle" font-size="13" class="t-red">hot reservoir (source) T_h</text>
<circle cx="280" cy="115" r="35" class="s-acc f-acc" stroke-width="2"/>
<text x="280" y="120" text-anchor="middle" font-size="13" class="t-acc">engine</text>
<rect x="180" y="180" width="200" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="280" y="205" text-anchor="middle" font-size="13" class="t-blue">cold reservoir (sink) T_c</text>
<line x1="280" y1="50" x2="280" y2="72" class="s-red" stroke-width="3"/><polygon points="274,72 280,80 286,72" class="d-red"/>
<text x="290" y="68" font-size="12" class="t-red">q_h in</text>
<line x1="280" y1="150" x2="280" y2="172" class="s-blue" stroke-width="3"/><polygon points="274,172 280,180 286,172" class="d-blue"/>
<text x="290" y="168" font-size="12" class="t-blue">|q_c| out</text>
<line x1="315" y1="115" x2="440" y2="115" class="s-green" stroke-width="3"/><polygon points="440,109 448,115 440,121" class="d-green"/>
<text x="455" y="112" font-size="12" class="t-green">work out</text>
<text x="455" y="128" font-size="12" class="t-green">= q_h − |q_c|</text>
<text x="20" y="105" font-size="12" class="t-mute">Kelvin-Planck:</text>
<text x="20" y="121" font-size="12" class="t-mute">q_c can never be 0,</text>
<text x="20" y="137" font-size="12" class="t-mute">so η &lt; 1</text>
</svg>

<h2>3. Entropy</h2>
<div class="box def"><p class="t">Definition</p>
<p><b>Entropy</b> S measures the dispersal of energy, or the number of ways (microstates) a system can arrange its energy: $S = k_B\ln W$. More disorder or more spread of energy means higher S. It is an extensive state function, unit J K$^{-1}$. Its change is defined along a <b>reversible</b> path: $dS = \delta q_{rev}/T$.</p></div>
<div class="box formula"><p class="t">Entropy change formulas</p>
<p>Isothermal reversible, ideal gas: $\Delta S = nR\ln\dfrac{V_2}{V_1} = nR\ln\dfrac{P_1}{P_2}$</p>
<p>Heating at constant P: $\Delta S = nC_{p,m}\ln\dfrac{T_2}{T_1}$ &nbsp; (constant V: use $C_{v,m}$)</p>
<p>General ideal gas: $\Delta S = nC_{v,m}\ln\dfrac{T_2}{T_1} + nR\ln\dfrac{V_2}{V_1} = nC_{p,m}\ln\dfrac{T_2}{T_1} - nR\ln\dfrac{P_2}{P_1}$</p>
<p>Phase change at its transition temperature: $\Delta S = \dfrac{\Delta H_{trans}}{T_{trans}}$</p>
<p>Reaction: $\Delta_r S^\circ = \sum S^\circ(\text{products}) - \sum S^\circ(\text{reactants})$</p>
<p>Reversible adiabatic: $\Delta S = 0$ (isentropic).</p>
</div>
<h3>Derivation: entropy change of an ideal gas (click through)</h3>
<div class="steps">
<div class="st">Step 1. First law for a reversible step: $dU = \delta q_{rev} - P\,dV$, so $\delta q_{rev} = nC_{v,m}dT + P\,dV$.</div>
<div class="st">Step 2. Divide by T and use $P/T = nR/V$: $dS = \frac{\delta q_{rev}}{T} = nC_{v,m}\frac{dT}{T} + nR\frac{dV}{V}$.</div>
<div class="st">Step 3. Integrate: $\Delta S = nC_{v,m}\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1}$.</div>
<div class="st">Step 4. Special cases: constant T gives $nR\ln(V_2/V_1)$; constant V gives $nC_{v,m}\ln(T_2/T_1)$; using $V_2/V_1 = (T_2P_1)/(T_1P_2)$ and $C_p = C_v + R$ gives the constant-P form $nC_{p,m}\ln(T_2/T_1) - nR\ln(P_2/P_1)$.</div>
</div>
<div class="tw"><table>
<tr><th>Process</th><th>$\Delta S_{sys}$</th><th>$\Delta S_{surr}$</th><th>$\Delta S_{univ}$</th></tr>
<tr><td>Reversible isothermal expansion</td><td class="g">$+nR\ln(V_2/V_1)$</td><td class="r">$-nR\ln(V_2/V_1)$</td><td class="b">0</td></tr>
<tr><td>Free expansion (irreversible)</td><td class="g">$+nR\ln(V_2/V_1)$</td><td class="b">0 (no heat)</td><td class="g">&gt; 0</td></tr>
<tr><td>Reversible adiabatic</td><td class="b">0</td><td class="b">0</td><td class="b">0</td></tr>
<tr><td>Heat flowing hot → cold</td><td colspan="2">$-q/T_h + q/T_c$</td><td class="g">&gt; 0</td></tr>
</table></div>
<p>Entropy increases on melting, boiling, dissolving, heating, gas expansion, and in reactions where $\Delta n_g &gt; 0$.</p>
<div class="box note"><p class="t">Entropy in reversible and irreversible processes</p>
<p>For a reversible process $\Delta S_{univ} = 0$: the system's gain is exactly the surroundings' loss. For an irreversible (real) process $\Delta S_{univ} &gt; 0$. Since every natural process is irreversible, the entropy of the universe keeps increasing (Clausius: "the entropy of the universe tends to a maximum"). Our daily use of energy (burning fuel, electricity, friction) therefore <b>raises</b> the entropy of the universe; it does not lower it, even when we build ordered structures locally, because the heat we release raises $S_{surr}$ by more.</p></div>

<h2>4. The Carnot cycle</h2>
<p>Sadi Carnot (1824) imagined an ideal, reversible engine working between a hot reservoir at $T_h$ and a cold reservoir at $T_c$, using n mol of an ideal gas in a frictionless piston. It has four reversible steps (strokes):</p>
<svg viewBox="0 0 560 260" class="fig" role="img" aria-label="Carnot cycle on a P-V diagram: two isotherms and two adiabats enclosing the net work">
<path d="M156.0 28.1 L165.6 46.5 L175.2 61.8 L184.8 74.7 L194.4 85.8 L204.0 95.4 L213.6 103.8 L223.2 111.2 L232.8 117.8 L242.4 123.7 L252.0 129.1 L274.1 145.8 L296.2 158.5 L318.3 168.4 L340.4 176.3 L362.6 182.7 L384.7 187.9 L406.8 192.3 L428.9 196.0 L451.0 199.1 L473.1 201.8 L452.5 200.4 L431.8 198.7 L411.2 196.9 L390.5 194.8 L369.8 192.5 L349.2 189.8 L328.5 186.7 L307.9 183.1 L287.2 178.8 L266.6 173.7 L255.5 168.3 L244.4 162.0 L233.4 154.6 L222.3 145.9 L211.3 135.4 L200.2 122.6 L189.2 106.9 L178.1 87.1 L167.1 61.6 Z" class="f-acc" stroke="none"/>
<line x1="60" y1="230" x2="545" y2="230" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="230" x2="60" y2="12" stroke="currentColor" stroke-width="1.5"/>
<text x="540" y="248" text-anchor="end" font-size="12" fill="currentColor">V</text>
<text x="50" y="20" text-anchor="end" font-size="12" fill="currentColor">P</text>
<path d="M156.0 28.1 L165.6 46.5 L175.2 61.8 L184.8 74.7 L194.4 85.8 L204.0 95.4 L213.6 103.8 L223.2 111.2 L232.8 117.8 L242.4 123.7 L252.0 129.1" fill="none" class="s-red" stroke-width="3"/>
<path d="M252.0 129.1 L274.1 145.8 L296.2 158.5 L318.3 168.4 L340.4 176.3 L362.6 182.7 L384.7 187.9 L406.8 192.3 L428.9 196.0 L451.0 199.1 L473.1 201.8" fill="none" class="s-purple" stroke-width="3"/>
<path d="M473.1 201.8 L452.5 200.4 L431.8 198.7 L411.2 196.9 L390.5 194.8 L369.8 192.5 L349.2 189.8 L328.5 186.7 L307.9 183.1 L287.2 178.8 L266.6 173.7" fill="none" class="s-blue" stroke-width="3"/>
<path d="M266.6 173.7 L255.5 168.3 L244.4 162.0 L233.4 154.6 L222.3 145.9 L211.3 135.4 L200.2 122.6 L189.2 106.9 L178.1 87.1 L167.1 61.6 L156.0 28.1" fill="none" class="s-green" stroke-width="3"/>
<circle cx="156" cy="28.1" r="5" class="d-acc"/><circle cx="252" cy="129.1" r="5" class="d-acc"/><circle cx="473.1" cy="201.8" r="5" class="d-acc"/><circle cx="266.6" cy="173.7" r="5" class="d-acc"/>
<text x="146" y="28" text-anchor="end" font-size="13" class="t-acc">A</text>
<text x="258" y="122" font-size="13" class="t-acc">B</text>
<text x="480" y="200" font-size="13" class="t-acc">C</text>
<text x="262" y="192" text-anchor="end" font-size="13" class="t-acc">D</text>
<text x="215" y="70" font-size="12" class="t-red">1: isothermal expansion at T_h, absorbs q_h</text>
<text x="350" y="160" font-size="12" class="t-purple">2: adiabatic expansion</text>
<text x="350" y="222" font-size="12" class="t-blue">3: isothermal compression at T_c, rejects q_c</text>
<text x="70" y="150" font-size="12" class="t-green">4: adiabatic</text>
<text x="70" y="166" font-size="12" class="t-green">compression</text>
<text x="265" y="160" font-size="11" class="t-acc">net work</text>
</svg>
<div class="tw"><table>
<tr><th>Step</th><th>Process</th><th>q</th><th>w (on gas)</th><th>$\Delta U$</th></tr>
<tr><td class="r">1: A→B</td><td>isothermal expansion at $T_h$</td><td>$q_h = nRT_h\ln\frac{V_B}{V_A}$</td><td>$-nRT_h\ln\frac{V_B}{V_A}$</td><td>0</td></tr>
<tr><td class="p">2: B→C</td><td>adiabatic expansion</td><td>0</td><td>$nC_{v,m}(T_c - T_h)$</td><td>$nC_{v,m}(T_c - T_h)$</td></tr>
<tr><td class="b">3: C→D</td><td>isothermal compression at $T_c$</td><td>$q_c = nRT_c\ln\frac{V_D}{V_C}$ (−)</td><td>$-nRT_c\ln\frac{V_D}{V_C}$ (+)</td><td>0</td></tr>
<tr><td class="g">4: D→A</td><td>adiabatic compression</td><td>0</td><td>$nC_{v,m}(T_h - T_c)$</td><td>$nC_{v,m}(T_h - T_c)$</td></tr>
</table></div>

<h3>Derivation of the efficiency (click through)</h3>
<div class="steps">
<div class="st">Step 1. The adiabatic works $w_2 = nC_{v,m}(T_c - T_h)$ and $w_4 = nC_{v,m}(T_h - T_c)$ cancel. For the whole cycle $\Delta U = 0$, so the net work done by the engine is $-w = q_h + q_c$.</div>
<div class="st">Step 2. From the two adiabats: $T_hV_B^{\gamma-1} = T_cV_C^{\gamma-1}$ and $T_hV_A^{\gamma-1} = T_cV_D^{\gamma-1}$. Dividing: $\frac{V_B}{V_A} = \frac{V_C}{V_D}$.</div>
<div class="st">Step 3. So $q_c = nRT_c\ln\frac{V_D}{V_C} = -nRT_c\ln\frac{V_B}{V_A}$, and the net work $= nR(T_h - T_c)\ln\frac{V_B}{V_A}$.</div>
<div class="st">Step 4. Efficiency $\eta = \frac{\text{work out}}{\text{heat in}} = \frac{nR(T_h - T_c)\ln(V_B/V_A)}{nRT_h\ln(V_B/V_A)} = \frac{T_h - T_c}{T_h} = 1 - \frac{T_c}{T_h}$.</div>
<div class="st">Step 5. Also $\frac{q_c}{q_h} = -\frac{T_c}{T_h}$, i.e. $\frac{q_h}{T_h} + \frac{q_c}{T_c} = 0$: $\oint \delta q_{rev}/T = 0$, so entropy is a state function.</div>
</div>
<div class="box formula"><p class="t">Carnot efficiency</p>
<p>$$\eta = \frac{-w}{q_h} = \frac{q_h - |q_c|}{q_h} = \frac{T_h - T_c}{T_h} = 1 - \frac{T_c}{T_h}$$</p>
<p>Temperatures in <b>kelvin</b>. $\eta &lt; 1$ always, because $T_c &gt; 0$ K (this is the Kelvin-Planck statement in numbers). Net work $= nR(T_h - T_c)\ln(V_B/V_A)$, so it grows with the temperature gap.</p>
<p>Refrigerator (Carnot cycle run backwards): coefficient of performance $\text{COP} = \dfrac{T_c}{T_h - T_c}$.</p>
</div>
<svg viewBox="0 0 520 220" class="fig" role="img" aria-label="Carnot cycle on a T-S diagram is a rectangle; its area is the net work">
<rect x="150" y="50" width="240" height="110" class="f-acc" stroke="none"/>
<line x1="70" y1="190" x2="500" y2="190" stroke="currentColor" stroke-width="1.5"/>
<line x1="70" y1="190" x2="70" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="495" y="208" text-anchor="end" font-size="12" fill="currentColor">S</text>
<text x="60" y="22" text-anchor="end" font-size="12" fill="currentColor">T</text>
<line x1="150" y1="50" x2="390" y2="50" class="s-red" stroke-width="3"/>
<line x1="390" y1="50" x2="390" y2="160" class="s-purple" stroke-width="3"/>
<line x1="390" y1="160" x2="150" y2="160" class="s-blue" stroke-width="3"/>
<line x1="150" y1="160" x2="150" y2="50" class="s-green" stroke-width="3"/>
<text x="62" y="54" text-anchor="end" font-size="12" class="t-red">T_h</text>
<text x="62" y="164" text-anchor="end" font-size="12" class="t-blue">T_c</text>
<text x="270" y="42" text-anchor="middle" font-size="12" class="t-red">A→B: q_h = T_h ΔS</text>
<text x="270" y="178" text-anchor="middle" font-size="12" class="t-blue">C→D: |q_c| = T_c ΔS</text>
<text x="398" y="110" font-size="12" class="t-purple">B→C (ΔS = 0)</text>
<text x="142" y="110" text-anchor="end" font-size="12" class="t-green">D→A (ΔS = 0)</text>
<text x="270" y="110" text-anchor="middle" font-size="13" class="t-acc">area = net work</text>
<text x="270" y="128" text-anchor="middle" font-size="12" class="t-acc">= (T_h − T_c) ΔS</text>
</svg>
<div class="box def"><p class="t">Carnot theorem</p>
<p>(1) No engine working between the same two temperatures is more efficient than a reversible (Carnot) engine. (2) All reversible engines between them have the same efficiency, whatever the working substance.</p>
<p><b>Proof of (2)</b> (asked in CAT-1 G1): suppose reversible engine R$_1$ were more efficient than reversible engine R$_2$ between the same reservoirs. Run R$_2$ backwards as a refrigerator, driven by R$_1$. Both take the same $q_h$; R$_1$ gives more work than R$_2$ needs, so the pair delivers net work while drawing heat only from the cold reservoir. That is a 100 % conversion of heat from one reservoir into work, which the Kelvin-Planck statement forbids. Swapping the roles gives the same contradiction, so $\eta_1 = \eta_2 = 1 - T_c/T_h$.</p></div>
<div class="cards">
<div class="card2 green"><b>To raise η</b>Raise $T_h$ (hotter steam, higher compression), lower $T_c$ (better cooling, colder sink), and reduce friction and other irreversibilities so the real engine approaches the Carnot limit.</div>
<div class="card2 red"><b>Why never 100 %</b>$\eta = 1$ needs $T_c = 0$ K (or $T_h \to \infty$). The third law says 0 K cannot be reached, so some heat must always be rejected.</div>
<div class="card2 blue"><b>Significance</b>Sets the maximum efficiency of any heat engine; shows efficiency depends only on reservoir temperatures; defines the thermodynamic (Kelvin) temperature scale; leads to entropy.</div>
</div>

<div class="tool"><p class="tt">Carnot calculator <span>temperatures in K or °C</span></p>
<div class="row"><label>T hot <input data-x="th" type="number" value="500" step="any"></label>
<label>T cold <input data-x="tc" type="number" value="300" step="any"></label>
<label>Unit <select data-x="u"><option value="K">K</option><option value="C">°C</option></select></label></div>
<div class="row"><label>Heat absorbed q_h (J, optional) <input data-x="qh" type="number" value="1000" step="any"></label>
<button class="btn" data-x="go">Calculate</button></div>
<div class="out" data-x="out">Enter the two reservoir temperatures.</div>
</div>

<h2>5. Worked examples: Carnot engines</h2>
<div class="wex"><p class="lab">Worked example 1 (CAT-1 D1 2025-26, Q3b)</p>
<p class="q">A Carnot engine operates between a high-temperature reservoir at 500 K and a low-temperature reservoir at 300 K. Calculate the maximum efficiency and the work done if the engine absorbs 600 J of heat from the hot reservoir.</p>
<p class="sol">Solution</p>
<ol><li>$\eta = 1 - \frac{300}{500} = 0.400$ (40.0 %).</li>
<li>Work $= \eta q_h = 0.400 \times 600 = 240$ J.</li>
<li>Heat rejected $= 600 - 240 = 360$ J. Check: $q_h/T_h = 1.20$ J/K $= |q_c|/T_c = 360/300$.</li></ol>
<p class="ans">Answer: 40.0 %, 240 J of work, 360 J rejected to the sink.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides, 2nd-law Example 1)</p>
<p class="q">A steam turbine takes in steam at 300 °C and exhausts it at 20 °C. What is its theoretical (Carnot) efficiency?</p>
<p class="sol">Solution</p>
<ol><li>$T_h = 573$ K, $T_c = 293$ K (from $T_c = (1 - \eta)T_h$, i.e. $\eta = 1 - T_c/T_h$).</li>
<li>$\eta = 1 - 293/573 = 0.489$.</li></ol>
<p class="ans">Answer: 48.9 %. Real turbines do worse because of friction and because they do not run reversibly.</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides, 2nd-law Example 2)</p>
<p class="q">Calculate the maximum efficiency of a heat engine operating between 100 °C and 25 °C.</p>
<p class="sol">Solution</p>
<ol><li>$T_h = 373$ K, $T_c = 298$ K.</li>
<li>$\eta = 1 - 298/373 = 0.201$.</li></ol>
<p class="ans">Answer: 20.1 %.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>In the copy of your slides, the line "= 48.9 %" sits under Example 2. That is Example 1's answer (573 K and 293 K). For 100 °C and 25 °C the efficiency is $1 - 298/373 = 0.201$, i.e. 20.1 %.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides, 2nd-law Example 3)</p>
<p class="q">Heat supplied to a Carnot engine is 1897.8 kJ. How much useful work can be done by the engine, which works between 0 °C and 100 °C?</p>
<p class="sol">Solution</p>
<ol><li>$\eta = 1 - \frac{273.15}{373.15} = \frac{100}{373.15} = 0.2680$.</li>
<li>$w = \eta q_h = 0.2680 \times 1897.8 = 508.6$ kJ.</li></ol>
<p class="ans">Answer: about 508.6 kJ (508.8 kJ if you use 273 and 373 K).</p></div>

<div class="wex"><p class="lab">Worked example 5 (CAT-1 D1 2026-27, Q3a)</p>
<p class="q">Compute the maximum work done in a Carnot engine that absorbs $2 \times 10^6$ J of heat and operates between 90 °C and 10 °C.</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. Convert: $T_h = 363.15$ K, $T_c = 283.15$ K.</div>
<div class="st">Step 2. $\eta = 1 - \frac{283.15}{363.15} = \frac{80}{363.15} = 0.2203$.</div>
<div class="st">Step 3. $w_{max} = \eta q_h = 0.2203 \times 2 \times 10^6 = 4.41 \times 10^5$ J.</div>
<div class="st">Step 4. Heat rejected $= 2 \times 10^6 - 4.41 \times 10^5 = 1.56 \times 10^6$ J.</div>
</div>
<p class="ans">Answer: maximum work = $4.41 \times 10^5$ J (441 kJ), efficiency 22.0 %.</p></div>

<div class="wex"><p class="lab">Worked example 6 (CAT-1 B2 2026-27, Q3b)</p>
<p class="q">A Carnot engine absorbs 800 J of heat from the source and rejects 500 J to the sink. Calculate the efficiency and the work done.</p>
<p class="sol">Solution</p>
<ol><li>Work $= q_h - |q_c| = 800 - 500 = 300$ J.</li>
<li>$\eta = 300/800 = 0.375$ (37.5 %).</li>
<li>Bonus: $T_c/T_h = |q_c|/q_h = 0.625$, e.g. source 400 K with sink 250 K.</li></ol>
<p class="ans">Answer: $\eta$ = 37.5 %, work = 300 J.</p></div>

<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">A reversible engine has an efficiency of 30 % with its sink at 27 °C. By how much must the source temperature be raised to make the efficiency 40 %, with the same sink?</p>
<p class="sol">Solution</p>
<ol><li>$T_c = 27 + 273 = 300$ K.</li>
<li>$0.30 = 1 - \frac{300}{T_h} \Rightarrow T_h = \frac{300}{0.70} = 428.6$ K.</li>
<li>$0.40 = 1 - \frac{300}{T_h'} \Rightarrow T_h' = \frac{300}{0.60} = 500.0$ K.</li>
<li>Increase $= 500.0 - 428.6 = 71.4$ K.</li></ol>
<p class="ans">Answer: raise the source by 71.4 K (from 428.6 K to 500 K).</p></div>

<h2>6. Worked examples: entropy</h2>
<div class="wex"><p class="lab">Worked example 8 (from your class slides, 2nd-law Example 4)</p>
<p class="q">5 mol of an ideal gas expands reversibly from 8 dm$^3$ to 80 dm$^3$ at 27 °C. Calculate the change in entropy.</p>
<p class="sol">Solution</p>
<ol><li>Isothermal: $\Delta S = nR\ln\frac{V_2}{V_1} = (5)(8.314)\ln 10$.</li>
<li>$= 41.57 \times 2.3026 = 95.7$ J K$^{-1}$ (T is not needed).</li></ol>
<p class="ans">Answer: $\Delta S = +95.7$ J K$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 9 (from your class slides, 2nd-law Example 5; also CAT-1 G1 2025-26 Q3b)</p>
<p class="q">(a) Calculate the entropy change when 1 mol of helium (ideal, $C_v = \tfrac32R$) is heated from 298 K to 1000 K at constant pressure. (b) Same for 1 mol of a monatomic ideal gas heated from 400 K to 1000 K at constant pressure.</p>
<p class="sol">Solution</p>
<ol><li>Constant P needs $C_{p,m} = C_{v,m} + R = \tfrac52R = 20.785$ J mol$^{-1}$ K$^{-1}$.</li>
<li>(a) $\Delta S = 20.785\ln\frac{1000}{298} = 20.785 \times 1.2107 = 25.2$ J K$^{-1}$.</li>
<li>(b) $\Delta S = 20.785\ln\frac{1000}{400} = 20.785 \times 0.9163 = 19.0$ J K$^{-1}$.</li></ol>
<p class="ans">Answer: (a) +25.2 J K$^{-1}$, (b) +19.0 J K$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 10 (from your class slides, 2nd-law Example 6)</p>
<p class="q">1 mol of an ideal gas expands reversibly from 10 dm$^3$ and 298 K to 20 dm$^3$ and 250 K. Assuming $C_v = \tfrac32R$, calculate the entropy change.</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. Both T and V change, so use $\Delta S = nC_{v,m}\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1}$.</div>
<div class="st">Step 2. Temperature term: $12.471\ln\frac{250}{298} = 12.471 \times (-0.1756) = -2.19$ J K$^{-1}$.</div>
<div class="st">Step 3. Volume term: $8.314\ln 2 = 5.76$ J K$^{-1}$.</div>
<div class="st">Step 4. Total: $\Delta S = -2.19 + 5.76 = +3.57$ J K$^{-1}$.</div>
</div>
<p class="ans">Answer: $\Delta S = +3.57$ J K$^{-1}$ (cooling lowers S, expansion raises it more).</p></div>

<div class="wex"><p class="lab">Worked example 11 (CAT-1 D2 2025-26, Q3b)</p>
<p class="q">An ideal gas (1 mol) undergoes a reversible expansion from 25 dm$^3$ at 250 K to 40 dm$^3$ at 350 K. Given $C_v = 1.5R$, calculate the total entropy change.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta S = 1.5R\ln\frac{350}{250} + R\ln\frac{40}{25}$.</li>
<li>$= 12.471 \times 0.3365 + 8.314 \times 0.4700 = 4.20 + 3.91$.</li></ol>
<p class="ans">Answer: $\Delta S = +8.10$ J K$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 12 (CAT-1 B1 2026-27, Q3b)</p>
<p class="q">The initial temperature and pressure of 1 mol of an ideal gas ($C_v$ = 5 cal mol$^{-1}$ K$^{-1}$) are 27 °C and 1 atm. The pressure is increased reversibly to 7 atm and the temperature to 90 °C. Calculate the entropy change.</p>
<p class="sol">Solution</p>
<ol><li>P and T change, so use $\Delta S = nC_{p,m}\ln\frac{T_2}{T_1} - nR\ln\frac{P_2}{P_1}$ with $C_p = C_v + R = 5 + 1.987 = 6.987$ cal mol$^{-1}$ K$^{-1}$.</li>
<li>Temperature term: $6.987\ln\frac{363.15}{300.15} = 6.987 \times 0.1905 = 1.331$ cal K$^{-1}$.</li>
<li>Pressure term: $1.987\ln 7 = 1.987 \times 1.9459 = 3.867$ cal K$^{-1}$.</li>
<li>$\Delta S = 1.331 - 3.867 = -2.535$ cal K$^{-1}$ $= -10.6$ J K$^{-1}$.</li></ol>
<p class="ans">Answer: $\Delta S \approx -2.54$ cal K$^{-1}$ ($-10.6$ J K$^{-1}$). Negative: the 7-fold compression outweighs the heating.</p></div>

<div class="wex"><p class="lab">Worked example 13 (from your slides' CAT-1 model question 1a)</p>
<p class="q">Compute the entropy change when 108 g of water evaporates at 100 °C ($\Delta H_{vap}$ = 40.63 kJ mol$^{-1}$).</p>
<p class="sol">Solution</p>
<ol><li>n = 108/18 = 6.00 mol.</li>
<li>$\Delta S = \frac{n\Delta H_{vap}}{T_b} = \frac{6 \times 40\,630}{373.15} = 653.3$ J K$^{-1}$.</li></ol>
<p class="ans">Answer: +653 J K$^{-1}$ (108.9 J K$^{-1}$ per mole).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: 5 mol of ideal gas heated from 350 K to 800 K at constant pressure, $C_v = \tfrac32R$ (CAT-1 G2 2025-26, Q3b)</button><div hidden><p>$C_{p,m} = \tfrac52R$. $\Delta S = (5)(20.785)\ln\frac{800}{350} = 103.9 \times 0.8267 = +85.9$ J K$^{-1}$. Using $C_v$ here (answer 51.5 J K$^{-1}$) is the common error.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: is the reaction 2H₂(g) + O₂(g) → 2H₂O(l) favoured by entropy? S° (J/K/mol): H₂ 131.0, O₂ 205.0, H₂O(l) 69.9 (slides solved problem 1)</button><div hidden><p>$\Delta S^\circ = 2(69.9) - [2(131.0) + 205.0] = 139.8 - 467.0 = -327.2$ J K$^{-1}$. Strongly negative (three gas molecules become two liquid molecules), so entropy opposes it. It still happens because it is highly exothermic: $\Delta S_{surr} = -\Delta H/T$ is large and positive (see the next lesson).</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using °C in $1 - T_c/T_h$. Always convert to kelvin first.</li>
<li>Writing $\Delta S = q/T$ for an irreversible path. Entropy must be computed along a <b>reversible</b> path between the same states.</li>
<li>Thinking a spontaneous process must have $\Delta S_{sys} &gt; 0$. It is $\Delta S_{univ}$ that must be positive.</li>
<li>Forgetting that in a Carnot cycle the two adiabatic works cancel.</li>
<li>Giving 100 % efficiency as possible "if friction is removed". Even an ideal engine is limited by $T_c/T_h$.</li>
<li>Using $C_v$ for heating at constant pressure. Constant P needs $C_p = C_v + R$.</li>
<li>Getting the sign of the pressure term backwards: compression ($P_2 &gt; P_1$) lowers S.</li>
</ul></div>

<div class="box exam"><p class="t">Asked in every CAT-1 paper you uploaded</p>
<p>Carnot cycle (10 marks): B1 2026-27 Q2, D1 2026-27 Q1, G1 2025-26 Q1, G2 2025-26 Q2, D1 2025-26 Q2, D2 2025-26 Q2; FAT F1 Q8a and FAT G1 Q1. Carnot numericals: D1 2025-26 Q3b, D1 2026-27 Q3a, B2 2026-27 Q3b. Entropy numericals: B1 2026-27 Q3b, G1 and G2 2025-26 Q3b, D2 2025-26 Q3b.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Kelvin-Planck statement</div><div class="bk">No cyclic engine can take heat from one reservoir and convert it completely into work.</div></div>
<div class="flip"><div class="fr">Clausius statement</div><div class="bk">Heat cannot flow by itself from a colder to a hotter body.</div></div>
<div class="flip"><div class="fr">Carnot efficiency</div><div class="bk">$\eta = 1 - T_c/T_h$ (kelvin).</div></div>
<div class="flip"><div class="fr">Four Carnot strokes</div><div class="bk">Isothermal expansion at $T_h$, adiabatic expansion, isothermal compression at $T_c$, adiabatic compression.</div></div>
<div class="flip"><div class="fr">Condition for 100 % efficiency</div><div class="bk">$T_c = 0$ K, which is unattainable (third law).</div></div>
<div class="flip"><div class="fr">$\Delta S$ for an isothermal ideal gas expansion</div><div class="bk">$nR\ln(V_2/V_1)$.</div></div>
<div class="flip"><div class="fr">$\Delta S$ of a phase change</div><div class="bk">$\Delta H_{trans}/T_{trans}$.</div></div>
<div class="flip"><div class="fr">$\Delta S_{univ}$ for a reversible process</div><div class="bk">Zero; for an irreversible process it is positive.</div></div>
</div>
`,
  quiz: [
    {q: 'A Carnot engine works between 400 K and 300 K. Its efficiency is', o: ['25 %', '33 %', '75 %', '100 %'], a: 0, w: 'η = 1 − 300/400 = 0.25. 75 % is T_c/T_h; 33 % divides by T_c instead of T_h.'},
    {q: 'Which statement is the Kelvin-Planck form of the second law?', o: ['Energy is conserved', 'No cyclic engine converts all heat from one reservoir into work', 'Entropy of a perfect crystal at 0 K is zero', 'Heat flows from hot to cold'], a: 1, w: 'Kelvin-Planck forbids a 100 % efficient heat engine. Energy conservation is the first law; the 0 K statement is the third law.'},
    {q: 'ΔS for a reversible adiabatic process is', o: ['positive', 'negative', 'zero', 'equal to ΔH/T'], a: 2, w: 'q_rev = 0, so ΔS = 0 (isentropic).'},
    {q: String.raw`Entropy change when 1 mol of ideal gas doubles its volume isothermally:`, o: ['+5.76 J/K', '−5.76 J/K', '+8.31 J/K', '0'], a: 0, w: 'ΔS = R ln 2 = 8.314 × 0.6931 = 5.76 J/K. Expansion increases S, so it is positive.'},
    {q: 'In a Carnot cycle, heat is absorbed during', o: ['adiabatic expansion', 'isothermal expansion at T_h', 'isothermal compression at T_c', 'adiabatic compression'], a: 1, w: 'Step 1 (A→B) is the only step that takes heat in; step 3 rejects heat; the adiabatic steps exchange none.'},
    {q: 'For a spontaneous process, which must be true?', o: ['ΔS_sys > 0', 'ΔS_surr > 0', 'ΔS_univ > 0', 'ΔH < 0'], a: 2, w: 'The second law requires the total entropy of system plus surroundings to increase; either part alone can decrease.'},
    {q: 'The efficiency of a Carnot engine can be increased by', o: ['raising T_c', 'lowering T_h', 'lowering T_c', 'changing the working gas'], a: 2, w: 'η = 1 − T_c/T_h rises when T_c falls or T_h rises; by Carnot\'s theorem the working substance does not matter.'},
    {q: 'Maximum efficiency of an engine between 100 °C and 25 °C is', o: ['75 %', '48.9 %', '20.1 %', '25 %'], a: 2, w: 'η = 1 − 298/373 = 0.201. 75 % uses °C directly (1 − 25/100); 48.9 % is the steam-turbine example.'},
    {q: 'A Carnot engine absorbs 800 J and rejects 500 J. Its efficiency is', o: ['62.5 %', '37.5 %', '60 %', '160 %'], a: 1, w: 'Work = 300 J; η = 300/800 = 0.375. 62.5 % is |q_c|/q_h.'},
    {q: String.raw`For heating n mol of ideal gas at constant pressure from $T_1$ to $T_2$, $\Delta S$ =`, o: [String.raw`$nC_{v,m}\ln(T_2/T_1)$`, String.raw`$nC_{p,m}\ln(T_2/T_1)$`, String.raw`$nR\ln(T_2/T_1)$`, String.raw`$nC_{p,m}(T_2 - T_1)/T_1$`], a: 1, w: String.raw`At constant P, $\delta q_{rev} = nC_{p,m}dT$; integrating dq/T gives the ln form. $C_v$ is for constant volume.`},
    {q: 'In the Carnot cycle, the works of the two adiabatic steps', o: ['add up to the net work', 'cancel each other', 'are both zero', 'equal q_h'], a: 1, w: 'w₂ = nCv(T_c − T_h) and w₄ = nCv(T_h − T_c) are equal and opposite.'},
    {q: 'On a T-S diagram the Carnot cycle is', o: ['a circle', 'a rectangle', 'a triangle', 'a hyperbola'], a: 1, w: 'Two isotherms (horizontal lines) and two isentropic adiabats (vertical lines) make a rectangle whose area is the net work.'},
    {q: 'Entropy of vaporisation of water at 100 °C (ΔH = 40.65 kJ/mol) is about', o: ['406.5 J/K/mol', '108.9 J/K/mol', '0.109 J/K/mol', '22.0 J/K/mol'], a: 1, w: 'ΔS = 40650/373.15 = 108.9 J/K/mol. 406.5 divides by 100 (°C); 0.109 forgets to convert kJ to J.'},
    {q: 'Spot the error: "Carnot efficiency can reach 100 % if we make the engine frictionless."', o: ['No error', 'Even a frictionless reversible engine has η = 1 − T_c/T_h < 1 since T_c > 0 K', 'Friction raises efficiency', 'Carnot engines have zero efficiency'], a: 1, w: 'The Carnot engine is already frictionless and reversible. η = 1 would need T_c = 0 K.'},
    {q: 'Which change has ΔS_sys < 0?', o: ['Ice melting', 'Gas expanding into vacuum', 'Water vapour condensing', 'Dissolving salt in water'], a: 2, w: 'Gas → liquid loses a great deal of freedom of motion, so S falls. The other three increase dispersal.'},
    {q: 'Between the same two temperatures, a reversible engine using steam and one using an ideal gas have', o: ['different efficiencies, steam higher', 'the same efficiency', 'different efficiencies, gas higher', 'zero efficiency'], a: 1, w: 'Carnot\'s theorem: all reversible engines between the same two reservoirs have η = 1 − T_c/T_h, independent of the working substance.'}
  ],
  exam: [
    {q: 'Describe the Carnot cycle with a P-V diagram and derive the expression for its efficiency and the work done in terms of the reservoir temperatures. (Asked in CAT-1 B1 2026-27, Q2; also D1 2025-26 Q2, D1 2026-27 Q1)', m: 10, ans: String.raw`<p>The Carnot engine uses n mol of ideal gas between a source at $T_h$ and a sink at $T_c$. All four steps are reversible (draw the P-V loop A→B→C→D with two isotherms and two steeper adiabats). (2 marks for the diagram)</p>
<p><b>Step 1 (A→B)</b> isothermal expansion at $T_h$: $\Delta U = 0$, $q_h = -w_1 = nRT_h\ln(V_B/V_A)$.</p>
<p><b>Step 2 (B→C)</b> adiabatic expansion: $q = 0$, $w_2 = nC_v(T_c - T_h)$.</p>
<p><b>Step 3 (C→D)</b> isothermal compression at $T_c$: $q_c = -w_3 = nRT_c\ln(V_D/V_C)$ (negative).</p>
<p><b>Step 4 (D→A)</b> adiabatic compression: $q = 0$, $w_4 = nC_v(T_h - T_c)$. (4 marks for the four steps)</p>
<p>$w_2 + w_4 = 0$. For the cycle $\Delta U = 0$, so the net work done by the gas $= q_h + q_c = nRT_h\ln\frac{V_B}{V_A} + nRT_c\ln\frac{V_D}{V_C}$.</p>
<p>Adiabats: $T_hV_B^{\gamma-1} = T_cV_C^{\gamma-1}$ and $T_hV_A^{\gamma-1} = T_cV_D^{\gamma-1}$, so $V_B/V_A = V_C/V_D$. Therefore net work $= nR(T_h - T_c)\ln(V_B/V_A)$.</p>
<p>$\eta = \dfrac{\text{net work}}{q_h} = \dfrac{nR(T_h - T_c)\ln(V_B/V_A)}{nRT_h\ln(V_B/V_A)} = \dfrac{T_h - T_c}{T_h} = 1 - \dfrac{T_c}{T_h}$. (4 marks for the derivation)</p>
<p>Since $T_c &gt; 0$, $\eta &lt; 1$; cent-percent efficiency would need $T_c = 0$ K. Also $q_h/T_h + q_c/T_c = 0$, showing that $\oint dq_{rev}/T = 0$, i.e. entropy is a state function.</p>`},
    {q: 'An engine operating between 127 °C and 27 °C absorbs 2000 J per cycle. What is the maximum work it can do? If the efficiency is to be 50 % with the same source, what must the sink temperature be?', m: 5, ans: String.raw`<p>$T_h = 400$ K, $T_c = 300$ K. $\eta_{max} = 1 - 300/400 = 0.250$.</p>
<p>Maximum work $= 0.250 \times 2000 = 500$ J (heat rejected 1500 J).</p>
<p>For $\eta = 0.50$: $T_c = T_h(1 - \eta) = 400 \times 0.50 = 200$ K $= -73$ °C.</p>`},
    {q: String.raw`Define entropy. Calculate the total entropy change when 18 g (1 mol) of ice at 0 °C is converted to steam at 100 °C. Data: $\Delta_{fus}H = 6.01$ kJ mol$^{-1}$, $\Delta_{vap}H = 40.65$ kJ mol$^{-1}$, $C_{p,m}$(water) = 75.3 J mol$^{-1}$ K$^{-1}$.`, m: 10, ans: String.raw`<p><b>Entropy</b> is a state function measuring the dispersal of energy (number of accessible microstates, $S = k\ln W$). Its change is defined by $dS = dq_{rev}/T$; unit J K$^{-1}$.</p>
<p><b>Step 1</b>, melting at 273.15 K: $\Delta S_1 = 6010/273.15 = 22.00$ J K$^{-1}$.</p>
<p><b>Step 2</b>, heating water 273.15 K → 373.15 K: $\Delta S_2 = 75.3\ln(373.15/273.15) = 75.3 \times 0.3120 = 23.49$ J K$^{-1}$.</p>
<p><b>Step 3</b>, boiling at 373.15 K: $\Delta S_3 = 40650/373.15 = 108.94$ J K$^{-1}$.</p>
<p>Total $\Delta S = 22.00 + 23.49 + 108.94 = 154.4$ J K$^{-1}$.</p>
<p>The largest term is vaporisation: going from liquid to gas gives the biggest increase in disorder.</p>`},
    {q: 'Explain in detail the four thermodynamic processes involved in a Carnot cycle with the help of a P-V diagram. Prove that all reversible heat engines operating between the same two temperatures have the same efficiency. Why can this efficiency never reach 100 %? (Asked in CAT-1 G1 2025-26, Q1; D2 2025-26, Q2)', m: 10, ans: String.raw`<p><b>Four processes</b> (4 marks): (1) A→B reversible isothermal expansion at $T_h$; the gas absorbs $q_h = nRT_h\ln(V_B/V_A)$ and does equal work. (2) B→C reversible adiabatic expansion; no heat, T falls from $T_h$ to $T_c$, work $nC_v(T_h - T_c)$ done by the gas. (3) C→D reversible isothermal compression at $T_c$; the gas rejects $|q_c| = nRT_c\ln(V_C/V_D)$. (4) D→A reversible adiabatic compression; T rises back to $T_h$. P-V diagram: closed loop of two isotherms and two steeper adiabats; enclosed area = net work.</p>
<p><b>Efficiency</b> (2 marks): $\eta = 1 - T_c/T_h$ (derivation as in the first question).</p>
<p><b>Proof</b> (3 marks): let two reversible engines R$_1$ and R$_2$ work between $T_h$ and $T_c$, and suppose $\eta_1 &gt; \eta_2$. Run R$_2$ backwards as a heat pump, driven by R$_1$, both exchanging the same $q_h$ with the source. R$_1$ produces $\eta_1 q_h$, R$_2$ needs only $\eta_2 q_h$, so a net work $(\eta_1 - \eta_2)q_h$ is left over. The source is unchanged overall, so this work comes from heat taken only from the sink: a single reservoir converting heat fully into work, which violates Kelvin-Planck. Hence $\eta_1 \le \eta_2$; swapping roles gives $\eta_2 \le \eta_1$, so $\eta_1 = \eta_2$: efficiency depends only on $T_h$ and $T_c$, not on the working substance.</p>
<p><b>Never 100 %</b> (1 mark): $\eta = 1$ needs $T_c = 0$ K, which the third law says is unattainable; some heat must always be rejected to the sink.</p>`},
    {q: 'A reversible heat engine operates between a hot source ($T_h$) and a heat sink ($T_c$). Explain how the total work output depends on the two temperatures, and how you would design a strategy to maximise its efficiency. (Asked in CAT-1 G2 2025-26, Q2; FAT F1 Q8a; FAT G1 Q1)', m: 10, ans: String.raw`<p><b>Work</b> (5 marks): over one cycle $\Delta U = 0$ and the adiabatic works cancel, so net work $W = q_h - |q_c| = nRT_h\ln\frac{V_B}{V_A} - nRT_c\ln\frac{V_B}{V_A} = nR(T_h - T_c)\ln\frac{V_B}{V_A}$. W is proportional to the temperature difference $T_h - T_c$ (for a given expansion ratio). Dividing by $q_h$: $\eta = 1 - T_c/T_h$. With equal temperatures no work is possible, which is why the maximum efficiency of any engine is limited by its reservoir temperatures.</p>
<p><b>Strategy</b> (5 marks): (1) raise $T_h$: higher combustion or steam temperature, superheated steam, better materials (ceramics, superalloys) to survive it; (2) lower $T_c$: efficient condensers, cooling towers, using cold water or ambient air as the sink; (3) make each step closer to reversible: reduce friction, avoid heat flow across large temperature gaps, slow, well-insulated adiabatic strokes; (4) recover waste heat (regeneration, combined cycles) so that less heat is rejected. Numerical illustration: 500 K / 300 K gives 40 %; raising $T_h$ to 600 K gives 50 %; lowering $T_c$ to 250 K with 500 K gives 50 %.</p>`},
    {q: '(a) A Carnot engine operates between 500 K and 300 K. Calculate the maximum efficiency and the work done if it absorbs 600 J from the hot reservoir. (CAT-1 D1 2025-26, Q3b) (b) Compute the maximum work done by a Carnot engine that absorbs 2 × 10⁶ J of heat and operates between 90 °C and 10 °C. (CAT-1 D1 2026-27, Q3a) (c) A Carnot engine absorbs 800 J of heat from the source and rejects 500 J to the sink. Calculate the efficiency and work done. (CAT-1 B2 2026-27, Q3b)', m: 10, ans: String.raw`<p>(a) $\eta = 1 - 300/500 = 0.40$; $W = 0.40 \times 600 = 240$ J; rejected 360 J. (3 marks)</p>
<p>(b) $T_h = 363.15$ K, $T_c = 283.15$ K; $\eta = 80/363.15 = 0.2203$; $W_{max} = 0.2203 \times 2 \times 10^6 = 4.41 \times 10^5$ J. (4 marks)</p>
<p>(c) $W = 800 - 500 = 300$ J; $\eta = 300/800 = 37.5$ %. (3 marks)</p>`},
    {q: '(a) The initial temperature and pressure of one mole of an ideal gas ($C_v$ = 5 cal/mol·K) are 27 °C and 1 atm. Pressure is increased reversibly to 7 atm and temperature to 90 °C. Calculate the entropy change. (CAT-1 B1 2026-27, Q3b) (b) One mole of an ideal gas expands reversibly from 25 dm³ at 250 K to 40 dm³ at 350 K, $C_v$ = 1.5R. Calculate ΔS. (CAT-1 D2 2025-26, Q3b) (c) Calculate ΔS for heating 5 mol of ideal gas from 350 K to 800 K at constant pressure, $C_v$ = 3/2 R. (CAT-1 G2 2025-26, Q3b)', m: 10, ans: String.raw`<p>(a) $C_p = C_v + R = 6.987$ cal; $\Delta S = C_p\ln\frac{T_2}{T_1} - R\ln\frac{P_2}{P_1} = 6.987\ln\frac{363.15}{300.15} - 1.987\ln 7 = 1.331 - 3.867 = -2.54$ cal K$^{-1}$ $= -10.6$ J K$^{-1}$. (4 marks)</p>
<p>(b) $\Delta S = C_v\ln\frac{T_2}{T_1} + R\ln\frac{V_2}{V_1} = 12.471\ln 1.4 + 8.314\ln 1.6 = 4.20 + 3.91 = +8.10$ J K$^{-1}$. (3 marks)</p>
<p>(c) $C_{p,m} = \tfrac52R = 20.785$; $\Delta S = 5 \times 20.785 \times \ln\frac{800}{350} = 103.9 \times 0.8267 = +85.9$ J K$^{-1}$. (3 marks)</p>`},
    {q: '(a) Discuss the entropy change in reversible and irreversible processes. (b) Comment on the statement "Entropy of the universe is always increasing". (c) Although water could be carried to the top of a hill, why can this not be called a natural process? Correlate with the laws of thermodynamics. (d) Do you believe the universe\'s entropy is decreasing as a result of our daily consumption of enormous quantities of energy? (CAT-1 model questions 2a, 3a, 5a, 6a on your slides)', m: 10, ans: String.raw`<p>(a) <b>Reversible</b>: system and surroundings stay in equilibrium; heat $q_{rev}$ leaves the surroundings at T and enters the system at T, so $\Delta S_{sys} = q_{rev}/T$ and $\Delta S_{surr} = -q_{rev}/T$: $\Delta S_{univ} = 0$. <b>Irreversible</b>: e.g. free expansion: $\Delta S_{sys} = nR\ln(V_2/V_1) &gt; 0$ but $\Delta S_{surr} = 0$, so $\Delta S_{univ} &gt; 0$. Clausius inequality: $dS \ge \delta q/T$. (3 marks)</p>
<p>(b) All natural (spontaneous) processes are irreversible, and each one creates entropy, while reversible processes only keep it constant. So the entropy of the universe (an isolated system) can only increase, tending to a maximum. (2 marks)</p>
<p>(c) Carrying water uphill obeys the first law (we supply work equal to the potential energy gained), but it does not happen by itself: it needs continuous outside work. A natural (spontaneous) process occurs on its own and increases $S_{univ}$; water flowing downhill and dissipating its energy as heat is natural, the reverse is not. (2.5 marks)</p>
<p>(d) No. Burning fuel and using electricity are irreversible: chemical energy becomes heat spread into the surroundings, which raises $S_{surr}$ by more than any local ordering we create (building, refrigerating, charging). So our energy use increases the entropy of the universe. (2.5 marks)</p>`}
  ],
  init: function (root) {
    function f(x) { if (!isFinite(x)) return '—'; var a = Math.abs(x); return (a !== 0 && (a < 1e-3 || a >= 1e6)) ? x.toExponential(3) : String(Number(x.toPrecision(4))); }
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    q('go').addEventListener('click', function () {
      var off = q('u').value === 'C' ? 273.15 : 0, th = parseFloat(q('th').value) + off, tc = parseFloat(q('tc').value) + off, qh = parseFloat(q('qh').value), out = q('out');
      if (!(th > 0 && tc > 0)) { out.textContent = 'Both temperatures must be above absolute zero.'; return; }
      if (!(th > tc)) { out.textContent = 'T hot must be greater than T cold.'; return; }
      var eta = 1 - tc / th, s = 'Th = ' + f(th) + ' K, Tc = ' + f(tc) + ' K | η = ' + f(eta) + ' (' + f(eta * 100) + ' %) | refrigerator COP = ' + f(tc / (th - tc));
      if (qh > 0) { s += ' | work = ' + f(eta * qh) + ' J, heat rejected = ' + f(qh * (1 - eta)) + ' J, q_h/T_h = ' + f(qh / th) + ' J/K'; }
      out.textContent = s;
    });
  }
});


COURSE.lessons.push({
  id: 'm1-5',
  mod: 1,
  title: 'Third law, free energy and the Gibbs-Helmholtz equation',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The third law fixes the zero of entropy, and the free energies G and A combine H, U and S into one number that tells you whether a change is spontaneous and how much useful work it can give. The Gibbs-Helmholtz equation links $\Delta G$ to its temperature dependence and is the bridge to cell EMF in Module 2.</p>

<h2>1. Third law of thermodynamics</h2>
<div class="box formula"><p class="t">Third law</p>
<p>The entropy of a perfectly crystalline pure substance is zero at absolute zero (0 K).</p>
<p>$$\lim_{T\to 0} S = 0 \qquad S_T = \int_0^T \frac{C_p}{T}\,dT \;(+\text{phase-change terms } \Delta H/T)$$</p>
</div>
<ul>
<li>At 0 K a perfect crystal has only one arrangement ($W = 1$), so by Boltzmann $S = k_B\ln 1 = 0$.</li>
<li>It lets us find <b>absolute entropies</b> $S^\circ$ (tabulated at 298 K), unlike U and H which have only changes.</li>
<li>Near 0 K, $C_p$ cannot be measured; the <b>Debye $T^3$ law</b> $C_p = aT^3$ is used, which gives $S = C_p/3$ at that low temperature.</li>
<li><b>Exceptions (residual entropy)</b>: CO, NO, N$_2$O and ice keep some disorder at 0 K (CO can sit as CO or OC in the lattice), so S(0 K) &gt; 0. Glasses are not crystals and also break the rule.</li>
<li>Consequence: absolute zero cannot be reached in a finite number of steps (so no Carnot engine can reach 100 %).</li>
</ul>
<svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Entropy of a substance against temperature: zero at 0 K, rising through solid, jumps at melting and boiling">
<line x1="60" y1="200" x2="540" y2="200" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="200" x2="60" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="535" y="218" text-anchor="end" font-size="12" fill="currentColor">T (K)</text>
<text x="52" y="22" text-anchor="end" font-size="12" fill="currentColor">S</text>
<path d="M60 200 Q200 198 339 166.5" fill="none" class="s-blue" stroke-width="3"/>
<line x1="339" y1="166.5" x2="339" y2="148.5" class="s-amber" stroke-width="3" stroke-dasharray="4 3"/>
<path d="M339 148.5 Q390 137 441 129.2" fill="none" class="s-teal" stroke-width="3"/>
<line x1="441" y1="129.2" x2="441" y2="40.1" class="s-red" stroke-width="3" stroke-dasharray="4 3"/>
<path d="M441 40.1 Q480 36 520 34" fill="none" class="s-purple" stroke-width="3"/>
<circle cx="60" cy="200" r="5" class="d-green"/>
<text x="70" y="190" font-size="12" class="t-green">S = 0 at 0 K (perfect crystal)</text>
<text x="230" y="176" font-size="12" class="t-blue">solid</text>
<text x="345" y="162" font-size="11" class="t-amber">melting: +ΔH_fus/T_m</text>
<text x="380" y="125" font-size="12" class="t-teal">liquid</text>
<text x="447" y="90" font-size="11" class="t-red">boiling:</text>
<text x="447" y="104" font-size="11" class="t-red">+ΔH_vap/T_b</text>
<text x="470" y="28" font-size="12" class="t-purple">gas</text>
<text x="339" y="214" text-anchor="middle" font-size="11" class="t-mute">T_m</text>
<text x="441" y="214" text-anchor="middle" font-size="11" class="t-mute">T_b</text>
</svg>
<p>Entropy of reaction: $\Delta_r S^\circ = \sum S^\circ(\text{products}) - \sum S^\circ(\text{reactants})$.</p>

<h2>2. Free energy functions</h2>
<div class="box def"><p class="t">Definitions</p>
<p>Gibbs free energy: $G = H - TS$. At constant T: $\Delta G = \Delta H - T\Delta S$.</p>
<p>Helmholtz free energy (work function): $A = U - TS$. At constant T: $\Delta A = \Delta U - T\Delta S$.</p>
<p>$-\Delta A = w_{max}$ (total maximum work, constant T). $-\Delta G = w_{max,\,non\text{-}PV}$ (maximum useful, non-expansion work such as electrical work, constant T and P).</p>
</div>
<h3>Why $\Delta G &lt; 0$ means spontaneous (click through)</h3>
<div class="steps">
<div class="st">Step 1. Second law: a change is spontaneous if $\Delta S_{univ} = \Delta S_{sys} + \Delta S_{surr} &gt; 0$.</div>
<div class="st">Step 2. At constant T and P the heat given to the surroundings is $-\Delta H$, so $\Delta S_{surr} = -\Delta H/T$.</div>
<div class="st">Step 3. $\Delta S_{univ} = \Delta S - \frac{\Delta H}{T} = -\frac{\Delta H - T\Delta S}{T} = -\frac{\Delta G}{T}$.</div>
<div class="st">Step 4. Since T &gt; 0: $\Delta S_{univ} &gt; 0 \iff \Delta G &lt; 0$. G lets us judge spontaneity from the system alone.</div>
</div>
<div class="tw"><table>
<tr><th>Condition</th><th>Spontaneous if</th><th>Equilibrium</th></tr>
<tr><td>Isolated system</td><td class="g">$\Delta S &gt; 0$</td><td>$\Delta S = 0$ (S maximum)</td></tr>
<tr><td>Constant T and V</td><td class="g">$\Delta A &lt; 0$</td><td>$\Delta A = 0$</td></tr>
<tr><td>Constant T and P</td><td class="g">$\Delta G &lt; 0$</td><td>$\Delta G = 0$</td></tr>
</table></div>
<div class="tw"><table>
<tr><th>$\Delta G$ (constant T, P)</th><th>Meaning</th></tr>
<tr><td class="g">$&lt; 0$</td><td>Spontaneous (feasible)</td></tr>
<tr><td class="y">$= 0$</td><td>At equilibrium (e.g. ice and water at 0 °C, 1 atm)</td></tr>
<tr><td class="r">$&gt; 0$</td><td>Non-spontaneous; reverse is spontaneous</td></tr>
</table></div>
<svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Four sign combinations of delta H and delta S as quadrants">
<rect x="80" y="20" width="200" height="90" class="s-green f-green" stroke-width="1.5"/>
<rect x="280" y="20" width="200" height="90" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="80" y="110" width="200" height="90" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="280" y="110" width="200" height="90" class="s-red f-red" stroke-width="1.5"/>
<line x1="60" y1="110" x2="500" y2="110" stroke="currentColor" stroke-width="2"/>
<line x1="280" y1="10" x2="280" y2="215" stroke="currentColor" stroke-width="2"/>
<text x="505" y="114" font-size="12" fill="currentColor">ΔH</text>
<text x="286" y="222" font-size="12" fill="currentColor">ΔS</text>
<text x="180" y="50" text-anchor="middle" font-size="12" class="t-green">ΔH &lt; 0, ΔS &gt; 0</text>
<text x="180" y="70" text-anchor="middle" font-size="13" class="t-green">always spontaneous</text>
<text x="180" y="88" text-anchor="middle" font-size="11" class="t-green">combustion</text>
<text x="380" y="50" text-anchor="middle" font-size="12" class="t-amber">ΔH &gt; 0, ΔS &gt; 0</text>
<text x="380" y="70" text-anchor="middle" font-size="13" class="t-amber">spontaneous at high T</text>
<text x="380" y="88" text-anchor="middle" font-size="11" class="t-amber">T &gt; ΔH/ΔS; melting, CaCO₃</text>
<text x="180" y="140" text-anchor="middle" font-size="12" class="t-blue">ΔH &lt; 0, ΔS &lt; 0</text>
<text x="180" y="160" text-anchor="middle" font-size="13" class="t-blue">spontaneous at low T</text>
<text x="180" y="178" text-anchor="middle" font-size="11" class="t-blue">T &lt; ΔH/ΔS; NH₃, adsorption</text>
<text x="380" y="140" text-anchor="middle" font-size="12" class="t-red">ΔH &gt; 0, ΔS &lt; 0</text>
<text x="380" y="160" text-anchor="middle" font-size="13" class="t-red">never spontaneous</text>
<text x="380" y="178" text-anchor="middle" font-size="11" class="t-red">3O₂ → 2O₃</text>
</svg>
<p>The crossover (equilibrium) temperature is where $\Delta G = 0$: $T^* = \Delta H/\Delta S$. Plotting $\Delta G = \Delta H - T\Delta S$ against T gives a straight line with intercept $\Delta H$ and slope $-\Delta S$:</p>
<svg viewBox="0 0 560 240" class="fig" role="img" aria-label="Delta G against temperature for four reactions: straight lines with intercept delta H and slope minus delta S">
<rect x="60" y="110" width="480" height="100" class="f-green" stroke="none"/>
<rect x="60" y="10" width="480" height="100" class="f-red" stroke="none"/>
<line x1="60" y1="110" x2="540" y2="110" stroke="currentColor" stroke-width="2"/>
<line x1="60" y1="215" x2="60" y2="8" stroke="currentColor" stroke-width="1.5"/>
<text x="535" y="104" text-anchor="end" font-size="12" fill="currentColor">T</text>
<text x="66" y="22" font-size="12" fill="currentColor">ΔG</text>
<text x="66" y="38" font-size="11" class="t-red">non-spontaneous</text>
<text x="66" y="205" font-size="11" class="t-green">spontaneous</text>
<line x1="60" y1="143.3" x2="540" y2="210" class="s-green" stroke-width="2.5"/>
<line x1="60" y1="76.7" x2="540" y2="10" class="s-red" stroke-width="2.5"/>
<line x1="60" y1="176.7" x2="540" y2="43.3" class="s-blue" stroke-width="2.5"/>
<line x1="60" y1="70" x2="540" y2="170" class="s-amber" stroke-width="2.5"/>
<circle cx="300" cy="110" r="4" class="d-blue"/><circle cx="252" cy="110" r="4" class="d-amber"/>
<text x="300" y="126" font-size="11" class="t-blue">T* = ΔH/ΔS</text>
<text x="452" y="40" font-size="11" class="t-blue">ΔH−, ΔS−</text>
<text x="452" y="160" font-size="11" class="t-amber">ΔH+, ΔS+</text>
<text x="400" y="22" font-size="11" class="t-red">ΔH+, ΔS−</text>
<text x="400" y="200" font-size="11" class="t-green">ΔH−, ΔS+</text>
</svg>

<div class="tool"><p class="tt">Spontaneity checker <span>ΔG = ΔH − TΔS</span></p>
<div class="row"><label>ΔH (kJ/mol) <input data-x="h" type="number" value="25" step="any"></label>
<label>ΔS (J/K/mol) <input data-x="s" type="number" value="80" step="any"></label>
<label>T (K) <input data-x="t" type="number" value="298" step="any"></label>
<button class="btn" data-x="go">Check</button></div>
<div class="out" data-x="out">Enter ΔH in kJ, ΔS in J/K and T in kelvin.</div>
</div>

<h2>3. The Gibbs-Helmholtz equation</h2>
<h3>Derivation (click through)</h3>
<div class="steps">
<div class="st">Step 1. From $G = H - TS$: $dG = dH - TdS - SdT$.</div>
<div class="st">Step 2. With $H = U + PV$, $dH = dU + PdV + VdP$, and for a reversible change $dU = TdS - PdV$, so $dH = TdS + VdP$.</div>
<div class="st">Step 3. Hence $dG = VdP - SdT$. At constant P: $\left(\frac{\partial G}{\partial T}\right)_P = -S$, and for a change from state 1 to 2: $\left(\frac{\partial \Delta G}{\partial T}\right)_P = -\Delta S$.</div>
<div class="st">Step 4. Substitute $\Delta S = -(\partial\Delta G/\partial T)_P$ into $\Delta G = \Delta H - T\Delta S$: $\Delta G = \Delta H + T\left(\frac{\partial \Delta G}{\partial T}\right)_P$.</div>
<div class="st">Step 5. Dividing by $T^2$ and rearranging gives the other form: $\left[\frac{\partial(\Delta G/T)}{\partial T}\right]_P = -\frac{\Delta H}{T^2}$.</div>
</div>
<div class="box formula"><p class="t">Gibbs-Helmholtz equation</p>
<p>$$\Delta G = \Delta H + T\left(\frac{\partial \Delta G}{\partial T}\right)_P$$</p>
<p>Equivalent form: $\left[\dfrac{\partial(\Delta G/T)}{\partial T}\right]_P = -\dfrac{\Delta H}{T^2}$</p>
<p>Helmholtz version: $\Delta A = \Delta U + T\left(\dfrac{\partial \Delta A}{\partial T}\right)_V$</p>
</div>
<h3>Application to electrochemical cells</h3>
<p>For a reversible cell, $\Delta G = -nFE$ (Module 2). Substituting:</p>
<div class="box formula"><p class="t">Cell thermodynamics from EMF</p>
<p>$$\Delta G = -nFE \qquad \Delta S = nF\left(\frac{\partial E}{\partial T}\right)_P \qquad \Delta H = -nFE + nFT\left(\frac{\partial E}{\partial T}\right)_P$$</p>
<p>$(\partial E/\partial T)_P$ is the <b>temperature coefficient</b> of the EMF (V K$^{-1}$). Heat absorbed reversibly by the cell $q_{rev} = T\Delta S$.</p>
</div>
<p>If the temperature coefficient is zero, $\Delta H = \Delta G$ and all the reaction enthalpy becomes electrical energy. If it is negative, the cell releases some extra heat; if positive, it absorbs heat from the surroundings while working.</p>

<div class="box tip"><p class="t">Exam tip: adsorption and other "ordering" processes (CAT-1 G1 Q2)</p>
<p>Gas molecules sticking to a solid lose freedom, so $\Delta S &lt; 0$. Adsorption still happens because it is exothermic ($\Delta H &lt; 0$): $\Delta G = \Delta H - T\Delta S$ is negative as long as $|\Delta H| &gt; T|\Delta S|$, i.e. below $T^* = \Delta H/\Delta S$. That is why adsorption is favoured at low temperature and gases desorb on heating (used to regenerate charcoal and catalysts).</p></div>

<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (CAT-1 B2 2026-27, Q3a)</p>
<p class="q">Calculate the Gibbs free energy change for a reaction at 25 °C if $\Delta H = -120$ kJ mol$^{-1}$ and $\Delta S = -180$ J mol$^{-1}$ K$^{-1}$. State whether it is spontaneous.</p>
<p class="sol">Solution</p>
<ol><li>T = 298 K; $\Delta S = -0.180$ kJ mol$^{-1}$ K$^{-1}$.</li>
<li>$\Delta G = -120 - 298(-0.180) = -120 + 53.6 = -66.4$ kJ mol$^{-1}$.</li>
<li>Negative, so spontaneous at 25 °C. Both signs negative means it is enthalpy-driven and stops being spontaneous above $T^* = 120/0.180 = 667$ K.</li></ol>
<p class="ans">Answer: $\Delta G = -66.4$ kJ mol$^{-1}$; spontaneous (below 667 K).</p></div>

<div class="wex"><p class="lab">Worked example 2 (CAT-1 D2 2025-26, Q3a)</p>
<p class="q">For a reaction, $\Delta H = +25$ kJ mol$^{-1}$ and $\Delta S = +80$ J mol$^{-1}$ K$^{-1}$. Calculate $\Delta G$ at 298 K and at 500 K and comment on spontaneity.</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. 298 K: $\Delta G = 25 - 298(0.080) = 25 - 23.84 = +1.16$ kJ mol$^{-1}$: non-spontaneous.</div>
<div class="st">Step 2. 500 K: $\Delta G = 25 - 500(0.080) = 25 - 40 = -15.0$ kJ mol$^{-1}$: spontaneous.</div>
<div class="st">Step 3. Crossover: $T^* = 25\,000/80 = 312.5$ K. Both signs positive: entropy-driven, spontaneous only above 312.5 K, where $T\Delta S$ outweighs $\Delta H$.</div>
</div>
<p class="ans">Answer: +1.16 kJ (not spontaneous) at 298 K; −15.0 kJ (spontaneous) at 500 K.</p></div>

<div class="wex"><p class="lab">Worked example 3 (CAT-1 D1 2025-26 Q3a; CAT-1 D1 2026-27 Q3b)</p>
<p class="q">(a) $\Delta H = +40$ kJ mol$^{-1}$ and $\Delta S = +100$ J mol$^{-1}$ K$^{-1}$ at 298 K: is the reaction spontaneous? (b) Predict the spontaneity at 25 °C of a reaction with $\Delta S = 110$ J mol$^{-1}$ K$^{-1}$ and $\Delta H = 30$ kJ mol$^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $\Delta G = 40 - 298(0.100) = +10.2$ kJ mol$^{-1}$: not spontaneous; it becomes spontaneous above $40\,000/100 = 400$ K.</li>
<li>(b) $\Delta G = 30 - 298.15(0.110) = 30 - 32.80 = -2.80$ kJ mol$^{-1}$: spontaneous (just), since T is above $T^* = 30\,000/110 = 273$ K.</li></ol>
<p class="ans">Answer: (a) +10.2 kJ, non-spontaneous; (b) −2.8 kJ, spontaneous.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your slides, solved problem 2)</p>
<p class="q">What is $\Delta G$ for the melting of ice at −10 °C if $\Delta H = 6.01$ kJ mol$^{-1}$ and $\Delta S = 0.022$ kJ K$^{-1}$ mol$^{-1}$?</p>
<p class="sol">Solution</p>
<ol><li>T = −10 + 273 = 263 K.</li>
<li>$\Delta G = 6.01 - 263(0.022) = 6.01 - 5.786 = +0.224$ kJ mol$^{-1}$.</li></ol>
<p class="ans">Answer: $\Delta G = +0.22$ kJ mol$^{-1}$: ice does not melt at −10 °C. ($T^* = 6.01/0.022 = 273$ K, the melting point.)</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your slides' CAT-1 model question 4a)</p>
<p class="q">For N$_2$(g) + 3H$_2$(g) → 2NH$_3$(g), $\Delta H = -95.4$ kJ and $\Delta S = -198.3$ J K$^{-1}$. Find the temperature at which $\Delta G = 0$, and predict the nature of the reaction at this temperature and above it.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta G = 0$ at $T = \Delta H/\Delta S = (-95\,400)/(-198.3) = 481$ K.</li>
<li>At 481 K the reaction is at equilibrium.</li>
<li>Above 481 K, $-T\Delta S$ (positive) outweighs $\Delta H$, so $\Delta G &gt; 0$: non-spontaneous (ammonia decomposes). Below 481 K it is spontaneous.</li></ol>
<p class="ans">Answer: 481 K; equilibrium there, non-spontaneous above it.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your slides' CAT-1 model questions 13b and 16b)</p>
<p class="q">(a) A + B → C has $\Delta H = +32$ kJ mol$^{-1}$, $\Delta S = +480$ J K$^{-1}$ mol$^{-1}$. How can it be made spontaneous? (b) M + O$_2$ → MO$_2$ has $\Delta H = +27$ kJ mol$^{-1}$, $\Delta S = +360$ J K$^{-1}$ mol$^{-1}$. Find the maximum operating temperature of a metal component at which spontaneous oxidation is avoided.</p>
<p class="sol">Solution</p>
<ol><li>(a) Both positive: spontaneous only when $T &gt; \Delta H/\Delta S = 32\,000/480 = 66.7$ K. So keep the temperature above 66.7 K (any ordinary temperature works).</li>
<li>(b) Oxidation becomes spontaneous when $T\Delta S &gt; \Delta H$, i.e. $T &gt; 27\,000/360 = 75$ K. To avoid it, the component must stay at or below 75 K.</li></ol>
<p class="ans">Answer: (a) T &gt; 66.7 K; (b) maximum 75 K. (These are the slide data; real oxidations have $\Delta S &lt; 0$.)</p></div>

<div class="wex"><p class="lab">Worked example 7 (from your slides' CAT-1 model question 7b)</p>
<p class="q">$\Delta G$ for a process is −85.77 kJ at 25 °C and −83.68 kJ at 35 °C. Calculate $\Delta H$ at 30 °C.</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. $\left(\frac{\partial\Delta G}{\partial T}\right)_P \approx \frac{-83.68 - (-85.77)}{308 - 298} = \frac{2.09}{10} = +0.209$ kJ K$^{-1}$ (so $\Delta S = -0.209$ kJ K$^{-1}$).</div>
<div class="st">Step 2. At 30 °C (303 K), take the mean: $\Delta G_{303} = \frac{-85.77 - 83.68}{2} = -84.725$ kJ.</div>
<div class="st">Step 3. Gibbs-Helmholtz: $\Delta H = \Delta G - T\left(\frac{\partial\Delta G}{\partial T}\right)_P = -84.725 - 303.15 \times 0.209 = -84.725 - 63.36$.</div>
<div class="st">Step 4. $\Delta H = -148.1$ kJ.</div>
</div>
<p class="ans">Answer: $\Delta H \approx -148$ kJ (and $\Delta S \approx -209$ J K$^{-1}$).</p></div>

<div class="wex"><p class="lab">Worked example 8 (from your slides' CAT-1 model question 8b)</p>
<p class="q">$\Delta G$ for a reaction at 300 K is +16 kcal and $\Delta H$ is −10 kcal. Find $\Delta S$ and $\Delta G$ at 330 K.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta S = \frac{\Delta H - \Delta G}{T} = \frac{-10 - 16}{300} = -0.0867$ kcal K$^{-1}$ $= -86.7$ cal K$^{-1}$.</li>
<li>$\Delta G_{330} = \Delta H - T\Delta S = -10 - 330(-0.0867) = -10 + 28.6 = +18.6$ kcal.</li></ol>
<p class="ans">Answer: $\Delta S = -86.7$ cal K$^{-1}$ ($-363$ J K$^{-1}$); $\Delta G_{330} = +18.6$ kcal (even less favourable on heating).</p></div>

<div class="wex"><p class="lab">Worked example 9 (from your slides' CAT-1 model question 5b)</p>
<p class="q">Calculate $\Delta H$, $\Delta S$ and $\Delta G$ when 1 mol of water is vaporised at 100 °C and 1 atm. Latent heat of vaporisation = 540 cal g$^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta H = 540 \times 18 = 9720$ cal mol$^{-1}$ $= 40.67$ kJ mol$^{-1}$.</li>
<li>$\Delta S = \Delta H/T = 9720/373 = 26.06$ cal K$^{-1}$ mol$^{-1}$ $= 109.0$ J K$^{-1}$ mol$^{-1}$.</li>
<li>$\Delta G = \Delta H - T\Delta S = 0$: liquid and vapour are in equilibrium at the normal boiling point.</li></ol>
<p class="ans">Answer: $\Delta H$ = 40.67 kJ, $\Delta S$ = 109 J K$^{-1}$, $\Delta G$ = 0.</p></div>

<div class="wex"><p class="lab">Worked example 10</p>
<p class="q">For $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$, $\Delta H^\circ = -92.2$ kJ. $S^\circ$ (J mol$^{-1}$ K$^{-1}$): N$_2$ 191.6, H$_2$ 130.7, NH$_3$ 192.5. Find $\Delta S^\circ$, $\Delta G^\circ$ at 298 K and the temperature above which the reaction stops being spontaneous.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta S^\circ = 2(192.5) - [191.6 + 3(130.7)] = 385.0 - 583.7 = -198.7$ J K$^{-1}$.</li>
<li>$\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ = -92.2 - 298(-0.1987) = -92.2 + 59.2 = -33.0$ kJ.</li>
<li>Crossover where $\Delta G^\circ = 0$: $T = \Delta H^\circ/\Delta S^\circ = (-92200)/(-198.7) = 464$ K.</li></ol>
<p class="ans">Answer: $\Delta S^\circ = -198.7$ J K$^{-1}$, $\Delta G^\circ_{298} = -33.0$ kJ, spontaneous (under standard conditions) only below about 464 K.</p></div>

<div class="wex"><p class="lab">Worked example 11</p>
<p class="q">For CaCO$_3$(s) → CaO(s) + CO$_2$(g), $\Delta H^\circ = +178$ kJ and $\Delta S^\circ = +160$ J K$^{-1}$. Is it spontaneous at 298 K? Above what temperature does it become spontaneous?</p>
<p class="sol">Solution</p>
<ol><li>$\Delta G^\circ_{298} = 178 - 298(0.160) = 178 - 47.7 = +130.3$ kJ: not spontaneous.</li>
<li>$T = \Delta H^\circ/\Delta S^\circ = 178000/160 = 1112.5$ K.</li></ol>
<p class="ans">Answer: non-spontaneous at 298 K; spontaneous above about 1113 K (about 839 °C), which is why lime kilns run hot.</p></div>

<div class="wex"><p class="lab">Worked example 12 (cell)</p>
<p class="q">The EMF of a cell (n = 2) is 1.0181 V at 298 K and its temperature coefficient is $-4.0 \times 10^{-5}$ V K$^{-1}$. Calculate $\Delta G$, $\Delta S$ and $\Delta H$ of the cell reaction.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta G = -nFE = -(2)(96485)(1.0181) = -196\,463$ J $= -196.5$ kJ.</li>
<li>$\Delta S = nF(\partial E/\partial T)_P = (2)(96485)(-4.0 \times 10^{-5}) = -7.72$ J K$^{-1}$.</li>
<li>$\Delta H = \Delta G + T\Delta S = -196\,463 + 298(-7.72) = -196\,463 - 2300 = -198\,763$ J.</li></ol>
<p class="ans">Answer: $\Delta G = -196.5$ kJ, $\Delta S = -7.72$ J K$^{-1}$, $\Delta H = -198.8$ kJ.</p></div>

<div class="wex"><p class="lab">Worked example 13 (Gibbs-Helmholtz from two temperatures)</p>
<p class="q">For a reaction, $\Delta G = -100.0$ kJ at 300 K and $-98.0$ kJ at 310 K. Assuming $\Delta H$ and $\Delta S$ are constant, use the Gibbs-Helmholtz equation to find $\Delta H$ and $\Delta S$.</p>
<p class="sol">Solution</p>
<ol><li>$(\partial\Delta G/\partial T)_P \approx \frac{-98.0 - (-100.0)}{310 - 300} = +0.200$ kJ K$^{-1}$.</li>
<li>$\Delta S = -(\partial\Delta G/\partial T)_P = -0.200$ kJ K$^{-1}$ $= -200$ J K$^{-1}$.</li>
<li>$\Delta H = \Delta G - T(\partial\Delta G/\partial T)_P = -100.0 - 300(0.200) = -160$ kJ. Check at 310 K: $-98.0 - 310(0.200) = -160$ kJ.</li></ol>
<p class="ans">Answer: $\Delta H = -160$ kJ, $\Delta S = -200$ J K$^{-1}$.</p></div>

<details class="ans"><summary>Try yourself: Debye extrapolation</summary>
<p>A solid has $C_p = 0.45$ J mol$^{-1}$ K$^{-1}$ at 10 K. Using $C_p = aT^3$, find its entropy at 10 K.</p>
<p>$S = \int_0^{10} aT^2\,dT = aT^3/3 = C_p/3 = 0.15$ J mol$^{-1}$ K$^{-1}$.</p>
</details>
<div class="reveal"><button type="button" class="btn">Try it first: ΔH = +40 kJ/mol, ΔS = +120 J/mol·K. Spontaneous at 298 K? (question bank Q25)</button><div hidden><p>$\Delta G = 40 - 298(0.120) = +4.24$ kJ mol$^{-1}$: not spontaneous at 298 K. It becomes spontaneous above $40\,000/120 = 333$ K.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: justify "endothermic reactions are non-spontaneous at very low temperatures" (slides model Q14a)</button><div hidden><p>With $\Delta H &gt; 0$: $\Delta G = \Delta H - T\Delta S$. As $T \to 0$, $T\Delta S \to 0$, so $\Delta G \to \Delta H &gt; 0$: non-spontaneous, whatever the sign of $\Delta S$. Only if $\Delta S &gt; 0$ can a high enough T ($T &gt; \Delta H/\Delta S$) make $\Delta G$ negative.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Unit clash: $\Delta H$ in kJ, $\Delta S$ in J K$^{-1}$. Convert $\Delta S$ to kJ K$^{-1}$ before $T\Delta S$.</li>
<li>Using °C for T in $T\Delta S$.</li>
<li>Sign of the temperature coefficient: $\Delta S = +nF(\partial E/\partial T)$, so a negative coefficient gives negative $\Delta S$.</li>
<li>Saying $\Delta G &lt; 0$ means a reaction is fast. Thermodynamics says nothing about rate (diamond to graphite has $\Delta G &lt; 0$ but is extremely slow).</li>
<li>Saying the third law applies to all substances; glasses and solids with residual entropy are exceptions.</li>
<li>Confusing A (constant T, V; total work) with G (constant T, P; useful work).</li>
<li>Writing $T^* = \Delta S/\Delta H$. It is $\Delta H/\Delta S$ (units: J ÷ J K$^{-1}$ = K).</li>
</ul></div>

<div class="box exam"><p class="t">Asked in CAT-1 G1, D2 2025-26 and B2, D1 2026-27</p>
<p>A 10-mark "explain spontaneity using the Gibbs equation; role of signs of $\Delta H$ and $\Delta S$; why an endothermic reaction (or adsorption) can be spontaneous" question, plus a 5-mark $\Delta G = \Delta H - T\Delta S$ numerical, appear in most CAT-1 papers.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Third law</div><div class="bk">Entropy of a perfect crystal of a pure substance is zero at 0 K.</div></div>
<div class="flip"><div class="fr">Gibbs energy</div><div class="bk">$G = H - TS$; $\Delta G = \Delta H - T\Delta S$ at constant T.</div></div>
<div class="flip"><div class="fr">Criterion at constant T, P</div><div class="bk">$\Delta G &lt; 0$ spontaneous, $= 0$ equilibrium, $&gt; 0$ non-spontaneous.</div></div>
<div class="flip"><div class="fr">Crossover temperature</div><div class="bk">$T^* = \Delta H/\Delta S$.</div></div>
<div class="flip"><div class="fr">Gibbs-Helmholtz equation</div><div class="bk">$\Delta G = \Delta H + T(\partial\Delta G/\partial T)_P$.</div></div>
<div class="flip"><div class="fr">$\Delta S$ of a cell from EMF</div><div class="bk">$\Delta S = nF(\partial E/\partial T)_P$.</div></div>
<div class="flip"><div class="fr">$-\Delta G$ equals</div><div class="bk">Maximum useful (non-expansion) work at constant T and P.</div></div>
<div class="flip"><div class="fr">Example of residual entropy</div><div class="bk">CO (or NO, N$_2$O, ice) at 0 K.</div></div>
</div>
`,
  quiz: [
    {q: 'The third law states that the entropy of a perfect crystal at 0 K is', o: ['maximum', 'zero', 'equal to R', 'negative'], a: 1, w: 'Only one microstate exists, so S = k ln 1 = 0. Entropy is never negative.'},
    {q: 'A reaction with ΔH > 0 and ΔS > 0 is spontaneous', o: ['at all T', 'at no T', 'only at high T', 'only at low T'], a: 2, w: 'ΔG = ΔH − TΔS becomes negative once TΔS exceeds ΔH, i.e. above ΔH/ΔS.'},
    {q: String.raw`$(\partial G/\partial T)_P$ equals`, o: ['V', '−S', 'S', 'H'], a: 1, w: 'From dG = V dP − S dT. V is (∂G/∂P)_T.'},
    {q: 'For a cell, ΔS = nF(∂E/∂T). If the EMF falls as temperature rises, ΔS is', o: ['positive', 'negative', 'zero', 'cannot say'], a: 1, w: 'A negative temperature coefficient gives a negative ΔS.'},
    {q: '−ΔG at constant T and P equals', o: ['total work', 'maximum non-expansion (useful) work', 'heat absorbed', 'TΔS'], a: 1, w: 'G accounts for the PV work, leaving the useful (for example electrical) work. Total maximum work is −ΔA.'},
    {q: 'Which substance shows residual entropy at 0 K?', o: ['Diamond', 'NaCl crystal', 'Carbon monoxide', 'Perfect copper crystal'], a: 2, w: 'CO molecules can be frozen as CO or OC, leaving disorder. The others form perfect crystals.'},
    {q: 'ΔH = −120 kJ/mol, ΔS = −180 J/mol·K at 25 °C. ΔG is', o: ['−66.4 kJ/mol', '−173.6 kJ/mol', '+53.6 kJ/mol', '−115.5 kJ/mol'], a: 0, w: 'ΔG = −120 − 298(−0.180) = −120 + 53.6 = −66.4 kJ/mol. −173.6 adds instead of subtracting; −115.5 uses 25 instead of 298 K.'},
    {q: 'ΔH = +25 kJ/mol, ΔS = +80 J/mol·K. Above what temperature is the reaction spontaneous?', o: ['312.5 K', '0.3125 K', '3.2 K', '298 K'], a: 0, w: 'T* = ΔH/ΔS = 25 000/80 = 312.5 K. 0.3125 forgets to convert kJ to J.'},
    {q: 'At constant T and V, the criterion for spontaneity is', o: ['ΔG < 0', 'ΔA < 0', 'ΔS_sys < 0', 'ΔH < 0'], a: 1, w: 'The Helmholtz energy A = U − TS decreases in a spontaneous change at constant T and V. ΔG is for constant T and P.'},
    {q: 'Melting of ice at −10 °C (ΔH = 6.01 kJ/mol, ΔS = 22 J/K/mol) has ΔG', o: ['−0.22 kJ/mol', '+0.22 kJ/mol', '0', '+6.23 kJ/mol'], a: 1, w: 'ΔG = 6.01 − 263 × 0.022 = +0.224 kJ/mol: ice does not melt at −10 °C.'},
    {q: 'Gas adsorption on a solid has ΔS < 0, yet it is spontaneous because', o: ['ΔH is positive', 'ΔH is negative and |ΔH| > T|ΔS|', 'adsorption increases entropy of the gas', 'ΔG is always zero'], a: 1, w: 'Adsorption is exothermic; at low enough T the enthalpy term dominates, making ΔG negative.'},
    {q: 'For a liquid at its normal boiling point, ΔG of vaporisation is', o: ['positive', 'negative', 'zero', 'equal to ΔH'], a: 2, w: 'Liquid and vapour are in equilibrium at 1 atm and T_b, so ΔG = 0 and ΔS = ΔH/T_b.'},
    {q: String.raw`The Gibbs-Helmholtz equation is`, o: [String.raw`$\Delta G = \Delta H + T(\partial\Delta G/\partial T)_P$`, String.raw`$\Delta G = \Delta H - T(\partial\Delta G/\partial T)_P$`, String.raw`$\Delta H = \Delta G + T\Delta S + P\Delta V$`, String.raw`$\Delta G = -nFE^2$`], a: 0, w: String.raw`Since $(\partial\Delta G/\partial T)_P = -\Delta S$, $\Delta G = \Delta H - T\Delta S$ becomes $\Delta H + T(\partial\Delta G/\partial T)_P$.`},
    {q: 'Spot the error: "Since ΔG for diamond → graphite is negative, diamonds turn into graphite within days."', o: ['No error', 'ΔG tells feasibility, not rate; the change is extremely slow', 'ΔG for this change is positive', 'Graphite is less stable'], a: 1, w: 'Thermodynamics predicts direction only; the huge activation energy makes the rate negligible.'},
    {q: 'Which change is never spontaneous at any temperature?', o: ['ΔH < 0, ΔS > 0', 'ΔH > 0, ΔS < 0', 'ΔH < 0, ΔS < 0', 'ΔH > 0, ΔS > 0'], a: 1, w: 'Both terms make ΔG positive: ΔH > 0 and −TΔS > 0. Example 3O₂ → 2O₃.'}
  ],
  exam: [
    {q: 'Derive the Gibbs-Helmholtz equation. Show how it is used to calculate ΔH and ΔS of a cell reaction from its EMF and temperature coefficient.', m: 10, ans: String.raw`<p>$G = H - TS$, so $dG = dH - TdS - SdT$. For a reversible change with only PV work, $dH = TdS + VdP$, giving $dG = VdP - SdT$. At constant P, $(\partial G/\partial T)_P = -S$; for a change, $(\partial\Delta G/\partial T)_P = -\Delta S$. (4 marks)</p>
<p>Since $\Delta G = \Delta H - T\Delta S$, substituting gives $\Delta G = \Delta H + T(\partial\Delta G/\partial T)_P$ (Gibbs-Helmholtz). Dividing by $T^2$ and rearranging: $[\partial(\Delta G/T)/\partial T]_P = -\Delta H/T^2$. (2 marks)</p>
<p><b>Cells</b> (4 marks): electrical work $= nFE = -\Delta G$, so $\Delta G = -nFE$ and $(\partial\Delta G/\partial T)_P = -nF(\partial E/\partial T)_P$. Then:</p>
<p>$\Delta S = nF(\partial E/\partial T)_P$; $\Delta H = \Delta G + T\Delta S = -nFE + nFT(\partial E/\partial T)_P$.</p>
<p>So measuring E at a few temperatures gives $\Delta G$, $\Delta S$ and $\Delta H$ without a calorimeter.</p>`},
    {q: String.raw`A cell reaction with n = 2 has E = 1.10 V at 298 K and $(\partial E/\partial T)_P = -4.3 \times 10^{-4}$ V K$^{-1}$. Calculate ΔG, ΔS, ΔH and the heat exchanged reversibly with the surroundings.`, m: 10, ans: String.raw`<p>$\Delta G = -nFE = -(2)(96485)(1.10) = -212\,267$ J $= -212.3$ kJ.</p>
<p>$\Delta S = nF(\partial E/\partial T)_P = (2)(96485)(-4.3 \times 10^{-4}) = -82.98$ J K$^{-1}$.</p>
<p>$\Delta H = \Delta G + T\Delta S = -212\,267 + 298(-82.98) = -212\,267 - 24\,727 = -236\,994$ J $= -237.0$ kJ.</p>
<p>Heat exchanged reversibly $q_{rev} = T\Delta S = -24.7$ kJ: the working cell releases about 24.7 kJ of heat per mole of reaction, in addition to the 212.3 kJ of electrical work.</p>`},
    {q: 'State the third law of thermodynamics and explain its significance and exceptions. For N$_2$ + 3H$_2$ → 2NH$_3$, ΔH° = −92.2 kJ; S° (J mol$^{-1}$ K$^{-1}$): N$_2$ 191.6, H$_2$ 130.7, NH$_3$ 192.5. Find ΔG° at 298 K and the temperature above which the reaction is not spontaneous.', m: 10, ans: String.raw`<p><b>Third law</b>: the entropy of a perfectly crystalline pure substance is zero at 0 K.</p>
<p><b>Significance</b>: provides a zero for entropy, so absolute entropies $S_T = \int_0^T (C_p/T)dT$ can be tabulated; allows $\Delta S^\circ$ and $\Delta G^\circ$ of reactions to be calculated from tables; implies 0 K cannot be reached in a finite number of steps. Near 0 K the Debye $T^3$ law is used for $C_p$. Statistically $S = k_B\ln W$ with W = 1 at 0 K.</p>
<p><b>Exceptions</b>: substances with residual entropy at 0 K (CO, NO, N$_2$O, ice) and glasses, which are not perfectly ordered.</p>
<p><b>Numerical</b>: $\Delta S^\circ = 2(192.5) - [191.6 + 3(130.7)] = -198.7$ J K$^{-1}$.</p>
<p>$\Delta G^\circ = -92.2 - 298(-0.1987) = -33.0$ kJ (spontaneous at 298 K).</p>
<p>$T = \Delta H^\circ/\Delta S^\circ = 92200/198.7 = 464$ K. Above about 464 K, $\Delta G^\circ &gt; 0$.</p>`},
    {q: 'Using the Gibbs-Helmholtz (Gibbs) equation, explain how the spontaneity of a chemical reaction is predicted in terms of ΔH and ΔS. Apply this concept to explain why adsorption of gas molecules onto a solid surface can be spontaneous even when entropy decreases (ΔS < 0). Discuss the role of enthalpy and temperature in such cases. (Asked in CAT-1 G1 2025-26, Q2)', m: 10, ans: String.raw`<p><b>Criterion</b> (3 marks): at constant T and P, $\Delta G = \Delta H - T\Delta S$, and $\Delta S_{univ} = -\Delta G/T$. So $\Delta G &lt; 0$: spontaneous; $\Delta G = 0$: equilibrium; $\Delta G &gt; 0$: non-spontaneous.</p>
<p><b>Four cases</b> (3 marks): ΔH−, ΔS+: always spontaneous; ΔH+, ΔS−: never; ΔH−, ΔS−: spontaneous below $T^* = \Delta H/\Delta S$; ΔH+, ΔS+: spontaneous above $T^*$. The Gibbs-Helmholtz form $\Delta G = \Delta H + T(\partial\Delta G/\partial T)_P$ shows the slope of $\Delta G$ against T is $-\Delta S$.</p>
<p><b>Adsorption</b> (4 marks): gas molecules lose translational freedom when held on a surface, so $\Delta S &lt; 0$ and $-T\Delta S &gt; 0$ opposes adsorption. Adsorption forms new attractive interactions (van der Waals in physisorption, chemical bonds in chemisorption), so it is exothermic: $\Delta H &lt; 0$ (about −20 to −40 kJ mol$^{-1}$ for physisorption, −80 to −400 kJ mol$^{-1}$ for chemisorption). $\Delta G &lt; 0$ when $|\Delta H| &gt; T|\Delta S|$, i.e. at low and moderate temperatures. As T rises, $T|\Delta S|$ grows until it equals $|\Delta H|$; above that, desorption is favoured. Hence physisorption decreases with rising temperature, and adsorbents are regenerated by heating. Example: with $\Delta H = -30$ kJ mol$^{-1}$ and $\Delta S = -100$ J K$^{-1}$ mol$^{-1}$, $\Delta G_{298} = -0.2$ kJ (just spontaneous) and $T^* = 300$ K.</p>`},
    {q: 'Using the Gibbs free energy equation, explain how an endothermic reaction can occur spontaneously. Discuss the effect of the signs of ΔH and ΔS on the spontaneity of chemical reactions with suitable examples, including exothermic, endothermic and equilibrium conditions. (Asked in CAT-1 B2 2026-27, Q2; CAT-1 D2 2025-26, Q1)', m: 10, ans: String.raw`<p><b>Gibbs energy</b> (2 marks): $G = H - TS$; at constant T, P: $\Delta G = \Delta H - T\Delta S$; $-\Delta G$ is the maximum useful work. $\Delta G &lt; 0$ spontaneous, $= 0$ equilibrium, $&gt; 0$ non-spontaneous.</p>
<p><b>Endothermic but spontaneous</b> (3 marks): if $\Delta H &gt; 0$ but $\Delta S &gt; 0$ is large enough, then at $T &gt; \Delta H/\Delta S$ the term $T\Delta S$ exceeds $\Delta H$ and $\Delta G &lt; 0$. The reaction is entropy-driven. Examples: ice melting above 0 °C ($\Delta H$ = +6.01 kJ, $\Delta S$ = +22 J K$^{-1}$); dissolving NH$_4$NO$_3$ in water (the solution cools, yet it dissolves); CaCO$_3$ → CaO + CO$_2$ above about 1113 K; evaporation of water.</p>
<p><b>Sign table</b> (4 marks):</p>
<div class="tw"><table><tr><th>ΔH</th><th>ΔS</th><th>ΔG</th><th class="l">Example</th></tr>
<tr><td>−</td><td>+</td><td>always −</td><td class="l">combustion of glucose, C + O₂</td></tr>
<tr><td>+</td><td>−</td><td>always +</td><td class="l">3O₂ → 2O₃</td></tr>
<tr><td>−</td><td>−</td><td>− at low T</td><td class="l">N₂ + 3H₂ → 2NH₃, freezing of water</td></tr>
<tr><td>+</td><td>+</td><td>− at high T</td><td class="l">melting, vaporisation, CaCO₃ decomposition</td></tr></table></div>
<p><b>Equilibrium</b> (1 mark): $\Delta G = 0$ at $T^* = \Delta H/\Delta S$; e.g. water and steam at 373 K, 1 atm.</p>`},
    {q: '(a) Calculate the Gibbs free energy change at 25 °C if ΔH = −120 kJ/mol and ΔS = −180 J/mol·K; state whether the reaction is spontaneous. (CAT-1 B2 2026-27 Q3a) (b) For a reaction ΔH = +25 kJ/mol and ΔS = +80 J/mol·K. Calculate ΔG at 298 K and 500 K and comment. (CAT-1 D2 2025-26 Q3a) (c) Predict the spontaneity at 25 °C of a reaction with ΔS = 110 J/mol·K and ΔH = 30 kJ/mol. (CAT-1 D1 2026-27 Q3b)', m: 10, ans: String.raw`<p>(a) $\Delta G = -120 - 298(-0.180) = -66.4$ kJ mol$^{-1}$; spontaneous (enthalpy-driven; only below 667 K). (3 marks)</p>
<p>(b) 298 K: $\Delta G = 25 - 23.84 = +1.16$ kJ, non-spontaneous; 500 K: $\Delta G = 25 - 40 = -15.0$ kJ, spontaneous. Crossover $T^* = 312.5$ K: since ΔH and ΔS are both positive, the reaction is entropy-driven and becomes spontaneous only at higher T. (4 marks)</p>
<p>(c) $\Delta G = 30 - 298.15 \times 0.110 = -2.80$ kJ mol$^{-1}$: spontaneous at 25 °C (above $T^* = 273$ K). (3 marks)</p>`},
    {q: '(a) ΔG for a process is −85.77 kJ at 25 °C and −83.68 kJ at 35 °C. Calculate ΔH at 30 °C. (b) ΔG for a reaction at 300 K is 16 kcal and ΔH is −10 kcal. What is ΔS? What will be ΔG at 330 K? (CAT-1 model questions 7b and 8b on your slides)', m: 10, ans: String.raw`<p>(a) $(\partial\Delta G/\partial T)_P = (-83.68 + 85.77)/10 = +0.209$ kJ K$^{-1}$; $\Delta S = -0.209$ kJ K$^{-1}$. At 303 K, $\Delta G \approx -84.73$ kJ. Gibbs-Helmholtz: $\Delta H = \Delta G - T(\partial\Delta G/\partial T)_P = -84.73 - 303.15(0.209) = -148.1$ kJ. (5 marks)</p>
<p>(b) $\Delta S = (\Delta H - \Delta G)/T = (-10 - 16)/300 = -0.0867$ kcal K$^{-1}$ = −86.7 cal K$^{-1}$. $\Delta G_{330} = -10 - 330(-0.0867) = +18.6$ kcal: still non-spontaneous, and less favourable at higher T because $\Delta S &lt; 0$. (5 marks)</p>`},
    {q: 'State the thermodynamic criteria for a spontaneous process taking place in (i) an isolated system, (ii) a system at constant temperature and volume, (iii) a system at constant temperature and pressure. Derive the relation between ΔG and the entropy change of the universe. (CAT-1 model questions 7a and 8a on your slides)', m: 5, ans: String.raw`<p>(i) Isolated: $\Delta S_{sys} &gt; 0$ (spontaneous), $= 0$ at equilibrium (S maximum). (1 mark)</p>
<p>(ii) Constant T, V: $\Delta A &lt; 0$, where $A = U - TS$; equilibrium $\Delta A = 0$. (1 mark)</p>
<p>(iii) Constant T, P: $\Delta G &lt; 0$, where $G = H - TS$; equilibrium $\Delta G = 0$. (1 mark)</p>
<p>Derivation (2 marks): at constant T, P the surroundings receive heat $-\Delta H$, so $\Delta S_{surr} = -\Delta H/T$. $\Delta S_{univ} = \Delta S - \Delta H/T = -(\Delta H - T\Delta S)/T = -\Delta G/T$. Hence $\Delta S_{univ} &gt; 0 \iff \Delta G &lt; 0$.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    q('go').addEventListener('click', function () {
      var H = parseFloat(q('h').value), S = parseFloat(q('s').value), T = parseFloat(q('t').value), out = q('out');
      if (!isFinite(H) || !isFinite(S) || !(T > 0)) { out.textContent = 'Enter ΔH, ΔS and a positive T.'; return; }
      var G = H - T * S / 1000, verdict = G < 0 ? 'spontaneous' : (G > 0 ? 'non-spontaneous' : 'at equilibrium');
      var s = 'ΔG = ' + H + ' − ' + T + ' × ' + (S / 1000) + ' = ' + G.toFixed(2) + ' kJ/mol → ' + verdict + '.';
      if (S !== 0 && H / S * 1000 > 0) { var Ts = H * 1000 / S; s += ' Crossover T* = ΔH/ΔS = ' + Ts.toFixed(1) + ' K; spontaneous ' + (S > 0 ? 'above' : 'below') + ' it.'; }
      else if (H < 0 && S >= 0) { s += ' Spontaneous at all temperatures.'; }
      else if (H > 0 && S <= 0) { s += ' Never spontaneous.'; }
      out.textContent = s;
    });
  }
});

COURSE.lessons.push({
  id: 'm1-6',
  mod: 1,
  title: 'Chemical kinetics: rate, rate law, order and molecularity',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Thermodynamics says whether a reaction can go; kinetics says how fast it goes and by what steps. This lesson sets up the rate law, order and molecularity used in every kinetics numerical.</p>

<h2>1. Rate of reaction</h2>
<div class="box def"><p class="t">Definition</p><p>Rate of reaction = change in concentration of a reactant or product per unit time, divided by its stoichiometric coefficient (unit mol L$^{-1}$ s$^{-1}$). It is always reported as a positive number.</p></div>
<p>For $a\text{A} + b\text{B} \to c\text{C} + d\text{D}$:</p>
<div class="box formula"><p class="t">Rate expression</p>
<p>$$\text{rate} = -\frac{1}{a}\frac{d[\text{A}]}{dt} = -\frac{1}{b}\frac{d[\text{B}]}{dt} = +\frac{1}{c}\frac{d[\text{C}]}{dt} = +\frac{1}{d}\frac{d[\text{D}]}{dt}$$</p>
<p>The minus sign makes the rate positive for a reactant whose concentration falls. Dividing by the coefficients gives one rate for the whole reaction.</p>
</div>
<svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Concentration against time: reactant falls, product rises; tangent gives instantaneous rate, chord gives average rate">
<line x1="60" y1="200" x2="540" y2="200" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="200" x2="60" y2="12" stroke="currentColor" stroke-width="1.5"/>
<text x="535" y="218" text-anchor="end" font-size="12" fill="currentColor">time</text>
<text x="52" y="22" text-anchor="end" font-size="12" fill="currentColor">conc.</text>
<path d="M60.0 20.0 L83.0 45.1 L106.0 66.7 L129.0 85.2 L152.0 101.2 L175.0 115.0 L198.0 126.8 L221.0 137.0 L244.0 145.8 L267.0 153.3 L290.0 159.8 L313.0 165.4 L336.0 170.2 L359.0 174.4 L382.0 178.0 L405.0 181.0 L428.0 183.7 L451.0 185.9 L474.0 187.9 L497.0 189.6 L520.0 191.0" fill="none" class="s-blue" stroke-width="3"/>
<path d="M60.0 200.0 L83.0 174.9 L106.0 153.3 L129.0 134.8 L152.0 118.8 L175.0 105.0 L198.0 93.2 L221.0 83.0 L244.0 74.2 L267.0 66.7 L290.0 60.2 L313.0 54.6 L336.0 49.8 L359.0 45.6 L382.0 42.0 L405.0 39.0 L428.0 36.3 L451.0 34.1 L474.0 32.1 L497.0 30.4 L520.0 29.0" fill="none" class="s-green" stroke-width="3"/>
<line x1="60" y1="42" x2="267" y2="175.3" class="s-red" stroke-width="2"/>
<circle cx="152" cy="101.2" r="5" class="d-red"/>
<line x1="106" y1="66.7" x2="336" y2="170.2" class="s-amber" stroke-width="2" stroke-dasharray="6 4"/>
<circle cx="106" cy="66.7" r="4" class="d-amber"/><circle cx="336" cy="170.2" r="4" class="d-amber"/>
<text x="440" y="200" font-size="12" class="t-blue">[reactant]</text>
<text x="440" y="26" font-size="12" class="t-green">[product]</text>
<text x="162" y="96" font-size="12" class="t-red">tangent: instantaneous rate</text>
<text x="300" y="140" font-size="12" class="t-amber">chord: average rate</text>
<text x="300" y="155" font-size="12" class="t-amber">= −Δ[A]/Δt</text>
</svg>
<p><b>Average rate</b> $= -\Delta[\text{A}]/\Delta t$ over an interval; <b>instantaneous rate</b> is the slope of the tangent to the concentration-time curve at one instant. The rate is largest at the start and falls as reactants are used up.</p>
<div class="box def"><p class="t">Factors affecting rate</p>
<p>Concentration (or pressure for gases), temperature, catalyst, surface area (particle size) of solids, nature of reactants (bonds to be broken), light (photochemical reactions), solvent.</p></div>
<div class="box tip"><p class="t">Why concentration raises the rate (CAT-1 B2 2026-27, Q4a)</p>
<p>Molecules react only when they collide. The number of collisions per second per litre is proportional to the product of the concentrations ($Z_{AB} \propto [\text{A}][\text{B}]$). Doubling a concentration doubles the number of molecules in each litre, so collisions, and hence effective collisions, become more frequent; the fraction of collisions with enough energy (set by T) stays the same. For gases, raising the pressure does the same. Exceptions: zero-order reactions (a saturated catalyst surface or light intensity limits the rate) and reactants that are not in the rate law.</p></div>

<h2>2. Rate law (rate equation)</h2>
<div class="box formula"><p class="t">Rate law</p>
<p>$$\text{rate} = k[\text{A}]^m[\text{B}]^n$$</p>
<p>k = rate constant (rate when all concentrations are 1 M; depends on temperature and catalyst, not on concentration). m, n = orders with respect to A and B, found <b>by experiment</b>, not from the balanced equation. Overall order = m + n.</p>
<p>Units of k for overall order n: $(\text{mol L}^{-1})^{1-n}\,\text{s}^{-1}$.</p>
</div>
<div class="cards">
<div class="card2 blue"><b>Rate</b>Speed at a given moment; changes as concentrations fall; unit mol L$^{-1}$ s$^{-1}$ always.</div>
<div class="card2 purple"><b>Rate constant k</b>Fixed at fixed T and catalyst; independent of concentration; its unit depends on the order.</div>
</div>
<div class="tw"><table>
<tr><th>Order</th><th>Rate law</th><th>Units of k</th><th class="l">Example</th></tr>
<tr><td class="g">0</td><td>rate = k</td><td>mol L$^{-1}$ s$^{-1}$</td><td class="l">2NH$_3$ → N$_2$ + 3H$_2$ on hot Pt; H$_2$ + Cl$_2$ (photochemical)</td></tr>
<tr><td class="b">1</td><td>rate = k[A]</td><td>s$^{-1}$</td><td class="l">2N$_2$O$_5$ → 4NO$_2$ + O$_2$; radioactive decay</td></tr>
<tr><td class="p">2</td><td>rate = k[A]$^2$ or k[A][B]</td><td>L mol$^{-1}$ s$^{-1}$</td><td class="l">2NO$_2$ → 2NO + O$_2$; saponification of ethyl acetate with NaOH</td></tr>
<tr><td class="r">3</td><td>rate = k[A]$^2$[B]</td><td>L$^2$ mol$^{-2}$ s$^{-1}$</td><td class="l">2NO + O$_2$ → 2NO$_2$</td></tr>
<tr><td class="y">3/2</td><td>rate = k[A]$^{3/2}$</td><td>L$^{1/2}$ mol$^{-1/2}$ s$^{-1}$</td><td class="l">CH$_3$CHO → CH$_4$ + CO</td></tr>
</table></div>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="Rate against concentration for zero, first and second order reactions">
<g><line x1="30" y1="170" x2="180" y2="170" stroke="currentColor"/><line x1="30" y1="170" x2="30" y2="30" stroke="currentColor"/>
<line x1="30" y1="100" x2="180" y2="100" class="s-green" stroke-width="3"/>
<text x="105" y="22" text-anchor="middle" font-size="13" class="t-green">zero order</text>
<text x="105" y="190" text-anchor="middle" font-size="11" class="t-mute">[A]</text><text x="24" y="40" text-anchor="end" font-size="11" class="t-mute">rate</text>
<text x="105" y="92" text-anchor="middle" font-size="11" class="t-green">rate = k</text></g>
<g><line x1="210" y1="170" x2="360" y2="170" stroke="currentColor"/><line x1="210" y1="170" x2="210" y2="30" stroke="currentColor"/>
<line x1="210" y1="170" x2="360" y2="40" class="s-blue" stroke-width="3"/>
<text x="285" y="22" text-anchor="middle" font-size="13" class="t-blue">first order</text>
<text x="285" y="190" text-anchor="middle" font-size="11" class="t-mute">[A]</text>
<text x="300" y="130" font-size="11" class="t-blue">slope = k</text></g>
<g><line x1="390" y1="170" x2="540" y2="170" stroke="currentColor"/><line x1="390" y1="170" x2="390" y2="30" stroke="currentColor"/>
<path d="M390 170 L420 164.8 L450 149.2 L480 123.2 L510 86.8 L540 40" fill="none" class="s-purple" stroke-width="3"/>
<text x="465" y="22" text-anchor="middle" font-size="13" class="t-purple">second order</text>
<text x="465" y="190" text-anchor="middle" font-size="11" class="t-mute">[A]</text>
<text x="470" y="150" font-size="11" class="t-purple">rate = k[A]²</text></g>
</svg>

<h2>3. Molecularity and mechanism</h2>
<div class="box def"><p class="t">Definition</p><p><b>Molecularity</b> is the number of reactant molecules, atoms or ions that collide simultaneously in a single <b>elementary step</b>. Unimolecular (1), bimolecular (2), termolecular (3, rare because three-body collisions are unlikely). For a complex reaction, the slowest step (the <b>rate-determining step</b>) controls the rate law.</p></div>
<div class="tw"><table>
<tr><th class="l">Order</th><th class="l">Molecularity</th></tr>
<tr><td class="l b">Sum of powers in the experimental rate law</td><td class="l p">Number of species colliding in an elementary step</td></tr>
<tr><td class="l b">Experimental quantity</td><td class="l p">Theoretical concept</td></tr>
<tr><td class="l b">Can be 0, fractional or negative</td><td class="l p">Always a positive whole number (1, 2, 3); never 0</td></tr>
<tr><td class="l b">Defined for the overall reaction</td><td class="l p">Defined for each elementary step</td></tr>
<tr><td class="l b">May change with conditions (pressure, excess reagent)</td><td class="l p">Fixed for a given step</td></tr>
<tr><td class="l b">Example: CH$_3$CHO decomposition, order 3/2</td><td class="l p">Example: 2HI → H$_2$ + I$_2$ (one step), bimolecular</td></tr>
</table></div>
<svg viewBox="0 0 560 220" class="fig" role="img" aria-label="Energy profile of a two-step mechanism: the first, higher barrier is the slow rate-determining step; an intermediate sits in the valley">
<line x1="30" y1="200" x2="540" y2="200" stroke="currentColor"/>
<line x1="30" y1="200" x2="30" y2="15" stroke="currentColor"/>
<text x="535" y="215" text-anchor="end" font-size="12" fill="currentColor">reaction coordinate</text>
<text x="36" y="22" font-size="12" fill="currentColor">energy</text>
<path d="M40 150 L90 150 C130 150 140 40 170 40 C200 40 220 120 260 120 C300 120 320 85 350 85 C380 85 410 175 450 175 L520 175" fill="none" class="s-acc" stroke-width="3"/>
<line x1="120" y1="150" x2="120" y2="48" class="s-red" stroke-width="2"/>
<polygon points="115,50 120,42 125,50" class="d-red"/>
<text x="65" y="100" font-size="12" class="t-red">Ea₁</text>
<text x="170" y="32" text-anchor="middle" font-size="12" class="t-red">TS1: slow step (rate-determining)</text>
<text x="350" y="76" text-anchor="middle" font-size="12" class="t-green">TS2: fast step</text>
<text x="260" y="140" text-anchor="middle" font-size="12" class="t-amber">intermediate</text>
<text x="65" y="168" text-anchor="middle" font-size="12" class="t-blue">reactants</text>
<text x="485" y="193" text-anchor="middle" font-size="12" class="t-blue">products</text>
</svg>
<div class="box note"><p class="t">Why order can be zero or fractional, but molecularity cannot (CAT-1 D1 2025-26, Q4a)</p>
<p>Molecularity counts real particles meeting in one step, so it must be a whole number of at least 1. Order is read from the measured rate law of the whole reaction, which reflects the mechanism and the conditions: (i) <b>zero order</b> when the rate is limited by something other than concentration, e.g. NH$_3$ on hot Pt (the surface is saturated) or H$_2$ + Cl$_2$ in light (limited by light intensity); (ii) <b>fractional order</b> when the mechanism is a chain or involves a pre-equilibrium, e.g. CH$_3$CHO → CH$_4$ + CO with rate = k[CH$_3$CHO]$^{3/2}$, or H$_2$ + Br$_2$ with order 1/2 in Br$_2$ at the start.</p></div>

<h2>4. Pseudo-first-order reactions</h2>
<p>A reaction that is really second order behaves as first order when one reactant is in large excess, because its concentration hardly changes.</p>
<ul>
<li>Acid hydrolysis of ethyl acetate: CH$_3$COOC$_2$H$_5$ + H$_2$O $\xrightarrow{H^+}$ CH$_3$COOH + C$_2$H$_5$OH. Rate = k[ester][H$_2$O] = k'[ester], since water (solvent) is in huge excess.</li>
<li>Inversion of cane sugar: C$_{12}$H$_{22}$O$_{11}$ + H$_2$O → glucose + fructose.</li>
</ul>
<p>Molecularity 2, observed order 1.</p>

<h2>5. Finding the order</h2>
<ul>
<li><b>Initial rate method</b>: change one concentration at a time and see how the initial rate changes (if doubling [A] doubles the rate, order in A = 1; quadruples, order 2; no change, order 0; ×2.83, order 1.5). In general $n = \log(\text{rate ratio})/\log(\text{conc. ratio})$.</li>
<li><b>Integrated rate method</b>: see which plot is linear ([A], ln[A] or 1/[A] against t), next lesson.</li>
<li><b>Half-life method</b>: $t_{1/2} \propto [\text{A}]_0^{1-n}$.</li>
<li><b>Isolation method (Ostwald)</b>: keep all reactants but one in large excess.</li>
</ul>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides, sample questions)</p>
<p class="q">Write rate expressions for (a) NO$_2$(g) + CO(g) → NO(g) + CO$_2$(g); (b) 2HI(g) → H$_2$(g) + I$_2$(g).</p>
<p class="sol">Solution</p>
<ol><li>(a) All coefficients are 1: rate $= -\frac{d[\text{NO}_2]}{dt} = -\frac{d[\text{CO}]}{dt} = \frac{d[\text{NO}]}{dt} = \frac{d[\text{CO}_2]}{dt}$.</li>
<li>(b) Divide by 2 for HI: rate $= -\frac12\frac{d[\text{HI}]}{dt} = \frac{d[\text{H}_2]}{dt} = \frac{d[\text{I}_2]}{dt}$.</li></ol>
<p class="ans">Answer: as above; HI disappears twice as fast as H$_2$ forms.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">For 2N$_2$O$_5$ → 4NO$_2$ + O$_2$, N$_2$O$_5$ disappears at $6.0 \times 10^{-4}$ mol L$^{-1}$ s$^{-1}$. Find the rate of formation of NO$_2$ and O$_2$ and the rate of reaction.</p>
<p class="sol">Solution</p>
<ol><li>Rate $= -\frac12\frac{d[\text{N}_2\text{O}_5]}{dt} = \frac14\frac{d[\text{NO}_2]}{dt} = \frac{d[\text{O}_2]}{dt}$.</li>
<li>Rate of reaction $= \frac12(6.0 \times 10^{-4}) = 3.0 \times 10^{-4}$ mol L$^{-1}$ s$^{-1}$.</li>
<li>$d[\text{NO}_2]/dt = 4 \times 3.0 \times 10^{-4} = 1.2 \times 10^{-3}$; $d[\text{O}_2]/dt = 3.0 \times 10^{-4}$ mol L$^{-1}$ s$^{-1}$.</li></ol>
<p class="ans">Answer: NO$_2$ forms at $1.2 \times 10^{-3}$, O$_2$ at $3.0 \times 10^{-4}$ mol L$^{-1}$ s$^{-1}$; rate of reaction $3.0 \times 10^{-4}$ mol L$^{-1}$ s$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 3 (initial rates)</p>
<p class="q">For A + B → products, initial rate data at fixed T:</p>
<div class="tw"><table><tr><th>Expt</th><th>[A] (M)</th><th>[B] (M)</th><th>Initial rate (M s$^{-1}$)</th></tr>
<tr><td>1</td><td>0.10</td><td>0.10</td><td>$2.0 \times 10^{-3}$</td></tr>
<tr><td>2</td><td>0.20</td><td>0.10</td><td>$4.0 \times 10^{-3}$</td></tr>
<tr><td>3</td><td>0.10</td><td>0.20</td><td>$8.0 \times 10^{-3}$</td></tr></table></div>
<p class="q">Find the rate law, the overall order and k with units.</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. Expt 1 → 2: [A] doubles with [B] fixed, rate doubles: $2^m = 2$, so m = 1.</div>
<div class="st">Step 2. Expt 1 → 3: [B] doubles with [A] fixed, rate ×4: $2^n = 4$, so n = 2.</div>
<div class="st">Step 3. Rate = k[A][B]$^2$; overall order 1 + 2 = 3.</div>
<div class="st">Step 4. From Expt 1: $k = \frac{2.0 \times 10^{-3}}{(0.10)(0.10)^2} = 2.0$ L$^2$ mol$^{-2}$ s$^{-1}$. Check with Expt 3: $2.0 \times 0.10 \times 0.04 = 8.0 \times 10^{-3}$ ✓.</div>
</div>
<p class="ans">Answer: rate = k[A][B]$^2$, third order, k = 2.0 L$^2$ mol$^{-2}$ s$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 4 (fractional order)</p>
<p class="q">When [CH$_3$CHO] is doubled, the initial rate of its decomposition rises from $1.0 \times 10^{-5}$ to $2.83 \times 10^{-5}$ M s$^{-1}$. Find the order.</p>
<p class="sol">Solution</p>
<ol><li>$2^n = 2.83$, so $n = \frac{\log 2.83}{\log 2} = \frac{0.4518}{0.3010} = 1.50$.</li></ol>
<p class="ans">Answer: order 3/2 (a chain mechanism; molecularity of each step is still a whole number).</p></div>

<div class="wex"><p class="lab">Worked example 5 (mechanism)</p>
<p class="q">The reaction 2NO$_2$ + F$_2$ → 2NO$_2$F has the mechanism: step 1 (slow) NO$_2$ + F$_2$ → NO$_2$F + F; step 2 (fast) NO$_2$ + F → NO$_2$F. Write the rate law and give the order and the molecularity of each step.</p>
<p class="sol">Solution</p>
<ol><li>The slow step decides the rate: rate = k[NO$_2$][F$_2$].</li>
<li>Overall order = 1 + 1 = 2 (not 3, as the balanced equation might suggest).</li>
<li>Each step has two colliding species: both steps are bimolecular. Adding the steps gives the overall equation; F is an intermediate.</li></ol>
<p class="ans">Answer: rate = k[NO$_2$][F$_2$], second order; molecularity 2 for each step.</p></div>

<div class="wex"><p class="lab">Worked example 6 (units and scaling)</p>
<p class="q">A rate constant has units L mol$^{-1}$ s$^{-1}$. What is the order? If rate = k[A]$^2$[B]$^0$ and [A] is tripled, how does the rate change?</p>
<p class="sol">Solution</p>
<ol><li>$(\text{mol L}^{-1})^{1-n} = \text{L mol}^{-1} = (\text{mol L}^{-1})^{-1}$, so $1 - n = -1$, n = 2.</li>
<li>Tripling [A]: rate × $3^2$ = ×9.</li></ol>
<p class="ans">Answer: second order; the rate becomes 9 times larger.</p></div>

<div class="wex"><p class="lab">Worked example 7 (pseudo-first order)</p>
<p class="q">For acid hydrolysis of an ester, the true second-order rate constant is $1.0 \times 10^{-4}$ L mol$^{-1}$ s$^{-1}$ and [H$_2$O] = 55.5 M. Find the pseudo-first-order constant k' and the half-life.</p>
<p class="sol">Solution</p>
<ol><li>$k' = k[\text{H}_2\text{O}] = (1.0 \times 10^{-4})(55.5) = 5.55 \times 10^{-3}$ s$^{-1}$.</li>
<li>$t_{1/2} = 0.693/k' = 0.693/(5.55 \times 10^{-3}) = 125$ s.</li></ol>
<p class="ans">Answer: $k' = 5.55 \times 10^{-3}$ s$^{-1}$, $t_{1/2} \approx 125$ s.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: rate = k[A]ᵐ. If doubling [A] quadruples the rate, what is m? (question bank Q28)</button><div hidden><p>$2^m = 4$, so m = 2: second order in A.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: rate = k[A][B]². [A] is halved and [B] tripled. New rate?</button><div hidden><p>$\tfrac12 \times 3^2 = 4.5$ times the original rate.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Taking orders from stoichiometric coefficients. Orders come from experiment (or from the slow step of a known mechanism).</li>
<li>Forgetting the 1/a factor: the rate of disappearance of N$_2$O$_5$ is twice the rate of reaction.</li>
<li>Saying molecularity can be zero or fractional. Only order can.</li>
<li>Saying k changes with concentration. It changes with temperature and catalyst only.</li>
<li>Writing units of k as s$^{-1}$ for every order.</li>
<li>Writing the rate of a reactant as a negative number: put the minus sign in the expression so the rate is positive.</li>
</ul></div>

<div class="box exam"><p class="t">Asked in CAT-1 B2 2026-27 (Q4a, Q5) and D1 2025-26 (Q4a)</p>
<p>"Define reaction rate, rate law, order and molecularity; differences between order and molecularity with examples" (10 marks), "why concentration raises the rate" (5) and "why order can be fractional or zero but molecularity is whole" (5).</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Rate law</div><div class="bk">rate = k[A]$^m$[B]$^n$, with m and n found by experiment.</div></div>
<div class="flip"><div class="fr">Units of k for order n</div><div class="bk">$(\text{mol L}^{-1})^{1-n}$ s$^{-1}$.</div></div>
<div class="flip"><div class="fr">Molecularity</div><div class="bk">Number of species colliding in one elementary step: 1, 2 or 3.</div></div>
<div class="flip"><div class="fr">Rate-determining step</div><div class="bk">The slowest step of a mechanism; it fixes the rate law.</div></div>
<div class="flip"><div class="fr">Pseudo-first order example</div><div class="bk">Acid hydrolysis of ethyl acetate (water in excess); inversion of cane sugar.</div></div>
<div class="flip"><div class="fr">Zero-order example</div><div class="bk">Decomposition of NH$_3$ on a hot Pt surface.</div></div>
<div class="flip"><div class="fr">Order from initial rates</div><div class="bk">$n = \log(\text{rate ratio})/\log(\text{conc. ratio})$.</div></div>
<div class="flip"><div class="fr">What changes k?</div><div class="bk">Temperature and catalyst, not concentration.</div></div>
</div>
`,
  quiz: [
    {q: 'For 2A + B → 3C, if −d[B]/dt = 0.02 M/s, then d[C]/dt is', o: ['0.02 M/s', '0.04 M/s', '0.06 M/s', '0.0067 M/s'], a: 2, w: 'Rate = −d[B]/dt = (1/3) d[C]/dt, so d[C]/dt = 3 × 0.02 = 0.06 M/s. 0.0067 divides instead of multiplying.'},
    {q: 'Units of k for a zero-order reaction are', o: ['s⁻¹', 'mol L⁻¹ s⁻¹', 'L mol⁻¹ s⁻¹', 'dimensionless'], a: 1, w: '(mol L⁻¹)^(1−0) s⁻¹ = mol L⁻¹ s⁻¹. s⁻¹ is first order; L mol⁻¹ s⁻¹ is second order.'},
    {q: 'Which can never be zero or fractional?', o: ['Order', 'Molecularity', 'Rate constant', 'Rate'], a: 1, w: 'Molecularity counts colliding particles in an elementary step: 1, 2 or 3. Order can be 0 or fractional.'},
    {q: 'Acid hydrolysis of ethyl acetate in water is', o: ['zero order', 'pseudo-first order', 'third order', 'of molecularity 1'], a: 1, w: 'Water is in huge excess, so rate = k′[ester]; its molecularity is 2.'},
    {q: 'Rate = k[A][B]². If [A] is halved and [B] is doubled, the rate becomes', o: ['the same', 'twice', 'four times', 'half'], a: 1, w: '(1/2) × 2² = 2.'},
    {q: 'The rate law of a complex reaction is decided by its', o: ['fastest step', 'slowest step', 'balanced equation', 'last step'], a: 1, w: 'The rate-determining (slowest) step controls the overall rate, like the narrowest point of a funnel.'},
    {q: 'For 2HI → H₂ + I₂, the correct rate expression is', o: ['−d[HI]/dt = d[H₂]/dt', '−½ d[HI]/dt = d[H₂]/dt', '−2 d[HI]/dt = d[H₂]/dt', 'd[HI]/dt = d[I₂]/dt'], a: 1, w: 'Divide each rate by its coefficient: HI has coefficient 2, so HI is used twice as fast as H₂ forms.'},
    {q: 'Doubling [A] raises the rate by a factor of 2.83. The order in A is', o: ['1', '1.5', '2', '2.83'], a: 1, w: 'n = log 2.83 / log 2 = 1.5.'},
    {q: 'Decomposition of NH₃ on hot platinum is zero order because', o: ['NH₃ does not collide', 'the catalyst surface is saturated, so the rate does not depend on [NH₃]', 'the reaction is at equilibrium', 'molecularity is zero'], a: 1, w: 'All surface sites are occupied; adding more gas cannot speed it up. Molecularity is never zero.'},
    {q: 'Which statement about the rate constant is correct?', o: ['It changes as the reaction proceeds', 'It depends on temperature but not on concentration', 'It has the same unit for all orders', 'It equals the rate always'], a: 1, w: 'k is constant at fixed T and catalyst; it equals the rate only when all concentrations are 1 M; its unit depends on order.'},
    {q: 'Increasing concentration usually increases the rate because', o: ['activation energy decreases', 'collision frequency increases', 'k increases', 'the reaction becomes exothermic'], a: 1, w: 'More molecules per litre means more collisions per second. Ea and k are unchanged; that is what temperature and catalysts change.'},
    {q: 'A termolecular elementary step is rare because', o: ['three-body collisions are very unlikely', 'it needs zero activation energy', 'it is always exothermic', 'order cannot be 3'], a: 0, w: 'Three particles must meet at the same instant with the right energy and orientation, which seldom happens.'},
    {q: 'Spot the error: "Since 2NO + O₂ → 2NO₂ has coefficients 2 and 1, its rate law must be k[NO]²[O₂]."', o: ['No error', 'The conclusion may be right but cannot be taken from the equation; orders must be found by experiment', 'The rate law is k[NO][O₂]', 'Order equals molecularity'], a: 1, w: 'This reaction does happen to be k[NO]²[O₂], but that is known from experiment. In general coefficients do not give orders (e.g. 2NO₂ + F₂).'},
    {q: 'In a mechanism, a species formed in one step and used up in a later step is', o: ['a catalyst', 'an intermediate', 'a transition state', 'a product'], a: 1, w: 'An intermediate sits in an energy valley; a catalyst is used first and regenerated; a transition state is a peak, not isolable.'},
    {q: 'Pseudo-first-order constant k′ = k[H₂O]. With k = 1.0 × 10⁻⁴ L mol⁻¹ s⁻¹ and [H₂O] = 55.5 M, k′ is', o: ['5.55 × 10⁻³ s⁻¹', '1.8 × 10⁻⁶ s⁻¹', '5.55 × 10⁻³ L mol⁻¹ s⁻¹', '55.5 s⁻¹'], a: 0, w: 'k′ = 1.0 × 10⁻⁴ × 55.5 = 5.55 × 10⁻³, unit s⁻¹ (first order).'}
  ],
  exam: [
    {q: 'Distinguish between order and molecularity of a reaction with examples. What are pseudo-first-order reactions? Explain with one example.', m: 10, ans: String.raw`<p><b>Order</b> (3 marks): sum of the powers of the concentration terms in the experimentally found rate law. It is experimental, can be 0, fractional or negative, applies to the overall reaction and can change with conditions. Example: decomposition of CH$_3$CHO has order 3/2; NH$_3$ on hot Pt is zero order.</p>
<p><b>Molecularity</b> (3 marks): number of reacting species that collide simultaneously in an elementary step. It is theoretical, always 1, 2 or 3, never zero, and refers to a single step. Example: in 2NO$_2$ + F$_2$ → 2NO$_2$F, the slow step NO$_2$ + F$_2$ → NO$_2$F + F is bimolecular.</p>
<p><b>Pseudo-first-order</b> (4 marks): a reaction of higher order that behaves as first order because one reactant is in large excess and its concentration is effectively constant. Example: acid hydrolysis of ethyl acetate, CH$_3$COOC$_2$H$_5$ + H$_2$O $\xrightarrow{H^+}$ CH$_3$COOH + C$_2$H$_5$OH. True rate = k[ester][H$_2$O]; since [H$_2$O] ≈ 55.5 M stays constant, rate = k'[ester] with k' = k[H$_2$O]. Molecularity 2, order 1. Another: inversion of cane sugar.</p>`},
    {q: String.raw`For 2NO + O$_2$ → 2NO$_2$ the following initial rates were measured: [NO] = 0.010 M, [O$_2$] = 0.010 M, rate = $2.5 \times 10^{-5}$ M s$^{-1}$; [NO] = 0.020 M, [O$_2$] = 0.010 M, rate = $1.0 \times 10^{-4}$ M s$^{-1}$; [NO] = 0.010 M, [O$_2$] = 0.020 M, rate = $5.0 \times 10^{-5}$ M s$^{-1}$. Find the rate law, the overall order and k.`, m: 10, ans: String.raw`<p>Let rate = k[NO]$^m$[O$_2$]$^n$.</p>
<p>Expts 1 and 2 ([O$_2$] fixed): $\frac{1.0 \times 10^{-4}}{2.5 \times 10^{-5}} = 4 = 2^m$, so m = 2. (3 marks)</p>
<p>Expts 1 and 3 ([NO] fixed): $\frac{5.0 \times 10^{-5}}{2.5 \times 10^{-5}} = 2 = 2^n$, so n = 1. (3 marks)</p>
<p>Rate = k[NO]$^2$[O$_2$]; overall order 3. (1 mark)</p>
<p>$k = \frac{2.5 \times 10^{-5}}{(0.010)^2(0.010)} = \frac{2.5 \times 10^{-5}}{1.0 \times 10^{-6}} = 25$ L$^2$ mol$^{-2}$ s$^{-1}$. (3 marks)</p>`},
    {q: 'Define rate of reaction, rate constant and order. Derive the general unit of the rate constant for an n-th order reaction and write units for n = 0, 1, 2 and 3.', m: 5, ans: String.raw`<p><b>Rate</b>: change in concentration of a reactant or product per unit time, divided by its stoichiometric coefficient. <b>Rate constant</b> k: proportionality constant in the rate law; equals the rate when all concentrations are unity; depends on temperature and catalyst. <b>Order</b>: sum of the exponents in the experimental rate law.</p>
<p>Rate = k[A]$^n$, so $k = \frac{\text{rate}}{[\text{A}]^n} = \frac{\text{mol L}^{-1}\,\text{s}^{-1}}{(\text{mol L}^{-1})^n} = (\text{mol L}^{-1})^{1-n}\,\text{s}^{-1}$.</p>
<p>n = 0: mol L$^{-1}$ s$^{-1}$; n = 1: s$^{-1}$; n = 2: L mol$^{-1}$ s$^{-1}$; n = 3: L$^2$ mol$^{-2}$ s$^{-1}$.</p>`},
    {q: 'Define reaction rate, rate law, order and molecularity. Explain the differences between order and molecularity with suitable examples. (Asked in CAT-1 B2 2026-27, Q5)', m: 10, ans: String.raw`<p><b>Reaction rate</b> (1.5 marks): $-\frac1a\frac{d[\text{A}]}{dt} = \frac1c\frac{d[\text{C}]}{dt}$ for aA → cC; mol L$^{-1}$ s$^{-1}$.</p>
<p><b>Rate law</b> (1.5 marks): experimental relation rate = k[A]$^m$[B]$^n$, k = rate constant.</p>
<p><b>Order</b> (1.5 marks): m + n, the sum of exponents in the rate law.</p>
<p><b>Molecularity</b> (1.5 marks): number of particles colliding in an elementary step.</p>
<div class="tw"><table><tr><th class="l">Order</th><th class="l">Molecularity</th></tr>
<tr><td class="l">experimental</td><td class="l">theoretical, from the mechanism</td></tr>
<tr><td class="l">0, integer, fraction or negative</td><td class="l">1, 2 or 3 only</td></tr>
<tr><td class="l">for the overall reaction</td><td class="l">for each elementary step</td></tr>
<tr><td class="l">can change with conditions</td><td class="l">fixed for a step</td></tr>
<tr><td class="l">e.g. CH$_3$CHO → CH$_4$ + CO: 3/2; NH$_3$ on Pt: 0</td><td class="l">e.g. 2HI → H$_2$ + I$_2$: bimolecular; O$_3$ → O$_2$ + O: unimolecular</td></tr></table></div>
<p>(4 marks for at least four differences with examples; pseudo-first-order hydrolysis of ethyl acetate, order 1 and molecularity 2, is an excellent example.)</p>`},
    {q: '(a) Why can the order of a reaction be fractional or zero, while molecularity is always a whole number? Explain with suitable examples. (CAT-1 D1 2025-26, Q4a) (b) Why does increasing concentration increase the reaction rate for most reactions? (CAT-1 B2 2026-27, Q4a)', m: 10, ans: String.raw`<p>(a) (5 marks) Molecularity is the number of molecules that actually collide in one elementary step, so it is a counting number: 1, 2 or 3 (never 0 or 2.5). Order is an experimental exponent for the overall reaction and reflects the whole mechanism and conditions. Zero order: rate independent of concentration when something else limits it, e.g. 2NH$_3$ → N$_2$ + 3H$_2$ on hot Pt (surface saturated) or the photochemical H$_2$ + Cl$_2$ reaction (light-limited). Fractional order: arises from chain reactions or a fast pre-equilibrium, e.g. CH$_3$CHO → CH$_4$ + CO, rate = k[CH$_3$CHO]$^{3/2}$; H$_2$ + Br$_2$ → 2HBr has order 1/2 in Br$_2$ initially.</p>
<p>(b) (5 marks) By collision theory, rate = (collision frequency) × (fraction with $E \ge E_a$) × (orientation factor). Collision frequency $Z_{AB}$ is proportional to [A][B]: more molecules per unit volume collide more often. Temperature, and hence the energy fraction $e^{-E_a/RT}$, is unchanged, so the number of effective collisions per second rises in proportion. For gases, higher pressure means higher concentration. Exceptions: zero-order reactions and species that do not appear in the rate law (they react after the slow step).</p>`},
    {q: 'Define the rate of a chemical reaction. How does the concentration of reactants affect the rate? Derive the general rate expression for the reaction A + B → C + D, and explain the difference between rate law and rate constant. How can the order be determined experimentally? (Question bank Q9, Q14)', m: 10, ans: String.raw`<p><b>Rate</b> (2 marks): for A + B → C + D, all coefficients are 1, so rate $= -\frac{d[\text{A}]}{dt} = -\frac{d[\text{B}]}{dt} = \frac{d[\text{C}]}{dt} = \frac{d[\text{D}]}{dt}$.</p>
<p><b>Concentration dependence</b> (2 marks): by the law of mass action rate ∝ [A]$^m$[B]$^n$, so rate = k[A]$^m$[B]$^n$; for a single elementary bimolecular step m = n = 1: rate = k[A][B].</p>
<p><b>Rate law vs rate constant</b> (2 marks): the rate law is the whole equation linking rate to concentrations; the rate constant k is the proportionality constant in it, fixed at a given T (and catalyst), equal to the rate at unit concentrations, with units $(\text{mol L}^{-1})^{1-n}$ s$^{-1}$.</p>
<p><b>Determining order</b> (4 marks): (i) initial-rate method: vary one concentration, $n = \log(r_2/r_1)/\log(c_2/c_1)$; (ii) integrated-rate (graphical) method: linear [A]-t (zero), ln[A]-t (first), 1/[A]-t (second); (iii) half-life method: $t_{1/2} \propto [\text{A}]_0^{1-n}$; (iv) isolation method: excess of all but one reactant.</p>`},
    {q: 'For the mechanism step 1 (slow): NO₂ + F₂ → NO₂F + F; step 2 (fast): NO₂ + F → NO₂F, write the overall reaction, the rate law, the order and the molecularity of each step. Sketch the energy profile and mark the rate-determining step and the intermediate.', m: 5, ans: String.raw`<p>Overall (adding steps, F cancels): 2NO$_2$ + F$_2$ → 2NO$_2$F. (1 mark)</p>
<p>Rate law from the slow step: rate = k[NO$_2$][F$_2$]; order 2. (2 marks)</p>
<p>Both steps are bimolecular (two species collide). (1 mark)</p>
<p>Energy profile (1 mark): two humps; the first (higher, step 1) is the rate-determining transition state; F sits in the valley between them as the intermediate; products lower than reactants if exothermic.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm1-7',
  mod: 1,
  title: 'Integrated rate equations and half-life',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Integrating the rate law gives concentration as a function of time. These three equations (zero, first and second order) and their half-lives are the most common kinetics numericals in CAT and FAT: almost every CAT-1 paper has a 5-mark first-order half-life question.</p>

<div class="cards">
<div class="card2 green"><b>Zero order</b>[A] falls in a straight line; $t_{1/2} = [\text{A}]_0/2k$ shrinks as the reaction proceeds.</div>
<div class="card2 blue"><b>First order</b>[A] falls exponentially; $t_{1/2} = 0.693/k$ is constant.</div>
<div class="card2 purple"><b>Second order</b>[A] falls more slowly later; $t_{1/2} = 1/k[\text{A}]_0$ doubles each time.</div>
</div>

<h2>1. Zero-order reaction</h2>
<ol>
<li>Rate law: $-\frac{d[\text{A}]}{dt} = k$.</li>
<li>Integrate from $[\text{A}]_0$ at t = 0 to [A] at t: $[\text{A}] - [\text{A}]_0 = -kt$.</li>
<li>Half-life: put $[\text{A}] = [\text{A}]_0/2$: $t_{1/2} = \frac{[\text{A}]_0}{2k}$. Reaction is complete at $t = [\text{A}]_0/k$.</li>
</ol>
<p>Examples: decomposition of NH$_3$ on hot Pt, of HI on gold; photochemical H$_2$ + Cl$_2$ → 2HCl.</p>

<h2>2. First-order reaction</h2>
<p class="sol">Derivation (click through)</p>
<div class="steps">
<div class="st">Step 1. Rate law: $-\frac{d[\text{A}]}{dt} = k[\text{A}]$. Separate variables: $\frac{d[\text{A}]}{[\text{A}]} = -k\,dt$.</div>
<div class="st">Step 2. Integrate from $[\text{A}]_0$ (t = 0) to [A] (t): $\int_{[\text{A}]_0}^{[\text{A}]}\frac{d[\text{A}]}{[\text{A}]} = -k\int_0^t dt$, so $\ln[\text{A}] - \ln[\text{A}]_0 = -kt$.</div>
<div class="st">Step 3. Rearrange: $\ln\frac{[\text{A}]_0}{[\text{A}]} = kt$, or $[\text{A}] = [\text{A}]_0e^{-kt}$, or $\ln[\text{A}] = \ln[\text{A}]_0 - kt$ (straight line, slope −k).</div>
<div class="st">Step 4. With a = initial amount and x = amount reacted: $k = \frac{2.303}{t}\log\frac{a}{a - x}$. Any quantity proportional to concentration (mass, pressure, absorbance, titre) can be used, because only the ratio enters.</div>
<div class="st">Step 5. Half-life: at $t_{1/2}$, $a - x = a/2$, so $kt_{1/2} = \ln 2 = 0.693$ and $t_{1/2} = \frac{0.693}{k}$, independent of the initial concentration.</div>
</div>
<p>Examples: 2N$_2$O$_5$ → 4NO$_2$ + O$_2$; SO$_2$Cl$_2$ → SO$_2$ + Cl$_2$; radioactive decay; (CH$_3$)$_2$O → CH$_4$ + H$_2$ + CO; H$_2$O$_2$ decomposition.</p>

<h2>3. Second-order reaction (one reactant, or A + B with equal initial concentrations)</h2>
<ol>
<li>Rate law: $-\frac{d[\text{A}]}{dt} = k[\text{A}]^2$, so $\frac{d[\text{A}]}{[\text{A}]^2} = -k\,dt$.</li>
<li>Integrate: $\frac{1}{[\text{A}]} - \frac{1}{[\text{A}]_0} = kt$; in a, x form $k = \frac{1}{t}\cdot\frac{x}{a(a - x)}$.</li>
<li>Half-life: $\frac{2}{[\text{A}]_0} - \frac{1}{[\text{A}]_0} = kt_{1/2}$, so $t_{1/2} = \frac{1}{k[\text{A}]_0}$.</li>
<li>For A + B with unequal initial concentrations a and b: $k = \frac{2.303}{t(a - b)}\log\frac{b(a - x)}{a(b - x)}$.</li>
</ol>
<p>Examples: 2NO$_2$ → 2NO + O$_2$; 2HI → H$_2$ + I$_2$; alkaline hydrolysis (saponification) of ethyl acetate, CH$_3$COOC$_2$H$_5$ + OH$^-$.</p>

<div class="box formula"><p class="t">Summary to memorise</p>
<div class="tw"><table>
<tr><th>Order</th><th>Differential form</th><th>Integrated form</th><th>Linear plot</th><th>Slope</th><th>$t_{1/2}$</th></tr>
<tr><td class="g">0</td><td>$-\frac{d[\text{A}]}{dt} = k$</td><td>$[\text{A}] = [\text{A}]_0 - kt$</td><td>[A] vs t</td><td>−k</td><td>$\dfrac{[\text{A}]_0}{2k}$</td></tr>
<tr><td class="b">1</td><td>$-\frac{d[\text{A}]}{dt} = k[\text{A}]$</td><td>$\ln\dfrac{[\text{A}]_0}{[\text{A}]} = kt$</td><td>ln[A] vs t</td><td>−k</td><td>$\dfrac{0.693}{k}$</td></tr>
<tr><td class="p">2</td><td>$-\frac{d[\text{A}]}{dt} = k[\text{A}]^2$</td><td>$\dfrac{1}{[\text{A}]} - \dfrac{1}{[\text{A}]_0} = kt$</td><td>1/[A] vs t</td><td>+k</td><td>$\dfrac{1}{k[\text{A}]_0}$</td></tr>
</table></div>
<p>General: $t_{1/2} \propto [\text{A}]_0^{\,1-n}$. Half-life method for order: $n = 1 + \dfrac{\log(t_1/t_2)}{\log(a_2/a_1)}$.</p>
<p>First order shortcuts: fraction left after N half-lives $= (1/2)^N$; 75 % completion $= 2t_{1/2}$; 87.5 % $= 3t_{1/2}$; 99 % $\approx 6.64\,t_{1/2}$; 99.9 % completion $\approx 10\,t_{1/2}$.</p>
</div>

<svg viewBox="0 0 480 170" class="fig" role="img" aria-label="Three linear plots: [A] vs t falling for zero order, ln[A] vs t falling for first order, 1/[A] vs t rising for second order">
<g fill="none" stroke="currentColor">
<polyline points="20,20 20,140 140,140"/>
<polyline points="180,20 180,140 300,140"/>
<polyline points="340,20 340,140 460,140"/>
</g>
<line x1="25" y1="35" x2="130" y2="125" class="s-green" stroke-width="3"/>
<line x1="185" y1="35" x2="290" y2="125" class="s-blue" stroke-width="3"/>
<line x1="345" y1="125" x2="450" y2="35" class="s-purple" stroke-width="3"/>
<text x="80" y="160" font-size="12" text-anchor="middle" class="t-green">Zero: [A] vs t</text>
<text x="240" y="160" font-size="12" text-anchor="middle" class="t-blue">First: ln[A] vs t</text>
<text x="400" y="160" font-size="12" text-anchor="middle" class="t-purple">Second: 1/[A] vs t</text>
<text x="95" y="60" font-size="11" class="t-green">slope −k</text>
<text x="255" y="60" font-size="11" class="t-blue">slope −k</text>
<text x="350" y="60" font-size="11" class="t-purple">slope +k</text>
<text x="24" y="32" font-size="10" class="t-mute">[A]₀</text>
<text x="184" y="32" font-size="10" class="t-mute">ln[A]₀</text>
<text x="350" y="138" font-size="10" class="t-mute">1/[A]₀</text>
</svg>

<h3>Concentration-time curves and half-lives</h3>
<svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Concentration against time for zero, first and second order from the same start and same initial rate; first-order half-lives are equal, second-order half-lives double">
<line x1="60" y1="200" x2="530" y2="200" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="200" x2="60" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="528" y="218" text-anchor="end" font-size="12" fill="currentColor">time (units of 1/k)</text>
<text x="52" y="34" text-anchor="end" font-size="11" class="t-mute">[A]₀</text>
<text x="52" y="119" text-anchor="end" font-size="11" class="t-mute">[A]₀/2</text>
<text x="52" y="161" text-anchor="end" font-size="11" class="t-mute">[A]₀/4</text>
<line x1="60" y1="115" x2="510" y2="115" class="s-gray" stroke-dasharray="3 4"/>
<line x1="60" y1="157.5" x2="510" y2="157.5" class="s-gray" stroke-dasharray="3 4"/>
<path d="M60.0 30.0 L135.0 115.0 L210.0 200.0" fill="none" class="s-green" stroke-width="3"/>
<path d="M60.0 30.0 L75.0 46.2 L90.0 60.8 L105.0 74.1 L120.0 86.0 L135.0 96.9 L150.0 106.7 L165.0 115.6 L180.0 123.6 L195.0 130.9 L210.0 137.5 L225.0 143.4 L240.0 148.8 L255.0 153.7 L270.0 158.1 L285.0 162.1 L300.0 165.7 L315.0 168.9 L330.0 171.9 L345.0 174.6 L360.0 177.0 L375.0 179.2 L390.0 181.2 L405.0 183.0 L420.0 184.6 L435.0 186.0 L450.0 187.4 L465.0 188.6 L480.0 189.7 L495.0 190.6 L510.0 191.5" fill="none" class="s-blue" stroke-width="3"/>
<path d="M60.0 30.0 L75.0 45.5 L90.0 58.3 L105.0 69.2 L120.0 78.6 L135.0 86.7 L150.0 93.8 L165.0 100.0 L180.0 105.6 L195.0 110.5 L210.0 115.0 L225.0 119.0 L240.0 122.7 L255.0 126.1 L270.0 129.2 L285.0 132.0 L300.0 134.6 L315.0 137.0 L330.0 139.3 L345.0 141.4 L360.0 143.3 L375.0 145.2 L390.0 146.9 L405.0 148.5 L420.0 150.0 L435.0 151.4 L450.0 152.8 L465.0 154.1 L480.0 155.3 L495.0 156.4 L510.0 157.5" fill="none" class="s-purple" stroke-width="3"/>
<circle cx="164" cy="115" r="4" class="d-blue"/><circle cx="267.9" cy="157.5" r="4" class="d-blue"/><circle cx="371.9" cy="178.8" r="4" class="d-blue"/>
<circle cx="210" cy="115" r="4" class="d-purple"/><circle cx="510" cy="157.5" r="4" class="d-purple"/>
<circle cx="135" cy="115" r="4" class="d-green"/>
<text x="140" y="190" font-size="11" class="t-green">zero order: hits 0</text>
<text x="300" y="185" font-size="11" class="t-blue">first: t½ = 0.69, 0.69, 0.69</text>
<text x="300" y="98" font-size="11" class="t-purple">second: t½ = 1, then 2</text>
</svg>
<p>All three start at the same $[\text{A}]_0$ with the same initial rate. Zero order keeps its initial pace and runs out; first order halves in equal time steps; second order slows down most, because its rate depends on $[\text{A}]^2$.</p>

<div class="tool"><p class="tt">Kinetics calculator <span>order 0, 1 or 2; use consistent units</span></p>
<div class="row"><label>Order <select data-x="ord"><option value="0">0</option><option value="1" selected>1</option><option value="2">2</option></select></label>
<label>[A]0 (M) <input data-x="a0" type="number" value="0.50" step="any"></label></div>
<div class="row"><label>k <input data-x="k" type="number" value="6.2e-4" step="any"></label>
<label>t <input data-x="t" type="number" value="1800" step="any"></label>
<button class="btn" data-x="fwd">[A] at t and t½ from k</button></div>
<div class="row"><label>[A] at time t (M) <input data-x="at" type="number" value="0.1638" step="any"></label>
<button class="btn" data-x="rev">k from [A]0, [A], t</button></div>
<div class="out" data-x="out">Units: if k is in s⁻¹ (first order), t is in s. Second-order k is in L mol⁻¹ (time)⁻¹.</div>
</div>

<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">N$_2$O$_5$ decomposes by first-order kinetics with $k = 6.2 \times 10^{-4}$ s$^{-1}$. Find (a) the half-life, (b) the time for 75 % decomposition, (c) [N$_2$O$_5$] after 30 min if it starts at 0.50 M.</p>
<p class="sol">Solution</p>
<ol><li>(a) $t_{1/2} = 0.693/k = 0.6931/6.2 \times 10^{-4} = 1118$ s (18.6 min).</li>
<li>(b) 75 % gone means 25 % left = two half-lives: $t = 2 \times 1118 = 2236$ s.</li>
<li>(c) t = 1800 s: $kt = 1.116$; $[\text{A}] = 0.50\,e^{-1.116} = 0.50 \times 0.3276 = 0.164$ M.</li></ol>
<p class="ans">Answer: $t_{1/2} = 1.12 \times 10^3$ s; $t_{75\%} = 2.24 \times 10^3$ s; [N$_2$O$_5$] = 0.164 M after 30 min.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A first-order reaction is 20 % complete in 10 min. Find k and the time for 80 % completion.</p>
<p class="sol">Solution</p>
<ol><li>20 % complete: $[\text{A}]/[\text{A}]_0 = 0.80$. $k = \frac{1}{10}\ln\frac{1}{0.80} = \frac{0.2231}{10} = 0.02231$ min$^{-1}$.</li>
<li>80 % complete: $[\text{A}]/[\text{A}]_0 = 0.20$. $t = \frac{\ln 5}{k} = \frac{1.6094}{0.02231} = 72.1$ min.</li></ol>
<p class="ans">Answer: k = 0.0223 min$^{-1}$; 80 % completion takes 72.1 min.</p></div>

<div class="wex"><p class="lab">Worked example 3 (CAT-1 B1 2026-27, Q4b)</p>
<p class="q">The half-life period of a first-order reaction is 15 minutes. Calculate the rate constant and the time taken to complete 80 % of the reaction.</p>
<p class="sol">Solution</p>
<ol><li>$k = \frac{0.693}{15} = 0.0462$ min$^{-1}$ ($7.70 \times 10^{-4}$ s$^{-1}$).</li>
<li>80 % complete: a − x = 0.20a. $t = \frac{2.303}{k}\log\frac{a}{0.2a} = \frac{2.303 \times 0.6990}{0.04621} = 34.8$ min.</li></ol>
<p class="ans">Answer: k = 0.0462 min$^{-1}$; t$_{80\%}$ = 34.8 min (between 2 and 3 half-lives, as expected).</p></div>

<div class="wex"><p class="lab">Worked example 4 (CAT-1 G1 2025-26, Q4b)</p>
<p class="q">Ammonium nitrate decomposes thermally by first-order kinetics. When 5.0 g is heated at 80 °C for 15 minutes, only 0.5 g remains undecomposed. Calculate k and $t_{1/2}$.</p>
<p class="sol">Solution</p>
<ol><li>Mass is proportional to amount, so $k = \frac{2.303}{t}\log\frac{a}{a - x} = \frac{2.303}{15}\log\frac{5.0}{0.5} = \frac{2.303 \times 1}{15} = 0.1535$ min$^{-1}$.</li>
<li>$t_{1/2} = \frac{0.693}{0.1535} = 4.52$ min.</li></ol>
<p class="ans">Answer: k = 0.154 min$^{-1}$ ($2.56 \times 10^{-3}$ s$^{-1}$); $t_{1/2}$ = 4.5 min.</p></div>

<div class="wex"><p class="lab">Worked example 5 (CAT-1 D1 2025-26, Q4b)</p>
<p class="q">A first-order reaction takes 12 hours for 70 % completion. Calculate the time required for 90 % completion.</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. 70 % complete: a − x = 0.30a. $k = \frac{2.303}{12}\log\frac{1}{0.30} = \frac{2.303 \times 0.5229}{12} = 0.1003$ h$^{-1}$.</div>
<div class="st">Step 2. 90 % complete: a − x = 0.10a. $t = \frac{2.303}{k}\log 10 = \frac{2.303}{0.1003} = 22.95$ h.</div>
<div class="st">Step 3. Shortcut, no k needed: $\frac{t_{90}}{t_{70}} = \frac{\log 10}{\log(1/0.3)} = \frac{1}{0.5229} = 1.912$, so $t_{90} = 12 \times 1.912 = 22.9$ h.</div>
</div>
<p class="ans">Answer: about 23.0 h.</p></div>

<div class="wex"><p class="lab">Worked example 6 (CAT-1 D1 2026-27, Q4b)</p>
<p class="q">A first-order reaction is 50 % complete in 7 h. How long will it take to reach 80 % completion?</p>
<p class="sol">Solution</p>
<ol><li>$t_{1/2} = 7$ h, so $k = 0.693/7 = 0.0990$ h$^{-1}$.</li>
<li>$t_{80} = \frac{\ln 5}{k} = \frac{1.6094}{0.0990} = 16.3$ h.</li></ol>
<p class="ans">Answer: 16.3 h (check: 75 % would be 14 h, so 80 % a little more makes sense).</p></div>

<div class="wex"><p class="lab">Worked example 7 (CAT-1 D2 2025-26, Q4b)</p>
<p class="q">A → products follows first-order kinetics. [A] falls from 0.4 mol/L to 0.1 mol/L in 60 minutes. Calculate k and $t_{1/2}$.</p>
<p class="sol">Solution</p>
<ol><li>$k = \frac{2.303}{60}\log\frac{0.4}{0.1} = \frac{2.303 \times 0.6021}{60} = 0.0231$ min$^{-1}$ ($3.85 \times 10^{-4}$ s$^{-1}$).</li>
<li>$t_{1/2} = 0.693/0.0231 = 30$ min. Check: 0.4 → 0.2 → 0.1 is exactly two half-lives in 60 min.</li></ol>
<p class="ans">Answer: k = 0.0231 min$^{-1}$; $t_{1/2}$ = 30 min.</p></div>

<div class="wex"><p class="lab">Worked example 8 (FAT G1 Nov 2025, Q8b)</p>
<p class="q">The half-life of the first-order gaseous reaction SO$_2$Cl$_2$ → SO$_2$ + Cl$_2$ is 8 minutes. How long will it take for [SO$_2$Cl$_2$] to fall to 1 % of its initial value?</p>
<p class="sol">Solution</p>
<ol><li>$k = 0.693/8 = 0.0866$ min$^{-1}$.</li>
<li>$t = \frac{2.303}{k}\log\frac{100}{1} = \frac{2.303 \times 2}{0.0866} = 53.2$ min (= 6.64 half-lives).</li></ol>
<p class="ans">Answer: about 53 min.</p></div>

<div class="wex"><p class="lab">Worked example 9 (from your class slides, model numericals 1 and 2)</p>
<p class="q">(a) The half-life of a first-order reaction is 10 min. What is k? (b) 3.0 g of A decomposes by first-order kinetics; after 36 min, 0.375 g is left. Find the half-life.</p>
<p class="sol">Solution</p>
<ol><li>(a) $k = 0.693/10 = 0.0693$ min$^{-1}$ $= 1.16 \times 10^{-3}$ s$^{-1}$.</li>
<li>(b) $0.375/3.0 = 1/8 = (1/2)^3$: three half-lives in 36 min, so $t_{1/2} = 12$ min. By formula: $k = \frac{\ln 8}{36} = 0.0578$ min$^{-1}$, $t_{1/2} = 0.693/0.0578 = 12.0$ min.</li></ol>
<p class="ans">Answer: (a) 0.0693 min$^{-1}$; (b) 12 min.</p></div>

<div class="wex"><p class="lab">Worked example 10 (from your class slides, model numerical 3)</p>
<p class="q">(CH$_3$)$_2$O(g) → CH$_4$ + H$_2$ + CO at 510 °C is first order with $k = 6.8 \times 10^{-4}$ s$^{-1}$. If the initial pressure of (CH$_3$)$_2$O is 135 torr, what is its pressure after 1420 s?</p>
<p class="sol">Solution</p>
<ol><li>Pressure is proportional to concentration: $\ln P = \ln P_0 - kt = \ln 135 - (6.8 \times 10^{-4})(1420) = 4.905 - 0.966 = 3.940$.</li>
<li>$P = e^{3.940} = 51.4$ torr.</li></ol>
<p class="ans">Answer: 51.4 torr (the slide gives 51.37 torr).</p></div>

<div class="wex"><p class="lab">Worked example 11 (from your class slides, model numerical 5: graphical method)</p>
<p class="q">For NO$_2$ → NO + ½O$_2$ at 300 °C: t = 0, 50, 100, 200, 300 s; [NO$_2$] = 0.01000, 0.00787, 0.00649, 0.00481, 0.00380 M. Is it first or second order?</p>
<div class="tw"><table><tr><th>t (s)</th><th>[NO$_2$] (M)</th><th>ln[NO$_2$]</th><th>1/[NO$_2$] (M$^{-1}$)</th></tr>
<tr><td>0</td><td>0.01000</td><td class="r">−4.605</td><td class="g">100</td></tr>
<tr><td>50</td><td>0.00787</td><td class="r">−4.845</td><td class="g">127</td></tr>
<tr><td>100</td><td>0.00649</td><td class="r">−5.037</td><td class="g">154</td></tr>
<tr><td>200</td><td>0.00481</td><td class="r">−5.337</td><td class="g">208</td></tr>
<tr><td>300</td><td>0.00380</td><td class="r">−5.573</td><td class="g">263</td></tr></table></div>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="ln of NO2 concentration against time is curved; 1 over NO2 concentration against time is a straight line">
<line x1="40" y1="180" x2="240" y2="180" stroke="currentColor"/><line x1="40" y1="180" x2="40" y2="20" stroke="currentColor"/>
<line x1="320" y1="180" x2="520" y2="180" stroke="currentColor"/><line x1="320" y1="180" x2="320" y2="20" stroke="currentColor"/>
<path d="M40 30.7 L70 64.3 L100 91.2 L160 133.2 L220 166.2" fill="none" class="s-red" stroke-width="2"/>
<circle cx="40" cy="30.7" r="4" class="d-red"/><circle cx="70" cy="64.3" r="4" class="d-red"/><circle cx="100" cy="91.2" r="4" class="d-red"/><circle cx="160" cy="133.2" r="4" class="d-red"/><circle cx="220" cy="166.2" r="4" class="d-red"/>
<line x1="40" y1="30.7" x2="220" y2="166.2" class="s-gray" stroke-dasharray="4 4"/>
<line x1="320" y1="170.1" x2="500" y2="36" class="s-green" stroke-width="2"/>
<circle cx="320" cy="170" r="4" class="d-green"/><circle cx="350" cy="147.7" r="4" class="d-green"/><circle cx="380" cy="125.5" r="4" class="d-green"/><circle cx="440" cy="81.1" r="4" class="d-green"/><circle cx="500" cy="35.6" r="4" class="d-green"/>
<text x="140" y="16" text-anchor="middle" font-size="12" class="t-red">ln[NO₂] vs t: curved</text>
<text x="420" y="16" text-anchor="middle" font-size="12" class="t-green">1/[NO₂] vs t: straight</text>
<text x="140" y="196" text-anchor="middle" font-size="11" class="t-mute">t (s)</text>
<text x="420" y="196" text-anchor="middle" font-size="11" class="t-mute">t (s)</text>
<text x="430" y="150" font-size="11" class="t-green">slope = k</text>
</svg>
<p class="sol">Solution</p>
<ol><li>ln[NO$_2$] falls by 0.240 in the first 50 s but only 0.236 in the last 100 s: the slope is not constant, so not first order (points sag off the dashed chord).</li>
<li>1/[NO$_2$] rises by about 27 per 50 s throughout: linear, so second order.</li>
<li>Slope (least squares) = 0.543 M$^{-1}$ s$^{-1}$ = k; e.g. (263 − 100)/300 = 0.543.</li></ol>
<p class="ans">Answer: second order, rate = k[NO$_2$]$^2$, k = 0.543 M$^{-1}$ s$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 12 (second order)</p>
<p class="q">2NO$_2$ → 2NO + O$_2$ is second order in NO$_2$ with k = 0.54 L mol$^{-1}$ s$^{-1}$ (rate = −d[NO$_2$]/dt). Starting at 0.050 M, find the half-life and [NO$_2$] after 60 s.</p>
<p class="sol">Solution</p>
<ol><li>$t_{1/2} = \frac{1}{k[\text{A}]_0} = \frac{1}{(0.54)(0.050)} = 37.0$ s.</li>
<li>$\frac{1}{[\text{A}]} = \frac{1}{0.050} + (0.54)(60) = 20.0 + 32.4 = 52.4$ L mol$^{-1}$.</li>
<li>$[\text{A}] = 1/52.4 = 0.0191$ M.</li></ol>
<p class="ans">Answer: $t_{1/2} = 37.0$ s; [NO$_2$] = 0.0191 M after 60 s (note: the second half-life, from 0.025 M, would be 74 s, twice as long).</p></div>

<div class="wex"><p class="lab">Worked example 13 (zero order)</p>
<p class="q">A gas decomposes on a metal surface by zero-order kinetics with $k = 2.0 \times 10^{-4}$ mol L$^{-1}$ s$^{-1}$. If $[\text{A}]_0 = 0.10$ M, find $t_{1/2}$, the time for complete reaction and [A] after 200 s.</p>
<p class="sol">Solution</p>
<ol><li>$t_{1/2} = \frac{[\text{A}]_0}{2k} = \frac{0.10}{4.0 \times 10^{-4}} = 250$ s.</li>
<li>Complete when [A] = 0: $t = [\text{A}]_0/k = 500$ s.</li>
<li>$[\text{A}] = 0.10 - (2.0 \times 10^{-4})(200) = 0.060$ M.</li></ol>
<p class="ans">Answer: 250 s, 500 s, 0.060 M. (The surface is saturated, so the rate does not depend on gas concentration.)</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: k = 4.5 × 10⁻³ s⁻¹ for a first-order reaction. Find t½. (CAT-1 B2 2026-27, Q4b)</button><div hidden><p>$t_{1/2} = 0.693/(4.5 \times 10^{-3}) = 154$ s (2.57 min).</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: ester hydrolysis has t½ = 30 min. Rate constant? (CAT-1 G2 2025-26, Q4b)</button><div hidden><p>$k = 0.693/30 = 0.0231$ min$^{-1}$ $= 3.85 \times 10^{-4}$ s$^{-1}$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: k = 2.31 × 10⁻⁵ s⁻¹. Half-life? (question bank Q26)</button><div hidden><p>$t_{1/2} = 0.693/(2.31 \times 10^{-5}) = 3.00 \times 10^4$ s ≈ 8.3 h.</p></div></div>

<details class="ans"><summary>Try yourself: half-life method</summary>
<p>The half-life of a reaction is 100 s when $[\text{A}]_0 = 0.10$ M and 50 s when $[\text{A}]_0 = 0.20$ M. Find the order.</p>
<p>$n = 1 + \frac{\log(100/50)}{\log(0.20/0.10)} = 1 + \frac{0.301}{0.301} = 2$. Second order ($t_{1/2}$ halves when $[\text{A}]_0$ doubles).</p>
</details>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>"% complete" means % reacted. 20 % complete leaves 80 %, so use $\ln(1/0.80)$, not $\ln(1/0.20)$.</li>
<li>Mixing time units: k in min$^{-1}$ with t in seconds.</li>
<li>Using $t_{1/2} = 0.693/k$ for a second-order reaction. Only first-order half-life is concentration independent.</li>
<li>Letting zero-order [A] go negative. After $t = [\text{A}]_0/k$ the reactant is used up.</li>
<li>Using log (base 10) without the 2.303 factor.</li>
<li>Thinking 90 % completion takes 0.9/0.5 = 1.8 half-lives. It takes $\log 10/\log 2 = 3.32$ half-lives.</li>
</ul></div>

<div class="box exam"><p class="t">Exam pattern</p>
<p>A 5-mark first-order numerical (k from $t_{1/2}$, time for x % completion, or k and $t_{1/2}$ from two amounts) appears in every CAT-1 paper seen (B1, B2 and D1 of 2026-27; G1, G2, D1 and D2 of 2025-26) and in FAT G1 Nov 2025. Longer questions ask for the differential and integrated forms with graphs (B1 Q5, D2 Q4a).</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">First-order integrated law</div><div class="bk">$k = \frac{2.303}{t}\log\frac{a}{a - x}$; $[\text{A}] = [\text{A}]_0e^{-kt}$.</div></div>
<div class="flip"><div class="fr">First-order $t_{1/2}$</div><div class="bk">$0.693/k$, independent of $[\text{A}]_0$.</div></div>
<div class="flip"><div class="fr">Zero-order $t_{1/2}$</div><div class="bk">$[\text{A}]_0/2k$; proportional to $[\text{A}]_0$.</div></div>
<div class="flip"><div class="fr">Second-order $t_{1/2}$</div><div class="bk">$1/(k[\text{A}]_0)$; doubles as each half-life passes.</div></div>
<div class="flip"><div class="fr">Straight-line plots</div><div class="bk">0: [A] vs t; 1: ln[A] vs t; 2: 1/[A] vs t.</div></div>
<div class="flip"><div class="fr">Time for 99.9 % (first order)</div><div class="bk">About 10 half-lives.</div></div>
<div class="flip"><div class="fr">Half-life method</div><div class="bk">$n = 1 + \log(t_1/t_2)/\log(a_2/a_1)$.</div></div>
</div>
`,
  quiz: [
    {q: 'A first-order reaction has t½ = 10 min. The fraction left after 30 min is', o: ['1/3', '1/6', '1/8', '1/9'], a: 2, w: '30 min = 3 half-lives: (1/2)³ = 1/8. 1/3 divides time linearly; 1/6 and 1/9 have no basis.'},
    {q: 'For which order is the half-life independent of initial concentration?', o: ['Zero', 'First', 'Second', 'Third'], a: 1, w: 't½ = 0.693/k for first order. Zero order t½ ∝ [A]0; second order t½ ∝ 1/[A]0.'},
    {q: 'A plot of 1/[A] against t is linear with positive slope for a', o: ['zero-order reaction', 'first-order reaction', 'second-order reaction', 'any order'], a: 2, w: '1/[A] = 1/[A]0 + kt. Zero order is linear in [A]; first order in ln[A].'},
    {q: 'For a zero-order reaction, doubling [A]0 makes t½', o: ['half', 'unchanged', 'double', 'four times'], a: 2, w: 't½ = [A]0/(2k) ∝ [A]0. Unchanged is first order; half is second order.'},
    {q: 'k = 0.0693 min⁻¹ for a first-order reaction. t½ is', o: ['0.1 min', '1 min', '10 min', '100 min'], a: 2, w: '0.693/0.0693 = 10 min.'},
    {q: 'Time for 99.9 % completion of a first-order reaction is about', o: ['3 t½', '5 t½', '10 t½', '100 t½'], a: 2, w: 'ln(1000)/ln 2 = 9.97, about 10 half-lives.'},
    {q: 'For a second-order reaction, if [A]0 is doubled, t½', o: ['doubles', 'halves', 'is unchanged', 'quadruples'], a: 1, w: 't½ = 1/(k[A]0), so doubling [A]0 halves t½.'},
    {q: 'A first-order reaction has t½ = 15 min. Time for 80 % completion is about', o: ['12 min', '24 min', '34.8 min', '60 min'], a: 2, w: 't = ln 5/k = 1.609 × 15/0.693 = 34.8 min. 12 min uses 0.8 × t½; 24 min is 1.6 t½.'},
    {q: '5.0 g of a substance becomes 0.5 g in 15 min (first order). k is', o: ['0.0462 min⁻¹', '0.1535 min⁻¹', '0.30 min⁻¹', '4.5 min⁻¹'], a: 1, w: 'k = ln(10)/15 = 2.303/15 = 0.1535 min⁻¹. 4.5 min is the half-life, not k.'},
    {q: '[A] falls from 0.4 M to 0.1 M in 60 min (first order). t½ is', o: ['15 min', '20 min', '30 min', '45 min'], a: 2, w: '0.4 → 0.2 → 0.1 is two half-lives in 60 min, so t½ = 30 min.'},
    {q: 'A first-order reaction is 50 % complete in 7 h. 75 % completion takes', o: ['10.5 h', '14 h', '21 h', '28 h'], a: 1, w: '75 % gone = two half-lives = 14 h. 10.5 h treats it as linear.'},
    {q: 'Units of k for a first-order reaction', o: ['mol L⁻¹ s⁻¹', 's⁻¹', 'L mol⁻¹ s⁻¹', 'depend on concentration units'], a: 1, w: 'Only time⁻¹, which is why any concentration-proportional quantity (mass, pressure) can be used.'},
    {q: 'For a zero-order reaction with [A]0 = 0.10 M and k = 2.0 × 10⁻⁴ M s⁻¹, the reaction is complete at', o: ['250 s', '500 s', '3466 s', 'never'], a: 1, w: 't = [A]0/k = 500 s; 250 s is t½. "Never" applies to first order (exponential decay).'},
    {q: 'Spot the error: "A first-order reaction is 20 % complete in 10 min, so k = (1/10) ln(1/0.20)."', o: ['No error', '20 % complete means 80 % left: k = (1/10) ln(1/0.80)', 'Must use log without 2.303', 'k = 0.20/10'], a: 1, w: '"Complete" refers to the amount reacted; the remaining fraction is 0.80, giving k = 0.0223 min⁻¹.'},
    {q: 'Data: 1/[NO₂] rises 100, 127, 154, 208, 263 M⁻¹ at t = 0, 50, 100, 200, 300 s. The reaction is', o: ['zero order', 'first order', 'second order, k ≈ 0.543 M⁻¹ s⁻¹', 'second order, k ≈ 1.84 M⁻¹ s⁻¹'], a: 2, w: '1/[A] vs t is linear with slope 163/300 = 0.543. 1.84 is the reciprocal of the slope.'}
  ],
  exam: [
    {q: 'Derive the integrated rate equation and half-life for a first-order reaction. A first-order reaction has a half-life of 30 min. Calculate the rate constant, the time for 90 % completion and the fraction remaining after 2 hours.', m: 10, ans: String.raw`<p><b>Derivation</b> (4 marks): $-\frac{d[\text{A}]}{dt} = k[\text{A}] \Rightarrow \int_{[\text{A}]_0}^{[\text{A}]}\frac{d[\text{A}]}{[\text{A}]} = -k\int_0^t dt \Rightarrow \ln\frac{[\text{A}]_0}{[\text{A}]} = kt$, or $k = \frac{2.303}{t}\log\frac{a}{a - x}$.</p>
<p>At $t_{1/2}$, $[\text{A}] = [\text{A}]_0/2$: $kt_{1/2} = \ln 2 \Rightarrow t_{1/2} = 0.693/k$ (independent of $[\text{A}]_0$). (2 marks)</p>
<p><b>Numerical</b> (4 marks): $k = 0.6931/30 = 0.0231$ min$^{-1}$.</p>
<p>90 % completion: $t = \frac{\ln 10}{k} = \frac{2.3026}{0.02310} = 99.7$ min.</p>
<p>2 h = 120 min = 4 half-lives: fraction left $= (1/2)^4 = 1/16 = 0.0625$ (6.25 %).</p>`},
    {q: 'Derive the integrated rate equation and half-life of a second-order reaction with one reactant. For such a reaction the concentration falls from 0.10 M to 0.050 M in 100 s. Find k, the half-life for this initial concentration, and the time for the concentration to reach 0.020 M.', m: 10, ans: String.raw`<p><b>Derivation</b> (5 marks): $-\frac{d[\text{A}]}{dt} = k[\text{A}]^2 \Rightarrow \int\frac{d[\text{A}]}{[\text{A}]^2} = -k\int dt \Rightarrow \frac{1}{[\text{A}]} - \frac{1}{[\text{A}]_0} = kt$. Put $[\text{A}] = [\text{A}]_0/2$: $t_{1/2} = \frac{1}{k[\text{A}]_0}$.</p>
<p><b>Numerical</b> (5 marks): $k = \frac{1}{t}\left(\frac{1}{[\text{A}]} - \frac{1}{[\text{A}]_0}\right) = \frac{1}{100}(20 - 10) = 0.10$ L mol$^{-1}$ s$^{-1}$.</p>
<p>$t_{1/2} = \frac{1}{(0.10)(0.10)} = 100$ s (consistent with the data).</p>
<p>To reach 0.020 M: $t = \frac{1}{k}\left(\frac{1}{0.020} - \frac{1}{0.10}\right) = \frac{50 - 10}{0.10} = 400$ s.</p>`},
    {q: 'Derive the integrated rate law and half-life for a zero-order reaction and give two examples. Explain how the half-life method is used to find the order of a reaction; if t½ is 100 s at [A]0 = 0.10 M and 50 s at 0.20 M, find the order.', m: 10, ans: String.raw`<p><b>Zero order</b> (4 marks): $-\frac{d[\text{A}]}{dt} = k \Rightarrow [\text{A}] = [\text{A}]_0 - kt$ (linear fall). At half-life $[\text{A}]_0/2 = [\text{A}]_0 - kt_{1/2} \Rightarrow t_{1/2} = \frac{[\text{A}]_0}{2k}$. Examples: decomposition of NH$_3$ on hot platinum; decomposition of HI on a gold surface; photochemical H$_2$ + Cl$_2$ → 2HCl.</p>
<p><b>Half-life method</b> (4 marks): for an n-th order reaction $t_{1/2} \propto [\text{A}]_0^{1-n}$. Measuring $t_1$ and $t_2$ at two initial concentrations $a_1$, $a_2$: $\frac{t_1}{t_2} = \left(\frac{a_2}{a_1}\right)^{n-1}$, so $n = 1 + \frac{\log(t_1/t_2)}{\log(a_2/a_1)}$.</p>
<p><b>Numerical</b> (2 marks): $n = 1 + \frac{\log(100/50)}{\log(0.20/0.10)} = 1 + 1 = 2$. Second order.</p>`},
    {q: 'For zero-order, first-order and second-order reactions: (i) write the differential rate equations with suitable examples; (ii) explain how the rate constants can be determined graphically by applying the straight-line equation. (Asked in CAT-1 B1 2026-27, Q5)', m: 10, ans: String.raw`<p><b>(i) Differential forms with examples</b> (4 marks)</p>
<p>Zero: $-\frac{d[\text{A}]}{dt} = k$, e.g. 2NH$_3$ → N$_2$ + 3H$_2$ on hot Pt.</p>
<p>First: $-\frac{d[\text{A}]}{dt} = k[\text{A}]$, e.g. 2N$_2$O$_5$ → 4NO$_2$ + O$_2$; SO$_2$Cl$_2$ → SO$_2$ + Cl$_2$.</p>
<p>Second: $-\frac{d[\text{A}]}{dt} = k[\text{A}]^2$ or $k[\text{A}][\text{B}]$, e.g. 2NO$_2$ → 2NO + O$_2$; CH$_3$COOC$_2$H$_5$ + NaOH.</p>
<p><b>(ii) Graphical determination</b> (6 marks). Compare each integrated form with y = mx + c:</p>
<div class="tw"><table><tr><th>Order</th><th>Equation</th><th>y</th><th>x</th><th>Slope</th><th>Intercept</th></tr>
<tr><td>0</td><td>$[\text{A}] = -kt + [\text{A}]_0$</td><td>[A]</td><td>t</td><td>−k</td><td>$[\text{A}]_0$</td></tr>
<tr><td>1</td><td>$\ln[\text{A}] = -kt + \ln[\text{A}]_0$ (or $\log[\text{A}] = -\frac{k}{2.303}t + \log[\text{A}]_0$)</td><td>ln[A]</td><td>t</td><td>−k (or −k/2.303)</td><td>$\ln[\text{A}]_0$</td></tr>
<tr><td>2</td><td>$\frac{1}{[\text{A}]} = kt + \frac{1}{[\text{A}]_0}$</td><td>1/[A]</td><td>t</td><td>+k</td><td>$1/[\text{A}]_0$</td></tr></table></div>
<p>Measure [A] at several times, plot all three; the one that gives a straight line fixes the order, and its slope gives k. Sketches: zero, falling line; first, falling line of ln[A]; second, rising line of 1/[A].</p>`},
    {q: '(a) The half-life period of a first-order reaction is 15 minutes. Calculate the rate constant and the time taken to complete 80 % of the reaction. (CAT-1 B1 2026-27, Q4b) (b) The decomposition of A → products follows first-order kinetics; [A] falls from 0.4 mol/L to 0.1 mol/L in 60 minutes. Calculate k and t½. (CAT-1 D2 2025-26, Q4b)', m: 10, ans: String.raw`<p>(a) (5 marks) $k = \frac{0.693}{15} = 0.0462$ min$^{-1}$. For 80 % completion, $[\text{A}]/[\text{A}]_0 = 0.20$: $t = \frac{2.303}{0.0462}\log 5 = \frac{2.303 \times 0.699}{0.0462} = 34.8$ min.</p>
<p>(b) (5 marks) $k = \frac{2.303}{60}\log\frac{0.4}{0.1} = \frac{2.303 \times 0.602}{60} = 0.0231$ min$^{-1}$ ($3.85 \times 10^{-4}$ s$^{-1}$). $t_{1/2} = \frac{0.693}{0.0231} = 30$ min (two half-lives in 60 min, 0.4 → 0.2 → 0.1).</p>`},
    {q: 'Explain the characteristics of a second-order reaction and how it differs from first-order and zero-order reactions using a concentration versus time plot. Illustrate your answer with the graphical methods used to represent each order. (Asked in CAT-1 D2 2025-26, Q4a)', m: 5, ans: String.raw`<p><b>Second order</b> (2 marks): rate = k[A]$^2$ (or k[A][B]); $\frac{1}{[\text{A}]} = \frac{1}{[\text{A}]_0} + kt$; k in L mol$^{-1}$ s$^{-1}$; $t_{1/2} = 1/k[\text{A}]_0$, so each successive half-life is twice as long; rate falls steeply as [A] falls.</p>
<p><b>[A] vs t</b> (1.5 marks): zero order is a straight falling line reaching zero at $[\text{A}]_0/k$; first order is an exponential decay with equal half-lives; second order falls fast at first and then tails off most slowly (longest tail).</p>
<p><b>Linear plots</b> (1.5 marks): zero, [A] vs t (slope −k); first, ln[A] vs t (slope −k); second, 1/[A] vs t (slope +k, intercept $1/[\text{A}]_0$).</p>`},
    {q: '(a) Ammonium nitrate decomposes by first-order kinetics. When 5.0 g is heated at 80 °C for 15 min, 0.5 g remains undecomposed. Calculate k and t½. (CAT-1 G1 2025-26, Q4b) (b) A first-order reaction takes 12 h for 70 % completion. Calculate the time for 90 % completion. (CAT-1 D1 2025-26, Q4b)', m: 10, ans: String.raw`<p>(a) (5 marks) Mass ∝ amount: $k = \frac{2.303}{15}\log\frac{5.0}{0.5} = \frac{2.303}{15} = 0.1535$ min$^{-1}$; $t_{1/2} = \frac{0.693}{0.1535} = 4.52$ min.</p>
<p>(b) (5 marks) $k = \frac{2.303}{12}\log\frac{100}{30} = \frac{2.303 \times 0.5229}{12} = 0.1003$ h$^{-1}$; $t_{90} = \frac{2.303}{0.1003}\log\frac{100}{10} = 22.95$ h ≈ 23 h.</p>`},
    {q: 'The half-life of the homogeneous gaseous reaction SO₂Cl₂ → SO₂ + Cl₂, which obeys first-order kinetics, is 8 minutes. How long will it take for the concentration of SO₂Cl₂ to be reduced to 1 % of its initial value? (Asked in FAT G1 Nov 2025, Q8b)', m: 5, ans: String.raw`<p>$k = \frac{0.693}{8} = 0.0866$ min$^{-1}$. (2 marks)</p>
<p>$t = \frac{2.303}{k}\log\frac{[\text{A}]_0}{[\text{A}]} = \frac{2.303}{0.0866}\log 100 = \frac{2.303 \times 2}{0.0866} = 53.2$ min. (3 marks)</p>
<p>Check: $\log 100/\log 2 = 6.64$ half-lives × 8 min = 53.2 min.</p>`}
  ],
  init: function (root) {
    function f(x) { if (!isFinite(x)) return '—'; var a = Math.abs(x); return (a !== 0 && (a < 1e-3 || a >= 1e6)) ? x.toExponential(3) : String(Number(x.toPrecision(4))); }
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function half(o, k, a0) { return o === 0 ? a0 / (2 * k) : (o === 1 ? Math.LN2 / k : 1 / (k * a0)); }
    q('fwd').addEventListener('click', function () {
      var o = parseInt(q('ord').value, 10), a0 = parseFloat(q('a0').value), k = parseFloat(q('k').value), t = parseFloat(q('t').value), out = q('out');
      if (!(a0 > 0 && k > 0 && t >= 0)) { out.textContent = 'Enter [A]0 > 0, k > 0 and t ≥ 0.'; return; }
      var a;
      if (o === 0) { a = Math.max(0, a0 - k * t); } else if (o === 1) { a = a0 * Math.exp(-k * t); } else { a = 1 / (1 / a0 + k * t); }
      out.textContent = 'Order ' + o + ': [A] = ' + f(a) + ' M at t = ' + f(t) + ' | reacted = ' + f(100 * (1 - a / a0)) + ' % | t½ = ' + f(half(o, k, a0)) + (o === 0 ? ' | complete at t = ' + f(a0 / k) : '');
    });
    q('rev').addEventListener('click', function () {
      var o = parseInt(q('ord').value, 10), a0 = parseFloat(q('a0').value), a = parseFloat(q('at').value), t = parseFloat(q('t').value), out = q('out');
      if (!(a0 > 0 && a > 0 && a < a0 && t > 0)) { out.textContent = 'Need 0 < [A] < [A]0 and t > 0.'; return; }
      var k = o === 0 ? (a0 - a) / t : (o === 1 ? Math.log(a0 / a) / t : (1 / a - 1 / a0) / t);
      var u = o === 0 ? 'mol L⁻¹ (time)⁻¹' : (o === 1 ? '(time)⁻¹' : 'L mol⁻¹ (time)⁻¹');
      out.textContent = 'Order ' + o + ': k = ' + f(k) + ' ' + u + ' | t½ = ' + f(half(o, k, a0));
    });
  }
});


COURSE.lessons.push({
  id: 'm1-8',
  mod: 1,
  title: 'Collision theory, Arrhenius equation, temperature and catalysts',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Why do reactions speed up so sharply when heated, and how does a catalyst help? Collision theory and the Arrhenius equation $k = Ae^{-E_a/RT}$ answer both, and the two-temperature Arrhenius numerical is a near-certain exam question.</p>

<div class="cards">
<div class="card2 blue"><b>Collide</b>Molecules must meet: collision frequency Z.</div>
<div class="card2 amber"><b>With enough energy</b>Only the fraction $e^{-E_a/RT}$ has $E \geq E_a$.</div>
<div class="card2 green"><b>The right way round</b>Steric factor p for orientation.</div>
</div>

<h2>1. Collision theory of reaction rate</h2>
<p>For a bimolecular reaction A + B → products, molecules must collide to react. But only a tiny fraction of collisions lead to reaction. A collision is <b>effective</b> only if:</p>
<ol>
<li>the colliding molecules have combined kinetic energy along the line of centres at least equal to the <b>threshold energy</b> (activation energy $E_a$), and</li>
<li>they collide with the <b>proper orientation</b> so that the bonds to be broken and formed can interact (e.g. in Cl + NOCl → NO + Cl$_2$, the Cl atom must hit the Cl end of NOCl, not the O end).</li>
</ol>
<div class="box formula"><p class="t">Collision theory rate</p>
<p>$$\text{rate} = p\,Z_{AB}\,e^{-E_a/RT}$$</p>
<p>$Z_{AB}$ = collision frequency (collisions per unit volume per second) $= \sigma_{AB}\sqrt{\dfrac{8k_BT}{\pi\mu}}\;n_An_B$, with $\sigma_{AB} = \pi d_{AB}^2$ the collision cross-section and $\mu = \dfrac{m_Am_B}{m_A + m_B}$ the reduced mass.</p>
<p>$e^{-E_a/RT}$ = fraction of collisions with energy $\geq E_a$ (from the Maxwell-Boltzmann distribution).</p>
<p>p = <b>steric (probability) factor</b>, the fraction with correct orientation (near 1 for simple atoms, much less than 1 for complex molecules).</p>
</div>
<p>Comparing with $k = Ae^{-E_a/RT}$: the pre-exponential factor is $A = pZ$ (per unit concentration).</p>
<div class="box warn"><p class="t">Limitations of collision theory</p>
<p>Treats molecules as hard spheres; ignores internal structure and energy; p is found only by comparing with experiment and cannot be calculated; predicted A values for complex molecules are far too large; works reasonably only for simple gas-phase reactions. Transition state (activated complex) theory improves on it.</p></div>

<h2>2. Activation energy and the energy profile</h2>
<div class="box def"><p class="t">Definitions</p>
<p><b>Activation energy</b> $E_a$: the minimum extra energy that reactant molecules must acquire to form the activated complex and react; $E_a$ = energy of activated complex − energy of reactants. <b>Activated complex (transition state)</b>: the unstable, short-lived arrangement of atoms at the top of the barrier, in which old bonds are partly broken and new ones partly formed; it cannot be isolated. <b>Threshold energy</b> = energy of reactants + $E_a$.</p></div>
<p>$\Delta H$ (or $\Delta E$) = energy of products − energy of reactants and has no effect on k. Lower $E_a$ means larger k (from your class slides: for three profiles with similar A, the rate constants rank in the opposite order to their $E_a$ values, whatever their $\Delta E$).</p>
<svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Energy profile with uncatalysed higher barrier and catalysed lower dashed barrier; Ea, Ea catalysed and delta H marked">
<line x1="50" y1="220" x2="540" y2="220" stroke="currentColor" stroke-width="1.5"/>
<line x1="50" y1="220" x2="50" y2="12" stroke="currentColor" stroke-width="1.5"/>
<text x="536" y="240" text-anchor="end" font-size="12" fill="currentColor">reaction coordinate</text>
<text x="56" y="22" font-size="12" fill="currentColor">energy</text>
<path d="M60 140 L140 140 C190 140 210 40 260 40 C310 40 330 180 380 180 L530 180" fill="none" class="s-red" stroke-width="3"/>
<path d="M140 140 C190 140 215 95 260 95 C305 95 330 180 380 180" fill="none" class="s-green" stroke-width="3" stroke-dasharray="7 5"/>
<line x1="110" y1="140" x2="110" y2="48" class="s-red" stroke-width="2"/>
<polygon points="105,50 110,42 115,50" class="d-red"/><polygon points="105,138 110,146 115,138" class="d-red"/>
<text x="80" y="96" font-size="12" class="t-red">Ea</text>
<line x1="140" y1="140" x2="300" y2="140" class="s-gray" stroke-dasharray="2 3"/>
<line x1="295" y1="138" x2="295" y2="101" class="s-green" stroke-width="2"/>
<polygon points="290,103 295,95 300,103" class="d-green"/>
<text x="302" y="125" font-size="12" class="t-green">Ea (catalysed)</text>
<line x1="380" y1="140" x2="490" y2="140" class="s-gray" stroke-dasharray="2 3"/>
<line x1="470" y1="142" x2="470" y2="176" class="s-blue" stroke-width="2"/>
<polygon points="465,174 470,182 475,174" class="d-blue"/>
<text x="478" y="164" font-size="12" class="t-blue">ΔH (same)</text>
<line x1="100" y1="40" x2="260" y2="40" class="s-gray" stroke-dasharray="2 3"/>
<text x="270" y="34" font-size="12" class="t-red">activated complex (uncatalysed)</text>
<text x="70" y="158" font-size="12" class="t-acc">reactants</text>
<text x="420" y="200" font-size="12" class="t-acc">products</text>
<text x="300" y="80" font-size="11" class="t-green">dashed: catalysed path</text>
</svg>

<h2>3. Arrhenius equation and the effect of temperature</h2>
<div class="box formula"><p class="t">Arrhenius equation</p>
<p>$$k = Ae^{-E_a/RT} \qquad \ln k = \ln A - \frac{E_a}{RT} \qquad \log k = \log A - \frac{E_a}{2.303RT}$$</p>
<p>Two temperatures (A assumed constant): $$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{E_a}{R}\cdot\frac{T_2 - T_1}{T_1T_2}$$</p>
<p>A plot of ln k against 1/T is a straight line with slope $-E_a/R$ and intercept ln A (the value of ln k at "infinite T", 1/T = 0).</p>
</div>
<ul>
<li>Raising T increases the fraction of molecules with $E \geq E_a$ <b>exponentially</b> (the Maxwell-Boltzmann curve flattens and shifts right, and the area beyond $E_a$ grows). The collision frequency rises only as $\sqrt{T}$, a minor effect.</li>
<li>Rule of thumb: for many reactions near room temperature, a 10 K rise roughly doubles or triples the rate. The ratio $k_{T+10}/k_T$ is the <b>temperature coefficient</b>. CH$_3$NC → CH$_3$CN roughly doubles for each 10 °C rise (from your class slides).</li>
<li>Higher $E_a$ means stronger temperature sensitivity (steeper Arrhenius plot). If $E_a = 0$, the rate does not depend on temperature.</li>
</ul>
<svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Maxwell-Boltzmann distribution of molecular kinetic energies at a lower and a higher temperature; the shaded area beyond Ea is much larger at the higher temperature">
<line x1="50" y1="200" x2="540" y2="200" stroke="currentColor" stroke-width="1.5"/>
<line x1="50" y1="200" x2="50" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="536" y="218" text-anchor="end" font-size="12" fill="currentColor">kinetic energy</text>
<text x="56" y="30" font-size="12" fill="currentColor">fraction of molecules</text>
<path d="M290.0 200 L290.0 169.8 L302.0 172.7 L314.0 175.3 L326.0 177.7 L338.0 179.9 L350.0 181.9 L362.0 183.7 L374.0 185.4 L386.0 186.9 L398.0 188.2 L410.0 189.4 L422.0 190.5 L434.0 191.5 L446.0 192.4 L458.0 193.2 L470.0 193.9 L482.0 194.5 L494.0 195.1 L506.0 195.6 L518.0 196.1 L530.0 196.5 L530.0 200 Z" class="f-red"/>
<path d="M290.0 200 L290.0 186.4 L302.0 188.6 L314.0 190.4 L326.0 192.0 L338.0 193.3 L350.0 194.4 L362.0 195.3 L374.0 196.1 L386.0 196.7 L398.0 197.3 L410.0 197.7 L422.0 198.1 L434.0 198.4 L446.0 198.7 L458.0 198.9 L470.0 199.1 L482.0 199.3 L494.0 199.4 L506.0 199.5 L518.0 199.6 L530.0 199.6 L530.0 200 Z" class="f-blue"/>
<path d="M50.0 200.0 L62.0 63.7 L74.0 42.1 L86.0 41.7 L98.0 50.3 L110.0 63.0 L122.0 77.1 L134.0 91.4 L146.0 104.9 L158.0 117.4 L170.0 128.7 L182.0 138.8 L194.0 147.7 L206.0 155.4 L218.0 162.1 L230.0 167.9 L242.0 172.8 L254.0 177.1 L266.0 180.7 L278.0 183.8 L290.0 186.4 L302.0 188.6 L314.0 190.4 L326.0 192.0 L338.0 193.3 L350.0 194.4 L362.0 195.3 L374.0 196.1 L386.0 196.7 L398.0 197.3 L410.0 197.7 L422.0 198.1 L434.0 198.4 L446.0 198.7 L458.0 198.9 L470.0 199.1 L482.0 199.3 L494.0 199.4 L506.0 199.5 L518.0 199.6 L530.0 199.6" fill="none" class="s-blue" stroke-width="3"/>
<path d="M50.0 200.0 L62.0 127.4 L74.0 109.4 L86.0 102.1 L98.0 100.2 L110.0 101.5 L122.0 104.8 L134.0 109.3 L146.0 114.4 L158.0 119.9 L170.0 125.5 L182.0 131.0 L194.0 136.4 L206.0 141.6 L218.0 146.5 L230.0 151.1 L242.0 155.5 L254.0 159.5 L266.0 163.2 L278.0 166.6 L290.0 169.8 L302.0 172.7 L314.0 175.3 L326.0 177.7 L338.0 179.9 L350.0 181.9 L362.0 183.7 L374.0 185.4 L386.0 186.9 L398.0 188.2 L410.0 189.4 L422.0 190.5 L434.0 191.5 L446.0 192.4 L458.0 193.2 L470.0 193.9 L482.0 194.5 L494.0 195.1 L506.0 195.6 L518.0 196.1 L530.0 196.5" fill="none" class="s-red" stroke-width="3"/>
<line x1="290" y1="200" x2="290" y2="60" class="s-amber" stroke-width="2" stroke-dasharray="6 4"/>
<text x="296" y="72" font-size="12" class="t-amber">Ea</text>
<text x="100" y="36" font-size="12" class="t-blue">T₁ (lower): narrow, tall</text>
<text x="150" y="96" font-size="12" class="t-red">T₂ (higher): flatter, shifted right</text>
<text x="350" y="160" font-size="12" class="t-red">shaded: molecules with E ≥ Ea</text>
<text x="350" y="176" font-size="11" class="t-mute">(about 3.7 times larger at T₂ here)</text>
</svg>
<p>The total area under each curve is the same (same number of molecules). At the higher temperature the peak is lower and moves to higher energy, and the tail beyond $E_a$ (shaded) grows much more than the average energy does. That tail is what controls the rate.</p>

<div class="tool"><p class="tt">Arrhenius two-temperature calculator <span>R = 8.314 J/mol/K, T in K</span></p>
<div class="row"><label>k1 <input data-x="k1" type="number" value="1.0" step="any"></label>
<label>T1 (K) <input data-x="t1" type="number" value="300" step="any"></label></div>
<div class="row"><label>k2 <input data-x="k2" type="number" value="2.0" step="any"></label>
<label>T2 (K) <input data-x="t2" type="number" value="310" step="any"></label></div>
<div class="row"><label>Ea (kJ/mol) <input data-x="ea" type="number" value="75" step="any"></label></div>
<div class="row"><button class="btn" data-x="fe">Find Ea from k1, k2, T1, T2</button>
<button class="btn" data-x="fk">Find k2 from Ea, k1, T1, T2</button>
<button class="btn" data-x="ft">Find T2 from Ea, k1, k2, T1</button></div>
<div class="out" data-x="out">k1 and k2 must have the same units; only their ratio matters.</div>
</div>

<h2>4. Effect of catalysts</h2>
<div class="box def"><p class="t">Key idea</p>
<p>A catalyst increases the rate by providing an alternative pathway (mechanism, with a different transition state) with a <b>lower activation energy</b>. It is not consumed overall.</p>
<p>It does <b>not</b> change $\Delta H$, $\Delta G$ or the equilibrium constant; it speeds up forward and reverse reactions equally, so equilibrium is reached sooner but not shifted.</p>
<p>Rate enhancement at constant T and A: $\dfrac{k_{cat}}{k} = e^{(E_a - E_{a,cat})/RT}$.</p>
</div>
<div class="tw"><table>
<tr><th>Type</th><th class="l">Description</th><th class="l">Examples</th></tr>
<tr><td class="b">Homogeneous</td><td class="l">Same phase as reactants</td><td class="l">H$^+$ (or OH$^-$) in ester hydrolysis, CH$_3$COOC$_2$H$_5$ + H$_2$O → CH$_3$COOH + C$_2$H$_5$OH; NO in the lead-chamber process, 2SO$_2$ + O$_2$ → 2SO$_3$; Cl atoms (Cl$_2$ in light) in 2N$_2$O → 2N$_2$ + O$_2$; I$^-$ in 2H$_2$O$_2$ → 2H$_2$O + O$_2$</td></tr>
<tr><td class="g">Heterogeneous</td><td class="l">Different phase; reaction on the surface (adsorption, reaction, desorption)</td><td class="l">Fe in the Haber process, N$_2$ + 3H$_2$ → 2NH$_3$; V$_2$O$_5$ or Pt in the contact process, 2SO$_2$ + O$_2$ → 2SO$_3$; Ni in hydrogenation of oils; Pt/Rh/Pd in car catalytic converters</td></tr>
<tr><td class="y">Enzyme</td><td class="l">Biological proteins; very specific (lock and key), work best at body temperature and a set pH</td><td class="l">Catalase: 2H$_2$O$_2$ → 2H$_2$O + O$_2$ (protects cells from reactive oxygen species); invertase, urease, zymase</td></tr>
</table></div>
<div class="box note"><p class="t">Mechanism of a homogeneous catalyst (from your class slides)</p>
<p>2N$_2$O(g) → 2N$_2$(g) + O$_2$(g), catalysed by Cl$_2$ in light. Light splits Cl$_2$ into Cl atoms. Step 1: N$_2$O + Cl → N$_2$ + ClO. Step 2: 2ClO → Cl$_2$ + O$_2$. The Cl is used in step 1 and given back in step 2 (catalyst); ClO is an intermediate.</p></div>
<p><b>Promoters</b> enhance a catalyst (Mo with Fe in Haber process); <b>poisons</b> reduce it (As$_2$O$_3$ poisoning Pt in the contact process, CO poisoning Fe).</p>
<div class="tw"><table>
<tr><th class="l">Property</th><th class="l">Changed by a catalyst?</th></tr>
<tr><td class="l">Activation energy, rate, rate constant, mechanism</td><td class="l g">Yes</td></tr>
<tr><td class="l">Time to reach equilibrium</td><td class="l g">Yes (shorter)</td></tr>
<tr><td class="l">$\Delta H$, $\Delta G$, equilibrium constant K, yield at equilibrium</td><td class="l r">No</td></tr>
<tr><td class="l">Whether a non-spontaneous reaction ($\Delta G > 0$) can occur</td><td class="l r">No: a catalyst cannot start it</td></tr>
</table></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">The rate constant of a reaction doubles when the temperature rises from 300 K to 310 K. Calculate the activation energy.</p>
<p class="sol">Solution</p>
<ol><li>$\ln\frac{k_2}{k_1} = \ln 2 = 0.6931$.</li>
<li>$\frac{1}{T_1} - \frac{1}{T_2} = \frac{1}{300} - \frac{1}{310} = \frac{10}{93000} = 1.0753 \times 10^{-4}$ K$^{-1}$.</li>
<li>$E_a = \frac{R\ln 2}{1.0753 \times 10^{-4}} = \frac{(8.314)(0.6931)}{1.0753 \times 10^{-4}} = 53\,594$ J mol$^{-1}$.</li></ol>
<p class="ans">Answer: $E_a = 53.6$ kJ mol$^{-1}$ (this is the energy behind the "doubles every 10 degrees" rule). If the rate triples instead, $E_a = R\ln 3/1.0753 \times 10^{-4} = 84.9$ kJ mol$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 2 (question bank Q27)</p>
<p class="q">At 300 K a reaction has $k_1 = 1.2 \times 10^{-3}$; at 350 K, $k_2 = 9.6 \times 10^{-3}$ (same units). Calculate $E_a$.</p>
<p class="sol">Solution (click through)</p>
<div class="steps">
<div class="st">Step 1. Ratio: $\frac{k_2}{k_1} = \frac{9.6 \times 10^{-3}}{1.2 \times 10^{-3}} = 8$; $\ln 8 = 2.0794$.</div>
<div class="st">Step 2. $\frac{1}{T_1} - \frac{1}{T_2} = \frac{1}{300} - \frac{1}{350} = \frac{50}{105\,000} = 4.762 \times 10^{-4}$ K$^{-1}$.</div>
<div class="st">Step 3. $E_a = \frac{R\ln(k_2/k_1)}{1/T_1 - 1/T_2} = \frac{8.314 \times 2.0794}{4.762 \times 10^{-4}} = 36\,306$ J mol$^{-1}$.</div>
<div class="st">Step 4. Sense check: positive $E_a$ because k rises with T; 36 kJ is a modest barrier, so an 8-fold rise needs a 50 K increase.</div>
</div>
<p class="ans">Answer: $E_a = 36.3$ kJ mol$^{-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A reaction has $E_a = 75.0$ kJ mol$^{-1}$ and $k = 3.0 \times 10^{-4}$ s$^{-1}$ at 298 K. Find k at 323 K.</p>
<p class="sol">Solution</p>
<ol><li>$\frac{E_a}{R} = \frac{75000}{8.314} = 9021$ K.</li>
<li>$\frac{1}{298} - \frac{1}{323} = 3.3557 \times 10^{-3} - 3.0960 \times 10^{-3} = 2.597 \times 10^{-4}$ K$^{-1}$.</li>
<li>$\ln\frac{k_2}{k_1} = 9021 \times 2.597 \times 10^{-4} = 2.343$, so $\frac{k_2}{k_1} = e^{2.343} = 10.41$.</li>
<li>$k_2 = 3.0 \times 10^{-4} \times 10.41 = 3.1 \times 10^{-3}$ s$^{-1}$.</li></ol>
<p class="ans">Answer: $k_{323} = 3.1 \times 10^{-3}$ s$^{-1}$, about 10 times faster for a 25 K rise.</p></div>

<div class="wex"><p class="lab">Worked example 4 (Arrhenius plot: methyl isonitrile)</p>
<p class="q">Illustrative literature data for CH$_3$NC → CH$_3$CN (the reaction in your class slides and in CAT-1 D1 and D2 2025-26, Q5): k = $2.52 \times 10^{-5}$, $5.25 \times 10^{-5}$, $6.30 \times 10^{-4}$, $3.16 \times 10^{-3}$ s$^{-1}$ at 189.7, 198.9, 230.3, 251.2 °C. Find $E_a$ and A graphically.</p>
<div class="tw"><table><tr><th>T (K)</th><th>1/T (K$^{-1}$)</th><th>k (s$^{-1}$)</th><th>ln k</th></tr>
<tr><td>462.85</td><td>$2.1605 \times 10^{-3}$</td><td>$2.52 \times 10^{-5}$</td><td>−10.589</td></tr>
<tr><td>472.05</td><td>$2.1184 \times 10^{-3}$</td><td>$5.25 \times 10^{-5}$</td><td>−9.855</td></tr>
<tr><td>503.45</td><td>$1.9863 \times 10^{-3}$</td><td>$6.30 \times 10^{-4}$</td><td>−7.370</td></tr>
<tr><td>524.35</td><td>$1.9071 \times 10^{-3}$</td><td>$3.16 \times 10^{-3}$</td><td>−5.757</td></tr></table></div>
<svg viewBox="0 0 560 220" class="fig" role="img" aria-label="Arrhenius plot of ln k against 1 over T for methyl isonitrile: four points on a straight line with negative slope">
<line x1="60" y1="190" x2="520" y2="190" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="190" x2="60" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="516" y="210" text-anchor="end" font-size="12" fill="currentColor">1/T (K⁻¹) →  lower T</text>
<text x="66" y="22" font-size="12" fill="currentColor">ln k</text>
<line x1="60" y1="25.2" x2="500" y2="184.1" class="s-purple" stroke-width="2.5"/>
<circle cx="484.5" cy="177.3" r="5" class="d-blue"/><circle cx="415.9" cy="154.6" r="5" class="d-blue"/><circle cx="200.6" cy="77.8" r="5" class="d-blue"/><circle cx="71.6" cy="27.9" r="5" class="d-blue"/>
<text x="250" y="70" font-size="12" class="t-purple">slope = −Ea/R = −1.905 × 10⁴ K</text>
<text x="250" y="86" font-size="12" class="t-purple">Ea = 158 kJ/mol</text>
<text x="80" y="50" font-size="11" class="t-mute">251 °C</text>
<text x="440" y="172" font-size="11" class="t-mute">190 °C</text>
</svg>
<p class="sol">Solution</p>
<ol><li>Least-squares slope of ln k vs 1/T = $-1.905 \times 10^4$ K (two end points give the same: $\frac{-5.757 - (-10.589)}{1.9071 \times 10^{-3} - 2.1605 \times 10^{-3}} = -1.907 \times 10^4$ K).</li>
<li>$E_a = -R \times \text{slope} = 8.314 \times 1.905 \times 10^4 = 1.58 \times 10^5$ J mol$^{-1}$ = 158 kJ mol$^{-1}$.</li>
<li>Intercept ln A = 30.53, so A = $e^{30.53} \approx 1.8 \times 10^{13}$ s$^{-1}$.</li></ol>
<p class="ans">Answer: $E_a \approx 158$ kJ mol$^{-1}$ (about 160), A ≈ $1.8 \times 10^{13}$ s$^{-1}$. Consistent with the slide value k = $5.1 \times 10^{-5}$ s$^{-1}$ at 199 °C.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">For $E_a = 50$ kJ mol$^{-1}$, what fraction of collisions have enough energy at 300 K and at 310 K? By what factor does the fraction change?</p>
<p class="sol">Solution</p>
<ol><li>At 300 K: $\frac{E_a}{RT} = \frac{50000}{(8.314)(300)} = 20.05$; $f = e^{-20.05} = 1.97 \times 10^{-9}$.</li>
<li>At 310 K: $\frac{E_a}{RT} = 19.40$; $f = e^{-19.40} = 3.76 \times 10^{-9}$.</li>
<li>Ratio $= 3.76/1.97 = 1.91$.</li></ol>
<p class="ans">Answer: $1.97 \times 10^{-9}$ and $3.76 \times 10^{-9}$; a 10 K rise nearly doubles the fraction of effective-energy collisions, while the collision frequency rises only by $\sqrt{310/300} = 1.017$.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">A catalyst lowers the activation energy of a reaction from 75 kJ mol$^{-1}$ to 50 kJ mol$^{-1}$ at 298 K. Assuming A is unchanged, by what factor does the rate increase?</p>
<p class="sol">Solution</p>
<ol><li>$\frac{k_{cat}}{k} = e^{(E_a - E_{a,cat})/RT} = e^{25000/(8.314 \times 298)}$.</li>
<li>Exponent $= 25000/2477.6 = 10.09$.</li>
<li>$e^{10.09} = 2.4 \times 10^4$.</li></ol>
<p class="ans">Answer: the rate rises about 24 000 times. $\Delta H$ and the equilibrium constant are unchanged.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: a catalyst lowers Ea by 19 kJ/mol at 298 K. Factor increase in k?</button><div hidden><p>$e^{19000/(8.314 \times 298)} = e^{7.67} \approx 2.1 \times 10^3$. Even a modest drop in $E_a$ gives a thousand-fold speed-up.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: which has the steeper ln k vs 1/T line, Ea = 40 or 120 kJ/mol?</button><div hidden><p>120 kJ/mol: slope $= -E_a/R$, so a larger $E_a$ gives a steeper line and stronger temperature dependence.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using °C in the Arrhenius equation. Always kelvin.</li>
<li>Putting $E_a$ in kJ while R is in J mol$^{-1}$ K$^{-1}$. Convert $E_a$ to J.</li>
<li>Getting the order $(1/T_1 - 1/T_2)$ backwards. If $T_2 > T_1$ and $k_2 > k_1$, both sides must be positive.</li>
<li>Saying a catalyst shifts equilibrium or changes $\Delta H$. It changes only the path and the rate.</li>
<li>Saying temperature speeds reactions mainly by increasing collisions. The exponential energy factor dominates.</li>
<li>Drawing the higher-temperature Maxwell-Boltzmann curve taller. It is lower and broader; the area stays the same.</li>
<li>Thinking a more exothermic reaction (larger $-\Delta H$) is faster. Rate depends on $E_a$, not $\Delta H$.</li>
</ul></div>

<div class="box exam"><p class="t">Exam pattern</p>
<p>Every CAT-1 paper seen has one 10-mark kinetics theory question from this lesson: Arrhenius with an energy diagram (B1 2026-27 Q4a; D1 and D2 2025-26 Q5, methyl isonitrile), collision theory with the Maxwell distribution (G1 2025-26 Q5; FAT F1 Q1), or catalysts with energy diagram and two homogeneous and two heterogeneous examples (G1 Q4a, G2 Q5 2025-26).</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Arrhenius equation</div><div class="bk">$k = Ae^{-E_a/RT}$; ln k vs 1/T has slope $-E_a/R$.</div></div>
<div class="flip"><div class="fr">Two-temperature form</div><div class="bk">$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.</div></div>
<div class="flip"><div class="fr">Effective collision needs</div><div class="bk">Energy ≥ $E_a$ and correct orientation.</div></div>
<div class="flip"><div class="fr">Activated complex</div><div class="bk">Unstable arrangement at the top of the barrier; bonds partly broken and formed.</div></div>
<div class="flip"><div class="fr">Why heat speeds reactions</div><div class="bk">The fraction with $E \geq E_a$ grows exponentially (Maxwell-Boltzmann tail).</div></div>
<div class="flip"><div class="fr">What a catalyst changes</div><div class="bk">Path and $E_a$ (so k and rate); not $\Delta H$, $\Delta G$ or K.</div></div>
<div class="flip"><div class="fr">Homogeneous examples</div><div class="bk">H$^+$ in ester hydrolysis; NO in lead-chamber process.</div></div>
<div class="flip"><div class="fr">Heterogeneous examples</div><div class="bk">Fe in Haber process; V$_2$O$_5$ in contact process.</div></div>
</div>
`,
  quiz: [
    {q: 'In the Arrhenius equation k = A e^(−Ea/RT), a plot of ln k vs 1/T has slope', o: ['Ea/R', '−Ea/R', '−Ea/2.303R', 'ln A'], a: 1, w: 'ln k = ln A − (Ea/R)(1/T). −Ea/2.303R is the slope of log k vs 1/T; ln A is the intercept.'},
    {q: 'A catalyst increases the rate of a reaction by', o: ['increasing ΔH', 'lowering the activation energy', 'shifting the equilibrium to the right', 'increasing the temperature'], a: 1, w: 'It offers a lower-energy pathway; ΔH and K are unchanged, and it does not heat the mixture.'},
    {q: 'In collision theory, the steric factor p accounts for', o: ['activation energy', 'collision frequency', 'orientation of colliding molecules', 'temperature'], a: 2, w: 'Only correctly oriented collisions can lead to reaction; energy and frequency are separate factors.'},
    {q: 'Raising the temperature increases the rate mainly because', o: ['collision frequency rises a lot', 'the fraction of molecules with E ≥ Ea rises exponentially', 'Ea decreases', 'the steric factor increases'], a: 1, w: 'The Boltzmann factor e^(−Ea/RT) is very sensitive to T; collision frequency rises only as √T; Ea is fixed.'},
    {q: 'A reaction with a higher activation energy is', o: ['less sensitive to temperature', 'more sensitive to temperature', 'independent of temperature', 'always exothermic'], a: 1, w: 'ln(k2/k1) is proportional to Ea for a given temperature change. Ea says nothing about ΔH.'},
    {q: 'Which is a heterogeneous catalyst?', o: ['H⁺ in ester hydrolysis', 'NO in the lead-chamber process', 'Fe in the Haber process', 'I⁻ in H₂O₂ solution'], a: 2, w: 'Solid Fe catalyses gaseous N₂ + H₂: different phases. The others are in the same phase as the reactants.'},
    {q: 'k doubles from 300 K to 310 K. Ea is about', o: ['5.4 kJ/mol', '53.6 kJ/mol', '536 kJ/mol', '0.69 kJ/mol'], a: 1, w: 'Ea = R ln 2/(1/300 − 1/310) = 8.314 × 0.693/1.075 × 10⁻⁴ = 53 600 J/mol.'},
    {q: 'k₁ = 1.2 × 10⁻³ at 300 K and k₂ = 9.6 × 10⁻³ at 350 K. Ea is', o: ['17.5 kJ/mol', '36.3 kJ/mol', '83.6 kJ/mol', '363 kJ/mol'], a: 1, w: 'ln 8 = 2.079; 1/300 − 1/350 = 4.762 × 10⁻⁴; Ea = 8.314 × 2.079/4.762 × 10⁻⁴ = 36.3 kJ/mol.'},
    {q: 'On raising the temperature, the Maxwell-Boltzmann curve', o: ['becomes taller and narrower', 'becomes flatter and its peak shifts to higher energy', 'shifts left', 'keeps the same shape'], a: 1, w: 'The area (number of molecules) is constant, so a broader curve must be lower; the high-energy tail grows.'},
    {q: 'A catalyst does NOT change', o: ['the rate constant', 'the activation energy', 'the equilibrium constant', 'the mechanism'], a: 2, w: 'It lowers both forward and reverse barriers equally, so K = kf/kb is unchanged.'},
    {q: 'Catalase speeds up', o: ['N₂ + 3H₂ → 2NH₃', '2H₂O₂ → 2H₂O + O₂', '2SO₂ + O₂ → 2SO₃', 'ester hydrolysis'], a: 1, w: 'Catalase is the enzyme that decomposes hydrogen peroxide in cells. Fe catalyses ammonia synthesis; V₂O₅ the contact process.'},
    {q: 'The activated complex is', o: ['a stable intermediate that can be isolated', 'the highest-energy arrangement on the reaction path', 'the product', 'the catalyst'], a: 1, w: 'It sits at the top of the barrier and cannot be isolated; an intermediate sits in a valley.'},
    {q: 'Three reactions have the same A. Their Ea are 80, 40 and 60 kJ/mol and ΔE −50, +10, −90 kJ/mol. Fastest is the one with', o: ['Ea = 80', 'Ea = 40', 'Ea = 60', 'ΔE = −90'], a: 1, w: 'Lower Ea gives larger k; ΔE does not affect k (as in the ranking example from your class slides).'},
    {q: 'Spot the error: "ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂) with T₁ = 27 and T₂ = 37."', o: ['No error', 'Temperatures must be in kelvin (300 K and 310 K)', 'R must be 0.0821', 'The sign is reversed'], a: 1, w: 'With °C, 1/27 − 1/37 gives a value 10 times too large, and Ea would be wrong by that factor.'},
    {q: 'If a reaction has Ea = 0, its rate constant', o: ['is zero', 'does not depend on temperature', 'increases exponentially with T', 'equals 1'], a: 1, w: 'k = A e⁰ = A, independent of T (ignoring the small T-dependence of A).'}
  ],
  exam: [
    {q: 'Explain the collision theory of reaction rates for a bimolecular reaction. What are its limitations? How does it relate to the Arrhenius equation?', m: 10, ans: String.raw`<p><b>Postulates</b> (4 marks): (1) reactant molecules are hard spheres and must collide to react; (2) the number of collisions per unit volume per second is the collision frequency $Z_{AB} = \sigma_{AB}\sqrt{8k_BT/\pi\mu}\,n_An_B$, where $\sigma_{AB} = \pi d_{AB}^2$ and $\mu$ is the reduced mass; (3) only collisions with energy at least the threshold energy $E_a$ are effective; the fraction of such collisions is $e^{-E_a/RT}$ (Maxwell-Boltzmann); (4) the molecules must also be properly oriented, accounted for by the steric factor p.</p>
<p>So rate $= pZ_{AB}e^{-E_a/RT}$. Writing rate = k[A][B], $k = pZ'e^{-E_a/RT}$, which has the Arrhenius form $k = Ae^{-E_a/RT}$ with $A = pZ'$ ($Z'$ = collision frequency per unit concentrations). (3 marks)</p>
<p><b>Effect of T</b>: $Z \propto \sqrt{T}$ (small), but $e^{-E_a/RT}$ rises steeply, so rate rises mainly through the energy factor.</p>
<p><b>Limitations</b> (3 marks): molecules treated as rigid spheres with no internal structure; p cannot be calculated, only fitted; predicted A values for complex molecules are far too large; applies mainly to simple gas-phase bimolecular reactions; does not explain unimolecular reactions well. Transition state theory addresses these.</p>`},
    {q: String.raw`The rate constant of a first-order reaction is $1.0 \times 10^{-3}$ s$^{-1}$ at 300 K and $4.0 \times 10^{-3}$ s$^{-1}$ at 320 K. Calculate (a) the activation energy, (b) the pre-exponential factor, (c) the temperature at which k = $1.0 \times 10^{-2}$ s$^{-1}$.`, m: 10, ans: String.raw`<p>(a) $\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$: $\ln 4 = 1.3863$; $\frac{1}{300} - \frac{1}{320} = 2.0833 \times 10^{-4}$ K$^{-1}$.</p>
<p>$E_a = \frac{(8.314)(1.3863)}{2.0833 \times 10^{-4}} = 55\,323$ J mol$^{-1}$ $= 55.3$ kJ mol$^{-1}$. (4 marks)</p>
<p>(b) $A = k_1e^{E_a/RT_1}$; $\frac{E_a}{RT_1} = \frac{55323}{(8.314)(300)} = 22.18$; $A = 1.0 \times 10^{-3} \times e^{22.18} = 4.3 \times 10^6$ s$^{-1}$. (3 marks)</p>
<p>(c) $\ln\frac{k_3}{k_1} = \ln 10 = 2.3026 = \frac{E_a}{R}\left(\frac{1}{300} - \frac{1}{T_3}\right)$. $\frac{1}{T_3} = \frac{1}{300} - \frac{(8.314)(2.3026)}{55323} = 3.3333 \times 10^{-3} - 3.460 \times 10^{-4} = 2.987 \times 10^{-3}$, so $T_3 = 335$ K. (3 marks)</p>`},
    {q: 'What is a catalyst? Explain with an energy profile diagram how a catalyst increases the rate of a reaction, and why it does not affect the equilibrium constant. If a catalyst lowers Ea from 75 to 50 kJ mol⁻¹ at 298 K, estimate the increase in rate.', m: 10, ans: String.raw`<p>A <b>catalyst</b> is a substance that increases the rate of a reaction without itself being consumed, by providing an alternative reaction pathway (mechanism) of lower activation energy. (2 marks)</p>
<p><b>Energy profile</b> (3 marks; draw energy vs reaction coordinate): reactants and products at fixed levels; the uncatalysed path has a high peak (activated complex) of height $E_a$ above the reactants; the catalysed path has a lower peak $E_{a,cat}$. The vertical gap between reactants and products, $\Delta H$, is the same for both.</p>
<p>Since $k = Ae^{-E_a/RT}$, lowering $E_a$ raises the fraction of molecules able to react, so k increases exponentially.</p>
<p><b>Equilibrium</b> (3 marks): the catalyst lowers the forward and reverse barriers by the same amount, so $k_f$ and $k_b$ rise by the same factor; $K = k_f/k_b$ is unchanged. Also $\Delta G^\circ = -RT\ln K$ depends only on initial and final states. Equilibrium is reached faster but not shifted.</p>
<p><b>Numerical</b> (2 marks): $\frac{k_{cat}}{k} = e^{(75000 - 50000)/(8.314 \times 298)} = e^{10.09} = 2.4 \times 10^4$. The rate increases about 24 000 times.</p>`},
    {q: 'A larger value of temperature T results in a higher value of the rate constant k for a reaction. Explain this fact with the help of a diagram and the Arrhenius equation. (Asked in CAT-1 B1 2026-27, Q4a)', m: 5, ans: String.raw`<p><b>Arrhenius equation</b> (2 marks): $k = Ae^{-E_a/RT}$, so $\ln k = \ln A - \frac{E_a}{RT}$. As T rises, $E_a/RT$ falls and $e^{-E_a/RT}$ (the fraction of molecules with energy ≥ $E_a$) rises exponentially, so k rises. For two temperatures, $\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) > 0$ when $T_2 > T_1$.</p>
<p><b>Diagram</b> (2 marks): Maxwell-Boltzmann curves at $T_1$ and $T_2 > T_1$ with a vertical line at $E_a$; the $T_2$ curve is flatter and shifted to higher energy, and the shaded area beyond $E_a$ is much larger. (Alternatively, ln k vs 1/T: straight line of slope $-E_a/R$; higher T is smaller 1/T and higher ln k.)</p>
<p><b>Numerical illustration</b> (1 mark): for $E_a$ = 50 kJ mol$^{-1}$, $e^{-E_a/RT}$ is $1.97 \times 10^{-9}$ at 300 K and $3.76 \times 10^{-9}$ at 310 K, nearly double, while collision frequency rises by under 2 %.</p>`},
    {q: 'Discuss with an example how temperature affects the rate of a chemical reaction with reference to collision theory and activation energy. Show graphically how the distribution of molecular kinetic energies changes with increasing temperature and explain how this influences the rate. Write the Arrhenius equation and define each term. (Asked in CAT-1 G1 2025-26, Q5)', m: 10, ans: String.raw`<p><b>Collision theory view</b> (3 marks): rate = $pZe^{-E_a/RT}$. Raising T makes molecules move faster, so they collide slightly more often ($Z \propto \sqrt{T}$) and, far more importantly, more of the collisions carry energy ≥ $E_a$. Example: CH$_3$NC → CH$_3$CN, whose rate roughly doubles for each 10 °C rise; many reactions double or triple per 10 K.</p>
<p><b>Graph</b> (3 marks): Maxwell-Boltzmann distribution (fraction of molecules vs kinetic energy) at $T_1$ and $T_2 > T_1$. At $T_2$ the curve is flatter, its peak (most probable energy) moves to higher energy, the area under both curves is equal, and the area beyond the $E_a$ line is much larger. Since only these molecules can react, the rate increases sharply.</p>
<p><b>Arrhenius equation</b> (4 marks): $k = Ae^{-E_a/RT}$. k = rate constant; A = pre-exponential (frequency) factor, related to collision frequency and orientation; $E_a$ = activation energy (J mol$^{-1}$), the minimum energy needed to form the activated complex; R = 8.314 J mol$^{-1}$ K$^{-1}$; T = absolute temperature (K); $e^{-E_a/RT}$ = fraction of molecules with energy ≥ $E_a$. Linear form $\ln k = \ln A - E_a/RT$: plot of ln k vs 1/T gives slope $-E_a/R$.</p>`},
    {q: 'State the Arrhenius equation and describe how temperature influences the rate of a chemical reaction. Define activation energy and explain its importance with the help of an energy profile diagram for the isomerisation of methyl isonitrile to acetonitrile, and explain how Ea is obtained from an Arrhenius plot. (Asked in CAT-1 D2 2025-26, Q5; similar CAT-1 D1 2025-26, Q5)', m: 10, ans: String.raw`<p><b>Arrhenius equation</b> (2 marks): $k = Ae^{-E_a/RT}$; k rises exponentially with T because the fraction $e^{-E_a/RT}$ of molecules with enough energy rises.</p>
<p><b>Activation energy</b> (2 marks): the minimum energy that reacting molecules must acquire to reach the activated complex (transition state); $E_a$ = E(activated complex) − E(reactants). The lower $E_a$, the larger k and the faster the reaction.</p>
<p><b>Energy profile for CH$_3$NC → CH$_3$CN</b> (3 marks): energy vs reaction coordinate; CH$_3$NC on the left; a barrier whose top is the activated complex, in which the CH$_3$ group is bridging between C and N of the CN unit (the C–N≡C group rotating); CH$_3$CN on the right at lower energy (the reaction is exothermic, ΔE &lt; 0). Mark $E_a$ (about 160 kJ mol$^{-1}$) from reactant to peak and ΔE from reactant to product.</p>
<p><b>Arrhenius plot</b> (3 marks): measure k at several temperatures and plot ln k against 1/T. It is a straight line, $\ln k = \ln A - \frac{E_a}{R}\cdot\frac1T$, slope $= -E_a/R$, intercept = ln A. For methyl isonitrile the slope is about $-1.9 \times 10^4$ K, so $E_a \approx 8.314 \times 1.9 \times 10^4 \approx 1.6 \times 10^5$ J mol$^{-1}$. A steeper slope means a higher $E_a$ and stronger temperature dependence.</p>`},
    {q: 'What is the role of catalysts in a chemical reaction? Explain using an energy diagram. Give two examples each for homogeneous and heterogeneous catalysts using chemical equations. (Asked in CAT-1 G2 2025-26, Q5; similar G1 2025-26, Q4a)', m: 10, ans: String.raw`<p><b>Role</b> (3 marks): a catalyst provides an alternative mechanism with a different, lower-energy transition state, so $E_a$ falls; by $k = Ae^{-E_a/RT}$ a larger fraction of collisions is effective and the rate rises. It is regenerated at the end, does not change ΔH, ΔG or K, and speeds both forward and reverse reactions so equilibrium is reached faster.</p>
<p><b>Energy diagram</b> (3 marks): reactants and products at the same levels for both paths; uncatalysed hump of height $E_a$; catalysed (dashed) hump of lower height $E_{a,cat}$; ΔH marked the same for both.</p>
<p><b>Homogeneous</b> (2 marks): (i) acid-catalysed ester hydrolysis, CH$_3$COOC$_2$H$_5$(l) + H$_2$O(l) $\xrightarrow{H^+(aq)}$ CH$_3$COOH(aq) + C$_2$H$_5$OH(aq); (ii) lead-chamber process, 2SO$_2$(g) + O$_2$(g) $\xrightarrow{NO(g)}$ 2SO$_3$(g); also 2N$_2$O(g) → 2N$_2$(g) + O$_2$(g) catalysed by Cl$_2$(g) in light.</p>
<p><b>Heterogeneous</b> (2 marks): (i) Haber process, N$_2$(g) + 3H$_2$(g) $\xrightarrow{Fe(s)}$ 2NH$_3$(g); (ii) contact process, 2SO$_2$(g) + O$_2$(g) $\xrightarrow{V_2O_5(s)\ \text{or}\ Pt(s)}$ 2SO$_3$(g); also hydrogenation of vegetable oils over Ni(s).</p>`},
    {q: 'At 300 K a reaction has rate constant k₁ = 1.2 × 10⁻³; at 350 K, k₂ = 9.6 × 10⁻³. Calculate Ea and the rate constant at 320 K. (Question bank Q27, extended)', m: 5, ans: String.raw`<p>$\ln\frac{k_2}{k_1} = \ln 8 = 2.0794$; $\frac{1}{300} - \frac{1}{350} = 4.762 \times 10^{-4}$ K$^{-1}$. (1 mark)</p>
<p>$E_a = \frac{8.314 \times 2.0794}{4.762 \times 10^{-4}} = 3.63 \times 10^4$ J mol$^{-1}$ = 36.3 kJ mol$^{-1}$. (2 marks)</p>
<p>At 320 K: $\ln\frac{k}{k_1} = \frac{36306}{8.314}\left(\frac{1}{300} - \frac{1}{320}\right) = 4367 \times 2.083 \times 10^{-4} = 0.910$; $k = 1.2 \times 10^{-3} \times e^{0.910} = 1.2 \times 10^{-3} \times 2.48 = 2.98 \times 10^{-3}$ (same units). (2 marks)</p>`}
  ],
  init: function (root) {
    var R = 8.314;
    function f(x) { if (!isFinite(x)) return '—'; var a = Math.abs(x); return (a !== 0 && (a < 1e-3 || a >= 1e6)) ? x.toExponential(3) : String(Number(x.toPrecision(4))); }
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function v(k) { return parseFloat(q(k).value); }
    q('fe').addEventListener('click', function () {
      var k1 = v('k1'), k2 = v('k2'), T1 = v('t1'), T2 = v('t2'), out = q('out');
      if (!(k1 > 0 && k2 > 0 && T1 > 0 && T2 > 0) || T1 === T2) { out.textContent = 'Need positive k1, k2 and two different temperatures in K.'; return; }
      var Ea = R * Math.log(k2 / k1) / (1 / T1 - 1 / T2), A = k1 * Math.exp(Ea / (R * T1));
      q('ea').value = Number((Ea / 1000).toPrecision(5));
      out.textContent = 'Ea = ' + f(Ea / 1000) + ' kJ/mol | A = ' + f(A) + ' (same units as k) | k2/k1 = ' + f(k2 / k1);
    });
    q('fk').addEventListener('click', function () {
      var Ea = v('ea') * 1000, k1 = v('k1'), T1 = v('t1'), T2 = v('t2'), out = q('out');
      if (!(Ea >= 0 && k1 > 0 && T1 > 0 && T2 > 0)) { out.textContent = 'Need Ea ≥ 0, k1 > 0 and temperatures in K.'; return; }
      var r = Math.exp((Ea / R) * (1 / T1 - 1 / T2));
      q('k2').value = Number((k1 * r).toPrecision(5));
      out.textContent = 'k2 = ' + f(k1 * r) + ' | k2/k1 = ' + f(r);
    });
    q('ft').addEventListener('click', function () {
      var Ea = v('ea') * 1000, k1 = v('k1'), k2 = v('k2'), T1 = v('t1'), out = q('out');
      if (!(Ea > 0 && k1 > 0 && k2 > 0 && T1 > 0)) { out.textContent = 'Need Ea > 0, k1, k2 > 0 and T1 in K.'; return; }
      var inv = 1 / T1 - R * Math.log(k2 / k1) / Ea;
      if (!(inv > 0)) { out.textContent = 'No positive temperature gives that ratio with this Ea.'; return; }
      q('t2').value = Number((1 / inv).toPrecision(5));
      out.textContent = 'T2 = ' + f(1 / inv) + ' K (' + f(1 / inv - 273.15) + ' °C)';
    });
  }
});

