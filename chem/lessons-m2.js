COURSE.lessons.push({
  id: 'm2-1',
  mod: 2,
  title: 'Electrochemical and electrolytic cells, electrode potential and EMF',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Every energy device in this module (battery, fuel cell, solar cell) is built on one idea: a redox reaction split into two half-reactions at two electrodes, with electrons forced to travel through an outside wire. This lesson sets up that language: galvanic vs electrolytic cells, cell notation, electrode potential and EMF.</p>

<h2>1. What is an electrochemical cell?</h2>
<div class="box def"><p class="t">Definition (your class slides)</p>
<p>An <b>electrochemical cell</b> is a device that generates electricity from a <span class="hl-g">spontaneous</span> redox reaction or, conversely, uses electricity to drive a <span class="hl-r">non-spontaneous</span> redox reaction.</p>
<p>It has: (i) two <b>electronic conductors</b> = electrodes (anode and cathode); (ii) an <b>ionic conductor</b> = electrolyte; (iii) an external metal wire (often copper) linking the electrodes.</p></div>

<div class="cards">
<div class="card2 green"><b>Galvanic (voltaic) cell</b>Chemical energy to electrical energy. Reaction is spontaneous: $\Delta G \lt 0$, $E_{cell} \gt 0$. Named after Luigi Galvani / Alessandro Volta. Examples: Daniell cell, dry cell, Li-ion battery while discharging, fuel cell.</div>
<div class="card2 red"><b>Electrolytic cell</b>Electrical energy to chemical energy. Reaction is non-spontaneous: $\Delta G \gt 0$, needs an external source. Examples: electrolysis of molten NaCl, electrolysis of water, electroplating, Li-ion battery while charging.</div>
</div>

<div class="box"><p class="t">The two rules that never change</p>
<p><b>Anode = oxidation</b> (loss of electrons). <b>Cathode = reduction</b> (gain of electrons). Memory hook: <span class="tag green">AN OX</span> and <span class="tag red">RED CAT</span>. What changes between the two cell types is only the <i>sign</i> (polarity) of each electrode.</p></div>

<h2>2. The galvanic cell: Daniell cell</h2>
<p>Zinc dips in ZnSO<sub>4</sub>, copper dips in CuSO<sub>4</sub>; the two half-cells are joined by a salt bridge and the electrodes by a wire through a voltmeter.</p>

<svg class="fig" viewBox="0 0 580 330" role="img" aria-label="Daniell cell: zinc anode in zinc sulphate, copper cathode in copper sulphate, salt bridge, electrons flow from zinc to copper through the wire">
<defs><marker id="m21a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-amber"/></marker>
<marker id="m21b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-purple"/></marker></defs>
<rect x="40" y="140" width="170" height="130" rx="6" class="s-red f-red" stroke-width="2"/>
<rect x="370" y="140" width="170" height="130" rx="6" class="s-blue f-blue" stroke-width="2"/>
<path d="M175 250 V110 H405 V250" fill="none" class="s-amber" stroke-width="18" stroke-opacity="0.45"/>
<text x="290" y="104" text-anchor="middle" font-size="12" class="t-amber">salt bridge (KCl in agar/gelatine)</text>
<rect x="95" y="80" width="22" height="160" class="d-gray"/>
<rect x="463" y="80" width="22" height="160" class="d-amber"/>
<path d="M106 80 V40 H270" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M310 40 H474 V80" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="290" cy="40" r="20" class="s-acc f-acc" stroke-width="2"/>
<text x="290" y="45" text-anchor="middle" font-size="14" class="t-acc">V</text>
<path d="M150 28 H240" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m21a)"/>
<path d="M340 28 H430" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m21a)"/>
<text x="195" y="22" text-anchor="middle" font-size="12" class="t-amber">e⁻ flow</text>
<text x="385" y="22" text-anchor="middle" font-size="12" class="t-amber">e⁻ flow</text>
<text x="106" y="72" text-anchor="middle" font-size="13" class="t-red">Zn (−)</text>
<text x="474" y="72" text-anchor="middle" font-size="13" class="t-blue">Cu (+)</text>
<text x="125" y="262" text-anchor="middle" font-size="12" class="t-red">ZnSO₄ (1 M)</text>
<text x="455" y="262" text-anchor="middle" font-size="12" class="t-blue">CuSO₄ (1 M)</text>
<path d="M215 150 H160" fill="none" class="s-purple" stroke-width="2" marker-end="url(#m21b)"/>
<text x="232" y="146" font-size="11" class="t-purple">Cl⁻</text>
<path d="M350 150 H405" fill="none" class="s-purple" stroke-width="2" marker-end="url(#m21b)"/>
<text x="328" y="146" font-size="11" class="t-purple">K⁺</text>
<text x="125" y="292" text-anchor="middle" font-size="12" class="t-red">ANODE: oxidation</text>
<text x="125" y="310" text-anchor="middle" font-size="12" class="t-red">Zn → Zn²⁺ + 2e⁻</text>
<text x="455" y="292" text-anchor="middle" font-size="12" class="t-blue">CATHODE: reduction</text>
<text x="455" y="310" text-anchor="middle" font-size="12" class="t-blue">Cu²⁺ + 2e⁻ → Cu</text>
<text x="290" y="200" text-anchor="middle" font-size="13" class="t-acc">E° = 1.10 V</text>
</svg>

<div class="steps">
<div class="st"><b>Step 1.</b> Zn atoms at the anode lose 2 electrons each and enter the solution as Zn<sup>2+</sup>. The Zn rod slowly dissolves; electrons pile up in it, so it is the <span class="hl-r">negative</span> terminal.</div>
<div class="st"><b>Step 2.</b> The electrons travel through the wire (and the voltmeter) from Zn to Cu. Conventional current flows the other way, Cu to Zn.</div>
<div class="st"><b>Step 3.</b> At the Cu cathode, Cu<sup>2+</sup> ions from the solution take up these electrons and deposit as Cu metal. The Cu rod gains mass; it is the <span class="hl-b">positive</span> terminal.</div>
<div class="st"><b>Step 4.</b> The left beaker now has extra Zn<sup>2+</sup> (excess +) and the right beaker has lost Cu<sup>2+</sup> (excess SO<sub>4</sub><sup>2−</sup>). The salt bridge fixes this: Cl<sup>−</sup> moves to the anode side, K<sup>+</sup> moves to the cathode side.</div>
<div class="st"><b>Step 5.</b> Net reaction: Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, $E^\circ_{cell}$ = 0.34 − (−0.76) = 1.10 V. The cell runs until one reactant is used up or equilibrium is reached ($E_{cell}=0$).</div>
</div>

<div class="box def"><p class="t">Salt bridge: what and why</p>
<p>A U-tube filled with a concentrated inert electrolyte (KCl, KNO<sub>3</sub> or NH<sub>4</sub>Cl) set in agar or gelatine. Functions (slides): (1) <b>completes the internal circuit</b> by letting ions move; (2) <b>maintains electrical neutrality</b> of the two half-cells; (3) <b>minimises the liquid-junction potential</b>, because K<sup>+</sup> and Cl<sup>−</sup> move at almost the same speed. Without it the cell stops within moments.</p></div>

<h2>3. Writing a cell (IUPAC cell notation)</h2>
<div class="box formula"><p class="t">Cell representation (slides)</p>
<p>$$\underbrace{M_1\,|\,M_1^{n+}(C_1)}_{\text{anode, left, oxidation}}\ \Big\|\ \underbrace{M_2^{n+}(C_2)\,|\,M_2}_{\text{cathode, right, reduction}}$$</p>
<p>Single line | = phase boundary. Double line || = salt bridge. Concentrations in brackets. Example: Zn | Zn<sup>2+</sup>(1 M) || Cu<sup>2+</sup>(1 M) | Cu. Gas electrodes need an inert metal: Pt | H<sub>2</sub>(1 atm) | H<sup>+</sup>(1 M).</p></div>

<h2>4. Electrode potential and EMF</h2>
<p>Each half-cell has a tendency to gain electrons, measured as its <b>reduction potential</b> $E$. It cannot be measured alone, only against a reference: the <b>standard hydrogen electrode (SHE)</b>, Pt | H<sub>2</sub>(1 bar) | H<sup>+</sup>(1 M), defined as exactly 0.000 V at all temperatures.</p>
<div class="box def"><p class="t">EMF (slides)</p><p>The <b>electromotive force (EMF)</b> is the <b>maximum</b> potential difference between the two electrodes of a galvanic cell, measured when no current flows. The cell reaction is feasible when $E_{cell}$ is positive.</p></div>
<div class="box formula"><p class="t">Formulas</p>
<p>$$E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode} = E^\circ_{right} - E^\circ_{left}$$</p>
<p>$$\Delta G = -nFE_{cell}, \qquad \Delta G^\circ = -nFE^\circ_{cell}$$</p>
<p>$n$ = electrons transferred in the balanced equation, $F$ = 96485 C mol<sup>−1</sup>. Both $E^\circ$ values are <b>reduction</b> potentials; never flip the sign of one before subtracting.</p></div>

<div class="tw"><table>
<tr><th>Half-reaction (reduction)</th><th>$E^\circ$ / V</th><th class="l">What it means</th></tr>
<tr><td>Li<sup>+</sup> + e<sup>−</sup> → Li</td><td class="r">−3.04</td><td class="l">strongest reducing agent: why Li makes high-voltage batteries</td></tr>
<tr><td>Mg<sup>2+</sup> + 2e<sup>−</sup> → Mg</td><td class="r">−2.37</td><td class="l">very easily oxidised</td></tr>
<tr><td>Zn<sup>2+</sup> + 2e<sup>−</sup> → Zn</td><td class="r">−0.76</td><td class="l">anode of the Daniell and dry cells</td></tr>
<tr><td>Cd<sup>2+</sup> + 2e<sup>−</sup> → Cd</td><td class="r">−0.40</td><td class="l">used in the slide numerical</td></tr>
<tr><td>Ni<sup>2+</sup> + 2e<sup>−</sup> → Ni</td><td class="r">−0.25</td><td class="l">CAT-2 numerical</td></tr>
<tr class="hl"><td>2H<sup>+</sup> + 2e<sup>−</sup> → H<sub>2</sub></td><td>0.00</td><td class="l">reference (SHE)</td></tr>
<tr><td>Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu</td><td class="b">+0.34</td><td class="l">cathode of the Daniell cell</td></tr>
<tr><td>Ag<sup>+</sup> + e<sup>−</sup> → Ag</td><td class="b">+0.80</td><td class="l">strong cathode</td></tr>
<tr><td>O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup> → 2H<sub>2</sub>O</td><td class="b">+1.23</td><td class="l">fuel-cell cathode, water splitting</td></tr>
<tr><td>Cl<sub>2</sub> + 2e<sup>−</sup> → 2Cl<sup>−</sup></td><td class="b">+1.36</td><td class="l">anode product in NaCl electrolysis</td></tr>
</table></div>
<p>Rule of thumb: <span class="hl-r">the more negative $E^\circ$ = anode</span> (gets oxidised); <span class="hl-b">the more positive $E^\circ$ = cathode</span>.</p>

<h2>5. The electrolytic cell</h2>
<p>An external DC source pushes electrons <i>into</i> one electrode (making it the cathode, connected to the <b>negative</b> terminal) and pulls electrons <i>out</i> of the other (the anode, connected to the <b>positive</b> terminal). Inert electrodes (Pt, graphite) are common.</p>

<svg class="fig" viewBox="0 0 560 290" role="img" aria-label="Electrolysis of molten sodium chloride: battery, positive anode releasing chlorine gas, negative cathode forming liquid sodium">
<defs><marker id="m21c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-amber"/></marker>
<marker id="m21d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-teal"/></marker></defs>
<rect x="110" y="130" width="340" height="130" rx="8" class="s-amber f-amber" stroke-width="2"/>
<text x="280" y="250" text-anchor="middle" font-size="12" class="t-amber">molten NaCl at about 801 °C</text>
<rect x="160" y="90" width="20" height="140" class="d-gray"/>
<rect x="380" y="90" width="20" height="140" class="d-gray"/>
<path d="M170 90 V40 H255" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M305 40 H390 V90" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="262" y1="24" x2="262" y2="56" stroke="currentColor" stroke-width="3"/>
<line x1="276" y1="32" x2="276" y2="48" stroke="currentColor" stroke-width="3"/>
<line x1="290" y1="24" x2="290" y2="56" stroke="currentColor" stroke-width="3"/>
<line x1="298" y1="32" x2="298" y2="48" stroke="currentColor" stroke-width="3"/>
<text x="250" y="20" font-size="12" class="t-red">+</text>
<text x="300" y="20" font-size="12" class="t-blue">−</text>
<text x="280" y="76" text-anchor="middle" font-size="12">DC source</text>
<path d="M240 58 H190" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m21c)"/>
<path d="M370 58 H320" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m21c)"/>
<text x="140" y="120" text-anchor="end" font-size="13" class="t-red">ANODE (+)</text>
<text x="420" y="120" font-size="13" class="t-blue">CATHODE (−)</text>
<circle cx="150" cy="170" r="5" class="s-green f-green"/><circle cx="145" cy="150" r="4" class="s-green f-green"/><circle cx="152" cy="190" r="4" class="s-green f-green"/>
<text x="120" y="200" text-anchor="end" font-size="12" class="t-green">Cl₂ gas</text>
<path d="M330 180 H372" fill="none" class="s-teal" stroke-width="2" marker-end="url(#m21d)"/>
<text x="300" y="184" font-size="12" class="t-teal">Na⁺</text>
<path d="M230 180 H188" fill="none" class="s-teal" stroke-width="2" marker-end="url(#m21d)"/>
<text x="235" y="184" font-size="12" class="t-teal">Cl⁻</text>
<text x="170" y="282" text-anchor="middle" font-size="12" class="t-red">2Cl⁻ → Cl₂ + 2e⁻</text>
<text x="390" y="282" text-anchor="middle" font-size="12" class="t-blue">2Na⁺ + 2e⁻ → 2Na</text>
</svg>

<h3>Electrolysis of water (slides)</h3>
<p>Pure water conducts very poorly, so a little H<sub>2</sub>SO<sub>4</sub> or Na<sub>2</sub>SO<sub>4</sub> is added. These ions are chosen because they are <b>harder to oxidise or reduce than water</b>, so only water reacts:</p>
<p>Cathode: 4H<sup>+</sup> + 4e<sup>−</sup> → 2H<sub>2</sub>(g) &nbsp;&nbsp; Anode: 2H<sub>2</sub>O → O<sub>2</sub>(g) + 4H<sup>+</sup> + 4e<sup>−</sup> &nbsp;&nbsp; Overall: 2H<sub>2</sub>O → 2H<sub>2</sub> + O<sub>2</sub> (H<sub>2</sub> : O<sub>2</sub> volume = 2 : 1).</p>

<h2>6. Galvanic vs electrolytic: the full comparison</h2>
<div class="tw"><table>
<tr><th>Feature</th><th>Galvanic (voltaic) cell</th><th>Electrolytic cell</th></tr>
<tr><td class="l">Energy conversion</td><td class="g">chemical → electrical</td><td class="r">electrical → chemical</td></tr>
<tr><td class="l">Spontaneity</td><td class="g">spontaneous, $\Delta G \lt 0$</td><td class="r">non-spontaneous, $\Delta G \gt 0$</td></tr>
<tr><td class="l">Sign of $E_{cell}$</td><td class="g">positive</td><td class="r">negative (needs applied V greater than this)</td></tr>
<tr><td class="l">Anode (oxidation)</td><td>negative terminal</td><td>positive terminal</td></tr>
<tr><td class="l">Cathode (reduction)</td><td>positive terminal</td><td>negative terminal</td></tr>
<tr><td class="l">Salt bridge</td><td>needed (two solutions)</td><td>not needed (one vessel)</td></tr>
<tr><td class="l">Electrodes</td><td>usually different metals</td><td>often the same, inert (Pt, C)</td></tr>
<tr><td class="l">Examples</td><td>Daniell cell, dry cell, fuel cell, discharging battery</td><td>electroplating, Na/Al/Cl₂ production, charging battery</td></tr>
</table></div>
<div class="box exam"><p class="t">Asked in CAT-1 F1 (Winter 2025-26)</p><p>Q1(a), 5 marks: "How galvanic cells are different from electrolytic cells; explain with an example of each? Support your answer with a valid justification." The table above plus one labelled example of each (Daniell cell, molten NaCl) is a full-mark answer.</p></div>

<h2>7. Faraday's laws (quantity of electrolysis)</h2>
<div class="box formula"><p class="t">Charge and amount</p>
<p>$$Q = It, \qquad n_{e^-} = \frac{Q}{F}, \qquad m = \frac{Q\,M}{nF}$$</p>
<p>$I$ in A, $t$ in s, $M$ = molar mass, $n$ = electrons per formula unit deposited. One faraday (96485 C) = 1 mol of electrons.</p></div>
<div class="box note"><p class="t">Beyond the slides</p><p>Faraday's laws are not on your Module 2 slides, but they are how a battery's capacity (Ah) is turned into moles of Li<sup>+</sup> in lesson 4, and how fuel-cell hydrogen use is found in lesson 5. Learn them once here.</p></div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides: Daniell cell)</p>
<p class="q">Write the half-reactions, cell notation and standard EMF of the Daniell cell, and find $\Delta G^\circ$. $E^\circ$(Zn<sup>2+</sup>/Zn) = −0.76 V, $E^\circ$(Cu<sup>2+</sup>/Cu) = +0.34 V.</p>
<p class="sol">Solution</p>
<ol><li>Zn has the more negative $E^\circ$, so Zn is the anode: Zn → Zn<sup>2+</sup> + 2e<sup>−</sup>.</li>
<li>Cathode: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu. Net: Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, $n = 2$.</li>
<li>Notation: Zn | Zn<sup>2+</sup>(1 M) || Cu<sup>2+</sup>(1 M) | Cu.</li>
<li>$E^\circ_{cell} = 0.34 - (-0.76) = 1.10$ V.</li>
<li>$\Delta G^\circ = -2 \times 96485 \times 1.10 = -212267$ J mol<sup>−1</sup>.</li></ol>
<p class="ans">Answer: $E^\circ_{cell}$ = 1.10 V; $\Delta G^\circ$ = −212.3 kJ mol<sup>−1</sup> (spontaneous).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A cell is built from Mg<sup>2+</sup>/Mg ($E^\circ$ = −2.37 V) and Ag<sup>+</sup>/Ag ($E^\circ$ = +0.80 V). Identify the anode, write the balanced cell reaction and find $E^\circ_{cell}$. Is the reverse reaction possible without an external source?</p>
<p class="sol">Solution</p>
<ol><li>Mg is more negative, so Mg is oxidised: Mg → Mg<sup>2+</sup> + 2e<sup>−</sup>.</li>
<li>Ag<sup>+</sup> + e<sup>−</sup> → Ag must be doubled to balance electrons: 2Ag<sup>+</sup> + 2e<sup>−</sup> → 2Ag.</li>
<li>Net: Mg + 2Ag<sup>+</sup> → Mg<sup>2+</sup> + 2Ag, $n = 2$.</li>
<li>$E^\circ_{cell} = 0.80 - (-2.37) = 3.17$ V. (Doubling the Ag equation does <b>not</b> double its $E^\circ$, because potential is an intensive property.)</li>
<li>Reverse reaction: $E^\circ = -3.17$ V, $\Delta G^\circ \gt 0$, so it needs an applied voltage above 3.17 V (electrolytic).</li></ol>
<p class="ans">Answer: anode Mg, $E^\circ_{cell}$ = 3.17 V (the value used in FAT F1 2025 Q9b). Reverse needs electrolysis.</p></div>

<div class="wex"><p class="lab">Worked example 3 (electrolysis of molten NaCl)</p>
<p class="q">A current of 10.0 A is passed through molten NaCl for 1.00 h. Find the mass of Na formed at the cathode and the volume of Cl<sub>2</sub> at STP (22.4 L mol<sup>−1</sup>). Na = 22.99 g mol<sup>−1</sup>.</p>
<p class="sol">Solution</p>
<ol><li>$Q = It = 10.0 \times 3600 = 36000$ C.</li>
<li>Moles of electrons = 36000 / 96485 = 0.3731 mol.</li>
<li>Na<sup>+</sup> + e<sup>−</sup> → Na: mol Na = 0.3731; mass = 0.3731 × 22.99 = 8.58 g.</li>
<li>2Cl<sup>−</sup> → Cl<sub>2</sub> + 2e<sup>−</sup>: mol Cl<sub>2</sub> = 0.3731/2 = 0.1866 mol; volume = 0.1866 × 22.4 = 4.18 L.</li></ol>
<p class="ans">Answer: 8.58 g Na and 4.18 L Cl<sub>2</sub> at STP.</p></div>

<div class="wex"><p class="lab">Worked example 4 (electroplating)</p>
<p class="q">How much copper is deposited when 2.00 A flows through CuSO<sub>4</sub> solution for 30.0 min? Cu = 63.55 g mol<sup>−1</sup>.</p>
<p class="sol">Solution</p>
<ol><li>$Q = 2.00 \times 1800 = 3600$ C.</li>
<li>$m = \dfrac{QM}{nF} = \dfrac{3600 \times 63.55}{2 \times 96485}$.</li>
<li>$m = 228780 / 192970 = 1.186$ g.</li></ol>
<p class="ans">Answer: about 1.19 g of Cu.</p></div>

<div class="wex"><p class="lab">Worked example 5 (minimum voltage for water splitting)</p>
<p class="q">For 2H<sub>2</sub>O(l) → 2H<sub>2</sub> + O<sub>2</sub>, $\Delta G^\circ$ = +474.3 kJ (for 2 mol water). Find the minimum voltage needed and explain why a practical electrolyser uses about 1.8 to 2.0 V.</p>
<p class="sol">Solution</p>
<ol><li>4 electrons move per 2 H<sub>2</sub>O (anode 2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup>), so $n = 4$.</li>
<li>$E = \Delta G^\circ / nF = 474300 / (4 \times 96485) = 1.229$ V.</li>
<li>Extra voltage is needed for electrode <b>overpotential</b> (slow O<sub>2</sub> and H<sub>2</sub> evolution kinetics) and for the IR drop across the solution.</li></ol>
<p class="ans">Answer: minimum 1.23 V; real cells need extra overpotential, so 1.8 to 2.0 V.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying "anode is always negative". True only in a galvanic cell. In an electrolytic cell the anode is the <b>positive</b> terminal.</li>
<li>Multiplying $E^\circ$ by the stoichiometric coefficient. $E^\circ$ never changes when you multiply a half-equation; $\Delta G^\circ$ does.</li>
<li>Using $E^\circ_{cell} = E^\circ_{cathode} + E^\circ_{anode}$ with reduction potentials. It is cathode <b>minus</b> anode.</li>
<li>Writing the cathode on the left in cell notation. Anode always left.</li>
<li>Forgetting the salt bridge's third role (liquid-junction potential) in a 5-mark answer.</li>
</ul></div>

<div class="box tip"><p class="t">Exam tip</p><p>For any "galvanic vs electrolytic" question draw <b>both</b> diagrams side by side with electrode signs and electron arrows. Examiners award about half the marks to correct labelling.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Galvanic cell converts...</div><div class="bk">Chemical energy into electrical energy; spontaneous, $\Delta G \lt 0$.</div></div>
<div class="flip"><div class="fr">Electrolytic cell converts...</div><div class="bk">Electrical energy into chemical energy; non-spontaneous, $\Delta G \gt 0$.</div></div>
<div class="flip"><div class="fr">Oxidation happens at...</div><div class="bk">The anode, in every type of cell.</div></div>
<div class="flip"><div class="fr">Sign of the cathode in a galvanic cell</div><div class="bk">Positive (+). In an electrolytic cell it is negative.</div></div>
<div class="flip"><div class="fr">Three jobs of a salt bridge</div><div class="bk">Completes the circuit, keeps each half-cell neutral, minimises liquid-junction potential.</div></div>
<div class="flip"><div class="fr">EMF definition</div><div class="bk">Maximum potential difference between the electrodes of a galvanic cell (zero current).</div></div>
<div class="flip"><div class="fr">$E^\circ_{cell}$ formula</div><div class="bk">$E^\circ_{cathode} - E^\circ_{anode}$ (both reduction potentials).</div></div>
<div class="flip"><div class="fr">Link between $\Delta G$ and $E$</div><div class="bk">$\Delta G = -nFE$, F = 96485 C/mol.</div></div>
<div class="flip"><div class="fr">Daniell cell EMF</div><div class="bk">1.10 V (Zn anode, Cu cathode).</div></div>
<div class="flip"><div class="fr">Why add H₂SO₄ to water for electrolysis?</div><div class="bk">Pure water conducts poorly; the added ions are harder to oxidise/reduce than water, so only H₂ and O₂ form.</div></div>
</div>
`,
  quiz: [
    {q: 'In a galvanic cell, the anode is', o: ['positive, where reduction occurs', 'negative, where oxidation occurs', 'positive, where oxidation occurs', 'negative, where reduction occurs'], a: 1, w: 'Oxidation releases electrons into the anode, so it carries excess electrons and is the negative terminal of a galvanic cell.'},
    {q: 'In an electrolytic cell the anode is connected to', o: ['the negative terminal of the source', 'the positive terminal of the source', 'the salt bridge', 'earth'], a: 1, w: 'The source pulls electrons out of the anode (oxidation), so the anode is wired to the positive terminal.'},
    {q: 'Which statement about an electrolytic cell is correct?', o: ['$\\Delta G \\lt 0$ and $E_{cell} \\gt 0$', '$\\Delta G \\gt 0$; an external voltage drives the reaction', 'It always needs a salt bridge', 'It converts chemical energy into electrical energy'], a: 1, w: 'Electrolysis drives a non-spontaneous reaction ($\\Delta G \\gt 0$) using electrical energy from outside.'},
    {q: String.raw`$E^\circ$(Zn$^{2+}$/Zn) = −0.76 V and $E^\circ$(Cu$^{2+}$/Cu) = +0.34 V. $E^\circ_{cell}$ of the Daniell cell is`, o: ['0.42 V', '1.10 V', '−1.10 V', '0.76 V'], a: 1, w: '0.34 − (−0.76) = 1.10 V. Cathode minus anode, both as reduction potentials.'},
    {q: 'The double vertical line || in a cell notation represents', o: ['a phase boundary', 'the external wire', 'a salt bridge', 'an inert electrode'], a: 2, w: 'Single line = phase boundary; double line = salt bridge separating the two half-cells.'},
    {q: 'Which function is NOT performed by a salt bridge?', o: ['Completing the internal circuit', 'Maintaining electrical neutrality', 'Minimising liquid-junction potential', 'Supplying electrons to the cathode'], a: 3, w: 'Electrons travel only through the external wire. The salt bridge carries ions, never electrons.'},
    {q: 'KCl is a good salt-bridge electrolyte mainly because', o: ['it is cheap and coloured', 'K⁺ and Cl⁻ have nearly equal ionic mobilities', 'it reacts with both electrodes', 'it raises the EMF'], a: 1, w: 'Equal mobilities mean almost no charge separation at the junction, so the liquid-junction potential is minimised.'},
    {q: 'For the cell Mg + 2Ag⁺ → Mg²⁺ + 2Ag, $E^\\circ$(Ag⁺/Ag) = 0.80 V, $E^\\circ$(Mg²⁺/Mg) = −2.37 V. $E^\\circ_{cell}$ is', o: ['3.97 V', '3.17 V', '1.57 V', '−3.17 V'], a: 1, w: '0.80 − (−2.37) = 3.17 V. Do not double 0.80 V: $E^\\circ$ is intensive.'},
    {q: 'In the electrolysis of molten NaCl, the product at the cathode is', o: ['Cl₂ gas', 'H₂ gas', 'liquid Na', 'NaOH'], a: 2, w: 'Na⁺ + e⁻ → Na. With no water present, Na⁺ is the only species that can be reduced.'},
    {q: 'In the electrolysis of dilute H₂SO₄ with inert electrodes, the volume ratio H₂ : O₂ is', o: ['1 : 1', '1 : 2', '2 : 1', '4 : 1'], a: 2, w: '2H₂O → 2H₂ + O₂; 4 electrons give 2 H₂ but only 1 O₂.'},
    {q: 'A charge of 96485 C deposits how many moles of Cu from Cu²⁺?', o: ['1 mol', '0.5 mol', '2 mol', '0.25 mol'], a: 1, w: '96485 C = 1 mol e⁻; Cu²⁺ needs 2 e⁻ per atom, so 0.5 mol Cu.'},
    {q: 'Which change makes $\\Delta G^\\circ$ double but leaves $E^\\circ_{cell}$ unchanged?', o: ['Doubling all stoichiometric coefficients', 'Doubling the temperature', 'Doubling the electrode area', 'Doubling the wire length'], a: 0, w: '$\\Delta G^\\circ = -nFE^\\circ$: doubling the equation doubles $n$ (and $\\Delta G^\\circ$) while $E^\\circ$ stays the same.'},
    {q: 'Spot the error: "In the Daniell cell, electrons flow through the salt bridge from Zn to Cu."', o: ['No error', 'Electrons flow from Cu to Zn', 'Electrons flow through the external wire, not the salt bridge', 'The salt bridge carries only anions'], a: 2, w: 'Electrons move only through the metal wire; ions (both K⁺ and Cl⁻) move in the salt bridge.'},
    {q: 'The standard hydrogen electrode is assigned a potential of 0 V', o: ['because it was measured to be zero', 'by convention, as the reference for all half-cells', 'because H₂ is a gas', 'only at 298 K'], a: 1, w: 'Absolute single-electrode potentials cannot be measured, so SHE is defined as 0 V at every temperature by convention.'}
  ],
  exam: [
    {q: 'Distinguish between galvanic and electrolytic cells with one example of each. Support your answer with a justification. (CAT-1 F1 Winter 2025-26, Q1a)', m: 5, ans: String.raw`<p><b>Galvanic cell</b>: converts chemical energy of a spontaneous redox reaction into electrical energy ($\Delta G \lt 0$, $E_{cell} \gt 0$). Anode negative, cathode positive; needs a salt bridge. Example: Daniell cell Zn | Zn²⁺ || Cu²⁺ | Cu, E° = 1.10 V.</p>
<p><b>Electrolytic cell</b>: uses external electrical energy to drive a non-spontaneous reaction ($\Delta G \gt 0$). Anode positive, cathode negative; single vessel, no salt bridge. Example: electrolysis of molten NaCl, cathode 2Na⁺ + 2e⁻ → 2Na, anode 2Cl⁻ → Cl₂ + 2e⁻.</p>
<p><b>Justification</b>: the sign of $\Delta G = -nFE$ decides the type. For Zn + Cu²⁺ the E is +1.10 V so $\Delta G$ = −212 kJ (spontaneous, galvanic). For 2NaCl → 2Na + Cl₂ the E is about −4 V so $\Delta G$ is large and positive (needs electrolysis).</p>
<p><i>Marking: 2 marks comparison points, 2 marks examples with reactions, 1 mark justification via ΔG/E.</i></p>`},
    {q: 'With a neat labelled diagram, explain the construction and working of the Daniell cell. Write the cell notation, electrode reactions and its EMF. State the functions of the salt bridge.', m: 10, ans: String.raw`<p><b>Construction</b>: Zn rod in 1 M ZnSO₄ (anode half-cell) and Cu rod in 1 M CuSO₄ (cathode half-cell). The solutions are joined by a salt bridge (KCl or NH₄Cl in gelatine/agar); the rods are joined by a wire through a voltmeter. (Diagram as in section 2: Zn (−) left, Cu (+) right, e⁻ arrows Zn → Cu in the wire, K⁺ to cathode, Cl⁻ to anode in the bridge.)</p>
<p><b>Reactions</b>: anode Zn → Zn²⁺ + 2e⁻ (oxidation); cathode Cu²⁺ + 2e⁻ → Cu (reduction); net Zn + Cu²⁺ → Zn²⁺ + Cu.</p>
<p><b>Notation</b>: Zn | Zn²⁺(1 M) || Cu²⁺(1 M) | Cu. <b>EMF</b> = 0.34 − (−0.76) = 1.10 V.</p>
<p><b>Working</b>: Zn dissolves, electrons flow through the wire to Cu, where Cu deposits. Zn side becomes positively charged and Cu side negatively charged; ions in the salt bridge neutralise this so the current continues.</p>
<p><b>Salt bridge functions</b>: completes the internal circuit; keeps each half-cell electrically neutral; minimises the liquid-junction potential.</p>
<p><i>Marking: diagram 3, reactions 2, notation and EMF 2, working 1, salt bridge 2.</i></p>`},
    {q: 'Explain the electrolysis of molten NaCl and of acidified water with electrode reactions. Why is a small amount of H₂SO₄ or Na₂SO₄ added to water?', m: 10, ans: String.raw`<p><b>Molten NaCl (about 801 °C, inert electrodes)</b>: Na⁺ ions migrate to the cathode (connected to the negative terminal) and are reduced: 2Na⁺ + 2e⁻ → 2Na(l). Cl⁻ ions migrate to the anode (positive terminal) and are oxidised: 2Cl⁻ → Cl₂(g) + 2e⁻. Overall 2NaCl(l) → 2Na(l) + Cl₂(g). As Na⁺ near the cathode is used up, more migrates in.</p>
<p><b>Water</b>: cathode 4H⁺ + 4e⁻ → 2H₂; anode 2H₂O → O₂ + 4H⁺ + 4e⁻; overall 2H₂O → 2H₂ + O₂ (gas volumes 2 : 1). Minimum voltage = ΔG°/nF = 1.23 V; in practice 1.8 to 2.0 V because of overpotential.</p>
<p><b>Why add an electrolyte</b>: pure water has very few ions (10⁻⁷ M H⁺), so its conductivity is very low. H₂SO₄ or Na₂SO₄ supplies ions; SO₄²⁻ and Na⁺ are harder to oxidise/reduce than water, so they only carry current and are not consumed.</p>`},
    {q: 'A current of 10.0 A is passed for 1 hour through molten NaCl. Calculate the mass of sodium and the volume of chlorine (STP) produced.', m: 5, ans: String.raw`<p>Q = 10.0 × 3600 = 36000 C; mol e⁻ = 36000/96485 = 0.3731.</p><p>Na: 0.3731 mol × 22.99 = <b>8.58 g</b>. Cl₂: 0.3731/2 = 0.1866 mol × 22.4 L = <b>4.18 L</b>.</p><p><i>Marking: Q 1, mol e⁻ 1, Na 1.5, Cl₂ 1.5.</i></p>`},
    {q: 'Define EMF of a cell. Why can a single electrode potential not be measured? How is the standard hydrogen electrode used to assign standard reduction potentials?', m: 5, ans: String.raw`<p>EMF: the maximum potential difference between the two electrodes of a galvanic cell when no current is drawn; it drives electrons from anode to cathode. Feasible reaction: $E_{cell} \gt 0$.</p>
<p>A voltmeter measures only a <i>difference</i>: connecting one electrode always creates a second metal/solution interface, so an isolated half-cell potential is not measurable.</p>
<p>SHE: Pt | H₂(1 bar) | H⁺(1 M), assigned 0.000 V by convention. Each half-cell is coupled with SHE under standard conditions; the measured EMF, with sign (positive if the half-cell acts as cathode), is its standard reduction potential, e.g. Cu²⁺/Cu = +0.34 V, Zn²⁺/Zn = −0.76 V.</p>`},
    {q: 'Using the standard reduction potentials Zn²⁺/Zn = −0.76 V, Cd²⁺/Cd = −0.40 V, Ni²⁺/Ni = −0.25 V, Cu²⁺/Cu = +0.34 V, Ag⁺/Ag = +0.80 V: (a) which pair gives the highest EMF? (b) Can Ni reduce Cu²⁺ spontaneously? (c) Can Cu displace Zn from ZnSO₄? Justify each with E° and ΔG°.', m: 10, ans: String.raw`<p>(a) Highest EMF = most negative anode with most positive cathode: Zn | Zn²⁺ || Ag⁺ | Ag, E° = 0.80 − (−0.76) = <b>1.56 V</b>; ΔG° = −2 × 96485 × 1.56 = −301 kJ.</p>
<p>(b) Ni + Cu²⁺ → Ni²⁺ + Cu: E° = 0.34 − (−0.25) = +0.59 V; ΔG° = −2 × 96485 × 0.59 = −113.9 kJ, negative, so <b>yes</b>, spontaneous.</p>
<p>(c) Cu + Zn²⁺ → Cu²⁺ + Zn: E° = −0.76 − 0.34 = −1.10 V; ΔG° = +212.3 kJ, positive, so <b>no</b>. This reaction can be forced only electrolytically (applied voltage above 1.10 V).</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm2-2',
  mod: 2,
  title: 'Nernst equation: EMF numericals, Gibbs energy and equilibrium constant',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Standard potentials assume 1 M solutions. Real cells never stay at 1 M, so the voltage changes as the cell runs. The Nernst equation tells you exactly how; it is the single most-asked numerical of Module 2 (CAT-2 every slot, FAT too).</p>

<h2>1. Derivation (5-mark favourite)</h2>
<div class="steps">
<div class="st"><b>Step 1.</b> For any reaction, free energy depends on composition through the reaction quotient $Q$: $$\Delta G = \Delta G^\circ + RT\ln Q$$</div>
<div class="st"><b>Step 2.</b> Electrical work: $\Delta G = -nFE$ and $\Delta G^\circ = -nFE^\circ$. Substitute: $$-nFE = -nFE^\circ + RT\ln Q$$</div>
<div class="st"><b>Step 3.</b> Divide by $-nF$: $$E = E^\circ - \frac{RT}{nF}\ln Q$$ This is the <b>Nernst equation</b>.</div>
<div class="st"><b>Step 4.</b> Convert to log base 10 ($\ln x = 2.303\log x$) and put $T$ = 298 K, $R$ = 8.314 J mol⁻¹ K⁻¹, $F$ = 96485 C mol⁻¹: $$\frac{2.303 \times 8.314 \times 298}{96485} = 0.0591\ \text{V}$$ $$E = E^\circ - \frac{0.0591}{n}\log Q$$</div>
<div class="st"><b>Step 5.</b> At equilibrium the cell is "dead": $E = 0$ and $Q = K$. So $$E^\circ = \frac{0.0591}{n}\log K \quad\Longleftrightarrow\quad K = 10^{nE^\circ/0.0591}$$</div>
</div>

<div class="box formula"><p class="t">Nernst equation: every form you need (298 K)</p>
<p><b>Cell:</b> for $M_1 | M_1^{n+}(C_1) \| M_2^{n+}(C_2) | M_2$ $$E_{cell} = E^\circ_{cell} - \frac{0.0591}{n}\log\frac{[M_1^{n+}]_{anode}}{[M_2^{n+}]_{cathode}}$$</p>
<p><b>Single electrode</b> ($M^{n+} + ne^- \to M$): $$E = E^\circ + \frac{0.0591}{n}\log[M^{n+}]$$</p>
<p><b>General</b>: $Q = \dfrac{\prod[\text{products}]^{\nu}}{\prod[\text{reactants}]^{\nu}}$; pure solids and liquids = 1, gases as partial pressure in bar.</p>
<p><b>Any temperature</b>: replace 0.0591 by $2.303RT/F$ (0.0615 V at 310 K).</p>
<p><b>Links</b>: $\Delta G = -nFE$, $\quad \Delta G^\circ = -nFE^\circ = -RT\ln K$.</p></div>

<div class="box tip"><p class="t">Slide shortcut</p><p>Your slides note: "for equimolar solutions of electrolytes" ($C_1 = C_2$), $\log Q = 0$, so $E_{cell} = E^\circ_{cell}$. With equal powers in $Q$ only; this fails for Mg/Ag where $[Ag^+]$ is squared.</p></div>

<h2>2. How the EMF responds to concentration</h2>
<svg class="fig" viewBox="0 0 560 280" role="img" aria-label="Plot of cell EMF against log Q, a falling straight line with slope minus 0.0591 over n, crossing E equals E standard at log Q zero and E zero at Q equals K">
<line x1="60" y1="140" x2="530" y2="140" stroke="currentColor" stroke-width="1.5"/>
<line x1="200" y1="20" x2="200" y2="260" stroke="currentColor" stroke-width="1.5"/>
<text x="525" y="132" text-anchor="end" font-size="12">log Q →</text>
<text x="206" y="30" font-size="12">E</text>
<path d="M70 40 L500 230" fill="none" class="s-acc" stroke-width="3"/>
<circle cx="200" cy="97" r="6" class="d-blue"/>
<text x="212" y="92" font-size="12" class="t-blue">Q = 1: E = E°</text>
<circle cx="297" cy="140" r="6" class="d-red"/>
<text x="305" y="160" font-size="12" class="t-red">Q = K: E = 0 (cell dead)</text>
<rect x="70" y="190" width="120" height="44" rx="6" class="s-green f-green"/>
<text x="130" y="208" text-anchor="middle" font-size="11" class="t-green">Q &lt; 1 (products low)</text>
<text x="130" y="224" text-anchor="middle" font-size="11" class="t-green">E &gt; E°</text>
<rect x="390" y="40" width="130" height="44" rx="6" class="s-amber f-amber"/>
<text x="455" y="58" text-anchor="middle" font-size="11" class="t-amber">Q &gt; K</text>
<text x="455" y="74" text-anchor="middle" font-size="11" class="t-amber">E &lt; 0: reverses</text>
<text x="380" y="215" font-size="12" class="t-acc">slope = −0.0591/n</text>
</svg>
<p>Practical reading: <span class="hl-g">dilute anode solution / concentrated cathode solution raises the EMF</span>; the reverse lowers it. As a battery discharges, products build up, $Q$ grows and the voltage sags.</p>

<div class="tool"><p class="tt">Nernst / EMF calculator <span>edit any box, then Calculate</span></p>
<div class="row">E°(cathode) V <input data-x="ec" type="number" step="0.01" value="0.34" style="width:80px"> E°(anode) V <input data-x="ea" type="number" step="0.01" value="-0.40" style="width:80px"> n <input data-x="n" type="number" min="1" step="1" value="2" style="width:60px"></div>
<div class="row">[anode ion] M <input data-x="ca" type="number" step="any" value="0.01" style="width:90px"> power <input data-x="pa" type="number" min="1" step="1" value="1" style="width:55px"> [cathode ion] M <input data-x="cc" type="number" step="any" value="0.5" style="width:90px"> power <input data-x="pc" type="number" min="1" step="1" value="1" style="width:55px"></div>
<div class="row">T (K) <input data-x="t" type="number" value="298" style="width:80px"> <button class="btn p" data-x="go">Calculate</button> <button class="btn" data-x="inv">Find [anode ion] from measured E</button> measured E (V) <input data-x="em" type="number" step="0.001" value="1.50" style="width:80px"></div>
<div class="out" data-x="out"></div>
<p><small>Presets: slide Cd/Cu loads by default. For Mg + 2Ag⁺ set E°c 0.80, E°a −2.37, n 2, [anode] 0.130, power 1, [cathode] 0.0001, power 2.</small></p>
</div>

<h2>3. Worked numericals (from easy to hard)</h2>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">Write the half-cell reactions, net reaction and EMF of Cd | Cd<sup>2+</sup>(0.01 M) || Cu<sup>2+</sup>(0.5 M) | Cu. $E^\circ$ = −0.40 V and 0.34 V.</p>
<p class="sol">Solution</p>
<ol><li>Anode: Cd → Cd<sup>2+</sup> + 2e<sup>−</sup>; cathode: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu; net: Cd + Cu<sup>2+</sup> → Cd<sup>2+</sup> + Cu, $n=2$.</li>
<li>$E^\circ_{cell} = 0.34 - (-0.40) = 0.74$ V.</li>
<li>$Q = [Cd^{2+}]/[Cu^{2+}] = 0.01/0.5 = 0.02$; $\log Q = -1.699$.</li>
<li>$E = 0.74 - \frac{0.0591}{2}(-1.699) = 0.74 + 0.0502$.</li></ol>
<p class="ans">Answer: $E_{cell}$ = 0.790 V (higher than E° because the anode solution is dilute).</p></div>

<div class="wex"><p class="lab">Worked example 2 (CAT-2 B1, Fall 2026-27, Q1b)</p>
<p class="q">Ni in 0.5 M Ni<sup>2+</sup>, Ag in 0.01 M Ag<sup>+</sup>. $E^\circ$(Ni<sup>2+</sup>/Ni) = −0.25 V, $E^\circ$(Ag<sup>+</sup>/Ag) = +0.80 V. (i) Cell representation (ii) half-reactions (iii) $E_{cell}$ at 25 °C.</p>
<p class="sol">Solution</p>
<ol><li>Ni | Ni<sup>2+</sup>(0.5 M) || Ag<sup>+</sup>(0.01 M) | Ag.</li>
<li>Anode Ni → Ni<sup>2+</sup> + 2e<sup>−</sup>; cathode 2Ag<sup>+</sup> + 2e<sup>−</sup> → 2Ag; net Ni + 2Ag<sup>+</sup> → Ni<sup>2+</sup> + 2Ag, $n = 2$.</li>
<li>$E^\circ = 0.80 - (-0.25) = 1.05$ V.</li>
<li>$Q = \dfrac{[Ni^{2+}]}{[Ag^+]^2} = \dfrac{0.5}{(0.01)^2} = 5000$; $\log Q = 3.699$.</li>
<li>$E = 1.05 - 0.02955 \times 3.699 = 1.05 - 0.1093$.</li></ol>
<p class="ans">Answer: $E_{cell}$ = 0.941 V.</p></div>

<div class="wex"><p class="lab">Worked example 3 (CAT-2 B2, Fall 2026-27, Q1b)</p>
<p class="q">Write the half-cell reactions, net reaction and EMF at 298 K of Zn | Zn<sup>2+</sup>(0.001 M) || Ag<sup>+</sup>(0.1 M) | Ag. $E^\circ$ = −0.76 V and 0.80 V.</p>
<p class="sol">Solution</p>
<ol><li>Net: Zn + 2Ag<sup>+</sup> → Zn<sup>2+</sup> + 2Ag, $n=2$; $E^\circ = 1.56$ V.</li>
<li>$Q = 0.001/(0.1)^2 = 0.1$; $\log Q = -1$.</li>
<li>$E = 1.56 - 0.02955(-1) = 1.56 + 0.0296$.</li></ol>
<p class="ans">Answer: $E_{cell}$ = 1.590 V.</p></div>

<div class="wex"><p class="lab">Worked example 4 (CAT-2 G1, Fall 2025-26, Q5a: unknown concentration)</p>
<p class="q">Zn | Zn<sup>2+</sup>(?) || Ag<sup>+</sup>(0.1 M) | Ag has measured $E$ = 1.50 V at 25 °C. $E^\circ$ = −0.76 and 0.80 V. Find [Zn<sup>2+</sup>].</p>
<p class="sol">Solution</p>
<ol><li>$E^\circ = 1.56$ V, $n=2$, $Q = [Zn^{2+}]/(0.1)^2$.</li>
<li>$1.50 = 1.56 - 0.02955\log Q \Rightarrow \log Q = 0.06/0.02955 = 2.030$.</li>
<li>$Q = 107.3 \Rightarrow [Zn^{2+}] = 107.3 \times 0.01$.</li></ol>
<p class="ans">Answer: [Zn<sup>2+</sup>] ≈ 1.07 M. (Sense check: E is below E°, so Q must be greater than 1.)</p></div>

<div class="wex"><p class="lab">Worked example 5 (FAT F1, Nov/Dec 2025, Q9b)</p>
<p class="q">Represent the cell for Mg(s) + 2Ag<sup>+</sup>(0.0001 M) → Mg<sup>2+</sup>(0.130 M) + 2Ag(s) and find $\Delta G$, given $E^\circ_{cell}$ = 3.17 V.</p>
<p class="sol">Solution</p>
<ol><li>Mg | Mg<sup>2+</sup>(0.130 M) || Ag<sup>+</sup>(0.0001 M) | Ag, $n=2$.</li>
<li>$Q = 0.130/(10^{-4})^2 = 1.30\times10^{7}$; $\log Q = 7.114$.</li>
<li>$E = 3.17 - 0.02955 \times 7.114 = 3.17 - 0.210 = 2.960$ V.</li>
<li>$\Delta G = -nFE = -2 \times 96485 \times 2.960 = -571.1$ kJ.</li></ol>
<p class="ans">Answer: $E$ = 2.96 V; $\Delta G$ = −571 kJ mol<sup>−1</sup> (spontaneous).</p></div>

<div class="wex"><p class="lab">Worked example 6 (equilibrium constant)</p>
<p class="q">Find $K$ for Zn + Cu<sup>2+</sup> ⇌ Zn<sup>2+</sup> + Cu at 298 K ($E^\circ$ = 1.10 V).</p>
<p class="sol">Solution</p>
<ol><li>$\log K = nE^\circ/0.0591 = 2 \times 1.10/0.0591 = 37.2$.</li>
<li>$K = 10^{37.2} \approx 1.6 \times 10^{37}$ (1.5 × 10<sup>37</sup> with 0.05916).</li></ol>
<p class="ans">Answer: $K \approx 10^{37}$: the reaction goes essentially to completion, so a Daniell cell runs until Cu<sup>2+</sup> is almost exhausted.</p></div>

<div class="wex"><p class="lab">Worked example 7 (concentration cell)</p>
<p class="q">Find the EMF of Cu | Cu<sup>2+</sup>(0.01 M) || Cu<sup>2+</sup>(0.1 M) | Cu at 298 K.</p>
<p class="sol">Solution</p>
<ol><li>Same electrode both sides, so $E^\circ_{cell} = 0$.</li>
<li>$E = 0 - \frac{0.0591}{2}\log\frac{0.01}{0.1} = 0.02955$ V.</li></ol>
<p class="ans">Answer: 0.0296 V. The dilute side is the anode; current flows until concentrations equalise.</p></div>

<div class="wex"><p class="lab">Worked example 8 (thermodynamic functions from EMF: your lab experiment 1)</p>
<p class="q">A Zn-Cu cell has $E$ = 1.10 V at 298 K and temperature coefficient $(\partial E/\partial T)_P = -4.0\times10^{-4}$ V K<sup>−1</sup>. Find $\Delta G$, $\Delta S$ and $\Delta H$.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta G = -nFE = -2 \times 96485 \times 1.10 = -212.3$ kJ.</li>
<li>$\Delta S = nF(\partial E/\partial T) = 2 \times 96485 \times (-4.0\times10^{-4}) = -77.2$ J K<sup>−1</sup>.</li>
<li>$\Delta H = \Delta G + T\Delta S = -212267 + 298(-77.19) = -235.3$ kJ (Gibbs-Helmholtz: $\Delta H = -nF[E - T(\partial E/\partial T)]$).</li></ol>
<p class="ans">Answer: $\Delta G$ = −212.3 kJ, $\Delta S$ = −77.2 J K<sup>−1</sup>, $\Delta H$ = −235.3 kJ.</p></div>

<details class="ans"><summary>Try yourself: Fe<sup>3+</sup>/Fe<sup>2+</sup> electrode</summary><p>$E^\circ$(Fe<sup>3+</sup>/Fe<sup>2+</sup>) = 0.77 V. Find $E$ when [Fe<sup>3+</sup>] = 0.01 M, [Fe<sup>2+</sup>] = 0.1 M.</p><p>Fe<sup>3+</sup> + e<sup>−</sup> → Fe<sup>2+</sup>, $n=1$: $E = 0.77 - 0.0591\log(0.1/0.01) = 0.77 - 0.0591 = $ <b>0.711 V</b>.</p></details>
<details class="ans"><summary>Try yourself: hydrogen electrode at pH 3</summary><p>2H<sup>+</sup> + 2e<sup>−</sup> → H<sub>2</sub> (1 bar): $E = 0 - \frac{0.0591}{2}\log\frac{1}{[H^+]^2} = -0.0591\,\text{pH} = $ <b>−0.177 V</b>. This is how a pH meter works.</p></details>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Putting the cathode ion on top of $Q$. In $Q$ the <b>anode</b> ion (a product) is on top.</li>
<li>Forgetting the power: $[Ag^+]^2$ when two Ag<sup>+</sup> are reduced. This changes CAT answers by 0.06 V or more.</li>
<li>Using $n$ from one half-equation when the balanced equation has a different $n$ (Mg/Ag has $n=2$, not 1).</li>
<li>Using 0.0591 at a temperature other than 298 K. Recompute $2.303RT/F$.</li>
<li>Reporting $\Delta G$ in J but writing kJ. Divide by 1000 and keep the sign.</li>
<li>Getting $Q \lt 1$ but an EMF lower than E°. If $Q \lt 1$ then $E \gt E^\circ$; check your sign.</li>
</ul></div>

<div class="box exam"><p class="t">Asked in CAT-2 B1 2026-27, CAT-2 B2 2026-27, CAT-2 G1 2025-26 and FAT F1 2025</p><p>Every one of these papers had a 5-mark Nernst numerical (examples 2 to 5 above). Write: cell notation, half-reactions, net reaction with $n$, E°, Q, E, units. Each step earns a mark.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Nernst equation (298 K)</div><div class="bk">$E = E^\circ - \frac{0.0591}{n}\log Q$</div></div>
<div class="flip"><div class="fr">Where does 0.0591 come from?</div><div class="bk">$2.303RT/F$ at 298 K.</div></div>
<div class="flip"><div class="fr">E at equilibrium</div><div class="bk">Zero; $Q = K$.</div></div>
<div class="flip"><div class="fr">$E^\circ$ and K</div><div class="bk">$E^\circ = \frac{0.0591}{n}\log K$</div></div>
<div class="flip"><div class="fr">Single electrode potential</div><div class="bk">$E = E^\circ + \frac{0.0591}{n}\log[M^{n+}]$</div></div>
<div class="flip"><div class="fr">To raise EMF of Zn/Cu cell</div><div class="bk">Lower [Zn²⁺], raise [Cu²⁺].</div></div>
<div class="flip"><div class="fr">Concentration cell E°</div><div class="bk">0 V; EMF comes only from the concentration ratio.</div></div>
<div class="flip"><div class="fr">ΔS from EMF</div><div class="bk">$\Delta S = nF(\partial E/\partial T)_P$</div></div>
</div>
`,
  quiz: [
    {q: 'The Nernst equation at 298 K is', o: ['$E = E^\\circ + \\frac{0.0591}{n}\\log Q$', '$E = E^\\circ - \\frac{0.0591}{n}\\log Q$', '$E = E^\\circ - 0.0591\\,n\\log Q$', '$E = E^\\circ - \\frac{RT}{F}\\log Q$'], a: 1, w: 'From $\\Delta G = \\Delta G^\\circ + RT\\ln Q$ with $\\Delta G = -nFE$; the minus sign and division by n are both essential.'},
    {q: 'The value 0.0591 V equals', o: ['$RT/F$ at 298 K', '$2.303RT/F$ at 298 K', '$2.303RT/nF$ at 273 K', '$F/2.303RT$'], a: 1, w: '2.303 × 8.314 × 298 / 96485 = 0.0591 V.'},
    {q: 'When a galvanic cell reaches equilibrium', o: ['E = E° and Q = 1', 'E = 0 and Q = K', 'E = 0 and K = 1', 'E° = 0'], a: 1, w: 'A dead cell has no driving force: E = 0, and the quotient has reached K.'},
    {q: 'For Cd | Cd²⁺(0.01 M) || Cu²⁺(0.5 M) | Cu (E° = 0.74 V), the EMF is about', o: ['0.69 V', '0.74 V', '0.79 V', '0.84 V'], a: 2, w: 'Q = 0.02, log Q = −1.70; E = 0.74 + 0.02955 × 1.70 = 0.790 V.'},
    {q: 'For Ni + 2Ag⁺ → Ni²⁺ + 2Ag, the reaction quotient Q is', o: ['[Ni²⁺]/[Ag⁺]', '[Ag⁺]²/[Ni²⁺]', '[Ni²⁺]/[Ag⁺]²', '[Ni²⁺][Ag⁺]²'], a: 2, w: 'Products over reactants with stoichiometric powers; solids Ni and Ag are 1.'},
    {q: 'Which change INCREASES the EMF of the Daniell cell?', o: ['Increasing [Zn²⁺]', 'Decreasing [Cu²⁺]', 'Decreasing [Zn²⁺]', 'Making both 2 M'], a: 2, w: 'Lower [Zn²⁺] lowers Q, so log Q becomes more negative and E rises. Equal concentrations leave E = E°.'},
    {q: 'A concentration cell Cu | Cu²⁺(0.01 M) || Cu²⁺(0.1 M) | Cu has EMF', o: ['0 V', '0.0296 V', '0.0591 V', '0.34 V'], a: 1, w: 'E° = 0; E = −(0.0591/2) log(0.01/0.1) = 0.0296 V.'},
    {q: 'If $E^\\circ_{cell}$ = 0.0591 V and n = 1, K at 298 K is', o: ['1', '10', '0.1', '100'], a: 1, w: 'log K = nE°/0.0591 = 1, so K = 10.'},
    {q: 'A positive $E^\\circ_{cell}$ always means', o: ['K &lt; 1', 'K &gt; 1 and ΔG° &lt; 0', 'ΔG° &gt; 0', 'the reaction is fast'], a: 1, w: 'ΔG° = −nFE° is negative and K = 10^(nE°/0.0591) exceeds 1. Thermodynamics says nothing about speed.'},
    {q: 'Zn | Zn²⁺(?) || Ag⁺(0.1 M) | Ag gives 1.50 V (E° = 1.56 V). [Zn²⁺] is about', o: ['0.011 M', '0.107 M', '1.07 M', '10.7 M'], a: 2, w: 'log Q = 0.06/0.02955 = 2.03, Q = 107; [Zn²⁺] = 107 × (0.1)² = 1.07 M.'},
    {q: 'At 310 K the factor 2.303RT/F becomes', o: ['0.0591 V', '0.0615 V', '0.0568 V', '0.0257 V'], a: 1, w: '2.303 × 8.314 × 310 / 96485 = 0.0615 V.'},
    {q: 'Spot the error: "For Mg + 2Ag⁺ → Mg²⁺ + 2Ag, n = 1 because each Ag⁺ takes one electron."', o: ['No error', 'n = 2 because two electrons are transferred in the balanced equation', 'n = 4', 'n depends on concentration'], a: 1, w: 'n counts electrons transferred in the balanced overall equation: Mg loses 2, two Ag⁺ gain 1 each.'},
    {q: 'The temperature coefficient of a cell is negative. Then ΔS of the cell reaction is', o: ['positive', 'negative', 'zero', 'cannot be found'], a: 1, w: 'ΔS = nF(∂E/∂T); a negative coefficient gives negative ΔS.'},
    {q: 'The EMF of a hydrogen electrode (1 bar H₂) at pH 4 versus SHE is about', o: ['+0.236 V', '−0.236 V', '−0.0591 V', '0 V'], a: 1, w: 'E = −0.0591 × pH = −0.236 V.'},
    {q: 'ΔG for a cell with n = 2 and E = 0.50 V is', o: ['−96.5 kJ', '−48.2 kJ', '+96.5 kJ', '−193 kJ'], a: 0, w: 'ΔG = −2 × 96485 × 0.50 = −96485 J = −96.5 kJ.'}
  ],
  exam: [
    {q: 'Derive the Nernst equation for a single electrode and for a cell. Show how it leads to the relation between E° and the equilibrium constant.', m: 10, ans: String.raw`<p>Start: $\Delta G = \Delta G^\circ + RT\ln Q$ (thermodynamics of a reaction mixture). Electrical work done by the cell: $\Delta G = -nFE$, $\Delta G^\circ = -nFE^\circ$.</p>
<p>So $-nFE = -nFE^\circ + RT\ln Q \Rightarrow E = E^\circ - \dfrac{RT}{nF}\ln Q = E^\circ - \dfrac{2.303RT}{nF}\log Q$.</p>
<p>At 298 K: $2.303RT/F = 0.0591$ V, so $E = E^\circ - \dfrac{0.0591}{n}\log Q$.</p>
<p><b>Single electrode</b> $M^{n+} + ne^- \to M$: $Q = 1/[M^{n+}]$, giving $E = E^\circ + \dfrac{0.0591}{n}\log[M^{n+}]$.</p>
<p><b>Cell</b> $M_1|M_1^{n+}\|M_2^{n+}|M_2$: $E_{cell} = E_{R} - E_{L} = E^\circ_{cell} - \dfrac{0.0591}{n}\log\dfrac{[M_1^{n+}]}{[M_2^{n+}]}$.</p>
<p><b>Equilibrium</b>: E = 0 and Q = K, so $E^\circ = \dfrac{0.0591}{n}\log K$ and $\Delta G^\circ = -RT\ln K$.</p>
<p><i>Marking: thermodynamic start 2, substitution 2, 298 K form 2, electrode and cell forms 2, K relation 2.</i></p>`},
    {q: 'A nickel electrode is immersed in 0.5 M Ni²⁺ and a silver electrode in 0.01 M Ag⁺. E°(Ni²⁺/Ni) = −0.25 V, E°(Ag⁺/Ag) = +0.80 V. (i) Write the cell representation (ii) oxidation and reduction half-cell reactions (iii) E_cell at 25 °C. (CAT-2 B1 2026-27, Q1b)', m: 5, ans: String.raw`<p>(i) Ni | Ni²⁺(0.5 M) || Ag⁺(0.01 M) | Ag.</p><p>(ii) Oxidation (anode) Ni → Ni²⁺ + 2e⁻; reduction (cathode) 2Ag⁺ + 2e⁻ → 2Ag; net Ni + 2Ag⁺ → Ni²⁺ + 2Ag, n = 2.</p><p>(iii) E° = 0.80 − (−0.25) = 1.05 V. Q = 0.5/(0.01)² = 5000. E = 1.05 − (0.0591/2)(3.699) = 1.05 − 0.109 = <b>0.941 V</b>.</p>`},
    {q: 'Write the half-cell reactions, net reaction and calculate the EMF of Zn | Zn²⁺(0.001 M) || Ag⁺(0.1 M) | Ag at 298 K. E° = −0.76 V and 0.80 V. (CAT-2 B2 2026-27, Q1b)', m: 5, ans: String.raw`<p>Anode Zn → Zn²⁺ + 2e⁻; cathode 2Ag⁺ + 2e⁻ → 2Ag; net Zn + 2Ag⁺ → Zn²⁺ + 2Ag (n = 2).</p><p>E° = 0.80 − (−0.76) = 1.56 V. Q = 0.001/(0.1)² = 0.1.</p><p>E = 1.56 − 0.02955 × log 0.1 = 1.56 + 0.0296 = <b>1.590 V</b>.</p>`},
    {q: 'The cell Zn | Zn²⁺(?) || Ag⁺(0.1 M) | Ag has a measured potential of 1.50 V at 25 °C. E° values are −0.76 V and 0.80 V. Calculate [Zn²⁺]. (CAT-2 G1 2025-26, Q5a)', m: 5, ans: String.raw`<p>Net: Zn + 2Ag⁺ → Zn²⁺ + 2Ag, n = 2, E° = 1.56 V.</p><p>$1.50 = 1.56 - \frac{0.0591}{2}\log\frac{[Zn^{2+}]}{(0.1)^2}$</p><p>$\log\frac{[Zn^{2+}]}{0.01} = \frac{0.06 \times 2}{0.0591} = 2.030 \Rightarrow \frac{[Zn^{2+}]}{0.01} = 107.3$</p><p>[Zn²⁺] = <b>1.07 M</b>.</p>`},
    {q: 'Represent the cell in which Mg(s) + 2Ag⁺(0.0001 M) → Mg²⁺(0.130 M) + 2Ag(s) takes place and calculate ΔG of the cell, given E° = 3.17 V. (FAT F1 Nov/Dec 2025, Q9b)', m: 5, ans: String.raw`<p>Mg | Mg²⁺(0.130 M) || Ag⁺(0.0001 M) | Ag; n = 2.</p><p>Q = 0.130/(10⁻⁴)² = 1.30 × 10⁷; log Q = 7.114.</p><p>E = 3.17 − 0.02955 × 7.114 = 3.17 − 0.210 = 2.960 V.</p><p>ΔG = −nFE = −2 × 96485 × 2.960 = −5.711 × 10⁵ J = <b>−571 kJ mol⁻¹</b>; negative, so spontaneous.</p>`},
    {q: 'Calculate the equilibrium constant at 298 K for Zn + Cu²⁺ ⇌ Zn²⁺ + Cu (E° = 1.10 V) and comment on the completeness of the reaction. Also find ΔG°.', m: 5, ans: String.raw`<p>log K = nE°/0.0591 = 2 × 1.10/0.0591 = 37.2, so K ≈ 1.6 × 10³⁷.</p><p>ΔG° = −nFE° = −212.3 kJ (or −RT ln K = −8.314 × 298 × 85.7 = −212 kJ, consistent).</p><p>K is enormous, so at equilibrium [Cu²⁺] is negligible; the displacement of Cu by Zn is effectively complete.</p>`},
    {q: 'The EMF of a Zn-Cu cell is 1.10 V at 298 K and its temperature coefficient is −4.0 × 10⁻⁴ V K⁻¹. Calculate ΔG, ΔS and ΔH of the cell reaction. Explain how this experiment gives thermodynamic data.', m: 10, ans: String.raw`<p>ΔG = −nFE = −2 × 96485 × 1.10 = <b>−212.3 kJ</b>.</p>
<p>From $(\partial \Delta G/\partial T)_P = -\Delta S$ and $\Delta G = -nFE$: $\Delta S = nF(\partial E/\partial T)_P = 2 \times 96485 \times (-4.0\times10^{-4}) = $ <b>−77.2 J K⁻¹</b>.</p>
<p>ΔH = ΔG + TΔS = −212267 + 298 × (−77.19) = <b>−235.3 kJ</b> (Gibbs-Helmholtz form $\Delta H = -nF[E - T(\partial E/\partial T)_P]$).</p>
<p>Method: measure the EMF potentiometrically (zero current, so reversible) at several temperatures, plot E vs T, take the slope as $(\partial E/\partial T)_P$. EMF gives ΔG directly; the slope gives ΔS; combining gives ΔH, all without a calorimeter.</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var out = g('out');
    function vals() {
      return {ec: parseFloat(g('ec').value), ea: parseFloat(g('ea').value), n: parseInt(g('n').value, 10), ca: parseFloat(g('ca').value), pa: parseInt(g('pa').value, 10) || 1, cc: parseFloat(g('cc').value), pc: parseInt(g('pc').value, 10) || 1, t: parseFloat(g('t').value), em: parseFloat(g('em').value)};
    }
    function fmt(x, d) { if (!isFinite(x)) return '?'; var a = Math.abs(x); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return x.toExponential(3); return x.toFixed(d); }
    function calc() {
      var v = vals();
      if (!(v.n > 0) || !(v.ca > 0) || !(v.cc > 0) || !(v.t > 0)) { out.textContent = 'Enter positive n, concentrations and T.'; return; }
      var f = 2.303 * 8.314 * v.t / 96485, e0 = v.ec - v.ea;
      var q = Math.pow(v.ca, v.pa) / Math.pow(v.cc, v.pc), lq = Math.log(q) / Math.LN10;
      var e = e0 - f / v.n * lq, dg = -v.n * 96485 * e / 1000, logk = v.n * e0 / f;
      out.innerHTML = '2.303RT/F = ' + f.toFixed(5) + ' V<br>E°cell = ' + e0.toFixed(3) + ' V<br>Q = ' + fmt(q, 4) + ' (log Q = ' + lq.toFixed(3) + ')<br><b>E = ' + e.toFixed(4) + ' V</b><br>ΔG = ' + dg.toFixed(1) + ' kJ/mol (' + (dg < 0 ? 'spontaneous' : 'non-spontaneous') + ')<br>log K = ' + logk.toFixed(2);
    }
    function inv() {
      var v = vals();
      if (!(v.n > 0) || !(v.cc > 0) || !isFinite(v.em)) { out.textContent = 'Enter n, [cathode ion] and the measured E.'; return; }
      var f = 2.303 * 8.314 * v.t / 96485, e0 = v.ec - v.ea;
      var lq = (e0 - v.em) * v.n / f, q = Math.pow(10, lq);
      var ca = Math.pow(q * Math.pow(v.cc, v.pc), 1 / v.pa);
      out.innerHTML = 'E°cell = ' + e0.toFixed(3) + ' V; log Q = ' + lq.toFixed(3) + '; Q = ' + fmt(q, 3) + '<br><b>[anode ion] = ' + fmt(ca, 4) + ' M</b>';
    }
    g('go').addEventListener('click', calc);
    g('inv').addEventListener('click', inv);
    calc();
  }
});
COURSE.lessons.push({
  id: 'm2-3',
  mod: 2,
  title: 'Electrode materials: semiconductors (intrinsic, extrinsic, purification, crystal growth)',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">An energy device is only as good as its electrodes. Your syllabus asks for "electrode materials with examples (semiconductors)": what a semiconductor is, why temperature and doping change its conductivity, and how ultra-pure single-crystal Si is made for solar cells.</p>

<h2>1. Electrode materials at a glance</h2>
<div class="tw"><table>
<tr><th>Class</th><th>Examples</th><th class="l">Used in (this module)</th></tr>
<tr><td class="b">Metals</td><td>Zn, Cu, Ag, Pt, Ni, Li</td><td class="l">Daniell cell, SHE (Pt), fuel-cell catalysts (Pt), SOFC anode cermet (Ni-YSZ)</td></tr>
<tr><td class="g">Carbon</td><td>graphite, carbon black, graphene</td><td class="l">Li-ion anode (LiC₆), dry-cell cathode collector, DSSC counter electrode</td></tr>
<tr><td class="p">Metal oxides (ceramics)</td><td>LiCoO₂, LiFePO₄, YSZ, LSM</td><td class="l">Li-ion cathode, SOFC electrolyte and cathode</td></tr>
<tr><td class="y">Semiconductors</td><td>Si, Ge, GaAs, CdTe, TiO₂, ZnO</td><td class="l">PV cells (Si), PEC photoelectrodes, DSSC photoanode (TiO₂)</td></tr>
<tr><td class="r">Transparent conductors</td><td>FTO (SnO₂:F), ITO (In₂O₃:Sn)</td><td class="l">front contact of DSSC and thin-film solar cells</td></tr>
</table></div>

<h2>2. What is a semiconductor?</h2>
<div class="box def"><p class="t">Definition (your slides)</p><p>A <b>semiconductor</b> is a solid element or compound that conducts electricity under some conditions but not others, making it a good medium for controlling current. It has an almost <b>filled valence band (VB)</b>, an <b>empty conduction band (CB)</b> and a <b>narrow band gap</b> $E_g$ of the order of 1 eV.</p></div>

<svg class="fig" viewBox="0 0 580 270" role="img" aria-label="Band diagrams of a conductor with overlapping bands, a semiconductor with a small gap of about 1 eV and an insulator with a gap above 5 eV">
<text x="95" y="22" text-anchor="middle" font-size="13" class="t-green">Conductor (metal)</text>
<text x="290" y="22" text-anchor="middle" font-size="13" class="t-amber">Semiconductor</text>
<text x="485" y="22" text-anchor="middle" font-size="13" class="t-red">Insulator</text>
<rect x="45" y="40" width="100" height="80" rx="4" class="s-blue f-blue" stroke-width="2"/>
<rect x="45" y="100" width="100" height="110" rx="4" class="s-green f-green" stroke-width="2" fill-opacity="0.7"/>
<text x="95" y="72" text-anchor="middle" font-size="11" class="t-blue">CB</text>
<text x="95" y="165" text-anchor="middle" font-size="11" class="t-green">VB (overlap)</text>
<rect x="240" y="40" width="100" height="70" rx="4" class="s-blue f-blue" stroke-width="2"/>
<rect x="240" y="145" width="100" height="70" rx="4" class="s-green f-green" stroke-width="2"/>
<text x="290" y="78" text-anchor="middle" font-size="11" class="t-blue">CB (nearly empty)</text>
<text x="290" y="184" text-anchor="middle" font-size="11" class="t-green">VB (nearly full)</text>
<line x1="350" y1="110" x2="350" y2="145" class="s-amber" stroke-width="2"/>
<text x="356" y="132" font-size="11" class="t-amber">Eg ≈ 1 eV</text>
<circle cx="265" cy="95" r="4" class="d-blue"/><circle cx="300" cy="90" r="4" class="d-blue"/>
<circle cx="265" cy="160" r="4" class="s-red f-bg" stroke-width="2"/><circle cx="300" cy="165" r="4" class="s-red f-bg" stroke-width="2"/>
<rect x="435" y="40" width="100" height="50" rx="4" class="s-blue f-blue" stroke-width="2"/>
<rect x="435" y="170" width="100" height="50" rx="4" class="s-green f-green" stroke-width="2"/>
<line x1="545" y1="90" x2="545" y2="170" class="s-red" stroke-width="2"/>
<text x="540" y="245" text-anchor="end" font-size="11" class="t-red">Eg &gt; 5 eV (diamond 5.5)</text>
<text x="290" y="245" text-anchor="middle" font-size="11">● electron in CB &nbsp; ○ hole in VB</text>
<text x="95" y="245" text-anchor="middle" font-size="11" class="t-green">no gap</text>
</svg>

<div class="box danger"><p class="t">Slide check: band-gap values</p><p>Slide 10 gives Eg(Si) = 1.0 eV and Eg(Ge) = 0.7 eV; slide 52 gives Eg(Si) = 1.23 eV at 300 K. The accepted values at 300 K are <b>Si = 1.12 eV</b> and <b>Ge = 0.66 eV</b>. (1.23 eV is the thermodynamic water-splitting voltage from lesson 1, probably mixed up.) Use 1.12 eV for Si in numericals unless the question gives a value.</p></div>

<h2>3. Effect of temperature on conductivity (CAT-1 F1 Winter 2025-26, Q1b)</h2>
<div class="cards">
<div class="card2 green"><b>Metals</b>Free electrons are always present. Heating makes lattice ions vibrate more, so electrons scatter more: <b>resistivity rises, conductivity falls</b> (roughly linearly, positive temperature coefficient of resistance).</div>
<div class="card2 amber"><b>Semiconductors</b>At 0 K all electrons are frozen in the VB, so every semiconductor is an <b>insulator at 0 K</b>. Heating promotes electrons across Eg, creating electron-hole pairs: <b>carrier number rises exponentially, conductivity rises</b> (negative temperature coefficient of resistance).</div>
</div>
<svg class="fig" viewBox="0 0 520 240" role="img" aria-label="Conductivity against temperature: metal curve falls slowly, semiconductor curve rises steeply">
<line x1="60" y1="200" x2="490" y2="200" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="200" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="480" y="222" text-anchor="end" font-size="12">Temperature →</text>
<text x="66" y="28" font-size="12">conductivity σ</text>
<path d="M70 60 C 200 75, 350 100, 480 125" fill="none" class="s-green" stroke-width="3"/>
<text x="400" y="100" font-size="12" class="t-green">metal: σ falls</text>
<path d="M70 196 C 220 194, 330 170, 400 110 S 470 30, 480 25" fill="none" class="s-amber" stroke-width="3"/>
<text x="300" y="160" font-size="12" class="t-amber">semiconductor: σ rises</text>
<text x="70" y="216" font-size="11">0 K</text>
</svg>
<div class="box formula"><p class="t">Formulas (quantitative)</p>
<p>$$\sigma = n e \mu_e + p e \mu_h \qquad\qquad n_i \propto T^{3/2}\,e^{-E_g/2kT}$$</p>
<p>$\sigma$ conductivity (S m<sup>−1</sup>), $n,p$ electron and hole densities, $\mu$ mobilities, $k = 8.617\times10^{-5}$ eV K<sup>−1</sup>. Photon cut-off: $$\lambda_{max}(\text{nm}) = \frac{hc}{E_g} = \frac{1240}{E_g(\text{eV})}$$</p></div>

<h2>4. Types of semiconductor</h2>
<div class="cards">
<div class="card2 blue"><b>Intrinsic</b>Chemically very pure Si or Ge. Poor conductivity. Electrons and holes are created only in pairs, so $n = p = n_i$ (equal numbers of negative and positive carriers). In an electric field, electrons drift one way, holes the other.</div>
<div class="card2 teal"><b>Extrinsic, n-type</b>Doped with a <b>pentavalent</b> (group 15) impurity: P, As, Sb. Four of its five electrons bond to Si; the fifth is loosely held (donor level just below the CB) and becomes a free electron. Majority carriers: electrons.</div>
<div class="card2 pink"><b>Extrinsic, p-type</b>Doped with a <b>trivalent</b> (group 13) impurity: B, Al, In (Ga). One Si-B bond lacks an electron, a <b>hole</b> (acceptor level just above the VB). Majority carriers: holes.</div>
</div>

<svg class="fig" viewBox="0 0 580 250" role="img" aria-label="Silicon lattice doped with phosphorus giving a free electron (n-type) and with boron giving a hole (p-type), with donor and acceptor levels">
<text x="145" y="20" text-anchor="middle" font-size="13" class="t-teal">n-type: Si + P</text>
<text x="435" y="20" text-anchor="middle" font-size="13" class="t-pink">p-type: Si + B</text>
<g stroke="currentColor" stroke-width="2">
<line x1="85" y1="60" x2="205" y2="60"/><line x1="85" y1="120" x2="205" y2="120"/><line x1="85" y1="180" x2="205" y2="180"/>
<line x1="85" y1="60" x2="85" y2="180"/><line x1="145" y1="60" x2="145" y2="180"/><line x1="205" y1="60" x2="205" y2="180"/>
<line x1="375" y1="60" x2="495" y2="60"/><line x1="375" y1="120" x2="495" y2="120"/><line x1="375" y1="180" x2="495" y2="180"/>
<line x1="375" y1="60" x2="375" y2="180"/><line x1="435" y1="60" x2="435" y2="180"/><line x1="495" y1="60" x2="495" y2="180"/>
</g>
<g font-size="11" text-anchor="middle">
<circle cx="85" cy="60" r="14" class="s-gray f-gray"/><text x="85" y="64">Si</text>
<circle cx="145" cy="60" r="14" class="s-gray f-gray"/><text x="145" y="64">Si</text>
<circle cx="205" cy="60" r="14" class="s-gray f-gray"/><text x="205" y="64">Si</text>
<circle cx="85" cy="120" r="14" class="s-gray f-gray"/><text x="85" y="124">Si</text>
<circle cx="145" cy="120" r="16" class="s-teal f-teal" stroke-width="2"/><text x="145" y="124" class="t-teal">P</text>
<circle cx="205" cy="120" r="14" class="s-gray f-gray"/><text x="205" y="124">Si</text>
<circle cx="85" cy="180" r="14" class="s-gray f-gray"/><text x="85" y="184">Si</text>
<circle cx="145" cy="180" r="14" class="s-gray f-gray"/><text x="145" y="184">Si</text>
<circle cx="205" cy="180" r="14" class="s-gray f-gray"/><text x="205" y="184">Si</text>
<circle cx="375" cy="60" r="14" class="s-gray f-gray"/><text x="375" y="64">Si</text>
<circle cx="435" cy="60" r="14" class="s-gray f-gray"/><text x="435" y="64">Si</text>
<circle cx="495" cy="60" r="14" class="s-gray f-gray"/><text x="495" y="64">Si</text>
<circle cx="375" cy="120" r="14" class="s-gray f-gray"/><text x="375" y="124">Si</text>
<circle cx="435" cy="120" r="16" class="s-pink f-pink" stroke-width="2"/><text x="435" y="124" class="t-pink">B</text>
<circle cx="495" cy="120" r="14" class="s-gray f-gray"/><text x="495" y="124">Si</text>
<circle cx="375" cy="180" r="14" class="s-gray f-gray"/><text x="375" y="184">Si</text>
<circle cx="435" cy="180" r="14" class="s-gray f-gray"/><text x="435" y="184">Si</text>
<circle cx="495" cy="180" r="14" class="s-gray f-gray"/><text x="495" y="184">Si</text>
</g>
<circle cx="172" cy="100" r="6" class="d-blue"/>
<text x="180" y="96" font-size="11" class="t-blue">free e⁻</text>
<circle cx="462" cy="120" r="7" class="s-red f-bg" stroke-width="2"/>
<text x="470" y="108" font-size="11" class="t-red">hole</text>
<text x="145" y="215" text-anchor="middle" font-size="11" class="t-teal">donor level just below CB</text>
<text x="145" y="232" text-anchor="middle" font-size="11" class="t-teal">majority carriers: electrons</text>
<text x="435" y="215" text-anchor="middle" font-size="11" class="t-pink">acceptor level just above VB</text>
<text x="435" y="232" text-anchor="middle" font-size="11" class="t-pink">majority carriers: holes</text>
</svg>

<p><b>Elemental semiconductors:</b> Si, Ge. <b>Compound semiconductors</b> (slides): InSb, InAs, GaP, GaSb, GaAs, SiC, GaN; for solar and photo-electrodes also CdTe, CdS, TiO<sub>2</sub>, ZnO.</p>

<h2>5. Forms of silicon for PV (slides 14-16)</h2>
<div class="tw"><table>
<tr><th>Form</th><th>Structure</th><th>Module efficiency</th><th>Cost</th></tr>
<tr><td class="b">Single-crystal (mono)</td><td class="l">one ordered, repetitive lattice through the whole sample</td><td class="g">15-18%</td><td class="r">expensive (grown as one large crystal)</td></tr>
<tr><td class="p">Polycrystalline</td><td class="l">many crystalline grains, independently oriented; disorder at grain boundaries</td><td class="y">12-16%</td><td class="y">cheaper (cast in ingots)</td></tr>
<tr><td class="y">Amorphous (thin film)</td><td class="l">no long-range order</td><td class="r">4-8%</td><td class="g">cheapest per watt; deposits on many surfaces</td></tr>
</table></div>
<div class="box note"><p class="t">Beyond the slides</p><p>These are the slide figures (older technology). Commercial mono-Si modules in 2026 typically reach 20-23%; the best lab Si cells about 27%. In an exam, quote the slide ranges.</p></div>

<h2>6. Preparing ultra-pure (99.9999%) Si and Ge</h2>
<div class="steps">
<div class="st"><b>Stage 1: Distillation.</b> Convert the element into a volatile chloride and separate by boiling point. Ge: impure Ge → GeCl<sub>4</sub> (b.p. 83.1 °C); As impurity removed with HCl, then fractional distillation in Cl<sub>2</sub>. Hydrolyse and reduce:<br>GeCl<sub>4</sub> + 2H<sub>2</sub>O → GeO<sub>2</sub> + 4HCl &nbsp;&nbsp; GeO<sub>2</sub> + 2H<sub>2</sub> → Ge + 2H<sub>2</sub>O.<br>Si: distilled trichlorosilane SiHCl<sub>3</sub> is reduced by H<sub>2</sub> to high-purity Si.</div>
<div class="st"><b>Stage 2: Zone refining.</b> A narrow molten zone (RF heater) is moved slowly along a rod. Impurities are more soluble in the melt than in the solid, so they travel with the molten zone and collect at one end, which is cut off. Repeated passes give 99.9999% purity. Used for Ge, Si, Ga.</div>
<div class="st"><b>Stage 3: Czochralski crystal pulling.</b> Zone-refined material is polycrystalline. It is melted in a quartz crucible; a <b>single-crystal seed</b> on a rotating rod touches the melt and is pulled up slowly. Atoms freeze copying the seed's lattice, giving one large single crystal (300 mm diameter, over 250 kg ingots). Dopant (B or P) can be added to the melt.</div>
<div class="st"><b>Stage 4: Doping techniques (SCOPE deck).</b> <i>Epitaxy</i>: SiCl<sub>4</sub> + H<sub>2</sub> + N<sub>2</sub> vapour with PH<sub>3</sub> (n-type) or B<sub>2</sub>H<sub>6</sub> (p-type) deposits a doped single-crystal film on a heated wafer in a quartz tube. <i>Diffusion</i>: dopant atoms diffuse from a solid or gas into the hot wafer without melting; depth is controllable below a micrometre.</div>
</div>

<svg class="fig" viewBox="0 0 560 250" role="img" aria-label="Zone refining: heater moves along the rod, molten zone carries impurities to the end. Czochralski: seed crystal pulled and rotated from a melt">
<text x="140" y="20" text-anchor="middle" font-size="13" class="t-acc">Zone refining</text>
<rect x="20" y="70" width="240" height="40" rx="6" class="s-gray f-gray" stroke-width="2"/>
<rect x="110" y="68" width="40" height="44" rx="4" class="s-red f-red" stroke-width="2"/>
<text x="130" y="94" text-anchor="middle" font-size="10" class="t-red">melt</text>
<rect x="104" y="120" width="52" height="16" rx="3" class="d-amber"/>
<text x="130" y="152" text-anchor="middle" font-size="11" class="t-amber">moving heater →</text>
<text x="60" y="60" text-anchor="middle" font-size="11" class="t-green">pure solid</text>
<text x="225" y="60" text-anchor="middle" font-size="11" class="t-red">impurities</text>
<rect x="232" y="72" width="26" height="36" class="d-red" fill-opacity="0.5"/>
<text x="420" y="20" text-anchor="middle" font-size="13" class="t-acc">Czochralski pulling</text>
<line x1="420" y1="30" x2="420" y2="80" stroke="currentColor" stroke-width="3"/>
<text x="430" y="44" font-size="11">pull up, rotate</text>
<path d="M395 80 H445 L455 150 Q420 165 385 150 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="420" y="120" text-anchor="middle" font-size="11" class="t-blue">single crystal</text>
<rect x="414" y="78" width="12" height="10" class="d-purple"/>
<text x="470" y="88" font-size="10" class="t-purple">seed</text>
<path d="M350 160 V220 H490 V160" fill="none" class="s-gray" stroke-width="3"/>
<rect x="353" y="170" width="134" height="48" class="s-red f-red"/>
<text x="420" y="198" text-anchor="middle" font-size="11" class="t-red">Si melt (1414 °C)</text>
<text x="420" y="240" text-anchor="middle" font-size="11">quartz crucible + heater</text>
</svg>

<h2>7. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (cut-off wavelength)</p>
<p class="q">Find the longest wavelength each material can absorb: Si (1.12 eV), Ge (0.66 eV), GaAs (1.42 eV), TiO<sub>2</sub> (3.2 eV). Which can use visible light (400-700 nm)?</p>
<p class="sol">Solution</p>
<ol><li>$\lambda_{max} = 1240/E_g$ nm.</li>
<li>Si: 1240/1.12 = 1107 nm; Ge: 1879 nm; GaAs: 873 nm; TiO<sub>2</sub>: 387 nm.</li>
<li>Si, Ge, GaAs absorb all visible light (and some IR). TiO<sub>2</sub> absorbs only UV (below 387 nm).</li></ol>
<p class="ans">Answer: TiO<sub>2</sub> alone is blind to visible light, which is why DSSCs need a dye (lesson 7).</p></div>

<div class="wex"><p class="lab">Worked example 2 (doping raises conductivity)</p>
<p class="q">Intrinsic Si at 300 K: $n_i$ = 1.5 × 10<sup>16</sup> m<sup>−3</sup>, $\mu_e$ = 0.135, $\mu_h$ = 0.048 m<sup>2</sup> V<sup>−1</sup> s<sup>−1</sup>. Find σ. Then find σ after doping with 1 P atom per 10<sup>6</sup> Si atoms (Si has 5.0 × 10<sup>28</sup> atoms m<sup>−3</sup>).</p>
<p class="sol">Solution</p>
<ol><li>Intrinsic: $\sigma = n_i e(\mu_e+\mu_h) = 1.5\times10^{16}\times1.602\times10^{-19}\times0.183 = 4.4\times10^{-4}$ S m<sup>−1</sup>.</li>
<li>Donors: $N_d = 5.0\times10^{28}/10^6 = 5.0\times10^{22}$ m<sup>−3</sup>; each P gives one electron, $n \approx N_d$.</li>
<li>$\sigma \approx n e\mu_e = 5.0\times10^{22}\times1.602\times10^{-19}\times0.135 = 1.08\times10^{3}$ S m<sup>−1</sup>.</li></ol>
<p class="ans">Answer: 1 ppm of P raises σ by a factor of about 2.5 million (4.4 × 10<sup>−4</sup> to 1.1 × 10<sup>3</sup> S m<sup>−1</sup>).</p></div>

<div class="wex"><p class="lab">Worked example 3 (minority carriers)</p>
<p class="q">In the n-type Si above ($n$ = 5.0 × 10<sup>22</sup> m<sup>−3</sup>), find the hole density using the mass-action law $np = n_i^2$.</p>
<p class="sol">Solution</p>
<ol><li>$p = n_i^2/n = (1.5\times10^{16})^2 / 5.0\times10^{22}$.</li>
<li>$p = 2.25\times10^{32}/5.0\times10^{22} = 4.5\times10^{9}$ m<sup>−3</sup>.</li></ol>
<p class="ans">Answer: 4.5 × 10<sup>9</sup> m<sup>−3</sup>; holes are minority carriers, about 10<sup>13</sup> times fewer than electrons.</p></div>

<div class="wex"><p class="lab">Worked example 4 (temperature effect)</p>
<p class="q">Using $n_i \propto T^{3/2}e^{-E_g/2kT}$, by what factor does $n_i$ of Si (1.12 eV) increase from 300 K to 350 K?</p>
<p class="sol">Solution</p>
<ol><li>$\dfrac{n_2}{n_1} = \left(\dfrac{350}{300}\right)^{3/2}\exp\!\left[-\dfrac{E_g}{2k}\left(\dfrac{1}{350}-\dfrac{1}{300}\right)\right]$.</li>
<li>$E_g/2k = 1.12/(2\times8.617\times10^{-5}) = 6499$ K; bracket $= -4.762\times10^{-4}$; exponent = +3.095, $e^{3.095} = 22.1$.</li>
<li>$(1.1667)^{1.5} = 1.260$; product = 27.8.</li></ol>
<p class="ans">Answer: about 28 times more carriers for a 50 K rise; this is why semiconductor σ climbs steeply with T, while a metal's falls slightly.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling a p-type semiconductor "positively charged". Doped crystals are electrically neutral; "p" refers to majority carriers.</li>
<li>Saying P is trivalent. P, As, Sb are <b>pentavalent</b> (n-type); B, Al, In are <b>trivalent</b> (p-type).</li>
<li>Writing that conductivity of semiconductors decreases with temperature. It increases (resistivity decreases).</li>
<li>Mixing up zone refining (purification) with Czochralski (single-crystal growth).</li>
<li>Using 1.0 or 1.23 eV for Si from the slides without checking: 1.12 eV is correct.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Semiconductor band picture</div><div class="bk">Nearly full VB, nearly empty CB, small gap (~1 eV).</div></div>
<div class="flip"><div class="fr">Eg of Si and Ge (300 K)</div><div class="bk">1.12 eV and 0.66 eV.</div></div>
<div class="flip"><div class="fr">Semiconductor at 0 K</div><div class="bk">An insulator: all electrons frozen in VB.</div></div>
<div class="flip"><div class="fr">n-type dopants</div><div class="bk">Pentavalent: P, As, Sb. Donor level below CB.</div></div>
<div class="flip"><div class="fr">p-type dopants</div><div class="bk">Trivalent: B, Al, In. Acceptor level above VB.</div></div>
<div class="flip"><div class="fr">Zone refining principle</div><div class="bk">Impurities are more soluble in the melt, so they travel with the molten zone.</div></div>
<div class="flip"><div class="fr">Czochralski method</div><div class="bk">Single-crystal seed pulled and rotated from a melt; atoms copy the seed lattice.</div></div>
<div class="flip"><div class="fr">Efficiency: mono / poly / amorphous Si (slides)</div><div class="bk">15-18% / 12-16% / 4-8%.</div></div>
<div class="flip"><div class="fr">Cut-off wavelength formula</div><div class="bk">λmax (nm) = 1240 / Eg (eV).</div></div>
<div class="flip"><div class="fr">Si purification chloride</div><div class="bk">Trichlorosilane SiHCl₃ (Ge uses GeCl₄).</div></div>
</div>
`,
  quiz: [
    {q: 'The band gap of silicon at 300 K is', o: ['0.66 eV', '1.12 eV', '1.23 eV', '3.2 eV'], a: 1, w: '1.12 eV. 0.66 eV is Ge, 3.2 eV is TiO₂, and 1.23 V is the water-splitting voltage (slide 52 confuses these).'},
    {q: 'At 0 K, a pure semiconductor behaves as', o: ['a superconductor', 'a metal', 'an insulator', 'a p-type material'], a: 2, w: 'With no thermal energy no electron can cross Eg, so there are no carriers.'},
    {q: 'As temperature rises, the conductivity of a metal ___ and of a semiconductor ___', o: ['rises, rises', 'falls, rises', 'rises, falls', 'falls, falls'], a: 1, w: 'Metal: more lattice scattering. Semiconductor: exponentially more carriers across the gap.'},
    {q: 'An n-type semiconductor is obtained by doping Si with', o: ['boron', 'aluminium', 'arsenic', 'indium'], a: 2, w: 'As is pentavalent; its fifth electron becomes a free carrier.'},
    {q: 'In p-type silicon, the majority carriers are', o: ['electrons', 'holes', 'protons', 'Li⁺ ions'], a: 1, w: 'Trivalent dopants leave missing-electron sites (holes) that act as positive carriers.'},
    {q: 'In an intrinsic semiconductor', o: ['n &gt; p', 'p &gt; n', 'n = p', 'n = 0'], a: 2, w: 'Carriers are created only as electron-hole pairs, so n = p = nᵢ.'},
    {q: 'The principle of zone refining is that impurities are', o: ['more volatile than the metal', 'more soluble in the molten phase than the solid', 'magnetic', 'heavier and sink'], a: 1, w: 'As the melt zone moves, the freezing solid rejects impurities into the melt, sweeping them to one end.'},
    {q: 'The Czochralski technique is used to', o: ['remove arsenic from GeCl₄', 'grow a single crystal from a melt using a seed', 'dope a wafer by diffusion', 'make amorphous Si films'], a: 1, w: 'Seed crystal + slow rotating pull gives a large single crystal that copies the seed lattice.'},
    {q: 'The volatile compound distilled to purify silicon is', o: ['SiO₂', 'SiC', 'SiHCl₃', 'SiH₄O'], a: 2, w: 'Trichlorosilane is fractionally distilled and then reduced with H₂.'},
    {q: 'According to the slides, amorphous Si solar cells are', o: ['most efficient and costly', '4-8% efficient and cheapest per watt', '15-18% efficient', 'made by Czochralski pulling'], a: 1, w: 'Thin-film amorphous Si trades efficiency for low cost and easy deposition.'},
    {q: 'The longest wavelength silicon (1.12 eV) can absorb is about', o: ['387 nm', '550 nm', '1107 nm', '1879 nm'], a: 2, w: '1240/1.12 = 1107 nm.'},
    {q: 'Which is a compound semiconductor?', o: ['Ge', 'GaAs', 'Si', 'Cu'], a: 1, w: 'GaAs (group 13-15). Si and Ge are elemental; Cu is a metal.'},
    {q: 'Doping Si with 1 ppm P increases conductivity roughly', o: ['2 times', '100 times', 'a million times', 'not at all'], a: 2, w: 'From about 4 × 10⁻⁴ to about 10³ S/m: factor ~2.5 × 10⁶.'},
    {q: 'Spot the error: "Boron-doped Si is n-type because B has 3 valence electrons."', o: ['No error', 'B-doped Si is p-type: 3 valence electrons leave a hole', 'B has 5 valence electrons', 'Doping with B makes Si an insulator'], a: 1, w: 'Trivalent dopant = acceptor = p-type.'},
    {q: 'For n-type Si with n = 10²² m⁻³ and nᵢ = 1.5 × 10¹⁶ m⁻³, the hole density is', o: ['1.5 × 10¹⁶', '2.25 × 10¹⁰', '10²²', '2.25 × 10³²'], a: 1, w: 'p = nᵢ²/n = 2.25 × 10³² / 10²² = 2.25 × 10¹⁰ m⁻³.'}
  ],
  exam: [
    {q: 'How does the conductivity of metals and semiconductors vary with temperature? Explain. (CAT-1 F1 Winter 2025-26, Q1b)', m: 5, ans: String.raw`<p><b>Metals</b>: carriers (free electrons) are fixed in number. As T rises, lattice vibrations increase and scatter electrons, so mobility falls: resistivity rises roughly linearly ($\rho = \rho_0[1+\alpha(T-T_0)]$), conductivity falls.</p>
<p><b>Semiconductors</b>: at 0 K all electrons are in the VB, so it is an insulator. As T rises, electrons gain thermal energy to cross Eg; each creates an electron-hole pair. $n_i \propto T^{3/2}e^{-E_g/2kT}$ rises exponentially, which outweighs the small fall in mobility, so conductivity rises sharply (resistivity falls).</p>
<p>Sketch: σ vs T, falling curve for metal, rising exponential for semiconductor. <i>Marking: metal 2, semiconductor 2, graph 1.</i></p>`},
    {q: 'Differentiate intrinsic and extrinsic semiconductors. Explain n-type and p-type semiconductors with band diagrams and examples.', m: 10, ans: String.raw`<p><b>Intrinsic</b>: very pure Si/Ge; carriers only from thermal excitation; n = p = nᵢ; poor conductivity; strongly temperature dependent.</p>
<p><b>Extrinsic</b>: intrinsic material + controlled trace impurity (doping, ppm level) to raise and control conductivity.</p>
<p><b>n-type</b>: Si doped with pentavalent P, As or Sb. Four electrons form covalent bonds; the fifth is weakly bound, occupying a donor level about 0.05 eV below the CB, and is easily promoted. Majority carriers electrons, minority holes.</p>
<p><b>p-type</b>: Si doped with trivalent B, Al or In. One bond is incomplete, creating a hole; acceptor level just above the VB accepts electrons from the VB, leaving mobile holes. Majority carriers holes.</p>
<p>Band diagrams: CB and VB with a dashed donor line just below CB (n-type) or acceptor line just above VB (p-type). Examples: P-doped Si (n), B-doped Si (p); compound semiconductors GaAs, InSb, GaN, SiC.</p>`},
    {q: 'Describe the preparation of ultrapure silicon/germanium by distillation, zone refining and the Czochralski crystal-pulling technique. Give the chemical equations involved.', m: 10, ans: String.raw`<p><b>Distillation</b>: impure Ge converted to GeCl₄ (b.p. 83.1 °C); As removed with HCl; fractional distillation in Cl₂ gives pure GeCl₄; hydrolysis GeCl₄ + 2H₂O → GeO₂ + 4HCl; reduction GeO₂ + 2H₂ → Ge + 2H₂O. Si: distilled SiHCl₃ reduced by H₂ (SiHCl₃ + H₂ → Si + 3HCl).</p>
<p><b>Zone refining</b>: a rod passes through a ring heater that melts a narrow zone. Impurities are more soluble in the melt than in the solid, so as the zone moves they concentrate at the far end, which is discarded. Multiple passes give 99.9999% purity.</p>
<p><b>Czochralski</b>: zone-refined (polycrystalline) Si melted in a quartz crucible under inert gas; a single-crystal seed on a rotating rod dipped in and slowly withdrawn; atoms solidify in the seed's orientation, giving a large single-crystal ingot (300 mm, more than 250 kg); doping by adding B or P to the melt. Wafers are sliced for PV cells.</p>
<p><i>Diagrams of zone refining and crystal puller expected.</i></p>`},
    {q: 'Compare single-crystal, polycrystalline and amorphous silicon used in photovoltaic cells with respect to structure, efficiency, cost and method of manufacture.', m: 5, ans: String.raw`<p>Single-crystal: one continuous ordered lattice; 15-18% efficient (slides); expensive; grown as a large crystal by Czochralski pulling.</p><p>Polycrystalline: many randomly oriented grains; grain boundaries trap carriers, 12-16% efficient; cheaper; cast as ingots.</p><p>Amorphous: no long-range order, many dangling bonds; 4-8% efficient; cheapest per watt; deposited as thin film on glass, metal or plastic; flexible.</p>`},
    {q: 'Calculate the conductivity of intrinsic Si at 300 K (nᵢ = 1.5 × 10¹⁶ m⁻³, μₑ = 0.135 m² V⁻¹ s⁻¹, μₕ = 0.048 m² V⁻¹ s⁻¹) and after doping 1 P atom per 10⁶ Si atoms (5.0 × 10²⁸ Si atoms m⁻³). Comment.', m: 5, ans: String.raw`<p>Intrinsic: σ = nᵢe(μₑ+μₕ) = 1.5 × 10¹⁶ × 1.602 × 10⁻¹⁹ × 0.183 = <b>4.4 × 10⁻⁴ S m⁻¹</b>.</p><p>Doped: n ≈ Nd = 5.0 × 10²² m⁻³; σ ≈ neμₑ = 5.0 × 10²² × 1.602 × 10⁻¹⁹ × 0.135 = <b>1.08 × 10³ S m⁻¹</b>.</p><p>Comment: 1 ppm dopant increases σ about 2.5 × 10⁶ times, which is why doping (not temperature) is used to control device conductivity.</p>`},
    {q: 'Calculate the threshold wavelength of light absorbed by Si (Eg = 1.12 eV), GaAs (1.42 eV) and TiO₂ (3.2 eV). Which of these can act as a solar absorber on its own? Justify.', m: 5, ans: String.raw`<p>λ = hc/Eg = 1240/Eg nm: Si 1107 nm, GaAs 873 nm, TiO₂ 387 nm.</p><p>Si and GaAs absorb the whole visible region and part of the near-IR, so they are good solar absorbers (GaAs's 1.42 eV is near the ideal 1.1-1.5 eV range). TiO₂ absorbs only UV (about 4-5% of sunlight), so it needs a dye sensitiser (DSSC) to harvest visible light.</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm2-4',
  mod: 2,
  title: 'Batteries: classification and the chemistry of lithium-ion secondary batteries',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">A Li-ion question has appeared in every CAT-2 and FAT paper you have (CAT-2 B1, B2, G1; FAT F1, G1), often disguised as "a rechargeable cell based on reversible insertion of a light metal ion into layered hosts". This lesson gives you the diagram, the reactions, the "why lithium" argument and the capacity numericals.</p>

<h2>1. What is a battery?</h2>
<div class="box def"><p class="t">Definition (slides)</p><p>A <b>battery</b> is one or more electrochemical cells connected in series, parallel or both, converting chemical energy into electrical energy. Each cell has three major parts:</p>
<ul><li><b>Anode</b>: the <i>reducing</i> electrode, which gives up electrons to the external circuit (is oxidised).</li>
<li><b>Cathode</b>: the <i>oxidising</i> electrode, which accepts electrons from the external circuit (is reduced).</li>
<li><b>Electrolyte</b>: the ionic conductor between them (plus a separator to stop short circuits).</li></ul></div>

<div class="box formula"><p class="t">Battery vocabulary and formulas</p>
<p>Capacity $C$ (Ah or mAh) = charge delivered: $C = I \times t$. &nbsp; Energy (Wh) = $V_{nominal}\times C$. &nbsp; Runtime = energy / power = $C/I$.</p>
<p>Specific energy (Wh kg<sup>−1</sup>) = energy / mass. &nbsp; Energy density (Wh L<sup>−1</sup>) = energy / volume. &nbsp; C-rate: 1C empties the cell in 1 h ($I = C/1\,\text{h}$).</p>
<p>Series ($S$ cells): voltage adds, capacity same. Parallel ($P$ strings): capacity adds, voltage same. Pack energy = $S \cdot P \cdot V \cdot C$.</p>
<p>Theoretical specific capacity of an electrode: $$q = \frac{nF}{3.6\,M}\ \text{mAh g}^{-1}$$ ($n$ electrons per formula unit, $M$ in g mol<sup>−1</sup>; 1 mAh = 3.6 C). State of charge: SOC = remaining charge / rated charge × 100%.</p></div>

<h2>2. Classification (slides)</h2>
<svg class="fig" viewBox="0 0 580 230" role="img" aria-label="Classification tree: batteries split into primary (non-rechargeable), secondary (rechargeable) and flow batteries and fuel cells, each with examples">
<rect x="220" y="10" width="140" height="36" rx="8" class="s-acc f-acc" stroke-width="2"/>
<text x="290" y="33" text-anchor="middle" font-size="13" class="t-acc">Cells / batteries</text>
<path d="M290 46 V64 M95 64 H485 M95 64 V80 M290 64 V80 M485 64 V80" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="15" y="80" width="160" height="44" rx="8" class="s-red f-red" stroke-width="2"/>
<text x="95" y="99" text-anchor="middle" font-size="12" class="t-red">Primary</text>
<text x="95" y="115" text-anchor="middle" font-size="11" class="t-red">not reversible, use once</text>
<rect x="210" y="80" width="160" height="44" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="290" y="99" text-anchor="middle" font-size="12" class="t-green">Secondary</text>
<text x="290" y="115" text-anchor="middle" font-size="11" class="t-green">reversible, rechargeable</text>
<rect x="405" y="80" width="160" height="44" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="485" y="99" text-anchor="middle" font-size="12" class="t-blue">Flow battery / fuel cell</text>
<text x="485" y="115" text-anchor="middle" font-size="11" class="t-blue">reactants flow through</text>
<text x="95" y="150" text-anchor="middle" font-size="11">Leclanché dry cell</text>
<text x="95" y="168" text-anchor="middle" font-size="11">alkaline cell</text>
<text x="95" y="186" text-anchor="middle" font-size="11">lithium primary (Li-MnO₂)</text>
<text x="290" y="150" text-anchor="middle" font-size="11">lead-acid</text>
<text x="290" y="168" text-anchor="middle" font-size="11">Ni-Cd, Ni-MH</text>
<text x="290" y="186" text-anchor="middle" font-size="11" class="t-green">lithium-ion</text>
<text x="485" y="150" text-anchor="middle" font-size="11">H₂-O₂ fuel cell (HOFC)</text>
<text x="485" y="168" text-anchor="middle" font-size="11">solid oxide fuel cell</text>
<text x="485" y="186" text-anchor="middle" font-size="11">vanadium redox flow</text>
<text x="290" y="220" text-anchor="middle" font-size="11" class="t-mute">all three convert chemical energy directly into electricity</text>
</svg>

<div class="tw"><table>
<tr><th>Cell</th><th>Type</th><th class="l">Anode / cathode reactions (discharge)</th><th>Voltage</th></tr>
<tr><td>Leclanché (dry)</td><td class="r">primary</td><td class="l">Zn → Zn²⁺ + 2e⁻ / 2MnO₂ + 2NH₄⁺ + 2e⁻ → Mn₂O₃ + 2NH₃ + H₂O</td><td>1.5 V</td></tr>
<tr><td>Alkaline</td><td class="r">primary</td><td class="l">Zn + 2OH⁻ → ZnO + H₂O + 2e⁻ / 2MnO₂ + H₂O + 2e⁻ → Mn₂O₃ + 2OH⁻</td><td>1.5 V</td></tr>
<tr><td>Lead-acid</td><td class="g">secondary</td><td class="l">Pb + SO₄²⁻ → PbSO₄ + 2e⁻ / PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻ → PbSO₄ + 2H₂O</td><td>2.0 V</td></tr>
<tr><td>Ni-Cd</td><td class="g">secondary</td><td class="l">Cd + 2OH⁻ → Cd(OH)₂ + 2e⁻ / NiO(OH) + H₂O + e⁻ → Ni(OH)₂ + OH⁻</td><td>1.2-1.3 V</td></tr>
<tr><td>Ni-MH</td><td class="g">secondary</td><td class="l">MH + OH⁻ → M + H₂O + e⁻ / NiO(OH) + H₂O + e⁻ → Ni(OH)₂ + OH⁻</td><td>1.2-1.3 V</td></tr>
<tr class="hl"><td>Li-ion</td><td class="g">secondary</td><td class="l">LiₓC₆ → C₆ + xLi⁺ + xe⁻ / Li₁₋ₓCoO₂ + xLi⁺ + xe⁻ → LiCoO₂</td><td>3.6-3.7 V</td></tr>
</table></div>

<h3>Primary vs secondary vs fuel cell (slide 47)</h3>
<div class="tw"><table>
<tr><th>Feature</th><th>Primary</th><th>Secondary</th><th>Fuel cell</th></tr>
<tr><td class="l">Reaction</td><td class="r">irreversible</td><td class="g">reversible by reverse current</td><td class="b">continuous; reactants fed in</td></tr>
<tr><td class="l">Recharge</td><td>no; discarded when dead</td><td>yes, hundreds to thousands of cycles</td><td>no recharge; refuel</td></tr>
<tr><td class="l">Energy storage</td><td>stored inside</td><td>stored inside</td><td>stored outside (tank); cannot store electricity</td></tr>
<tr><td class="l">Life</td><td>until reactants used</td><td>cycle life</td><td>as long as fuel and O₂ are supplied</td></tr>
<tr><td class="l">Examples</td><td>dry cell, alkaline, Li-MnO₂</td><td>lead-acid, Ni-Cd, Ni-MH, Li-ion</td><td>H₂-O₂ (PEMFC, AFC), SOFC</td></tr>
</table></div>

<h2>3. The lithium-ion battery</h2>
<div class="box def"><p class="t">Key facts (slides)</p><ul>
<li>A <b>secondary</b> battery. It contains <b>no metallic lithium</b>: only Li<sup>+</sup> ions shuttle between two host structures ("rocking-chair" battery).</li>
<li>First proposed in the 1970s by M. S. Whittingham (TiS<sub>2</sub> cathode, Li metal anode). Goodenough introduced LiCoO<sub>2</sub> (1980); Yoshino made the first practical cell with a carbon anode (1985). <b>Nobel Prize in Chemistry 2019</b>: Goodenough, Whittingham, Yoshino.</li></ul></div>

<h3>Why lithium? (FAT F1 2025 Q9a: "Lithium is the best-known anode... justify")</h3>
<div class="cards">
<div class="card2 green"><b>Lightest metal</b>M = 6.94 g mol⁻¹, density 0.53 g cm⁻³: 3861 mAh g⁻¹ theoretical capacity, so very high <b>specific energy</b> (Wh kg⁻¹).</div>
<div class="card2 blue"><b>Most negative E°</b>Li⁺/Li = −3.04 V: highest cell voltage, about 3.7 V per cell vs 1.2-1.3 V for Ni-Cd/Ni-MH, so fewer cells per pack.</div>
<div class="card2 purple"><b>Small Li⁺ ion</b>Radius about 76 pm: diffuses quickly in and out of layered hosts (intercalation) with little strain, giving long cycle life.</div>
<div class="card2 amber"><b>High energy density</b>High voltage × high capacity = more power from a smaller volume (Wh L⁻¹), ideal for phones, laptops, EVs.</div>
</div>

<h3>Construction (slide 27)</h3>
<ul>
<li><b>Positive electrode (cathode on discharge)</b>: layered lithium-metal oxide on Al foil: LiCoO<sub>2</sub>, LiNiO<sub>2</sub>, LiMn<sub>2</sub>O<sub>4</sub>, LiNiMnCoO<sub>2</sub> (NMC), or polyanionic LiFePO<sub>4</sub>, LiMnPO<sub>4</sub>, LiFeSO<sub>4</sub>F.</li>
<li><b>Negative electrode (anode on discharge)</b>: graphite on Cu foil; Li sits between graphene layers (fully lithiated = LiC<sub>6</sub>).</li>
<li><b>Electrolyte</b>: a lithium salt (usually LiPF<sub>6</sub>) in a mixture of organic carbonates: ethylene carbonate, diethyl/dimethyl carbonate. Water cannot be used: it would be electrolysed above 1.23 V.</li>
<li><b>Separator</b>: porous polyethylene (PE), polypropylene (PP) or PE/PP film soaked in electrolyte; lets Li<sup>+</sup> pass but keeps the electrodes apart.</li>
</ul>

<svg class="fig" viewBox="0 0 600 340" role="img" aria-label="Lithium-ion cell: graphite layers on the left, porous separator in the middle, layered lithium cobalt oxide on the right. On discharge lithium ions move right and electrons flow through the load; on charge both reverse.">
<defs><marker id="m24g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-green"/></marker>
<marker id="m24r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-red"/></marker></defs>
<rect x="40" y="90" width="12" height="200" class="d-amber"/>
<text x="46" y="308" text-anchor="middle" font-size="10" class="t-amber">Cu</text>
<rect x="548" y="90" width="12" height="200" class="d-gray"/>
<text x="554" y="308" text-anchor="middle" font-size="10">Al</text>
<g class="s-gray" stroke-width="3"><line x1="60" y1="110" x2="200" y2="110"/><line x1="60" y1="150" x2="200" y2="150"/><line x1="60" y1="190" x2="200" y2="190"/><line x1="60" y1="230" x2="200" y2="230"/><line x1="60" y1="270" x2="200" y2="270"/></g>
<text x="130" y="84" text-anchor="middle" font-size="12" class="t-amber">graphite (− electrode)</text>
<g class="d-purple"><circle cx="90" cy="130" r="6"/><circle cx="150" cy="130" r="6"/><circle cx="120" cy="170" r="6"/><circle cx="180" cy="210" r="6"/><circle cx="100" cy="250" r="6"/></g>
<rect x="290" y="90" width="18" height="200" class="s-teal f-teal" stroke-width="2" stroke-dasharray="4 3"/>
<text x="299" y="320" text-anchor="middle" font-size="11" class="t-teal">separator + electrolyte</text>
<g class="s-blue" stroke-width="3"><line x1="400" y1="110" x2="540" y2="110"/><line x1="400" y1="150" x2="540" y2="150"/><line x1="400" y1="190" x2="540" y2="190"/><line x1="400" y1="230" x2="540" y2="230"/><line x1="400" y1="270" x2="540" y2="270"/></g>
<text x="470" y="84" text-anchor="middle" font-size="12" class="t-blue">LiCoO₂ (+ electrode)</text>
<text x="470" y="100" text-anchor="middle" font-size="10" class="t-blue">CoO₂ layers</text>
<g class="d-purple"><circle cx="430" cy="130" r="6"/><circle cx="500" cy="170" r="6"/><circle cx="460" cy="210" r="6"/></g>
<text x="300" y="80" text-anchor="middle" font-size="11" class="t-purple">● Li⁺</text>
<path d="M215 175 H380" fill="none" class="s-green" stroke-width="3" marker-end="url(#m24g)"/>
<text x="297" y="168" text-anchor="middle" font-size="11" class="t-green">discharge: Li⁺ →</text>
<path d="M380 215 H215" fill="none" class="s-red" stroke-width="3" marker-end="url(#m24r)"/>
<text x="297" y="235" text-anchor="middle" font-size="11" class="t-red">← charge: Li⁺</text>
<path d="M46 90 V30 H554 V90" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="255" y="14" width="90" height="32" rx="6" class="s-acc f-bg" stroke-width="2"/>
<text x="300" y="35" text-anchor="middle" font-size="12" class="t-acc">load / charger</text>
<path d="M110 22 H220" fill="none" class="s-green" stroke-width="2" marker-end="url(#m24g)"/>
<text x="165" y="16" text-anchor="middle" font-size="11" class="t-green">e⁻ (discharge)</text>
<path d="M490 52 H380" fill="none" class="s-red" stroke-width="2" marker-end="url(#m24r)"/>
<text x="435" y="66" text-anchor="middle" font-size="11" class="t-red">e⁻ (charge)</text>
</svg>
<p>On <span class="hl-g">discharge</span>, Li<sup>+</sup> leaves graphite, crosses the separator and slots between the CoO<sub>2</sub> layers; electrons go through the load. On <span class="hl-r">charge</span>, the charger forces both back. The host lattices stay intact, which is the key to reversibility.</p>

<h3>Charge and discharge reactions (from your class slides, slide 29)</h3>
<div class="cards">
<div class="card2 red"><b>Charging (electrolytic mode)</b>
Positive electrode, oxidation (acts as anode):<br>LiCoO₂ → Li₁₋ₙCoO₂ + nLi⁺ + ne⁻<br>
Negative electrode, reduction (acts as cathode):<br>C₆ + nLi⁺ + ne⁻ → LiₙC₆<br>
<b>Overall:</b> LiCoO₂ + C₆ → Li₁₋ₙCoO₂ + LiₙC₆<br>
Co³⁺ is oxidised to Co⁴⁺; electrons flow (external) from the positive to the negative electrode.</div>
<div class="card2 green"><b>Discharging (galvanic mode)</b>
Negative electrode, oxidation (anode):<br>LiₙC₆ → C₆ + nLi⁺ + ne⁻<br>
Positive electrode, reduction (cathode):<br>Li₁₋ₙCoO₂ + nLi⁺ + ne⁻ → LiCoO₂<br>
<b>Overall:</b> Li₁₋ₙCoO₂ + LiₙC₆ → LiCoO₂ + C₆ (about 3.7 V)<br>
Co⁴⁺ is reduced back to Co³⁺; LiCoO₂ is regenerated.</div>
</div>
<div class="box warn"><p class="t">Naming trap: which electrode is the "anode"?</p><p>Anode = oxidation, so strictly the anode swaps on charging (slide 29 labels LiCoO<sub>2</sub> as the anode while charging, which is correct). But battery makers always call <b>graphite the anode</b> and <b>LiCoO<sub>2</sub> the cathode</b>, using the discharge names. In an exam write "negative electrode (graphite)" and "positive electrode (LiCoO<sub>2</sub>)" and state which process (charge/discharge) you mean. That avoids losing marks either way.</p></div>

<h3>Why do layered hosts allow repeated cycling? (CAT-2 G1 Q1, CAT-2 B1 Q2)</h3>
<div class="box"><p class="t">Intercalation argument (write these four points)</p><ol>
<li><b>Topotactic reaction</b>: Li<sup>+</sup> slides into van der Waals gaps (graphite) or between CoO<sub>2</sub> slabs without breaking the host framework; no new phase has to nucleate and dissolve.</li>
<li><b>Small volume change</b> (about 10% for graphite, a few % for LiCoO<sub>2</sub>), so electrodes do not crack or lose contact.</li>
<li><b>No metal plating/stripping</b>: unlike a Li-metal or Zn anode, no dendrites grow and no electrode material dissolves into solution, so capacity is retained over 500-1000+ cycles.</li>
<li><b>Mixed conduction</b>: the hosts conduct both electrons and Li<sup>+</sup>, so charge transfer is fast and reversible. In solution-based redox batteries, products precipitate or migrate, causing irreversible loss.</li></ol></div>

<h3>Variants (slide 30 and beyond)</h3>
<div class="tw"><table>
<tr><th>Chemistry</th><th>Nominal V</th><th class="l">Note</th></tr>
<tr><td>LiCoO₂ (LCO)</td><td>3.6-3.7</td><td class="l">phones, laptops; high energy, cobalt costly</td></tr>
<tr><td>LiMn₂O₄ (LMO, spinel)</td><td>3.7-3.8</td><td class="l">power tools; safer, shorter life</td></tr>
<tr><td>LiNiMnCoO₂ (NMC)</td><td>3.6-3.7</td><td class="l">most EVs</td></tr>
<tr><td>LiFePO₄ (LFP)</td><td>3.2-3.3</td><td class="l">very safe, long cycle life; buses, solar storage</td></tr>
<tr><td>Li polymer / poly-carbon monofluoride</td><td>2.8 (slides)</td><td class="l">flexible pouch, moderately high energy density</td></tr>
</table></div>

<h3>Applications, advantages, disadvantages (slides 31-33)</h3>
<div class="cards">
<div class="card2 blue"><b>Applications</b>Portable electronics; UPS back-up; electric and hybrid vehicles; marine craft; wheelchairs, e-bikes, scooters; storing solar and wind energy.</div>
<div class="card2 green"><b>Advantages</b>High energy density; low self-discharge (much lower than Ni-Cd, Ni-MH); low maintenance; high cell voltage (~3.6 V); many types; no priming; flat discharge curve.</div>
<div class="card2 red"><b>Disadvantages</b>Needs protection circuit against over-charge and deep discharge; ageing (500-1000 cycles); about 40% costlier than Ni-Cd; risk of fire or explosion.</div>
</div>
<div class="box danger"><p class="t">Why Li-ion cells can explode (slide 33)</p><p>(1) <b>Design/manufacturing defects</b>: too little room for electrodes and separator; expansion on charging bends electrodes, causing internal short circuit. (2) <b>Overcharging</b>: delithiated Li<sub>1−x</sub>CoO<sub>2</sub> releases O<sub>2</sub>, which reacts with the flammable carbonate electrolyte (thermal runaway). (3) <b>Electrolyte breakdown</b>: on overheating, dimethyl carbonate decomposes to CO<sub>2</sub>, building pressure until the casing ruptures.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>(a) Slide 26 calls 3.7 V the "maximum" voltage per cell. It is the <b>nominal</b> (average) voltage; a LiCoO<sub>2</sub> cell is charged up to 4.2 V and cut off near 3.0 V. (b) Slide 27 gives the graphite anode as "usually Li<sub>0.5</sub>C<sub>6</sub>". The fully charged composition is <b>LiC<sub>6</sub></b> (one Li per six C, 372 mAh g<sup>−1</sup>); Li<sub>0.5</sub>C<sub>6</sub> is a half-charged state. (c) A real LiCoO<sub>2</sub> cathode is cycled only to about Li<sub>0.5</sub>CoO<sub>2</sub> (n ≈ 0.5) to avoid structural collapse.</p></div>

<h2>4. Calculator</h2>
<div class="tool"><p class="tt">Battery capacity / energy calculator <span>pack, runtime, specific energy, electrode capacity</span></p>
<div class="row">Cell voltage (V) <input data-x="v" type="number" step="0.01" value="3.7" style="width:80px"> Cell capacity (mAh) <input data-x="c" type="number" value="3000" style="width:90px"> Cell mass (g) <input data-x="m" type="number" value="45" style="width:70px"></div>
<div class="row">Series S <input data-x="s" type="number" min="1" value="3" style="width:60px"> Parallel P <input data-x="p" type="number" min="1" value="3" style="width:60px"> Load power (W) <input data-x="w" type="number" value="20" style="width:80px"> <button class="btn p" data-x="go">Pack</button></div>
<div class="out" data-x="out"></div>
<div class="row">Electrode: n (e⁻ per formula) <input data-x="n" type="number" step="0.1" value="0.5" style="width:60px"> M (g/mol) <input data-x="mm" type="number" step="0.001" value="97.874" style="width:90px"> <button class="btn" data-x="cap">Theoretical mAh/g</button></div>
<div class="out" data-x="out2"></div>
</div>

<h2>5. Worked numericals</h2>
<div class="wex"><p class="lab">Worked example 1 (theoretical capacities)</p>
<p class="q">Find the theoretical specific capacity of (a) Li metal, (b) graphite as LiC<sub>6</sub> (per gram of C<sub>6</sub>), (c) LiCoO<sub>2</sub> cycled to Li<sub>0.5</sub>CoO<sub>2</sub>. M: Li 6.941, C<sub>6</sub> 72.066, LiCoO<sub>2</sub> 97.874 g mol<sup>−1</sup>.</p>
<p class="sol">Solution</p>
<ol><li>$q = nF/(3.6M)$.</li>
<li>Li: $1\times96485/(3.6\times6.941) = 3861$ mAh g<sup>−1</sup>.</li>
<li>C<sub>6</sub>: $96485/(3.6\times72.066) = 372$ mAh g<sup>−1</sup>.</li>
<li>LiCoO<sub>2</sub>: full = 274 mAh g<sup>−1</sup>; with n = 0.5, $0.5\times96485/(3.6\times97.874) = 137$ mAh g<sup>−1</sup>.</li></ol>
<p class="ans">Answer: 3861, 372 and 137 mAh g<sup>−1</sup>. The cathode is the capacity bottleneck.</p></div>

<div class="wex"><p class="lab">Worked example 2 (energy of the active materials)</p>
<p class="q">Using example 1, find the specific energy of a LiCoO<sub>2</sub>/graphite cell per kg of active material at 3.7 V.</p>
<p class="sol">Solution</p>
<ol><li>Grams per mAh add in series: $1/q = 1/137 + 1/372 = 0.00730 + 0.00269 = 0.00999$ g mAh<sup>−1</sup>, so $q_{cell}$ = 100 mAh g<sup>−1</sup>.</li>
<li>Energy = 3.7 V × 100 mAh g<sup>−1</sup> = 370 mWh g<sup>−1</sup> = 370 Wh kg<sup>−1</sup>.</li></ol>
<p class="ans">Answer: about 370 Wh kg<sup>−1</sup> of active material; real cells (with casing, electrolyte, foils) give 150-270 Wh kg<sup>−1</sup>.</p></div>

<div class="wex"><p class="lab">Worked example 3 (phone battery)</p>
<p class="q">A phone has a 3.85 V, 4000 mAh Li-ion battery. Find its energy and how long it lasts at an average 1.5 W.</p>
<p class="sol">Solution</p>
<ol><li>E = 3.85 × 4.000 = 15.4 Wh.</li>
<li>t = 15.4/1.5 = 10.3 h.</li></ol>
<p class="ans">Answer: 15.4 Wh, about 10.3 hours.</p></div>

<div class="wex"><p class="lab">Worked example 4 (series-parallel pack)</p>
<p class="q">You need an 11.1 V, 9 Ah pack from 3.7 V, 3000 mAh, 45 g cells. Give the arrangement, energy and specific energy.</p>
<p class="sol">Solution</p>
<ol><li>Series: 11.1/3.7 = 3 cells (3S). Parallel: 9/3 = 3 strings (3P). Total 9 cells.</li>
<li>Energy = 11.1 V × 9 Ah = 99.9 Wh.</li>
<li>Mass = 9 × 45 = 405 g; specific energy = 99.9/0.405 = 247 Wh kg<sup>−1</sup>.</li></ol>
<p class="ans">Answer: 3S3P, 99.9 Wh, about 247 Wh kg<sup>−1</sup> (cells only).</p></div>

<div class="wex"><p class="lab">Worked example 5 (lithium moved, and state of charge)</p>
<p class="q">(a) How many moles and grams of Li<sup>+</sup> shuttle when a cell delivers 4.0 Ah? (b) A 3000 mAh cell at 100% SOC supplies 1.2 A for 45 min. What is its SOC now (coulomb counting, as in your SOC lab experiment)?</p>
<p class="sol">Solution</p>
<ol><li>(a) Q = 4.0 × 3600 = 14400 C; mol e<sup>−</sup> = mol Li<sup>+</sup> = 14400/96485 = 0.149 mol; mass = 0.149 × 6.941 = 1.04 g.</li>
<li>(b) Charge used = 1.2 A × 0.75 h = 0.90 Ah = 900 mAh.</li>
<li>SOC = (3000 − 900)/3000 × 100 = 70%.</li></ol>
<p class="ans">Answer: (a) 0.149 mol, 1.04 g Li<sup>+</sup>; (b) SOC = 70%.</p></div>

<div class="wex"><p class="lab">Worked example 6 (C-rate)</p>
<p class="q">A 2.5 Ah cell is discharged at 2C. What is the current and the ideal discharge time? At 0.2C?</p>
<p class="sol">Solution</p>
<ol><li>1C = 2.5 A, so 2C = 5.0 A; time = 2.5/5.0 = 0.5 h.</li>
<li>0.2C = 0.5 A; time = 5 h.</li></ol>
<p class="ans">Answer: 5.0 A for 30 min; 0.5 A for 5 h (real capacity is a little lower at high C-rate).</p></div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>Writing that a Li-ion battery contains lithium metal. It contains only Li<sup>+</sup> in host lattices.</li>
<li>Drawing electrons moving through the electrolyte. Electrons go through the external circuit; only Li<sup>+</sup> crosses the separator.</li>
<li>Adding capacities of cells in series. In series only voltage adds.</li>
<li>Forgetting to convert mAh to Ah (÷1000) in Wh calculations.</li>
<li>Classifying fuel cells as secondary batteries. They are a separate class (reactants flow in).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Three battery classes (slides)</div><div class="bk">Primary, secondary, flow battery/fuel cell.</div></div>
<div class="flip"><div class="fr">Negative electrode of Li-ion</div><div class="bk">Graphite (LiC₆ when fully charged) on Cu foil.</div></div>
<div class="flip"><div class="fr">Positive electrode of Li-ion</div><div class="bk">Layered LiCoO₂ (or NMC, LMO, LFP) on Al foil.</div></div>
<div class="flip"><div class="fr">Electrolyte of Li-ion</div><div class="bk">LiPF₆ in organic carbonates (EC, DEC/DMC); no water.</div></div>
<div class="flip"><div class="fr">Overall discharge reaction</div><div class="bk">Li₁₋ₙCoO₂ + LiₙC₆ → LiCoO₂ + C₆</div></div>
<div class="flip"><div class="fr">Nobel 2019 (Chemistry)</div><div class="bk">Goodenough, Whittingham, Yoshino: Li-ion battery.</div></div>
<div class="flip"><div class="fr">Why lithium?</div><div class="bk">Lightest metal, E° = −3.04 V, small ion: high voltage and specific energy.</div></div>
<div class="flip"><div class="fr">Separator materials</div><div class="bk">Porous PE, PP or PE/PP.</div></div>
<div class="flip"><div class="fr">Theoretical capacity formula</div><div class="bk">q = nF/(3.6M) mAh/g.</div></div>
<div class="flip"><div class="fr">Three causes of Li-ion explosion</div><div class="bk">Defects/short circuit, overcharging (O₂ release), electrolyte breakdown (CO₂ pressure).</div></div>
</div>
`,
  quiz: [
    {q: 'A Li-ion battery is classified as', o: ['primary', 'secondary', 'fuel cell', 'flow battery'], a: 1, w: 'Its cell reaction is reversed by passing current in the opposite direction, so it is rechargeable (secondary).'},
    {q: 'In a Li-ion cell, metallic lithium is present', o: ['at the anode', 'at the cathode', 'in the electrolyte', 'nowhere; only Li⁺ in host lattices'], a: 3, w: 'Slide 25: it does not contain metallic lithium as anode.'},
    {q: 'During discharge, Li⁺ ions move from', o: ['LiCoO₂ to graphite', 'graphite to LiCoO₂', 'electrolyte to separator only', 'Cu foil to Al foil'], a: 1, w: 'Discharge: LiₙC₆ → C₆ + nLi⁺ + ne⁻; Li⁺ enters the CoO₂ layers.'},
    {q: 'During charging, the cobalt in the positive electrode is', o: ['reduced Co⁴⁺ → Co³⁺', 'oxidised Co³⁺ → Co⁴⁺', 'unchanged', 'deposited as metal'], a: 1, w: 'Removing Li⁺ and e⁻ from LiCoO₂ oxidises Co³⁺ to Co⁴⁺.'},
    {q: 'The Li-ion electrolyte is', o: ['dilute H₂SO₄', 'aqueous KOH', 'a lithium salt in organic carbonates', 'molten LiCl'], a: 2, w: 'Water would decompose above 1.23 V; carbonates like EC and DEC are stable to about 4.5 V.'},
    {q: 'Which is a primary cell?', o: ['Lead-acid', 'Ni-MH', 'Leclanché dry cell', 'Li-ion'], a: 2, w: 'The Zn-MnO₂ dry cell cannot be recharged.'},
    {q: 'Why does lithium give a high cell voltage?', o: ['It is the heaviest alkali metal', 'Li⁺/Li has the most negative E° (−3.04 V)', 'It is a good insulator', 'It has a high melting point'], a: 1, w: 'A very negative anode potential widens the gap to the cathode potential.'},
    {q: 'The Nobel Prize for the Li-ion battery (2019) was shared by', o: ['Goodenough, Whittingham, Yoshino', 'Volta, Daniell, Faraday', 'Grätzel, Fujishima, Honda', 'Kohn, Pople, Hückel'], a: 0, w: 'Whittingham (TiS₂ concept), Goodenough (LiCoO₂), Yoshino (carbon anode cell).'},
    {q: 'The theoretical capacity of graphite (LiC₆) is about', o: ['137 mAh/g', '274 mAh/g', '372 mAh/g', '3861 mAh/g'], a: 2, w: '96485/(3.6 × 72.07) = 372 mAh/g.'},
    {q: 'Three 3.7 V, 2 Ah cells connected in series give', o: ['3.7 V, 6 Ah', '11.1 V, 2 Ah', '11.1 V, 6 Ah', '3.7 V, 2 Ah'], a: 1, w: 'Series adds voltage only.'},
    {q: 'A 3.7 V, 5000 mAh power bank stores', o: ['18.5 Wh', '5 Wh', '1.85 Wh', '185 Wh'], a: 0, w: '3.7 × 5.0 Ah = 18.5 Wh.'},
    {q: 'Layered host electrodes allow long cycle life mainly because', o: ['they dissolve and re-plate each cycle', 'Li⁺ inserts reversibly with little structural change and no dendrites', 'they are liquid', 'they contain water'], a: 1, w: 'Intercalation is topotactic with small volume change; no metal plating.'},
    {q: 'Overcharging a LiCoO₂ cell is dangerous because', o: ['it makes the cell lighter', 'delithiated cobalt oxide releases O₂ that reacts with the flammable electrolyte', 'graphite melts', 'it lowers the voltage'], a: 1, w: 'Slide 33: oxygen release plus organic electrolyte leads to thermal runaway.'},
    {q: 'Spot the error: "In a Li-ion battery, electrons and Li⁺ both cross the separator during discharge."', o: ['No error', 'Only Li⁺ crosses; electrons go through the external circuit', 'Only electrons cross', 'Neither crosses'], a: 1, w: 'The separator is an electronic insulator soaked in an ionic conductor.'},
    {q: 'A 3000 mAh cell delivers 1.5 A for 1 h. Its SOC falls from 100% to', o: ['50%', '70%', '30%', '85%'], a: 0, w: '1500 mAh used of 3000: 50% left.'},
    {q: 'Which cathode chemistry gives the lowest nominal voltage but highest safety?', o: ['LiCoO₂', 'LiFePO₄', 'LiMn₂O₄', 'NMC'], a: 1, w: 'LFP runs at about 3.2-3.3 V; its strong P-O bonds resist O₂ release.'}
  ],
  exam: [
    {q: 'A widely used rechargeable battery in portable electronics works on the reversible insertion and removal of ions into layered solid materials. Illustrate its working with a neat diagram, write balanced charge-discharge equations, and explain why layered solid electrodes allow repeated cycling compared to batteries based only on redox reactions in solution. (CAT-2 G1 2025-26, Q1)', m: 10, ans: String.raw`<p><b>Identify</b>: lithium-ion battery.</p>
<p><b>Diagram</b>: graphite on Cu (negative) | porous PE/PP separator soaked in LiPF₆/EC-DEC | LiCoO₂ on Al (positive); external circuit with load/charger; Li⁺ arrows across separator (right on discharge, left on charge); e⁻ arrows through the wire.</p>
<p><b>Charging</b>: positive: LiCoO₂ → Li₁₋ₙCoO₂ + nLi⁺ + ne⁻ (Co³⁺ → Co⁴⁺); negative: C₆ + nLi⁺ + ne⁻ → LiₙC₆; overall LiCoO₂ + C₆ → Li₁₋ₙCoO₂ + LiₙC₆.</p>
<p><b>Discharging</b>: negative: LiₙC₆ → C₆ + nLi⁺ + ne⁻; positive: Li₁₋ₙCoO₂ + nLi⁺ + ne⁻ → LiCoO₂; overall Li₁₋ₙCoO₂ + LiₙC₆ → LiCoO₂ + C₆, about 3.7 V.</p>
<p><b>Why layered hosts cycle well</b>: (i) Li⁺ intercalates into existing gaps without breaking the framework (topotactic); (ii) small volume change, so no cracking; (iii) no dissolution or plating of electrode metal, so no dendrites or shape change; (iv) hosts are mixed electronic-ionic conductors. In solution-based redox batteries (e.g. Zn electrodes), metal dissolves and redeposits unevenly, forms dendrites and insoluble products, causing capacity loss.</p>
<p><i>Marking: diagram 3, charge equations 2, discharge equations 2, reasoning 3.</i></p>`},
    {q: 'Lithium is the best-known anode for energy-storage devices. Justify with proper reasoning and discuss the charging and discharging mechanism of the Li-ion battery with a clear picture. (FAT F1 Nov/Dec 2025, Q9a)', m: 10, ans: String.raw`<p><b>Justification</b>: (1) lightest metal (6.94 g mol⁻¹, 0.53 g cm⁻³) so 3861 mAh g⁻¹ theoretical capacity; (2) most negative standard reduction potential (−3.04 V), giving 3.6-3.7 V per cell, about three times Ni-Cd/Ni-MH; (3) high specific energy and energy density; (4) small Li⁺ ion diffuses fast in host lattices; (5) low self-discharge.</p>
<p><b>Mechanism</b>: diagram and reactions exactly as in the model answer above (charging: LiCoO₂ + C₆ → Li₁₋ₙCoO₂ + LiₙC₆; discharging: reverse), with direction of Li⁺ and e⁻ for each process; "rocking-chair" description.</p>
<p><i>Marking: reasons 4, diagram 3, reactions 3.</i></p>`},
    {q: 'What type of electrochemical cell relies on reversible intercalation of alkali-metal ions into a graphite lattice? Explain with a diagram, mechanism, one advantage and one disadvantage with applications. (CAT-2 B2 2026-27, Q3)', m: 10, ans: String.raw`<p>Lithium-ion (secondary) battery. Construction: graphite negative electrode, LiCoO₂ (or NMC/LFP) positive, LiPF₆ in organic carbonates, PE/PP separator.</p>
<p>Mechanism: charging and discharging reactions as above; Li⁺ shuttles through electrolyte, electrons through external circuit; host lattices unchanged.</p>
<p>Advantage: high energy density / high voltage (3.6 V) / low self-discharge. Disadvantage: needs protection circuit; ageing after 500-1000 cycles; fire risk on overcharge; cost.</p>
<p>Applications: phones, laptops, EVs, UPS, e-bikes, solar/wind energy storage, marine craft.</p>`},
    {q: 'Classify batteries with examples. Differentiate primary cells, secondary cells and fuel cells.', m: 10, ans: String.raw`<p><b>Classification (slides)</b>: (1) Primary: irreversible reaction; dead when reactants are used; e.g. Leclanché dry cell (Zn | NH₄Cl, ZnCl₂ | MnO₂, C; 1.5 V), alkaline cell, Li primary. (2) Secondary: reaction reversed by passing current; e.g. lead-acid (2.0 V), Ni-Cd, Ni-MH (1.2-1.3 V), Li-ion (3.7 V). (3) Flow battery and fuel cell: reactants and products flow through; e.g. H₂-O₂ fuel cell, SOFC, vanadium redox flow battery.</p>
<p><b>Differences</b>: reversibility (no / yes / continuous feed); recharge (discard / recharge / refuel); energy stored (inside / inside / outside in tank); life (until reactants used / cycle life / as long as fuel supplied); electricity storage (yes / yes / cannot store electricity); examples as above. A table format is best.</p>`},
    {q: 'List the applications, advantages and disadvantages of Li-ion batteries. Explain the reasons for Li-ion battery explosions.', m: 10, ans: String.raw`<p><b>Applications</b>: portable power packs (phones, laptops), UPS, EV/HEV/PHEV, marine vehicles, personal mobility devices, renewable-energy storage.</p>
<p><b>Advantages</b>: high energy density; low self-discharge; low maintenance; high cell voltage 3.6 V; variety of chemistries; no priming; flat load characteristic.</p>
<p><b>Disadvantages</b>: need protection against overcharge and deep discharge; ageing (500-1000 cycles); about 40% costlier than Ni-Cd; explosion risk.</p>
<p><b>Explosion causes</b>: manufacturing defects (insufficient space, electrodes bend on expansion, internal short); overcharging (LiCoO₂ releases O₂, which reacts with flammable electrolyte, overheating); electrolyte breakdown (dimethyl carbonate decomposes to CO₂, pressure build-up and rupture).</p>`},
    {q: 'Calculate (a) the theoretical specific capacity of LiCoO₂ when cycled to Li₀.₅CoO₂ and of graphite (LiC₆); (b) the specific energy of the cell per kg of active material at 3.7 V; (c) the number of 3.7 V, 3 Ah cells and arrangement needed for an 11.1 V, 9 Ah pack and its energy.', m: 10, ans: String.raw`<p>(a) q = nF/(3.6M): LiCoO₂: 0.5 × 96485/(3.6 × 97.874) = <b>137 mAh g⁻¹</b>; graphite: 96485/(3.6 × 72.066) = <b>372 mAh g⁻¹</b>.</p>
<p>(b) 1/q = 1/137 + 1/372 → q = 100 mAh g⁻¹; energy = 3.7 × 100 = <b>370 Wh kg⁻¹</b> (active materials only).</p>
<p>(c) 11.1/3.7 = 3 in series; 9/3 = 3 parallel strings: <b>3S3P, 9 cells</b>; energy = 11.1 × 9 = <b>99.9 Wh</b>.</p>`},
    {q: 'Write the electrode reactions of the Leclanché dry cell and the lead-acid battery. Why is one primary and the other secondary?', m: 5, ans: String.raw`<p>Dry cell: anode Zn → Zn²⁺ + 2e⁻; cathode 2MnO₂ + 2NH₄⁺ + 2e⁻ → Mn₂O₃ + 2NH₃ + H₂O; 1.5 V. Products (Mn₂O₃, NH₃, Zn²⁺ complexes) diffuse away and the Zn case is consumed, so the reaction cannot be reversed: <b>primary</b>.</p>
<p>Lead-acid: anode Pb + SO₄²⁻ → PbSO₄ + 2e⁻; cathode PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻ → PbSO₄ + 2H₂O; 2.0 V per cell. PbSO₄ stays on both plates, so passing current backwards regenerates Pb and PbO₂: <b>secondary</b>.</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function num(k) { return parseFloat(g(k).value); }
    function pack() {
      var v = num('v'), c = num('c') / 1000, m = num('m'), s = Math.round(num('s')), p = Math.round(num('p')), w = num('w');
      if (!(v > 0) || !(c > 0) || !(s >= 1) || !(p >= 1)) { g('out').textContent = 'Enter positive voltage, capacity, S and P.'; return; }
      var V = v * s, Ah = c * p, Wh = V * Ah, html = 'Pack: ' + s + 'S' + p + 'P = ' + (s * p) + ' cells<br>Voltage = ' + V.toFixed(2) + ' V, capacity = ' + Ah.toFixed(2) + ' Ah<br><b>Energy = ' + Wh.toFixed(1) + ' Wh</b>';
      if (m > 0) html += '<br>Mass = ' + (m * s * p).toFixed(0) + ' g; specific energy = ' + (Wh / (m * s * p / 1000)).toFixed(0) + ' Wh/kg';
      if (w > 0) html += '<br>At ' + w + ' W: current = ' + (w / V).toFixed(2) + ' A, runtime = ' + (Wh / w).toFixed(2) + ' h, C-rate = ' + ((w / V) / Ah).toFixed(2) + 'C';
      g('out').innerHTML = html;
    }
    function cap() {
      var n = num('n'), M = num('mm');
      if (!(n > 0) || !(M > 0)) { g('out2').textContent = 'Enter n and M.'; return; }
      var q = n * 96485 / (3.6 * M);
      g('out2').innerHTML = 'q = nF/(3.6M) = ' + n + ' × 96485 / (3.6 × ' + M + ') = <b>' + q.toFixed(1) + ' mAh/g</b>';
    }
    g('go').addEventListener('click', pack);
    g('cap').addEventListener('click', cap);
    pack(); cap();
  }
});
COURSE.lessons.push({
  id: 'm2-5',
  mod: 2,
  title: 'Fuel cells: H2-O2 (alkaline and PEM) and solid oxide fuel cells, with efficiency numericals',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">A fuel cell is a battery that never runs flat as long as fuel and oxygen are fed in. Your papers ask for H<sub>2</sub>-O<sub>2</sub> cells "for space vehicles" (CAT-2 B1), SOFC as "a device of ceramic layers" (CAT-2 B2, FAT G1, CAT-1 F1) and PEMFC vs SOFC (FAT F1).</p>

<h2>1. Definition and principle (slides 34-35)</h2>
<div class="box def"><p class="t">Fuel cell</p><p>A <b>fuel cell</b> converts the chemical potential energy stored in molecular bonds of a fuel directly into electrical energy <b>without combustion</b>. It uses H<sub>2</sub> (or a hydrogen-rich fuel) at the anode and O<sub>2</sub> (air) at the cathode. Electrical efficiency is high (40% and above) compared with conventional power generation, because it is <b>not limited by the Carnot efficiency</b> of a heat engine.</p></div>

<div class="steps">
<div class="st"><b>1.</b> H<sub>2</sub> is fed to the porous anode; on the catalyst surface (Pt) each molecule splits into protons and electrons.</div>
<div class="st"><b>2.</b> The electrolyte conducts <b>ions only</b>. Protons (PEMFC, acid cells) migrate through it to the cathode; electrons cannot, so they are forced round the external circuit: this is the electric current.</div>
<div class="st"><b>3.</b> At the cathode, O<sub>2</sub> combines with the protons and the returning electrons to form water.</div>
<div class="st"><b>4.</b> Net: 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O, $E^\circ$ = 1.23 V. Only by-products: water and heat. A practical cell gives 0.6-0.8 V under load, so cells are stacked in series.</div>
</div>

<h2>2. Types of fuel cell (slide 36: classified by electrolyte)</h2>
<div class="tw"><table>
<tr><th>Type</th><th>Electrolyte</th><th>Ion carried</th><th>Temperature</th><th class="l">Fuel / note</th></tr>
<tr><td class="b">PEMFC</td><td>Nafion polymer membrane</td><td>H⁺</td><td>&lt; 80 °C</td><td class="l">pure H₂; cars, portable</td></tr>
<tr><td class="g">AFC</td><td>aqueous KOH / NaOH</td><td>OH⁻</td><td>60-200 °C</td><td class="l">pure H₂ + O₂; Apollo, Space Shuttle</td></tr>
<tr><td>PAFC</td><td>H₃PO₄</td><td>H⁺</td><td>150-200 °C</td><td class="l">stationary power</td></tr>
<tr><td>MCFC</td><td>molten Li/K carbonate</td><td>CO₃²⁻</td><td>about 650 °C</td><td class="l">natural gas, large plants</td></tr>
<tr class="hl"><td class="p">SOFC</td><td>ceramic YSZ</td><td>O²⁻</td><td>800-1000 °C</td><td class="l">H₂, CO, CH₄; highest T</td></tr>
<tr><td>DMFC</td><td>polymer membrane</td><td>H⁺</td><td>60-120 °C</td><td class="l">methanol fed directly</td></tr>
<tr><td>DAFC</td><td>various</td><td>various</td><td>varies</td><td class="l">ammonia fed directly</td></tr>
<tr><td>DCFC</td><td>molten salt / oxide</td><td>CO₃²⁻ / O²⁻</td><td>600-1000 °C</td><td class="l">solid carbon fed directly</td></tr>
</table></div>
<p>Slides: apart from DAFC, DMFC and DCFC, all types are fed with hydrogen.</p>

<h2>3. Hydrogen-oxygen fuel cell (HOFC) (slide 37)</h2>
<p>Two half-cells like a galvanic cell. Both electrodes are <b>porous graphite with a catalyst</b> (Pt, Ag or a metal oxide). Electrolyte: aqueous NaOH or KOH (<b>alkaline fuel cell, AFC</b>) or H<sub>2</sub>SO<sub>4</sub> (acidic). H<sub>2</sub> and O<sub>2</sub> are bubbled in at about 50 atm and diffuse into the electrodes.</p>
<div class="cards">
<div class="card2 green"><b>Alkaline (KOH) reactions</b>Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻<br>Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻<br>Net: 2H₂ + O₂ → 2H₂O, E° = 1.23 V</div>
<div class="card2 blue"><b>Acidic / PEM reactions (slide 39)</b>Anode: 2H₂ → 4H⁺ + 4e⁻<br>Cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O<br>Net: O₂ + 2H₂ → 2H₂O(l), E° = 1.23 V</div>
</div>

<h3>PEMFC (slides 38-40)</h3>
<p>Uses a water-based, acidic polymer membrane, <b>Nafion</b> (a sulfonated tetrafluoroethylene polymer: Teflon backbone with –SO<sub>3</sub>H groups that hop protons). Operates below 80 °C. Because the temperature is low and Pt catalysts are easily poisoned (by CO), it <b>must run on pure hydrogen</b>.</p>

<svg class="fig" viewBox="0 0 600 320" role="img" aria-label="PEM fuel cell: hydrogen enters the anode on the left, protons cross the Nafion membrane, electrons pass through the external load, oxygen enters the cathode on the right and water leaves">
<defs><marker id="m25a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-amber"/></marker>
<marker id="m25b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-red"/></marker>
<marker id="m25c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-blue"/></marker></defs>
<rect x="150" y="90" width="70" height="180" rx="4" class="s-gray f-gray" stroke-width="2"/>
<text x="185" y="285" text-anchor="middle" font-size="11">anode (Pt/C)</text>
<rect x="265" y="90" width="70" height="180" rx="4" class="s-purple f-purple" stroke-width="2"/>
<text x="300" y="285" text-anchor="middle" font-size="11" class="t-purple">Nafion membrane</text>
<rect x="380" y="90" width="70" height="180" rx="4" class="s-gray f-gray" stroke-width="2"/>
<text x="415" y="285" text-anchor="middle" font-size="11">cathode (Pt/C)</text>
<path d="M40 150 H140" fill="none" class="s-red" stroke-width="3" marker-end="url(#m25b)"/>
<text x="60" y="140" font-size="13" class="t-red">H₂ in</text>
<path d="M560 150 H460" fill="none" class="s-blue" stroke-width="3" marker-end="url(#m25c)"/>
<text x="500" y="140" font-size="13" class="t-blue">O₂ (air) in</text>
<path d="M460 230 H560" fill="none" class="s-teal" stroke-width="3"/>
<text x="500" y="250" font-size="12" class="t-teal">H₂O out</text>
<path d="M140 230 H40" fill="none" class="s-gray" stroke-width="2" stroke-dasharray="5 4"/>
<text x="45" y="250" font-size="11">unused H₂</text>
<path d="M230 180 H370" fill="none" class="s-red" stroke-width="2.5" marker-end="url(#m25b)"/>
<text x="300" y="172" text-anchor="middle" font-size="12" class="t-red">H⁺</text>
<path d="M185 90 V40 H270" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M330 40 H415 V90" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="270" y="26" width="60" height="28" rx="6" class="s-acc f-acc" stroke-width="2"/>
<text x="300" y="45" text-anchor="middle" font-size="12" class="t-acc">load</text>
<path d="M200 22 H255" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m25a)"/>
<path d="M345 22 H400" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m25a)"/>
<text x="300" y="16" text-anchor="middle" font-size="11" class="t-amber">e⁻ →</text>
<text x="185" y="110" text-anchor="middle" font-size="10" class="t-red">2H₂ → 4H⁺ + 4e⁻</text>
<text x="415" y="110" text-anchor="middle" font-size="9" class="t-blue">O₂+4H⁺+4e⁻→2H₂O</text>
</svg>

<h3>Advantages, disadvantages, applications (slide 41)</h3>
<div class="cards">
<div class="card2 green"><b>Advantages</b>High energy conversion; fewer transmission lines and losses (generated on site); reliable; environmentally acceptable by-products; low maintenance; saves fossil fuel; very low noise and thermal pollution.</div>
<div class="card2 red"><b>Disadvantages</b>High cost; durability; storing large amounts of H₂ is hard and H₂ is flammable; uncertain lifetime; cannot store electricity; electrodes (Pt) expensive and short-lived.</div>
<div class="card2 blue"><b>Applications</b>Space vehicles, submarines, military vehicles; the product water is drinking water for astronauts; fuel-cell cars and buses; back-up power.</div>
</div>
<div class="box danger"><p class="t">Slide check: "energy conversion is very high (75-82%)"</p><p>That is the <b>thermodynamic (theoretical) limit</b>, not what a working cell achieves. At 25 °C the maximum is $\Delta G^\circ/\Delta H^\circ$ = 237.1/285.8 = <b>83%</b>. Real H<sub>2</sub>-O<sub>2</sub> cells run at 0.6-0.8 V instead of 1.23 V, so their electrical efficiency is <b>40-60%</b> (worked example 3). Slide 34's "≥ 40%" is the practical figure.</p></div>

<h2>4. Solid oxide fuel cell (SOFC) (slides 42-46)</h2>
<div class="box def"><p class="t">SOFC</p><p>A high-temperature fuel cell (800-1000 °C, the highest of all types) whose electrolyte is a <b>solid ceramic oxide</b>, usually <b>yttria-stabilised zirconia (YSZ)</b>, ZrO<sub>2</sub> doped with Y<sub>2</sub>O<sub>3</sub>. Also called a <b>ceramic fuel cell</b>. It conducts <b>oxide ions O<sup>2−</sup></b> (not protons). Fuels: H<sub>2</sub> <b>and</b> CO (and reformed CH<sub>4</sub>). Efficiency above 60% for fuel to electricity; tolerant of small amounts of sulfur, so it can run on coal gas.</p></div>

<div class="cards">
<div class="card2 amber"><b>Anode (fuel electrode)</b>Ni-YSZ <b>cermet</b> (ceramic + metal), porous so fuel reaches the electrolyte. Ni catalyses H₂ oxidation and conducts electrons.</div>
<div class="card2 purple"><b>Electrolyte</b>Dense O²⁻-conducting ceramic: YSZ, or bilayer YSZ + gadolinium-doped ceria (GDC), or ZrO₂-CaO.</div>
<div class="card2 teal"><b>Cathode (air electrode)</b>Thin porous mixed ionic-electronic conductor: strontium-doped lanthanum manganite (LSM), where O₂ is reduced.</div>
</div>
<div class="box note"><p class="t">Why does YSZ conduct O<sup>2−</sup>?</p><p>Each pair of Y<sup>3+</sup> ions replacing two Zr<sup>4+</sup> leaves one oxide-ion site empty (an <b>oxygen vacancy</b>) to keep the crystal neutral. At 800-1000 °C, O<sup>2−</sup> ions hop from vacancy to vacancy. That is why SOFCs must run hot: below about 600 °C the ceramic barely conducts. Doping also stabilises the cubic phase of ZrO<sub>2</sub>.</p></div>

<svg class="fig" viewBox="0 0 600 300" role="img" aria-label="Solid oxide fuel cell: air enters the LSM cathode on the right, oxide ions cross the YSZ electrolyte from right to left, hydrogen and carbon monoxide are oxidised at the nickel-YSZ anode producing water and carbon dioxide">
<defs><marker id="m25d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-purple"/></marker>
<marker id="m25e" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-amber"/></marker></defs>
<rect x="150" y="80" width="80" height="170" rx="4" class="s-amber f-amber" stroke-width="2"/>
<text x="190" y="268" text-anchor="middle" font-size="11" class="t-amber">anode Ni-YSZ</text>
<rect x="260" y="80" width="80" height="170" rx="4" class="s-purple f-purple" stroke-width="2"/>
<text x="300" y="268" text-anchor="middle" font-size="11" class="t-purple">YSZ electrolyte</text>
<rect x="370" y="80" width="80" height="170" rx="4" class="s-teal f-teal" stroke-width="2"/>
<text x="410" y="268" text-anchor="middle" font-size="11" class="t-teal">cathode LSM</text>
<path d="M360 165 H240" fill="none" class="s-purple" stroke-width="3" marker-end="url(#m25d)"/>
<text x="300" y="155" text-anchor="middle" font-size="13" class="t-purple">O²⁻</text>
<text x="70" y="140" text-anchor="middle" font-size="12" class="t-red">H₂ + CO in →</text>
<text x="70" y="210" text-anchor="middle" font-size="12" class="t-teal">← H₂O + CO₂ out</text>
<text x="525" y="165" text-anchor="middle" font-size="12" class="t-blue">← O₂ (air) in</text>
<path d="M190 80 V40 H270" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M330 40 H410 V80" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="270" y="26" width="60" height="28" rx="6" class="s-acc f-acc" stroke-width="2"/>
<text x="300" y="45" text-anchor="middle" font-size="12" class="t-acc">load</text>
<path d="M200 22 H255" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m25e)"/>
<path d="M345 22 H400" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m25e)"/>
<text x="300" y="292" text-anchor="middle" font-size="12" class="t-red">operating at 800-1000 °C</text>
</svg>

<div class="box formula"><p class="t">SOFC reactions (from your class slides, slide 44)</p>
<p>Anode (oxidation): H<sub>2</sub>(g) + CO(g) + 2O<sup>2−</sup> → H<sub>2</sub>O(g) + CO<sub>2</sub>(g) + 4e<sup>−</sup></p>
<p>Cathode (reduction): O<sub>2</sub>(g) + 4e<sup>−</sup> → 2O<sup>2−</sup></p>
<p>Net: H<sub>2</sub>(g) + CO(g) + O<sub>2</sub>(g) → H<sub>2</sub>O(g) + CO<sub>2</sub>(g)</p>
<p>For H<sub>2</sub> alone: anode H<sub>2</sub> + O<sup>2−</sup> → H<sub>2</sub>O + 2e<sup>−</sup>; cathode ½O<sub>2</sub> + 2e<sup>−</sup> → O<sup>2−</sup>. Note: water forms at the <b>anode</b> in an SOFC, but at the cathode in a PEMFC.</p></div>

<div class="cards">
<div class="card2 green"><b>SOFC advantages (slide 45)</b>All-solid: no electrolyte loss or maintenance, no electrode corrosion; high T tolerates impurities (sulfur, CO), longer life; no precious-metal catalyst; high efficiency and high-quality waste heat for cogeneration; low activation losses; lowest emissions of all fuel cells; fuel flexible (H₂, CO, CH₄).</div>
<div class="card2 red"><b>SOFC disadvantages (slide 46)</b>Very high operating temperature (500-1000 °C): long start-up times, thermal stress, mechanical/chemical compatibility problems between layers; cost and complex fabrication.</div>
<div class="card2 blue"><b>SOFC applications</b>Stationary power generation; combined heat and power (exhaust gas drives turbines); power systems for trains and ships; auxiliary power units in vehicles; residential and industrial supply.</div>
</div>
<div class="box danger"><p class="t">Slide check</p><p>Slide 43 lists the electrolyte as "a mixture of ZrO and CaO". Zirconium oxide is <b>ZrO<sub>2</sub></b> (calcia-stabilised zirconia, ZrO<sub>2</sub>-CaO). ZrO does not exist as a stable oxide.</p></div>

<h2>5. PEMFC vs SOFC (FAT F1 2025 Q4; CAT-1 F1 Winter 2025-26 Q3a)</h2>
<div class="tw"><table>
<tr><th>Feature</th><th>PEMFC</th><th>SOFC</th></tr>
<tr><td class="l">Electrolyte</td><td class="b">Nafion (sulfonated polymer)</td><td class="p">YSZ ceramic</td></tr>
<tr><td class="l">Charge carrier</td><td>H⁺ (anode → cathode)</td><td>O²⁻ (cathode → anode)</td></tr>
<tr><td class="l">Operating temperature</td><td class="g">below 80 °C, quick start</td><td class="r">800-1000 °C, slow start</td></tr>
<tr><td class="l">Catalyst / electrodes</td><td>Pt on carbon (costly, CO-poisoned)</td><td>Ni-YSZ cermet anode, LSM cathode (no Pt)</td></tr>
<tr><td class="l">Fuel</td><td>pure H₂ only</td><td>H₂, CO, CH₄, coal gas</td></tr>
<tr><td class="l">Water forms at</td><td>cathode</td><td>anode</td></tr>
<tr><td class="l">Efficiency (electrical)</td><td>40-60%</td><td>above 60%; up to about 85% with heat recovery</td></tr>
<tr><td class="l">Typical use</td><td>vehicles, portable, back-up</td><td>stationary power, CHP, ships</td></tr>
</table></div>

<h2>6. Efficiency numericals</h2>
<div class="box formula"><p class="t">Fuel-cell formulas</p>
<p>$$E^\circ = \frac{-\Delta G^\circ}{nF} \qquad \eta_{max} = \frac{\Delta G^\circ}{\Delta H^\circ} \qquad \eta_{real} = \frac{V_{cell}}{E_{tn}},\ \ E_{tn} = \frac{-\Delta H^\circ}{nF}$$</p>
<p>$E_{tn}$ = thermoneutral voltage: 1.48 V (HHV, liquid water) or 1.25 V (LHV, vapour) for H<sub>2</sub>. Fuel use: $\dot n_{H_2} = I/2F$ per cell; $P = V I$ (× number of cells).</p></div>

<div class="tool"><p class="tt">Fuel-cell stack calculator <span>H₂-O₂ at 25 °C</span></p>
<div class="row">Cell voltage (V) <input data-x="v" type="number" step="0.01" value="0.70" style="width:80px"> Current (A) <input data-x="i" type="number" value="100" style="width:80px"> Cells in series <input data-x="n" type="number" min="1" value="50" style="width:70px"> <button class="btn p" data-x="go">Calculate</button></div>
<div class="out" data-x="out"></div>
</div>

<div class="wex"><p class="lab">Worked example 1 (standard EMF of the H<sub>2</sub>-O<sub>2</sub> cell)</p>
<p class="q">For H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O(l), $\Delta G^\circ$ = −237.13 kJ mol<sup>−1</sup>. Find $E^\circ$.</p>
<p class="sol">Solution</p>
<ol><li>$n = 2$ electrons per H<sub>2</sub>.</li>
<li>$E^\circ = 237130/(2\times96485) = 1.229$ V.</li></ol>
<p class="ans">Answer: 1.23 V (matches slide 39).</p></div>

<div class="wex"><p class="lab">Worked example 2 (maximum thermodynamic efficiency)</p>
<p class="q">$\Delta H^\circ$ = −285.83 kJ mol<sup>−1</sup> for the same reaction. Find the maximum efficiency and compare with a heat engine working between 1073 K and 300 K.</p>
<p class="sol">Solution</p>
<ol><li>$\eta_{max} = 237.13/285.83 = 0.830$ = 83.0%.</li>
<li>Carnot: $1 - 300/1073 = 0.720$ = 72.0%, and real heat engines reach only about half of that.</li></ol>
<p class="ans">Answer: 83% vs 72%: a fuel cell is not Carnot-limited because it converts chemical energy directly, not via heat.</p></div>

<div class="wex"><p class="lab">Worked example 3 (practical efficiency)</p>
<p class="q">A PEMFC operates at 0.70 V. Find its electrical efficiency on the HHV and LHV basis.</p>
<p class="sol">Solution</p>
<ol><li>HHV: $E_{tn} = 285830/(2\times96485) = 1.481$ V; $\eta = 0.70/1.481 = 47.3\%$.</li>
<li>LHV: $E_{tn} = 241820/(2\times96485) = 1.253$ V; $\eta = 0.70/1.253 = 55.9\%$.</li></ol>
<p class="ans">Answer: 47% (HHV) or 56% (LHV); in line with the "≥ 40%" on slide 34.</p></div>

<div class="wex"><p class="lab">Worked example 4 (stack power and hydrogen use)</p>
<p class="q">A stack of 50 cells delivers 100 A at 0.70 V per cell. Find the power output, H<sub>2</sub> consumed per hour and water produced per hour.</p>
<p class="sol">Solution</p>
<ol><li>P = 50 × 0.70 × 100 = 3500 W = 3.5 kW.</li>
<li>Per cell: $\dot n_{H_2} = I/2F = 100/192970 = 5.18\times10^{-4}$ mol s<sup>−1</sup> = 3.76 g h<sup>−1</sup>.</li>
<li>Stack: 50 × 3.76 = 188 g H<sub>2</sub> h<sup>−1</sup>. Water: 1 mol per mol H<sub>2</sub>: 50 × 33.6 = 1680 g h<sup>−1</sup> ≈ 1.68 L h<sup>−1</sup>.</li></ol>
<p class="ans">Answer: 3.5 kW; 0.188 kg H<sub>2</sub> h<sup>−1</sup>; about 1.7 L water h<sup>−1</sup> (drinking water in spacecraft).</p></div>

<div class="wex"><p class="lab">Worked example 5 (SOFC at high temperature)</p>
<p class="q">For H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O(g): $\Delta H^\circ$ = −241.82 kJ mol<sup>−1</sup>, $\Delta S^\circ$ = −44.42 J K<sup>−1</sup> mol<sup>−1</sup> (assume constant). Find $E$ and $\eta_{max}$ at 1073 K (800 °C).</p>
<p class="sol">Solution</p>
<ol><li>$\Delta G = \Delta H - T\Delta S = -241.82 - 1073(-0.04442) = -194.16$ kJ.</li>
<li>$E = 194160/(2\times96485) = 1.006$ V.</li>
<li>$\eta_{max} = 194.16/241.82 = 80.3\%$.</li></ol>
<p class="ans">Answer: E ≈ 1.01 V, η<sub>max</sub> ≈ 80%. The open-circuit voltage falls at high T (ΔS is negative), but fast kinetics and usable waste heat make SOFCs efficient overall.</p></div>

<div class="wex"><p class="lab">Worked example 6 (slide reaction with H<sub>2</sub> + CO)</p>
<p class="q">For the SOFC net reaction H<sub>2</sub> + CO + O<sub>2</sub> → H<sub>2</sub>O(g) + CO<sub>2</sub>, $\Delta G^\circ_{298}$ = −228.6 + (−257.2) = −485.8 kJ. Find $n$ and $E^\circ$.</p>
<p class="sol">Solution</p>
<ol><li>From the anode equation, 4 electrons per O<sub>2</sub>: $n = 4$.</li>
<li>$E^\circ = 485800/(4\times96485) = 1.259$ V.</li></ol>
<p class="ans">Answer: n = 4, E° ≈ 1.26 V at 298 K (lower at operating temperature).</p></div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>Saying O<sup>2−</sup> moves from anode to cathode in an SOFC. It is generated at the cathode and travels to the anode.</li>
<li>Writing that fuel cells store energy like batteries. They convert continuously supplied fuel; they cannot store electricity.</li>
<li>Quoting 75-82% as the working efficiency. That is the theoretical maximum.</li>
<li>Forgetting that a PEMFC needs pure H<sub>2</sub>: CO poisons Pt at low temperature.</li>
<li>Writing the AFC anode reaction with H<sup>+</sup>. In KOH it is 2H<sub>2</sub> + 4OH<sup>−</sup> → 4H<sub>2</sub>O + 4e<sup>−</sup>.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Fuel cell in one line</div><div class="bk">Converts chemical energy of a fuel directly into electricity without combustion.</div></div>
<div class="flip"><div class="fr">Fuel cells are classified by...</div><div class="bk">Their electrolyte (8 types: PEMFC, AFC, PAFC, MCFC, SOFC, DMFC, DAFC, DCFC).</div></div>
<div class="flip"><div class="fr">PEMFC membrane</div><div class="bk">Nafion; conducts H⁺; below 80 °C; Pt catalyst; pure H₂.</div></div>
<div class="flip"><div class="fr">E° of H₂-O₂ cell</div><div class="bk">1.23 V (ΔG° = −237 kJ/mol, n = 2).</div></div>
<div class="flip"><div class="fr">SOFC electrolyte and ion</div><div class="bk">YSZ ceramic; O²⁻ ions; 800-1000 °C.</div></div>
<div class="flip"><div class="fr">SOFC anode / cathode materials</div><div class="bk">Ni-YSZ cermet / LSM (Sr-doped LaMnO₃).</div></div>
<div class="flip"><div class="fr">SOFC fuels</div><div class="bk">H₂ and CO (also CH₄, coal gas); sulfur tolerant.</div></div>
<div class="flip"><div class="fr">Max efficiency of H₂-O₂ cell at 25 °C</div><div class="bk">ΔG°/ΔH° = 83%. Practical 40-60%.</div></div>
<div class="flip"><div class="fr">Why fuel cells for spacecraft</div><div class="bk">Light, efficient, reliable, silent; product water is drinkable.</div></div>
<div class="flip"><div class="fr">H₂ use per cell</div><div class="bk">I/2F mol per second.</div></div>
</div>
`,
  quiz: [
    {q: 'A fuel cell differs from a battery because', o: ['it uses no electrodes', 'reactants are supplied continuously from outside', 'it works by combustion', 'it can store electricity'], a: 1, w: 'Fuel and oxidant flow in from external tanks; the cell itself stores nothing.'},
    {q: 'Fuel cells are classified mainly by their', o: ['voltage', 'fuel colour', 'electrolyte', 'size'], a: 2, w: 'Slide 36: eight main types based on electrolyte.'},
    {q: 'The electrolyte of a PEMFC is', o: ['KOH', 'YSZ', 'Nafion', 'molten carbonate'], a: 2, w: 'Nafion, a sulfonated fluoropolymer that conducts H⁺.'},
    {q: 'In an alkaline H₂-O₂ fuel cell the anode reaction is', o: ['2H₂ → 4H⁺ + 4e⁻', '2H₂ + 4OH⁻ → 4H₂O + 4e⁻', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'H₂ + O²⁻ → H₂O + 2e⁻'], a: 1, w: 'In KOH, hydrogen reacts with hydroxide; option A is the acid/PEM form, D is SOFC.'},
    {q: 'The standard EMF of the H₂-O₂ fuel cell is', o: ['0.70 V', '1.10 V', '1.23 V', '1.48 V'], a: 2, w: 'E° = 237.13/(2 × 96.485) = 1.23 V. 1.48 V is the thermoneutral voltage.'},
    {q: 'In an SOFC, the mobile ion in the electrolyte is', o: ['H⁺', 'OH⁻', 'O²⁻', 'CO₃²⁻'], a: 2, w: 'YSZ conducts oxide ions through oxygen vacancies.'},
    {q: 'The SOFC anode is usually made of', o: ['Pt on carbon', 'Ni-YSZ cermet', 'LSM', 'graphite'], a: 1, w: 'A porous nickel + YSZ ceramic-metal composite (slide 43).'},
    {q: 'Why must PEMFCs run on pure hydrogen?', o: ['Nafion dissolves in CO', 'low temperature Pt catalysts are poisoned by CO and impurities', 'SOFCs need all the CO', 'water cannot form otherwise'], a: 1, w: 'Slide 38: low T and precious-metal electrodes.'},
    {q: 'Which fuel cell operates at the highest temperature?', o: ['PEMFC', 'AFC', 'PAFC', 'SOFC'], a: 3, w: 'SOFC: about 800-1000 °C.'},
    {q: 'The maximum (thermodynamic) efficiency of an H₂-O₂ fuel cell at 25 °C is about', o: ['40%', '60%', '83%', '100%'], a: 2, w: 'ΔG°/ΔH° = 237.1/285.8 = 0.83.'},
    {q: 'A PEMFC runs at 0.74 V. Its HHV efficiency is about', o: ['50%', '60%', '74%', '83%'], a: 0, w: '0.74/1.481 = 0.50.'},
    {q: 'In an SOFC, water is formed at', o: ['the cathode', 'the anode', 'inside the electrolyte', 'the separator'], a: 1, w: 'O²⁻ travels to the anode and combines with H₂ there.'},
    {q: 'A current of 96485 A for 1 s in one H₂-O₂ cell consumes', o: ['1 mol H₂', '0.5 mol H₂', '2 mol H₂', '0.25 mol H₂'], a: 1, w: '1 mol e⁻; each H₂ gives 2 e⁻, so 0.5 mol H₂.'},
    {q: 'Spot the error: "SOFCs are expensive because they need large amounts of platinum."', o: ['No error', 'SOFCs use no Pt; cost comes from ceramics, high-T fabrication and sealing', 'SOFCs use gold', 'SOFCs are cheap'], a: 1, w: 'High temperature allows cheap Ni and oxide electrodes; cost is in fabrication and materials compatibility.'},
    {q: 'Why does YSZ conduct oxide ions?', o: ['Y³⁺ adds free electrons', 'replacing Zr⁴⁺ by Y³⁺ creates oxygen vacancies that O²⁻ can hop through', 'it melts at 800 °C', 'it is a metal'], a: 1, w: 'Two Y³⁺ for two Zr⁴⁺ leave one O²⁻ site empty for charge balance.'},
    {q: 'Fuel cells are attractive for spacecraft mainly because', o: ['they are cheap', 'they are efficient and light, and the product water is drinkable', 'they use solid coal', 'they need no oxygen'], a: 1, w: 'Slide 41: water is a valuable fresh-water source for astronauts.'}
  ],
  exam: [
    {q: 'A hydrogen-oxygen electrochemical power source is proposed for space vehicles. Identify the type of fuel cell and explain why it suits space vehicles. With a neat diagram explain its construction and working, showing the movement of ions and electrons, and write the anodic, cathodic and overall reactions. (CAT-2 B1 2026-27, Q1a)', m: 5, ans: String.raw`<p><b>Type</b>: H₂-O₂ fuel cell; the classic space-vehicle cell is the <b>alkaline fuel cell</b> (KOH electrolyte; Apollo, Space Shuttle). (A PEMFC answer with acid reactions is also accepted.)</p>
<p><b>Why suitable</b>: high efficiency and high energy per kg of fuel; pure H₂/O₂ are already carried; silent and reliable; product water is drinkable; no CO₂ (which would poison KOH) inside a sealed spacecraft.</p>
<p><b>Construction</b>: two porous graphite electrodes with Pt/Ag catalyst in 30-40% KOH; H₂ fed at the anode, O₂ at the cathode (about 50 atm in early designs).</p>
<p><b>Reactions</b>: anode 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; cathode O₂ + 2H₂O + 4e⁻ → 4OH⁻; overall 2H₂ + O₂ → 2H₂O, E° = 1.23 V.</p>
<p><b>Flow</b>: electrons anode → external circuit → cathode; OH⁻ ions cathode → anode through the electrolyte.</p>`},
    {q: 'Identify and explain an electrochemical power generation system that operates without any liquid or polymeric component, relying entirely on ceramic layers, with a diagram. (CAT-2 B2 2026-27, Q1a)', m: 5, ans: String.raw`<p><b>Solid oxide fuel cell (SOFC)</b>, the "ceramic fuel cell".</p>
<p>Layers: porous Ni-YSZ cermet anode | dense YSZ (or YSZ + GDC) electrolyte | porous LSM cathode; operates at 800-1000 °C.</p>
<p>Working: O₂ is reduced at the cathode, O₂ + 4e⁻ → 2O²⁻; O²⁻ migrates through oxygen vacancies of YSZ to the anode; anode H₂ + CO + 2O²⁻ → H₂O + CO₂ + 4e⁻; electrons flow through the external load to the cathode. Net H₂ + CO + O₂ → H₂O + CO₂.</p>
<p>Diagram: three layers with fuel in/out on anode side, air on cathode side, O²⁻ arrow right to left, e⁻ through load.</p>`},
    {q: 'Write the anodic and cathodic reactions of a solid oxide fuel cell and explain its advantages over a proton exchange membrane fuel cell. (CAT-1 F1 Winter 2025-26, Q3a)', m: 5, ans: String.raw`<p>Anode: H₂ + CO + 2O²⁻ → H₂O + CO₂ + 4e⁻ (or H₂ + O²⁻ → H₂O + 2e⁻). Cathode: O₂ + 4e⁻ → 2O²⁻.</p>
<p>Advantages over PEMFC: (1) fuel flexibility (H₂, CO, CH₄, coal gas) and tolerance of sulfur/CO, whereas PEMFC needs pure H₂; (2) no precious-metal catalyst (Ni, LSM instead of Pt); (3) higher electrical efficiency (above 60%) and high-grade waste heat for cogeneration; (4) all-solid: no electrolyte loss, no water management, no corrosion; (5) fast electrode kinetics at high T (low activation loss).</p>`},
    {q: 'What are the main differences between PEMFC and SOFC in terms of operating temperature, materials used and electrochemical performance? (FAT F1 Nov/Dec 2025, Q4)', m: 5, ans: String.raw`<p>Temperature: PEMFC below 80 °C (fast start); SOFC 800-1000 °C (slow start, thermal stress).</p><p>Materials: PEMFC Nafion membrane, Pt/C electrodes, carbon gas-diffusion layers; SOFC YSZ ceramic electrolyte, Ni-YSZ cermet anode, LSM cathode.</p><p>Ion and reactions: PEMFC H⁺ anode → cathode, water at cathode; SOFC O²⁻ cathode → anode, water/CO₂ at anode.</p><p>Performance: PEMFC 40-60% efficient, high power density, needs pure H₂ (CO-poisoned); SOFC above 60% (more with CHP), fuel-flexible, impurity-tolerant. Uses: vehicles/portable vs stationary power.</p>`},
    {q: 'With a neat diagram explain how ceramic materials in a device produce electricity. Despite the high operating temperature, reason out the advantages of this energy device. (FAT G1 Nov 2025, Q9a)', m: 10, ans: String.raw`<p><b>Device</b>: SOFC. <b>Diagram</b> (3 marks): anode Ni-YSZ | YSZ | LSM cathode, fuel and air channels, O²⁻ and e⁻ directions, load.</p>
<p><b>Materials</b> (2): YSZ electrolyte (Y₂O₃-doped ZrO₂; oxygen vacancies conduct O²⁻ at high T; or YSZ + GDC bilayer); Ni-YSZ cermet porous anode; LSM porous mixed-conducting cathode.</p>
<p><b>Reactions</b> (2): cathode O₂ + 4e⁻ → 2O²⁻; anode H₂ + CO + 2O²⁻ → H₂O + CO₂ + 4e⁻; net H₂ + CO + O₂ → H₂O + CO₂.</p>
<p><b>Advantages despite high T</b> (3): all-solid (no leakage, no corrosion); high T gives fast kinetics so no Pt needed; tolerates S and CO, so internal reforming of CH₄/coal gas; efficiency above 60%, high-grade exhaust heat drives turbines (cogeneration); cleanest emissions; long life.</p>`},
    {q: 'Calculate (a) E° of the H₂-O₂ fuel cell from ΔG° = −237.13 kJ mol⁻¹; (b) its maximum efficiency given ΔH° = −285.83 kJ mol⁻¹; (c) the actual efficiency at 0.70 V; (d) the power and hourly H₂ consumption of a 50-cell stack at 100 A and 0.70 V per cell.', m: 10, ans: String.raw`<p>(a) E° = 237130/(2 × 96485) = <b>1.229 V</b>.</p><p>(b) η_max = 237.13/285.83 = <b>83.0%</b>.</p><p>(c) E_tn = 285830/(2 × 96485) = 1.481 V; η = 0.70/1.481 = <b>47.3%</b> (HHV basis; 55.9% on LHV basis).</p><p>(d) P = 50 × 0.70 × 100 = <b>3.5 kW</b>. H₂ per cell = I/2F = 5.18 × 10⁻⁴ mol s⁻¹ = 3.76 g h⁻¹; stack = <b>188 g H₂ h⁻¹</b>.</p>`},
    {q: 'Explain the principle of operation of a fuel cell. List the types of fuel cells with their electrolytes. Give the advantages, disadvantages and applications of H₂-O₂ fuel cells.', m: 10, ans: String.raw`<p><b>Principle</b>: H₂ at the anode is split on a catalyst into protons and electrons; protons pass through the electrolyte to the cathode while electrons are forced through the external circuit (current); at the cathode, O₂, protons and electrons form water. Direct conversion of chemical to electrical energy without combustion.</p>
<p><b>Types</b>: PEMFC (Nafion), AFC (KOH), PAFC (H₃PO₄), MCFC (molten carbonate), SOFC (YSZ), DMFC (polymer, methanol), DAFC (ammonia), DCFC (carbon).</p>
<p><b>Advantages</b>: high conversion efficiency, minimal transmission losses, reliable, clean by-products, low maintenance, saves fossil fuel, low noise/thermal pollution. <b>Disadvantages</b>: high cost, durability, H₂ storage and flammability, unknown lifetime, cannot store electricity, costly short-lived electrodes. <b>Applications</b>: space vehicles (drinking water), submarines, military, automobiles, stationary back-up.</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function calc() {
      var v = parseFloat(g('v').value), i = parseFloat(g('i').value), n = Math.round(parseFloat(g('n').value));
      if (!(v > 0) || !(i > 0) || !(n >= 1)) { g('out').textContent = 'Enter positive V, I and number of cells.'; return; }
      var F = 96485, P = v * i * n, h2 = i / (2 * F) * n, gph = h2 * 2.016 * 3600, wph = h2 * 18.015 * 3600;
      var warn = v > 1.229 ? '<br>Note: above 1.229 V is impossible for an H₂-O₂ cell at 25 °C.' : '';
      g('out').innerHTML = '<b>Power = ' + (P / 1000).toFixed(3) + ' kW</b> (stack voltage ' + (v * n).toFixed(1) + ' V)<br>H₂ used = ' + gph.toFixed(1) + ' g/h; O₂ used = ' + (h2 / 2 * 32 * 3600).toFixed(1) + ' g/h; water made = ' + wph.toFixed(0) + ' g/h<br>Efficiency: HHV ' + (100 * v / 1.481).toFixed(1) + '%, LHV ' + (100 * v / 1.253).toFixed(1) + '%; voltage efficiency ' + (100 * v / 1.229).toFixed(1) + '%' + warn;
    }
    g('go').addEventListener('click', calc);
    calc();
  }
});
COURSE.lessons.push({
  id: 'm2-6',
  mod: 2,
  title: 'Solar cells: the silicon photovoltaic cell, band gap and efficiency numericals',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The Sun delivers in one hour about as much energy as humanity uses in a year. A silicon photovoltaic (PV) cell turns that light straight into electricity with a p-n junction. This lesson covers the slides on solar energy, why silicon, the p-n junction mechanism, the role of band gap (CAT-1 F1 Q2a) and the efficiency numericals.</p>

<h2>1. Solar energy potential (slide 48)</h2>
<div class="cards">
<div class="card2 amber"><b>Theoretical</b>1.76 × 10⁵ TW strikes Earth; with global mean albedo 0.30, about 1.2 × 10⁵ TW is absorbed.</div>
<div class="card2 green"><b>One hour of sunlight</b>≈ 14 TW for a whole year (1.2 × 10⁵ TWh ≈ 14 TW × 8760 h = 1.23 × 10⁵ TWh): roughly world energy demand.</div>
<div class="card2 blue"><b>Practical</b>≈ 600 TW (50-1500 TW depending on land use); onshore electricity ≈ 60 TW at 10% conversion; photosynthesis ≈ 90 TW.</div>
</div>

<h3>Ways of tapping solar energy (slide 49)</h3>
<div class="tw"><table>
<tr><th>Route</th><th>Light used</th><th>Efficiency (slides)</th></tr>
<tr><td class="l">A. Photosynthesis (plants)</td><td>visible</td><td class="r">2-4%</td></tr>
<tr><td class="l">B. Solar water heaters (flat plate, tube)</td><td>IR (heat)</td><td>thermal</td></tr>
<tr><td class="l">C. Photovoltaic cells (p/n Si, GaAs)</td><td>visible</td><td class="g">12-26%</td></tr>
<tr><td class="l">D1. Biomimetic (artificial photosynthesis)</td><td>visible</td><td>research</td></tr>
<tr><td class="l">D2(a)(i) Liquid-junction solar cell SC/electrolyte/M</td><td>visible</td><td class="g">13-14%</td></tr>
<tr><td class="l">D2(a)(ii) Photogalvanic cell M/electrolyte/M</td><td>visible</td><td class="r">0.01%</td></tr>
<tr><td class="l">D2(b) Photoelectrosynthesis: photoassisted electrolysis; CO₂ → CH₃OH, N₂ → NH₃</td><td>visible/UV</td><td class="y">13.3% (electrolysis)</td></tr>
</table></div>
<p>Three solar cell types in your syllabus: <span class="tag blue">photovoltaic</span> <span class="tag green">photoelectrochemical</span> <span class="tag pink">dye-sensitised</span>. This lesson: PV. Next lesson: PEC and DSSC.</p>

<h2>2. The photovoltaic cell</h2>
<div class="box def"><p class="t">Definition (slide 51)</p><p>A <b>solar (PV) cell</b> converts the energy of sunlight <b>directly into electricity</b> by the <b>photovoltaic effect</b>: the creation of a voltage (or a corresponding current) in a material on exposure to electromagnetic radiation. All PV cells use semiconductors; most use highly purified Si (from sand, quartz) doped with controlled impurities.</p></div>
<div class="box note"><p class="t">Photovoltaic vs photoelectric effect</p><p>Related but different. In the <b>photoelectric</b> effect, light ejects electrons <i>out of</i> a metal surface into vacuum (needs photon energy above the work function, typically 2-5 eV). In the <b>photovoltaic</b> effect, electrons stay <i>inside</i> the solid: they are lifted from the VB to the CB (photon energy above Eg) and the junction's built-in field separates them, producing a voltage across the device.</p></div>

<h3>Why silicon? (slide 52)</h3>
<ul>
<li>Second most abundant element in the Earth's crust (about 28% by mass, after oxygen).</li>
<li>High-purity Si can be made from sand/quartz in a furnace: SiO<sub>2</sub> + 2C → Si + 2CO (see slide check).</li>
<li>Excellent semiconductor with a near-optimum band gap: 1.12 eV at 300 K, absorbs all visible light.</li>
<li>Cost-effective, non-toxic, stable oxide surface; easily doped with P, As, Sb (n-type) or B, In, Al (p-type).</li>
</ul>
<div class="box danger"><p class="t">Slide check (slide 52)</p><p>(a) The band gap of Si is <b>1.12 eV</b> at 300 K, not 1.23 eV. (b) The slide writes SiO<sub>2</sub> + C → Si + CO<sub>2</sub>. It is balanced, but in the real arc furnace (about 1900-2000 °C) carbon is oxidised to <b>CO</b>: SiO<sub>2</sub> + 2C → Si + 2CO. At that temperature CO<sub>2</sub> would itself react with C (Boudouard: CO<sub>2</sub> + C → 2CO). This gives about 98% "metallurgical" Si, which is then purified via SiHCl<sub>3</sub> and zone refining (lesson 3).</p></div>

<h3>Structure and working of a p-n junction solar cell (slides 56-57)</h3>
<svg class="fig" viewBox="0 0 600 330" role="img" aria-label="Cross-section of a silicon solar cell: front metal grid, antireflection coating, thin n-type layer, depletion region at the junction, thick p-type base, back contact; a photon creates an electron-hole pair, the electron moves to the n side and the hole to the p side, current flows through the external load">
<defs><marker id="m26a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-amber"/></marker>
<marker id="m26b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-blue"/></marker>
<marker id="m26c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-red"/></marker></defs>
<rect x="120" y="80" width="360" height="10" class="s-purple f-purple"/>
<text x="490" y="89" font-size="10" class="t-purple">antireflection coating</text>
<rect x="150" y="70" width="14" height="12" class="d-gray"/><rect x="250" y="70" width="14" height="12" class="d-gray"/><rect x="350" y="70" width="14" height="12" class="d-gray"/><rect x="450" y="70" width="14" height="12" class="d-gray"/>
<text x="120" y="64" font-size="10">front metal grid (−)</text>
<rect x="120" y="90" width="360" height="50" class="s-blue f-blue" stroke-width="1.5"/>
<text x="300" y="120" text-anchor="middle" font-size="12" class="t-blue">n-type Si (P-doped, thin)</text>
<rect x="120" y="140" width="360" height="24" class="s-amber f-amber" stroke-width="1.5"/>
<text x="300" y="157" text-anchor="middle" font-size="11" class="t-amber">depletion region: built-in field E (n → p)</text>
<rect x="120" y="164" width="360" height="110" class="s-pink f-pink" stroke-width="1.5"/>
<text x="300" y="250" text-anchor="middle" font-size="12" class="t-pink">p-type Si (B-doped, thick base)</text>
<rect x="120" y="274" width="360" height="12" class="d-gray"/>
<text x="300" y="304" text-anchor="middle" font-size="11">back metal contact (+)</text>
<path d="M60 20 L200 190" fill="none" class="s-amber" stroke-width="2.5" marker-end="url(#m26a)"/>
<text x="50" y="40" font-size="12" class="t-amber">photon hν ≥ Eg</text>
<circle cx="205" cy="195" r="6" class="d-blue"/>
<circle cx="225" cy="200" r="6" class="s-red f-bg" stroke-width="2"/>
<path d="M205 188 V115" fill="none" class="s-blue" stroke-width="2" marker-end="url(#m26b)"/>
<text x="212" y="180" font-size="11" class="t-blue">e⁻ to n</text>
<path d="M232 206 V262" fill="none" class="s-red" stroke-width="2" marker-end="url(#m26c)"/>
<text x="238" y="230" font-size="11" class="t-red">hole to p</text>
<path d="M480 76 H560 V280 H480" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="540" y="160" width="40" height="40" rx="5" class="s-acc f-acc" stroke-width="2"/>
<text x="560" y="185" text-anchor="middle" font-size="11" class="t-acc">load</text>
<path d="M568 110 V150" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m26a)"/>
<text x="574" y="130" font-size="10" class="t-amber">e⁻</text>
</svg>

<div class="steps">
<div class="st"><b>1. Junction forms.</b> When n-Si and p-Si touch, electrons diffuse from n to p and holes from p to n. They recombine near the interface, leaving fixed P<sup>+</sup> ions on the n side and B<sup>−</sup> ions on the p side: the <b>depletion region</b>, with a built-in electric field pointing from n to p (built-in potential about 0.6-0.7 V for Si).</div>
<div class="st"><b>2. Light absorption.</b> A photon with $h\nu \ge E_g$ (1.12 eV, λ ≤ 1107 nm) lifts an electron from the VB to the CB, creating an <b>electron-hole pair</b>. The thin n-layer and antireflection coating let most light reach the junction.</div>
<div class="st"><b>3. Charge separation.</b> Pairs generated in or near the depletion region are pulled apart by the built-in field: electrons swept to the n side, holes to the p side. This separation is what makes it a source of EMF.</div>
<div class="st"><b>4. Current.</b> Electrons collect at the front grid (negative terminal), flow through the external load and recombine with holes at the back contact (positive terminal). A single Si cell gives about 0.5-0.6 V; cells are wired in series in modules.</div>
<div class="st"><b>5. Losses.</b> Photons with $h\nu \lt E_g$ pass through (transmission loss). Photons with $h\nu \gt E_g$ create a pair but the excess energy is lost as heat (thermalisation). Reflection, recombination and contact resistance add further losses.</div>
</div>

<h2>3. Significance of band gap on PV efficiency (CAT-1 F1 Winter 2025-26, Q2a)</h2>
<div class="cards">
<div class="card2 red"><b>Eg too small (e.g. Ge 0.66 eV)</b>Absorbs almost all photons, so current is high, but each photon's excess energy above Eg is wasted as heat and the voltage (Voc ≈ Eg/e minus losses) is low.</div>
<div class="card2 green"><b>Eg optimum (1.1-1.5 eV)</b>Best compromise between current and voltage. Single-junction limit (Shockley-Queisser) peaks at about 33% near 1.34 eV; Si (1.12 eV) ≈ 32%, GaAs (1.42 eV) ≈ 33%.</div>
<div class="card2 blue"><b>Eg too large (e.g. TiO₂ 3.2 eV)</b>High voltage per electron, but only UV photons are absorbed (a few % of sunlight), so current and efficiency are tiny.</div>
</div>
<svg class="fig" viewBox="0 0 560 240" role="img" aria-label="Sketch of maximum single-junction efficiency against band gap: a hump rising from zero, peaking near 1.34 eV at about 33 percent, falling at larger gaps; silicon and gallium arsenide near the peak, germanium on the left and titanium dioxide on the right">
<line x1="60" y1="200" x2="530" y2="200" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="200" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="525" y="222" text-anchor="end" font-size="12">band gap Eg (eV) →</text>
<text x="66" y="28" font-size="12">max efficiency</text>
<path d="M70 196 C 120 120, 170 50, 205 42 C 240 38, 300 70, 360 120 C 420 165, 480 185, 520 192" fill="none" class="s-acc" stroke-width="3"/>
<text x="90" y="214" font-size="10">0.5</text><text x="200" y="214" font-size="10">1.34</text><text x="330" y="214" font-size="10">2.0</text><text x="470" y="214" font-size="10">3.0</text>
<circle cx="110" cy="138" r="5" class="d-red"/><text x="118" y="135" font-size="11" class="t-red">Ge</text>
<circle cx="168" cy="62" r="5" class="d-green"/><text x="140" y="55" font-size="11" class="t-green">Si</text>
<circle cx="215" cy="42" r="5" class="d-green"/><text x="223" y="38" font-size="11" class="t-green">GaAs</text>
<circle cx="508" cy="190" r="5" class="d-blue"/><text x="470" y="178" font-size="11" class="t-blue">TiO₂</text>
<text x="300" y="60" font-size="11" class="t-acc">peak ≈ 33% at 1.34 eV</text>
</svg>

<h2>4. I-V curve and efficiency</h2>
<svg class="fig" viewBox="0 0 560 260" role="img" aria-label="Current-voltage curve of a solar cell: flat at short-circuit current, bending down to zero at open-circuit voltage; the maximum power point and the fill-factor rectangle are shown">
<line x1="60" y1="220" x2="520" y2="220" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="220" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="515" y="240" text-anchor="end" font-size="12">voltage V →</text>
<text x="66" y="28" font-size="12">current I</text>
<rect x="60" y="68" width="340" height="152" class="s-green f-green" stroke-dasharray="5 3"/>
<rect x="60" y="50" width="400" height="170" fill="none" class="s-gray" stroke-dasharray="3 3"/>
<path d="M60 50 L330 54 C 380 58, 420 90, 440 140 L460 220" fill="none" class="s-blue" stroke-width="3"/>
<circle cx="400" cy="68" r="6" class="d-red"/>
<text x="406" y="62" font-size="12" class="t-red">MPP (Vmp, Imp)</text>
<text x="66" y="44" font-size="12" class="t-blue">Isc</text>
<text x="452" y="236" font-size="12" class="t-blue">Voc</text>
<text x="230" y="150" text-anchor="middle" font-size="12" class="t-green">Pmax = Vmp × Imp</text>
<text x="230" y="168" text-anchor="middle" font-size="11" class="t-green">FF = green area / grey box</text>
</svg>
<div class="box formula"><p class="t">PV formulas</p>
<p>$$FF = \frac{V_{mp}I_{mp}}{V_{oc}I_{sc}} \qquad P_{max} = FF\cdot V_{oc}\cdot I_{sc} \qquad \eta = \frac{P_{max}}{P_{in}} = \frac{FF\,V_{oc}\,I_{sc}}{G\cdot A}$$</p>
<p>$G$ = irradiance (standard test: 1000 W m<sup>−2</sup>, AM1.5, 25 °C), $A$ = cell area. Photon energy: $E = hc/\lambda$, E(eV) = 1240/λ(nm). Photons per second = $P/(hc/\lambda)$. Daily energy = rated kW × peak-sun hours × performance ratio.</p></div>

<div class="tool"><p class="tt">PV cell efficiency calculator <span>enter FF, or Vmp and Imp</span></p>
<div class="row">Voc (V) <input data-x="voc" type="number" step="0.01" value="0.62" style="width:75px"> Isc (A) <input data-x="isc" type="number" step="0.01" value="3.5" style="width:75px"> FF <input data-x="ff" type="number" step="0.01" value="0.78" style="width:70px"> or Vmp <input data-x="vmp" type="number" step="0.01" value="" style="width:70px"> Imp <input data-x="imp" type="number" step="0.01" value="" style="width:70px"></div>
<div class="row">Area (cm²) <input data-x="a" type="number" value="100" style="width:80px"> Irradiance (W/m²) <input data-x="g" type="number" value="1000" style="width:80px"> <button class="btn p" data-x="go">Calculate</button></div>
<div class="out" data-x="out"></div>
<div class="row">Band gap (eV) <input data-x="eg" type="number" step="0.01" value="1.12" style="width:75px"> photon λ (nm) <input data-x="lam" type="number" value="550" style="width:75px"> <button class="btn" data-x="ph">Photon check</button></div>
<div class="out" data-x="out2"></div>
</div>

<div class="wex"><p class="lab">Worked example 1 (cell efficiency)</p>
<p class="q">A 100 cm<sup>2</sup> Si cell under 1000 W m<sup>−2</sup> has Voc = 0.62 V, Isc = 3.5 A and FF = 0.78. Find Pmax and η.</p>
<p class="sol">Solution</p>
<ol><li>Pmax = 0.78 × 0.62 × 3.5 = 1.693 W.</li>
<li>Pin = 1000 × 0.0100 m<sup>2</sup> = 10.0 W.</li>
<li>η = 1.693/10.0 = 0.169.</li></ol>
<p class="ans">Answer: Pmax ≈ 1.69 W, η ≈ 16.9%.</p></div>

<div class="wex"><p class="lab">Worked example 2 (fill factor)</p>
<p class="q">The same cell has its maximum power point at Vmp = 0.50 V, Imp = 3.2 A. Find FF.</p>
<p class="sol">Solution</p>
<ol><li>FF = (0.50 × 3.2)/(0.62 × 3.5) = 1.60/2.17.</li></ol>
<p class="ans">Answer: FF = 0.737 (73.7%).</p></div>

<div class="wex"><p class="lab">Worked example 3 (module efficiency)</p>
<p class="q">A 300 W (rated at 1000 W m<sup>−2</sup>) module has area 1.6 m<sup>2</sup>. Find its efficiency.</p>
<p class="sol">Solution</p>
<ol><li>Pin = 1000 × 1.6 = 1600 W.</li><li>η = 300/1600 = 0.1875.</li></ol>
<p class="ans">Answer: 18.75%.</p></div>

<div class="wex"><p class="lab">Worked example 4 (thermalisation loss)</p>
<p class="q">A 550 nm photon is absorbed by Si (Eg = 1.12 eV). What fraction of its energy is lost as heat? Repeat for 400 nm.</p>
<p class="sol">Solution</p>
<ol><li>E = 1240/550 = 2.25 eV. Excess = 2.25 − 1.12 = 1.13 eV; fraction = 1.13/2.25 = 50%.</li>
<li>400 nm: E = 3.10 eV; excess = 1.98 eV; fraction = 64%.</li></ol>
<p class="ans">Answer: about 50% and 64% lost as heat: the main reason single-junction cells cannot exceed about 33%.</p></div>

<div class="wex"><p class="lab">Worked example 5 (photons to current)</p>
<p class="q">1.00 W of 600 nm light falls on a cell with external quantum efficiency 85% (electrons collected per incident photon). Find the current.</p>
<p class="sol">Solution</p>
<ol><li>Photon energy = hc/λ = 6.626×10<sup>−34</sup> × 2.998×10<sup>8</sup>/600×10<sup>−9</sup> = 3.311×10<sup>−19</sup> J.</li>
<li>Photons s<sup>−1</sup> = 1.00/3.311×10<sup>−19</sup> = 3.02×10<sup>18</sup>.</li>
<li>I = 0.85 × 3.02×10<sup>18</sup> × 1.602×10<sup>−19</sup> = 0.411 A.</li></ol>
<p class="ans">Answer: 0.41 A.</p></div>

<div class="wex"><p class="lab">Worked example 6 (rooftop system)</p>
<p class="q">A 5 kW rooftop system gets 5 peak-sun hours a day with performance ratio 0.8. Find daily energy, and how many 330 W panels a home using 20 kWh/day needs.</p>
<p class="sol">Solution</p>
<ol><li>Daily = 5 × 5 × 0.8 = 20 kWh.</li><li>Per panel: 0.33 × 5 × 0.8 = 1.32 kWh/day; 20/1.32 = 15.2, so 16 panels.</li></ol>
<p class="ans">Answer: 20 kWh/day; 16 panels.</p></div>

<h2>5. Applications and disadvantages</h2>
<div class="cards">
<div class="card2 blue"><b>Applications (slide 57)</b>Satellites and aerospace, rooftop and grid-scale power, street lights, calculators and watches, water pumping, remote telecom towers, solar charging of Li-ion batteries.</div>
<div class="card2 red"><b>Disadvantages (slide 59)</b>Toxic chemicals (Cd, As) in some production (manageable by recycling); much light becomes heat; costlier than conventional power (manufacturing); intermittent (depends on sun); relatively low efficiency (14-25%); panels are fragile.</div>
</div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>Saying the p-n junction "creates" electrons. Light creates electron-hole pairs; the junction field only separates them.</li>
<li>Drawing the front (n) contact as positive. In an n-on-p cell the front grid collects electrons: negative terminal.</li>
<li>Forgetting to convert cm<sup>2</sup> to m<sup>2</sup> (100 cm<sup>2</sup> = 0.01 m<sup>2</sup>).</li>
<li>Thinking a bigger band gap is always better. Only photons above Eg are absorbed, so a large Eg cuts the current.</li>
<li>Confusing the photovoltaic effect with the photoelectric effect.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Photovoltaic effect</div><div class="bk">Generation of voltage/current in a material on light exposure.</div></div>
<div class="flip"><div class="fr">Silicon band gap</div><div class="bk">1.12 eV (absorbs λ ≤ 1107 nm).</div></div>
<div class="flip"><div class="fr">Role of the depletion region</div><div class="bk">Its built-in field separates photogenerated electrons (to n) and holes (to p).</div></div>
<div class="flip"><div class="fr">Fill factor</div><div class="bk">FF = VmpImp / (VocIsc).</div></div>
<div class="flip"><div class="fr">Efficiency formula</div><div class="bk">η = FF·Voc·Isc / (G·A).</div></div>
<div class="flip"><div class="fr">Optimum band gap</div><div class="bk">About 1.1-1.5 eV; SQ limit ≈ 33% near 1.34 eV.</div></div>
<div class="flip"><div class="fr">PV efficiency range (slides)</div><div class="bk">12-26% (panels 14-25%).</div></div>
<div class="flip"><div class="fr">Sunlight in 1 hour</div><div class="bk">≈ 14 TW for a year: about world energy use.</div></div>
<div class="flip"><div class="fr">Industrial Si from sand</div><div class="bk">SiO₂ + 2C → Si + 2CO (arc furnace).</div></div>
</div>
`,
  quiz: [
    {q: 'A photovoltaic cell converts', o: ['heat into electricity', 'sunlight directly into electricity', 'sunlight into chemical fuel only', 'electricity into light'], a: 1, w: 'Slide 51: direct conversion by the photovoltaic effect.'},
    {q: 'Silicon is preferred for PV mainly because it', o: ['is a metal', 'is abundant, easily purified and doped, with a near-optimum band gap', 'has a band gap of 3.2 eV', 'is transparent'], a: 1, w: 'Slide 52 reasons: abundance (~28%), purification from sand, band gap, cost, easy doping.'},
    {q: 'In a p-n junction solar cell, photogenerated electrons move to', o: ['the p side', 'the n side', 'the antireflection coating', 'nowhere; they recombine'], a: 1, w: 'The built-in field (n → p) pushes electrons towards n and holes towards p.'},
    {q: 'A photon with energy less than the band gap', o: ['creates two electron-hole pairs', 'passes through without creating a pair', 'is converted fully to electricity', 'creates a hole only'], a: 1, w: 'It cannot lift an electron across Eg (transmission loss).'},
    {q: 'The fill factor of a cell with Vmp = 0.5 V, Imp = 3.0 A, Voc = 0.6 V, Isc = 3.2 A is', o: ['0.66', '0.78', '0.83', '0.94'], a: 1, w: '1.5/1.92 = 0.781.'},
    {q: 'A 1.6 m² panel produces 320 W at 1000 W/m². Its efficiency is', o: ['12%', '16%', '20%', '32%'], a: 2, w: '320/1600 = 0.20.'},
    {q: 'The theoretical single-junction efficiency limit is highest for Eg near', o: ['0.3 eV', '1.34 eV', '2.5 eV', '3.2 eV'], a: 1, w: 'Shockley-Queisser optimum ≈ 1.34 eV (≈ 33%).'},
    {q: 'Excess photon energy above Eg is mostly', o: ['stored', 'lost as heat (thermalisation)', 'emitted as X-rays', 'converted to extra voltage'], a: 1, w: 'Hot carriers relax to the band edges within picoseconds, giving heat.'},
    {q: 'According to the slides, single-crystal Si cells are about', o: ['4-8% efficient', '12-16%', '15-18%', '40%'], a: 2, w: 'Mono 15-18%, poly 12-16%, amorphous 4-8%.'},
    {q: 'The photon energy at 620 nm is about', o: ['1.0 eV', '2.0 eV', '3.0 eV', '6.2 eV'], a: 1, w: '1240/620 = 2.0 eV.'},
    {q: 'Which is NOT a disadvantage of PV listed in the slides?', o: ['intermittent supply', 'fragile panels', 'emits CO₂ during operation', 'relatively low efficiency'], a: 2, w: 'PV produces no emissions while operating.'},
    {q: 'Spot the error: "In a solar cell the junction itself produces electrons when light falls on it, and the p-side is the negative terminal."', o: ['No error', 'Light creates e⁻-h⁺ pairs (junction separates them) and the p-side is positive', 'Only holes are created', 'The n-side is positive'], a: 1, w: 'Electrons collect on n (negative), holes on p (positive).'},
    {q: 'The antireflection coating on a Si cell', o: ['increases reflection', 'reduces reflection so more light enters', 'dopes the silicon', 'acts as the back contact'], a: 1, w: 'Bare Si reflects about 30% of light; a coating (e.g. SiNx) reduces this.'},
    {q: 'Slide 52 states Eg(Si) = 1.23 eV. The correct value is', o: ['0.66 eV', '1.12 eV', '1.42 eV', '1.23 eV is correct'], a: 1, w: 'Si: 1.12 eV at 300 K. 1.23 is the water-splitting potential.'},
    {q: 'A 2 kW system with 5 peak-sun hours and performance ratio 0.75 gives per day', o: ['7.5 kWh', '10 kWh', '2.5 kWh', '15 kWh'], a: 0, w: '2 × 5 × 0.75 = 7.5 kWh.'}
  ],
  exam: [
    {q: 'Explain the working principle of a photovoltaic (PV) cell and discuss the significance of the band gap of semiconductors on the efficiency of PV. (CAT-1 F1 Winter 2025-26, Q2a)', m: 5, ans: String.raw`<p><b>Principle</b>: n-type Si (P-doped) on p-type Si (B-doped) forms a p-n junction; carrier diffusion creates a depletion region with a built-in field (n → p). A photon with hν ≥ Eg excites an electron from VB to CB, forming an electron-hole pair; the field separates them (e⁻ to n, h⁺ to p), producing a photovoltage. Connecting a load lets electrons flow from the n contact through the circuit to the p contact.</p>
<p><b>Band gap</b>: photons below Eg are not absorbed (lost); photons above Eg lose their excess energy as heat; Voc scales with Eg. Small Eg = high current but low voltage; large Eg = high voltage but low current. Optimum ≈ 1.1-1.5 eV (SQ limit ≈ 33% at 1.34 eV); Si (1.12 eV) and GaAs (1.42 eV) are near-ideal; TiO₂ (3.2 eV) absorbs only UV.</p>`},
    {q: 'With a neat diagram explain the construction and working of a silicon-based photovoltaic cell. Why is silicon considered the most suitable material for solar energy conversion?', m: 10, ans: String.raw`<p><b>Construction</b> (diagram): front metal grid (negative), antireflection coating, thin n-type Si emitter, p-n junction with depletion region, thick p-type base, back metal contact (positive), external load.</p>
<p><b>Working</b>: (1) junction and built-in field; (2) absorption creates e⁻-h⁺ pairs; (3) separation by field; (4) collection, external current; about 0.5-0.6 V per cell; modules in series.</p>
<p><b>Why silicon</b>: second most abundant element (~28%); purified from sand/quartz (SiO₂ + 2C → Si + 2CO, then SiHCl₃ distillation, zone refining, Czochralski); near-optimum Eg (1.12 eV); mature, cost-effective technology; non-toxic and stable; easily doped n- or p-type (P, As, Sb / B, In, Al).</p>
<p><i>Marking: diagram 3, working 4, reasons 3.</i></p>`},
    {q: 'A 100 cm² Si cell under 1000 W m⁻² gives Voc = 0.62 V, Isc = 3.5 A, Vmp = 0.50 V and Imp = 3.2 A. Calculate the fill factor, maximum power and efficiency.', m: 5, ans: String.raw`<p>FF = (0.50 × 3.2)/(0.62 × 3.5) = 1.60/2.17 = <b>0.737</b>.</p><p>Pmax = Vmp × Imp = <b>1.60 W</b>.</p><p>Pin = 1000 × 0.01 = 10 W; η = 1.60/10 = <b>16.0%</b>.</p>`},
    {q: 'Compare single-crystal, polycrystalline and amorphous silicon PV cells. List the disadvantages of PV solar cells.', m: 10, ans: String.raw`<p>Single-crystal: one ordered lattice; 15-18% efficient (slides); expensive (Czochralski). Polycrystalline: many oriented grains with boundaries; 12-16%; cheaper, cast ingots. Amorphous: no long-range order; 4-8%; cheapest per watt; thin film on many surfaces.</p>
<p>Disadvantages: toxic chemicals (Cd, As) in some manufacturing; large fraction of light becomes heat; higher cost than conventional energy; variable, sun-dependent output; relatively low efficiency (14-25%); fragile panels; storage needed at night.</p>`},
    {q: 'Distinguish between the photovoltaic and photoelectric effects. Using photon energy, explain why Si absorbs visible light while TiO₂ does not. (Eg: Si 1.12 eV, TiO₂ 3.2 eV.)', m: 5, ans: String.raw`<p>Photoelectric: electrons ejected from a surface into vacuum; needs hν above the work function; no junction needed. Photovoltaic: electrons excited within a semiconductor (VB → CB) and separated by a junction field; a voltage appears across the device.</p><p>Visible light: 400-700 nm, i.e. 3.10-1.77 eV. Si absorbs every photon with E ≥ 1.12 eV (λ ≤ 1107 nm), so all visible light. TiO₂ needs E ≥ 3.2 eV (λ ≤ 387 nm), so only UV.</p>`},
    {q: 'Outline the different methods of tapping solar energy with their efficiencies, and estimate how many 330 W panels a household using 20 kWh per day needs (5 peak-sun hours, performance ratio 0.8).', m: 10, ans: String.raw`<p>Methods (slide 49): photosynthesis (2-4%); solar water heaters (thermal, IR); PV cells (p/n Si, GaAs; 12-26%); chemical routes: biomimetic systems; photoelectrochemical cells: liquid-junction cells (13-14%), photogalvanic cells (0.01%), photoelectrosynthesis cells (photoassisted electrolysis 13.3%; CO₂ → CH₃OH, N₂ → NH₃).</p><p>Panel energy = 0.33 × 5 × 0.8 = 1.32 kWh/day. Panels = 20/1.32 = 15.2, so <b>16 panels</b> (about 5.3 kW).</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function n(k) { return parseFloat(g(k).value); }
    function calc() {
      var voc = n('voc'), isc = n('isc'), ff = n('ff'), vmp = n('vmp'), imp = n('imp'), a = n('a'), G = n('g'), note = '';
      if (vmp > 0 && imp > 0 && voc > 0 && isc > 0) { ff = vmp * imp / (voc * isc); note = ' (from Vmp, Imp)'; }
      if (!(voc > 0) || !(isc > 0) || !(ff > 0) || !(a > 0) || !(G > 0)) { g('out').textContent = 'Enter Voc, Isc, FF (or Vmp and Imp), area and irradiance.'; return; }
      var p = ff * voc * isc, pin = G * a / 10000;
      g('out').innerHTML = 'FF = ' + ff.toFixed(3) + note + '<br>Pmax = ' + p.toFixed(3) + ' W; Pin = ' + pin.toFixed(2) + ' W<br><b>Efficiency = ' + (100 * p / pin).toFixed(2) + '%</b>' + (ff > 0.9 ? '<br>Check: FF above 0.9 is unrealistic.' : '');
    }
    function ph() {
      var eg = n('eg'), lam = n('lam');
      if (!(eg > 0) || !(lam > 0)) { g('out2').textContent = 'Enter Eg and wavelength.'; return; }
      var e = 1239.84 / lam, cut = 1239.84 / eg;
      g('out2').innerHTML = 'Photon energy = ' + e.toFixed(3) + ' eV; cut-off λ = ' + cut.toFixed(0) + ' nm<br>' + (e >= eg ? 'Absorbed. Heat loss = ' + (e - eg).toFixed(3) + ' eV (' + (100 * (e - eg) / e).toFixed(1) + '% of the photon).' : 'Not absorbed: photon energy is below Eg.');
    }
    g('go').addEventListener('click', calc);
    g('ph').addEventListener('click', ph);
    calc(); ph();
  }
});
COURSE.lessons.push({
  id: 'm2-7',
  mod: 2,
  title: 'Photoelectrochemical cells and dye-sensitised solar cells (Grätzel cell)',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Replace one side of the p-n junction with a liquid electrolyte and you get a photoelectrochemical (PEC) cell. Add a dye to a wide-gap oxide and you get the dye-sensitised solar cell (DSSC). The DSSC is the most-asked Module 2 long answer: CAT-2 G1, B1, B2; FAT F1 and G1; CAT-1 F1.</p>

<h2>1. Photoelectrochemical (PEC) cells (slides 60-64)</h2>
<div class="box def"><p class="t">Definition</p><p>A <b>photoelectrochemical cell</b> is a photocurrent-generating device in which a <b>photoactive semiconductor electrode is in contact with an electrolyte</b>. Irradiating the semiconductor/electrolyte junction with light of energy greater than Eg produces electron-hole pairs, which are <b>spatially separated by the junction potential</b> and drive oxidation and reduction reactions in the system.</p></div>

<p>When an n-type semiconductor touches a redox electrolyte, electrons flow from it into the solution until their Fermi levels match. This leaves a positively charged <b>space-charge (depletion) layer</b> in the semiconductor and the bands <b>bend upward</b> at the surface, exactly like the field in a p-n junction.</p>

<svg class="fig" viewBox="0 0 600 300" role="img" aria-label="Regenerative photoelectrochemical cell: n-type semiconductor photoanode with bands bending up at the electrolyte interface; light creates an electron-hole pair; the hole oxidises R to O at the surface; the electron travels through the external circuit to a metal counter electrode where O is reduced back to R">
<defs><marker id="m27a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-amber"/></marker>
<marker id="m27b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-red"/></marker></defs>
<rect x="30" y="60" width="200" height="200" class="s-blue f-blue" stroke-width="1.5"/>
<text x="110" y="285" text-anchor="middle" font-size="12" class="t-blue">n-type SC photoanode</text>
<rect x="230" y="60" width="230" height="200" class="s-teal f-teal" stroke-width="1.5"/>
<text x="345" y="285" text-anchor="middle" font-size="12" class="t-teal">electrolyte (R / O redox couple)</text>
<rect x="460" y="60" width="24" height="200" class="d-gray"/>
<text x="472" y="285" text-anchor="middle" font-size="12">metal CE</text>
<path d="M40 130 H150 Q200 130 228 95" fill="none" class="s-blue" stroke-width="3"/>
<text x="45" y="122" font-size="11" class="t-blue">CB</text>
<path d="M40 210 H150 Q200 210 228 175" fill="none" class="s-green" stroke-width="3"/>
<text x="45" y="228" font-size="11" class="t-green">VB</text>
<line x1="230" y1="150" x2="460" y2="150" class="s-purple" stroke-width="2" stroke-dasharray="6 4"/>
<text x="345" y="143" text-anchor="middle" font-size="11" class="t-purple">E(R/O) redox level</text>
<path d="M150 20 L185 120" fill="none" class="s-amber" stroke-width="2.5" marker-end="url(#m27a)"/>
<text x="120" y="18" font-size="12" class="t-amber">hν &gt; Eg</text>
<circle cx="190" cy="127" r="5" class="d-blue"/>
<circle cx="190" cy="198" r="5" class="s-red f-bg" stroke-width="2"/>
<path d="M183 127 H70" fill="none" class="s-blue" stroke-width="2" marker-end="url(#m27a)"/>
<text x="100" y="146" font-size="10" class="t-blue">e⁻ to back contact</text>
<path d="M196 196 L240 170" fill="none" class="s-red" stroke-width="2" marker-end="url(#m27b)"/>
<text x="248" y="185" font-size="11" class="t-red">h⁺ + R → O</text>
<text x="380" y="210" font-size="11" class="t-purple">O + e⁻ → R</text>
<text x="160" y="80" font-size="10" class="t-mute">band bending</text>
<path d="M30 60 V30 H472 V60" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="300" y="18" width="60" height="24" rx="5" class="s-acc f-bg" stroke-width="2"/>
<text x="330" y="35" text-anchor="middle" font-size="11" class="t-acc">load</text>
</svg>

<div class="cards">
<div class="card2 green"><b>Liquid-junction solar cell (LJSC): n-SC / electrolyte / metal</b>Converts solar energy into <b>electrical energy</b>. Light excites electrons from VB to CB of the SC, leaving holes. In a <i>regenerative</i> cell (slide 63) the hole oxidises R to O at the SC surface; the electron goes round the circuit and reduces O back to R at the counter electrode. No net chemical change; efficiency 13-14% (slide 49).</div>
<div class="card2 purple"><b>Photoelectrosynthesis (PES) cell</b>Converts solar energy into <b>chemical energy (fuels)</b>. The two electrode reactions are different, so products build up. Examples: photoassisted electrolysis of water (TiO₂ photoanode, Fujishima-Honda 1972; 13.3% on slide 49): photoanode 2H₂O + 4h⁺ → O₂ + 4H⁺; cathode 4H⁺ + 4e⁻ → 2H₂. Also CO₂ → CH₃OH, N₂ → NH₃.</div>
</div>

<h3>Conditions for efficient electrodes (slide 62)</h3>
<ol>
<li><b>Optimum band gap</b>: small enough to absorb much of sunlight, large enough to give the needed voltage (about 1.5-2.0 eV for water splitting, which needs at least 1.23 eV plus overpotentials).</li>
<li><b>Optimum doping level</b>: gives a space-charge layer wide enough for good spatial separation of photogenerated carriers, so high quantum efficiency.</li>
<li><b>Large absorption coefficient α</b>: light absorbed close to the surface; usually found in <b>direct band-gap</b> semiconductors.</li>
<li><b>Applied bias</b> (an external energy source) makes LJSCs more efficient by aiding charge separation.</li>
<li>(Beyond the slide) <b>Stability</b> against photocorrosion and <b>band edges</b> that straddle the redox potentials of interest.</li></ol>

<h3>Advantages of PEC cells over PV cells (slide 64)</h3>
<ul><li>Easy junction formation: simply dip the SC electrode in the electrolyte (no high-temperature diffusion).</li>
<li>In-situ water electrolysis is possible (direct fuel storage).</li>
<li>Polycrystalline and thin-film electrodes perform comparably to single crystals (cheaper).</li>
<li>Novel reaction products and photocatalysis on SC surfaces are possible.</li>
<li>Particulate (powder) systems can be used.</li></ul>

<h2>2. Dye-sensitised solar cell (DSSC, Grätzel cell)</h2>
<div class="box def"><p class="t">Idea</p><p>TiO<sub>2</sub> is cheap, non-toxic and stable, but with Eg ≈ 3.2 eV it absorbs only UV (λ &lt; 387 nm). A monolayer of <b>dye (photosensitiser)</b> adsorbed on a <b>mesoporous, nanocrystalline</b> TiO<sub>2</sub> film absorbs visible light and injects electrons into the TiO<sub>2</sub> conduction band. Light absorption (dye) and charge transport (TiO<sub>2</sub>) are done by <b>different materials</b>, unlike in Si. A DSSC is a kind of PEC cell.</p></div>

<h3>Components (slides 67-72)</h3>
<div class="tw"><table>
<tr><th>Component</th><th class="l">Material and role</th></tr>
<tr><td class="b">Transparent conducting substrate</td><td class="l">Soda-lime glass coated with FTO (SnO₂:F) or ITO (In₂O₃:Sn). Needs above 80% transparency and high conductivity; acts as substrate and current collector. ITO: transmittance above 80%, sheet resistance about 18 Ω/□; FTO: about 75% transmittance, about 8.5 Ω/□ (and more stable on heating).</td></tr>
<tr><td class="y">Working electrode (photoanode)</td><td class="l">Thin mesoporous film of wide-gap oxide: TiO₂ (most used: non-toxic, available), ZnO, SnO₂, Nb₂O₅ (n-type) or NiO (p-type); Eg about 3-3.2 eV. Huge internal surface area holds many dye molecules.</td></tr>
<tr><td class="r">Photosensitiser (dye)</td><td class="l">Absorbs light. Ru-polypyridyl complexes (N3, N719, black dye), indoline and metal-free organic dyes; natural dyes: anthocyanins (hibiscus, blackberry, pomegranate), betanin (beetroot), chlorophyll. Requirements: broad absorption over UV-vis-NIR; anchoring groups (–COOH, phosphoric acid, alkoxysilyl) to bind TiO₂; hydrophobic periphery for long-term stability; co-adsorbents like chenodeoxycholic acid (CDCA) to prevent dye aggregation; LUMO above TiO₂ CB, HOMO below the redox level.</td></tr>
<tr><td class="p">Electrolyte (redox mediator)</td><td class="l">I⁻/I₃⁻ (classic), Br⁻/Br₂, SCN⁻/(SCN)₂, Co(II)/Co(III); five parts: redox couple, solvent (acetonitrile), additives, ionic liquids, cations. Must regenerate the oxidised dye efficiently, be chemically, thermally and electrochemically stable, non-corrosive, and allow fast diffusion.</td></tr>
<tr><td class="g">Counter electrode (cathode)</td><td class="l">Catalyses I₃⁻ reduction: Pt (best), carbon/graphite (cheap), CoS, Au/graphene nanoplatelets, alloys like FeSe, CoNi₀.₂₅.</td></tr>
</table></div>
<div class="box danger"><p class="t">Slide check (slide 67)</p><p>The slide gives sheet resistance as "18 Ω/cm<sup>2</sup>" and "8.5 Ω/cm<sup>2</sup>". Sheet resistance is measured in <b>ohms per square (Ω/□ or Ω/sq)</b>: the resistance of any square piece of the film, independent of its size. Ω/cm<sup>2</sup> is not a valid unit for it.</p></div>

<h3>Working: four basic steps (slide 75) plus regeneration</h3>
<svg class="fig" viewBox="0 0 600 330" role="img" aria-label="Energy-level diagram of a DSSC: FTO and TiO2 conduction band on the left, dye ground and excited states, iodide-triiodide redox level, platinum counter electrode on the right. Arrows show light absorption, electron injection, transport through the external circuit, reduction of triiodide and regeneration of the dye">
<defs><marker id="m27c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-amber"/></marker>
<marker id="m27d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="d-green"/></marker></defs>
<text x="300" y="20" text-anchor="middle" font-size="12">energy (electron) ↑ &nbsp;&nbsp; potential vs NHE ↓</text>
<rect x="30" y="40" width="40" height="250" class="d-gray"/>
<text x="50" y="310" text-anchor="middle" font-size="11">FTO</text>
<rect x="80" y="100" width="110" height="190" class="s-amber f-amber" stroke-width="1.5"/>
<line x1="80" y1="100" x2="190" y2="100" class="s-amber" stroke-width="3"/>
<text x="135" y="94" text-anchor="middle" font-size="11" class="t-amber">TiO₂ CB (≈ −0.5 V)</text>
<text x="135" y="310" text-anchor="middle" font-size="11" class="t-amber">nano-TiO₂</text>
<line x1="220" y1="70" x2="290" y2="70" class="s-red" stroke-width="3"/>
<text x="255" y="62" text-anchor="middle" font-size="11" class="t-red">Dye* (LUMO)</text>
<line x1="220" y1="230" x2="290" y2="230" class="s-red" stroke-width="3"/>
<text x="255" y="250" text-anchor="middle" font-size="11" class="t-red">Dye (HOMO ≈ +1.0 V)</text>
<path d="M255 225 V78" fill="none" class="s-amber" stroke-width="2.5" marker-end="url(#m27c)"/>
<text x="262" y="160" font-size="11" class="t-amber">① hν</text>
<path d="M220 72 L195 100" fill="none" class="s-green" stroke-width="2.5" marker-end="url(#m27d)"/>
<text x="200" y="78" font-size="11" class="t-green">②</text>
<rect x="320" y="120" width="160" height="170" class="s-teal f-teal" stroke-width="1.5"/>
<line x1="320" y1="180" x2="480" y2="180" class="s-purple" stroke-width="3" stroke-dasharray="6 4"/>
<text x="400" y="172" text-anchor="middle" font-size="11" class="t-purple">I⁻/I₃⁻ (≈ +0.35 V)</text>
<text x="400" y="310" text-anchor="middle" font-size="11" class="t-teal">electrolyte</text>
<path d="M330 186 L292 228" fill="none" class="s-green" stroke-width="2.5" marker-end="url(#m27d)"/>
<text x="300" y="205" font-size="11" class="t-green">⑤ 3I⁻ → I₃⁻</text>
<rect x="500" y="40" width="40" height="250" class="d-gray"/>
<text x="520" y="310" text-anchor="middle" font-size="11">Pt / C CE</text>
<path d="M495 180 H485" fill="none" class="s-green" stroke-width="2.5" marker-end="url(#m27d)"/>
<text x="440" y="210" font-size="11" class="t-green">④ I₃⁻ + 2e⁻ → 3I⁻</text>
<path d="M50 40 V28 H520 V40" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m27c)"/>
<text x="400" y="45" font-size="11" class="t-amber">③ e⁻ through load</text>
<line x1="200" y1="100" x2="200" y2="180" class="s-acc" stroke-width="1.5" stroke-dasharray="3 3"/>
<text x="150" y="145" text-anchor="middle" font-size="10" class="t-acc">max Voc ≈ 0.85 V</text>
</svg>

<div class="steps">
<div class="st"><b>① Light absorption.</b> Sunlight passes through the FTO glass and TiO<sub>2</sub> and is absorbed by the dye: <b>Dye + hν → Dye*</b> (electron promoted from HOMO to LUMO).</div>
<div class="st"><b>② Electron injection.</b> The excited state (lifetime in the nanosecond range) lies <b>above</b> the TiO<sub>2</sub> conduction band, so within femto- to picoseconds the electron is injected: <b>Dye* → Dye⁺ + e⁻(TiO<sub>2</sub>)</b>. The dye is now oxidised.</div>
<div class="st"><b>③ Carrier transport and collection.</b> Electrons diffuse through the interconnected TiO<sub>2</sub> nanoparticles to the FTO (the negative plate), then through the external circuit, doing work (lighting a bulb), to the counter electrode.</div>
<div class="st"><b>④ Reduction at the counter electrode.</b> On Pt/graphite: <b>I₃⁻ + 2e⁻ → 3I⁻</b>.</div>
<div class="st"><b>⑤ Dye regeneration.</b> Iodide gives electrons back to the oxidised dye: <b>2Dye⁺ + 3I⁻ → 2Dye + I₃⁻</b> (iodide loses 2 electrons per I₃⁻). The dye is ready for the next cycle; there is no net chemical change, so the cell is regenerative.</div>
</div>
<div class="box"><p class="t">Where does the voltage come from?</p><p>The maximum open-circuit voltage is the difference between the Fermi level of electrons in TiO<sub>2</sub> (near its CB, about −0.5 V vs NHE) and the redox potential of I<sup>−</sup>/I<sub>3</sub><sup>−</sup> (about +0.35 V): about 0.85 V; real cells give 0.6-0.8 V. Note the energy cascade: injection needs LUMO above the TiO<sub>2</sub> CB; regeneration needs HOMO below the redox level.</p></div>

<h3>Building a Grätzel cell from hibiscus tea (slides 73-74; lab experiment 13)</h3>
<ol>
<li>Take two transparent conducting glass plates (FTO/ITO); identify the conducting side with a multimeter.</li>
<li>Coat one plate's conducting side with <b>TiO<sub>2</sub></b> paste (doctor-blade), sinter; coat the other with <b>graphite</b> (pencil or candle soot) as the catalyst.</li>
<li>Immerse the TiO<sub>2</sub> plate in a dye solution (about 10<sup>−4</sup> M in alcohol, or hibiscus/blackberry extract) for about 10 min; rinse and dry.</li>
<li>Sandwich the plates (offset so contacts stick out) and hold with binder clips.</li>
<li>Add a drop of iodide/triiodide electrolyte between the plates; it wicks in by capillary action.</li>
<li><b>Upper plate</b>: dye-coated TiO<sub>2</sub> = <b>anode (negative)</b>; <b>lower plate</b>: graphite-coated = <b>cathode (positive)</b>. Measure Voc and Isc in sunlight.</li></ol>

<div class="cards">
<div class="card2 green"><b>DSSC advantages (slide 76)</b>Cheap, abundant materials; simple low-temperature fabrication (no clean room); semi-transparent and colourful (building-integrated, smart windows); works well in diffuse/indoor light and at high temperature (less drop than Si); flexible substrates possible; natural dyes usable.</div>
<div class="card2 red"><b>DSSC disadvantages (slide 76)</b>Liquid electrolyte can leak or evaporate (sealing problems) and freezes at low T; I₃⁻ is corrosive to metal contacts; organic dyes degrade under UV and heat; lower efficiency (lab records about 13-15%, natural-dye cells below 1%); Ru is rare and costly.</div>
</div>

<h2>3. PV vs PEC vs DSSC (slide 77)</h2>
<div class="tw"><table>
<tr><th>Feature</th><th>Photovoltaic (PV)</th><th>Photoelectrochemical (PEC)</th><th>Dye-sensitised (DSSC)</th></tr>
<tr><td class="l">Principle</td><td>sunlight directly to electricity by PV effect in a semiconductor</td><td>light to electrical or chemical energy using photoactive SC electrode + electrolyte + counter electrode</td><td>a PEC cell using thin films with organic (natural or synthetic) or inorganic (Ru) dye as sensitiser</td></tr>
<tr><td class="l">Junction</td><td>solid p-n junction</td><td>SC / electrolyte junction</td><td>dye-sensitised SC / electrolyte</td></tr>
<tr><td class="l">Light absorber</td><td>the semiconductor</td><td>the semiconductor</td><td>the dye</td></tr>
<tr><td class="l">Transparency</td><td class="r">opaque</td><td class="g">transparent</td><td class="g">transparent</td></tr>
<tr><td class="l">Cost of power</td><td class="r">high</td><td class="g">low</td><td class="g">low</td></tr>
<tr><td class="l">Efficiency</td><td class="g">high</td><td class="y">normal</td><td class="y">normal</td></tr>
<tr><td class="l">Environmental impact</td><td class="r">high (manufacture)</td><td class="g">low</td><td class="g">low</td></tr>
</table></div>

<h2>4. Worked numericals</h2>
<div class="wex"><p class="lab">Worked example 1 (why TiO<sub>2</sub> needs a dye)</p>
<p class="q">TiO<sub>2</sub> has Eg = 3.2 eV. A hibiscus anthocyanin dye absorbs strongly at 530 nm. Find the TiO<sub>2</sub> cut-off wavelength and the photon energy the dye absorbs.</p>
<p class="sol">Solution</p>
<ol><li>TiO<sub>2</sub>: λ = 1240/3.2 = 387 nm (UV only).</li><li>Dye: E = 1240/530 = 2.34 eV (green light, so the dye looks red/purple).</li></ol>
<p class="ans">Answer: 387 nm; 2.34 eV. The dye extends absorption into the visible range where most solar energy is.</p></div>

<div class="wex"><p class="lab">Worked example 2 (DSSC efficiency)</p>
<p class="q">A DSSC under 100 mW cm<sup>−2</sup> gives Voc = 0.72 V, Jsc = 15 mA cm<sup>−2</sup>, FF = 0.70. Find η, and the power from a 25 cm<sup>2</sup> cell.</p>
<p class="sol">Solution</p>
<ol><li>Pmax per cm<sup>2</sup> = 0.70 × 0.72 × 15 = 7.56 mW cm<sup>−2</sup>.</li><li>η = 7.56/100 = 7.56%.</li><li>25 cm<sup>2</sup>: 7.56 × 25 = 189 mW.</li></ol>
<p class="ans">Answer: 7.56%; 0.189 W.</p></div>

<div class="wex"><p class="lab">Worked example 3 (natural-dye cell)</p>
<p class="q">A hibiscus DSSC gives Voc = 0.40 V, Jsc = 0.50 mA cm<sup>−2</sup>, FF = 0.50 under 100 mW cm<sup>−2</sup>. Find η.</p>
<p class="sol">Solution</p>
<ol><li>Pmax = 0.50 × 0.40 × 0.50 = 0.10 mW cm<sup>−2</sup>.</li><li>η = 0.10/100 = 0.10%.</li></ol>
<p class="ans">Answer: 0.1%, typical of classroom natural-dye cells (poor injection, aggregation, degradation).</p></div>

<div class="wex"><p class="lab">Worked example 4 (energy-level design)</p>
<p class="q">TiO<sub>2</sub> CB = −0.50 V vs NHE; I<sup>−</sup>/I<sub>3</sub><sup>−</sup> = +0.35 V; a dye has HOMO at +1.00 V and an excited-state level at −0.90 V. Check injection, regeneration and the maximum Voc.</p>
<p class="sol">Solution</p>
<ol><li>Injection: excited dye (−0.90 V) is 0.40 V more negative (higher in energy) than TiO<sub>2</sub> CB (−0.50 V): allowed, driving force 0.40 eV.</li>
<li>Regeneration: dye HOMO (+1.00 V) is 0.65 V more positive than I<sup>−</sup>/I<sub>3</sub><sup>−</sup> (+0.35 V), so iodide can reduce Dye<sup>+</sup>: allowed.</li>
<li>Max Voc ≈ 0.35 − (−0.50) = 0.85 V.</li></ol>
<p class="ans">Answer: both steps are downhill; Voc,max ≈ 0.85 V.</p></div>

<div class="wex"><p class="lab">Worked example 5 (solar-to-hydrogen in a PES cell)</p>
<p class="q">A TiO<sub>2</sub>-based water-splitting cell gives 10 mA cm<sup>−2</sup> at zero bias under 100 mW cm<sup>−2</sup>. Using STH = J × 1.23 V / P<sub>in</sub>, find the efficiency. What minimum photon energy is required thermodynamically?</p>
<p class="sol">Solution</p>
<ol><li>STH = 10 × 1.23/100 = 0.123 = 12.3%.</li><li>Minimum: 1.23 eV per electron (λ ≤ 1008 nm); in practice about 1.8-2.0 eV (λ ≤ 620-690 nm) because of overpotentials.</li></ol>
<p class="ans">Answer: 12.3%; at least 1.23 eV, practically about 1.8 eV or more.</p></div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>Saying TiO<sub>2</sub> absorbs the sunlight in a DSSC. The <b>dye</b> absorbs; TiO<sub>2</sub> transports electrons.</li>
<li>Writing that iodide is reduced at the dye. Iodide is <b>oxidised</b> to I<sub>3</sub><sup>−</sup> while regenerating the dye; I<sub>3</sub><sup>−</sup> is reduced at the counter electrode.</li>
<li>Labelling the TiO<sub>2</sub> plate as positive. It collects electrons: it is the negative electrode (anode).</li>
<li>Forgetting the transparent conducting oxide (FTO/ITO) as a component.</li>
<li>Calling a PEC water-splitting cell "regenerative". Regenerative = no net chemical change (LJSC); water splitting is photoelectrosynthesis.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">PEC cell</div><div class="bk">Photoactive semiconductor electrode in contact with an electrolyte; junction potential separates e⁻-h⁺ pairs.</div></div>
<div class="flip"><div class="fr">Two classes of PEC cells</div><div class="bk">Liquid-junction (electricity) and photoelectrosynthesis (fuels).</div></div>
<div class="flip"><div class="fr">DSSC inventor</div><div class="bk">Michael Grätzel (with O'Regan), 1991.</div></div>
<div class="flip"><div class="fr">Five DSSC components</div><div class="bk">FTO/ITO glass, mesoporous TiO₂, dye, I⁻/I₃⁻ electrolyte, Pt/graphite counter electrode.</div></div>
<div class="flip"><div class="fr">Injection step</div><div class="bk">Dye* → Dye⁺ + e⁻(TiO₂ CB).</div></div>
<div class="flip"><div class="fr">Dye regeneration</div><div class="bk">2Dye⁺ + 3I⁻ → 2Dye + I₃⁻.</div></div>
<div class="flip"><div class="fr">Counter-electrode reaction</div><div class="bk">I₃⁻ + 2e⁻ → 3I⁻.</div></div>
<div class="flip"><div class="fr">Natural dyes</div><div class="bk">Anthocyanins (hibiscus, blackberry), betanin (beetroot), chlorophyll.</div></div>
<div class="flip"><div class="fr">Anchoring groups</div><div class="bk">–COOH, phosphonic acid, alkoxysilyl.</div></div>
<div class="flip"><div class="fr">Sheet resistance unit</div><div class="bk">Ω/□ (ohm per square), not Ω/cm².</div></div>
</div>
`,
  quiz: [
    {q: 'In a DSSC, visible light is absorbed mainly by', o: ['TiO₂', 'the dye', 'the FTO glass', 'the iodide electrolyte'], a: 1, w: 'TiO₂ (3.2 eV) absorbs only UV; the sensitiser dye harvests visible light.'},
    {q: 'The electron-injection step in a DSSC is', o: ['Dye + hν → Dye*', 'Dye* → Dye⁺ + e⁻(TiO₂)', '2Dye⁺ + 3I⁻ → 2Dye + I₃⁻', 'I₃⁻ + 2e⁻ → 3I⁻'], a: 1, w: 'The excited dye passes its electron into the TiO₂ conduction band.'},
    {q: 'The oxidised dye is regenerated by', o: ['the TiO₂', 'iodide ions in the electrolyte', 'oxygen from air', 'the FTO layer'], a: 1, w: '3I⁻ donate 2 electrons, forming I₃⁻.'},
    {q: 'At the counter electrode of a DSSC', o: ['I⁻ is oxidised', 'I₃⁻ is reduced to I⁻', 'the dye is excited', 'TiO₂ is reduced'], a: 1, w: 'Pt or graphite catalyses I₃⁻ + 2e⁻ → 3I⁻.'},
    {q: 'Which is the usual transparent conducting substrate?', o: ['Nafion', 'FTO (SnO₂:F)', 'YSZ', 'LiCoO₂'], a: 1, w: 'FTO or ITO-coated soda-lime glass.'},
    {q: 'Why is TiO₂ used as a mesoporous nanocrystalline film?', o: ['to make it opaque', 'to give a huge surface area for dye adsorption', 'to lower its band gap to 1 eV', 'to conduct I₃⁻'], a: 1, w: 'More surface = more adsorbed dye = more light absorbed.'},
    {q: 'For electron injection to occur, the dye excited-state level must be', o: ['below the TiO₂ valence band', 'above (more negative than) the TiO₂ conduction band', 'equal to the I⁻/I₃⁻ level', 'below the HOMO'], a: 1, w: 'Electrons flow downhill in energy from Dye* into the TiO₂ CB.'},
    {q: 'A photoelectrosynthesis (PES) cell converts sunlight into', o: ['heat', 'electricity with no net chemical change', 'chemical fuels such as H₂', 'mechanical work'], a: 2, w: 'Slide 61: solar energy to chemical energy in the form of fuels.'},
    {q: 'A liquid-junction solar cell has the structure', o: ['p-Si/n-Si', 'n-SC / electrolyte / metal', 'metal / electrolyte / metal', 'TiO₂ / dye only'], a: 1, w: 'Slide 61: LJSC – n-SC/Electrolyte/Metal. M/Elect/M is a photogalvanic cell.'},
    {q: 'Which is NOT an advantage of PEC cells over PV cells (slide 64)?', o: ['easy junction formation by dipping', 'in-situ water electrolysis', 'polycrystalline electrodes work almost as well', 'no electrolyte is needed'], a: 3, w: 'A PEC cell always has an electrolyte.'},
    {q: 'Anchoring groups such as –COOH on a dye', o: ['make it volatile', 'bind it to the TiO₂ surface for efficient injection', 'reduce I₃⁻', 'increase its band gap'], a: 1, w: 'They chemisorb on TiO₂ and couple the dye orbitals to the TiO₂ CB.'},
    {q: 'A DSSC with Voc 0.70 V, Jsc 12 mA/cm², FF 0.65 under 100 mW/cm² has efficiency', o: ['5.5%', '8.4%', '4.6%', '0.55%'], a: 0, w: '0.65 × 0.70 × 12 = 5.46 mW/cm²; 5.5%.'},
    {q: 'In a hibiscus-tea Grätzel cell, the graphite-coated plate is', o: ['the anode (negative)', 'the cathode (positive)', 'the dye support', 'the electrolyte'], a: 1, w: 'Slide 74: lower plate graphite-coated conductor = cathode.'},
    {q: 'Spot the error: "In a DSSC, TiO₂ absorbs visible light and the dye conducts electrons to the FTO."', o: ['No error', 'Roles reversed: dye absorbs light, TiO₂ conducts electrons', 'FTO absorbs light', 'Iodide absorbs light'], a: 1, w: 'Separation of absorption (dye) and transport (TiO₂) is the key DSSC idea.'},
    {q: 'The sheet resistance of an FTO film is correctly expressed in', o: ['Ω/cm²', 'Ω·m', 'Ω/□ (ohm per square)', 'S/m'], a: 2, w: 'Slide 67 writes Ω/cm², which is not a valid unit for sheet resistance.'},
    {q: 'The maximum Voc of a TiO₂/I⁻-I₃⁻ DSSC is set by', o: ['the dye colour', 'the difference between TiO₂ Fermi level and the redox potential', 'the Pt thickness', 'the glass thickness'], a: 1, w: 'About −0.5 V to +0.35 V: roughly 0.85 V.'}
  ],
  exam: [
    {q: 'Draw a clear picture of the dye-sensitised solar cell, list its components in detail and briefly discuss the working principle. (FAT F1 Nov/Dec 2025, Q5)', m: 5, ans: String.raw`<p><b>Diagram</b>: FTO glass | mesoporous TiO₂ + adsorbed dye | I⁻/I₃⁻ electrolyte | Pt/graphite on FTO glass; external load; light enters through the TiO₂ side.</p>
<p><b>Components</b>: transparent conducting oxide (FTO/ITO, above 80% transmittance); nanocrystalline TiO₂ (Eg 3.2 eV, large area); dye (Ru-polypyridyl N719, or natural anthocyanin) with –COOH anchors; redox electrolyte I⁻/I₃⁻ in acetonitrile; counter electrode Pt or carbon.</p>
<p><b>Working</b>: Dye + hν → Dye*; Dye* → Dye⁺ + e⁻(TiO₂); electrons diffuse to FTO, pass through load; at CE: I₃⁻ + 2e⁻ → 3I⁻; regeneration 2Dye⁺ + 3I⁻ → 2Dye + I₃⁻. No net chemical change.</p>`},
    {q: 'Natural pigments such as anthocyanin or betanin can absorb visible light and transfer excited electrons to a semiconducting material, creating an electric current. Show the construction of such an electricity generation system with a detailed diagram, explaining each event with justification. (CAT-2 G1 2025-26, Q2)', m: 10, ans: String.raw`<p><b>Device</b>: dye-sensitised solar cell (Grätzel cell) with a natural dye.</p>
<p><b>Construction</b> (3): two FTO glasses; one coated with mesoporous TiO₂, sintered, soaked about 10 min in anthocyanin (hibiscus/blackberry) or betanin (beetroot) extract; the other coated with graphite or Pt; sandwiched, clipped, I⁻/I₃⁻ electrolyte added. TiO₂ plate = anode (−), graphite plate = cathode (+).</p>
<p><b>Events with justification</b> (5): (1) absorption: pigment's conjugated π-system absorbs green-yellow light (≈ 500-550 nm, 2.3-2.5 eV) that TiO₂ cannot (needs ≥ 3.2 eV); (2) injection: Dye* lies above TiO₂ CB, so e⁻ moves downhill into TiO₂ (−OH/C=O groups of anthocyanin chelate Ti⁴⁺, giving good coupling); (3) transport: e⁻ diffuse through the TiO₂ network to FTO and through the load; (4) reduction at CE: I₃⁻ + 2e⁻ → 3I⁻; (5) regeneration: 2Dye⁺ + 3I⁻ → 2Dye + I₃⁻, because the dye HOMO is below the I⁻/I₃⁻ level.</p>
<p><b>Energy diagram and comment</b> (2): Voc set by TiO₂ Fermi level minus redox potential (≈ 0.4-0.6 V for natural dyes); efficiency low (≈ 0.1-1%) due to aggregation, weak anchoring and photodegradation.</p>`},
    {q: 'A semiconductor-based photoelectrochemical device incorporates a photosensitiser to extend the semiconductor\'s light-absorption range. Design such a system with a neat diagram, explain each component, illustrate the sequence from light absorption to current generation, and critically explain how these processes enable efficient electricity production. (CAT-2 B1 2026-27, Q3)', m: 10, ans: String.raw`<p>System = DSSC (a sensitised PEC cell). Diagram and components as in the FAT F1 answer.</p>
<p>Sequence: absorption (dye, fs) → injection (fs-ps, faster than dye decay ns) → transport in TiO₂ (μs-ms) → collection at FTO → external work → I₃⁻ reduction at CE → dye regeneration by I⁻ (μs).</p>
<p>Why efficient: (1) absorption and transport are separated, so cheap wide-gap TiO₂ with impure materials still works (no need for ultra-pure Si); (2) huge mesoporous surface (≈ 1000× geometric) gives strong light harvesting with a monolayer of dye; (3) injection is much faster than relaxation, giving near-unity injection yield; (4) electrons in TiO₂ and holes (I₃⁻) in the electrolyte are in different phases, so recombination is slow; (5) energy cascade (LUMO above CB, HOMO below redox) makes each step downhill. Limits: Voc lost as driving force; electrolyte leakage; dye stability.</p>`},
    {q: 'A team is developing a low-cost translucent solar panel for smart windows, using an intense light-harvesting coloured monolayer on a semiconductor with a counter electrode and a liquid redox shuttle. Recognise the device and explain it with a diagram, mechanism, principle and applications. (CAT-2 B2 2026-27, Q2)', m: 10, ans: String.raw`<p><b>Device</b>: dye-sensitised solar cell. "Coloured monolayer" = dye; "semiconductor" = nanocrystalline TiO₂; "liquid redox shuttle" = I⁻/I₃⁻; translucent because thin TiO₂ films and TCO glass transmit light.</p>
<p><b>Principle</b>: dye sensitisation of a wide-gap semiconductor; photo-induced charge separation at the dye/TiO₂ interface; regenerative PEC cell.</p>
<p><b>Mechanism</b>: Dye + hν → Dye*; Dye* → Dye⁺ + e⁻(TiO₂); transport to FTO, load; I₃⁻ + 2e⁻ → 3I⁻ at Pt; 2Dye⁺ + 3I⁻ → 2Dye + I₃⁻.</p>
<p><b>Applications</b>: building-integrated PV (windows, facades), indoor/low-light electronics (IoT sensors, calculators), portable chargers, greenhouses, wearable flexible cells.</p>`},
    {q: 'Utilising a photosensitive organic dye, construct a renewable energy device. Discuss its advantages and disadvantages in practical applications. (FAT G1 Nov 2025, Q2)', m: 10, ans: String.raw`<p><b>Construction</b> (5): FTO glass + TiO₂ paste (doctor-blade, sinter 450 °C) → soak in 10⁻⁴ M dye in ethanol (N719 or organic indoline, or hibiscus extract) for about 10 min → counter FTO glass coated with Pt or graphite → assemble with spacer/clips → inject I⁻/I₃⁻ electrolyte → seal. Diagram with layers and load; reactions of the 5 steps.</p>
<p><b>Advantages</b> (2.5): low-cost materials, simple fabrication, semi-transparent and coloured, works in diffuse light and at higher temperatures, flexible substrates, natural dyes possible.</p>
<p><b>Disadvantages</b> (2.5): electrolyte leakage/evaporation, corrosive iodine, dye degradation under UV/heat, lower efficiency and stability than Si, Ru cost.</p>`},
    {q: 'Explain the function of each component of a dye-sensitised solar cell and how the oxidised dye is regenerated. (CAT-1 F1 Winter 2025-26, Q2b)', m: 5, ans: String.raw`<p>TCO glass (FTO/ITO): transparent window and current collector. TiO₂ film: adsorbs dye, accepts injected electrons, transports them to FTO. Dye: absorbs visible photons, injects electrons. Electrolyte (I⁻/I₃⁻): carries positive charge (holes) to the counter electrode and regenerates the dye. Counter electrode (Pt/C): catalyses I₃⁻ reduction, returns electrons from the external circuit.</p><p>Regeneration: after injection the dye is Dye⁺; iodide reduces it: 2Dye⁺ + 3I⁻ → 2Dye + I₃⁻; I₃⁻ diffuses to the CE and is reduced: I₃⁻ + 2e⁻ → 3I⁻.</p>`},
    {q: 'What is a photoelectrochemical cell? Explain liquid-junction and photoelectrosynthesis cells, the requirements for efficient electrode materials, and the advantages of PEC cells over PV cells.', m: 10, ans: String.raw`<p><b>Definition</b>: photoactive SC electrode in contact with an electrolyte; light (E &gt; Eg) creates e⁻-h⁺ pairs separated by the junction potential (band bending in the space-charge layer) to drive redox reactions.</p>
<p><b>LJSC</b> (n-SC/electrolyte/metal): converts light to electricity; regenerative redox couple; holes oxidise R → O at the SC, electrons reduce O → R at the metal; 13-14%. <b>PES cells</b>: convert light to fuels; photoassisted electrolysis of water (TiO₂ photoanode: 2H₂O + 4h⁺ → O₂ + 4H⁺; cathode 4H⁺ + 4e⁻ → 2H₂; 13.3%), CO₂ → CH₃OH, N₂ → NH₃.</p>
<p><b>Requirements</b>: optimum Eg; optimum doping for good carrier separation; large absorption coefficient (direct gap); applied bias helps; stability against photocorrosion.</p>
<p><b>Advantages over PV</b>: easy junction by dipping; in-situ water electrolysis; polycrystalline/thin-film electrodes as good as single crystals; novel products and photocatalysis; particulate systems usable.</p>`},
    {q: 'Compare PV, PEC and DSSC solar cells. A DSSC gives Voc = 0.72 V, Jsc = 15 mA cm⁻², FF = 0.70 under 100 mW cm⁻². Calculate its efficiency.', m: 5, ans: String.raw`<p>Comparison (slide 77): principle (p-n junction / SC-electrolyte junction / dye-sensitised SC-electrolyte); absorber (SC / SC / dye); transparency (opaque / transparent / transparent); cost (high / low / low); efficiency (high / normal / normal); environmental impact (high / low / low).</p><p>η = FF × Voc × Jsc / Pin = 0.70 × 0.72 × 15 / 100 = 7.56/100 = <b>7.56%</b>.</p>`}
  ]
});
