/* BACHY105 Applied Chemistry - Module 3: Functional materials */

COURSE.lessons.push({
  id: 'm3-1',
  mod: 3,
  title: 'Electrical materials: Ohm\'s law, resistivity and band theory',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Every electrical material is judged by one number, its resistivity. This lesson explains where that number comes from (Ohm's law, carriers, energy bands) and uses it to sort solids into metals, semiconductors, insulators and superconductors.</p>

<h2>1. Ohm's law, from the circuit to the material</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Resistance $R$:</b> opposition of a particular sample to current, $R = V/I$ (ohm, $\Omega$). Depends on size and shape.</li>
<li><b>Resistivity $\rho$:</b> resistance of a sample of unit length and unit cross-section ($\Omega$ m). A property of the material only (at a given temperature).</li>
<li><b>Conductivity $\sigma$:</b> reciprocal of resistivity, $\sigma = 1/\rho$ (S m$^{-1}$).</li>
<li><b>Mobility $\mu$:</b> drift velocity gained per unit electric field, $\mu = v_d/E$ (m$^2$ V$^{-1}$ s$^{-1}$).</li></ul></div>

<p>In a circuit, the current $I$ through a conductor is proportional to the voltage $V$ across it: $V = IR$. The resistance $R$ depends on the <b>shape</b> of the sample (long thin wires resist more) and on the <b>material</b>. Pull the shape out and what is left is the material property, the <b>resistivity</b> $\rho$.</p>
<div class="box formula"><p class="t">Key formulas</p>
$$V = IR \qquad R = \frac{\rho L}{A} \qquad \sigma = \frac{1}{\rho}$$
<p>Units: $\rho$ in $\Omega\,\text{m}$, conductivity $\sigma$ in $\text{S m}^{-1}$ ($\Omega^{-1}\text{m}^{-1}$). $L$ = length (m), $A$ = cross-sectional area (m$^2$).</p>
$$\text{Microscopic Ohm's law: } J = \sigma E \qquad J = \frac{I}{A},\; E = \frac{V}{L}$$
$$\sigma = n e \mu \quad (\text{one type of carrier}), \qquad \mu = \frac{v_d}{E}$$
<p>$n$ = number of charge carriers per m$^3$, $e = 1.602\times10^{-19}$ C, $\mu$ = mobility (m$^2$ V$^{-1}$ s$^{-1}$), $v_d$ = drift velocity.</p>
</div>
<p>The last formula is the chemist's view: a material conducts well if it has <b>many carriers</b> ($n$) that <b>move easily</b> ($\mu$). Copper has about $8.5\times10^{28}$ free electrons per m$^3$; pure silicon at room temperature has only about $1.5\times10^{16}$. That factor of $10^{12}$ is why copper wires and silicon chips behave so differently.</p>

<h3>Effect of temperature</h3>
<ul>
<li><b>Metals:</b> $n$ is fixed; heating makes the lattice vibrate more, electrons scatter more, $\mu$ falls, so $\rho$ <b>rises</b>: $\rho_T = \rho_0[1 + \alpha(T - T_0)]$ (Cu: $\alpha \approx 0.00393\ \text{K}^{-1}$).</li>
<li><b>Semiconductors and insulators:</b> heating promotes more electrons across the band gap, $n$ rises steeply, so $\rho$ <b>falls</b> (negative temperature coefficient).</li>
<li><b>Superconductors:</b> $\rho$ drops abruptly to zero below a critical temperature $T_c$.</li>
</ul>

<h3>Resistivity against temperature for the four classes</h3>
<svg viewBox="0 0 600 270" class="fig" role="img" aria-label="Resistivity versus temperature for a metal, a semiconductor and a superconductor">
<line x1="60" y1="230" x2="570" y2="230" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="230" x2="60" y2="25" stroke="currentColor" stroke-width="1.5"/>
<polygon points="570,225 580,230 570,235" fill="currentColor"/><polygon points="55,25 60,15 65,25" fill="currentColor"/>
<text x="575" y="250" text-anchor="end" font-size="12" class="t-mute">temperature T</text>
<text x="68" y="20" font-size="12" class="t-mute">resistivity ρ</text>
<path d="M70,40 C140,150 260,195 560,205" fill="none" class="s-amber" stroke-width="3"/>
<text x="150" y="60" font-size="12" class="t-amber">semiconductor: ρ falls (more carriers)</text>
<path d="M235,170 L560,95" fill="none" class="s-blue" stroke-width="3"/>
<text x="395" y="105" font-size="12" class="t-blue" text-anchor="end">metal: ρ rises (more scattering)</text>
<path d="M70,229 L200,229 L200,178 L235,170" fill="none" class="s-purple" stroke-width="3"/>
<line x1="200" y1="150" x2="200" y2="230" class="s-gray" stroke-width="1" stroke-dasharray="4 3"/>
<text x="200" y="246" text-anchor="middle" font-size="12" class="t-purple">Tc</text>
<text x="75" y="220" font-size="12" class="t-purple">superconductor: ρ = 0 below Tc</text>
<text x="560" y="88" text-anchor="end" font-size="11" class="t-mute">normal-metal branch continues above Tc</text>
</svg>
<p>The amber curve is the important exam sketch for semiconductors and insulators (negative temperature coefficient); the blue line is a normal metal (positive coefficient); the purple curve is a superconductor: it behaves like a metal above $T_c$ and drops vertically to zero at $T_c$.</p>
<h2>2. Classification by resistivity</h2>
<svg viewBox="0 0 600 150" class="fig" role="img" aria-label="Resistivity scale on a logarithmic axis from ten to the minus eight to ten to the sixteen ohm metre">
<rect x="60" y="50" width="42" height="26" rx="3" class="s-green f-green" stroke-width="2"/>
<rect x="122" y="50" width="230" height="26" rx="3" class="s-amber f-amber" stroke-width="2"/>
<rect x="435" y="50" width="125" height="26" rx="3" class="s-red f-red" stroke-width="2"/>
<text x="81" y="42" text-anchor="middle" font-size="12" class="t-green">metals</text>
<text x="237" y="42" text-anchor="middle" font-size="12" class="t-amber">semiconductors</text>
<text x="497" y="42" text-anchor="middle" font-size="12" class="t-red">insulators</text>
<circle cx="30" cy="63" r="7" class="d-purple"/>
<text x="30" y="42" text-anchor="middle" font-size="12" class="t-purple">0</text>
<text x="28" y="126" text-anchor="middle" font-size="11" class="t-purple">super-</text>
<text x="28" y="139" text-anchor="middle" font-size="11" class="t-purple">conductor</text>
<line x1="60" y1="85" x2="560" y2="85" stroke="currentColor" stroke-width="1"/>
<line x1="60" y1="81" x2="60" y2="89" stroke="currentColor"/><line x1="185" y1="81" x2="185" y2="89" stroke="currentColor"/><line x1="310" y1="81" x2="310" y2="89" stroke="currentColor"/><line x1="435" y1="81" x2="435" y2="89" stroke="currentColor"/><line x1="560" y1="81" x2="560" y2="89" stroke="currentColor"/>
<text x="60" y="102" text-anchor="middle" font-size="11" fill="currentColor">10^-8</text>
<text x="185" y="102" text-anchor="middle" font-size="11" fill="currentColor">10^-2</text>
<text x="310" y="102" text-anchor="middle" font-size="11" fill="currentColor">10^4</text>
<text x="435" y="102" text-anchor="middle" font-size="11" fill="currentColor">10^10</text>
<text x="560" y="102" text-anchor="middle" font-size="11" fill="currentColor">10^16</text>
<circle cx="65" cy="63" r="3" class="d-blue"/><text x="70" y="128" font-size="11" class="t-blue">Cu</text>
<line x1="65" y1="66" x2="70" y2="118" class="s-blue" stroke-width="1"/>
<circle cx="220" cy="63" r="3" class="d-blue"/><text x="220" y="128" text-anchor="middle" font-size="11" class="t-blue">Ge (pure)</text>
<circle cx="297" cy="63" r="3" class="d-blue"/><text x="297" y="128" text-anchor="middle" font-size="11" class="t-blue">Si (pure)</text>
<circle cx="476" cy="63" r="3" class="d-blue"/><text x="476" y="128" text-anchor="middle" font-size="11" class="t-blue">glass</text>
<text x="310" y="145" text-anchor="middle" font-size="11" class="t-mute">resistivity in ohm metre, log scale: each tick is a factor of one million</text>
</svg>
<div class="cards"><div class="card2 green"><b>Conductor</b>$\rho \approx 10^{-8}$ $\Omega$ m, bands overlap, $\rho$ rises with T. Cu, Al, Ag.</div><div class="card2 amber"><b>Semiconductor</b>small gap (0.5 to 3 eV), $\rho$ falls with T, tunable by doping. Si, Ge, GaAs.</div><div class="card2 red"><b>Insulator</b>gap above about 4 eV, $\rho \gt 10^{10}$ $\Omega$ m. Glass, mica, PVC, porcelain.</div><div class="card2 purple"><b>Superconductor</b>$\rho = 0$ below $T_c$, expels magnetic field. Hg, Nb, YBCO.</div></div>

<div class="tw"><table>
<tr><th>Class</th><th>Typical $\rho$ ($\Omega$ m)</th><th>Band gap $E_g$</th><th>Examples</th><th>$\rho$ vs $T$</th></tr>
<tr><td>Metal (conductor)</td><td>$10^{-8}$ to $10^{-6}$</td><td>none (bands overlap)</td><td>Cu $1.72\times10^{-8}$, Al $2.82\times10^{-8}$, Ag $1.6\times10^{-8}$</td><td>increases</td></tr>
<tr><td>Semiconductor</td><td>$10^{-5}$ to $10^{6}$</td><td>about 0.5 to 3 eV</td><td>Si (1.12 eV), Ge (0.66 eV), GaAs (1.42 eV)</td><td>decreases</td></tr>
<tr><td>Insulator</td><td>$10^{10}$ and above</td><td>above about 4 eV</td><td>diamond (5.5 eV), glass, mica, PVC, porcelain</td><td>decreases (stays huge)</td></tr>
<tr><td>Superconductor</td><td>exactly 0 below $T_c$</td><td>small superconducting gap (meV)</td><td>Hg, Nb, NbTi, YBCO</td><td>sudden drop to 0</td></tr>
</table></div>

<h2>3. Why the classes differ: band theory</h2>
<p>An isolated atom has sharp energy levels. Bring $N$ atoms together in a solid and each level splits into $N$ very closely spaced levels, which behave as a continuous <b>band</b>. Two bands matter:</p>
<ul>
<li><b>Valence band (VB):</b> the highest band that is filled with electrons at 0 K (the bonding electrons).</li>
<li><b>Conduction band (CB):</b> the next band up, empty at 0 K. Electrons here are free to move and carry current.</li>
<li><b>Forbidden gap $E_g$:</b> the energy range between them with no allowed states.</li>
</ul>

<ul>
<li><b>Metal:</b> VB and CB overlap (or the band is only half filled). Empty states are available right next to filled ones, so even a tiny field moves electrons.</li>
<li><b>Semiconductor:</b> a small gap. At room temperature thermal energy ($kT \approx 0.026$ eV) promotes a few electrons, leaving <b>holes</b> in the VB. Both carry current.</li>
<li><b>Insulator:</b> a large gap. Practically no electron is promoted, so $\rho$ is enormous. Insulators are used where we want to stop current: cable sheaths, PCB boards, capacitor dielectrics, porcelain line insulators.</li>
</ul>
<div class="box"><p class="t">Insulators in one line</p><p>Large $E_g$ (over about 4 eV), $\rho \gt 10^{10}\ \Omega$ m, they polarise in a field (dielectrics, characterised by dielectric constant $\varepsilon_r$) and fail only above their <b>dielectric breakdown</b> field. Good insulators also need high mechanical and thermal stability.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Find the resistance of a copper wire 10 m long and 1 mm in diameter. $\rho_{\text{Cu}} = 1.72\times10^{-8}\ \Omega$ m.</p>
<p class="sol">Solution</p>
<ol><li>Radius $r = 0.5$ mm $= 0.5\times10^{-3}$ m.</li>
<li>$A = \pi r^2 = \pi(0.5\times10^{-3})^2 = 7.854\times10^{-7}\ \text{m}^2$.</li>
<li>$R = \rho L / A = (1.72\times10^{-8})(10)/(7.854\times10^{-7})$.</li></ol>
<p class="ans">Answer: $R = 0.219\ \Omega$</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A wire of length 2 m and cross-section 0.5 mm$^2$ has a resistance of 0.08 $\Omega$. Find its resistivity and conductivity.</p>
<p class="sol">Solution</p>
<ol><li>$A = 0.5\ \text{mm}^2 = 0.5\times10^{-6}\ \text{m}^2$ (1 mm$^2$ = $10^{-6}$ m$^2$).</li>
<li>$\rho = RA/L = (0.08)(0.5\times10^{-6})/2 = 2.0\times10^{-8}\ \Omega$ m.</li>
<li>$\sigma = 1/\rho = 5.0\times10^{7}\ \text{S m}^{-1}$. The value is close to copper's, so the wire is a good metallic conductor.</li></ol>
<p class="ans">Answer: $\rho = 2.0\times10^{-8}\ \Omega$ m, $\sigma = 5.0\times10^{7}$ S m$^{-1}$</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">The copper wire of example 1 ($0.219\ \Omega$ at 20 °C) heats up to 80 °C. Find its new resistance. $\alpha = 0.00393\ \text{K}^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta T = 80 - 20 = 60$ K.</li>
<li>$R_{80} = R_{20}[1 + \alpha\Delta T] = 0.219(1 + 0.00393\times60) = 0.219\times1.2358$.</li></ol>
<p class="ans">Answer: $R_{80} \approx 0.271\ \Omega$ (about 24 % higher, which is why hot cables waste more power).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A current of 2 A flows in the same 1 mm diameter copper wire. Find the current density and the electric field inside the wire.</p>
<p class="sol">Solution</p>
<ol><li>$J = I/A = 2/(7.854\times10^{-7}) = 2.55\times10^{6}\ \text{A m}^{-2}$.</li>
<li>$E = J/\sigma = \rho J = (1.72\times10^{-8})(2.55\times10^{6}) = 0.0438\ \text{V m}^{-1}$.</li></ol>
<p class="ans">Answer: $J = 2.55\times10^{6}$ A m$^{-2}$, $E = 0.044$ V m$^{-1}$</p></div>

<h3>An aluminium cable, step by step (click through)</h3>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">An aluminium cable is 50 m long with diameter 2.5 mm and carries 10 A. $\rho_{\text{Al}} = 2.82\times10^{-8}\ \Omega$ m at 20 °C, $\alpha = 0.00429\ \text{K}^{-1}$. Find (a) its resistance, (b) the power wasted at 20 °C, (c) the resistance and power wasted if the cable runs at 60 °C.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Radius $r = 1.25$ mm $= 1.25\times10^{-3}$ m; $A = \pi r^2 = 4.909\times10^{-6}$ m$^2$.</div>
<div class="st">Step 2. $R = \rho L/A = (2.82\times10^{-8})(50)/(4.909\times10^{-6}) = 0.287\ \Omega$.</div>
<div class="st">Step 3. Power wasted $P = I^2R = 10^2\times0.287 = 28.7$ W (heat in the cable).</div>
<div class="st">Step 4. At 60 °C: $\Delta T = 40$ K, $R_{60} = 0.287(1 + 0.00429\times40) = 0.287\times1.1716 = 0.337\ \Omega$.</div>
<div class="st">Step 5. $P_{60} = 100\times0.337 = 33.7$ W: a hot cable wastes about 17 % more power, which heats it further. This is why cable ratings fall in hot weather.</div>
</div>
<p class="ans">Answer: (a) 0.287 $\Omega$; (b) 28.7 W; (c) 0.337 $\Omega$ and 33.7 W</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Using $\sigma = ne\mu$, find the electron mobility in copper ($n = 8.5\times10^{28}$ m$^{-3}$, $\rho = 1.72\times10^{-8}\ \Omega$ m) and the drift velocity when 2 A flows in a 1 mm diameter wire.</p>
<p class="sol">Solution</p>
<ol><li>$\mu = \dfrac{1}{\rho n e} = \dfrac{1}{(1.72\times10^{-8})(8.5\times10^{28})(1.602\times10^{-19})} = 4.27\times10^{-3}$ m$^2$ V$^{-1}$ s$^{-1}$.</li>
<li>$I = nAev_d \Rightarrow v_d = \dfrac{I}{nAe} = \dfrac{2}{(8.5\times10^{28})(7.854\times10^{-7})(1.602\times10^{-19})}$.</li>
<li>$v_d = 1.87\times10^{-4}$ m s$^{-1}$, about 0.19 mm per second.</li></ol>
<p class="ans">Answer: $\mu \approx 4.3\times10^{-3}$ m$^2$ V$^{-1}$ s$^{-1}$ (30 times lower than in Si), $v_d \approx 0.19$ mm s$^{-1}$. Copper conducts well because $n$ is huge, not because electrons are fast.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: wire B has twice the length and half the diameter of wire A (same metal). Find $R_B/R_A$.</button><div hidden><p>$R \propto L/d^2$: $R_B/R_A = 2/(1/2)^2 = 2\times4 = 8$.</p></div></div>
<h2>4. Factors affecting resistivity (as on your class slides)</h2>
<ol>
<li><b>Nature of the material:</b> Ag &lt; Cu &lt; Al &lt; Fe &lt; Si &lt; glass &lt; rubber in resistivity.</li>
<li><b>Temperature:</b> metals: $\rho$ rises with $T$ (positive temperature coefficient, $R_T = R_0(1 + \alpha\Delta T)$); semiconductors and insulators: $\rho$ falls with $T$ (negative coefficient).</li>
<li><b>Impurities / alloying:</b> in metals any impurity, even one of lower resistivity, distorts the lattice and scatters electrons, so $\rho$ rises (brass &gt; pure Cu). In semiconductors impurities are added on purpose (doping): P or B lowers the resistivity of Si drastically.</li>
<li><b>Mechanical stress, cold working, age hardening:</b> these create dislocations and strain that scatter electrons and raise $\rho$; annealing removes them.</li>
</ol>

<h3>Effect of each factor at a glance</h3>
<div class="tw"><table>
<tr><th>Change</th><th>Metal (Cu)</th><th>Semiconductor (Si)</th><th>Why</th></tr>
<tr><td class="l">Raise temperature</td><td class="r">$\rho$ rises</td><td class="g">$\rho$ falls</td><td class="l">metal: more phonon scattering; Si: many more carriers</td></tr>
<tr><td class="l">Add impurity</td><td class="r">$\rho$ rises (alloy scattering)</td><td class="g">$\rho$ falls sharply (doping)</td><td class="l">metal already has $10^{28}$ carriers; Si gains carriers</td></tr>
<tr><td class="l">Cold work (drawing)</td><td class="r">$\rho$ rises slightly</td><td class="y">little use</td><td class="l">dislocations scatter electrons</td></tr>
<tr><td class="l">Anneal</td><td class="g">$\rho$ falls</td><td class="y">used to activate dopants</td><td class="l">defects removed</td></tr>
<tr><td class="l">Double the length</td><td class="b">$R$ doubles, $\rho$ unchanged</td><td class="b">$R$ doubles, $\rho$ unchanged</td><td class="l">$\rho$ is a material property</td></tr>
</table></div>
<div class="reveal"><button type="button" class="btn">Try it first: a copper wire has R = 5.0 $\Omega$ at 20 °C. Find R at 100 °C ($\alpha$ = 0.00393 K$^{-1}$).</button><div hidden><p>$R_{100} = 5.0[1 + 0.00393\times80] = 5.0\times1.3144 = 6.57\ \Omega$. A 31 % rise for an 80 K change.</p></div></div>
<h2>5. Metals as conductors: copper and aluminium</h2>
<div class="tw"><table>
<tr><th>Metal (slide table)</th><th>$\rho$ ($\mu\Omega$ cm)</th><th>Temp. coefficient (per °C)</th></tr>
<tr><td>Silver</td><td>1.58</td><td>0.0038</td></tr>
<tr><td>Copper</td><td>1.68</td><td>0.00386</td></tr>
<tr><td>Gold</td><td>2.21</td><td>0.0034</td></tr>
<tr><td>Aluminium</td><td>2.65</td><td>0.00429</td></tr>
</table></div>
<p>1 $\mu\Omega$ cm = $10^{-8}\ \Omega$ m, so Cu has $\rho = 1.68\times10^{-8}\ \Omega$ m.</p>
<p><b>Required properties of a conductor material:</b> lowest possible resistivity, smallest temperature coefficient, high melting point, high mechanical strength, high ductility (drawn into wire), corrosion resistance, solderability, durability and flexibility, low cost.</p>
<p><b>Copper</b> ([Ar]3d$^{10}$4s$^1$): one free electron per atom from overlapping 4s/3d bands, no band gap; second only to silver in conductivity; melting point 1085 °C, density 8.96 g cm$^{-3}$; good thermal conductor, ductile, solderable.</p>
<div class="tw"><table>
<tr><th>Property</th><th>Hard-drawn Cu</th><th>Annealed Cu</th></tr>
<tr><td>Made by</td><td>cold drawing, no heating</td><td>heating then slow cooling of drawn Cu</td></tr>
<tr><td>Microstructure</td><td>many dislocations, internal stress</td><td>dislocations removed, relaxed grains</td></tr>
<tr><td>Strength / hardness</td><td>higher</td><td>lower (soft)</td></tr>
<tr><td>Ductility</td><td>lower</td><td>higher (bends easily)</td></tr>
<tr><td>Conductivity</td><td>slightly lower (defect scattering)</td><td>higher</td></tr>
<tr><td>Uses</td><td>overhead lines, bus bars, where strength matters</td><td>house wiring, cables, windings of motors and transformers, flexible wires</td></tr>
</table></div>
<p><b>Aluminium</b> ([Ne]3s$^2$3p$^1$, three valence electrons, overlapping bands): $\rho = 2.65$ to $2.7\times10^{-8}\ \Omega$ m, about 61 to 63 % of copper's conductivity, but density only 2.70 g cm$^{-3}$; cheap, most abundant metal in the crust; a thin Al$_2$O$_3$ film protects it outdoors. Because it is weak, overhead lines use <b>ACSR (Aluminium Conductor Steel Reinforced)</b>: a steel core for strength wrapped in aluminium strands for conduction. Uses: overhead transmission lines, substation bus bars, power cables where weight matters.</p>
<p><b>Insulators</b> (slides): filled VB, empty CB, $E_g$ above about 5 eV (diamond 5.5 eV, glass about 9 eV, PVC and rubber higher); $\rho = 10^8$ to $10^{16}\ \Omega$ m; negative temperature coefficient; good dielectrics. Materials: rubber, glass, mica, porcelain, alumina, SiO$_2$, PVC, Bakelite, oil-impregnated paper. Uses: wire coatings, porcelain/glass insulators on pylons, transformer and capacitor dielectrics, PCB substrates (epoxy-glass), SF$_6$ gas in high-voltage switchgear.</p>

<div class="wex"><p class="lab">Worked example 7 (from your class slides)
<svg viewBox="0 0 600 290" class="fig" role="img" aria-label="Coloured band diagrams of a metal, a semiconductor and an insulator">
<line x1="18" y1="235" x2="18" y2="30" stroke="currentColor" stroke-width="1.5"/>
<polygon points="18,22 13,32 23,32" fill="currentColor"/>
<text x="26" y="30" font-size="12" class="t-mute">energy</text>
<rect x="40" y="45" width="160" height="85" rx="4" class="s-blue f-blue" stroke-width="2"/>
<rect x="40" y="110" width="160" height="95" rx="4" class="s-green f-green" stroke-width="2" fill-opacity="0.8"/>
<text x="120" y="70" text-anchor="middle" font-size="12" class="t-blue">conduction band</text>
<text x="120" y="170" text-anchor="middle" font-size="12" class="t-green">valence band</text>
<text x="120" y="124" text-anchor="middle" font-size="11" class="t-purple">overlap, no gap</text>
<circle cx="70" cy="100" r="4" class="d-blue"/><circle cx="100" cy="92" r="4" class="d-blue"/><circle cx="135" cy="98" r="4" class="d-blue"/><circle cx="170" cy="90" r="4" class="d-blue"/>
<text x="120" y="228" text-anchor="middle" font-size="14" class="t-blue">Metal</text>
<text x="120" y="246" text-anchor="middle" font-size="11" class="t-mute">Eg = 0</text>
<text x="120" y="262" text-anchor="middle" font-size="11" class="t-mute">always free electrons</text>
<rect x="225" y="55" width="160" height="55" rx="4" class="s-blue f-blue" stroke-width="2"/>
<rect x="225" y="150" width="160" height="55" rx="4" class="s-green f-green" stroke-width="2"/>
<text x="305" y="80" text-anchor="middle" font-size="12" class="t-blue">conduction band</text>
<text x="305" y="190" text-anchor="middle" font-size="12" class="t-green">valence band</text>
<circle cx="255" cy="100" r="4" class="d-blue"/><circle cx="330" cy="100" r="4" class="d-blue"/>
<circle cx="255" cy="158" r="4" class="s-green f-bg" stroke-width="2"/><circle cx="330" cy="158" r="4" class="s-green f-bg" stroke-width="2"/>
<line x1="280" y1="148" x2="280" y2="116" class="s-amber" stroke-width="2"/>
<polygon points="280,110 275,119 285,119" class="d-amber"/>
<text x="345" y="134" text-anchor="middle" font-size="11" class="t-red">Eg about 1 eV</text>
<text x="305" y="228" text-anchor="middle" font-size="14" class="t-amber">Semiconductor</text>
<text x="305" y="246" text-anchor="middle" font-size="11" class="t-mute">Si 1.12 eV, Ge 0.66 eV</text>
<text x="305" y="262" text-anchor="middle" font-size="11" class="t-mute">few electrons and holes</text>
<rect x="410" y="35" width="160" height="45" rx="4" class="s-blue f-blue" stroke-width="2"/>
<rect x="410" y="165" width="160" height="40" rx="4" class="s-green f-green" stroke-width="2"/>
<text x="490" y="62" text-anchor="middle" font-size="12" class="t-blue">conduction band (empty)</text>
<text x="490" y="190" text-anchor="middle" font-size="12" class="t-green">valence band (full)</text>
<line x1="490" y1="88" x2="490" y2="157" class="s-red" stroke-width="2"/>
<polygon points="490,82 485,91 495,91" class="d-red"/><polygon points="490,163 485,154 495,154" class="d-red"/>
<text x="530" y="126" text-anchor="middle" font-size="11" class="t-red">Eg above 4 eV</text>
<text x="490" y="228" text-anchor="middle" font-size="14" class="t-red">Insulator</text>
<text x="490" y="246" text-anchor="middle" font-size="11" class="t-mute">diamond 5.5 eV, glass about 9 eV</text>
<text x="490" y="262" text-anchor="middle" font-size="11" class="t-mute">no free carriers at 300 K</text>
<text x="300" y="284" text-anchor="middle" font-size="11" class="t-mute">blue = empty band (conduction), green = filled band (valence), red/amber arrow = forbidden gap</text>
</svg></p>
<p class="q">The slides claim an aluminium conductor gives the same conductance as copper "at about half the weight". Check this for two wires of equal length and equal resistance. ($\rho_{\text{Cu}} = 1.68$, $\rho_{\text{Al}} = 2.65\ \mu\Omega$ cm; densities 8.96 and 2.70 g cm$^{-3}$)</p>
<p class="sol">Solution</p>
<ol><li>Equal $R = \rho l/A$ and equal $l$ require $A_{\text{Al}}/A_{\text{Cu}} = \rho_{\text{Al}}/\rho_{\text{Cu}} = 2.65/1.68 = 1.577$.</li>
<li>Mass = density $\times$ volume = density $\times A l$, so $m_{\text{Al}}/m_{\text{Cu}} = 1.577\times2.70/8.96 = 0.475$.</li>
<li>Conductivity ratio $\sigma_{\text{Al}}/\sigma_{\text{Cu}} = 1.68/2.65 = 0.634$ (63 %; the slide's 61 % uses the commercial grade).</li></ol>
<p class="ans">Answer: the Al wire is about 1.6 times thicker but only about 0.48 times the mass: "half the weight" is right</p></div>

<div class="box danger"><p class="t">Slide check</p>
<ul>
<li>One slide lists the required property as "highest possible conductivity (ideally zero)". It is the <b>resistivity</b> that should ideally be zero.</li>
<li>The comparison table gives semiconductor resistivity as "10$^0$ to 10$^2\ \Omega$ m" while another slide gives $10^{-5}$ to $10^{6}\ \Omega$ m; real semiconductors span the wide range (doped Si $10^{-5}$, intrinsic Si about $2\times10^{3}\ \Omega$ m). One copy of the table also writes the semiconductor gap as "$E_G$ &gt; 5 eV"; it should be small (about 0.7 to 1.5 eV, i.e. &lt; 3 eV).</li>
<li>The other deck's "insulator band gap 15 eV" is just an illustration; typical values are 5 to 10 eV.</li>
</ul></div>


<div class="box tip"><p class="t">Exam tip</p>
<ul><li>For "classify solids using band theory" (10 marks): draw the three band diagrams side by side (3 marks), state $E_g$ and $\rho$ ranges with two examples each (3 marks), explain the temperature dependence (2 marks) and add superconductors as a fourth class (2 marks).</li>
<li>Always write the unit with every number; $\Omega$ m for $\rho$, S m$^{-1}$ for $\sigma$.</li>
<li>Thermal energy at room temperature is only $kT \approx 0.026$ eV. That single number explains why Si (1.12 eV) conducts a little and diamond (5.5 eV) does not.</li></ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using the diameter in $\pi r^2$. Halve it first.</li>
<li>Forgetting unit conversions: 1 mm$^2$ = $10^{-6}$ m$^2$, 1 cm$^2$ = $10^{-4}$ m$^2$, and 1 $\Omega$ cm = $10^{-2}\ \Omega$ m.</li>
<li>Saying "resistivity changes with length". Resistance does; resistivity is a material property.</li>
<li>Saying semiconductors and metals both get worse when heated. Only metals do; semiconductors conduct better.</li>
<li>Writing that insulators have "no electrons". They have plenty, all locked in a full valence band.</li>
</ul></div>

<details class="ans"><summary>Try yourself: an aluminium wire 100 m long, 2 mm diameter, $\rho = 2.82\times10^{-8}\ \Omega$ m. Find R.</summary>
<p>$A = \pi(1\times10^{-3})^2 = 3.14\times10^{-6}$ m$^2$; $R = 2.82\times10^{-8}\times100/3.14\times10^{-6} = 0.898\ \Omega$.</p></details>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$R = ?$ in terms of $\rho$</div><div class="bk">$R = \rho L/A$; $\rho$ in $\Omega$ m.</div></div>
<div class="flip"><div class="fr">Microscopic Ohm's law</div><div class="bk">$J = \sigma E$, with $\sigma = ne\mu$.</div></div>
<div class="flip"><div class="fr">Band gap of a metal</div><div class="bk">Zero: valence and conduction bands overlap.</div></div>
<div class="flip"><div class="fr">Band gaps of Si, Ge, diamond</div><div class="bk">1.12 eV, 0.66 eV, 5.5 eV.</div></div>
<div class="flip"><div class="fr">Metal heated: $\rho$?</div><div class="bk">Rises: $\rho_T = \rho_0[1 + \alpha(T - T_0)]$, more phonon scattering.</div></div>
<div class="flip"><div class="fr">Semiconductor heated: $\rho$?</div><div class="bk">Falls: more electrons cross the gap (negative temperature coefficient).</div></div>
<div class="flip"><div class="fr">Hard-drawn vs annealed Cu</div><div class="bk">Hard-drawn: stronger, slightly higher $\rho$ (overhead lines). Annealed: ductile, lower $\rho$ (house wiring, windings).</div></div>
<div class="flip"><div class="fr">ACSR</div><div class="bk">Aluminium Conductor Steel Reinforced: Al strands conduct, steel core gives strength.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`The SI unit of resistivity is`, o: ['$\\Omega$', '$\\Omega$ m', '$\\Omega$ m$^{-1}$', 'S m$^{-1}$'], a: 1, w: String.raw`$\rho = RA/L$ has units $\Omega\cdot\text{m}^2/\text{m} = \Omega$ m.`},
    {q: 'When a metal is heated, its resistivity', o: ['decreases because more electrons are freed', 'increases because lattice vibrations scatter electrons', 'stays constant', 'becomes zero'], a: 1, w: 'The carrier number in a metal is fixed; extra lattice vibration lowers mobility, so resistivity rises.'},
    {q: 'In a semiconductor at 0 K the conduction band is', o: ['completely full', 'half full', 'completely empty', 'overlapping the valence band'], a: 2, w: 'At 0 K no thermal energy is available to promote electrons across the gap.'},
    {q: 'Which material has the largest band gap?', o: ['Germanium', 'Silicon', 'Copper', 'Diamond'], a: 3, w: 'Diamond has about 5.5 eV, which makes it an insulator.'},
    {q: String.raw`Doubling the length and doubling the diameter of a wire changes its resistance by a factor of`, o: ['1', '2', '1/2', '1/4'], a: 2, w: String.raw`$R \propto L/d^2$: $2/4 = 1/2$.`},
    {q: String.raw`Microscopic Ohm's law is`, o: ['$V = IR$', '$J = \\sigma E$', '$P = I^2R$', '$\\sigma = \\rho/A$'], a: 1, w: 'Current density equals conductivity times electric field.'},
    {q: 'Hard-drawn copper is preferred over annealed copper for overhead lines because it', o: ['conducts better', 'has higher tensile strength', 'is softer', 'is cheaper to solder'], a: 1, w: 'Cold working raises strength at the cost of slightly lower conductivity; annealed Cu is used for house wiring.'},
    {q: 'ACSR conductors consist of', o: ['copper strands around an aluminium core', 'aluminium strands around a steel core', 'steel strands around a copper core', 'aluminium coated with PVC'], a: 1, w: 'Steel gives strength; aluminium carries the current.'},
    {q: 'Which metal has the lowest resistivity at room temperature?', o: ['Copper', 'Silver', 'Gold', 'Aluminium'], a: 1, w: 'Ag 1.58, Cu 1.68, Au 2.21, Al 2.65 micro-ohm cm (slide table). Copper is used because silver is far too costly.'},
    {q: String.raw`A copper wire has $R = 5.0\ \Omega$ at 20 °C ($\alpha = 0.00393$ K$^{-1}$). At 100 °C its resistance is about`, o: [String.raw`$5.0\ \Omega$`, String.raw`$5.4\ \Omega$`, String.raw`$6.6\ \Omega$`, String.raw`$3.4\ \Omega$`], a: 2, w: String.raw`$R = 5.0(1 + 0.00393\times80) = 6.57\ \Omega$. It cannot fall (3.4) because metals have a positive coefficient; 5.4 uses only part of the 80 K rise.`},
    {q: String.raw`Thermal energy $kT$ at 300 K is about`, o: ['0.026 eV', '0.26 eV', '1.1 eV', '5.5 eV'], a: 0, w: String.raw`$kT = 1.381\times10^{-23}\times300/1.602\times10^{-19} = 0.026$ eV, far below Si's 1.12 eV gap, so only a tiny fraction of electrons are promoted.`},
    {q: 'Spot the error: "Doubling the length of a copper wire doubles its resistivity."', o: ['Correct as stated', 'Resistance doubles; resistivity is unchanged', 'Resistivity halves', 'Both resistance and resistivity are unchanged'], a: 1, w: 'Resistivity is a property of copper itself; only R = rho L/A depends on the length.'},
    {q: 'Brass (Cu-Zn) has a higher resistivity than pure copper because', o: ['zinc has no free electrons', 'Zn atoms distort the lattice and scatter electrons', 'brass is a semiconductor', 'brass has fewer atoms per volume'], a: 1, w: 'Any substitutional impurity breaks the periodicity of the lattice and adds scattering, raising rho (slide example).'},
    {q: 'The unit of electrical conductivity is', o: [String.raw`$\Omega$ m`, String.raw`S m$^{-1}$`, String.raw`S m`, String.raw`$\Omega$ m$^{-1}$ s`], a: 1, w: String.raw`$\sigma = 1/\rho$, so the unit is $(\Omega\,\text{m})^{-1}$ = S m$^{-1}$.`},
    {q: 'Porcelain discs on high-voltage pylons are chosen mainly for their', o: ['high resistivity and dielectric strength', 'high thermal conductivity', 'low density', 'magnetic properties'], a: 0, w: 'They must stop leakage current and withstand very high fields without breakdown; porcelain is also weather resistant.'},
    {q: String.raw`Copper has $n = 8.5\times10^{28}$ m$^{-3}$ and pure Si about $1.5\times10^{16}$ m$^{-3}$ free electrons. The ratio is closest to`, o: [String.raw`$10^{4}$`, String.raw`$10^{8}$`, String.raw`$10^{12}$`, String.raw`$10^{20}$`], a: 2, w: String.raw`$8.5\times10^{28}/1.5\times10^{16} = 5.7\times10^{12}$, the main reason metals conduct so much better.`}
  ],
  exam: [
    {q: 'Explain, using band theory, the classification of solids into conductors, semiconductors and insulators. Draw the band diagrams and give two examples of each with typical resistivity values.', m: 10, ans: String.raw`<p><b>Band formation:</b> when $N$ atoms form a solid, each atomic level splits into $N$ closely spaced levels, forming energy bands. The highest filled band at 0 K is the valence band; the next empty band is the conduction band; between them lies the forbidden gap $E_g$.</p>
<p><b>Diagrams:</b> draw three panels (as in the lesson figure): metal with overlapping VB and CB; semiconductor with a small gap; insulator with a large gap.</p>
<ul><li><b>Conductors (metals):</b> $E_g = 0$; bands overlap, free electrons always available. $\rho \approx 10^{-8}$ to $10^{-6}\ \Omega$ m. Cu ($1.72\times10^{-8}$), Al ($2.82\times10^{-8}$). Resistivity increases with temperature.</li>
<li><b>Semiconductors:</b> $E_g$ about 0.5 to 3 eV. A few electrons are thermally promoted to the CB at room temperature, creating electron-hole pairs. $\rho \approx 10^{-5}$ to $10^{6}\ \Omega$ m. Si (1.12 eV, about $2.3\times10^{3}\ \Omega$ m intrinsic), Ge (0.66 eV, about $0.46\ \Omega$ m). Resistivity decreases with temperature; can be tuned by doping.</li>
<li><b>Insulators:</b> $E_g$ above about 4 eV; essentially no carriers. $\rho \gt 10^{10}\ \Omega$ m. Diamond (5.5 eV), glass, mica, PVC.</li></ul>
<p>A fourth class, <b>superconductors</b>, shows zero resistance below a critical temperature (Hg below 4.2 K).</p>`},
    {q: 'A nichrome heating wire has resistivity $1.10\times10^{-6}\ \Omega$ m and diameter 0.5 mm. What length is needed for a resistance of 22 $\Omega$? If 5 A flows, find the current density.', m: 5, ans: String.raw`<p>$A = \pi(0.25\times10^{-3})^2 = 1.963\times10^{-7}$ m$^2$.</p>
<p>$L = RA/\rho = 22\times1.963\times10^{-7}/1.10\times10^{-6} = 3.93$ m.</p>
<p>$J = I/A = 5/1.963\times10^{-7} = 2.55\times10^{7}$ A m$^{-2}$.</p>`},
    {q: 'Distinguish between the temperature dependence of resistivity of metals and semiconductors, giving the physical reason in each case. Write the expression relating conductivity to carrier concentration and mobility.', m: 5, ans: String.raw`<p>$\sigma = n e \mu$ (for electrons and holes together, $\sigma = e(n\mu_e + p\mu_h)$).</p>
<p><b>Metals:</b> $n$ is fixed (about $10^{28}$ to $10^{29}$ m$^{-3}$). Heating increases lattice vibrations (phonons), which scatter electrons and reduce $\mu$; $\rho$ increases almost linearly, $\rho_T = \rho_0[1+\alpha(T-T_0)]$.</p>
<p><b>Semiconductors:</b> $n$ grows exponentially with temperature because more electrons are promoted across $E_g$ ($n_i \propto T^{3/2}e^{-E_g/2kT}$). This outweighs the small fall in mobility, so $\rho$ decreases (negative temperature coefficient). This is used in thermistors.</p>`},
    {q: String.raw`(CAT-style, 5 marks) Copper has $8.5\times10^{28}$ free electrons per m$^3$ and $\rho = 1.72\times10^{-8}\ \Omega$ m. Calculate (a) the electron mobility, (b) the drift velocity of electrons when a current of 2 A flows through a copper wire of diameter 1 mm.`, m: 5, ans: String.raw`<p>(a) $\sigma = ne\mu \Rightarrow \mu = 1/(\rho n e) = 1/(1.72\times10^{-8}\times8.5\times10^{28}\times1.602\times10^{-19}) = 4.27\times10^{-3}$ m$^2$ V$^{-1}$ s$^{-1}$. (2 marks)</p>
<p>(b) $A = \pi(0.5\times10^{-3})^2 = 7.854\times10^{-7}$ m$^2$; $v_d = I/(nAe) = 2/(8.5\times10^{28}\times7.854\times10^{-7}\times1.602\times10^{-19}) = 1.87\times10^{-4}$ m s$^{-1}$. (3 marks)</p>
<p>Comment: drift is very slow; the signal travels fast because the field is set up almost instantly along the whole wire.</p>`},
    {q: String.raw`(CAT-style, 5 marks) A copper cable of length 200 m and cross-sectional area 1.5 mm$^2$ carries 15 A. Find its resistance, the voltage drop along it and the power lost as heat. ($\rho = 1.72\times10^{-8}\ \Omega$ m)`, m: 5, ans: String.raw`<p>$A = 1.5\times10^{-6}$ m$^2$. $R = \rho L/A = 1.72\times10^{-8}\times200/1.5\times10^{-6} = 2.29\ \Omega$. (2 marks)</p>
<p>Voltage drop $V = IR = 15\times2.29 = 34.4$ V. (1 mark)</p>
<p>Power loss $P = I^2R = 225\times2.29 = 516$ W. (2 marks) A thicker cable (larger A) would reduce both.</p>`},
    {q: 'Discuss the factors that affect the resistivity of a metal. List the properties required of a good conductor material and compare copper and aluminium as conductors (include hard-drawn and annealed copper and ACSR).', m: 10, ans: String.raw`<p><b>Factors (4 marks):</b> (1) temperature: $\rho_T = \rho_0[1+\alpha(T-T_0)]$, lattice vibrations scatter electrons; (2) impurities and alloying: solute atoms distort the lattice (brass more resistive than Cu); (3) cold working and mechanical stress: dislocations scatter electrons, annealing reverses this; (4) age hardening and precipitation, grain size (more grain boundaries, more scattering).</p>
<p><b>Required properties (2 marks):</b> lowest resistivity, small temperature coefficient, high melting point, high tensile strength, ductility, solderability, corrosion resistance, low cost and density.</p>
<p><b>Copper vs aluminium (4 marks):</b></p>
<div class="tw"><table><tr><th>Property</th><th>Copper</th><th>Aluminium</th></tr>
<tr><td>$\rho$ ($\mu\Omega$ cm)</td><td class="g">1.68</td><td class="y">2.65 (about 63 % of Cu's conductivity)</td></tr>
<tr><td>Density (g cm$^{-3}$)</td><td class="y">8.96</td><td class="g">2.70</td></tr>
<tr><td>Strength</td><td class="g">good (hard-drawn better)</td><td class="r">low, needs steel core (ACSR)</td></tr>
<tr><td>Cost</td><td class="r">high</td><td class="g">low</td></tr>
<tr><td>Uses</td><td>annealed: house wiring, windings; hard-drawn: overhead lines, bus bars</td><td>ACSR overhead lines, bus bars, power cables</td></tr></table></div>
<p>For equal resistance and length an Al conductor is about 1.6 times thicker but only about 0.48 times the mass of Cu, so it is preferred for long overhead lines.</p>`},
    {q: 'What are insulating materials? Explain their electrical behaviour using band theory and list their required properties, five examples and their applications.', m: 6, ans: String.raw`<p><b>Definition and band picture (2 marks):</b> materials with a completely filled valence band and an empty conduction band separated by a large gap (over about 4 to 5 eV; diamond 5.5 eV, glass about 9 eV). Thermal energy (0.026 eV at 300 K) cannot promote electrons, so there are essentially no carriers; $\rho = 10^{8}$ to $10^{16}\ \Omega$ m. $\rho$ falls slightly with temperature (negative coefficient) but stays huge.</p>
<p><b>Required properties (2 marks):</b> very high resistivity and dielectric strength (resist breakdown), suitable dielectric constant, low dielectric loss, mechanical strength, thermal and chemical stability, non-hygroscopic, fire resistant.</p>
<p><b>Examples and uses (2 marks):</b> PVC and rubber (cable sheaths), porcelain and glass (line insulators on pylons), mica (capacitors, heater elements), epoxy-glass laminate (PCBs), transformer oil and oil-impregnated paper, SF$_6$ gas (switchgear), alumina (spark plugs, substrates).</p>`}
  ]
});


COURSE.lessons.push({
  id: 'm3-2',
  mod: 3,
  title: 'Semiconductors: intrinsic and extrinsic silicon',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Silicon is the material of every chip. On its own it barely conducts; add one impurity atom per few million and its conductivity jumps by thousands of times. This lesson explains why and shows how to calculate it with $\sigma = e(n\mu_e + p\mu_h)$.</p>

<h2>1. Intrinsic (pure) silicon</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Intrinsic semiconductor:</b> a chemically pure semiconductor in which every carrier comes from thermal breaking of bonds, so $n = p = n_i$.</li>
<li><b>Hole:</b> a vacancy left in the valence band when an electron is promoted; it behaves as a mobile positive charge.</li>
<li><b>Extrinsic semiconductor:</b> a semiconductor whose carriers come mainly from deliberately added impurities (dopants).</li>
<li><b>Donor / acceptor:</b> a group 15 impurity that gives an electron to the CB / a group 13 impurity that takes an electron from the VB.</li>
<li><b>Majority / minority carriers:</b> the more / less numerous kind of carrier in a doped sample.</li></ul></div>

<p>Si is in group 14: each atom has 4 valence electrons and forms 4 covalent bonds in a diamond-cubic lattice. At 0 K all electrons sit in bonds (full VB), so pure Si is an insulator. At room temperature ($E_g = 1.12$ eV), a few bonds break: an electron jumps to the CB and leaves behind a <b>hole</b>, a missing electron that behaves like a positive charge and moves as neighbouring electrons fill it.</p>
<div class="box"><p class="t">Intrinsic semiconductor</p>
$$n = p = n_i \qquad n_i \propto T^{3/2}\,e^{-E_g/2kT}$$
$$\sigma_i = n_i\,e\,(\mu_e + \mu_h)$$
<p>For Si at 300 K: $n_i \approx 1.5\times10^{16}$ m$^{-3}$ ($1.5\times10^{10}$ cm$^{-3}$; some books use $1.0\times10^{10}$ cm$^{-3}$), $\mu_e \approx 0.135$, $\mu_h \approx 0.048$ m$^2$ V$^{-1}$ s$^{-1}$. Electrons are more mobile than holes.</p></div>

<h2>2. Extrinsic (doped) silicon</h2>
<p><b>Doping</b> means adding a tiny, controlled amount of a group 13 or group 15 element that substitutes for Si in the lattice.</p>
<div class="tw"><table>
<tr><th>Feature</th><th>n-type</th><th>p-type</th></tr>
<tr><td>Dopant</td><td>group 15: P, As, Sb (pentavalent)</td><td>group 13: B, Al, Ga, In (trivalent)</td></tr>
<tr><td>What happens</td><td>4 electrons bond, the 5th is loosely held and easily freed</td><td>only 3 bonds form; one bond is short of an electron, a hole</td></tr>
<tr><td>Name of dopant</td><td>donor (gives electrons)</td><td>acceptor (accepts electrons)</td></tr>
<tr><td>New level</td><td>donor level just below CB (about 0.045 eV)</td><td>acceptor level just above VB (about 0.045 eV)</td></tr>
<tr><td>Majority carriers</td><td>electrons</td><td>holes</td></tr>
<tr><td>Minority carriers</td><td>holes</td><td>electrons</td></tr>
<tr><td>Fermi level</td><td>moves up towards CB</td><td>moves down towards VB</td></tr>
<tr><td>Conductivity</td><td>$\sigma \approx N_d\,e\,\mu_e$</td><td>$\sigma \approx N_a\,e\,\mu_h$</td></tr>
</table></div>
<svg viewBox="0 0 480 228" class="fig" role="img" aria-label="Donor and acceptor levels in extrinsic silicon"><rect x="20.0" y="25.0" width="200.0" height="35.0" rx="0" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="120.0" y="47.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle">conduction band</text><rect x="20.0" y="165.0" width="200.0" height="35.0" rx="0" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/><text x="120.0" y="187.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle">valence band</text><line x1="40.0" y1="70.0" x2="200.0" y2="70.0" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><text x="120.0" y="85.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle">donor level, about 0.045 eV below CB</text><circle cx="65.0" cy="70.0" r="3" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.5"/><line x1="65.0" y1="65.0" x2="65.0" y2="66.0" stroke="currentColor" stroke-width="1"/><polygon points="65.0,62.0 62.8,67.0 67.2,67.0" fill="currentColor" stroke="none"/><circle cx="100.0" cy="70.0" r="3" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.5"/><line x1="100.0" y1="65.0" x2="100.0" y2="66.0" stroke="currentColor" stroke-width="1"/><polygon points="100.0,62.0 97.8,67.0 102.2,67.0" fill="currentColor" stroke="none"/><circle cx="135.0" cy="70.0" r="3" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.5"/><line x1="135.0" y1="65.0" x2="135.0" y2="66.0" stroke="currentColor" stroke-width="1"/><polygon points="135.0,62.0 132.8,67.0 137.2,67.0" fill="currentColor" stroke="none"/><circle cx="170.0" cy="70.0" r="3" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-width="1.5"/><line x1="170.0" y1="65.0" x2="170.0" y2="66.0" stroke="currentColor" stroke-width="1"/><polygon points="170.0,62.0 167.8,67.0 172.2,67.0" fill="currentColor" stroke="none"/><text x="120.0" y="120.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle" font-style="italic">electrons jump up: majority carriers e-</text><text x="120.0" y="220.0" fill="currentColor" stroke="none" font-size="11" text-anchor="middle" font-weight="bold">n-type Si (P, As donor)</text><rect x="260.0" y="25.0" width="200.0" height="35.0" rx="0" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="360.0" y="47.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle">conduction band</text><rect x="260.0" y="165.0" width="200.0" height="35.0" rx="0" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/><text x="360.0" y="187.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle">valence band</text><line x1="280.0" y1="150.0" x2="440.0" y2="150.0" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><text x="360.0" y="142.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle">acceptor level, about 0.045 eV above VB</text><circle cx="305.0" cy="163.0" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="305.0" y1="165.0" x2="305.0" y2="158.0" stroke="currentColor" stroke-width="1"/><polygon points="305.0,154.0 302.8,159.0 307.2,159.0" fill="currentColor" stroke="none"/><circle cx="340.0" cy="163.0" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="340.0" y1="165.0" x2="340.0" y2="158.0" stroke="currentColor" stroke-width="1"/><polygon points="340.0,154.0 337.8,159.0 342.2,159.0" fill="currentColor" stroke="none"/><circle cx="375.0" cy="163.0" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="375.0" y1="165.0" x2="375.0" y2="158.0" stroke="currentColor" stroke-width="1"/><polygon points="375.0,154.0 372.8,159.0 377.2,159.0" fill="currentColor" stroke="none"/><circle cx="410.0" cy="163.0" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="410.0" y1="165.0" x2="410.0" y2="158.0" stroke="currentColor" stroke-width="1"/><polygon points="410.0,154.0 407.8,159.0 412.2,159.0" fill="currentColor" stroke="none"/><text x="360.0" y="100.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle" font-style="italic">VB electrons jump up, leaving holes</text><text x="360.0" y="220.0" fill="currentColor" stroke="none" font-size="11" text-anchor="middle" font-weight="bold">p-type Si (B, Al acceptor)</text></svg>
<h3>The two dopants in the silicon lattice</h3>
<svg viewBox="0 0 600 250" class="fig" role="img" aria-label="Silicon lattice with a phosphorus donor giving a free electron and a boron acceptor creating a hole">
<g stroke-width="2">
<line x1="74" y1="50" x2="106" y2="50" class="s-gray"/><line x1="134" y1="50" x2="166" y2="50" class="s-gray"/>
<line x1="74" y1="110" x2="106" y2="110" class="s-gray"/><line x1="134" y1="110" x2="166" y2="110" class="s-gray"/>
<line x1="74" y1="170" x2="106" y2="170" class="s-gray"/><line x1="134" y1="170" x2="166" y2="170" class="s-gray"/>
<line x1="60" y1="64" x2="60" y2="96" class="s-gray"/><line x1="120" y1="64" x2="120" y2="96" class="s-gray"/><line x1="180" y1="64" x2="180" y2="96" class="s-gray"/>
<line x1="60" y1="124" x2="60" y2="156" class="s-gray"/><line x1="120" y1="124" x2="120" y2="156" class="s-gray"/><line x1="180" y1="124" x2="180" y2="156" class="s-gray"/>
<line x1="374" y1="50" x2="406" y2="50" class="s-gray"/><line x1="434" y1="50" x2="466" y2="50" class="s-gray"/>
<line x1="374" y1="110" x2="406" y2="110" class="s-gray"/><line x1="434" y1="110" x2="466" y2="110" class="s-red" stroke-dasharray="4 3"/>
<line x1="374" y1="170" x2="406" y2="170" class="s-gray"/><line x1="434" y1="170" x2="466" y2="170" class="s-gray"/>
<line x1="360" y1="64" x2="360" y2="96" class="s-gray"/><line x1="420" y1="64" x2="420" y2="96" class="s-gray"/><line x1="480" y1="64" x2="480" y2="96" class="s-gray"/>
<line x1="360" y1="124" x2="360" y2="156" class="s-gray"/><line x1="420" y1="124" x2="420" y2="156" class="s-gray"/><line x1="480" y1="124" x2="480" y2="156" class="s-gray"/>
</g>
<g font-size="11" text-anchor="middle">
<circle cx="60" cy="50" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="60" y="54" class="t-mute">Si</text>
<circle cx="120" cy="50" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="120" y="54" class="t-mute">Si</text>
<circle cx="180" cy="50" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="180" y="54" class="t-mute">Si</text>
<circle cx="60" cy="110" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="60" y="114" class="t-mute">Si</text>
<circle cx="120" cy="110" r="15" class="s-purple f-purple" stroke-width="2"/><text x="120" y="114" class="t-purple">P</text>
<circle cx="180" cy="110" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="180" y="114" class="t-mute">Si</text>
<circle cx="60" cy="170" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="60" y="174" class="t-mute">Si</text>
<circle cx="120" cy="170" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="120" y="174" class="t-mute">Si</text>
<circle cx="180" cy="170" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="180" y="174" class="t-mute">Si</text>
<circle cx="360" cy="50" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="360" y="54" class="t-mute">Si</text>
<circle cx="420" cy="50" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="420" y="54" class="t-mute">Si</text>
<circle cx="480" cy="50" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="480" y="54" class="t-mute">Si</text>
<circle cx="360" cy="110" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="360" y="114" class="t-mute">Si</text>
<circle cx="420" cy="110" r="15" class="s-red f-red" stroke-width="2"/><text x="420" y="114" class="t-red">B</text>
<circle cx="480" cy="110" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="480" y="114" class="t-mute">Si</text>
<circle cx="360" cy="170" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="360" y="174" class="t-mute">Si</text>
<circle cx="420" cy="170" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="420" y="174" class="t-mute">Si</text>
<circle cx="480" cy="170" r="14" class="s-gray f-gray" stroke-width="1.5"/><text x="480" y="174" class="t-mute">Si</text>
</g>
<circle cx="120" cy="110" r="32" fill="none" class="s-blue" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="146" cy="91" r="5" class="d-blue"/>
<line x1="150" y1="87" x2="205" y2="30" class="s-blue" stroke-width="1"/>
<text x="210" y="28" font-size="11" class="t-blue">5th electron, loosely held: freed</text>
<circle cx="450" cy="110" r="6" class="s-amber f-bg" stroke-width="2"/>
<line x1="455" y1="105" x2="510" y2="40" class="s-amber" stroke-width="1"/>
<text x="512" y="36" font-size="11" class="t-amber">hole</text>
<text x="120" y="210" text-anchor="middle" font-size="13" class="t-purple">n-type: P donor (group 15)</text>
<text x="120" y="228" text-anchor="middle" font-size="11" class="t-mute">4 bonds + 1 spare electron, leaves P+</text>
<text x="420" y="210" text-anchor="middle" font-size="13" class="t-red">p-type: B acceptor (group 13)</text>
<text x="420" y="228" text-anchor="middle" font-size="11" class="t-mute">only 3 electrons: one bond short (hole), leaves B-</text>
</svg>
<h3>Band diagrams of n-type and p-type silicon</h3>
<svg viewBox="0 0 600 260" class="fig" role="img" aria-label="Band diagrams showing donor level near the conduction band and acceptor level near the valence band">
<rect x="40" y="35" width="220" height="50" rx="4" class="s-blue f-blue" stroke-width="2"/>
<rect x="40" y="170" width="220" height="50" rx="4" class="s-green f-green" stroke-width="2"/>
<text x="150" y="55" text-anchor="middle" font-size="12" class="t-blue">conduction band</text>
<text x="150" y="205" text-anchor="middle" font-size="12" class="t-green">valence band</text>
<circle cx="70" cy="72" r="4" class="d-blue"/><circle cx="110" cy="72" r="4" class="d-blue"/><circle cx="150" cy="72" r="4" class="d-blue"/><circle cx="190" cy="72" r="4" class="d-blue"/><circle cx="230" cy="72" r="4" class="d-blue"/>
<line x1="55" y1="100" x2="245" y2="100" class="s-purple" stroke-width="2.5" stroke-dasharray="8 5"/>
<text x="150" y="96" text-anchor="middle" font-size="11" class="t-purple">donor level (0.045 eV below CB), P+ ions</text>
<line x1="40" y1="118" x2="260" y2="118" class="s-amber" stroke-width="1.5" stroke-dasharray="2 3"/>
<text x="255" y="132" text-anchor="end" font-size="11" class="t-amber">Fermi level moves up</text>
<circle cx="150" cy="180" r="4" class="s-green f-bg" stroke-width="2"/>
<text x="150" y="245" text-anchor="middle" font-size="13" class="t-purple">n-type: electrons majority</text>
<rect x="340" y="35" width="220" height="50" rx="4" class="s-blue f-blue" stroke-width="2"/>
<rect x="340" y="170" width="220" height="50" rx="4" class="s-green f-green" stroke-width="2"/>
<text x="450" y="55" text-anchor="middle" font-size="12" class="t-blue">conduction band</text>
<text x="450" y="210" text-anchor="middle" font-size="12" class="t-green">valence band</text>
<circle cx="450" cy="76" r="4" class="d-blue"/>
<line x1="355" y1="155" x2="545" y2="155" class="s-red" stroke-width="2.5" stroke-dasharray="8 5"/>
<text x="450" y="150" text-anchor="middle" font-size="11" class="t-red">acceptor level (0.045 eV above VB), B- ions</text>
<line x1="340" y1="135" x2="560" y2="135" class="s-amber" stroke-width="1.5" stroke-dasharray="2 3"/>
<text x="555" y="129" text-anchor="end" font-size="11" class="t-amber">Fermi level moves down</text>
<circle cx="370" cy="182" r="4" class="s-green f-bg" stroke-width="2"/><circle cx="410" cy="182" r="4" class="s-green f-bg" stroke-width="2"/><circle cx="490" cy="182" r="4" class="s-green f-bg" stroke-width="2"/><circle cx="530" cy="182" r="4" class="s-green f-bg" stroke-width="2"/>
<text x="450" y="245" text-anchor="middle" font-size="13" class="t-red">p-type: holes majority</text>
</svg>
<div class="cards"><div class="card2 purple"><b>n-type</b>Dopant P, As, Sb (5 valence electrons). Donor level just below CB. Majority electrons, $n \approx N_d$, $\sigma \approx N_d e\mu_e$.</div><div class="card2 red"><b>p-type</b>Dopant B, Al, Ga, In (3 valence electrons). Acceptor level just above VB. Majority holes, $p \approx N_a$, $\sigma \approx N_a e\mu_h$.</div></div>
<p>The sample stays electrically neutral: each freed electron leaves behind a fixed positive donor ion (P$^+$), each hole has a fixed negative acceptor ion (B$^-$).</p>

<div class="box formula"><p class="t">Key formulas for doped semiconductors</p>
$$\sigma = e\,(n\mu_e + p\mu_h), \qquad \rho = 1/\sigma$$
$$\text{Mass-action law: } np = n_i^2$$
$$\text{n-type } (N_d \gg n_i):\; n \approx N_d,\; p = n_i^2/N_d \qquad \text{p-type } (N_a \gg n_i):\; p \approx N_a,\; n = n_i^2/N_a$$
<p>Si has about $5\times10^{28}$ atoms m$^{-3}$, so 1 ppm of dopant is $5\times10^{22}$ m$^{-3}$.</p></div>

<h3>Temperature behaviour of a doped sample</h3>
<ol>
<li><b>Freeze-out (very low T):</b> donors still hold their electrons; few carriers.</li>
<li><b>Extrinsic (saturation) range, roughly 150 to 450 K for Si:</b> all donors are ionised, $n \approx N_d$ almost constant. Devices are designed to work here.</li>
<li><b>Intrinsic range (high T):</b> thermally generated pairs exceed $N_d$; the material behaves as intrinsic again.</li>
</ol>

<svg viewBox="0 0 600 240" class="fig" role="img" aria-label="Electron concentration against temperature for n-type silicon showing freeze-out, extrinsic and intrinsic regions">
<rect x="60" y="25" width="90" height="180" class="f-blue"/>
<rect x="150" y="25" width="250" height="180" class="f-green"/>
<rect x="400" y="25" width="170" height="180" class="f-red"/>
<line x1="60" y1="205" x2="575" y2="205" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="205" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="570" y="222" text-anchor="end" font-size="12" class="t-mute">temperature T</text>
<text x="66" y="18" font-size="12" class="t-mute">electron concentration n</text>
<path d="M62,203 C90,190 120,125 150,112 L400,108 C450,100 500,60 560,30" fill="none" class="s-purple" stroke-width="3"/>
<path d="M150,204 C300,200 380,160 420,110 C470,55 520,35 560,28" fill="none" class="s-amber" stroke-width="2" stroke-dasharray="6 4"/>
<line x1="60" y1="110" x2="400" y2="110" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/>
<text x="66" y="104" font-size="11" class="t-mute">Nd</text>
<text x="105" y="190" text-anchor="middle" font-size="11" class="t-blue">freeze-out</text>
<text x="275" y="95" text-anchor="middle" font-size="12" class="t-green">extrinsic (saturation): n ≈ Nd</text>
<text x="275" y="130" text-anchor="middle" font-size="11" class="t-green">about 150 to 450 K for Si</text>
<text x="485" y="190" text-anchor="middle" font-size="11" class="t-red">intrinsic: n ≈ ni</text>
<text x="300" y="185" text-anchor="middle" font-size="11" class="t-amber">dashed: intrinsic ni(T)</text>
</svg>
<div class="tool"><p class="tt">Semiconductor carrier calculator <span>SI units: concentrations in m$^{-3}$, mobility in m$^2$/V s</span></p>
<div class="row"><label>Type <select data-x="sc-type"><option value="i">intrinsic</option><option value="n" selected>n-type (donors)</option><option value="p">p-type (acceptors)</option></select></label></div>
<div class="row"><label>$n_i$ <input data-x="sc-ni" value="1.5e16" size="10"></label><label>dopant conc. <input data-x="sc-N" value="1e21" size="10"></label></div>
<div class="row"><label>$\mu_e$ <input data-x="sc-me" value="0.135" size="7"></label><label>$\mu_h$ <input data-x="sc-mh" value="0.048" size="7"></label><button class="btn" data-x="sc-go">Calculate</button></div>
<div class="out" data-x="sc-out"></div></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Find the conductivity and resistivity of intrinsic Si at 300 K. $n_i = 1.5\times10^{16}$ m$^{-3}$, $\mu_e = 0.135$, $\mu_h = 0.048$ m$^2$ V$^{-1}$ s$^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>$\sigma_i = n_i e(\mu_e+\mu_h) = 1.5\times10^{16}\times1.602\times10^{-19}\times(0.135+0.048)$.</li>
<li>$= 1.5\times10^{16}\times1.602\times10^{-19}\times0.183 = 4.40\times10^{-4}$ S m$^{-1}$.</li>
<li>$\rho_i = 1/\sigma_i = 2.27\times10^{3}\ \Omega$ m.</li></ol>
<p class="ans">Answer: $\sigma_i = 4.40\times10^{-4}$ S m$^{-1}$, $\rho_i \approx 2.3\times10^{3}\ \Omega$ m</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">The same Si is doped with phosphorus at $N_d = 10^{21}$ m$^{-3}$. Find $n$, $p$, $\sigma$ and the factor by which $\sigma$ increases.</p>
<p class="sol">Solution</p>
<ol><li>P is a donor and $N_d \gg n_i$, so $n \approx N_d = 1.0\times10^{21}$ m$^{-3}$.</li>
<li>$p = n_i^2/n = (1.5\times10^{16})^2/10^{21} = 2.25\times10^{11}$ m$^{-3}$ (negligible).</li>
<li>$\sigma \approx n e \mu_e = 10^{21}\times1.602\times10^{-19}\times0.135 = 21.6$ S m$^{-1}$; $\rho = 0.046\ \Omega$ m.</li>
<li>Ratio $= 21.6/4.40\times10^{-4} \approx 4.9\times10^{4}$, from only one P atom per $5\times10^{7}$ Si atoms.</li></ol>
<p class="ans">Answer: $\sigma = 21.6$ S m$^{-1}$, about 49 000 times the intrinsic value</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Si is doped with 1 ppm of boron ($N_a = 5\times10^{22}$ m$^{-3}$). Find the conductivity and the minority-carrier concentration. $\mu_h = 0.048$ m$^2$ V$^{-1}$ s$^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>B is an acceptor: p-type, $p \approx N_a = 5\times10^{22}$ m$^{-3}$.</li>
<li>$\sigma \approx p e \mu_h = 5\times10^{22}\times1.602\times10^{-19}\times0.048 = 384$ S m$^{-1}$.</li>
<li>Minority electrons: $n = n_i^2/p = 2.25\times10^{32}/5\times10^{22} = 4.5\times10^{9}$ m$^{-3}$.</li></ol>
<p class="ans">Answer: $\sigma \approx 384$ S m$^{-1}$ ($\rho = 2.6\times10^{-3}\ \Omega$ m), $n = 4.5\times10^{9}$ m$^{-3}$</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">What donor concentration gives n-type Si a resistivity of 0.1 $\Omega$ m? ($\mu_e = 0.135$ m$^2$ V$^{-1}$ s$^{-1}$)</p>
<p class="sol">Solution</p>
<ol><li>$\sigma = 1/\rho = 10$ S m$^{-1}$.</li>
<li>$N_d \approx \sigma/(e\mu_e) = 10/(1.602\times10^{-19}\times0.135)$.</li></ol>
<p class="ans">Answer: $N_d \approx 4.62\times10^{20}$ m$^{-3}$ (about 0.009 ppm)</p></div>

<div class="wex"><p class="lab">Worked example 5 (click through)</p>
<p class="q">Silicon ($5\times10^{28}$ atoms m$^{-3}$, $n_i = 1.5\times10^{16}$ m$^{-3}$) is doped with gallium at one Ga atom per $10^{7}$ Si atoms. Find the majority and minority carrier concentrations, $\sigma$, $\rho$ and the improvement over intrinsic Si. $\mu_h = 0.048$ m$^2$ V$^{-1}$ s$^{-1}$.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Ga is group 13, so it is an acceptor: p-type. $N_a = 5\times10^{28}/10^{7} = 5\times10^{21}$ m$^{-3}$.</div>
<div class="st">Step 2. $N_a \gg n_i$, so $p \approx N_a = 5\times10^{21}$ m$^{-3}$ (majority).</div>
<div class="st">Step 3. Mass-action law: $n = n_i^2/p = (1.5\times10^{16})^2/5\times10^{21} = 4.5\times10^{10}$ m$^{-3}$ (minority, negligible).</div>
<div class="st">Step 4. $\sigma \approx pe\mu_h = 5\times10^{21}\times1.602\times10^{-19}\times0.048 = 38.4$ S m$^{-1}$; $\rho = 1/\sigma = 0.026\ \Omega$ m.</div>
<div class="st">Step 5. Intrinsic $\sigma_i = 4.40\times10^{-4}$ S m$^{-1}$ (example 1), so the ratio is $38.4/4.40\times10^{-4} \approx 8.7\times10^{4}$.</div>
</div>
<p class="ans">Answer: $p = 5\times10^{21}$, $n = 4.5\times10^{10}$ m$^{-3}$; $\sigma = 38.4$ S m$^{-1}$, $\rho = 0.026\ \Omega$ m; about 87 000 times more conductive</p></div>

<div class="wex"><p class="lab">Worked example 6 (going deeper)</p>
<p class="q">By what factor does $n_i$ of silicon ($E_g = 1.12$ eV) increase when it is heated from 300 K to 350 K? ($k = 8.617\times10^{-5}$ eV K$^{-1}$)</p>
<p class="sol">Solution</p>
<ol><li>$\dfrac{n_i(T_2)}{n_i(T_1)} = \left(\dfrac{T_2}{T_1}\right)^{3/2}\exp\left[\dfrac{E_g}{2k}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right)\right]$.</li>
<li>$(350/300)^{3/2} = 1.260$.</li>
<li>$\dfrac{E_g}{2k} = \dfrac{1.12}{2\times8.617\times10^{-5}} = 6499$ K; $\dfrac{1}{300} - \dfrac{1}{350} = 4.762\times10^{-4}$ K$^{-1}$; product $= 3.095$; $e^{3.095} = 22.08$.</li>
<li>Ratio $= 1.260\times22.08 = 27.8$.</li></ol>
<p class="ans">Answer: $n_i$ rises about 28 times for a 50 K rise. This is why intrinsic conductivity is so temperature sensitive (thermistors) and why chips are doped: a doped sample's $n \approx N_d$ hardly changes.</p></div>

<div class="wex"><p class="lab">Worked example 7 (compensation)</p>
<p class="q">A Si sample contains $N_d = 1.0\times10^{22}$ m$^{-3}$ phosphorus and $N_a = 4.0\times10^{21}$ m$^{-3}$ boron. Find its type, carrier concentrations and conductivity ($\mu_e = 0.135$ m$^2$ V$^{-1}$ s$^{-1}$).</p>
<p class="sol">Solution</p>
<ol><li>Acceptors capture electrons from donors first, so they cancel: net $n \approx N_d - N_a = 6.0\times10^{21}$ m$^{-3}$; n-type.</li>
<li>$p = n_i^2/n = 2.25\times10^{32}/6.0\times10^{21} = 3.75\times10^{10}$ m$^{-3}$.</li>
<li>$\sigma = ne\mu_e = 6.0\times10^{21}\times1.602\times10^{-19}\times0.135 = 130$ S m$^{-1}$.</li></ol>
<p class="ans">Answer: n-type, $n = 6.0\times10^{21}$ m$^{-3}$, $p = 3.75\times10^{10}$ m$^{-3}$, $\sigma \approx 130$ S m$^{-1}$ ($\rho = 7.7\times10^{-3}\ \Omega$ m)</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: n-type Si with $N_d = 10^{22}$ m$^{-3}$ has $\rho = 4.6\times10^{-3}\ \Omega$ m. Find the electron mobility.</button><div hidden><p>$\mu_e = \dfrac{1}{\rho N_d e} = \dfrac{1}{4.6\times10^{-3}\times10^{22}\times1.602\times10^{-19}} = 0.136$ m$^2$ V$^{-1}$ s$^{-1}$, the usual value for Si.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: which dopant (As or In) would you add to Ge to make holes the majority carriers?</button><div hidden><p>Indium (group 13, acceptor). Arsenic (group 15) is a donor and would make n-type Ge.</p></div></div>
<h3>Also on your class slides</h3>
<ul>
<li><b>Compound semiconductors</b> (two or more elements): GaAs (LEDs, laser diodes, microwave ICs), InP (high-speed electronics, optical fibre communication), GaN, SiC, InSb, GaP.</li>
<li><b>Doping level:</b> roughly 1 impurity atom per $10^8$ host atoms is enough to raise conductivity many thousand times.</li>
<li><b>n vs p in one line each:</b> n-type: pentavalent donor (P, As, Sb, Bi), becomes a positive ion after giving its electron; p-type: trivalent acceptor (B, Al, Ga, In), becomes a negative ion after accepting an electron.</li>
<li><b>Applications:</b> diodes (rectifiers), transistors and MOSFET switches, ICs (microprocessors, memory), power devices (SCR, IGBT, power MOSFET), LEDs and laser diodes (GaAs), photodiodes and solar cells, sensors (temperature, pressure, IR), 5G chips (GaAs, InP).</li>
</ul>
<div class="box danger"><p class="t">Slide check</p>
<p>One deck quotes the band gaps of Si and Ge as 1.0 and 0.7 eV. The accepted room-temperature values are 1.12 eV (Si) and 0.66 eV (Ge); use these in numericals unless the question gives other values.</p></div>


<div class="box tip"><p class="t">Exam tip</p>
<ul><li>For "intrinsic vs extrinsic" questions, draw three things: the bond picture (P with a spare electron, B with a missing electron), the band diagram with donor/acceptor levels, and a comparison table. That is usually 10 marks.</li>
<li>In numericals, first decide the type (group 13 = p, group 15 = n), then write $n \approx N_d$ or $p \approx N_a$, then the mass-action law for the minority carrier, then $\sigma$.</li>
<li>Convert cm units to m at the start: concentration $\times10^{6}$, mobility $\div10^{4}$.</li></ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Mixing cm and m: $1.5\times10^{10}$ cm$^{-3}$ = $1.5\times10^{16}$ m$^{-3}$ (multiply by $10^6$); 1350 cm$^2$/V s = 0.135 m$^2$/V s (divide by $10^4$).</li>
<li>In intrinsic Si, adding both mobilities is correct; in doped Si, use only the majority carrier (the minority term is negligible).</li>
<li>Calling n-type Si "negatively charged". It is neutral; "n" refers to the majority carrier.</li>
<li>Putting the donor level near the VB. Donor levels sit just below the CB; acceptor levels just above the VB.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Intrinsic carrier equality</div><div class="bk">$n = p = n_i$; $\sigma_i = n_ie(\mu_e + \mu_h)$.</div></div>
<div class="flip"><div class="fr">Mass-action law</div><div class="bk">$np = n_i^2$ at a given temperature, doped or not.</div></div>
<div class="flip"><div class="fr">Donors for Si</div><div class="bk">P, As, Sb, Bi (group 15): n-type, majority electrons.</div></div>
<div class="flip"><div class="fr">Acceptors for Si</div><div class="bk">B, Al, Ga, In (group 13): p-type, majority holes.</div></div>
<div class="flip"><div class="fr">Where is the donor level?</div><div class="bk">About 0.045 eV below the conduction band.</div></div>
<div class="flip"><div class="fr">Is n-type Si negatively charged?</div><div class="bk">No. It is neutral: every free electron is balanced by a fixed P$^+$ ion.</div></div>
<div class="flip"><div class="fr">$n_i$ of Si at 300 K</div><div class="bk">$1.5\times10^{16}$ m$^{-3}$ ($1.5\times10^{10}$ cm$^{-3}$).</div></div>
<div class="flip"><div class="fr">Three temperature regions of doped Si</div><div class="bk">Freeze-out, extrinsic (saturation, $n \approx N_d$), intrinsic.</div></div>
</div>
`,
  quiz: [
    {q: 'Which dopant makes silicon p-type?', o: ['Phosphorus', 'Arsenic', 'Boron', 'Antimony'], a: 2, w: 'Boron (group 13) has three valence electrons and creates holes; it is an acceptor.'},
    {q: 'In n-type Si the majority carriers are', o: ['holes', 'electrons', 'donor ions', 'protons'], a: 1, w: 'Donors give free electrons; holes are minority carriers.'},
    {q: String.raw`For intrinsic Si with $n_i = 1.5\times10^{16}$ m$^{-3}$, the hole concentration is`, o: ['zero', String.raw`$1.5\times10^{16}$ m$^{-3}$`, String.raw`$2.25\times10^{32}$ m$^{-3}$`, 'depends on doping'], a: 1, w: 'In an intrinsic semiconductor every electron in the CB leaves one hole: n = p = ni.'},
    {q: String.raw`If $N_d = 10^{22}$ m$^{-3}$ and $n_i = 10^{16}$ m$^{-3}$, the hole concentration is`, o: [String.raw`$10^{10}$ m$^{-3}$`, String.raw`$10^{16}$ m$^{-3}$`, String.raw`$10^{22}$ m$^{-3}$`, String.raw`$10^{6}$ m$^{-3}$`], a: 0, w: String.raw`$p = n_i^2/n = 10^{32}/10^{22} = 10^{10}$ m$^{-3}$.`},
    {q: 'The donor energy level in n-type silicon lies', o: ['just above the valence band', 'just below the conduction band', 'in the middle of the gap', 'inside the conduction band'], a: 1, w: 'About 0.045 eV below the CB, so room temperature easily ionises the donor.'},
    {q: 'Why is electron mobility in Si larger than hole mobility?', o: ['Electrons are heavier', 'Holes move by successive bond-to-bond jumps of valence electrons, which is slower', 'Holes are positive so they cannot move', 'Electrons are fewer'], a: 1, w: 'Hole motion is a relay of bound electrons, with a larger effective mass and lower mobility.'},
    {q: 'Which element is NOT a donor for silicon?', o: ['Arsenic', 'Antimony', 'Gallium', 'Phosphorus'], a: 2, w: 'Ga is group 13 (three valence electrons) so it is an acceptor; As, Sb and P are group 15 donors.'},
    {q: String.raw`n-type Si has $n = 10^{21}$ m$^{-3}$ and $n_i = 1.5\times10^{16}$ m$^{-3}$. The hole concentration is`, o: [String.raw`$1.5\times10^{16}$ m$^{-3}$`, String.raw`$2.25\times10^{11}$ m$^{-3}$`, String.raw`$10^{21}$ m$^{-3}$`, String.raw`$6.7\times10^{4}$ m$^{-3}$`], a: 1, w: String.raw`$p = n_i^2/n = 2.25\times10^{32}/10^{21} = 2.25\times10^{11}$. Option A forgets that doping suppresses the minority carrier.`},
    {q: 'Spot the error: "p-type silicon is positively charged because it has excess holes."', o: ['Correct', 'Wrong: each hole is balanced by a fixed B- ion, so the crystal is neutral', 'Wrong: p-type Si has excess electrons', 'Wrong: holes are negative'], a: 1, w: 'Doping adds neutral atoms; the acceptor becomes B- when it takes an electron, so charge balance is kept.'},
    {q: 'In the extrinsic (saturation) range of an n-type sample, the electron concentration', o: ['rises exponentially with T', 'is nearly constant and equal to Nd', 'is zero', 'equals ni'], a: 1, w: 'All donors are ionised but intrinsic generation is still small, so n is about Nd. Devices are designed to work here.'},
    {q: String.raw`Intrinsic Si has $\sigma = 4.4\times10^{-4}$ S m$^{-1}$. Its resistivity is about`, o: [String.raw`$2.3\ \Omega$ m`, String.raw`$2.3\times10^{3}\ \Omega$ m`, String.raw`$4.4\times10^{4}\ \Omega$ m`, String.raw`$2.3\times10^{-3}\ \Omega$ m`], a: 1, w: String.raw`$\rho = 1/\sigma = 1/4.4\times10^{-4} = 2.27\times10^{3}\ \Omega$ m.`},
    {q: 'A Si sample has both donors (1e22 per m3) and acceptors (4e21 per m3). It is', o: ['p-type with p = 4e21', 'n-type with n about 6e21', 'intrinsic', 'n-type with n = 1.4e22'], a: 1, w: 'Acceptors compensate an equal number of donors; the excess donors (Nd - Na) give the free electrons.'},
    {q: String.raw`Heating intrinsic Si from 300 K to 350 K raises $n_i$ by roughly`, o: ['1.2 times', '3 times', '28 times', '1000 times'], a: 2, w: String.raw`$(350/300)^{3/2}\exp[(E_g/2k)(1/300 - 1/350)] = 1.26\times22.1 \approx 28$. The exponential term dominates.`},
    {q: 'GaAs is called a compound semiconductor because it', o: ['is a mixture of two semiconductors', 'is made of two elements (groups 13 and 15) in a crystal', 'contains a dopant', 'conducts only when compressed'], a: 1, w: 'GaAs (III-V) has a 1.42 eV gap and is used in LEDs, lasers and microwave ICs.'}
  ],
  exam: [
    {q: 'Distinguish between intrinsic and extrinsic semiconductors. With band diagrams, explain how n-type and p-type silicon are produced, and state the majority and minority carriers in each.', m: 10, ans: String.raw`<p><b>Intrinsic:</b> pure Si; carriers only from thermal breaking of bonds; $n = p = n_i$; low conductivity ($\sigma \approx 4.4\times10^{-4}$ S m$^{-1}$ at 300 K); strongly temperature dependent; Fermi level at mid-gap.</p>
<p><b>Extrinsic:</b> doped Si; carriers mainly from dopants; $n \ne p$ but $np = n_i^2$; conductivity controlled by dopant concentration.</p>
<p><b>n-type:</b> add a group 15 atom (P, As, Sb). Four of its five valence electrons bond with Si; the fifth is weakly bound (about 0.045 eV). Band diagram: a donor level just below the CB; at room temperature these electrons are promoted into the CB. Majority: electrons; minority: holes. Fermi level shifts towards the CB.</p>
<p><b>p-type:</b> add a group 13 atom (B, Al, Ga). Only three bonds form; the missing electron is a hole. Band diagram: an acceptor level just above the VB; VB electrons are promoted to it, leaving mobile holes in the VB. Majority: holes; minority: electrons. Fermi level shifts towards the VB.</p>
<p>Both remain electrically neutral (fixed P$^+$ or B$^-$ ions balance the mobile carriers). $\sigma \approx N_d e\mu_e$ (n-type) or $N_a e\mu_h$ (p-type).</p>`},
    {q: 'Intrinsic Ge has $n_i = 2.4\times10^{19}$ m$^{-3}$, $\mu_e = 0.39$ and $\mu_h = 0.19$ m$^2$ V$^{-1}$ s$^{-1}$. (a) Find its conductivity and resistivity. (b) It is doped with $10^{22}$ donors per m$^3$. Find the new conductivity, neglecting holes.', m: 6, ans: String.raw`<p>(a) $\sigma_i = n_i e(\mu_e+\mu_h) = 2.4\times10^{19}\times1.602\times10^{-19}\times0.58 = 2.23$ S m$^{-1}$; $\rho_i = 0.448\ \Omega$ m.</p>
<p>(b) $n \approx N_d = 10^{22}$ m$^{-3}$ (much larger than $n_i$). $\sigma = 10^{22}\times1.602\times10^{-19}\times0.39 = 625$ S m$^{-1}$, about 280 times larger.</p>`},
    {q: 'Silicon is doped with arsenic to give $\rho = 0.05\ \Omega$ m at 300 K. Find the donor concentration and the hole concentration. ($\mu_e = 0.135$ m$^2$ V$^{-1}$ s$^{-1}$, $n_i = 1.5\times10^{16}$ m$^{-3}$)', m: 5, ans: String.raw`<p>$\sigma = 1/0.05 = 20$ S m$^{-1}$.</p><p>$N_d \approx \sigma/(e\mu_e) = 20/(1.602\times10^{-19}\times0.135) = 9.25\times10^{20}$ m$^{-3}$.</p><p>$p = n_i^2/N_d = 2.25\times10^{32}/9.25\times10^{20} = 2.43\times10^{11}$ m$^{-3}$.</p>`},
    {q: String.raw`(CAT-style, 5 marks) Silicon ($5\times10^{28}$ atoms m$^{-3}$, $n_i = 1.5\times10^{16}$ m$^{-3}$) is doped with gallium at 1 atom per $10^{7}$ Si atoms. Identify the type, and find the majority and minority carrier concentrations and the resistivity ($\mu_h = 0.048$ m$^2$ V$^{-1}$ s$^{-1}$).`, m: 5, ans: String.raw`<p>Ga is group 13: acceptor, p-type. (1 mark)</p><p>$N_a = 5\times10^{28}/10^{7} = 5\times10^{21}$ m$^{-3}$ = $p$ (majority). (1 mark)</p><p>$n = n_i^2/p = 2.25\times10^{32}/5\times10^{21} = 4.5\times10^{10}$ m$^{-3}$ (minority). (1 mark)</p><p>$\sigma = pe\mu_h = 5\times10^{21}\times1.602\times10^{-19}\times0.048 = 38.4$ S m$^{-1}$; $\rho = 0.026\ \Omega$ m. (2 marks)</p>`},
    {q: 'Explain the variation of carrier concentration with temperature in an n-type semiconductor, with a neat graph. Why are devices designed to operate in the extrinsic range?', m: 6, ans: String.raw`<p><b>Graph (2 marks):</b> n against T with three regions, as in the lesson figure.</p>
<p><b>Freeze-out (low T):</b> thermal energy is too small to ionise all donors; n rises with T as more donors give up electrons. <b>Extrinsic / saturation (about 150 to 450 K for Si):</b> all donors are ionised, intrinsic generation is still negligible, so $n \approx N_d$ is nearly constant. <b>Intrinsic (high T):</b> $n_i$ (which grows as $T^{3/2}e^{-E_g/2kT}$) exceeds $N_d$; the sample behaves like an intrinsic semiconductor and $n \approx p \approx n_i$. (3 marks)</p>
<p><b>Why extrinsic range (1 mark):</b> carrier concentration, and therefore conductivity, is fixed by the designer's choice of $N_d$ and barely changes with temperature, so device behaviour is stable and predictable.</p>`},
    {q: String.raw`(CAT-style, 5 marks) Germanium has $n_i = 2.4\times10^{19}$ m$^{-3}$, $\mu_e = 0.39$, $\mu_h = 0.19$ m$^2$ V$^{-1}$ s$^{-1}$. It is doped with $10^{21}$ indium atoms per m$^3$. Find $p$, $n$ and $\sigma$. Why is the approximation $p \approx N_a$ less accurate here than for silicon?`, m: 5, ans: String.raw`<p>In is an acceptor: p-type. $p \approx N_a = 1.0\times10^{21}$ m$^{-3}$ (exact solution of $p = N_a/2 + \sqrt{N_a^2/4 + n_i^2}$ gives $1.0006\times10^{21}$). (1 mark)</p>
<p>$n = n_i^2/p = (2.4\times10^{19})^2/10^{21} = 5.76\times10^{17}$ m$^{-3}$. (1 mark)</p>
<p>$\sigma = e(n\mu_e + p\mu_h) = 1.602\times10^{-19}(5.76\times10^{17}\times0.39 + 10^{21}\times0.19) = 30.5$ S m$^{-1}$. (2 marks)</p>
<p>Ge's $n_i$ is about 1600 times larger than Si's (smaller gap, 0.66 eV), so $N_a$ is only about 40 times $n_i$ and the minority carriers are not completely negligible. (1 mark)</p>`},
    {q: 'List the applications of semiconductors (elemental and compound). Explain why silicon dominates electronics while GaAs is used for LEDs and high-frequency devices.', m: 5, ans: String.raw`<p><b>Applications (3 marks):</b> diodes and rectifiers; transistors and MOSFET switches; integrated circuits (processors, memory); power devices (SCR, IGBT); solar cells and photodiodes; LEDs and laser diodes; sensors and thermistors; 5G and microwave chips.</p>
<p><b>Si vs GaAs (2 marks):</b> Si is abundant, cheap, forms a stable insulating oxide (SiO$_2$) for MOS devices, and has a convenient 1.12 eV gap. GaAs has a direct 1.42 eV gap (efficient light emission, about 873 nm) and much higher electron mobility, so it suits LEDs, lasers and microwave ICs, but it is costlier and has no good native oxide.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var fmt = function (x) { if (!isFinite(x)) return '-'; var a = Math.abs(x); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return x.toExponential(3); return String(+x.toPrecision(4)); };
    var go = function () {
      var t = q('sc-type').value, ni = parseFloat(q('sc-ni').value), N = parseFloat(q('sc-N').value) || 0;
      var me = parseFloat(q('sc-me').value), mh = parseFloat(q('sc-mh').value), e = 1.602e-19, n, p;
      var out = q('sc-out');
      if (!(ni > 0) || !(me > 0) || !(mh > 0) || N < 0) { out.textContent = 'Enter positive numbers (for example 1.5e16).'; return; }
      if (t === 'i') { n = ni; p = ni; }
      else { var maj = N / 2 + Math.sqrt(N * N / 4 + ni * ni), mino = ni * ni / maj; if (t === 'n') { n = maj; p = mino; } else { p = maj; n = mino; } }
      var s = e * (n * me + p * mh);
      out.innerHTML = 'n = ' + fmt(n) + ' m^-3, p = ' + fmt(p) + ' m^-3<br>conductivity = ' + fmt(s) + ' S/m<br>resistivity = ' + fmt(1 / s) + ' ohm m' +
        '<br>check: n x p = ' + fmt(n * p) + ' (should equal ni^2 = ' + fmt(ni * ni) + ')' +
        (t !== 'i' ? '<br>ratio to intrinsic conductivity: ' + fmt(s / (e * ni * (me + mh))) : '');
    };
    q('sc-go').addEventListener('click', go);
    go();
  }
});


COURSE.lessons.push({
  id: 'm3-3',
  mod: 3,
  title: 'Superconductors',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Below a critical temperature some materials lose all electrical resistance and push magnetic fields out of themselves. These two effects power MRI scanners, maglev trains and quantum computers.</p>

<h2>1. Zero resistance and the critical temperature</h2>
<div class="box def"><p class="t">Definitions (FAT F1 2025-26 asked for these)</p>
<ul><li><b>Superconductor:</b> a material whose dc electrical resistance becomes exactly zero below a critical temperature and which expels magnetic flux from its interior (Meissner effect).</li>
<li><b>Critical temperature $T_c$:</b> the temperature below which the material is superconducting (in zero field).</li>
<li><b>Critical magnetic field $H_c$:</b> the smallest applied field that destroys superconductivity at a given $T$; it is largest at 0 K and zero at $T_c$.</li>
<li><b>Critical current density $J_c$:</b> the largest current per unit cross-section the material can carry without losing superconductivity (A m$^{-2}$).</li></ul></div>
<svg viewBox="0 0 600 260" class="fig" role="img" aria-label="Resistance against temperature for a normal metal and for lead, which drops to zero at 7.2 K">
<line x1="60" y1="215" x2="570" y2="215" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="215" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/>
<polygon points="570,210 580,215 570,220" fill="currentColor"/><polygon points="55,20 60,10 65,20" fill="currentColor"/>
<text x="575" y="235" text-anchor="end" font-size="12" class="t-mute">temperature T (K)</text>
<text x="68" y="18" font-size="12" class="t-mute">resistance R</text>
<path d="M60,160 C120,160 160,155 200,145 L560,45" fill="none" class="s-blue" stroke-width="3"/>
<line x1="60" y1="160" x2="40" y2="160" class="s-blue" stroke-width="1" stroke-dasharray="3 3"/>
<text x="400" y="70" text-anchor="end" font-size="12" class="t-blue">normal metal (Cu): residual R at 0 K</text>
<path d="M560,60 L230,132 L230,213 L62,213" fill="none" class="s-purple" stroke-width="3"/>
<circle cx="230" cy="132" r="5" class="d-purple"/>
<text x="240" y="128" font-size="12" class="t-purple">1.2 µΩ just above Tc</text>
<line x1="230" y1="132" x2="230" y2="215" class="s-purple" stroke-width="1"/>
<text x="230" y="232" text-anchor="middle" font-size="12" class="t-purple">Tc = 7.2 K</text>
<circle cx="135" cy="213" r="5" class="d-green"/>
<text x="135" y="200" text-anchor="middle" font-size="12" class="t-green">4.2 K: R = 0</text>
<text x="565" y="185" text-anchor="end" font-size="12" class="t-purple">superconductor (Pb): sharp drop to zero</text>
</svg>

<p>In 1911 Kamerlingh Onnes cooled mercury with liquid helium and found its resistance fell sharply to zero at 4.2 K. The temperature at which this happens is the <b>critical (transition) temperature $T_c$</b>. A current started in a superconducting ring keeps flowing for years with no measurable decay (a persistent current).</p>
<div class="tw"><table>
<tr><th>Material</th><th>$T_c$ (K)</th><th>Note</th></tr>
<tr><td>Hg</td><td>4.2</td><td>first superconductor</td></tr>
<tr><td>Pb</td><td>7.2</td><td>type I</td></tr>
<tr><td>Nb</td><td>9.2</td><td>highest $T_c$ element at normal pressure</td></tr>
<tr><td>NbTi alloy</td><td>about 10</td><td>MRI and LHC magnet wire</td></tr>
<tr><td>Nb$_3$Sn</td><td>18</td><td>high-field magnets</td></tr>
<tr><td>MgB$_2$</td><td>39</td><td>cheap, light</td></tr>
<tr><td>YBa$_2$Cu$_3$O$_7$ (YBCO)</td><td>92</td><td>high-$T_c$ cuprate, works in liquid N$_2$ (77 K)</td></tr>
</table></div>
<p>Copper, silver and gold have not been found to superconduct even close to 0 K, and ferromagnets like Fe do not superconduct at normal pressure.</p>

<h2>2. Meissner effect</h2>
<p>When a superconductor is cooled below $T_c$ in a magnetic field, it <b>expels the field</b> from its interior: $B = 0$ inside. Since $B = \mu_0(H + M) = 0$, we get $M = -H$, i.e. $\chi = -1$: a superconductor is a <b>perfect diamagnet</b>. This is what makes a magnet levitate above a cooled YBCO pellet.</p>
<svg viewBox="0 0 440 200" class="fig" role="img" aria-label="Meissner effect: magnetic field lines pass through a normal metal but are expelled by a superconductor"><line x1="15.0" y1="45.0" x2="181.0" y2="45.0" stroke="currentColor" stroke-width="1"/><polygon points="185.0,45.0 180.0,42.8 180.0,47.2" fill="currentColor" stroke="none"/><line x1="15.0" y1="62.0" x2="181.0" y2="62.0" stroke="currentColor" stroke-width="1"/><polygon points="185.0,62.0 180.0,59.8 180.0,64.2" fill="currentColor" stroke="none"/><line x1="15.0" y1="78.0" x2="181.0" y2="78.0" stroke="currentColor" stroke-width="1"/><polygon points="185.0,78.0 180.0,75.8 180.0,80.2" fill="currentColor" stroke="none"/><line x1="15.0" y1="112.0" x2="181.0" y2="112.0" stroke="currentColor" stroke-width="1"/><polygon points="185.0,112.0 180.0,109.8 180.0,114.2" fill="currentColor" stroke="none"/><line x1="15.0" y1="128.0" x2="181.0" y2="128.0" stroke="currentColor" stroke-width="1"/><polygon points="185.0,128.0 180.0,125.8 180.0,130.2" fill="currentColor" stroke="none"/><line x1="15.0" y1="145.0" x2="181.0" y2="145.0" stroke="currentColor" stroke-width="1"/><polygon points="185.0,145.0 180.0,142.8 180.0,147.2" fill="currentColor" stroke="none"/><circle cx="100.0" cy="95.0" r="32" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="1.5"/><text x="100.0" y="178.0" fill="currentColor" stroke="none" font-size="11" text-anchor="middle" font-weight="bold">T above Tc: normal metal</text><text x="100.0" y="193.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle">field lines pass through</text><line x1="245.0" y1="45.0" x2="411.0" y2="45.0" stroke="currentColor" stroke-width="1"/><polygon points="415.0,45.0 410.0,42.8 410.0,47.2" fill="currentColor" stroke="none"/><path d="M245,62 L270,62 Q330,29.675 390,62 L410,62" fill="none" stroke="currentColor" stroke-width="1"/><polygon points="415.0,62.0 410.0,59.8 410.0,64.2" fill="currentColor" stroke="none"/><path d="M245,78 L270,78 Q330,34.875 390,78 L410,78" fill="none" stroke="currentColor" stroke-width="1"/><polygon points="415.0,78.0 410.0,75.8 410.0,80.2" fill="currentColor" stroke="none"/><path d="M245,112 L270,112 Q330,155.125 390,112 L410,112" fill="none" stroke="currentColor" stroke-width="1"/><polygon points="415.0,112.0 410.0,109.8 410.0,114.2" fill="currentColor" stroke="none"/><path d="M245,128 L270,128 Q330,160.325 390,128 L410,128" fill="none" stroke="currentColor" stroke-width="1"/><polygon points="415.0,128.0 410.0,125.8 410.0,130.2" fill="currentColor" stroke="none"/><line x1="245.0" y1="145.0" x2="411.0" y2="145.0" stroke="currentColor" stroke-width="1"/><polygon points="415.0,145.0 410.0,142.8 410.0,147.2" fill="currentColor" stroke="none"/><circle cx="330.0" cy="95.0" r="32" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="1.5"/><text x="330.0" y="178.0" fill="currentColor" stroke="none" font-size="11" text-anchor="middle" font-weight="bold">T below Tc: superconductor</text><text x="330.0" y="193.0" fill="currentColor" stroke="none" font-size="10" text-anchor="middle">field expelled (B = 0 inside)</text></svg>

<h2>3. Critical field and critical current</h2>
<svg viewBox="0 0 600 260" class="fig" role="img" aria-label="Critical field against temperature: a parabola separating the superconducting state below from the normal state above">
<rect x="70" y="30" width="480" height="180" class="f-red"/>
<polygon points="70,210 70,40 120,42.7 170,50.6 220,63.9 270,82.5 320,106.4 370,135.6 420,170.2 470,210" class="f-green s-green" stroke-width="3"/>
<line x1="70" y1="210" x2="570" y2="210" stroke="currentColor" stroke-width="1.5"/>
<line x1="70" y1="210" x2="70" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="565" y="230" text-anchor="end" font-size="12" class="t-mute">temperature T</text>
<text x="78" y="18" font-size="12" class="t-mute">applied field H</text>
<text x="60" y="44" text-anchor="end" font-size="12" class="t-green">Hc(0)</text>
<text x="470" y="228" text-anchor="middle" font-size="12" class="t-green">Tc</text>
<text x="200" y="160" text-anchor="middle" font-size="13" class="t-green">superconducting</text>
<text x="200" y="178" text-anchor="middle" font-size="11" class="t-green">R = 0, B = 0 inside</text>
<text x="490" y="48" text-anchor="middle" font-size="13" class="t-red">normal state</text>
<text x="490" y="64" text-anchor="middle" font-size="11" class="t-red">R &gt; 0, field penetrates</text>
<circle cx="270" cy="82.5" r="5" class="d-amber"/>
<text x="282" y="78" font-size="11" class="t-amber">T = Tc/2: Hc = 0.75 Hc(0)</text>
</svg>
<p>The green region is the superconducting phase. Crossing the parabola in any direction (heating, raising the field, or raising the current, which makes its own field) returns the material to the normal state. All three critical values must be respected at once.</p>

<p>A strong enough magnetic field destroys superconductivity. The critical field depends on temperature:</p>
<div class="box formula"><p class="t">Key formulas</p>
$$H_c(T) = H_c(0)\left[1 - \left(\frac{T}{T_c}\right)^2\right]$$
$$\text{Isotope effect: } T_c \propto M^{-1/2} \;\Rightarrow\; \frac{T_{c1}}{T_{c2}} = \sqrt{\frac{M_2}{M_1}}$$
<p>A current also produces a field; the current that produces $H_c$ at the surface is the <b>critical current</b> (Silsbee rule). For a wire of radius $r$: $I_c = 2\pi r H_c$.</p></div>
<p>The isotope effect (heavier isotopes have lower $T_c$) showed that lattice vibrations are involved. In <b>BCS theory</b> (Bardeen, Cooper, Schrieffer, 1957), an electron slightly distorts the lattice of positive ions, and a second electron is attracted to that distortion. The two form a <b>Cooper pair</b>; pairs move through the lattice without scattering, so the resistance is zero.</p>

<h2>4. Type I and type II superconductors</h2>
<div class="tw"><table>
<tr><th>Type I (soft)</th><th>Type II (hard)</th></tr>
<tr><td class="l">One critical field $H_c$; sharp transition</td><td class="l">Two fields $H_{c1}$ and $H_{c2}$; between them a mixed (vortex) state where flux enters in thin tubes</td></tr>
<tr><td class="l">Complete Meissner effect up to $H_c$</td><td class="l">Complete Meissner effect only below $H_{c1}$</td></tr>
<tr><td class="l">Low $H_c$ (below about 0.1 T)</td><td class="l">Very high $H_{c2}$ (tens of tesla)</td></tr>
<tr><td class="l">Mostly pure metals: Hg, Pb, Sn, Al</td><td class="l">Alloys and compounds: NbTi, Nb$_3$Sn, YBCO, MgB$_2$</td></tr>
<tr><td class="l">Little practical use for magnets</td><td class="l">Used for magnets, cables</td></tr>
</table></div>

<h3>Magnetisation of type I and type II superconductors</h3>
<svg viewBox="0 0 600 240" class="fig" role="img" aria-label="Minus M against H for type I and type II superconductors">
<line x1="60" y1="200" x2="570" y2="200" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="200" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="565" y="236" text-anchor="end" font-size="12" class="t-mute">applied field H</text>
<text x="68" y="18" font-size="12" class="t-mute">-M (diamagnetic magnetisation)</text>
<path d="M60,200 L220,60 L220,200" fill="none" class="s-blue" stroke-width="3"/>
<text x="220" y="216" text-anchor="middle" font-size="12" class="t-blue">Hc</text>
<text x="150" y="80" text-anchor="end" font-size="12" class="t-blue">type I</text>
<path d="M60,200 L150,118 C200,150 300,180 520,199" fill="none" class="s-amber" stroke-width="3"/>
<line x1="150" y1="118" x2="150" y2="200" class="s-amber" stroke-width="1" stroke-dasharray="3 3"/>
<text x="150" y="216" text-anchor="middle" font-size="12" class="t-amber">Hc1</text>
<text x="520" y="216" text-anchor="middle" font-size="12" class="t-amber">Hc2</text>
<text x="350" y="160" text-anchor="middle" font-size="12" class="t-amber">type II: mixed (vortex) state</text>
<text x="350" y="60" text-anchor="middle" font-size="11" class="t-mute">full Meissner effect where the line rises (-M = H)</text>
</svg>
<div class="cards"><div class="card2 blue"><b>Type I (soft)</b>one sharp $H_c$, complete flux expulsion, low fields (below about 0.1 T). Hg, Pb, Sn, Al.</div><div class="card2 amber"><b>Type II (hard)</b>$H_{c1}$ and $H_{c2}$, vortex state in between, $H_{c2}$ up to tens of tesla. NbTi, Nb$_3$Sn, YBCO, MgB$_2$.</div></div>
<h2>5. Applications</h2>
<ul>
<li><b>MRI scanners:</b> NbTi coils cooled by liquid He give strong, stable fields (1.5 to 3 T) with no power loss.</li>
<li><b>Maglev trains:</b> superconducting magnets levitate and propel the train (Japan's SCMaglev).</li>
<li><b>Particle accelerators:</b> the LHC uses about 1200 NbTi dipole magnets at 1.9 K.</li>
<li><b>SQUIDs:</b> superconducting quantum interference devices detect tiny magnetic fields (brain activity, geophysics).</li>
<li><b>Power:</b> loss-free cables, fault-current limiters, energy-storage rings (SMES).</li>
<li><b>Quantum computers:</b> superconducting qubits (Josephson junctions).</li>
</ul>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Lead has $T_c = 7.2$ K and critical field $B_c(0) = 0.0803$ T. Find the critical field at 4.2 K (liquid He temperature).</p>
<p class="sol">Solution</p>
<ol><li>$(T/T_c)^2 = (4.2/7.2)^2 = 0.3403$.</li>
<li>$B_c(4.2) = 0.0803(1 - 0.3403) = 0.0803\times0.6597$.</li></ol>
<p class="ans">Answer: $B_c \approx 0.053$ T</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">At what temperature does the critical field of niobium ($T_c = 9.2$ K) fall to half its value at 0 K?</p>
<p class="sol">Solution</p>
<ol><li>$\tfrac12 = 1 - (T/T_c)^2 \Rightarrow (T/T_c)^2 = 0.5$.</li>
<li>$T = T_c\sqrt{0.5} = 9.2\times0.7071$.</li></ol>
<p class="ans">Answer: $T \approx 6.5$ K</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">The $T_c$ of mercury of isotopic mass 199.5 is 4.185 K. Find $T_c$ for the isotope of mass 203.4.</p>
<p class="sol">Solution</p>
<ol><li>$T_{c2} = T_{c1}\sqrt{M_1/M_2} = 4.185\sqrt{199.5/203.4}$.</li>
<li>$\sqrt{0.98083} = 0.99037$.</li></ol>
<p class="ans">Answer: $T_{c2} \approx 4.145$ K (heavier isotope, lower $T_c$)</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Tin has $T_c = 3.72$ K and $H_c(0) = 2.43\times10^{4}$ A m$^{-1}$. Find $H_c$ at 2 K.</p>
<p class="sol">Solution</p>
<ol><li>$(2/3.72)^2 = 0.2891$.</li>
<li>$H_c = 2.43\times10^{4}\times(1 - 0.2891) = 2.43\times10^{4}\times0.7109$.</li></ol>
<p class="ans">Answer: $H_c \approx 1.73\times10^{4}$ A m$^{-1}$</p></div>

<div class="wex"><p class="lab">Worked example 5 (click through)</p>
<p class="q">A niobium wire of diameter 1.0 mm has $T_c = 9.2$ K and $H_c(0) = 1.6\times10^{5}$ A m$^{-1}$. Find the largest current it can carry without resistance at 4.2 K, and the corresponding critical current density.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Critical field at 4.2 K: $(T/T_c)^2 = (4.2/9.2)^2 = 0.2084$.</div>
<div class="st">Step 2. $H_c(4.2) = 1.6\times10^{5}(1 - 0.2084) = 1.27\times10^{5}$ A m$^{-1}$.</div>
<div class="st">Step 3. Silsbee rule: the current whose surface field equals $H_c$ is critical. $I_c = 2\pi rH_c = 2\pi(0.5\times10^{-3})(1.27\times10^{5}) = 398$ A.</div>
<div class="st">Step 4. $J_c = I_c/(\pi r^2) = 398/(7.854\times10^{-7}) = 5.07\times10^{8}$ A m$^{-2}$ (equivalently $J_c = 2H_c/r$).</div>
<div class="st">Step 5. Check: any current above 398 A, or a field above $1.27\times10^{5}$ A m$^{-1}$, or warming above 9.2 K, makes the wire resistive.</div>
</div>
<p class="ans">Answer: $I_c \approx 398$ A, $J_c \approx 5.1\times10^{8}$ A m$^{-2}$</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">A superconductor has $H_c(0) = 6.5\times10^{4}$ A m$^{-1}$ and $H_c = 4.2\times10^{4}$ A m$^{-1}$ at 5 K. Find its critical temperature.</p>
<p class="sol">Solution</p>
<ol><li>$H_c/H_c(0) = 1 - (T/T_c)^2 \Rightarrow (T/T_c)^2 = 1 - 4.2/6.5 = 0.3538$.</li>
<li>$T/T_c = 0.5948 \Rightarrow T_c = 5/0.5948$.</li></ol>
<p class="ans">Answer: $T_c \approx 8.4$ K</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: tin has $T_c = 3.72$ K and $H_c(0) = 2.43\times10^{4}$ A m$^{-1}$. Below what temperature can it stay superconducting in a field of $1.0\times10^{4}$ A m$^{-1}$?</button><div hidden><p>$T = T_c\sqrt{1 - H/H_c(0)} = 3.72\sqrt{1 - 0.4115} = 3.72\times0.7671 = 2.85$ K. Below 2.85 K.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: the $T_c$ of a mercury isotope of mass 199.5 is 4.185 K. What isotopic mass would give $T_c = 4.150$ K?</button><div hidden><p>$M_2 = M_1(T_{c1}/T_{c2})^2 = 199.5(4.185/4.150)^2 = 202.9$. Heavier isotope, lower $T_c$.</p></div></div>
<div class="tool"><p class="tt">Critical field and current <span>$H_c(T) = H_c(0)[1-(T/T_c)^2]$, $I_c = 2\pi rH_c$</span></p>
<div class="row"><label>$T_c$ (K) <input data-x="cf-tc" type="number" value="9.2" step="any"></label><label>$H_c(0)$ (A/m) <input data-x="cf-h0" value="1.6e5" size="9"></label></div>
<div class="row"><label>T (K) <input data-x="cf-t" type="number" value="4.2" step="any"></label><label>wire diameter (mm) <input data-x="cf-d" type="number" value="1" step="any"></label><button class="btn p" data-x="cf-go">Calculate</button></div>
<div class="out" data-x="cf-out"></div></div>
<h3>History and YBCO (your class slides)</h3>
<ul>
<li>1911: Kamerlingh Onnes (who first liquefied helium) finds the resistance of Hg vanish at 4.2 K (Nobel 1913). 1933: Meissner and Ochsenfeld find superconductors expel magnetic flux. 1986: Bednorz and Müller discover high-$T_c$ cuprates (Nobel 1987); soon after, YBCO and BSCCO (Bi$_2$Sr$_2$Ca$_2$Cu$_3$O$_{10}$, $T_c \approx 110$ K) exceed 77 K.</li>
<li><b>YBa$_2$Cu$_3$O$_7$ (YBCO, "Y123")</b>: a layered perovskite-type copper oxide ceramic. Characteristics: $T_c \approx 92$ K, so cheap liquid nitrogen (77 K) is enough; type II with very high upper critical field; supercurrent flows in the CuO$_2$ planes (strongly anisotropic); brittle ceramic, so it is made as thin films or coated tapes; properties depend on the oxygen content (YBa$_2$Cu$_3$O$_{7-\delta}$, $\delta \approx 0$ is best).</li>
<li><b>Applications of YBCO and other superconductors:</b> (1) loss-free power cables and fault current limiters; (2) superconducting magnetic energy storage (SMES); (3) magnetic levitation (maglev, levitation demos on YBCO pellets); (4) MRI/NMR magnets; (5) SQUID magnetometers and Josephson junctions (two superconductors separated by a thin insulator; RSFQ logic); (6) superconducting qubits in quantum computers; (7) LHC and fusion (ITER) magnets; (8) compact motors and generators for ships.</li>
</ul>

<div class="wex"><p class="lab">Worked example 7 (FAT F1 2025-26, Q02b)</p>
<p class="q">A lead superconductor has $T_c = 7.2$ K. If its resistance is 1.2 $\mu\Omega$ just above $T_c$, what is its resistance at 4.2 K?</p>
<p class="sol">Solution</p>
<ol><li>4.2 K is below $T_c$ = 7.2 K, so lead is in the superconducting state (assuming no field above $H_c$ and current below $J_c$).</li>
<li>In the superconducting state the dc resistance falls abruptly to zero; it does not scale down gradually with temperature.</li></ol>
<p class="ans">Answer: $R = 0$ at 4.2 K</p></div>


<div class="box exam"><p class="t">Asked in FAT F1 2025-26 (Q02, Q10b) and FAT G1 Nov 2025 (Q3)</p>
<p>Definitions of $T_c$, $H_c$, $J_c$ with a one-line numerical (resistance of Pb at 4.2 K); the resistivity-temperature diagram of a superconductor; characteristics and five applications of YBa$_2$Cu$_3$O$_7$. All three are in this lesson's exam bank with model answers.</p></div>
<div class="box tip"><p class="t">Exam tip</p>
<ul><li>For "resistivity vs temperature" always draw both curves: the normal metal levelling at a residual value and the superconductor dropping vertically at $T_c$. Label $T_c$ on the axis.</li>
<li>In a numerical asking for $R$ below $T_c$, the answer is exactly zero; do not scale the resistance with temperature.</li>
<li>Remember the square in $H_c(T)$, and that at $T = T_c/2$ the field is $0.75\,H_c(0)$.</li></ul></div>
<div class="tw"><table>
<tr><th>Property</th><th>Normal state ($T \gt T_c$)</th><th>Superconducting state ($T \lt T_c$)</th></tr>
<tr><td class="l">dc resistance</td><td class="r">finite</td><td class="g">exactly zero</td></tr>
<tr><td class="l">Magnetic field inside</td><td class="r">penetrates</td><td class="g">expelled, $B = 0$ (Meissner)</td></tr>
<tr><td class="l">Susceptibility</td><td class="y">small (para or dia)</td><td class="b">$\chi = -1$, perfect diamagnet</td></tr>
<tr><td class="l">Charge carriers</td><td class="y">single electrons, scattered</td><td class="b">Cooper pairs, not scattered</td></tr>
<tr><td class="l">Entropy</td><td class="y">higher</td><td class="b">lower (more ordered)</td></tr>
</table></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing $H_c = H_0(1 - T/T_c)$. The ratio is <b>squared</b>.</li>
<li>Thinking the Meissner effect is just a consequence of zero resistance. A perfect conductor would trap the field it had when cooled; a superconductor actively expels it.</li>
<li>Isotope effect upside down: heavier isotope gives lower $T_c$ ($T_c \propto M^{-1/2}$).</li>
<li>Saying YBCO works at room temperature. It needs cooling below 92 K, which liquid N$_2$ (77 K) provides cheaply.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$T_c$ of Hg, Pb, Nb, YBCO</div><div class="bk">4.2 K, 7.2 K, 9.2 K, 92 K.</div></div>
<div class="flip"><div class="fr">Meissner effect</div><div class="bk">Flux is expelled below $T_c$: $B = 0$ inside, $\chi = -1$ (perfect diamagnet).</div></div>
<div class="flip"><div class="fr">$H_c(T)$</div><div class="bk">$H_c(0)[1 - (T/T_c)^2]$; zero at $T_c$.</div></div>
<div class="flip"><div class="fr">Isotope effect</div><div class="bk">$T_c \propto M^{-1/2}$: heavier isotope, lower $T_c$. Points to lattice (phonon) involvement.</div></div>
<div class="flip"><div class="fr">Cooper pair</div><div class="bk">Two electrons bound through a lattice distortion; pairs move without scattering (BCS theory).</div></div>
<div class="flip"><div class="fr">Type II fields</div><div class="bk">$H_{c1}$ (flux starts to enter as vortices) and $H_{c2}$ (normal state).</div></div>
<div class="flip"><div class="fr">Why YBCO matters</div><div class="bk">$T_c \approx 92$ K, above 77 K, so cheap liquid nitrogen cools it.</div></div>
<div class="flip"><div class="fr">Resistance of Pb at 4.2 K if 1.2 µΩ just above 7.2 K?</div><div class="bk">Zero (superconducting state).</div></div>
</div>
`,
  quiz: [
    {q: 'The Meissner effect shows that a superconductor is', o: ['a perfect paramagnet', 'a perfect diamagnet ($\\chi = -1$)', 'ferromagnetic', 'an insulator'], a: 1, w: 'It expels the field, B = 0 inside, so M = -H and susceptibility is -1.'},
    {q: 'Which superconductor can be cooled with liquid nitrogen?', o: ['Hg', 'Pb', 'NbTi', 'YBCO'], a: 3, w: 'YBCO has Tc of about 92 K, above 77 K.'},
    {q: String.raw`For a superconductor at $T = T_c$, the critical field is`, o: ['maximum', String.raw`$H_c(0)/2$`, 'zero', 'infinite'], a: 2, w: String.raw`$H_c = H_0[1-1] = 0$.`},
    {q: 'The carriers of supercurrent in BCS theory are', o: ['single electrons', 'holes', 'Cooper pairs', 'phonons'], a: 2, w: 'Two electrons bound via lattice vibrations form a Cooper pair.'},
    {q: 'Type II superconductors differ from type I because they', o: ['have only one critical field', 'have two critical fields and a vortex (mixed) state', 'do not show zero resistance', 'are always pure elements'], a: 1, w: 'Between Hc1 and Hc2 flux penetrates as vortices; this allows very high fields.'},
    {q: 'MRI magnets are usually wound with', o: ['copper', 'YBCO tape', 'NbTi wire', 'iron'], a: 2, w: 'NbTi is a ductile type II superconductor cooled by liquid helium.'},
    {q: String.raw`At $T = T_c/2$ the critical field equals`, o: [String.raw`$0.5\,H_c(0)$`, String.raw`$0.25\,H_c(0)$`, String.raw`$0.75\,H_c(0)$`, String.raw`$H_c(0)$`], a: 2, w: String.raw`$1 - (1/2)^2 = 0.75$. The answer 0.5 comes from forgetting the square.`},
    {q: String.raw`A lead sample has 1.2 $\mu\Omega$ just above $T_c$ = 7.2 K. At 4.2 K (no field) its resistance is`, o: [String.raw`0.70 $\mu\Omega$`, String.raw`1.2 $\mu\Omega$`, 'zero', String.raw`0.41 $\mu\Omega$`], a: 2, w: 'Below Tc the dc resistance is exactly zero; it does not scale with temperature (FAT F1 2025-26).'},
    {q: 'Which of these does NOT destroy superconductivity?', o: ['heating above Tc', 'a field above Hc', 'a current above Ic', 'cooling further below Tc'], a: 3, w: 'Cooling deeper only raises Hc and Jc; the other three cross the critical boundary.'},
    {q: 'Which element is NOT superconducting even near 0 K at normal pressure?', o: ['Lead', 'Niobium', 'Copper', 'Mercury'], a: 2, w: 'Cu, Ag and Au are such good normal conductors (weak electron-phonon coupling) that they never superconduct.'},
    {q: 'The first superconductor discovered (1911) was', o: ['lead', 'mercury', 'niobium', 'YBCO'], a: 1, w: 'Kamerlingh Onnes saw Hg resistance vanish at 4.2 K after liquefying helium.'},
    {q: 'In type II superconductors, between Hc1 and Hc2 the material is in the', o: ['normal state', 'Meissner state with full expulsion', 'mixed (vortex) state', 'ferromagnetic state'], a: 2, w: 'Flux enters as quantised vortex tubes surrounded by superconducting material.'},
    {q: String.raw`Using $I_c = 2\pi rH_c$, a wire of radius 0.5 mm with $H_c = 10^{5}$ A m$^{-1}$ has $I_c$ about`, o: ['31 A', '314 A', '3140 A', '50 A'], a: 1, w: String.raw`$2\pi\times0.5\times10^{-3}\times10^{5} = 314$ A. Using the diameter instead of the radius would give 628 A.`},
    {q: 'High-temperature cuprate superconductors such as YBCO are', o: ['ductile metals', 'layered ceramic oxides with CuO2 planes', 'organic polymers', 'type I elements'], a: 1, w: 'They are brittle ceramics, so they are made as thin films or coated tapes.'}
  ],
  exam: [
    {q: 'What are superconductors? Explain the Meissner effect, critical field and critical temperature. Distinguish type I and type II superconductors and list four applications.', m: 10, ans: String.raw`<p><b>Superconductor:</b> a material whose electrical resistance falls abruptly to zero below a critical temperature $T_c$ (Hg 4.2 K, Nb 9.2 K, YBCO 92 K).</p>
<p><b>Meissner effect:</b> when cooled below $T_c$ in a field, the material expels the magnetic flux, $B = 0$ inside, $\chi = -1$ (perfect diamagnetism). Diagram: field lines pass through above $T_c$ and bend around below $T_c$. This causes magnetic levitation.</p>
<p><b>Critical field:</b> the field above which superconductivity is destroyed: $H_c(T) = H_c(0)[1-(T/T_c)^2]$. A current that produces $H_c$ at the surface (the critical current) also destroys it.</p>
<p><b>Critical temperature:</b> the temperature below which resistance is zero; it depends on isotopic mass, $T_c \propto M^{-1/2}$.</p>
<p><b>Type I vs II:</b> type I (Pb, Hg, Sn): single $H_c$, sharp transition, complete Meissner effect, low fields. Type II (NbTi, Nb$_3$Sn, YBCO): two fields $H_{c1}$, $H_{c2}$, a mixed vortex state between them, very high $H_{c2}$, used for magnets.</p>
<p><b>Applications:</b> MRI magnets, maglev trains, SQUID magnetometers, particle accelerator magnets, loss-free power cables, superconducting qubits.</p>`},
    {q: 'A superconductor has $T_c = 9.2$ K and $H_c(0) = 1.6\times10^{5}$ A m$^{-1}$. Find (a) $H_c$ at 6 K, (b) the critical current for a wire of diameter 1 mm at 6 K.', m: 5, ans: String.raw`<p>(a) $(6/9.2)^2 = 0.4253$; $H_c = 1.6\times10^{5}\times0.5747 = 9.20\times10^{4}$ A m$^{-1}$.</p>
<p>(b) $I_c = 2\pi r H_c = 2\pi(0.5\times10^{-3})(9.20\times10^{4}) = 289$ A.</p>`},
    {q: 'Explain the isotope effect and how BCS theory accounts for zero resistance. A metal of isotopic mass 26.91 has $T_c = 1.180$ K. Predict $T_c$ for an isotope of mass 32.13.', m: 5, ans: String.raw`<p>The isotope effect: $T_c \propto M^{-1/2}$, so lattice vibrations (phonons) take part in superconductivity. BCS: an electron attracts the positive ions as it passes, creating a region of positive charge that attracts a second electron; the bound pair (Cooper pair) has zero net momentum and condenses into one coherent state that moves without scattering, giving zero resistance.</p>
<p>$T_{c2} = 1.180\sqrt{26.91/32.13} = 1.180\times0.9152 = 1.080$ K.</p>`},
    {q: String.raw`(FAT F1 2025-26, Q02, 5 marks) (a) Define critical temperature ($T_c$), critical magnetic field ($H_c$) and critical current density ($J_c$). (b) A lead superconductor has $T_c$ = 7.2 K. If its resistance is 1.2 $\mu\Omega$ just above $T_c$, what will be its resistance at 4.2 K?`, m: 5, ans: String.raw`<p>(a) $T_c$: the temperature below which a material loses all dc electrical resistance and becomes superconducting. $H_c$: the minimum applied magnetic field that destroys superconductivity at a given temperature, $H_c(T) = H_c(0)[1 - (T/T_c)^2]$. $J_c$: the maximum current density a superconductor can carry without returning to the normal state (the current's own field reaches $H_c$ at the surface).</p><p>(b) 4.2 K &lt; 7.2 K, so lead is superconducting: $R = 0$ (the resistance drops abruptly to zero below $T_c$).</p>`},
    {q: String.raw`(FAT F1 2025-26, Q10b, 5 marks) Define a superconductor. Describe the variation of its electrical resistivity with temperature and illustrate with a suitable diagram.`, m: 5, ans: String.raw`<p>A superconductor is a material whose dc resistance becomes exactly zero below a critical temperature $T_c$, and which expels magnetic flux (Meissner effect, $\chi = -1$).</p><p>Diagram: $\rho$ vs $T$. For a normal metal $\rho$ falls linearly with cooling and levels off at a residual value $\rho_0$ near 0 K (impurity scattering). For a superconductor $\rho$ follows the same curve down to $T_c$, then drops abruptly (within a few mK for pure metals) to zero and stays zero below $T_c$. Examples: Hg 4.2 K, Pb 7.2 K, YBCO 92 K.</p>`},
    {q: String.raw`(FAT G1 Nov 2025, Q3, 10 marks) Discuss the unique characteristics and five applications of the compound YBa$_2$Cu$_3$O$_7$.`, m: 10, ans: String.raw`<p><b>Characteristics (5):</b> YBCO ("123" compound) is a ceramic cuprate with a layered, oxygen-deficient perovskite structure (CuO$_2$ planes and Cu-O chains between Y and Ba layers). It is a high-temperature superconductor with $T_c \approx 92$ K, above the boiling point of liquid nitrogen (77 K), so it can be cooled cheaply. It is a type II superconductor with very high upper critical field and high critical current density in films; conduction is anisotropic (mainly in the CuO$_2$ planes); superconductivity depends on oxygen stoichiometry (YBa$_2$Cu$_3$O$_{7-\delta}$, $\delta$ near 0); it shows the Meissner effect strongly (levitation of a magnet); it is brittle, so it is used as thin films and coated-conductor tapes. It was discovered in 1987 following Bednorz and Müller's 1986 cuprate discovery.</p>
<p><b>Five applications (5):</b> (1) superconducting power cables and fault-current limiters; (2) high-field magnets (MRI/NMR inserts, fusion magnets); (3) maglev levitation and bearings; (4) SQUID sensors and microwave filters for mobile base stations; (5) superconducting magnetic energy storage, motors and generators (ship propulsion).</p>`},
    {q: String.raw`(CAT-style, 5 marks) A niobium wire of diameter 1 mm has $T_c$ = 9.2 K and $H_c(0) = 1.6\times10^{5}$ A m$^{-1}$. Find the critical field and the critical current at 4.2 K, and the critical current density.`, m: 5, ans: String.raw`<p>$H_c(4.2) = 1.6\times10^{5}[1 - (4.2/9.2)^2] = 1.6\times10^{5}\times0.7916 = 1.27\times10^{5}$ A m$^{-1}$. (2 marks)</p><p>$I_c = 2\pi rH_c = 2\pi(0.5\times10^{-3})(1.27\times10^{5}) = 398$ A. (2 marks)</p><p>$J_c = I_c/\pi r^2 = 398/7.854\times10^{-7} = 5.07\times10^{8}$ A m$^{-2}$. (1 mark)</p>`},
    {q: 'With neat diagrams, explain (a) the critical field versus temperature curve and (b) the magnetisation curves of type I and type II superconductors. Why are type II materials used in magnets?', m: 10, ans: String.raw`<p><b>(a) 4 marks.</b> Plot $H$ against $T$: a parabola $H_c(T) = H_c(0)[1-(T/T_c)^2]$ from $H_c(0)$ at 0 K to zero at $T_c$. Below the curve the material is superconducting; above it, normal. Increasing the field at fixed $T$ or warming at fixed field crosses the boundary.</p>
<p><b>(b) 4 marks.</b> Plot $-M$ against $H$. Type I: $-M = H$ (complete flux expulsion) up to $H_c$, then $M$ drops abruptly to zero. Type II: complete expulsion up to $H_{c1}$; between $H_{c1}$ and $H_{c2}$ flux enters as vortices (mixed state) and $-M$ falls gradually; above $H_{c2}$ normal.</p>
<p><b>Magnets (2 marks):</b> type II materials (NbTi, Nb$_3$Sn, YBCO) keep zero resistance up to very high $H_{c2}$ (tens of tesla) and, with pinned vortices, carry high $J_c$; type I materials lose superconductivity below about 0.1 T.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var fmt = function (x) { var a = Math.abs(x); return (a !== 0 && (a < 1e-2 || a >= 1e4)) ? x.toExponential(3) : String(+x.toPrecision(4)); };
    var go = function () {
      var tc = parseFloat(q('cf-tc').value), h0 = parseFloat(q('cf-h0').value), t = parseFloat(q('cf-t').value), d = parseFloat(q('cf-d').value), out = q('cf-out');
      if (!(tc > 0) || !(h0 > 0) || !(t >= 0) || !(d > 0)) { out.textContent = 'Enter positive numbers (Tc, Hc(0), diameter) and T of 0 or more.'; return; }
      if (t >= tc) { out.textContent = 'T is not below Tc: the material is in the normal state, Hc = 0 and R is not zero.'; return; }
      var hc = h0 * (1 - (t / tc) * (t / tc)), r = d / 2000, ic = 2 * Math.PI * r * hc, jc = ic / (Math.PI * r * r);
      out.textContent = 'Hc(T) = ' + fmt(hc) + ' A/m (' + (100 * hc / h0).toFixed(1) + ' % of Hc(0)); Bc = ' + fmt(4e-7 * Math.PI * hc) + ' T; Ic = ' + fmt(ic) + ' A; Jc = ' + fmt(jc) + ' A/m^2.';
    };
    q('cf-go').addEventListener('click', go);
    go();
  }
});


COURSE.lessons.push({
  id: 'm3-4',
  mod: 3,
  title: 'Magnetic materials and data storage',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Magnetism in materials comes from unpaired electrons. How their tiny magnetic moments line up (not at all, randomly, all together, or in opposition) decides whether a material is dia-, para-, ferro- or antiferromagnetic, and that decides whether it can store your data.</p>

<h2>1. Where magnetism comes from</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Magnetic field strength $H$:</b> the applied magnetising field (A m$^{-1}$).</li>
<li><b>Magnetisation $M$:</b> magnetic moment per unit volume of the material (A m$^{-1}$).</li>
<li><b>Magnetic induction (flux density) $B$:</b> total field inside the material, $B = \mu_0(H + M)$ (tesla).</li>
<li><b>Susceptibility $\chi = M/H$</b> (no unit) and <b>relative permeability $\mu_r = 1 + \chi$</b>.</li>
<li><b>Curie temperature $T_C$ / Néel temperature $T_N$:</b> the temperature above which a ferro(ferri)magnet / an antiferromagnet loses its spontaneous order and becomes paramagnetic.</li>
<li><b>Bohr magneton:</b> the natural unit of atomic moment, $\mu_B = 9.274\times10^{-24}$ J T$^{-1}$ (moment of one electron spin).</li></ul></div>

<p>Every electron has a spin magnetic moment (and an orbital one). In a filled orbital the two spins are paired and cancel. Only <b>unpaired electrons</b> give an atom a permanent moment. For transition-metal ions the spin-only formula estimates it:</p>
<div class="box formula"><p class="t">Key formulas</p>
$$\mu_{\text{s}} = \sqrt{n(n+2)}\ \text{BM} \qquad (n = \text{number of unpaired electrons})$$
$$B = \mu_0(H + M), \qquad M = \chi H, \qquad \mu_r = 1 + \chi, \qquad \mu_0 = 4\pi\times10^{-7}\ \text{H m}^{-1}$$
$$\text{Curie law (para): } \chi = \frac{C}{T} \qquad \text{Curie-Weiss (ferro, } T \gt T_C\text{): } \chi = \frac{C}{T - \theta} \qquad \text{antiferro } (T \gt T_N)\text{: } \chi = \frac{C}{T + \theta}$$
<p>$H$ = applied field (A m$^{-1}$), $M$ = magnetisation (A m$^{-1}$), $\chi$ = susceptibility (dimensionless), $T_C$ = Curie temperature, $T_N$ = Néel temperature.</p></div>

<h2>2. The five kinds of magnetic behaviour</h2>
<svg viewBox="0 0 600 215" class="fig" role="img" aria-label="Spin arrangements in diamagnetic, paramagnetic, ferromagnetic, antiferromagnetic and ferrimagnetic materials">
<rect x="6" y="8" width="112" height="140" rx="8" class="s-gray f-gray" stroke-width="1.5"/>
<circle cx="28" cy="35" r="6" class="s-gray f-bg" stroke-width="1.5"/>
<circle cx="28" cy="75" r="6" class="s-gray f-bg" stroke-width="1.5"/>
<circle cx="28" cy="115" r="6" class="s-gray f-bg" stroke-width="1.5"/>
<circle cx="62" cy="35" r="6" class="s-gray f-bg" stroke-width="1.5"/>
<circle cx="62" cy="75" r="6" class="s-gray f-bg" stroke-width="1.5"/>
<circle cx="62" cy="115" r="6" class="s-gray f-bg" stroke-width="1.5"/>
<circle cx="96" cy="35" r="6" class="s-gray f-bg" stroke-width="1.5"/>
<circle cx="96" cy="75" r="6" class="s-gray f-bg" stroke-width="1.5"/>
<circle cx="96" cy="115" r="6" class="s-gray f-bg" stroke-width="1.5"/>
<text x="62" y="166" text-anchor="middle" font-size="12" class="t-gray">Diamagnetic</text>
<text x="62" y="181" text-anchor="middle" font-size="10" class="t-mute">no permanent moments</text>
<text x="62" y="194" text-anchor="middle" font-size="10" class="t-mute">all electrons paired</text>
<text x="62" y="208" text-anchor="middle" font-size="10" class="t-mute">χ ≈ −10⁻⁵</text>
<rect x="124" y="8" width="112" height="140" rx="8" class="s-amber f-amber" stroke-width="1.5"/>
<line x1="136.2" y1="30.1" x2="155.8" y2="39.9" class="s-amber" stroke-width="2.5"/><polygon points="160.3,42.2 154.0,43.5 157.6,36.3" class="d-amber"/>
<line x1="137.1" y1="81.4" x2="154.9" y2="68.6" class="s-amber" stroke-width="2.5"/><polygon points="159.0,65.7 157.3,71.8 152.6,65.3" class="d-amber"/>
<line x1="154.9" y1="108.6" x2="137.1" y2="121.4" class="s-amber" stroke-width="2.5"/><polygon points="133.0,124.3 134.7,118.2 139.4,124.7" class="d-amber"/>
<line x1="175.2" y1="44.9" x2="184.8" y2="25.1" class="s-amber" stroke-width="2.5"/><polygon points="187.0,20.6 188.4,26.9 181.2,23.4" class="d-amber"/>
<line x1="182.5" y1="64.3" x2="177.5" y2="85.7" class="s-amber" stroke-width="2.5"/><polygon points="176.4,90.6 173.6,84.8 181.4,86.6" class="d-amber"/>
<line x1="171.8" y1="107.7" x2="188.2" y2="122.3" class="s-amber" stroke-width="2.5"/><polygon points="192.0,125.6 185.6,125.3 190.9,119.3" class="d-amber"/>
<line x1="210.1" y1="45.3" x2="217.9" y2="24.7" class="s-amber" stroke-width="2.5"/><polygon points="219.7,20.1 221.7,26.1 214.2,23.3" class="d-amber"/>
<line x1="214.5" y1="64.0" x2="213.5" y2="86.0" class="s-amber" stroke-width="2.5"/><polygon points="213.3,91.0 209.5,85.8 217.5,86.2" class="d-amber"/>
<line x1="211.4" y1="125.7" x2="216.6" y2="104.3" class="s-amber" stroke-width="2.5"/><polygon points="217.7,99.4 220.5,105.2 212.7,103.4" class="d-amber"/>
<text x="180" y="166" text-anchor="middle" font-size="12" class="t-amber">Paramagnetic</text>
<text x="180" y="181" text-anchor="middle" font-size="10" class="t-mute">random moments</text>
<text x="180" y="194" text-anchor="middle" font-size="10" class="t-mute">no order</text>
<text x="180" y="208" text-anchor="middle" font-size="10" class="t-mute">χ = C/T</text>
<rect x="242" y="8" width="112" height="140" rx="8" class="s-green f-green" stroke-width="1.5"/>
<line x1="264.0" y1="47.0" x2="264.0" y2="23.0" class="s-green" stroke-width="2.5"/><polygon points="264.0,18.0 268.0,23.0 260.0,23.0" class="d-green"/>
<line x1="264.0" y1="87.0" x2="264.0" y2="63.0" class="s-green" stroke-width="2.5"/><polygon points="264.0,58.0 268.0,63.0 260.0,63.0" class="d-green"/>
<line x1="264.0" y1="127.0" x2="264.0" y2="103.0" class="s-green" stroke-width="2.5"/><polygon points="264.0,98.0 268.0,103.0 260.0,103.0" class="d-green"/>
<line x1="298.0" y1="47.0" x2="298.0" y2="23.0" class="s-green" stroke-width="2.5"/><polygon points="298.0,18.0 302.0,23.0 294.0,23.0" class="d-green"/>
<line x1="298.0" y1="87.0" x2="298.0" y2="63.0" class="s-green" stroke-width="2.5"/><polygon points="298.0,58.0 302.0,63.0 294.0,63.0" class="d-green"/>
<line x1="298.0" y1="127.0" x2="298.0" y2="103.0" class="s-green" stroke-width="2.5"/><polygon points="298.0,98.0 302.0,103.0 294.0,103.0" class="d-green"/>
<line x1="332.0" y1="47.0" x2="332.0" y2="23.0" class="s-green" stroke-width="2.5"/><polygon points="332.0,18.0 336.0,23.0 328.0,23.0" class="d-green"/>
<line x1="332.0" y1="87.0" x2="332.0" y2="63.0" class="s-green" stroke-width="2.5"/><polygon points="332.0,58.0 336.0,63.0 328.0,63.0" class="d-green"/>
<line x1="332.0" y1="127.0" x2="332.0" y2="103.0" class="s-green" stroke-width="2.5"/><polygon points="332.0,98.0 336.0,103.0 328.0,103.0" class="d-green"/>
<text x="298" y="166" text-anchor="middle" font-size="12" class="t-green">Ferromagnetic</text>
<text x="298" y="181" text-anchor="middle" font-size="10" class="t-mute">all parallel</text>
<text x="298" y="194" text-anchor="middle" font-size="10" class="t-mute">in a domain</text>
<text x="298" y="208" text-anchor="middle" font-size="10" class="t-mute">χ up to 10⁵</text>
<rect x="360" y="8" width="112" height="140" rx="8" class="s-blue f-blue" stroke-width="1.5"/>
<line x1="382.0" y1="47.0" x2="382.0" y2="23.0" class="s-blue" stroke-width="2.5"/><polygon points="382.0,18.0 386.0,23.0 378.0,23.0" class="d-blue"/>
<line x1="382.0" y1="63.0" x2="382.0" y2="87.0" class="s-blue" stroke-width="2.5"/><polygon points="382.0,92.0 378.0,87.0 386.0,87.0" class="d-blue"/>
<line x1="382.0" y1="127.0" x2="382.0" y2="103.0" class="s-blue" stroke-width="2.5"/><polygon points="382.0,98.0 386.0,103.0 378.0,103.0" class="d-blue"/>
<line x1="416.0" y1="23.0" x2="416.0" y2="47.0" class="s-blue" stroke-width="2.5"/><polygon points="416.0,52.0 412.0,47.0 420.0,47.0" class="d-blue"/>
<line x1="416.0" y1="87.0" x2="416.0" y2="63.0" class="s-blue" stroke-width="2.5"/><polygon points="416.0,58.0 420.0,63.0 412.0,63.0" class="d-blue"/>
<line x1="416.0" y1="103.0" x2="416.0" y2="127.0" class="s-blue" stroke-width="2.5"/><polygon points="416.0,132.0 412.0,127.0 420.0,127.0" class="d-blue"/>
<line x1="450.0" y1="47.0" x2="450.0" y2="23.0" class="s-blue" stroke-width="2.5"/><polygon points="450.0,18.0 454.0,23.0 446.0,23.0" class="d-blue"/>
<line x1="450.0" y1="63.0" x2="450.0" y2="87.0" class="s-blue" stroke-width="2.5"/><polygon points="450.0,92.0 446.0,87.0 454.0,87.0" class="d-blue"/>
<line x1="450.0" y1="127.0" x2="450.0" y2="103.0" class="s-blue" stroke-width="2.5"/><polygon points="450.0,98.0 454.0,103.0 446.0,103.0" class="d-blue"/>
<text x="416" y="166" text-anchor="middle" font-size="12" class="t-blue">Antiferromagnetic</text>
<text x="416" y="181" text-anchor="middle" font-size="10" class="t-mute">antiparallel, equal</text>
<text x="416" y="194" text-anchor="middle" font-size="10" class="t-mute">net moment 0</text>
<text x="416" y="208" text-anchor="middle" font-size="10" class="t-mute">peak at TN</text>
<rect x="478" y="8" width="112" height="140" rx="8" class="s-purple f-purple" stroke-width="1.5"/>
<line x1="500.0" y1="48.0" x2="500.0" y2="22.0" class="s-purple" stroke-width="2.5"/><polygon points="500.0,17.0 504.0,22.0 496.0,22.0" class="d-purple"/>
<line x1="500.0" y1="69.0" x2="500.0" y2="81.0" class="s-amber" stroke-width="2.5"/><polygon points="500.0,86.0 496.0,81.0 504.0,81.0" class="d-amber"/>
<line x1="500.0" y1="128.0" x2="500.0" y2="102.0" class="s-purple" stroke-width="2.5"/><polygon points="500.0,97.0 504.0,102.0 496.0,102.0" class="d-purple"/>
<line x1="534.0" y1="29.0" x2="534.0" y2="41.0" class="s-amber" stroke-width="2.5"/><polygon points="534.0,46.0 530.0,41.0 538.0,41.0" class="d-amber"/>
<line x1="534.0" y1="88.0" x2="534.0" y2="62.0" class="s-purple" stroke-width="2.5"/><polygon points="534.0,57.0 538.0,62.0 530.0,62.0" class="d-purple"/>
<line x1="534.0" y1="109.0" x2="534.0" y2="121.0" class="s-amber" stroke-width="2.5"/><polygon points="534.0,126.0 530.0,121.0 538.0,121.0" class="d-amber"/>
<line x1="568.0" y1="48.0" x2="568.0" y2="22.0" class="s-purple" stroke-width="2.5"/><polygon points="568.0,17.0 572.0,22.0 564.0,22.0" class="d-purple"/>
<line x1="568.0" y1="69.0" x2="568.0" y2="81.0" class="s-amber" stroke-width="2.5"/><polygon points="568.0,86.0 564.0,81.0 572.0,81.0" class="d-amber"/>
<line x1="568.0" y1="128.0" x2="568.0" y2="102.0" class="s-purple" stroke-width="2.5"/><polygon points="568.0,97.0 572.0,102.0 564.0,102.0" class="d-purple"/>
<text x="534" y="166" text-anchor="middle" font-size="12" class="t-purple">Ferrimagnetic</text>
<text x="534" y="181" text-anchor="middle" font-size="10" class="t-mute">antiparallel, unequal</text>
<text x="534" y="194" text-anchor="middle" font-size="10" class="t-mute">net moment left</text>
<text x="534" y="208" text-anchor="middle" font-size="10" class="t-mute">Fe3O4, ferrites</text>
</svg>
<div class="tw"><table>
<tr><th>Type</th><th>Dipoles</th><th>$\chi$</th><th>Effect of $T$</th><th>Examples</th></tr>
<tr><td>Diamagnetic</td><td class="l">no permanent moment; field induces a weak opposing moment; repelled by a magnet</td><td>small, negative ($-10^{-6}$ to $-10^{-5}$); $-1$ for superconductors</td><td>independent</td><td class="l">H$_2$O, Cu, Bi, NaCl, N$_2$, Zn$^{2+}$, all closed-shell species</td></tr>
<tr><td>Paramagnetic</td><td class="l">permanent moments, randomly oriented; partly align in a field; weakly attracted</td><td>small, positive ($10^{-5}$ to $10^{-3}$)</td><td>$\chi = C/T$ (Curie law)</td><td class="l">O$_2$, Al, Pt, CuSO$_4\cdot$5H$_2$O, Fe$^{3+}$ salts</td></tr>
<tr><td>Ferromagnetic</td><td class="l">moments aligned parallel within domains by strong exchange interaction</td><td>very large, positive ($10^2$ to $10^5$), depends on $H$</td><td>above $T_C$ becomes paramagnetic</td><td class="l">Fe ($T_C$ 1043 K), Co (1388 K), Ni (627 K), Gd</td></tr>
<tr><td>Antiferromagnetic</td><td class="l">neighbouring moments equal and antiparallel; net moment zero</td><td>small, positive; maximum at $T_N$</td><td>above $T_N$ paramagnetic</td><td class="l">MnO ($T_N \approx$ 118 K), NiO (523 K), FeO, Cr</td></tr>
<tr><td>Ferrimagnetic</td><td class="l">antiparallel but unequal moments; net moment remains</td><td>large, positive</td><td>above $T_C$ paramagnetic</td><td class="l">Fe$_3$O$_4$ (magnetite), ferrites MFe$_2$O$_4$, BaFe$_{12}$O$_{19}$</td></tr>
</table></div>

<h3>How susceptibility changes with temperature</h3>
<svg viewBox="0 0 600 240" class="fig" role="img" aria-label="Susceptibility against temperature for para and antiferromagnets, and inverse susceptibility lines for para, ferro and antiferromagnets">
<line x1="50" y1="200" x2="285" y2="200" stroke="currentColor" stroke-width="1.5"/><line x1="50" y1="200" x2="50" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="280" y="218" text-anchor="end" font-size="12" class="t-mute">T</text><text x="56" y="18" font-size="12" class="t-mute">χ</text>
<path d="M75.3,36.4 L82.2,71.4 L89.1,94.1 L96.0,110.0 L102.9,121.7 L109.8,130.8 L116.7,137.9 L123.6,143.8 L130.5,148.6 L137.4,152.6 L144.3,156.1 L151.2,159.1 L158.1,161.7 L165.0,164.0 L171.9,166.0 L178.8,167.9 L185.7,169.5 L192.6,171.0 L199.5,172.3 L206.4,173.5 L213.3,174.6 L220.2,175.7 L227.1,176.6 L234.0,177.5 L240.9,178.3 L247.8,179.1 L254.7,179.8 L261.6,180.4 L268.5,181.1 L275.4,181.6" fill="none" class="s-amber" stroke-width="3"/>
<path d="M50.0,160.0 L56.9,159.1 L63.8,157.6 L70.7,155.5 L77.6,153.1 L84.5,150.4 L91.4,147.4 L98.3,144.1 L105.2,140.5 L112.1,136.8 L119.0,132.8 L125.9,128.6 L132.8,124.2 L139.7,119.7 L146.6,114.9 L153.5,110.0 L160.4,113.1 L167.3,115.9 L174.2,118.6 L181.1,121.1 L188.0,123.5 L194.9,125.7 L201.8,127.8 L208.7,129.8 L215.6,131.7 L222.5,133.5 L229.4,135.2 L236.3,136.8 L243.2,138.3 L250.1,139.8 L257.0,141.2 L263.9,142.5 L270.8,143.8 L277.7,145.0" fill="none" class="s-blue" stroke-width="3"/>
<line x1="153.5" y1="110" x2="153.5" y2="200" class="s-blue" stroke-width="1" stroke-dasharray="3 3"/><text x="153.5" y="216" text-anchor="middle" font-size="12" class="t-blue">TN</text>
<text x="150" y="40" font-size="12" class="t-amber">para: χ = C/T</text><text x="175" y="95" font-size="12" class="t-blue">antiferro</text>
<line x1="320" y1="200" x2="580" y2="200" stroke="currentColor" stroke-width="1.5"/><line x1="380" y1="200" x2="380" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="575" y="218" text-anchor="end" font-size="12" class="t-mute">T</text><text x="386" y="18" font-size="12" class="t-mute">1/χ</text>
<line x1="380" y1="200" x2="530" y2="35" class="s-amber" stroke-width="3"/>
<line x1="440" y1="200" x2="575" y2="52" class="s-green" stroke-width="3"/>
<line x1="330" y1="200" x2="470" y2="46" class="s-blue" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="440" y="216" text-anchor="middle" font-size="11" class="t-green">+θ (TC)</text><text x="330" y="216" text-anchor="middle" font-size="11" class="t-blue">-θ</text><text x="380" y="216" text-anchor="middle" font-size="11" class="t-mute">0</text>
<text x="470" y="40" text-anchor="end" font-size="11" class="t-blue">antiferro C/(T+θ)</text><text x="535" y="80" font-size="11" class="t-amber" text-anchor="end">para</text><text x="560" y="120" font-size="11" class="t-green" text-anchor="end">ferro C/(T−θ)</text>
</svg>
<p>Left: a paramagnet follows $\chi = C/T$; an antiferromagnet's $\chi$ <b>rises</b> to a maximum at $T_N$ and then falls. Right: plotting $1/\chi$ against $T$ gives straight lines: through the origin (para), cutting the axis at $+\theta$ (ferro, above $T_C$) or extrapolating to $-\theta$ (antiferro). This plot is how $T_C$ and $\theta$ are found experimentally.</p>
<h3>Domains and hysteresis</h3>
<svg viewBox="0 0 600 200" class="fig" role="img" aria-label="Magnetic domains in an unmagnetised ferromagnet and after a field is applied">
<rect x="30" y="20" width="200" height="140" class="s-gray f-bg" stroke-width="2"/>
<line x1="130" y1="20" x2="130" y2="160" class="s-gray" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="30" y1="90" x2="230" y2="90" class="s-gray" stroke-width="1.5" stroke-dasharray="4 3"/>
<rect x="31" y="21" width="98" height="68" class="f-green"/><rect x="131" y="21" width="98" height="68" class="f-blue"/><rect x="31" y="91" width="98" height="68" class="f-amber"/><rect x="131" y="91" width="98" height="68" class="f-purple"/>
<line x1="60.0" y1="55.0" x2="100.0" y2="55.0" class="s-green" stroke-width="2.5"/><polygon points="105.0,55.0 100.0,59.0 100.0,51.0" class="d-green"/>
<line x1="180.0" y1="75.0" x2="180.0" y2="35.0" class="s-blue" stroke-width="2.5"/><polygon points="180.0,30.0 184.0,35.0 176.0,35.0" class="d-blue"/>
<line x1="80.0" y1="105.0" x2="80.0" y2="145.0" class="s-amber" stroke-width="2.5"/><polygon points="80.0,150.0 76.0,145.0 84.0,145.0" class="d-amber"/>
<line x1="200.0" y1="125.0" x2="160.0" y2="125.0" class="s-purple" stroke-width="2.5"/><polygon points="155.0,125.0 160.0,121.0 160.0,129.0" class="d-purple"/>
<text x="130" y="182" text-anchor="middle" font-size="12" class="t-mute">unmagnetised: domains cancel</text>
<line x1="270.0" y1="90.0" x2="330.0" y2="90.0" class="s-red" stroke-width="4"/><polygon points="335.0,90.0 330.0,94.0 330.0,86.0" class="d-red"/>
<text x="300" y="70" text-anchor="middle" font-size="12" class="t-red">field H</text>
<rect x="370" y="20" width="200" height="140" class="s-gray f-bg" stroke-width="2"/>
<rect x="371" y="21" width="160" height="138" class="f-green"/><rect x="531" y="21" width="38" height="138" class="f-blue"/>
<line x1="531" y1="20" x2="531" y2="160" class="s-gray" stroke-width="1.5" stroke-dasharray="4 3"/>
<line x1="425.0" y1="55.0" x2="475.0" y2="55.0" class="s-green" stroke-width="2.5"/><polygon points="480.0,55.0 475.0,59.0 475.0,51.0" class="d-green"/>
<line x1="425.0" y1="125.0" x2="475.0" y2="125.0" class="s-green" stroke-width="2.5"/><polygon points="480.0,125.0 475.0,129.0 475.0,121.0" class="d-green"/>
<line x1="542.5" y1="103.0" x2="557.5" y2="77.0" class="s-blue" stroke-width="2.5"/><polygon points="560.0,72.7 561.0,79.0 554.0,75.0" class="d-blue"/>
<text x="470" y="182" text-anchor="middle" font-size="12" class="t-mute">favourable domain grows (wall moves)</text>
</svg>

<p>A ferromagnet is divided into <b>domains</b>, small regions in which all moments are parallel. In an unmagnetised piece the domains point in different directions. An applied field grows the favourably aligned domains until the sample is saturated. On removing the field, some magnetisation remains (<b>remanence $B_r$</b>); a reverse field <b>$H_c$ (coercivity)</b> is needed to bring it to zero. The B-H loop is the <b>hysteresis loop</b>; its area is the energy lost per cycle.</p>
<svg viewBox="0 0 600 300" class="fig" role="img" aria-label="Hysteresis loop of a hard ferromagnet with saturation, remanence and coercivity marked, and a narrow soft loop">
<line x1="40" y1="150" x2="560" y2="150" stroke="currentColor" stroke-width="1.5"/><line x1="300" y1="285" x2="300" y2="15" stroke="currentColor" stroke-width="1.5"/>
<text x="555" y="142" text-anchor="end" font-size="12" class="t-mute">H</text><text x="308" y="22" font-size="12" class="t-mute">B (or M)</text>
<path d="M70.0,249.5 L81.5,247.9 L93.0,245.9 L104.5,243.4 L116.0,240.2 L127.5,236.2 L139.0,231.2 L150.5,225.1 L162.0,217.8 L173.5,209.2 L185.0,199.2 L196.5,188.0 L208.0,175.6 L219.5,162.4 L231.0,148.8 L242.5,135.3 L254.0,122.2 L265.5,110.0 L277.0,98.9 L288.5,89.2 L300.0,80.8 L311.5,73.7 L323.0,67.9 L334.5,63.1 L346.0,59.2 L357.5,56.1 L369.0,53.7 L380.5,51.8 L392.0,50.3 L403.5,49.1 L415.0,48.2 L426.5,47.4 L438.0,46.9 L449.5,46.5 L461.0,46.1 L472.5,45.9 L484.0,45.7 L495.5,45.5 L507.0,45.4 L518.5,45.3 L530.0,45.2 L530.0,50.5 L518.5,52.1 L507.0,54.1 L495.5,56.6 L484.0,59.8 L472.5,63.8 L461.0,68.8 L449.5,74.9 L438.0,82.2 L426.5,90.8 L415.0,100.8 L403.5,112.0 L392.0,124.4 L380.5,137.6 L369.0,151.2 L357.5,164.7 L346.0,177.8 L334.5,190.0 L323.0,201.1 L311.5,210.8 L300.0,219.2 L288.5,226.3 L277.0,232.1 L265.5,236.9 L254.0,240.8 L242.5,243.9 L231.0,246.3 L219.5,248.2 L208.0,249.7 L196.5,250.9 L185.0,251.8 L173.5,252.6 L162.0,253.1 L150.5,253.5 L139.0,253.9 L127.5,254.1 L116.0,254.3 L104.5,254.5 L93.0,254.6 L81.5,254.7 L70.0,254.8 Z" class="s-red f-red" stroke-width="3"/>
<path d="M300.0,150.0 L307.7,147.2 L315.3,143.0 L323.0,138.1 L330.7,132.7 L338.3,127.1 L346.0,121.4 L353.7,115.8 L361.3,110.3 L369.0,105.0 L376.7,100.0 L384.3,95.2 L392.0,90.7 L399.7,86.5 L407.3,82.6 L415.0,79.0 L422.7,75.6 L430.3,72.5 L438.0,69.6 L445.7,66.9 L453.3,64.4 L461.0,62.1 L468.7,59.9 L476.3,57.8 L484.0,55.9 L491.7,54.0 L499.3,52.3 L507.0,50.7 L514.7,49.1 L522.3,47.6 L530.0,46.2" fill="none" class="s-gray" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M100.0,243.6 L110.0,243.2 L120.0,242.6 L130.0,241.9 L140.0,241.0 L150.0,239.9 L160.0,238.4 L170.0,236.6 L180.0,234.2 L190.0,231.2 L200.0,227.5 L210.0,222.9 L220.0,217.3 L230.0,210.6 L240.0,202.6 L250.0,193.5 L260.0,183.1 L270.0,171.8 L280.0,159.8 L290.0,147.5 L300.0,135.3 L310.0,123.5 L320.0,112.6 L330.0,102.7 L340.0,94.1 L350.0,86.6 L360.0,80.3 L370.0,75.1 L380.0,70.9 L390.0,67.5 L400.0,64.8 L410.0,62.6 L420.0,60.9 L430.0,59.6 L440.0,58.6 L450.0,57.8 L460.0,57.1 L470.0,56.7 L480.0,56.3 L490.0,56.0 L500.0,55.8 L500.0,56.4 L490.0,56.8 L480.0,57.4 L470.0,58.1 L460.0,59.0 L450.0,60.1 L440.0,61.6 L430.0,63.4 L420.0,65.8 L410.0,68.8 L400.0,72.5 L390.0,77.1 L380.0,82.7 L370.0,89.4 L360.0,97.4 L350.0,106.5 L340.0,116.9 L330.0,128.2 L320.0,140.2 L310.0,152.5 L300.0,164.7 L290.0,176.5 L280.0,187.4 L270.0,197.3 L260.0,205.9 L250.0,213.4 L240.0,219.7 L230.0,224.9 L220.0,229.1 L210.0,232.5 L200.0,235.2 L190.0,237.4 L180.0,239.1 L170.0,240.4 L160.0,241.4 L150.0,242.2 L140.0,242.9 L130.0,243.3 L120.0,243.7 L110.0,244.0 L100.0,244.2 Z" fill="none" class="s-green" stroke-width="2.5"/>
<circle cx="530.0" cy="45.2" r="5" class="d-red"/><text x="522.0" y="37.2" text-anchor="end" font-size="12" class="t-red">P saturation</text>
<circle cx="300" cy="80.8" r="5" class="d-purple"/><text x="308" y="74.8" font-size="12" class="t-purple">Q remanence Br</text>
<circle cx="230" cy="150" r="5" class="d-blue"/><text x="222" y="140" text-anchor="end" font-size="12" class="t-blue">R coercivity -Hc</text>
<circle cx="70.0" cy="254.8" r="5" class="d-red"/><text x="74.0" y="274.8" font-size="12" class="t-red">S reverse saturation</text>
<text x="40" y="30" font-size="12" class="t-red">wide red loop: hard magnet</text>
<text x="40" y="46" font-size="12" class="t-green">narrow green loop: soft magnet</text>
<text x="40" y="62" font-size="12" class="t-mute">dashed: first magnetisation</text>
</svg>
<div class="tw"><table>
<tr><th>Soft magnetic materials</th><th>Hard magnetic materials</th></tr>
<tr><td class="l">narrow loop, low coercivity, high permeability, low hysteresis loss</td><td class="l">wide loop, high coercivity and remanence</td></tr>
<tr><td class="l">easy to magnetise and demagnetise</td><td class="l">stay magnetised (permanent)</td></tr>
<tr><td class="l">Fe-Si steel, permalloy (Ni-Fe), soft ferrites</td><td class="l">Nd$_2$Fe$_{14}$B, SmCo$_5$, alnico, CoCrPt films, Ba ferrite</td></tr>
<tr><td class="l">transformer cores, motors, recording <b>write heads</b></td><td class="l">permanent magnets, recording <b>media</b> (bits must not flip)</td></tr>
</table></div>

<h2>3. Applications in storage devices</h2>
<svg viewBox="0 0 600 220" class="fig" role="img" aria-label="Hard disk drive: soft write head, GMR read head and hard magnetic medium with bits">
<rect x="60" y="140" width="56" height="44" class="s-red f-red" stroke-width="1.5"/>
<line x1="88.0" y1="175.0" x2="88.0" y2="149.0" class="s-red" stroke-width="2.5"/><polygon points="88.0,144.0 92.0,149.0 84.0,149.0" class="d-red"/>
<text x="88" y="200" text-anchor="middle" font-size="12" class="t-red">1</text>
<rect x="120" y="140" width="56" height="44" class="s-blue f-blue" stroke-width="1.5"/>
<line x1="148.0" y1="149.0" x2="148.0" y2="175.0" class="s-blue" stroke-width="2.5"/><polygon points="148.0,180.0 144.0,175.0 152.0,175.0" class="d-blue"/>
<text x="148" y="200" text-anchor="middle" font-size="12" class="t-blue">0</text>
<rect x="180" y="140" width="56" height="44" class="s-red f-red" stroke-width="1.5"/>
<line x1="208.0" y1="175.0" x2="208.0" y2="149.0" class="s-red" stroke-width="2.5"/><polygon points="208.0,144.0 212.0,149.0 204.0,149.0" class="d-red"/>
<text x="208" y="200" text-anchor="middle" font-size="12" class="t-red">1</text>
<rect x="240" y="140" width="56" height="44" class="s-red f-red" stroke-width="1.5"/>
<line x1="268.0" y1="175.0" x2="268.0" y2="149.0" class="s-red" stroke-width="2.5"/><polygon points="268.0,144.0 272.0,149.0 264.0,149.0" class="d-red"/>
<text x="268" y="200" text-anchor="middle" font-size="12" class="t-red">1</text>
<rect x="300" y="140" width="56" height="44" class="s-blue f-blue" stroke-width="1.5"/>
<line x1="328.0" y1="149.0" x2="328.0" y2="175.0" class="s-blue" stroke-width="2.5"/><polygon points="328.0,180.0 324.0,175.0 332.0,175.0" class="d-blue"/>
<text x="328" y="200" text-anchor="middle" font-size="12" class="t-blue">0</text>
<rect x="360" y="140" width="56" height="44" class="s-red f-red" stroke-width="1.5"/>
<line x1="388.0" y1="175.0" x2="388.0" y2="149.0" class="s-red" stroke-width="2.5"/><polygon points="388.0,144.0 392.0,149.0 384.0,149.0" class="d-red"/>
<text x="388" y="200" text-anchor="middle" font-size="12" class="t-red">1</text>
<rect x="420" y="140" width="56" height="44" class="s-blue f-blue" stroke-width="1.5"/>
<line x1="448.0" y1="149.0" x2="448.0" y2="175.0" class="s-blue" stroke-width="2.5"/><polygon points="448.0,180.0 444.0,175.0 452.0,175.0" class="d-blue"/>
<text x="448" y="200" text-anchor="middle" font-size="12" class="t-blue">0</text>
<rect x="480" y="140" width="56" height="44" class="s-blue f-blue" stroke-width="1.5"/>
<line x1="508.0" y1="149.0" x2="508.0" y2="175.0" class="s-blue" stroke-width="2.5"/><polygon points="508.0,180.0 504.0,175.0 512.0,175.0" class="d-blue"/>
<text x="508" y="200" text-anchor="middle" font-size="12" class="t-blue">0</text>

<text x="60" y="132" font-size="12" class="t-mute">recording medium: hard CoCrPt grains (high coercivity)</text>
<rect x="150" y="30" width="90" height="70" rx="6" class="s-green f-green" stroke-width="2"/><text x="195" y="60" text-anchor="middle" font-size="12" class="t-green">write head</text><text x="195" y="76" text-anchor="middle" font-size="10" class="t-green">soft core + coil</text>
<rect x="300" y="30" width="110" height="70" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="355" y="56" text-anchor="middle" font-size="12" class="t-purple">read head</text><text x="355" y="72" text-anchor="middle" font-size="10" class="t-purple">GMR/TMR spin valve</text><text x="355" y="86" text-anchor="middle" font-size="10" class="t-purple">AF layer pins one FM</text>
<line x1="195.0" y1="106.0" x2="195.0" y2="124.0" class="s-green" stroke-width="2"/><polygon points="195.0,129.0 191.0,124.0 199.0,124.0" class="d-green"/>
<line x1="355.0" y1="124.0" x2="355.0" y2="106.0" class="s-purple" stroke-width="2"/><polygon points="355.0,101.0 359.0,106.0 351.0,106.0" class="d-purple"/>
<text x="430" y="50" font-size="11" class="t-mute">head flies about 3 nm</text><text x="430" y="64" font-size="11" class="t-mute">above the spinning disk</text>
<text x="300" y="216" text-anchor="middle" font-size="11" class="t-mute">each bit is a region magnetised up (1) or down (0)</text>
</svg>
<div class="cards"><div class="card2 red"><b>Recording medium</b>hard magnet: high coercivity and remanence so bits do not flip (CoCrPt films, $\gamma$-Fe$_2$O$_3$, CrO$_2$, Ba ferrite).</div><div class="card2 green"><b>Write head</b>soft magnet: low coercivity, high permeability, switches fast with little loss (permalloy, CoFe, MnZn ferrite).</div><div class="card2 blue"><b>Read head pinning layer</b>antiferromagnet (IrMn, PtMn) fixes one ferromagnetic layer of the GMR/TMR spin valve by exchange bias.</div><div class="card2 purple"><b>Ferrimagnets</b>ferrites: insulating, so low eddy-current loss: tape particles, heads, high-frequency cores.</div></div>

<ul>
<li><b>Hard disk drive (HDD):</b> the platter is coated with a thin film of a hard ferromagnetic alloy (CoCrPt-based grains). Each bit is a tiny region magnetised up or down (perpendicular magnetic recording). The <b>write head</b> is a soft magnetic electromagnet that flips the bit. The <b>read head</b> is a GMR or TMR sensor whose resistance changes with the field of the bit below it.</li>
<li><b>Spin valve read head:</b> two ferromagnetic layers separated by a thin non-magnetic layer; an <b>antiferromagnetic layer</b> (e.g. IrMn, PtMn) pins one ferromagnetic layer by exchange bias, while the other follows the bit field. Parallel layers give low resistance, antiparallel high (giant magnetoresistance, Nobel Prize 2007). This is a key use of antiferromagnets.</li>
<li><b>Magnetic tapes and floppy disks:</b> particles of $\gamma$-Fe$_2$O$_3$, CrO$_2$ or barium ferrite in a polymer binder. Tape is still used for low-cost archival storage in data centres.</li>
<li><b>Magnetic stripe cards:</b> high-coercivity Ba or Sr ferrite stripes resist accidental erasure.</li>
<li><b>MRAM:</b> non-volatile memory where each cell is a magnetic tunnel junction; written by spin-transfer torque, read by tunnelling magnetoresistance.</li>
</ul>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Calculate the spin-only magnetic moment and predict the magnetic behaviour of Fe$^{3+}$, Cu$^{2+}$, Ni$^{2+}$ and Zn$^{2+}$.</p>
<p class="sol">Solution</p>
<ol><li>Fe$^{3+}$ = [Ar]3d$^5$: 5 unpaired; $\mu = \sqrt{35} = 5.92$ BM, paramagnetic.</li>
<li>Cu$^{2+}$ = 3d$^9$: 1 unpaired; $\mu = \sqrt{3} = 1.73$ BM, paramagnetic.</li>
<li>Ni$^{2+}$ = 3d$^8$: 2 unpaired; $\mu = \sqrt{8} = 2.83$ BM, paramagnetic.</li>
<li>Zn$^{2+}$ = 3d$^{10}$: 0 unpaired; $\mu = 0$, diamagnetic.</li></ol>
<p class="ans">Answer: 5.92, 1.73, 2.83 and 0 BM; only Zn$^{2+}$ is diamagnetic</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A paramagnetic salt has $\chi = 3.0\times10^{-4}$ at 300 K. Find its Curie constant and $\chi$ at 150 K.</p>
<p class="sol">Solution</p>
<ol><li>$C = \chi T = 3.0\times10^{-4}\times300 = 0.09$ K.</li>
<li>$\chi(150) = C/150 = 6.0\times10^{-4}$ (halving $T$ doubles $\chi$).</li></ol>
<p class="ans">Answer: $C = 0.09$ K, $\chi = 6.0\times10^{-4}$</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">The salt above is placed in $H = 10^{4}$ A m$^{-1}$ at 300 K. Find $M$ and $B$. Then repeat for bismuth ($\chi = -1.66\times10^{-4}$) in $H = 5\times10^{4}$ A m$^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>Salt: $M = \chi H = 3.0\times10^{-4}\times10^{4} = 3.0$ A m$^{-1}$; $B = \mu_0(H+M) = 4\pi\times10^{-7}\times10003 = 1.257\times10^{-2}$ T.</li>
<li>Bi: $M = -1.66\times10^{-4}\times5\times10^{4} = -8.3$ A m$^{-1}$ (opposes the field); $B = 4\pi\times10^{-7}\times49991.7 = 6.282\times10^{-2}$ T, slightly less than the $6.283\times10^{-2}$ T in vacuum.</li></ol>
<p class="ans">Answer: salt $M = 3.0$ A m$^{-1}$, $B = 0.01257$ T; Bi $M = -8.3$ A m$^{-1}$, $B = 0.06282$ T</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A ferromagnet has Curie temperature 627 K and Curie constant 0.5 K. Find its susceptibility at 727 K. What is its behaviour at this temperature?</p>
<p class="sol">Solution</p>
<ol><li>Above $T_C$ the Curie-Weiss law applies: $\chi = C/(T - T_C) = 0.5/(727-627)$.</li></ol>
<p class="ans">Answer: $\chi = 5\times10^{-3}$; the material is paramagnetic above its Curie temperature</p></div>

<div class="wex"><p class="lab">Worked example 5 (click through)</p>
<p class="q">Above its Curie temperature a ferromagnet has $\chi = 2.0\times10^{-3}$ at 700 K and $\chi = 1.0\times10^{-3}$ at 800 K. Find the paramagnetic Curie temperature $\theta$ and the Curie constant $C$, and predict $\chi$ at 1000 K.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Curie-Weiss law: $\chi = C/(T - \theta)$, so $C = \chi(T - \theta)$ for both readings.</div>
<div class="st">Step 2. $2.0\times10^{-3}(700 - \theta) = 1.0\times10^{-3}(800 - \theta)$.</div>
<div class="st">Step 3. $1400 - 2\theta = 800 - \theta \Rightarrow \theta = 600$ K.</div>
<div class="st">Step 4. $C = 2.0\times10^{-3}(700 - 600) = 0.20$ K.</div>
<div class="st">Step 5. At 1000 K: $\chi = 0.20/(1000 - 600) = 5.0\times10^{-4}$. Check: halving $T - \theta$ doubled $\chi$, as the law requires.</div>
</div>
<p class="ans">Answer: $\theta = 600$ K, $C = 0.20$ K, $\chi(1000\text{ K}) = 5.0\times10^{-4}$</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">A transformer core of silicon steel ($\mu_r = 5000$) is in a field $H = 200$ A m$^{-1}$. Find $\chi$, $M$ and $B$.</p>
<p class="sol">Solution</p>
<ol><li>$\chi = \mu_r - 1 = 4999$.</li>
<li>$M = \chi H = 4999\times200 = 1.0\times10^{6}$ A m$^{-1}$.</li>
<li>$B = \mu_0\mu_rH = 4\pi\times10^{-7}\times5000\times200 = 1.26$ T.</li></ol>
<p class="ans">Answer: $\chi \approx 5.0\times10^{3}$, $M \approx 1.0\times10^{6}$ A m$^{-1}$, $B \approx 1.26$ T (about 5000 times the field in air)</p></div>

<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">The hysteresis loop of a core material encloses an area equivalent to 250 J m$^{-3}$ per cycle. Find the power lost as heat in a core of volume $2.0\times10^{-3}$ m$^3$ on 50 Hz mains.</p>
<p class="sol">Solution</p>
<ol><li>Energy lost per cycle $=$ loop area $\times$ volume $= 250\times2.0\times10^{-3} = 0.50$ J.</li>
<li>Cycles per second = 50, so $P = 0.50\times50 = 25$ W.</li></ol>
<p class="ans">Answer: 25 W. A hard magnet with a much wider loop would waste far more, which is why cores must be soft.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: an ion has a spin-only moment of 3.87 BM. How many unpaired electrons? Name a 3d ion that fits.</button><div hidden><p>$\sqrt{n(n+2)} = 3.87 \Rightarrow n(n+2) = 15 \Rightarrow n = 3$. Cr$^{3+}$ (3d$^3$) or high-spin Co$^{2+}$ (3d$^7$).</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: a paramagnetic salt has $\chi = 2.5\times10^{-4}$ at 300 K. Find $\chi$ at 77 K (liquid nitrogen).</button><div hidden><p>Curie law: $\chi T$ is constant. $\chi(77) = 2.5\times10^{-4}\times300/77 = 9.7\times10^{-4}$.</p></div></div>
<h3>Extra points from your class slides</h3>
<ul>
<li><b>Origin of the moment:</b> orbital motion of electrons (tiny current loops) and electron spin. The Bohr magneton $\mu_B$ is the moment of one electron spin. If orbital motion also contributes: $\mu = \sqrt{4S(S+1) + L(L+1)}$ BM; spin-only, $\mu = 2\sqrt{S(S+1)} = \sqrt{n(n+2)}$ BM.</li>
<li><b>Definitions:</b> magnetisation $M$ = magnetic moment per unit volume; susceptibility $\chi = M/H$; permeability $\mu = B/H$ (ease with which flux passes through a material); relative permeability $\mu_r = \mu/\mu_0 = 1 + \chi$. Diamagnets: $\mu_r$ slightly &lt; 1; paramagnets slightly &gt; 1; ferromagnets $10^2$ to $10^5$; ferrimagnets $10^2$ to $10^4$; antiferromagnets about 1.</li>
<li><b>Why ordering happens:</b> in ferro- and antiferromagnets the moments align spontaneously because of a quantum-mechanical <b>exchange interaction</b> between neighbouring spins. In NiO, the unpaired electrons in the $d_{z^2}$ and $d_{x^2-y^2}$ orbitals of one Ni$^{2+}$ couple antiparallel with those on the next Ni$^{2+}$ through the filled p orbital of the O$^{2-}$ between them: <b>superexchange</b>, giving antiferromagnetism.</li>
<li>In iron, of 8 valence (3d + 4s) electrons only about 0.95 are itinerant (4s band); about 7.05 stay in the localised 3d band and carry the moment.</li>
<li><b>Hysteresis loop points:</b> P = saturation magnetisation $M_s$; Q = residual magnetisation $M_r$ when $H$ returns to 0; R = coercivity $H_c$ (reverse field that makes $M = 0$); S = saturation in the reverse direction. Loop area = energy wasted per cycle. Hard: large loop (alnico); soft: small loop (Fe-Ni alloys, soft ferrites).</li>
<li><b>Storage devices on the slides:</b> HDDs (magnetised regions = 0 or 1; GMR in Fe/Cr multilayers for read heads; SmCo$_5$ for high density); tapes, cassettes and floppy disks (CrO$_2$ or $\gamma$-Fe$_2$O$_3$ particles in a polymer film; read-write head = soft MnZn ferrite electromagnet); <b>magneto-optical discs</b> (a laser heats a spot above its Curie temperature, where its magnetisation can be reversed by a small field, then it cools and the new direction is frozen in: rewritable); <b>MRAM</b> (orientation of magnetic layers stores the bit; non-volatile). MgFe$_2$O$_4$ ferrite: transformer cores, recording and information storage. Other uses: transformer and motor cores (soft), NdFeB and SmCo permanent magnets in motors, speakers and generators, MRI contrast agents, Hall and magnetoresistive sensors, mu-metal shielding.</li>
</ul>
<div class="box danger"><p class="t">Slide check</p>
<p>One slide says a ferromagnet's domains are regions "in which each domain has the same charge" and that domains line up so that "charges are parallel". It should read <b>magnetic moments (spins)</b>: a domain is a region in which all the atomic magnetic moments point the same way. Domains carry no net electric charge.</p></div>


<div class="tw"><table>
<tr><th>Property</th><th>Dia</th><th>Para</th><th>Ferro</th><th>Antiferro</th><th>Ferri</th></tr>
<tr><td class="l">Unpaired electrons</td><td class="r">none</td><td class="g">yes</td><td class="g">yes</td><td class="g">yes</td><td class="g">yes</td></tr>
<tr><td class="l">Spin order</td><td class="y">none</td><td class="y">random</td><td class="g">parallel</td><td class="b">antiparallel equal</td><td class="p">antiparallel unequal</td></tr>
<tr><td class="l">Sign of $\chi$</td><td class="r">negative</td><td class="g">positive</td><td class="g">positive</td><td class="g">positive</td><td class="g">positive</td></tr>
<tr><td class="l">Size of $\chi$</td><td class="y">about $10^{-5}$</td><td class="y">$10^{-5}$ to $10^{-3}$</td><td class="g">$10^{2}$ to $10^{5}$</td><td class="y">small</td><td class="g">large</td></tr>
<tr><td class="l">Hysteresis</td><td class="r">no</td><td class="r">no</td><td class="g">yes</td><td class="r">no</td><td class="g">yes</td></tr>
<tr><td class="l">Critical temperature</td><td class="r">none</td><td class="r">none</td><td class="b">$T_C$</td><td class="b">$T_N$</td><td class="b">$T_C$</td></tr>
</table></div>
<div class="box exam"><p class="t">Asked in FAT F1 2025-26 (Q10a, 10 marks) and FAT G1 Nov 2025 (Q7, 10 marks)</p>
<p>Classification into para-, ferro-, antiferro- and ferrimagnetic by spin arrangement; difference between dia-, para- and ferromagnetic materials with five applications. Both are in the exam bank below with full model answers.</p></div>
<div class="box tip"><p class="t">Exam tip</p>
<ul><li>Always draw the spin arrows (the five-panel picture): examiners award marks for the diagram separately.</li>
<li>Give each class: origin (paired or unpaired electrons), arrangement, sign and size of $\chi$, temperature law, two examples.</li>
<li>For "applications in storage devices", name which part is hard, which is soft and where the antiferromagnet goes.</li></ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Thinking antiferromagnets have no unpaired electrons. They have many; the moments cancel by arrangement.</li>
<li>Using the Curie law below the Curie temperature of a ferromagnet. Curie-Weiss holds only above $T_C$ (or above $T_N$ for antiferromagnets).</li>
<li>Confusing which part of an HDD is soft and which is hard: media are hard (keep bits), write heads are soft (switch quickly).</li>
<li>Calling O$_2$ diamagnetic because its electrons are "paired" in a Lewis structure. MO theory (Module 5) shows two unpaired electrons; liquid O$_2$ sticks to a magnet.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Spin-only formula</div><div class="bk">$\mu = \sqrt{n(n+2)}$ BM, $n$ = number of unpaired electrons.</div></div>
<div class="flip"><div class="fr">$B$, $H$, $M$ relation</div><div class="bk">$B = \mu_0(H + M)$, $M = \chi H$, $\mu_r = 1 + \chi$.</div></div>
<div class="flip"><div class="fr">Curie law</div><div class="bk">Paramagnets: $\chi = C/T$.</div></div>
<div class="flip"><div class="fr">Curie-Weiss law</div><div class="bk">Ferromagnet above $T_C$: $\chi = C/(T - \theta)$; antiferromagnet above $T_N$: $\chi = C/(T + \theta)$.</div></div>
<div class="flip"><div class="fr">Antiferromagnet examples</div><div class="bk">MnO, NiO, FeO, Cr (superexchange through O$^{2-}$).</div></div>
<div class="flip"><div class="fr">Ferrimagnet example</div><div class="bk">Fe$_3$O$_4$ (magnetite), ferrites MFe$_2$O$_4$, BaFe$_{12}$O$_{19}$.</div></div>
<div class="flip"><div class="fr">Remanence and coercivity</div><div class="bk">$B_r$: magnetisation left at $H = 0$. $H_c$: reverse field needed to bring $B$ to zero.</div></div>
<div class="flip"><div class="fr">Soft vs hard magnet use</div><div class="bk">Soft: transformer cores, write heads. Hard: permanent magnets, recording media.</div></div>
</div>
`,
  quiz: [
    {q: 'A material with small negative susceptibility independent of temperature is', o: ['paramagnetic', 'diamagnetic', 'ferromagnetic', 'ferrimagnetic'], a: 1, w: 'Diamagnetism is induced, opposing and temperature independent.'},
    {q: 'In an antiferromagnet, neighbouring spins are', o: ['parallel and equal', 'antiparallel and equal', 'antiparallel and unequal', 'random'], a: 1, w: 'Equal antiparallel moments cancel; unequal ones would be ferrimagnetic.'},
    {q: String.raw`The spin-only moment of Mn$^{2+}$ (3d$^5$) is`, o: ['1.73 BM', '3.87 BM', '4.90 BM', '5.92 BM'], a: 3, w: String.raw`$\sqrt{5\times7} = 5.92$ BM.`},
    {q: 'Above its Curie temperature, iron becomes', o: ['diamagnetic', 'paramagnetic', 'antiferromagnetic', 'superconducting'], a: 1, w: 'Thermal agitation destroys the long-range order; the Curie-Weiss law then applies.'},
    {q: 'Hard-disk recording media must be made of a material with', o: ['low coercivity', 'high coercivity', 'zero remanence', 'negative susceptibility'], a: 1, w: 'High coercivity keeps the bits from flipping by stray fields.'},
    {q: 'Magnetite, Fe$_3$O$_4$, is', o: ['diamagnetic', 'antiferromagnetic', 'ferrimagnetic', 'a superconductor'], a: 2, w: 'Fe ions on two sublattices have antiparallel but unequal moments.'},
    {q: 'Paramagnetic susceptibility at 200 K is $4\\times10^{-4}$. At 400 K it is', o: ['$8\\times10^{-4}$', '$2\\times10^{-4}$', '$4\\times10^{-4}$', '$1\\times10^{-4}$'], a: 1, w: 'Curie law: doubling T halves the susceptibility.'},
    {q: String.raw`An ion has a spin-only moment of 3.87 BM. The number of unpaired electrons is`, o: ['1', '2', '3', '4'], a: 2, w: String.raw`$\sqrt{3\times5} = 3.87$. One gives 1.73, two give 2.83, four give 4.90 BM.`},
    {q: String.raw`For silicon steel with $\mu_r = 5000$ the susceptibility is`, o: ['5000', '4999', '5001', String.raw`$1/5000$`], a: 1, w: String.raw`$\chi = \mu_r - 1 = 4999$ (practically 5000, but the exact relation matters in MCQs).`},
    {q: 'The susceptibility of an antiferromagnet is maximum at', o: ['0 K', 'the Néel temperature', 'the Curie temperature of iron', 'very high temperature'], a: 1, w: 'Below TN the antiparallel order resists alignment; above TN thermal agitation reduces chi, so chi peaks at TN.'},
    {q: 'Which material would you choose for a transformer core?', o: ['Nd-Fe-B', 'Alnico', 'Silicon steel (Fe-Si)', 'Barium ferrite'], a: 2, w: 'A core is magnetised back and forth 50 times a second, so it must be soft (narrow loop, low hysteresis loss). The others are hard magnets.'},
    {q: 'The area enclosed by a hysteresis loop represents', o: ['the remanence', 'energy lost as heat per cycle per unit volume', 'the coercivity', 'the saturation magnetisation'], a: 1, w: 'Loop area x volume x frequency = power lost; soft materials have small loops.'},
    {q: 'In a GMR spin-valve read head, the antiferromagnetic layer', o: ['stores the data', 'pins the magnetisation of one ferromagnetic layer', 'generates the write field', 'cools the head'], a: 1, w: 'Exchange bias from IrMn or PtMn keeps the reference layer fixed while the free layer follows the bit.'},
    {q: 'Spot the error: "Diamagnetism is shown only by materials with unpaired electrons."', o: ['Correct', 'Wrong: diamagnetism needs all electrons paired (it is present in all matter but masked when unpaired electrons exist)', 'Wrong: diamagnets have positive susceptibility', 'Wrong: diamagnetism depends strongly on temperature'], a: 1, w: 'Diamagnetism comes from induced orbital currents in paired electrons; it is weak and temperature independent.'}
  ],
  exam: [
    {q: 'Classify magnetic materials as dia-, para-, ferro- and antiferromagnetic. For each, draw the dipole alignment, give the sign and order of magnitude of susceptibility, its temperature dependence and two examples.', m: 10, ans: String.raw`<p>Draw the four dipole pictures (no moments / random / all parallel / alternating antiparallel).</p>
<ul><li><b>Diamagnetic:</b> no permanent dipoles (all electrons paired). A field induces a weak opposing moment. $\chi$ negative, about $-10^{-5}$; independent of $T$. Examples: Cu, Bi, H$_2$O, NaCl, N$_2$. Superconductors are perfect diamagnets ($\chi = -1$).</li>
<li><b>Paramagnetic:</b> permanent dipoles from unpaired electrons, randomly oriented; align partly with a field. $\chi$ positive, $10^{-5}$ to $10^{-3}$. Curie law $\chi = C/T$. Examples: O$_2$, Al, Pt, CuSO$_4$.</li>
<li><b>Ferromagnetic:</b> strong exchange interaction aligns all moments parallel within domains, giving spontaneous magnetisation and hysteresis. $\chi$ very large, $10^{2}$ to $10^{5}$. Above the Curie temperature it becomes paramagnetic: $\chi = C/(T-\theta)$. Examples: Fe, Co, Ni, Gd.</li>
<li><b>Antiferromagnetic:</b> neighbouring equal moments antiparallel; net moment zero. $\chi$ small, positive; rises with $T$ up to the Néel temperature $T_N$, then falls as $\chi = C/(T+\theta)$. Examples: MnO, NiO, FeO, Cr.</li></ul>
<p>(Ferrimagnets such as Fe$_3$O$_4$ have unequal antiparallel moments and a net magnetisation.)</p>`},
    {q: 'Describe how magnetic materials are used in data storage devices. Explain the roles of hard and soft magnetic materials and of antiferromagnets in a hard disk drive.', m: 10, ans: String.raw`<p><b>Principle:</b> a bit is a region magnetised in one of two directions; it is written by a local field and read by sensing its stray field.</p>
<p><b>Hard materials (recording medium):</b> thin films of CoCrPt alloy grains on the platter, or ferrite particles on tapes and cards. High coercivity and remanence keep bits stable for years; small grains allow high density (perpendicular recording).</p>
<p><b>Soft materials (write head):</b> a soft ferromagnetic core (permalloy, CoFe) with a coil. Low coercivity lets the head field switch rapidly at GHz rates with low loss.</p>
<p><b>Read head and antiferromagnets:</b> a GMR/TMR spin valve has a pinned ferromagnetic layer and a free layer separated by a spacer. The pinned layer is fixed by exchange coupling to an antiferromagnetic layer (IrMn or PtMn). The free layer follows the bit's field; parallel alignment gives low resistance, antiparallel high, so the bit is read as a resistance change.</p>
<p><b>Other devices:</b> magnetic tape ($\gamma$-Fe$_2$O$_3$, CrO$_2$, Ba ferrite) for archives; magnetic stripe cards; MRAM based on magnetic tunnel junctions, non-volatile and fast.</p>`},
    {q: 'Draw and explain the hysteresis loop of a ferromagnet, marking saturation, remanence and coercivity. Compare soft and hard magnetic materials with examples and uses.', m: 8, ans: String.raw`<p>Plot $B$ against $H$. Starting from an unmagnetised sample, $B$ rises along the initial curve to saturation (all domains aligned). Reducing $H$ to zero leaves remanence $B_r$. A reverse field $-H_c$ (coercivity) reduces $B$ to zero; further reverse field gives negative saturation; the cycle closes through $+H_c$. Domain wall movement and rotation are irreversible, so the loop encloses an area equal to the energy lost per cycle per unit volume.</p>
<p><b>Soft:</b> narrow loop, low $H_c$, high permeability, low loss: Fe-Si steel, permalloy, soft ferrites; transformer and motor cores, write heads.</p>
<p><b>Hard:</b> wide loop, high $H_c$ and $B_r$: Nd$_2$Fe$_{14}$B, SmCo$_5$, alnico, Ba ferrite, CoCrPt; permanent magnets, recording media.</p>`},
    {q: String.raw`(FAT F1 2025-26, Q10a, 10 marks) Explain how materials are classified as paramagnetic, ferromagnetic, antiferromagnetic and ferrimagnetic based on the electron spin arrangement.`, m: 10, ans: String.raw`<p>All four contain atoms with <b>unpaired electrons</b> (permanent moments, $\mu = \sqrt{n(n+2)}$ BM); they differ in how the spins are arranged. (Draw arrows for each.)</p>
<p><b>Paramagnetic</b> (random): moments point randomly because thermal energy beats any interaction; no net $M$ without a field; partial alignment in a field; $\chi$ small, positive, $\chi = C/T$ (Curie law). Examples: O$_2$, Al, CuSO$_4\cdot$5H$_2$O, transition-metal salts.</p>
<p><b>Ferromagnetic</b> (all parallel within domains): strong exchange coupling aligns neighbouring spins parallel, giving spontaneous magnetisation in domains; $\chi$ very large ($10^2$ to $10^5$), field dependent; hysteresis (remanence, coercivity); above the Curie temperature $T_C$ becomes paramagnetic, $\chi = C/(T - \theta)$. Examples: Fe, Co, Ni, Gd.</p>
<p><b>Antiferromagnetic</b> (antiparallel, equal): neighbouring spins align antiparallel with equal moments (superexchange through O$^{2-}$ in NiO, MnO), so net $M = 0$; $\chi$ small, positive, rises with $T$ to a maximum at the Néel temperature $T_N$, then falls (paramagnetic, $\chi = C/(T+\theta)$). Examples: MnO, NiO, FeO, Cr.</p>
<p><b>Ferrimagnetic</b> (antiparallel, unequal): two sublattices aligned antiparallel but with unequal moments, so a net moment remains; large $\chi$, domains and hysteresis; paramagnetic above $T_C$. Examples: Fe$_3$O$_4$, ferrites MFe$_2$O$_4$ (MgFe$_2$O$_4$, MnZn ferrite) used in memory and transformer cores.</p>`},
    {q: String.raw`(FAT G1 Nov 2025, Q7, 10 marks) Distinguish between diamagnetic, paramagnetic and ferromagnetic materials. Write any five applications of magnetic materials.`, m: 10, ans: String.raw`<div class="tw"><table><tr><th>Property</th><th>Dia</th><th>Para</th><th>Ferro</th></tr>
<tr><td>Unpaired electrons</td><td>none (all paired)</td><td>present, random</td><td>present, aligned in domains</td></tr>
<tr><td>Behaviour in field</td><td>weakly repelled</td><td>weakly attracted</td><td>strongly attracted, stays magnetised</td></tr>
<tr><td>$\chi$</td><td>small, negative ($\sim -10^{-5}$)</td><td>small, positive ($10^{-5}$ to $10^{-3}$)</td><td>very large ($10^2$ to $10^5$)</td></tr>
<tr><td>$\mu_r$</td><td>slightly &lt; 1</td><td>slightly &gt; 1</td><td>$\gg 1$</td></tr>
<tr><td>Temperature</td><td>independent</td><td>$\chi = C/T$</td><td>paramagnetic above $T_C$</td></tr>
<tr><td>Hysteresis</td><td>no</td><td>no</td><td>yes</td></tr>
<tr><td>Examples</td><td>Bi, Cu, H$_2$O, superconductors ($\chi = -1$)</td><td>Al, O$_2$, Pt</td><td>Fe, Co, Ni</td></tr></table></div>
<p><b>Applications:</b> (1) data storage: HDD platters, magnetic tapes, credit-card stripes, MRAM; (2) soft magnetic cores in transformers, motors, inductors; (3) permanent magnets (NdFeB, SmCo) in motors, generators, speakers; (4) MRI (superconducting magnets, paramagnetic Gd contrast agents) and magnetic drug delivery; (5) sensors (Hall, GMR read heads) and mu-metal shielding; also maglev.</p>`},
    {q: String.raw`(CAT-style, 5 marks) Above its Curie temperature a ferromagnet has $\chi = 2.0\times10^{-3}$ at 700 K and $1.0\times10^{-3}$ at 800 K. Find $\theta$ and $C$. Sketch $1/\chi$ against $T$ for para-, ferro- and antiferromagnets.`, m: 5, ans: String.raw`<p>$\chi = C/(T-\theta)$: $2.0\times10^{-3}(700-\theta) = 1.0\times10^{-3}(800-\theta) \Rightarrow \theta = 600$ K; $C = 2.0\times10^{-3}\times100 = 0.20$ K. (3 marks)</p>
<p>Sketch (2 marks): straight lines of $1/\chi$ vs $T$: paramagnet through the origin; ferromagnet cutting the $T$ axis at $+\theta$ (only valid above $T_C$); antiferromagnet extrapolating to $-\theta$ (valid above $T_N$).</p>`},
    {q: String.raw`(CAT-style, 6 marks) Explain domain theory and the hysteresis of a ferromagnet. A core with loop area 250 J m$^{-3}$ per cycle and volume $2.0\times10^{-3}$ m$^3$ runs at 50 Hz. Find the hysteresis power loss and say what kind of material should be used.`, m: 6, ans: String.raw`<p><b>Domains (2 marks):</b> a ferromagnet consists of small regions (domains) in which exchange coupling aligns all moments parallel. In an unmagnetised sample domains point in different directions and cancel. A field makes favourably oriented domains grow by domain-wall motion and then rotates them until saturation.</p>
<p><b>Hysteresis (2 marks):</b> wall motion is irreversible (walls stick at defects), so $B$ lags $H$: on removing the field remanence $B_r$ remains; a reverse field $H_c$ is needed to demagnetise; the loop area is energy dissipated per cycle per unit volume.</p>
<p><b>Loss (2 marks):</b> $P = 250\times2.0\times10^{-3}\times50 = 25$ W. A soft magnetic material (Fe-Si steel, soft ferrite, permalloy) with a narrow loop keeps this small.</p>`}
  ]
});


COURSE.lessons.push({
  id: 'm3-5',
  mod: 3,
  title: 'Liquid cooling: coolants and thermal conductivity',
  min: 30,
  html: String.raw`
<p class="lead">Every current-carrying material wastes some energy as heat ($P = I^2R$). Chips, batteries and reactors must shed that heat or they fail. Liquids carry heat away far better than air; this lesson covers why, which liquids, and how to size a cooling loop.</p>

<h2>1. Thermal conductivity</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Thermal conductivity $k$:</b> the rate of heat flow through unit area of a material per unit temperature gradient (W m$^{-1}$ K$^{-1}$).</li>
<li><b>Specific heat $c_p$:</b> heat needed to raise 1 kg of the substance by 1 K (J kg$^{-1}$ K$^{-1}$); it sets how much heat a flowing coolant can carry.</li>
<li><b>Coolant:</b> a fluid that absorbs heat from a hot component and carries it to a place where it can be rejected (radiator, heat exchanger).</li>
<li><b>Liquid cooling:</b> heat removal by circulating a liquid in contact with, or through plates attached to, the heat source.</li></ul></div>

<p>Heat flows from hot to cold by conduction, convection and radiation. <b>Thermal conductivity $k$</b> measures how easily heat is conducted through a material. It is defined by <b>Fourier's law</b>:</p>
<div class="box formula"><p class="t">Key formulas</p>
$$\frac{Q}{t} = -kA\frac{dT}{dx} \quad\Rightarrow\quad \frac{Q}{t} = \frac{kA\,\Delta T}{d}\ \text{(slab of thickness } d\text{)}$$
<p>$k$ in W m$^{-1}$ K$^{-1}$; $A$ = area (m$^2$).</p>
$$\text{Heat carried by a flowing coolant: } \dot Q = \dot m\,c_p\,\Delta T$$
<p>$\dot m$ = mass flow rate (kg s$^{-1}$), $c_p$ = specific heat (J kg$^{-1}$ K$^{-1}$), $\Delta T$ = temperature rise of the coolant.</p>
$$\text{Wiedemann-Franz law (metals): } \frac{k}{\sigma T} = L = 2.44\times10^{-8}\ \text{W}\,\Omega\,\text{K}^{-2}$$</div>
<p><b>How heat moves:</b> in metals, mostly by free electrons (the same electrons that carry current, hence Wiedemann-Franz: good electrical conductors are good thermal conductors); in non-metals and liquids, by lattice vibrations (phonons) and molecular collisions. Liquids have $k$ about 10 to 25 times that of air, and their high heat capacity lets a small flow carry away a lot of heat.</p>

<div class="tw"><table>
<tr><th>Material</th><th>$k$ (W m$^{-1}$ K$^{-1}$, about 25 °C)</th><th>$c_p$ (kJ kg$^{-1}$ K$^{-1}$)</th></tr>
<tr><td>Air</td><td>0.026</td><td>1.0</td></tr>
<tr><td>Water</td><td>0.60</td><td>4.18</td></tr>
<tr><td>Ethylene glycol</td><td>0.25</td><td>2.4</td></tr>
<tr><td>50:50 ethylene glycol-water</td><td>about 0.4</td><td>about 3.3</td></tr>
<tr><td>Mineral (transformer) oil</td><td>about 0.13</td><td>about 1.9</td></tr>
<tr><td>Fluorocarbon dielectric fluid</td><td>about 0.06</td><td>about 1.1</td></tr>
<tr><td>Liquid sodium (hot)</td><td>about 70 to 85</td><td>about 1.3</td></tr>
<tr><td>Copper / aluminium (solid, for comparison)</td><td>401 / 237</td><td>0.39 / 0.90</td></tr>
</table></div>

<svg viewBox="0 0 600 270" class="fig" role="img" aria-label="Thermal conductivity of coolants on a logarithmic scale">
<line x1="170.0" y1="20" x2="170.0" y2="232" class="s-gray" stroke-width="0.8" stroke-dasharray="3 3"/>
<text x="170.0" y="248" text-anchor="middle" font-size="11" fill="currentColor">0.01</text>
<line x1="248.0" y1="20" x2="248.0" y2="232" class="s-gray" stroke-width="0.8" stroke-dasharray="3 3"/>
<text x="248.0" y="248" text-anchor="middle" font-size="11" fill="currentColor">0.1</text>
<line x1="326.0" y1="20" x2="326.0" y2="232" class="s-gray" stroke-width="0.8" stroke-dasharray="3 3"/>
<text x="326.0" y="248" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<line x1="404.0" y1="20" x2="404.0" y2="232" class="s-gray" stroke-width="0.8" stroke-dasharray="3 3"/>
<text x="404.0" y="248" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<line x1="482.0" y1="20" x2="482.0" y2="232" class="s-gray" stroke-width="0.8" stroke-dasharray="3 3"/>
<text x="482.0" y="248" text-anchor="middle" font-size="11" fill="currentColor">100</text>
<line x1="560.0" y1="20" x2="560.0" y2="232" class="s-gray" stroke-width="0.8" stroke-dasharray="3 3"/>
<text x="560.0" y="248" text-anchor="middle" font-size="11" fill="currentColor">1000</text>
<rect x="170" y="24" width="32.4" height="18" rx="2" class="d-gray"/>
<text x="162" y="37" text-anchor="end" font-size="12" class="t-gray">air</text>
<text x="208.4" y="37" text-anchor="start" font-size="11" class="t-mute">0.026</text>
<rect x="170" y="50" width="60.7" height="18" rx="2" class="d-purple"/>
<text x="162" y="63" text-anchor="end" font-size="12" class="t-purple">fluorocarbon fluid</text>
<text x="236.7" y="63" text-anchor="start" font-size="11" class="t-mute">0.06</text>
<rect x="170" y="76" width="86.9" height="18" rx="2" class="d-amber"/>
<text x="162" y="89" text-anchor="end" font-size="12" class="t-amber">mineral oil</text>
<text x="262.9" y="89" text-anchor="start" font-size="11" class="t-mute">0.13</text>
<rect x="170" y="102" width="109.0" height="18" rx="2" class="d-pink"/>
<text x="162" y="115" text-anchor="end" font-size="12" class="t-pink">ethylene glycol</text>
<text x="285.0" y="115" text-anchor="start" font-size="11" class="t-mute">0.25</text>
<rect x="170" y="128" width="125.0" height="18" rx="2" class="d-teal"/>
<text x="162" y="141" text-anchor="end" font-size="12" class="t-teal">50:50 glycol-water</text>
<text x="301.0" y="141" text-anchor="start" font-size="11" class="t-mute">0.4</text>
<rect x="170" y="154" width="138.7" height="18" rx="2" class="d-blue"/>
<text x="162" y="167" text-anchor="end" font-size="12" class="t-blue">water</text>
<text x="314.7" y="167" text-anchor="start" font-size="11" class="t-mute">0.6</text>
<rect x="170" y="180" width="302.3" height="18" rx="2" class="d-red"/>
<text x="162" y="193" text-anchor="end" font-size="12" class="t-red">liquid sodium</text>
<text x="478.3" y="193" text-anchor="start" font-size="11" class="t-mute">75</text>
<rect x="170" y="206" width="359.0" height="18" rx="2" class="d-green"/>
<text x="162" y="219" text-anchor="end" font-size="12" class="t-green">copper (solid)</text>
<text x="523.0" y="219" text-anchor="end" font-size="11" class="f-bg">401</text>
<text x="365" y="266" text-anchor="middle" font-size="11" class="t-mute">thermal conductivity k (W m⁻¹ K⁻¹), log scale</text>
</svg>
<p>Note the log scale: water conducts about 23 times better than air, and liquid metals about 100 times better than water. Water's advantage is even larger per unit volume: its volumetric heat capacity ($\rho c_p \approx 4.2\times10^{6}$ J m$^{-3}$ K$^{-1}$) is about 3500 times that of air.</p>
<h2>2. Types of coolants</h2>
<div class="cards"><div class="card2 blue"><b>Aqueous</b>water, DI water, water-glycol, formate/acetate brines: best heat transfer, cheap; conduct electricity, can freeze or corrode.</div><div class="card2 purple"><b>Dielectric</b>mineral oil, esters, fluorocarbons, HFEs, silicone oil: can touch live electronics; lower $k$ and $c_p$.</div><div class="card2 red"><b>Liquid metal</b>Na, NaK, Pb-Bi, Ga-In: very high $k$, high boiling point; reactive (Na with water) or costly.</div><div class="card2 teal"><b>Cryogenic and two-phase</b>liquid N$_2$, liquid He, refrigerants: use latent heat of boiling; superconducting magnets, chillers.</div></div>

<ol>
<li><b>Water (deionised):</b> highest $c_p$ of common liquids, good $k$, cheap, non-toxic. Drawbacks: freezes at 0 °C, conducts electricity once ions dissolve, corrodes metals; needs inhibitors. Used in PC loops, data-centre cold plates, PWR nuclear reactors.</li>
<li><b>Water-glycol mixtures (ethylene or propylene glycol):</b> antifreeze, lower freezing point and higher boiling point; slightly poorer heat transfer. Car radiators, EV battery packs, outdoor chillers. Propylene glycol is preferred where toxicity matters.</li>
<li><b>Dielectric fluids (for direct contact with electronics):</b> mineral oil and synthetic esters (transformers, single-phase immersion), engineered fluorocarbons (single- and two-phase immersion; low-boiling fluids boil on the chip and condense above it), silicone oils. Electrically insulating, so servers can be fully submerged.</li>
<li><b>Refrigerants (two-phase):</b> evaporate and absorb latent heat; used in vapour-compression chillers and some direct-to-chip systems.</li>
<li><b>Liquid metals:</b> Na, NaK, Pb-Bi, Ga-In alloys: very high $k$, high boiling points; fast-breeder reactors (India's PFBR at Kalpakkam uses liquid sodium), some high-power electronics.</li>
<li><b>Cryogenic liquids:</b> liquid N$_2$ (77 K) and liquid He (4.2 K) cool superconducting magnets (MRI) and sensors.</li>
<li><b>Nanofluids:</b> base liquid with dispersed nanoparticles (Al$_2$O$_3$, CuO, Cu, carbon nanotubes) to raise thermal conductivity (a link to the nanomaterials lessons).</li>
</ol>
<div class="box"><p class="t">Properties of a good coolant</p>
<p>High thermal conductivity and high specific heat; low viscosity (easy pumping); low freezing point and high boiling point (wide liquid range); chemically and thermally stable; non-corrosive and compatible with seals and metals; non-flammable, non-toxic, environmentally safe (low global-warming potential); dielectric if it touches electronics; low cost.</p></div>

<h2>3. Liquid cooling systems and applications</h2>
<svg viewBox="0 0 600 250" class="fig" role="img" aria-label="Direct-to-chip liquid cooling loop: pump, cold plate on the chip, radiator with fan and reservoir">
<rect x="40" y="150" width="150" height="26" rx="3" class="s-gray f-gray" stroke-width="2"/><text x="115" y="168" text-anchor="middle" font-size="12" class="t-mute">CPU / GPU chip</text>
<rect x="50" y="110" width="130" height="38" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="115" y="127" text-anchor="middle" font-size="12" class="t-amber">copper cold plate</text><text x="115" y="141" text-anchor="middle" font-size="10" class="t-amber">micro-channels</text>
<rect x="400" y="40" width="150" height="80" rx="5" class="s-teal f-teal" stroke-width="2"/><text x="475" y="72" text-anchor="middle" font-size="12" class="t-teal">radiator / heat</text><text x="475" y="88" text-anchor="middle" font-size="12" class="t-teal">exchanger + fan</text>
<line x1="415" y1="128" x2="415" y2="146" class="s-teal" stroke-width="1.5"/>
<line x1="445" y1="128" x2="445" y2="146" class="s-teal" stroke-width="1.5"/>
<line x1="475" y1="128" x2="475" y2="146" class="s-teal" stroke-width="1.5"/>
<line x1="505" y1="128" x2="505" y2="146" class="s-teal" stroke-width="1.5"/>
<line x1="535" y1="128" x2="535" y2="146" class="s-teal" stroke-width="1.5"/>
<text x="475" y="160" text-anchor="middle" font-size="11" class="t-teal">heat to air</text>
<circle cx="300" cy="200" r="22" class="s-purple f-purple" stroke-width="2"/><text x="300" y="204" text-anchor="middle" font-size="12" class="t-purple">pump</text>
<rect x="420" y="180" width="110" height="44" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="475" y="206" text-anchor="middle" font-size="12" class="t-blue">reservoir</text>
<path d="M115,110 L115,80 L392,80" fill="none" class="s-red" stroke-width="4"/>
<line x1="380" y1="80" x2="389.0" y2="80.0" class="s-red" stroke-width="4"/><polygon points="398,80 389.0,85.0 389.0,75.0" class="d-red"/>
<text x="250" y="72" text-anchor="middle" font-size="12" class="t-red">hot coolant (T + ΔT)</text>
<path d="M530,120 L560,120 L560,202 L540,202" fill="none" class="s-blue" stroke-width="4"/>
<line x1="548" y1="202" x2="541.0" y2="202.0" class="s-blue" stroke-width="4"/><polygon points="532,202 541.0,197.0 541.0,207.0" class="d-blue"/>
<path d="M420,202 L330,202" fill="none" class="s-blue" stroke-width="4"/>
<line x1="340" y1="202" x2="332.0" y2="202.0" class="s-blue" stroke-width="4"/><polygon points="323,202 332.0,197.0 332.0,207.0" class="d-blue"/>
<path d="M278,200 L200,200 L200,130 L190,130" fill="none" class="s-blue" stroke-width="4"/>
<line x1="196" y1="130" x2="191.0" y2="130.0" class="s-blue" stroke-width="4"/><polygon points="182,130 191.0,125.0 191.0,135.0" class="d-blue"/>
<text x="240" y="240" text-anchor="middle" font-size="12" class="t-blue">cool coolant (T)</text>
<text x="300" y="130" text-anchor="middle" font-size="11" class="t-mute">heat picked up: Q = m cp ΔT</text>
</svg>
<ul>
<li><b>Direct-to-chip (cold plate) cooling:</b> a copper cold plate sits on the CPU/GPU; coolant flows through micro-channels and carries heat to a radiator or heat exchanger. Used in gaming PCs, AI servers, supercomputers.</li>
<li><b>Immersion cooling:</b> whole servers sit in a dielectric fluid; single-phase (oil circulates) or two-phase (fluid boils at the chip and condenses on a coil).</li>
<li><b>EV battery thermal management:</b> glycol-water flows through plates between cells, keeping them near 25 to 40 °C for life and safety.</li>
<li><b>Power transformers:</b> mineral oil both insulates and cools the windings.</li>
<li><b>Nuclear reactors:</b> water (PWR, BWR), heavy water (PHWR, India's main design), liquid sodium (fast breeders).</li>
<li><b>Others:</b> car engines, lasers, MRI magnets, rocket engines (regenerative fuel cooling), industrial machining coolants.</li>
</ul>

<h3>Immersion cooling: single-phase and two-phase</h3>
<svg viewBox="0 0 600 240" class="fig" role="img" aria-label="Single-phase and two-phase immersion cooling tanks">
<rect x="30" y="40" width="240" height="160" rx="6" class="s-gray f-bg" stroke-width="2"/>
<rect x="32" y="60" width="236" height="138" class="f-amber"/>
<rect x="120" y="105" width="60" height="80" rx="3" class="s-gray f-gray" stroke-width="2"/><text x="150" y="150" text-anchor="middle" font-size="11" class="t-mute">server</text>
<text x="150" y="30" text-anchor="middle" font-size="13" class="t-amber">single-phase immersion</text>
<path d="M60,180 L60,80" fill="none" class="s-red" stroke-width="3"/><line x1="60" y1="95" x2="60.0" y2="84.0" class="s-red" stroke-width="3"/><polygon points="60,75 65.0,84.0 55.0,84.0" class="d-red"/>
<path d="M240,80 L240,180" fill="none" class="s-blue" stroke-width="3"/><line x1="240" y1="165" x2="240.0" y2="176.0" class="s-blue" stroke-width="3"/><polygon points="240,185 235.0,176.0 245.0,176.0" class="d-blue"/>
<text x="150" y="222" text-anchor="middle" font-size="11" class="t-mute">oil or ester is pumped to an external cooler</text>
<text x="150" y="78" text-anchor="middle" font-size="11" class="t-amber">dielectric liquid circulates</text>
<rect x="330" y="40" width="240" height="160" rx="6" class="s-gray f-bg" stroke-width="2"/>
<rect x="332" y="80" width="236" height="118" class="f-purple"/>
<rect x="420" y="105" width="60" height="80" rx="3" class="s-gray f-gray" stroke-width="2"/><text x="450" y="150" text-anchor="middle" font-size="11" class="t-mute">server</text>
<text x="450" y="30" text-anchor="middle" font-size="13" class="t-purple">two-phase immersion</text>
<circle cx="440" cy="100" r="3" class="s-purple f-bg" stroke-width="1.5"/>
<circle cx="455" cy="92" r="4" class="s-purple f-bg" stroke-width="1.5"/>
<circle cx="470" cy="98" r="3" class="s-purple f-bg" stroke-width="1.5"/>
<circle cx="448" cy="86" r="4" class="s-purple f-bg" stroke-width="1.5"/>
<circle cx="462" cy="84" r="3" class="s-purple f-bg" stroke-width="1.5"/>
<line x1="370" y1="55" x2="530" y2="55" class="s-blue" stroke-width="4"/><text x="450" y="51" text-anchor="middle" font-size="11" class="t-blue">condenser coil</text>
<text x="530" y="74" text-anchor="middle" font-size="10" class="t-purple">vapour</text>
<text x="450" y="222" text-anchor="middle" font-size="11" class="t-mute">fluid boils on the chip (latent heat), drips back</text>
</svg>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A 150 W CPU is cooled by water ($c_p = 4180$ J kg$^{-1}$ K$^{-1}$). If the water may warm by only 5 K, what mass flow rate is needed? Express it in litres per minute.</p>
<p class="sol">Solution</p>
<ol><li>$\dot m = \dot Q/(c_p\Delta T) = 150/(4180\times5) = 7.18\times10^{-3}$ kg s$^{-1}$.</li>
<li>Water has about 1 kg per litre: $7.18\times10^{-3}\times60 = 0.43$ L min$^{-1}$.</li></ol>
<p class="ans">Answer: about $7.2\times10^{-3}$ kg s$^{-1}$, i.e. 0.43 L min$^{-1}$</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Heat flows across a 1 mm thick layer of area 0.01 m$^2$ with a 10 K temperature difference. Compare the heat flow if the layer is water ($k = 0.60$) and if it is still air ($k = 0.026$ W m$^{-1}$ K$^{-1}$).</p>
<p class="sol">Solution</p>
<ol><li>Water: $Q/t = kA\Delta T/d = 0.60\times0.01\times10/0.001 = 60$ W.</li>
<li>Air: $0.026\times0.01\times10/0.001 = 2.6$ W.</li>
<li>Ratio $= 0.60/0.026 \approx 23$.</li></ol>
<p class="ans">Answer: 60 W through water, 2.6 W through air: water conducts about 23 times better</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A 1 kW power module is cooled with a coolant temperature rise of 10 K. Compare the mass flow needed with water ($c_p = 4.18$ kJ kg$^{-1}$ K$^{-1}$) and with mineral oil ($c_p = 1.9$ kJ kg$^{-1}$ K$^{-1}$).</p>
<p class="sol">Solution</p>
<ol><li>Water: $\dot m = 1000/(4180\times10) = 0.0239$ kg s$^{-1}$.</li>
<li>Oil: $\dot m = 1000/(1900\times10) = 0.0526$ kg s$^{-1}$.</li>
<li>Oil needs about 2.2 times more flow (and, being more viscous, more pumping power), but it is a dielectric and can touch live parts.</li></ol>
<p class="ans">Answer: water 0.024 kg s$^{-1}$; oil 0.053 kg s$^{-1}$</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Using the Wiedemann-Franz law, estimate the thermal conductivity of copper at 300 K, given $\sigma = 5.96\times10^{7}$ S m$^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>$k = L\sigma T = 2.44\times10^{-8}\times5.96\times10^{7}\times300$.</li></ol>
<p class="ans">Answer: $k \approx 436$ W m$^{-1}$ K$^{-1}$ (measured: about 401), which is why copper is used for cold plates</p></div>

<div class="wex"><p class="lab">Worked example 5 (click through)</p>
<p class="q">An EV battery pack produces 5.0 kW of heat during fast charging. The 50:50 glycol-water coolant ($c_p = 3.3$ kJ kg$^{-1}$ K$^{-1}$, density 1.07 kg L$^{-1}$) may warm by 6 K. Find the flow rate in kg s$^{-1}$ and L min$^{-1}$, and compare with pure water ($c_p = 4.18$ kJ kg$^{-1}$ K$^{-1}$, 1.00 kg L$^{-1}$).</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Heat balance: $\dot Q = \dot m c_p\Delta T \Rightarrow \dot m = \dot Q/(c_p\Delta T)$. Convert: 5.0 kW = 5000 W, 3.3 kJ = 3300 J.</div>
<div class="st">Step 2. Glycol-water: $\dot m = 5000/(3300\times6) = 0.253$ kg s$^{-1}$.</div>
<div class="st">Step 3. Volume flow $= 0.253/1.07 = 0.236$ L s$^{-1}$ $= 14.2$ L min$^{-1}$.</div>
<div class="st">Step 4. Pure water: $\dot m = 5000/(4180\times6) = 0.199$ kg s$^{-1}$ $= 12.0$ L min$^{-1}$.</div>
<div class="st">Step 5. Glycol needs about 18 % more flow (lower $c_p$, higher viscosity, more pump work), but it does not freeze in winter, so EVs use it.</div>
</div>
<p class="ans">Answer: glycol-water 0.25 kg s$^{-1}$ (14.2 L min$^{-1}$); water 0.20 kg s$^{-1}$ (12.0 L min$^{-1}$)</p></div>

<div class="wex"><p class="lab">Worked example 6 (why thermal paste matters)</p>
<p class="q">A chip pushes 100 W through a contact layer of area 4 cm$^2$ and thickness 0.1 mm into its cold plate. Find the temperature drop across the layer if it is thermal paste ($k = 5$ W m$^{-1}$ K$^{-1}$) and if it is trapped air ($k = 0.026$).</p>
<p class="sol">Solution</p>
<ol><li>$\Delta T = \dfrac{(Q/t)\,d}{kA}$ with $d = 1\times10^{-4}$ m, $A = 4\times10^{-4}$ m$^2$.</li>
<li>Paste: $\Delta T = 100\times10^{-4}/(5\times4\times10^{-4}) = 5.0$ K.</li>
<li>Air: $\Delta T = 100\times10^{-4}/(0.026\times4\times10^{-4}) = 962$ K: impossible in practice; the chip would overheat and throttle long before.</li></ol>
<p class="ans">Answer: 5 K through paste, about 960 K through an air gap. Even a tiny air layer ruins cooling, so gaps are filled with high-$k$ interface materials.</p></div>

<div class="wex"><p class="lab">Worked example 7 (latent heat: two-phase cooling)</p>
<p class="q">A dielectric fluid has latent heat of vaporisation 88 kJ kg$^{-1}$ and $c_p = 1.1$ kJ kg$^{-1}$ K$^{-1}$. To remove 1.0 kW, compare the mass flow if (a) the fluid boils (two-phase) and (b) it only warms by 10 K (single-phase).</p>
<p class="sol">Solution</p>
<ol><li>(a) $\dot m = \dot Q/L_v = 1000/88\,000 = 0.0114$ kg s$^{-1}$.</li>
<li>(b) $\dot m = \dot Q/(c_p\Delta T) = 1000/(1100\times10) = 0.0909$ kg s$^{-1}$.</li></ol>
<p class="ans">Answer: boiling needs 8 times less fluid, and the chip stays at the boiling point of the fluid. That is the advantage of two-phase immersion.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: a 20 kW transformer loss is carried by oil ($c_p = 1.9$ kJ kg$^{-1}$ K$^{-1}$) warming by 15 K. Find the oil flow.</button><div hidden><p>$\dot m = 20\,000/(1900\times15) = 0.70$ kg s$^{-1}$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: estimate $k$ of aluminium at 300 K from Wiedemann-Franz ($\sigma = 3.77\times10^{7}$ S m$^{-1}$).</button><div hidden><p>$k = L\sigma T = 2.44\times10^{-8}\times3.77\times10^{7}\times300 = 276$ W m$^{-1}$ K$^{-1}$ (measured 237). Good electrical conductors are good heat conductors.</p></div></div>
<h3>Coolants as classified on your class slides</h3>
<p>Why cooling: chips are power-dense and can produce heat fluxes up to about 1000 W cm$^{-2}$; heat lowers performance and life. Coolants are used in automobiles, HVAC and home air-conditioners, computers, supercomputers and data centres, miniature, military and mobile electronics.</p>
<div class="tw"><table>
<tr><th class="l">Requirement</th><th class="l">What it means</th></tr>
<tr><td class="l">Thermophysical properties</td><td class="l">high thermal conductivity, specific heat and latent heat of vaporisation; suitable surface tension; low viscosity</td></tr>
<tr><td class="l">Electrical conductivity</td><td class="l">water and glycol-water conduct, so spills damage electronics; non-aqueous (dielectric) coolants are preferred near circuits</td></tr>
<tr><td class="l">Flammability</td><td class="l">must be non-flammable; a liquid with flash point below 93 °C counts as flammable (ethanol, methanol, benzene); PFCs and HFEs are non-flammable</td></tr>
<tr><td class="l">Toxicity</td><td class="l">leaks happen; fluorocarbons and hydrofluoroethers are less toxic than ethylene glycol</td></tr>
<tr><td class="l">Material compatibility</td><td class="l">must not corrode wetted parts; Cu and Al are preferred (high $k$, compatible with most coolants)</td></tr>
<tr><td class="l">Environment</td><td class="l">low GWP and ODP: perfluorocarbons have high GWP but zero ODP; hydrofluoroethers have low GWP and zero ODP</td></tr>
<tr><td class="l">Cost</td><td class="l">water is cheap; antifreeze, glycols and inhibitors add cost</td></tr>
</table></div>
<ol>
<li><b>Aqueous coolants (water):</b> good $k$, high $c_p$ and latent heat, low viscosity, low risk, compatible with most materials; but freezes at 0 °C, so additives are used. Water-NaCl or water-CaCl$_2$ brines have low freezing points but are highly corrosive.</li>
<li><b>Deionised water:</b> tap water carries minerals and microbes; DI water is less corrosive, but air exposure makes it corrosive again, so inhibitors are still added (phosphates, tolyltriazole, 2-ethylhexanoic acid).</li>
<li><b>Water-glycol</b> (ethylene or propylene glycol): much lower freezing point and higher boiling point than water.</li>
<li><b>Water-potassium formate / acetate:</b> less corrosive than chloride brines, very low freezing point (the slide quotes about −70 °C at high concentration); used in food, beverage, chemical and pharmaceutical plants.</li>
<li><b>Dielectric coolants:</b> electrically insulating fluids (fluorocarbons, HFEs, oils) that can touch chips: data-centre immersion and direct-to-chip cooling.</li>
</ol>
<div class="box danger"><p class="t">Slide check</p>
<ul>
<li>The slide says "PFC and HFE are <b>inflammable</b> and suitable for cooling". "Inflammable" means the same as flammable; the intended word is <b>non-flammable</b>, which is why they are suitable.</li>
<li>The slide lists "high thermal conductivity, boiling point, specific heat" for water-glycol. Only the boiling point rises; adding glycol <b>lowers</b> $k$ (water about 0.60, 50 % ethylene glycol about 0.38 W m$^{-1}$ K$^{-1}$) and $c_p$ (4.18 vs about 3.3 kJ kg$^{-1}$ K$^{-1}$). Glycol is added for freeze protection, at some cost in heat transfer.</li>
</ul></div>


<div class="tw"><table>
<tr><th>Coolant</th><th>Heat transfer</th><th>Touches live parts?</th><th>Freezing</th><th>Main use</th></tr>
<tr><td class="l">Deionised water</td><td class="g">best ($c_p$ 4.18, $k$ 0.60)</td><td class="r">no</td><td class="r">0 °C</td><td class="l">PC loops, cold plates, reactors</td></tr>
<tr><td class="l">Water-glycol</td><td class="y">good</td><td class="r">no</td><td class="g">down to about −37 °C (50:50)</td><td class="l">cars, EV packs, chillers</td></tr>
<tr><td class="l">Mineral oil / ester</td><td class="y">fair</td><td class="g">yes</td><td class="g">low</td><td class="l">transformers, single-phase immersion</td></tr>
<tr><td class="l">Fluorocarbon / HFE</td><td class="y">fair (but boils: latent heat)</td><td class="g">yes</td><td class="g">very low</td><td class="l">two-phase immersion, data centres</td></tr>
<tr><td class="l">Liquid sodium</td><td class="g">excellent ($k$ about 70)</td><td class="r">no (conducts)</td><td class="r">98 °C, solid at room T</td><td class="l">fast breeder reactors</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip</p>
<ul><li>For "types of coolants" write a classification (aqueous, dielectric, liquid metal, cryogenic/two-phase), give merits and demerits of each, then a list of ideal-coolant properties: that structure fits a 10-mark answer.</li>
<li>Numericals here are almost always $\dot Q = \dot m c_p\Delta T$ or $Q/t = kA\Delta T/d$: write the formula, convert kJ to J and mm/cm to m, then substitute.</li></ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using °C instead of a temperature <b>difference</b>: in $kA\Delta T/d$ and $\dot m c_p\Delta T$ a difference of 1 °C equals 1 K, so either works, but never put 25 °C as "298" into a difference.</li>
<li>Forgetting to convert kJ to J in $c_p$ (4.18 kJ = 4180 J).</li>
<li>Thinking plain tap water is a safe dielectric. Ions make it conductive; only dielectric fluids can touch live electronics.</li>
<li>Assuming the coolant with highest $k$ is always best: $c_p$, viscosity, freezing point, toxicity and cost matter too.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Fourier's law</div><div class="bk">$Q/t = -kA\,dT/dx$; for a slab, $kA\Delta T/d$.</div></div>
<div class="flip"><div class="fr">Heat carried by a coolant</div><div class="bk">$\dot Q = \dot mc_p\Delta T$.</div></div>
<div class="flip"><div class="fr">$k$ of water vs air</div><div class="bk">0.60 vs 0.026 W m$^{-1}$ K$^{-1}$: about 23 times.</div></div>
<div class="flip"><div class="fr">Why add glycol?</div><div class="bk">Antifreeze: lower freezing point, higher boiling point. Heat transfer gets slightly worse.</div></div>
<div class="flip"><div class="fr">Coolant safe on live circuits</div><div class="bk">A dielectric fluid: mineral oil, ester, fluorocarbon, HFE.</div></div>
<div class="flip"><div class="fr">Wiedemann-Franz law</div><div class="bk">$k/(\sigma T) = L = 2.44\times10^{-8}$ W $\Omega$ K$^{-2}$ for metals.</div></div>
<div class="flip"><div class="fr">Two-phase cooling advantage</div><div class="bk">Latent heat of boiling carries much more heat per kg than warming the liquid.</div></div>
<div class="flip"><div class="fr">Coolant of India's PFBR</div><div class="bk">Liquid sodium.</div></div>
</div>
`,
  quiz: [
    {q: 'Fourier\'s law relates heat flow to', o: ['current and voltage', 'temperature gradient', 'pressure gradient', 'magnetic field'], a: 1, w: 'Q/t = -kA dT/dx.'},
    {q: 'Which coolant can be in direct contact with powered electronic boards?', o: ['tap water', 'salt water', 'a fluorocarbon dielectric fluid', '50:50 glycol-water'], a: 2, w: 'Dielectric fluids are electrical insulators; water-based coolants are not safe on live parts.'},
    {q: 'Glycol is added to water in car and EV coolant mainly to', o: ['increase thermal conductivity', 'lower the freezing point', 'make it a dielectric', 'reduce cost'], a: 1, w: 'It is an antifreeze; heat transfer actually becomes slightly worse.'},
    {q: 'The unit of thermal conductivity is', o: ['W m$^{-1}$ K$^{-1}$', 'J kg$^{-1}$ K$^{-1}$', 'W m$^{-2}$', 'S m$^{-1}$'], a: 0, w: 'From k = (Q/t) d / (A dT).'},
    {q: 'India\'s Prototype Fast Breeder Reactor uses as its coolant', o: ['heavy water', 'liquid sodium', 'liquid helium', 'mineral oil'], a: 1, w: 'Liquid metal sodium has very high thermal conductivity and does not slow neutrons much.'},
    {q: 'To remove 2 kW with water ($c_p$ = 4.18 kJ/kg K) at a 10 K rise, the flow is about', o: ['0.048 kg/s', '0.48 kg/s', '0.0048 kg/s', '4.8 kg/s'], a: 0, w: '2000/(4180 x 10) = 0.048 kg/s.'},
    {q: 'Which property of water makes it the best common coolant for carrying heat away?', o: ['its low density', 'its high specific heat (4.18 kJ/kg K)', 'its electrical conductivity', 'its high viscosity'], a: 1, w: 'High cp means each kilogram carries a lot of heat for a small temperature rise; viscosity and conductivity are drawbacks.'},
    {q: String.raw`100 W passes through a 0.1 mm layer of area 4 cm$^2$ with $k = 5$ W m$^{-1}$ K$^{-1}$. The temperature drop is`, o: ['0.5 K', '5 K', '50 K', '500 K'], a: 1, w: String.raw`$\Delta T = (Q/t)d/(kA) = 100\times10^{-4}/(5\times4\times10^{-4}) = 5$ K.`},
    {q: 'Two-phase immersion cooling removes heat mainly through', o: ['radiation', 'the latent heat of vaporisation of the fluid', 'electrical resistance', 'the pump'], a: 1, w: 'The fluid boils on the hot chip; vapour condenses on a coil and drips back.'},
    {q: 'Spot the error: "Adding ethylene glycol to water raises its thermal conductivity and specific heat."', o: ['Correct', 'Wrong: glycol lowers both k and cp; it is added to lower the freezing point', 'Wrong: glycol raises the freezing point', 'Wrong: glycol makes water a dielectric'], a: 1, w: 'Water 0.60 and 4.18; 50:50 mix about 0.4 and 3.3. The slide statement is corrected in this lesson.'},
    {q: 'Which coolant would short-circuit an immersed server?', o: ['mineral oil', 'fluorocarbon fluid', 'tap water', 'silicone oil'], a: 2, w: 'Dissolved ions make tap water conductive; the others are dielectrics.'},
    {q: String.raw`The Wiedemann-Franz law states that for metals`, o: [String.raw`$k\sigma = $ constant`, String.raw`$k/(\sigma T)$ = constant`, String.raw`$k = \sigma$`, String.raw`$kT/\sigma$ = constant`], a: 1, w: 'The same free electrons carry charge and heat, so k is proportional to sigma T; L = 2.44e-8 W ohm K^-2.'},
    {q: 'A liquid is classed as flammable (slides) if its flash point is below about', o: ['0 °C', '37 °C', '93 °C', '300 °C'], a: 2, w: 'Below 93 °C (ethanol, methanol, benzene) it is flammable; PFCs and HFEs are non-flammable.'},
    {q: 'Liquid helium (4.2 K) is used as a coolant mainly for', o: ['car engines', 'MRI superconducting magnets', 'transformers', 'CPU loops'], a: 1, w: 'NbTi magnet coils must stay below about 10 K; liquid N2 (77 K) suffices only for high-Tc materials.'}
  ],
  exam: [
    {q: 'What is liquid cooling? Discuss the different types of coolants with their merits and demerits, list the properties of an ideal coolant and describe two applications.', m: 10, ans: String.raw`<p><b>Liquid cooling</b> removes heat by circulating a liquid that absorbs heat at the source (cold plate or immersion bath) and rejects it at a radiator or heat exchanger. Liquids have 10 to 25 times higher thermal conductivity and much higher volumetric heat capacity than air.</p>
<p><b>Types:</b> (1) Water: highest $c_p$ (4.18 kJ/kg K), $k$ 0.6, cheap; but freezes, corrodes, conducts when ionic. (2) Water-glycol: antifreeze, wider range; slightly lower heat transfer, glycol toxicity. (3) Dielectric fluids (mineral oil, esters, fluorocarbons): electrically insulating, allow immersion; lower $k$ and $c_p$, costlier, some have high GWP. (4) Refrigerants (two-phase): use latent heat. (5) Liquid metals (Na, NaK, Ga alloys): very high $k$, high boiling point; reactive (Na burns in air and reacts with water). (6) Cryogens (liquid N$_2$, He) for superconducting magnets. (7) Nanofluids: enhanced $k$, but stability issues.</p>
<p><b>Ideal coolant:</b> high $k$ and $c_p$, low viscosity, low freezing and high boiling point, chemical and thermal stability, non-corrosive, non-flammable, non-toxic, low GWP, dielectric where needed, cheap.</p>
<p><b>Applications:</b> data-centre and AI-server cooling (cold plates and immersion tanks); EV battery thermal management with glycol loops; transformer oil; nuclear reactor coolants; CPU/GPU loops; MRI magnets.</p>`},
    {q: 'Define thermal conductivity. A copper cold plate 2 mm thick and 4 cm$^2$ in area conducts 150 W from a chip. Find the temperature difference across it ($k = 400$ W m$^{-1}$ K$^{-1}$). Also find the water flow needed to carry the heat away with a 5 K rise.', m: 6, ans: String.raw`<p>Thermal conductivity is the rate of heat flow per unit area per unit temperature gradient: $k = (Q/t)\,d/(A\Delta T)$, unit W m$^{-1}$ K$^{-1}$.</p>
<p>$\Delta T = (Q/t)\,d/(kA) = 150\times0.002/(400\times4\times10^{-4}) = 1.875$ K.</p>
<p>$\dot m = 150/(4180\times5) = 7.18\times10^{-3}$ kg s$^{-1}$ (about 0.43 L min$^{-1}$).</p>`},
    {q: 'A server rack dissipates 30 kW. Chilled water enters at 18 °C and leaves at 28 °C. Find the water flow in kg s$^{-1}$ and L min$^{-1}$. Why are dielectric fluids preferred for immersion cooling?', m: 5, ans: String.raw`<p>$\dot m = 30000/(4180\times10) = 0.718$ kg s$^{-1}$, about 43 L min$^{-1}$.</p>
<p>Immersion puts live circuits directly in the liquid, so the coolant must be an electrical insulator, chemically inert towards components, non-flammable, and (for two-phase systems) have a suitable boiling point (about 50 to 60 °C) to absorb latent heat. Water-based coolants would short-circuit and corrode the boards.</p>`},
    {q: String.raw`(CAT-style, 5 marks) An EV battery pack produces 5.0 kW of heat. A 50:50 glycol-water coolant ($c_p = 3.3$ kJ kg$^{-1}$ K$^{-1}$, 1.07 kg L$^{-1}$) may warm by 6 K. Calculate the mass and volume flow rates. Why is glycol-water used instead of pure water even though it needs more flow?`, m: 5, ans: String.raw`<p>$\dot m = \dot Q/(c_p\Delta T) = 5000/(3300\times6) = 0.253$ kg s$^{-1}$. (2 marks)</p><p>Volume flow $= 0.253/1.07 = 0.236$ L s$^{-1}$ $= 14.2$ L min$^{-1}$. (1 mark)</p><p>Pure water would need 0.199 kg s$^{-1}$, but it freezes at 0 °C and boils at 100 °C; glycol lowers the freezing point (about −37 °C for 50:50) and raises the boiling point, protecting the pack in winter and under fast charging; corrosion inhibitors are added. (2 marks)</p>`},
    {q: 'Compare single-phase and two-phase immersion cooling with a neat diagram. What properties must the immersion fluid have?', m: 6, ans: String.raw`<p><b>Diagram (2 marks):</b> two tanks with immersed servers; single-phase: liquid pumped out to an external heat exchanger and back; two-phase: fluid boils on the chips, vapour rises to a condenser coil above the liquid and drips back.</p>
<p><b>Comparison (2 marks):</b> single-phase uses sensible heat ($\dot mc_p\Delta T$), oils or esters, simpler sealing, needs a pump; two-phase uses latent heat (much more heat per kg), keeps chips near the boiling point (about 50 to 60 °C), passive circulation, but needs sealed tanks and costly fluorinated fluids.</p>
<p><b>Fluid properties (2 marks):</b> dielectric (electrically insulating), chemically inert towards components, non-flammable, low toxicity, low GWP and zero ODP, suitable boiling point (two-phase), low viscosity, high $c_p$ and $k$ for the type.</p>`},
    {q: String.raw`(CAT-style, 5 marks) A chip dissipates 100 W through a thermal interface of area 4 cm$^2$ and thickness 0.1 mm. Find the temperature drop for thermal paste ($k = 5$ W m$^{-1}$ K$^{-1}$) and for an air gap ($k = 0.026$). Comment on the role of thermal conductivity in cooling design.`, m: 5, ans: String.raw`<p>$\Delta T = (Q/t)d/(kA)$. Paste: $100\times10^{-4}/(5\times4\times10^{-4}) = 5.0$ K. (2 marks) Air: $100\times10^{-4}/(0.026\times4\times10^{-4}) = 962$ K. (2 marks)</p><p>Comment: every layer between chip and coolant adds a temperature drop inversely proportional to $k$; high-$k$ materials (Cu cold plates, metal-filled pastes, liquid metal pads) and good contact are essential, and a coolant with high $k$ and $c_p$ then carries the heat away. (1 mark)</p>`},
    {q: 'Discuss the requirements of a coolant used for electronics cooling as given on your class slides (thermophysical properties, electrical conductivity, flammability, toxicity, material compatibility, environmental impact, cost).', m: 7, ans: String.raw`<ul><li><b>Thermophysical:</b> high thermal conductivity, specific heat and latent heat; suitable surface tension; low viscosity for low pumping power.</li>
<li><b>Electrical conductivity:</b> water and glycol-water conduct, so a leak can short circuits; dielectric fluids are preferred near electronics.</li>
<li><b>Flammability:</b> non-flammable; liquids with flash point below 93 °C (ethanol, methanol, benzene) are flammable; PFCs and HFEs are non-flammable.</li>
<li><b>Toxicity:</b> leaks happen; fluorocarbons and HFEs are less toxic than ethylene glycol.</li>
<li><b>Material compatibility:</b> must not corrode wetted materials (Cu, Al, seals, plastics); inhibitors are added to water.</li>
<li><b>Environment:</b> low GWP and zero ODP; PFCs have high GWP, HFEs low GWP.</li>
<li><b>Cost:</b> water is cheapest; glycols, inhibitors and engineered fluids add cost.</li></ul><p>(1 mark each.)</p>`}
  ]
});


COURSE.lessons.push({
  id: 'm3-6',
  mod: 3,
  title: 'Nanomaterials: introduction and synthesis (top-down, bottom-up)',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">A nanometre is $10^{-9}$ m, about the width of 5 silicon atoms. When at least one dimension of a material is between 1 and 100 nm, its properties start to depend on its size. This lesson explains why and how such materials are made.</p>

<h2>1. What is a nanomaterial?</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Nanoscale:</b> 1 to 100 nm (1 nm = $10^{-9}$ m).</li>
<li><b>Nanomaterial:</b> a material with at least one external dimension, or an internal structure, in the nanoscale, whose properties differ from the bulk because of size.</li>
<li><b>Top-down approach:</b> making nanostructures by breaking down or carving a bulk material.</li>
<li><b>Bottom-up approach:</b> building nanostructures atom by atom or molecule by molecule through chemical reactions, nucleation and growth, or self-assembly.</li>
<li><b>Capping agent (stabiliser):</b> a molecule that adsorbs on a growing particle, limits its growth and prevents agglomeration (citrate, PVP, oleic acid).</li></ul></div>

<p>A <b>nanomaterial</b> has at least one dimension in the range 1 to 100 nm. Classified by how many dimensions are <b>outside</b> the nanoscale:</p>
<div class="tw"><table>
<tr><th>Class</th><th>Meaning</th><th>Examples</th></tr>
<tr><td>0-D</td><td>all three dimensions nanoscale</td><td>nanoparticles, quantum dots, fullerenes (C$_{60}$)</td></tr>
<tr><td>1-D</td><td>one dimension long</td><td>nanotubes (CNTs), nanowires, nanorods</td></tr>
<tr><td>2-D</td><td>two dimensions long, one thin</td><td>graphene, MoS$_2$ sheets, thin films</td></tr>
<tr><td>3-D</td><td>bulk built from nano units</td><td>nanocomposites, nanoporous foams, nanocrystalline metals</td></tr>
</table></div>

<svg viewBox="0 0 600 180" class="fig" role="img" aria-label="Zero, one, two and three dimensional nanomaterials">
<circle cx="75" cy="60" r="14" class="s-blue f-blue" stroke-width="2"/>
<text x="75" y="118" text-anchor="middle" font-size="14" class="t-blue">0-D</text><text x="75" y="136" text-anchor="middle" font-size="11" class="t-mute">all 3 dimensions nano</text><text x="75" y="152" text-anchor="middle" font-size="11" class="t-mute">quantum dots, C60</text>
<rect x="175" y="52" width="100" height="16" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="225" y="118" text-anchor="middle" font-size="14" class="t-green">1-D</text><text x="225" y="136" text-anchor="middle" font-size="11" class="t-mute">1 dimension long</text><text x="225" y="152" text-anchor="middle" font-size="11" class="t-mute">nanotubes, nanowires</text>
<polygon points="320,75 350,40 430,40 400,75" class="s-amber f-amber" stroke-width="2"/>
<text x="375" y="118" text-anchor="middle" font-size="14" class="t-amber">2-D</text><text x="375" y="136" text-anchor="middle" font-size="11" class="t-mute">2 dimensions long</text><text x="375" y="152" text-anchor="middle" font-size="11" class="t-mute">graphene, thin films</text>
<circle cx="501" cy="36" r="9" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="501" cy="56" r="9" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="501" cy="76" r="9" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="525" cy="36" r="9" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="525" cy="56" r="9" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="525" cy="76" r="9" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="549" cy="36" r="9" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="549" cy="56" r="9" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="549" cy="76" r="9" class="s-purple f-purple" stroke-width="1.5"/>
<text x="525" y="118" text-anchor="middle" font-size="14" class="t-purple">3-D</text><text x="525" y="136" text-anchor="middle" font-size="11" class="t-mute">bulk of nano units</text><text x="525" y="152" text-anchor="middle" font-size="11" class="t-mute">nanocomposites, foams</text>
<text x="300" y="174" text-anchor="middle" font-size="11" class="t-mute">the number = how many dimensions are NOT in the 1 to 100 nm range</text>
</svg>
<h2>2. Why size changes properties</h2>
<ol>
<li><b>Huge surface-to-volume ratio.</b> For a sphere $\dfrac{\text{surface}}{\text{volume}} = \dfrac{4\pi r^2}{\tfrac43\pi r^3} = \dfrac{3}{r}$. Shrinking $r$ a millionfold raises the ratio a millionfold. Surface atoms have fewer neighbours, higher energy, and are more reactive: faster catalysis, lower melting point.</li>
<li><b>Quantum confinement.</b> When the particle is smaller than the natural size of an electron-hole pair (exciton Bohr radius), energy levels become discrete and the band gap grows as size shrinks (lesson m3-7).</li>
<li><b>Surface plasmons</b> in metal nanoparticles give new colours (nano gold is red).</li>
</ol>
<div class="box formula"><p class="t">Key formulas</p>
$$\frac{S}{V}\Big|_{\text{sphere}} = \frac{3}{r} \qquad \frac{S}{V}\Big|_{\text{cube}} = \frac{6}{a}$$
$$\text{Fraction of surface atoms in a cube of } n \text{ atoms per edge} = \frac{n^3 - (n-2)^3}{n^3}$$
$$\text{Number of atoms in a particle} = \frac{\text{volume}\times\text{density}\times N_A}{\text{molar mass}}$$</div>

<div class="tool"><p class="tt">Surface atom counter <span>cube of n x n x n atoms</span></p>
<div class="row"><label>atoms per edge, n <input data-x="sa-n" type="number" value="10" min="3" max="100000"></label><button class="btn" data-x="sa-go">Count</button></div>
<div class="out" data-x="sa-out"></div></div>

<h2>3. Synthesis: two strategies</h2>
<svg viewBox="0 0 600 260" class="fig" role="img" aria-label="Top-down route breaks a bulk solid into nanoparticles; bottom-up route builds nanoparticles from atoms">
<rect x="20" y="40" width="110" height="80" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="75" y="85" text-anchor="middle" font-size="12" class="t-amber">bulk solid</text>
<line x1="140" y1="80" x2="196.0" y2="80.0" class="s-amber" stroke-width="3"/><polygon points="205,80 196.0,85.0 196.0,75.0" class="d-amber"/>
<rect x="215" y="50" width="50" height="60" rx="3" class="s-amber f-amber" stroke-width="2"/><rect x="270" y="50" width="30" height="30" rx="3" class="s-amber f-amber" stroke-width="2"/><rect x="270" y="85" width="30" height="25" rx="3" class="s-amber f-amber" stroke-width="2"/>
<text x="258" y="128" text-anchor="middle" font-size="11" class="t-mute">smaller pieces</text>
<line x1="310" y1="80" x2="366.0" y2="80.0" class="s-amber" stroke-width="3"/><polygon points="375,80 366.0,85.0 366.0,75.0" class="d-amber"/>
<circle cx="395" cy="62" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="395" cy="80" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="395" cy="98" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="411" cy="62" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="411" cy="80" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="411" cy="98" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="427" cy="62" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="427" cy="80" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="427" cy="98" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="443" cy="62" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="443" cy="80" r="6" class="s-green f-green" stroke-width="1.5"/>
<circle cx="443" cy="98" r="6" class="s-green f-green" stroke-width="1.5"/>
<text x="420" y="128" text-anchor="middle" font-size="11" class="t-green">nanoparticles</text>
<text x="20" y="25" font-size="13" class="t-amber">TOP-DOWN: break big into small</text><text x="590" y="25" text-anchor="end" font-size="11" class="t-mute">ball milling, lithography, laser ablation, etching</text>
<circle cx="40" cy="180" r="3.5" class="d-blue"/>
<circle cx="60" cy="200" r="3.5" class="d-blue"/>
<circle cx="35" cy="215" r="3.5" class="d-blue"/>
<circle cx="80" cy="175" r="3.5" class="d-blue"/>
<circle cx="90" cy="212" r="3.5" class="d-blue"/>
<circle cx="110" cy="190" r="3.5" class="d-blue"/>
<circle cx="70" cy="230" r="3.5" class="d-blue"/>
<circle cx="120" cy="225" r="3.5" class="d-blue"/>
<text x="78" y="252" text-anchor="middle" font-size="11" class="t-blue">atoms / ions</text>
<line x1="140" y1="205" x2="196.0" y2="205.0" class="s-blue" stroke-width="3"/><polygon points="205,205 196.0,210.0 196.0,200.0" class="d-blue"/>
<circle cx="225" cy="195" r="3.5" class="d-blue"/>
<circle cx="232" cy="207" r="3.5" class="d-blue"/>
<circle cx="220" cy="210" r="3.5" class="d-blue"/>
<circle cx="240" cy="198" r="3.5" class="d-blue"/>
<circle cx="245" cy="212" r="3.5" class="d-blue"/>
<text x="235" y="240" text-anchor="middle" font-size="11" class="t-mute">nucleus</text>
<line x1="270" y1="205" x2="326.0" y2="205.0" class="s-blue" stroke-width="3"/><polygon points="335,205 326.0,210.0 326.0,200.0" class="d-blue"/>
<circle cx="385" cy="205" r="26" class="s-green f-green" stroke-width="2"/>
<line x1="411.0" y1="205.0" x2="423.0" y2="205.0" class="s-purple" stroke-width="2"/>
<line x1="406.0" y1="220.3" x2="415.7" y2="227.3" class="s-purple" stroke-width="2"/>
<line x1="393.0" y1="229.7" x2="396.7" y2="241.1" class="s-purple" stroke-width="2"/>
<line x1="377.0" y1="229.7" x2="373.3" y2="241.1" class="s-purple" stroke-width="2"/>
<line x1="364.0" y1="220.3" x2="354.3" y2="227.3" class="s-purple" stroke-width="2"/>
<line x1="359.0" y1="205.0" x2="347.0" y2="205.0" class="s-purple" stroke-width="2"/>
<line x1="364.0" y1="189.7" x2="354.3" y2="182.7" class="s-purple" stroke-width="2"/>
<line x1="377.0" y1="180.3" x2="373.3" y2="168.9" class="s-purple" stroke-width="2"/>
<line x1="393.0" y1="180.3" x2="396.7" y2="168.9" class="s-purple" stroke-width="2"/>
<line x1="406.0" y1="189.7" x2="415.7" y2="182.7" class="s-purple" stroke-width="2"/>
<text x="385" y="209" text-anchor="middle" font-size="11" class="t-green">particle</text>
<text x="440" y="200" font-size="11" class="t-purple">capping agent</text><text x="440" y="214" font-size="11" class="t-purple">stops growth</text>
<text x="20" y="160" font-size="13" class="t-blue">BOTTOM-UP: build from atoms</text><text x="590" y="160" text-anchor="end" font-size="11" class="t-mute">chemical reduction, sol-gel, CVD, hydrothermal</text>
</svg>
<h3>Top-down: carve big into small</h3>
<ul>
<li><b>Ball milling (mechanical attrition):</b> powder and hard balls (steel, WC, ZrO$_2$) are rotated at high speed; repeated impacts fracture grains to the nanoscale. Simple, large quantities; but broad size distribution, contamination from balls, defects.</li>
<li><b>Lithography:</b> photolithography (UV through a mask onto a photoresist) and electron-beam lithography pattern features on chips; modern transistors use features of a few nm. Precise but expensive.</li>
<li><b>Laser ablation:</b> a pulsed laser vaporises a target (in a liquid or gas) and the vapour condenses into nanoparticles; clean, ligand-free particles.</li>
<li><b>Etching, sputtering, arc discharge:</b> removing or knocking out material with chemicals, ions or a plasma arc (arc discharge between graphite electrodes gives CNTs and fullerenes).</li>
</ul>
<h3>Bottom-up: build from atoms and molecules</h3>
<ul>
<li><b>Chemical reduction:</b> metal salts are reduced in solution; nuclei form and grow; a capping agent stops growth and prevents clumping. <b>Turkevich method:</b> boiling HAuCl$_4$ solution + trisodium citrate (reducer and cap) gives gold particles of about 15 to 20 nm. <b>Brust method:</b> NaBH$_4$ with an alkanethiol gives 1 to 5 nm thiol-capped gold.</li>
<li><b>Sol-gel:</b> a metal alkoxide hydrolyses and condenses into a colloidal sol, then a gel, which is dried and calcined: $\text{Ti(OR)}_4 + 4\text{H}_2\text{O} \rightarrow \text{Ti(OH)}_4 + 4\text{ROH}$, then $\text{Ti(OH)}_4 \rightarrow \text{TiO}_2 + 2\text{H}_2\text{O}$. Used for TiO$_2$, SiO$_2$ nanoparticles and coatings.</li>
<li><b>Chemical vapour deposition (CVD):</b> gaseous precursors decompose on a hot substrate. CH$_4$ on copper foil at about 1000 °C gives graphene; hydrocarbons on Fe/Co/Ni catalyst give CNTs.</li>
<li><b>Hydrothermal / solvothermal, co-precipitation, microemulsion:</b> crystallisation in a sealed autoclave, precipitation of mixed ions (Fe$_3$O$_4$ from Fe$^{2+}$/Fe$^{3+}$ + NH$_3$), or reactions inside tiny surfactant droplets.</li>
<li><b>Self-assembly and green synthesis:</b> molecules organise themselves (DNA origami, block copolymers); plant extracts act as reducing and capping agents.</li>
</ul>
<div class="tw"><table>
<tr><th>Feature</th><th>Top-down</th><th>Bottom-up</th></tr>
<tr><td>Starting point</td><td>bulk solid</td><td>atoms, ions, molecules</td></tr>
<tr><td>Size control</td><td>limited, broad distribution</td><td>good, narrow distribution</td></tr>
<tr><td>Defects / impurities</td><td>more (surface damage, contamination)</td><td>fewer</td></tr>
<tr><td>Scale</td><td>large quantities (milling) or chip-scale patterns</td><td>often lab-scale; some scale well (sol-gel, CVD)</td></tr>
<tr><td>Cost</td><td>milling cheap; lithography very expensive</td><td>generally cheaper chemistry</td></tr>
<tr><td>Examples</td><td>ball milling, lithography, laser ablation, etching</td><td>chemical reduction, sol-gel, CVD, hydrothermal, self-assembly</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A 1 cm cube is cut into cubes of side 1 nm. How many cubes result, and by what factor does the total surface area increase?</p>
<p class="sol">Solution</p>
<ol><li>Cubes per edge $= 10^{-2}/10^{-9} = 10^{7}$; number $= (10^{7})^3 = 10^{21}$.</li>
<li>Original area $= 6\times(10^{-2})^2 = 6\times10^{-4}$ m$^2$.</li>
<li>New area $= 10^{21}\times6\times(10^{-9})^2 = 6\times10^{3}$ m$^2$ (more than a football pitch half).</li>
<li>Factor $= 6\times10^{3}/6\times10^{-4} = 10^{7}$.</li></ol>
<p class="ans">Answer: $10^{21}$ cubes; area increases $10^{7}$ times</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Treat a nanocrystal as a cube with $n$ atoms on each edge. What fraction of atoms are on the surface for $n = 10$ and $n = 100$?</p>
<p class="sol">Solution</p>
<ol><li>Interior atoms form an $(n-2)^3$ cube.</li>
<li>$n = 10$: $(1000 - 512)/1000 = 0.488$, i.e. 48.8 %.</li>
<li>$n = 100$: $(10^6 - 98^3)/10^6 = (1\,000\,000 - 941\,192)/10^6 = 0.0588$, i.e. 5.9 %.</li></ol>
<p class="ans">Answer: about half the atoms are on the surface of a 10-atom-wide crystal (about 3 nm), but only 6 % for a 100-atom-wide one</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Compare the surface-to-volume ratio of a gold sphere of radius 5 nm with one of radius 1 cm.</p>
<p class="sol">Solution</p>
<ol><li>$r = 5$ nm: $3/r = 3/(5\times10^{-9}) = 6\times10^{8}$ m$^{-1}$.</li>
<li>$r = 1$ cm: $3/10^{-2} = 300$ m$^{-1}$.</li></ol>
<p class="ans">Answer: the nanoparticle's ratio is $2\times10^{6}$ times larger</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">How many atoms are in a gold nanoparticle of diameter 5 nm? (density 19.3 g cm$^{-3}$, $M$ = 196.97 g mol$^{-1}$)</p>
<p class="sol">Solution</p>
<ol><li>$V = \tfrac{\pi}{6}d^3 = \tfrac{\pi}{6}(5)^3 = 65.45$ nm$^3$ $= 6.545\times10^{-20}$ cm$^3$.</li>
<li>Atoms per cm$^3$ $= 19.3\times6.022\times10^{23}/196.97 = 5.90\times10^{22}$, i.e. 59.0 atoms per nm$^3$.</li>
<li>$N = 65.45\times59.0$.</li></ol>
<p class="ans">Answer: about 3860 atoms</p></div>

<div class="wex"><p class="lab">Worked example 5 (click through): how much surface does 1 g of nano gold have?</p>
<p class="q">Gold (density 19 300 kg m$^{-3}$) is made into spheres of diameter 10 nm. Find the number of particles in 1.0 g and their total surface area.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Volume of one sphere: $V = \frac{\pi}{6}d^3 = \frac{\pi}{6}(1.0\times10^{-8})^3 = 5.24\times10^{-25}$ m$^3$.</div>
<div class="st">Step 2. Mass of one sphere: $m = \rho V = 19\,300\times5.24\times10^{-25} = 1.01\times10^{-20}$ kg.</div>
<div class="st">Step 3. Number in 1.0 g ($10^{-3}$ kg): $N = 10^{-3}/1.01\times10^{-20} = 9.9\times10^{16}$ particles.</div>
<div class="st">Step 4. Area of one sphere: $\pi d^2 = \pi(10^{-8})^2 = 3.14\times10^{-16}$ m$^2$; total $= 9.9\times10^{16}\times3.14\times10^{-16} = 31$ m$^2$.</div>
<div class="st">Step 5. Shortcut: specific surface area $= \dfrac{6}{\rho d} = \dfrac{6}{19\,300\times10^{-8}} = 3.1\times10^{4}$ m$^2$ kg$^{-1}$ = 31 m$^2$ g$^{-1}$. A 1 g gold cube (about 3.7 mm side) has only about 0.8 cm$^2$.</div>
</div>
<p class="ans">Answer: about $1\times10^{17}$ particles with about 31 m$^2$ of surface, roughly the floor area of a classroom, from one gram</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: what fraction of atoms is on the surface of a cubic crystal with 20 atoms per edge? And 5 atoms per edge?</button><div hidden><p>$n = 20$: $(8000 - 18^3)/8000 = (8000 - 5832)/8000 = 27.1$ %. $n = 5$: $(125 - 27)/125 = 78.4$ %. Use the surface atom counter above to check.</p></div></div>
<h2>4. Details your class slides ask for</h2>
<p><b>Scale:</b> 1 nm = $10^{-9}$ m (a millionth of a millimetre); about 10 atoms side by side span 1 nm; a human hair is 50 000 to 100 000 nm thick. Engineered nanomaterials appear in sunscreens and cosmetics (nano TiO$_2$), self-cleaning windows, dental fillers (nano silica), tyres, stain-resistant clothing, UV-blocking bottle coatings, tennis balls (butyl rubber/nano-clay) and MnO$_2$ battery electrodes.</p>
<p><b>Classification by number of dimensions outside the nanoscale:</b> 0D (nanoparticles, colloids, quantum dots), 1D (nanowires, nanorods, nanotubes, biopolymers), 2D (nanolayers, coatings, thin films), 3D (nanoparticle dispersions, nanotube bundles, multilayers).</p>
<p><b>Why nano is different (slide list):</b> larger surface area/volume (better catalysis); quantum size effect (discrete levels, metal to semiconductor to insulator transition, tunable fluorescence); fewer defects (higher hardness and toughness, changed conductivity); superparamagnetism; easier passage through biological membranes.</p>

<div class="wex"><p class="lab">Worked example 6 (from your class slides)</p>
<p class="q">A 1 cm cube is cut into cubes of side 1/2 cm and then 1/3 cm. Find the total surface area each time.</p>
<p class="sol">Solution</p>
<ol><li>Original: $6\times(1\text{ cm})^2 = 6$ cm$^2$.</li>
<li>Halves: $2^3 = 8$ cubes, each $6\times(1/2)^2 = 1.5$ cm$^2$; total $= 12$ cm$^2$.</li>
<li>Thirds: $3^3 = 27$ cubes, each $6\times(1/3)^2 = 0.667$ cm$^2$; total $= 18$ cm$^2$.</li>
<li>In general, cutting into $n$ pieces per edge gives $6n$ cm$^2$: area grows in proportion to $1/\text{(side)}$.</li></ol>
<p class="ans">Answer: 6, 12 and 18 cm$^2$; the same volume exposes more surface, which is why nanomaterials are better catalysts</p></div>

<h3>Mechanical (ball) milling: top-down</h3>
<svg viewBox="0 0 600 220" class="fig" role="img" aria-label="Ball milling: powder and hard balls in a sealed vial shaken at high speed, giving nanocrystalline powder">
<rect x="40" y="40" width="240" height="130" rx="24" class="s-gray f-bg" stroke-width="3"/>
<text x="160" y="30" text-anchor="middle" font-size="12" class="t-mute">sealed hardened-steel vial (inert gas)</text>
<circle cx="90" cy="90" r="16" class="s-blue f-blue" stroke-width="2"/>
<circle cx="150" cy="120" r="16" class="s-blue f-blue" stroke-width="2"/>
<circle cx="210" cy="80" r="16" class="s-blue f-blue" stroke-width="2"/>
<circle cx="240" cy="140" r="16" class="s-blue f-blue" stroke-width="2"/>
<circle cx="120" cy="150" r="16" class="s-blue f-blue" stroke-width="2"/>
<circle cx="186" cy="133" r="2" class="d-amber"/>
<circle cx="222" cy="154" r="2" class="d-amber"/>
<circle cx="210" cy="152" r="2" class="d-amber"/>
<circle cx="61" cy="104" r="2" class="d-amber"/>
<circle cx="253" cy="123" r="2" class="d-amber"/>
<circle cx="244" cy="67" r="2" class="d-amber"/>
<circle cx="154" cy="81" r="2" class="d-amber"/>
<circle cx="169" cy="115" r="2" class="d-amber"/>
<circle cx="58" cy="78" r="2" class="d-amber"/>
<circle cx="114" cy="151" r="2" class="d-amber"/>
<circle cx="216" cy="72" r="2" class="d-amber"/>
<circle cx="222" cy="70" r="2" class="d-amber"/>
<circle cx="185" cy="68" r="2" class="d-amber"/>
<circle cx="55" cy="146" r="2" class="d-amber"/>
<circle cx="99" cy="78" r="2" class="d-amber"/>
<circle cx="261" cy="147" r="2" class="d-amber"/>
<circle cx="116" cy="156" r="2" class="d-amber"/>
<circle cx="168" cy="126" r="2" class="d-amber"/>
<circle cx="98" cy="154" r="2" class="d-amber"/>
<circle cx="200" cy="156" r="2" class="d-amber"/>
<circle cx="243" cy="86" r="2" class="d-amber"/>
<circle cx="131" cy="72" r="2" class="d-amber"/>
<circle cx="86" cy="62" r="2" class="d-amber"/>
<circle cx="118" cy="118" r="2" class="d-amber"/>
<circle cx="56" cy="126" r="2" class="d-amber"/>
<circle cx="126" cy="88" r="2" class="d-amber"/>
<circle cx="227" cy="105" r="2" class="d-amber"/>
<circle cx="121" cy="106" r="2" class="d-amber"/>
<circle cx="203" cy="61" r="2" class="d-amber"/>
<circle cx="260" cy="57" r="2" class="d-amber"/>
<circle cx="212" cy="144" r="2" class="d-amber"/>
<circle cx="59" cy="138" r="2" class="d-amber"/>
<circle cx="132" cy="116" r="2" class="d-amber"/>
<circle cx="57" cy="60" r="2" class="d-amber"/>
<circle cx="93" cy="155" r="2" class="d-amber"/>
<circle cx="96" cy="134" r="2" class="d-amber"/>
<circle cx="250" cy="154" r="2" class="d-amber"/>
<circle cx="127" cy="92" r="2" class="d-amber"/>
<circle cx="165" cy="136" r="2" class="d-amber"/>
<circle cx="78" cy="134" r="2" class="d-amber"/>
<line x1="20" y1="105" x2="20.0" y2="69.0" class="s-red" stroke-width="2.5"/><polygon points="20,60 25.0,69.0 15.0,69.0" class="d-red"/><line x1="20" y1="110" x2="20.0" y2="146.0" class="s-red" stroke-width="2.5"/><polygon points="20,155 15.0,146.0 25.0,146.0" class="d-red"/>
<text x="300" y="70" font-size="12" class="t-blue">WC or steel balls</text><text x="300" y="88" font-size="12" class="t-amber">powder about 50 µm</text><text x="300" y="106" font-size="12" class="t-red">shaken / rotated fast</text>
<line x1="300" y1="140" x2="391.0" y2="140.0" class="s-green" stroke-width="3"/><polygon points="400,140 391.0,145.0 391.0,135.0" class="d-green"/>
<text x="350" y="130" text-anchor="middle" font-size="11" class="t-mute">hours</text>
<circle cx="540" cy="158" r="1.3" class="d-green"/>
<circle cx="425" cy="162" r="1.3" class="d-green"/>
<circle cx="434" cy="132" r="1.3" class="d-green"/>
<circle cx="512" cy="161" r="1.3" class="d-green"/>
<circle cx="471" cy="161" r="1.3" class="d-green"/>
<circle cx="502" cy="131" r="1.3" class="d-green"/>
<circle cx="468" cy="124" r="1.3" class="d-green"/>
<circle cx="432" cy="122" r="1.3" class="d-green"/>
<circle cx="523" cy="165" r="1.3" class="d-green"/>
<circle cx="444" cy="117" r="1.3" class="d-green"/>
<circle cx="568" cy="142" r="1.3" class="d-green"/>
<circle cx="481" cy="127" r="1.3" class="d-green"/>
<circle cx="509" cy="156" r="1.3" class="d-green"/>
<circle cx="488" cy="136" r="1.3" class="d-green"/>
<circle cx="428" cy="161" r="1.3" class="d-green"/>
<circle cx="425" cy="140" r="1.3" class="d-green"/>
<circle cx="546" cy="122" r="1.3" class="d-green"/>
<circle cx="530" cy="162" r="1.3" class="d-green"/>
<circle cx="515" cy="154" r="1.3" class="d-green"/>
<circle cx="436" cy="137" r="1.3" class="d-green"/>
<circle cx="442" cy="157" r="1.3" class="d-green"/>
<circle cx="464" cy="138" r="1.3" class="d-green"/>
<circle cx="570" cy="158" r="1.3" class="d-green"/>
<circle cx="566" cy="138" r="1.3" class="d-green"/>
<circle cx="493" cy="151" r="1.3" class="d-green"/>
<circle cx="492" cy="130" r="1.3" class="d-green"/>
<circle cx="481" cy="122" r="1.3" class="d-green"/>
<circle cx="477" cy="164" r="1.3" class="d-green"/>
<circle cx="564" cy="146" r="1.3" class="d-green"/>
<circle cx="495" cy="132" r="1.3" class="d-green"/>
<text x="495" y="190" text-anchor="middle" font-size="12" class="t-green">nanocrystalline powder</text>
<text x="300" y="212" text-anchor="middle" font-size="11" class="t-mute">impacts fracture, cold-weld and re-fracture grains: size falls to the nanoscale</text>
</svg>
<ul>
<li>Also called mechanical alloying or mechanochemical synthesis. Powder of about 50 µm and hardened steel or tungsten-carbide (WC) coated balls are sealed in a container that is shaken or violently agitated; repeated impacts fracture, cold-weld and deform the particles.</li>
<li>The slide gives the most effective ball-to-powder mass ratio as "5 : 10". Mills: tumbler, attrition, shaker (SPEX 8000, batches of about 10 cm$^3$), vibratory, planetary.</li>
<li>Products: nanocrystalline, amorphous and quasicrystalline phases; oxide- and carbide-strengthened Al alloys; Al/Ni/Mg/Cu nano-alloys; nanocomposites; ball-milled carbon for energy storage and remediation.</li>
<li><b>Advantages:</b> cost-effective, high production rate, simple, scalable, room temperature.</li>
<li><b>Limitations:</b> severe plastic deformation and local heating to 100 to 200 °C; hard to reach a target size, broad distribution; contamination from tools (Fe, kept below 1 to 2 %) and atmosphere (O$_2$, N$_2$, below 300 ppm) so a glove box or inert gas is needed; protective coatings add cost; milling for more than 30 h raises tool contamination above 10 %.</li>
</ul>

<h3>Sol-gel: bottom-up, step by step</h3>
<svg viewBox="0 0 600 200" class="fig" role="img" aria-label="Sol-gel flowchart from TEOS precursor through hydrolysis, condensation, gelation, aging, drying and calcination to nano silica">
<rect x="15" y="20" width="125" height="56" rx="8" class="s-gray f-gray" stroke-width="2"/><text x="77" y="44" text-anchor="middle" font-size="13" class="t-gray">1. precursor</text><text x="77" y="62" text-anchor="middle" font-size="11" class="t-mute">TEOS + ethanol</text>
<line x1="142" y1="48" x2="152.0" y2="48.0" class="s-gray" stroke-width="2"/><polygon points="161,48 152.0,53.0 152.0,43.0" class="d-gray"/>
<rect x="163" y="20" width="125" height="56" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="225" y="44" text-anchor="middle" font-size="13" class="t-blue">2. hydrolysis</text><text x="225" y="62" text-anchor="middle" font-size="11" class="t-mute">Si-OR to Si-OH</text>
<line x1="290" y1="48" x2="300.0" y2="48.0" class="s-gray" stroke-width="2"/><polygon points="309,48 300.0,53.0 300.0,43.0" class="d-gray"/>
<rect x="311" y="20" width="125" height="56" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="373" y="44" text-anchor="middle" font-size="13" class="t-teal">3. condensation</text><text x="373" y="62" text-anchor="middle" font-size="11" class="t-mute">Si-O-Si: sol</text>
<line x1="438" y1="48" x2="448.0" y2="48.0" class="s-gray" stroke-width="2"/><polygon points="457,48 448.0,53.0 448.0,43.0" class="d-gray"/>
<rect x="459" y="20" width="125" height="56" rx="8" class="s-green f-green" stroke-width="2"/><text x="521" y="44" text-anchor="middle" font-size="13" class="t-green">4. gelation</text><text x="521" y="62" text-anchor="middle" font-size="11" class="t-mute">3D network: gel</text>
<line x1="520" y1="78" x2="520.0" y2="109.0" class="s-gray" stroke-width="2"/><polygon points="520,118 515.0,109.0 525.0,109.0" class="d-gray"/>
<rect x="433" y="120" width="150" height="56" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="508" y="144" text-anchor="middle" font-size="13" class="t-amber">5. aging</text><text x="508" y="162" text-anchor="middle" font-size="11" class="t-mute">network stiffens</text>
<line x1="431" y1="148" x2="404.0" y2="148.0" class="s-gray" stroke-width="2"/><polygon points="395,148 404.0,143.0 404.0,153.0" class="d-gray"/>
<rect x="243" y="120" width="150" height="56" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="318" y="144" text-anchor="middle" font-size="13" class="t-purple">6. drying</text><text x="318" y="162" text-anchor="middle" font-size="11" class="t-mute">xerogel / aerogel</text>
<line x1="241" y1="148" x2="214.0" y2="148.0" class="s-gray" stroke-width="2"/><polygon points="205,148 214.0,143.0 214.0,153.0" class="d-gray"/>
<rect x="53" y="120" width="150" height="56" rx="8" class="s-red f-red" stroke-width="2"/><text x="128" y="144" text-anchor="middle" font-size="13" class="t-red">7. calcination</text><text x="128" y="162" text-anchor="middle" font-size="11" class="t-mute">400-600 °C: SiO2</text>
<text x="300" y="194" text-anchor="middle" font-size="11" class="t-mute">size set by NH3 and water amount, temperature, alcohol and time</text>
</svg>

<ol>
<li><b>Hydrolysis:</b> a metal alkoxide M(OR)$_n$ reacts with water (often in alcohol, acid or base catalysed) to form M-OH groups: a <b>sol</b> (colloidal suspension).</li>
<li><b>Condensation (polycondensation):</b> M-OH groups join, releasing water or alcohol and forming hydroxo (M-OH-M) or oxo (M-O-M) bridges; viscosity rises until a continuous 3D network fills the vessel: the <b>gel</b>.</li>
<li><b>Aging:</b> polycondensation continues; the network strengthens and the structure, properties and porosity change.</li>
<li><b>Drying:</b> water and solvent are removed (xerogel by evaporation; aerogel by supercritical drying).</li>
<li><b>Calcination:</b> heating (typically 400 to 600 °C) removes residual organics and OH and crystallises the oxide nanoparticles.</li>
</ol>
<div class="box"><p class="t">Nano silica from TEOS (Stöber route)</p>
<p>Hydrolysis: $\text{Si(OC}_2\text{H}_5)_4 + 4\text{H}_2\text{O} \xrightarrow{\text{NH}_3,\ \text{ethanol}} \text{Si(OH)}_4 + 4\text{C}_2\text{H}_5\text{OH}$</p>
<p>Water condensation: $\equiv\text{Si-OH} + \text{HO-Si}\equiv \rightarrow \equiv\text{Si-O-Si}\equiv + \text{H}_2\text{O}$</p>
<p>Alcohol condensation: $\equiv\text{Si-OC}_2\text{H}_5 + \text{HO-Si}\equiv \rightarrow \equiv\text{Si-O-Si}\equiv + \text{C}_2\text{H}_5\text{OH}$</p>
<p>Overall: $\text{Si(OC}_2\text{H}_5)_4 + 2\text{H}_2\text{O} \rightarrow \text{SiO}_2 + 4\text{C}_2\text{H}_5\text{OH}$</p>
<p><b>Size control:</b> ammonia (base) catalysis gives discrete spheres (tens to hundreds of nm); acid catalysis gives chain-like gels. Particles grow larger with more NH$_3$ and water and with longer-chain alcohols; lower TEOS concentration, lower temperature and surfactants give smaller particles. Fast nucleation followed by slow, uniform growth gives a narrow size distribution.</p></div>
<p><b>Advantages (slides):</b> glasses, glass-ceramics and ceramics made at far lower temperature than melting or firing; uniform (monosized) particles; high purity; easy doping; coatings, fibres, aerogels. <b>Disadvantages:</b> hard to control growth and stop agglomeration; incomplete reaction leaves reactants; growth aids hard to remove; slow production rate; costly alkoxides; shrinkage and cracking on drying.</p>
<div class="wex"><p class="lab">Worked example 7 (sol-gel stoichiometry)</p>
<p class="q">10.0 g of TEOS, Si(OC$_2$H$_5$)$_4$ ($M = 208.33$ g mol$^{-1}$), is converted completely to silica. Find (a) the mass of SiO$_2$ formed, (b) the water needed for complete hydrolysis and for the overall reaction, (c) the ethanol released.</p>
<p class="sol">Solution</p>
<ol><li>Moles of TEOS $= 10.0/208.33 = 0.0480$ mol; each gives one SiO$_2$.</li>
<li>(a) SiO$_2$: $0.0480\times60.08 = 2.88$ g.</li>
<li>(b) Hydrolysis uses 4 H$_2$O per TEOS: $0.192$ mol $= 3.46$ g. Condensation gives 2 of them back, so the overall reaction Si(OEt)$_4$ + 2H$_2$O $\rightarrow$ SiO$_2$ + 4EtOH needs only $0.0960$ mol $= 1.73$ g.</li>
<li>(c) Ethanol: $4\times0.0480 = 0.192$ mol $\times46.07 = 8.85$ g.</li></ol>
<p class="ans">Answer: 2.88 g SiO$_2$; 3.46 g water for full hydrolysis (1.73 g net); 8.85 g ethanol. Only about 29 % of the precursor mass ends up as silica, one reason alkoxide routes are costly.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: in the Stöber method, will adding more ammonia give larger or smaller silica spheres?</button><div hidden><p>Larger. More NH$_3$ (and more water) speeds hydrolysis and condensation and favours growth of existing particles, giving bigger spheres; lower TEOS concentration and lower temperature (fewer, slower reactions) give smaller ones.</p></div></div>
<div class="box danger"><p class="t">Slide check</p>
<ul>
<li>The sol-gel slide says "hydrolysis of the metal <b>oxide</b>"; the precursor that is hydrolysed is the metal <b>alkoxide</b> (the slide itself names alkoxides as the precursor one line earlier).</li>
<li>It also says that during aging "the distance between the colloidal particles increases". In practice the gel network coarsens and shrinks (syneresis expels solvent), so the particles move <b>closer</b>; porosity falls, as the same slide says.</li>
<li>The ball-to-powder ratio "5 : 10" is as printed; textbooks usually quote ball-to-powder mass ratios of about 5:1 to 10:1. Quote the slide figure in your exam but know the usual meaning.</li>
</ul></div>


<div class="box exam"><p class="t">Asked in CAT-2 B1 2026-27 (Q4), CAT-2 G1 2025-26 (Q3), CAT-2 B2 2026-27 (Q4), FAT F1 2025-26 (Q03) and FAT G1 Nov 2025 (Q10)</p>
<p>Nano silica by sol-gel appears in almost every CAT-2 and FAT paper, usually together with "why nano differs from bulk". Ball milling with its limitations was the FAT G1 option. Learn the five sol-gel steps with the TEOS equations and the size-control factors.</p></div>
<div class="tw"><table>
<tr><th>Method</th><th>Approach</th><th>Size control</th><th>Purity</th><th>Scale and cost</th></tr>
<tr><td class="l">Ball milling</td><td class="y">top-down</td><td class="r">poor, broad</td><td class="r">contamination (Fe, O$_2$)</td><td class="g">large, cheap</td></tr>
<tr><td class="l">Lithography</td><td class="y">top-down</td><td class="g">excellent (patterns)</td><td class="g">high</td><td class="r">chip scale, very costly</td></tr>
<tr><td class="l">Laser ablation</td><td class="y">top-down</td><td class="y">moderate</td><td class="g">ligand-free</td><td class="y">small batches</td></tr>
<tr><td class="l">Sol-gel</td><td class="b">bottom-up</td><td class="g">good, narrow</td><td class="g">high</td><td class="y">scalable, alkoxides costly</td></tr>
<tr><td class="l">Chemical reduction</td><td class="b">bottom-up</td><td class="g">good (capping)</td><td class="y">capping agent remains</td><td class="g">cheap</td></tr>
<tr><td class="l">CVD</td><td class="b">bottom-up</td><td class="g">good (films, CNTs)</td><td class="g">high</td><td class="y">needs high T, vacuum</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip</p>
<ul><li>For "design a bottom-up route to nano silica" (10 marks): precursor and catalyst (1), hydrolysis and condensation equations (3), the five steps as a flowchart (3), size and morphology control (2), advantages and limitations (1).</li>
<li>For "why nano differs from bulk": surface-to-volume ratio with $3/r$ and a number, quantum confinement, surface energy and melting point, one example (nano gold red, QDs colour tuning).</li></ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling sputtering or CVD "top-down" without thinking: CVD builds from gas molecules, so it is bottom-up.</li>
<li>Saying nanomaterials must be small in all three dimensions. One nanoscale dimension is enough (graphene is 2-D).</li>
<li>Writing $S/V = 3/d$ for a sphere. It is $3/r$ ($6/d$).</li>
<li>Forgetting the capping agent in chemical reduction: without it particles aggregate.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Nanoscale range</div><div class="bk">1 to 100 nm in at least one dimension.</div></div>
<div class="flip"><div class="fr">S/V of a sphere</div><div class="bk">$3/r$ (= $6/d$): halve the radius, double the ratio.</div></div>
<div class="flip"><div class="fr">0-D, 1-D, 2-D examples</div><div class="bk">Quantum dots / nanotubes, nanowires / graphene, thin films.</div></div>
<div class="flip"><div class="fr">Two top-down methods</div><div class="bk">Ball milling, lithography (also laser ablation, etching).</div></div>
<div class="flip"><div class="fr">Two bottom-up methods</div><div class="bk">Sol-gel, chemical reduction (also CVD, hydrothermal, self-assembly).</div></div>
<div class="flip"><div class="fr">Sol-gel steps</div><div class="bk">Hydrolysis, condensation (sol to gel), aging, drying, calcination.</div></div>
<div class="flip"><div class="fr">Overall TEOS reaction</div><div class="bk">Si(OC$_2$H$_5$)$_4$ + 2H$_2$O $\rightarrow$ SiO$_2$ + 4C$_2$H$_5$OH.</div></div>
<div class="flip"><div class="fr">Ball milling limitations</div><div class="bk">Broad size distribution, contamination from balls and atmosphere, defects, local heating, long times.</div></div>
</div>
`,
  quiz: [
    {q: 'Graphene is an example of a', o: ['0-D nanomaterial', '1-D nanomaterial', '2-D nanomaterial', '3-D nanomaterial'], a: 2, w: 'It is one atom thick but extended in two dimensions.'},
    {q: 'Which is a bottom-up method?', o: ['ball milling', 'photolithography', 'sol-gel', 'etching'], a: 2, w: 'Sol-gel builds oxide networks from molecular precursors.'},
    {q: 'In the Turkevich synthesis of gold nanoparticles, trisodium citrate acts as', o: ['oxidising agent only', 'reducing agent and capping agent', 'solvent', 'catalyst support'], a: 1, w: 'Citrate reduces Au(III) to Au(0) and adsorbs on the particles to stabilise them.'},
    {q: 'If the radius of a spherical particle is halved, its surface-to-volume ratio', o: ['halves', 'doubles', 'is unchanged', 'quadruples'], a: 1, w: 'S/V = 3/r.'},
    {q: 'A main drawback of ball milling is', o: ['very narrow size distribution', 'contamination and defects from the milling media', 'it works only for gold', 'it needs a vacuum'], a: 1, w: 'Impacts introduce impurities and lattice damage, and sizes are broad.'},
    {q: 'Graphene films on copper foil are usually made by', o: ['ball milling', 'CVD of methane', 'Turkevich reduction', 'arc welding'], a: 1, w: 'Methane decomposes on hot Cu and carbon atoms form a single layer.'},
    {q: 'Carbon nanotubes are classed as', o: ['0-D', '1-D', '2-D', '3-D'], a: 1, w: 'Only the diameter is nanoscale; the length is long, so one dimension is outside the nanoscale.'},
    {q: 'In the sol-gel process the correct order of steps is', o: ['condensation, hydrolysis, drying, aging, calcination', 'hydrolysis, condensation, aging, drying, calcination', 'calcination, hydrolysis, gelation, drying', 'drying, hydrolysis, aging, condensation'], a: 1, w: 'Alkoxide is first hydrolysed, then condenses into a sol and gel; the gel is aged, dried and finally calcined.'},
    {q: 'The precursor most used for nano silica by sol-gel is', o: ['SiCl4 in water only', 'TEOS, Si(OC2H5)4', 'quartz sand', 'SiC'], a: 1, w: 'Tetraethyl orthosilicate is hydrolysed in ethanol with NH3 (Stöber) or acid catalyst.'},
    {q: 'The role of ammonia in the Stöber synthesis is to', o: ['oxidise silicon', 'catalyse hydrolysis and condensation, giving discrete spheres', 'act as a capping agent only', 'remove ethanol'], a: 1, w: 'Base catalysis gives spherical particles; acid catalysis gives chain-like gels.'},
    {q: String.raw`Specific surface area of spheres is $6/(\rho d)$. For gold ($\rho$ = 19 300 kg m$^{-3}$) of 10 nm diameter it is about`, o: [String.raw`3.1 m$^2$ g$^{-1}$`, String.raw`31 m$^2$ g$^{-1}$`, String.raw`310 m$^2$ g$^{-1}$`, String.raw`0.31 m$^2$ g$^{-1}$`], a: 1, w: String.raw`$6/(19300\times10^{-8}) = 3.1\times10^{4}$ m$^2$ kg$^{-1}$ = 31 m$^2$ g$^{-1}$.`},
    {q: 'Which statement about CVD is correct?', o: ['It is a top-down method', 'Gaseous precursors decompose on a hot substrate and build the material atom by atom (bottom-up)', 'It needs a ball mill', 'It works only for gold'], a: 1, w: 'CH4 on hot Cu gives graphene; hydrocarbons on Fe/Co/Ni catalysts give CNTs.'},
    {q: 'Spot the error: "Calcination is done to hydrolyse the alkoxide."', o: ['Correct', 'Wrong: calcination is the final heating that removes organics and OH and crystallises the oxide', 'Wrong: calcination is the drying step at room temperature', 'Wrong: calcination forms the sol'], a: 1, w: 'Hydrolysis is the first step (with water); calcination at about 400 to 600 °C comes last.'},
    {q: 'An aerogel is obtained from a wet gel by', o: ['heating in air at 1000 °C', 'supercritical drying, which avoids pore collapse', 'ball milling', 'adding more water'], a: 1, w: 'Supercritical drying removes the liquid without a liquid-vapour interface, so capillary forces do not crush the network; ordinary evaporation gives a denser xerogel.'}
  ],
  exam: [
    {q: 'What are nanomaterials? Explain why their properties differ from the bulk. Compare top-down and bottom-up approaches of synthesis, describing two methods of each.', m: 10, ans: String.raw`<p><b>Definition:</b> materials with at least one dimension between 1 and 100 nm; classified as 0-D (nanoparticles, QDs), 1-D (nanotubes, wires), 2-D (graphene, films), 3-D (nanocomposites).</p>
<p><b>Why different:</b> (i) very large surface-to-volume ratio ($3/r$), so a large fraction of atoms are on the surface with unsatisfied bonds: higher reactivity, catalytic activity, lower melting point; (ii) quantum confinement: discrete levels, size-dependent band gap and colour; (iii) surface plasmon resonance in metals (red gold).</p>
<p><b>Top-down</b> (bulk to nano): <i>ball milling</i> - high-energy collisions of balls fracture powder into nanocrystals; cheap and scalable but contamination and broad sizes. <i>Lithography</i> - patterning through masks with UV or electron beams, then etching; precise but costly. (Also laser ablation, etching.)</p>
<p><b>Bottom-up</b> (atoms to nano): <i>chemical reduction</i> - e.g. HAuCl$_4$ reduced by citrate (Turkevich) to give 15 to 20 nm Au with citrate capping; <i>sol-gel</i> - hydrolysis and condensation of alkoxides, Ti(OR)$_4$ to TiO$_2$; <i>CVD</i> - CH$_4$ on Cu gives graphene. Better size control, fewer defects.</p>
<p><b>Comparison:</b> starting material, control of size and shape, defects, cost, scale (table in lesson).</p>`},
    {q: 'A cube of side 2 cm is subdivided into cubes of side 20 nm. Find the number of cubes and the ratio of the new total surface area to the original.', m: 4, ans: String.raw`<p>Cubes per edge $= 2\times10^{-2}/2\times10^{-8} = 10^{6}$; number $= 10^{18}$.</p><p>Surface area ratio = ratio of edge lengths $= 2\times10^{-2}/2\times10^{-8} = 10^{6}$ (old area $2.4\times10^{-3}$ m$^2$, new $2.4\times10^{3}$ m$^2$).</p>`},
    {q: 'Describe the sol-gel method for preparing TiO$_2$ nanoparticles, with equations, and list its advantages.', m: 6, ans: String.raw`<p>A titanium alkoxide such as titanium isopropoxide is dissolved in alcohol. Controlled addition of water (often with acid catalyst) causes <b>hydrolysis</b>: Ti(OR)$_4$ + 4H$_2$O $\rightarrow$ Ti(OH)$_4$ + 4ROH. <b>Condensation</b> links the hydroxides by Ti-O-Ti bridges, releasing water or alcohol, giving a colloidal <b>sol</b> that grows into a 3-D <b>gel</b> network. The gel is aged, dried (xerogel or aerogel) and <b>calcined</b> (about 400 to 500 °C) to give crystalline TiO$_2$ nanoparticles (anatase): Ti(OH)$_4$ $\rightarrow$ TiO$_2$ + 2H$_2$O.</p>
<p><b>Advantages:</b> low processing temperature, high purity and homogeneity, good control of particle size and porosity, easy doping, can make coatings, fibres and powders. <b>Limitations:</b> costly alkoxides, shrinkage and cracking on drying, long processing times.</p>`},
    {q: String.raw`(CAT-2 B1 2026-27, Q4, 10 marks) Analyse why nanostructuring can give electrical and optical properties that differ significantly from the bulk material, and discuss the factors responsible. Using a bottom-up approach, design a synthetic route for nanoscale silica, with reaction equations and key processing steps that control size and morphology, and evaluate its advantages and limitations.`, m: 10, ans: String.raw`<p><b>Factors:</b> (1) surface-to-volume ratio ($3/r$): a large fraction of under-coordinated surface atoms changes reactivity, melting point and conductivity (surface scattering); (2) quantum confinement: when the size approaches the exciton Bohr radius or electron de Broglie wavelength, bands split into discrete levels and the gap widens as size falls (metal to semiconductor to insulator transition), so absorption and emission blue-shift (CdSe dots: 2 to 3 nm blue, 5 to 6 nm red); (3) surface plasmon resonance in metal particles (20 nm gold is red, absorbing near 520 nm); (4) fewer defects, higher strength; (5) superparamagnetism.</p>
<p><b>Route: sol-gel (Stöber).</b> TEOS in ethanol + water + NH$_3$ catalyst, stirred at room temperature.</p>
<p>Hydrolysis: Si(OC$_2$H$_5$)$_4$ + 4H$_2$O $\rightarrow$ Si(OH)$_4$ + 4C$_2$H$_5$OH. Condensation: $\equiv$Si-OH + HO-Si$\equiv$ $\rightarrow$ $\equiv$Si-O-Si$\equiv$ + H$_2$O (and alcohol condensation). Overall: Si(OC$_2$H$_5$)$_4$ + 2H$_2$O $\rightarrow$ SiO$_2$ + 4C$_2$H$_5$OH.</p>
<p><b>Steps:</b> sol formation, gelation/particle growth, aging, washing and centrifuging, drying, calcination (about 500 °C).</p>
<p><b>Control of size and morphology:</b> base catalysis gives discrete spheres, acid gives networks; [NH$_3$], [H$_2$O]/TEOS ratio, temperature, solvent and time set size (more NH$_3$/water, larger spheres); surfactants or templates give mesoporous silica; burst nucleation then slow growth gives monodisperse particles.</p>
<p><b>Evaluation:</b> advantages: low temperature, high purity, narrow size distribution, easy doping and surface functionalisation, coatings and aerogels. Limitations: costly alkoxide, agglomeration on drying, shrinkage/cracking, residual organics, slow and lab-scale.</p>`},
    {q: String.raw`(CAT-2 G1 2025-26, Q3, 5+5 marks) (a) A material often behaves very differently when reduced from bulk to the nanoscale. Discuss the fundamental factors, with an example. (b) Describe a chemical strategy to convert a silica-based precursor into nanosilica and explain the principles that govern particle size control.`, m: 10, ans: String.raw`<p><b>(a)</b> Surface-to-volume ratio ($S/V = 3/r$; a 1 cm cube cut into 1 nm cubes gains $10^7$ times the area), so surface atoms dominate: higher catalytic activity, lower melting point. Quantum confinement: discrete levels, size-dependent band gap. Surface plasmon resonance in metals. Fewer defects, superparamagnetism. <b>Example:</b> gold: bulk is yellow, inert, melts at 1064 °C; 20 nm particles are ruby red (SPR at 520 nm), particles below 5 nm catalyse CO oxidation and melt hundreds of degrees lower.</p>
<p><b>(b)</b> Sol-gel (Stöber): TEOS hydrolysis to Si(OH)$_4$ then condensation to Si-O-Si networks in ethanol/water with NH$_3$ catalyst (equations as above); aging, drying, calcination. <b>Size control principles:</b> LaMer nucleation and growth: a short burst of nucleation followed by growth on existing nuclei gives uniform particles; hydrolysis/condensation rates set by pH (base: fast condensation, dense spheres; acid: slow condensation, linear chains), water:TEOS ratio, NH$_3$ concentration, temperature and solvent; surface charge (negative Si-O$^-$ at high pH) keeps particles apart; surfactants cap growth.</p>`},
    {q: String.raw`(CAT-2 B2 2026-27, Q4, 10 marks) What chemical synthesis route transforms a stable colloidal suspension of nanoparticles in a liquid into a continuous, interconnected three-dimensional solid network spanning the whole medium? Explain with chemical reactions, advantages and disadvantages.`, m: 10, ans: String.raw`<p>The <b>sol-gel method</b>: a sol (colloid) becomes a gel (3D network).</p>
<p><b>Steps and reactions</b> (general alkoxide M(OR)$_n$, e.g. TEOS or Ti(O$^i$Pr)$_4$): hydrolysis M-OR + H$_2$O $\rightarrow$ M-OH + ROH; water condensation M-OH + HO-M $\rightarrow$ M-O-M + H$_2$O; alcohol condensation M-OR + HO-M $\rightarrow$ M-O-M + ROH. For silica: Si(OC$_2$H$_5$)$_4$ + 2H$_2$O $\rightarrow$ SiO$_2$ + 4C$_2$H$_5$OH; for titania: Ti(OR)$_4$ + 2H$_2$O $\rightarrow$ TiO$_2$ + 4ROH. Hydroxo (M-OH-M) and oxo (M-O-M) bridges build the network; then aging, drying (xerogel or aerogel) and calcination.</p>
<p><b>Advantages:</b> low-temperature route to glasses and ceramics; high purity and homogeneity; monosized particles; easy doping; films, fibres, monoliths, aerogels.</p>
<p><b>Disadvantages:</b> agglomeration and growth hard to control; incomplete reaction; difficult removal of growth aids and organics; slow production; expensive precursors; shrinkage and cracking on drying.</p>`},
    {q: String.raw`(FAT F1 2025-26, Q03, 5 marks) Describe the sol-gel method for synthesising SiO$_2$ nanoparticles in detail.`, m: 5, ans: String.raw`<p>Precursor TEOS, Si(OC$_2$H$_5$)$_4$, in ethanol; water and NH$_3$ (catalyst) added with stirring.</p>
<ol><li>Hydrolysis: Si(OC$_2$H$_5$)$_4$ + 4H$_2$O $\rightarrow$ Si(OH)$_4$ + 4C$_2$H$_5$OH (sol).</li>
<li>Condensation: $\equiv$Si-OH + HO-Si$\equiv$ $\rightarrow$ $\equiv$Si-O-Si$\equiv$ + H$_2$O; viscosity rises, gel forms.</li>
<li>Aging: further polycondensation strengthens the network.</li>
<li>Drying: solvent removed.</li>
<li>Calcination (about 500 °C): pure amorphous SiO$_2$ nanoparticles.</li></ol>
<p>Size is controlled by NH$_3$ and water concentration, temperature and alcohol. Uses: fillers, coatings, drug carriers, catalysts supports.</p>`},
    {q: String.raw`(FAT G1 Nov 2025, Q10a, 10 marks) Using a schematic diagram, explain the mechanical method commonly used to prepare nanomaterials and discuss its limitations. [OR] (Q10b) Discuss the steps in the synthesis of nano silica by the sol-gel method.`, m: 10, ans: String.raw`<p><b>10a: mechanical (ball) milling.</b> Diagram: sealed vial with WC or hardened steel balls and about 50 µm powder, shaken or rotated (shaker such as SPEX 8000, planetary, attrition, tumbler mills). High-energy ball-powder-ball collisions fracture and cold-weld particles repeatedly; grains shrink to the nanoscale; nanocrystalline, amorphous or alloyed (mechanical alloying) phases form. Ball:powder mass ratio as per slides 5:10; milling can take tens of hours. Products: oxide/carbide strengthened Al alloys, nano-alloys, nanocomposites.</p>
<p><b>Limitations:</b> local heating to 100 to 200 °C and severe plastic deformation; broad size distribution and difficulty reaching a target size; contamination from tools (Fe, keep below 1 to 2 %) and atmosphere (O$_2$, N$_2$ below 300 ppm), so inert atmosphere/glove box needed; coatings to reduce contamination raise cost; more than 30 h of milling raises contamination above 10 %; defects and agglomeration.</p>
<p><b>10b: nano silica by sol-gel.</b> TEOS + ethanol + water + NH$_3$; hydrolysis to Si(OH)$_4$; condensation to Si-O-Si (sol then gel); aging; washing; drying; calcination. Equations, size control and advantages/disadvantages as in the answers above.</p>`}
  ],
  init: function (root) {
    var inp = root.querySelector('[data-x="sa-n"]'), out = root.querySelector('[data-x="sa-out"]');
    var go = function () {
      var n = Math.round(parseFloat(inp.value));
      if (!(n >= 3) || n > 100000) { out.textContent = 'Enter a whole number from 3 to 100000.'; return; }
      var tot = n * n * n, inner = (n - 2) * (n - 2) * (n - 2), f = (tot - inner) / tot;
      out.textContent = 'total atoms = ' + tot.toLocaleString() + ', surface atoms = ' + (tot - inner).toLocaleString() + ', surface fraction = ' + (100 * f).toFixed(2) + ' %  (edge about ' + (n * 0.29).toFixed(1) + ' nm for gold-like spacing of 0.29 nm)';
    };
    root.querySelector('[data-x="sa-go"]').addEventListener('click', go);
    go();
  }
});


COURSE.lessons.push({
  id: 'm3-7',
  mod: 3,
  title: 'Bulk versus nano gold, and quantum dots',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Gold is yellow, shiny, unreactive and melts at 1064 °C. Make it 20 nm across and it is ruby red; make it 3 nm and it catalyses reactions and melts hundreds of degrees lower. Semiconductor nanocrystals, quantum dots, change colour with size alone.</p>

<h2>1. Bulk gold versus nano gold</h2>
<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Surface plasmon resonance (SPR):</b> collective oscillation of the conduction electrons of a metal nanoparticle, in resonance with light of a particular frequency; it gives strong absorption at that wavelength.</li>
<li><b>Quantum dot:</b> a semiconductor nanocrystal (about 2 to 10 nm) small enough for quantum confinement in all three dimensions, so its band gap and emission colour depend on its size.</li>
<li><b>Exciton Bohr radius:</b> the natural separation of a bound electron-hole pair in the bulk semiconductor (CdSe about 5.6 nm); confinement is strong when the dot radius is smaller than this.</li>
<li><b>Quantum confinement:</b> restriction of electron motion to a region comparable to its wavelength, producing discrete energy levels.</li></ul></div>

<div class="tw"><table>
<tr><th>Property</th><th>Bulk gold</th><th>Nano gold</th><th>Reason</th></tr>
<tr><td>Colour</td><td>yellow, metallic lustre</td><td>about 10 to 20 nm: ruby red (absorbs near 520 nm); larger or aggregated: purple to blue</td><td>surface plasmon resonance</td></tr>
<tr><td>Melting point</td><td>1064 °C</td><td>falls sharply below about 5 nm (several hundred degrees lower for 2 to 3 nm)</td><td>loosely bound surface atoms</td></tr>
<tr><td>Chemical reactivity</td><td>inert, "noble"</td><td>particles below about 5 nm on oxide supports catalyse CO oxidation even below room temperature</td><td>low-coordinated surface atoms</td></tr>
<tr><td>Electrical</td><td>excellent metallic conductor</td><td>clusters of a few nm show discrete levels and lose metallic behaviour</td><td>quantum size effect</td></tr>
<tr><td>Optical interaction</td><td>reflects light</td><td>strongly absorbs and scatters at the plasmon band</td><td>SPR</td></tr>
<tr><td>Uses</td><td>jewellery, coinage, electrical contacts</td><td>pregnancy and COVID rapid test strips, biosensors, drug delivery, photothermal cancer therapy, catalysis, stained glass</td><td></td></tr>
</table></div>
<p><b>Surface plasmon resonance (SPR):</b> the free conduction electrons of a small metal particle oscillate together when light of the right frequency falls on it. For spherical gold particles of 10 to 50 nm this resonance lies near 520 to 530 nm (green), so green light is absorbed and red light passes: the sol looks red. As particles grow or aggregate, the band shifts to longer wavelength and broadens, and the colour turns purple-blue. This colour change is the basis of gold-nanoparticle sensors. The Roman Lycurgus cup (4th century AD) and medieval stained glass owe their colours to gold and silver nanoparticles.</p>

<svg viewBox="0 0 600 260" class="fig" role="img" aria-label="Absorption spectra of dispersed gold nanoparticles peaking near 520 nm and aggregated particles peaking near 620 nm">
<line x1="60" y1="210" x2="570" y2="210" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="210" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="60" y="226" text-anchor="middle" font-size="11" fill="currentColor">400</text>
<text x="185" y="226" text-anchor="middle" font-size="11" fill="currentColor">500</text>
<text x="310" y="226" text-anchor="middle" font-size="11" fill="currentColor">600</text>
<text x="435" y="226" text-anchor="middle" font-size="11" fill="currentColor">700</text>
<text x="560" y="226" text-anchor="middle" font-size="11" fill="currentColor">800</text>
<text x="565" y="246" text-anchor="end" font-size="12" class="t-mute">wavelength (nm)</text><text x="68" y="18" font-size="12" class="t-mute">absorbance</text>
<path d="M60.0,170.0 L72.5,172.8 L85.0,175.3 L97.5,177.3 L110.0,178.3 L122.5,177.2 L135.0,172.1 L147.5,160.6 L160.0,140.6 L172.5,113.2 L185.0,83.4 L197.5,60.1 L210.0,51.8 L222.5,62.2 L235.0,87.6 L247.5,119.5 L260.0,149.2 L272.5,171.4 L285.0,185.3 L297.5,192.8 L310.0,196.5 L322.5,198.2 L335.0,199.1 L347.5,199.7 L360.0,200.2 L372.5,200.7 L385.0,201.1 L397.5,201.5 L410.0,201.9 L422.5,202.2 L435.0,202.5 L447.5,202.8 L460.0,203.1 L472.5,203.4 L485.0,203.7 L497.5,203.9 L510.0,204.2 L522.5,204.4 L535.0,204.6 L547.5,204.8 L560.0,205.0" fill="none" class="s-red" stroke-width="3"/>
<path d="M60.0,164.8 L72.5,167.8 L85.0,170.5 L97.5,172.7 L110.0,174.5 L122.5,175.9 L135.0,176.6 L147.5,176.7 L160.0,176.0 L172.5,174.3 L185.0,171.7 L197.5,168.1 L210.0,163.3 L222.5,157.5 L235.0,150.9 L247.5,143.5 L260.0,135.9 L272.5,128.3 L285.0,121.4 L297.5,115.4 L310.0,111.0 L322.5,108.4 L335.0,107.9 L347.5,109.6 L360.0,113.4 L372.5,119.0 L385.0,126.1 L397.5,134.3 L410.0,143.1 L422.5,152.1 L435.0,160.8 L447.5,168.8 L460.0,176.1 L472.5,182.4 L485.0,187.7 L497.5,192.0 L510.0,195.4 L522.5,198.1 L535.0,200.1 L547.5,201.6 L560.0,202.7" fill="none" class="s-purple" stroke-width="3" stroke-dasharray="7 4"/>
<line x1="210" y1="35" x2="210" y2="210" class="s-red" stroke-width="1" stroke-dasharray="3 3"/>
<text x="216" y="42" font-size="12" class="t-red">520 nm: dispersed 15 nm Au, sol looks RED</text>
<text x="360" y="100" font-size="12" class="t-purple">aggregated: band shifts to</text><text x="360" y="116" font-size="12" class="t-purple">about 620 nm, looks BLUE</text>
<text x="300" y="180" text-anchor="middle" font-size="11" class="t-mute">green light absorbed, red passes</text>
</svg>
<div class="cards"><div class="card2 amber"><b>Bulk gold</b>yellow, reflective, inert, melts at 1064 °C, continuous metallic bands.</div><div class="card2 red"><b>Nano gold (10 to 50 nm)</b>ruby red sol (SPR near 520 nm), still metallic, catalytic when below about 5 nm, lower melting point.</div><div class="card2 blue"><b>Quantum dot (CdSe 2 to 10 nm)</b>semiconductor; band gap rises as size falls; emission tunable from blue to red.</div></div>
<h2>2. Quantum dots</h2>
<p><b>Quantum dots (QDs)</b> are semiconductor nanocrystals, usually 2 to 10 nm across (CdSe, CdS, PbS, InP, perovskite CsPbBr$_3$, carbon dots). Each contains only a few hundred to a few thousand atoms.</p>
<p>In a bulk semiconductor an excited electron and its hole form a loosely bound pair (exciton) with a natural size, the <b>exciton Bohr radius</b> (about 5.6 nm in CdSe, 18 nm in PbS). When the crystal is smaller than this, the electron and hole are squeezed: <b>quantum confinement</b>. The energy levels become discrete, like those of an atom ("artificial atoms"), and the effective band gap widens as the dot shrinks.</p>
<div class="box formula"><p class="t">Key ideas</p>
<p>Particle in a box (length $L$): $E_n = \dfrac{n^2h^2}{8mL^2}$, so confinement energy $\propto \dfrac{1}{L^2}$.</p>
<p>Brus equation (qualitative): $E_g(\text{dot}) \approx E_g(\text{bulk}) + \dfrac{h^2}{8r^2}\left(\dfrac{1}{m_e^*} + \dfrac{1}{m_h^*}\right) - \dfrac{1.8e^2}{4\pi\varepsilon_0\varepsilon_r r}$</p>
<p>Smaller dot $\Rightarrow$ larger gap $\Rightarrow$ emitted light shifts to shorter wavelength (blue). Larger dot $\Rightarrow$ red. $\lambda(\text{nm}) \approx \dfrac{1240}{E(\text{eV})}$.</p></div>
<svg viewBox="0 0 600 300" class="fig" role="img" aria-label="CdSe quantum dots of 2, 3, 4 and 6 nm emit blue, green, yellow and red light; the band gap shrinks as size grows">
<circle cx="80" cy="70" r="12" class="s-blue d-blue" fill-opacity="0.85" stroke-width="2"/>
<text x="80" y="125" text-anchor="middle" font-size="13" class="t-blue">2 nm</text>
<text x="80" y="142" text-anchor="middle" font-size="11" class="t-mute">490 nm, blue</text>
<rect x="62" y="181.9" width="36" height="103.1" rx="3" class="s-blue f-blue" stroke-width="2"/>
<text x="80" y="175.9" text-anchor="middle" font-size="11" class="t-blue">2.53 eV</text>
<circle cx="220" cy="70" r="18" class="s-green d-green" fill-opacity="0.85" stroke-width="2"/>
<text x="220" y="125" text-anchor="middle" font-size="13" class="t-green">3 nm</text>
<text x="220" y="142" text-anchor="middle" font-size="11" class="t-mute">530 nm, green</text>
<rect x="202" y="201.0" width="36" height="84.0" rx="3" class="s-green f-green" stroke-width="2"/>
<text x="220" y="195.0" text-anchor="middle" font-size="11" class="t-green">2.34 eV</text>
<circle cx="360" cy="70" r="24" class="s-amber d-amber" fill-opacity="0.85" stroke-width="2"/>
<text x="360" y="125" text-anchor="middle" font-size="13" class="t-amber">4 nm</text>
<text x="360" y="142" text-anchor="middle" font-size="11" class="t-mute">570 nm, yellow</text>
<rect x="342" y="217.5" width="36" height="67.5" rx="3" class="s-amber f-amber" stroke-width="2"/>
<text x="360" y="211.5" text-anchor="middle" font-size="11" class="t-amber">2.18 eV</text>
<circle cx="500" cy="70" r="36" class="s-red d-red" fill-opacity="0.85" stroke-width="2"/>
<text x="500" y="125" text-anchor="middle" font-size="13" class="t-red">6 nm</text>
<text x="500" y="142" text-anchor="middle" font-size="11" class="t-mute">630 nm, red</text>
<rect x="482" y="238.2" width="36" height="46.8" rx="3" class="s-red f-red" stroke-width="2"/>
<text x="500" y="232.2" text-anchor="middle" font-size="11" class="t-red">1.97 eV</text>
<line x1="30" y1="285" x2="570" y2="285" stroke="currentColor" stroke-width="1"/>
<line x1="30" y1="261.0" x2="570" y2="261.0" class="s-purple" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="300" y="298" text-anchor="middle" font-size="11" class="t-purple">dashed line: bulk CdSe band gap 1.74 eV; bars: gap of each dot</text>
<text x="300" y="20" text-anchor="middle" font-size="12" class="t-mute">smaller dot: larger band gap (bar height), bluer light</text>
</svg>
<svg viewBox="0 0 600 250" class="fig" role="img" aria-label="Continuous bands of bulk semiconductor become discrete levels in a quantum dot and the gap widens as the dot shrinks">
<rect x="40" y="25" width="140" height="85" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="40" y="140" width="140" height="75" class="s-green f-green" stroke-width="1.5"/>
<text x="110.0" y="55" text-anchor="middle" font-size="11" class="t-blue">continuous CB</text><text x="110.0" y="195" text-anchor="middle" font-size="11" class="t-green">continuous VB</text>
<line x1="110.0" y1="113" x2="110.0" y2="137" class="s-red" stroke-width="2"/>
<text x="116.0" y="129" font-size="11" class="t-red">Eg</text>
<text x="110.0" y="238" text-anchor="middle" font-size="12" class="t-mute">bulk crystal</text>
<line x1="240" y1="98" x2="360" y2="98" class="s-blue" stroke-width="2.5"/>
<line x1="240" y1="152" x2="360" y2="152" class="s-green" stroke-width="2.5"/>
<line x1="240" y1="82" x2="360" y2="82" class="s-blue" stroke-width="2.5"/>
<line x1="240" y1="168" x2="360" y2="168" class="s-green" stroke-width="2.5"/>
<line x1="240" y1="66" x2="360" y2="66" class="s-blue" stroke-width="2.5"/>
<line x1="240" y1="184" x2="360" y2="184" class="s-green" stroke-width="2.5"/>
<line x1="240" y1="50" x2="360" y2="50" class="s-blue" stroke-width="2.5"/>
<line x1="240" y1="200" x2="360" y2="200" class="s-green" stroke-width="2.5"/>
<line x1="300.0" y1="101" x2="300.0" y2="149" class="s-red" stroke-width="2"/>
<text x="306.0" y="129" font-size="11" class="t-red">Eg</text>
<text x="300.0" y="238" text-anchor="middle" font-size="12" class="t-mute">large dot (6 nm)</text>
<line x1="430" y1="72" x2="550" y2="72" class="s-blue" stroke-width="2.5"/>
<line x1="430" y1="178" x2="550" y2="178" class="s-green" stroke-width="2.5"/>
<line x1="430" y1="50" x2="550" y2="50" class="s-blue" stroke-width="2.5"/>
<line x1="430" y1="200" x2="550" y2="200" class="s-green" stroke-width="2.5"/>
<line x1="430" y1="28" x2="550" y2="28" class="s-blue" stroke-width="2.5"/>
<line x1="430" y1="222" x2="550" y2="222" class="s-green" stroke-width="2.5"/>
<line x1="490.0" y1="75" x2="490.0" y2="175" class="s-red" stroke-width="2"/>
<text x="496.0" y="129" font-size="11" class="t-red">Eg</text>
<text x="490.0" y="238" text-anchor="middle" font-size="12" class="t-mute">small dot (2 nm)</text>
</svg>
<p>In the bulk crystal the bands are continuous. In a dot the top of the valence band and the bottom of the conduction band split into discrete levels (like a particle in a box), and the gap between the highest filled and lowest empty level widens as the dot shrinks.</p>
<h3>Synthesis and structure</h3>
<p>QDs are made bottom-up by <b>hot-injection</b>: a cadmium precursor in a hot coordinating solvent (about 300 °C, e.g. TOPO/oleic acid) receives a rapid injection of Se dissolved in trioctylphosphine; a burst of nucleation is followed by slow growth, and the reaction time sets the size. A shell of a wider-gap material (CdSe/ZnS <b>core-shell</b>) protects the surface and raises the emission efficiency.</p>
<h3>Applications</h3>
<ul>
<li><b>QLED / QD-enhanced displays:</b> blue LEDs excite red and green QDs to give pure colours.</li>
<li><b>Bio-imaging and labelling:</b> bright, photostable fluorescent tags; one excitation wavelength excites dots of many colours.</li>
<li><b>Solar cells and photodetectors:</b> the absorption edge is tuned by size (PbS QDs for infrared).</li>
<li><b>LEDs, lasers, single-photon sources for quantum communication, anti-counterfeiting inks.</b></li>
</ul>
<p>Cadmium is toxic, so Cd-free dots (InP, carbon dots, Si dots) are being developed.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Using the particle-in-a-box model, find the ground-state confinement energy of an electron ($m = 9.109\times10^{-31}$ kg) in boxes of length 1 nm and 2 nm. Comment.</p>
<p class="sol">Solution</p>
<ol><li>$E_1 = h^2/(8mL^2)$. For $L = 1$ nm: $(6.626\times10^{-34})^2/(8\times9.109\times10^{-31}\times10^{-18}) = 6.02\times10^{-20}$ J.</li>
<li>In eV: $6.02\times10^{-20}/1.602\times10^{-19} = 0.376$ eV.</li>
<li>For $L = 2$ nm: four times smaller, $1.51\times10^{-20}$ J $= 0.094$ eV.</li></ol>
<p class="ans">Answer: 0.376 eV and 0.094 eV; halving the size quadruples the confinement energy, which is why small dots have larger gaps</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Two CdSe quantum dots emit photons of 2.5 eV and 2.0 eV. Find the emission wavelengths and say which dot is smaller.</p>
<p class="sol">Solution</p>
<ol><li>$\lambda = 1240/E$: $1240/2.5 = 496$ nm (blue-green).</li>
<li>$1240/2.0 = 620$ nm (orange-red).</li>
<li>The larger effective gap belongs to the smaller dot.</li></ol>
<p class="ans">Answer: 496 nm (smaller dot) and 620 nm (larger dot)</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">The confinement term in the Brus equation is proportional to $1/r^2$. By what factor does it change when a dot of radius 3 nm is replaced by one of radius 6 nm? How does the emitted colour change?</p>
<p class="sol">Solution</p>
<ol><li>Ratio $= (r_1/r_2)^2 = (3/6)^2 = 1/4$.</li>
<li>The confinement energy falls to one quarter, so the gap decreases towards the bulk value.</li></ol>
<p class="ans">Answer: the confinement term becomes 4 times smaller; emission shifts to longer wavelength (towards red)</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A red gold sol (absorption maximum 520 nm) turns blue when salt is added. Explain.</p>
<p class="sol">Solution</p>
<ol><li>Citrate-capped gold particles are kept apart by their negative surface charge.</li>
<li>Salt screens this charge; particles aggregate.</li>
<li>Coupled plasmons of touching particles absorb at longer wavelengths (around 600 to 650 nm), so red light is absorbed and blue is transmitted.</li></ol>
<p class="ans">Answer: aggregation red-shifts the plasmon band, so the colour changes from red to blue (the principle of colorimetric gold sensors)</p></div>

<div class="wex"><p class="lab">Worked example 5 (click through): the Brus estimate for a CdSe dot</p>
<p class="q">Estimate the band gap and emission wavelength of a CdSe dot of radius 2.5 nm. Bulk $E_g = 1.74$ eV, $m_e^* = 0.13\,m_0$, $m_h^* = 0.45\,m_0$, $\varepsilon_r = 10.6$, $m_0 = 9.109\times10^{-31}$ kg, $h = 6.626\times10^{-34}$ J s, $e^2/4\pi\varepsilon_0 = 2.307\times10^{-28}$ J m.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Confinement term: $\dfrac{h^2}{8r^2}\left(\dfrac{1}{m_e^*} + \dfrac{1}{m_h^*}\right) = \dfrac{h^2}{8r^2m_0}\left(\dfrac{1}{0.13} + \dfrac{1}{0.45}\right)$.</div>
<div class="st">Step 2. $\dfrac{h^2}{8r^2m_0} = \dfrac{(6.626\times10^{-34})^2}{8(2.5\times10^{-9})^2(9.109\times10^{-31})} = 9.64\times10^{-21}$ J $= 0.0602$ eV; bracket $= 7.692 + 2.222 = 9.915$; term $= 0.597$ eV.</div>
<div class="st">Step 3. Coulomb term: $\dfrac{1.8e^2}{4\pi\varepsilon_0\varepsilon_r r} = \dfrac{1.8\times2.307\times10^{-28}}{10.6\times2.5\times10^{-9}} = 1.57\times10^{-20}$ J $= 0.098$ eV.</div>
<div class="st">Step 4. $E_g(\text{dot}) = 1.74 + 0.597 - 0.098 = 2.24$ eV.</div>
<div class="st">Step 5. $\lambda = 1240/2.24 = 554$ nm (green). The same model gives 3.23 eV (383 nm) for $r$ = 1.5 nm and 1.97 eV (628 nm) for $r$ = 3.5 nm: the confinement term grows as $1/r^2$.</div>
</div>
<p class="ans">Answer: about 2.24 eV, emission near 550 nm (green). The simple Brus model overestimates the gap for the smallest dots, but it gets the trend right.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">How many atoms are in a spherical CdSe quantum dot of diameter 5 nm? (density 5.82 g cm$^{-3}$, $M$(CdSe) = 191.37 g mol$^{-1}$)</p>
<p class="sol">Solution</p>
<ol><li>$V = \frac{\pi}{6}d^3 = \frac{\pi}{6}(5)^3 = 65.4$ nm$^3$ $= 6.54\times10^{-20}$ cm$^3$.</li>
<li>CdSe units per nm$^3$ $= 5.82\times10^{-21}\times6.022\times10^{23}/191.37 = 18.3$.</li>
<li>Units $= 65.4\times18.3 \approx 1200$; each unit has 2 atoms.</li></ol>
<p class="ans">Answer: about 1200 CdSe units, i.e. about 2400 atoms, of which roughly a third sit on the surface (hence the need for a ZnS shell and ligands)</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: a quantum dot emits at 620 nm. What is its band gap, and would a smaller dot of the same material emit at 580 nm or 660 nm?</button><div hidden><p>$E = 1240/620 = 2.0$ eV. A smaller dot has a larger gap, so it emits at a shorter wavelength: 580 nm.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: why does a gold sol turn from red to blue when NaCl is added, but a CdSe dot solution does not change colour that way?</button><div hidden><p>Salt screens the charge on citrate-capped gold so the particles aggregate; coupled plasmons absorb at longer wavelength (blue appearance). The colour of a QD comes from its band gap, which is set by the size of each individual dot (protected by its shell and ligands), not by plasmon coupling between particles.</p></div></div>
<h2>3. Bulk versus nano gold as listed on your class slides</h2>
<div class="tw"><table>
<tr><th class="l">Bulk gold</th><th class="l">Nano gold</th></tr>
<tr><td class="l">lustrous, malleable, ductile; yellow and metallic in a mass</td><td class="l">never "gold" coloured; colour depends on size and shape: gold particles in glass reflect red (25 nm), green (50 nm), orange (100 nm)</td></tr>
<tr><td class="l">good conductor of heat and electricity; inert to air and most reagents</td><td class="l">very good catalyst</td></tr>
<tr><td class="l">high density, hard, tough, high tensile strength</td><td class="l">properties set by surface atoms and confinement</td></tr>
<tr><td class="l">high melting point</td><td class="l">melts at a much lower temperature (the slide quotes about 940 °C)</td></tr>
</table></div>
<p>The slides add that inter-particle distance also changes the colour, and that gold and silver nanoparticles in glass (stained glass, the Lycurgus cup) show these size and shape effects.</p>
<div class="box danger"><p class="t">Slide check</p>
<ul>
<li>The table says nano gold particles "are not metals but are <b>semiconductors</b> (band gap energy = 3.4 eV)". Gold nanoparticles of 10 to 100 nm are still <b>metallic</b>; their colour comes from surface plasmon resonance, not a band gap. Only tiny clusters (below about 2 nm, a few tens of atoms) develop discrete levels and a small HOMO-LUMO gap, far below 3.4 eV (3.4 eV is close to the gap of GaN or ZnO). Write "metallic, colour from SPR" unless asked for the slide statement.</li>
<li>Bulk gold melts at <b>1064 °C</b> (the slide says about 1080 °C). The nano figure depends strongly on size: about 940 °C is typical of particles of a few nm; 2 nm particles melt below 400 °C.</li>
<li>"Nanomaterials scatter visible light rather than absorb" is only partly true: small gold particles (below about 40 nm) mainly <b>absorb</b> at the plasmon band; scattering dominates for larger ones.</li>
</ul></div>

<h2>4. Quantum dots: points from your class slides</h2>
<ul>
<li>Semiconductor particles of 2 to 10 nm (below 10 nm); examples CdSe, CdS, InP.</li>
<li><b>Emission:</b> an electron absorbs energy and is promoted across the gap; when it drops back, a photon is emitted whose colour depends on the energy released. Because the levels are discrete, every dot of one size emits nearly the same colour.</li>
<li><b>Size and colour:</b> larger dots (5 to 6 nm) give lower-energy emission (red, orange); smaller dots (2 to 3 nm) give higher-energy emission (blue, violet). Band gap decreases and emission red-shifts as size increases.</li>
<li><b>Properties:</b> high extinction coefficient; high electron mobility; adjustable band width and position; solution processability.</li>
<li><b>Synthesis routes (slide list):</b> high-temperature (hot-injection) synthesis; hydrothermal synthesis; microwave synthesis; ultrasonication synthesis.</li>
<li><b>Applications:</b> displays (QD-OLED TVs), solar cells (absorb a wider range of wavelengths), biomedical imaging and drug delivery, cancer-cell imaging, metal-ion sensing, LEDs and solid-state lighting, sensors, lasers, quantum computing.</li>
</ul>
<div class="box danger"><p class="t">Slide check</p>
<p>One slide says QDs "contain 100 to 1000 electrons and are 2 to 10 nm in diameter, or 10 to 50 atoms". The 10 to 50 refers to atoms <b>across a diameter</b>; a whole 2 to 10 nm dot contains hundreds to tens of thousands of atoms (a 5 nm CdSe dot has about 2400 atoms; see worked example 6).</p></div>

<div class="tool"><p class="tt">Band gap and wavelength <span>E (eV) = 1240 / lambda (nm)</span></p>
<div class="row"><label>Convert <select data-x="qd-m"><option value="e">band gap (eV) to wavelength</option><option value="l">wavelength (nm) to band gap</option></select></label><label>value <input data-x="qd-v" type="number" value="2.1" step="any"></label><button class="btn" data-x="qd-go">Convert</button></div>
<div class="out" data-x="qd-out"></div></div>


<div class="tw"><table>
<tr><th>Feature</th><th>Gold nanoparticle</th><th>Quantum dot</th></tr>
<tr><td class="l">Material type</td><td class="y">metal</td><td class="b">semiconductor (CdSe, InP, PbS)</td></tr>
<tr><td class="l">Origin of colour</td><td class="r">surface plasmon resonance (absorption)</td><td class="b">band-gap emission (fluorescence)</td></tr>
<tr><td class="l">Effect of smaller size</td><td class="y">small SPR shift; aggregation shifts to red</td><td class="g">larger gap, bluer emission</td></tr>
<tr><td class="l">Typical size</td><td class="y">10 to 100 nm</td><td class="g">2 to 10 nm</td></tr>
<tr><td class="l">Main uses</td><td class="l">test strips, sensors, drug delivery, catalysis</td><td class="l">QLED displays, bio-imaging, solar cells</td></tr>
</table></div>
<div class="box exam"><p class="t">Linked to CAT-2 B1 2026-27 Q4 and CAT-2 G1 2025-26 Q3(a)</p>
<p>Both ask why nanostructured materials have electrical and optical properties different from the bulk, "with a relevant example". Nano gold (colour by SPR, catalysis, melting point) and quantum dots (size-tuned band gap) are the two examples to quote.</p></div>
<div class="box tip"><p class="t">Exam tip</p>
<ul><li>Bulk vs nano gold: write a table with at least six rows (colour, melting point, reactivity, electrical, optical, uses) and give the reason in each row.</li>
<li>Quantum dots: definition with size range, confinement ($E \propto 1/L^2$), the size-colour diagram, one synthesis (hot injection) and three applications.</li></ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Reversing the trend: smaller quantum dots emit <b>bluer</b> light (larger gap), not redder.</li>
<li>Saying nano gold is red "because gold atoms are red". The colour is a collective electron oscillation of the particle, not of single atoms.</li>
<li>Calling gold nanoparticles quantum dots. QDs are semiconductors; gold is a metal whose colour comes from plasmons.</li>
<li>Assuming nano gold is as inert as bulk gold: small particles are good catalysts.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Why is nano gold red?</div><div class="bk">Surface plasmon resonance near 520 nm absorbs green light; red light passes.</div></div>
<div class="flip"><div class="fr">Gold sol + salt</div><div class="bk">Aggregation red-shifts the plasmon band (about 620 nm): colour turns blue-purple.</div></div>
<div class="flip"><div class="fr">Melting point of bulk gold</div><div class="bk">1064 °C; nanoparticles of a few nm melt hundreds of degrees lower.</div></div>
<div class="flip"><div class="fr">Quantum dot size range</div><div class="bk">About 2 to 10 nm semiconductor nanocrystals (CdSe, CdS, InP).</div></div>
<div class="flip"><div class="fr">Smaller dot: colour?</div><div class="bk">Larger gap, shorter wavelength: bluer emission.</div></div>
<div class="flip"><div class="fr">Confinement energy scaling</div><div class="bk">$\propto 1/L^2$ (or $1/r^2$): halve the size, four times the energy.</div></div>
<div class="flip"><div class="fr">$E$ and $\lambda$</div><div class="bk">$\lambda(\text{nm}) \approx 1240/E(\text{eV})$.</div></div>
<div class="flip"><div class="fr">Hot-injection synthesis</div><div class="bk">Se-TOP injected into hot Cd precursor (about 300 °C): burst nucleation, then controlled growth; ZnS shell added.</div></div>
</div>
`,
  quiz: [
    {q: 'A colloidal suspension of 15 nm gold particles appears', o: ['yellow', 'ruby red', 'colourless', 'black'], a: 1, w: 'Its plasmon band absorbs green light near 520 nm.'},
    {q: 'As the size of a CdSe quantum dot decreases, its emission', o: ['shifts to longer wavelength', 'shifts to shorter wavelength', 'stays the same', 'stops'], a: 1, w: 'Confinement raises the band gap, so photons are more energetic (bluer).'},
    {q: 'Quantum confinement becomes important when the particle size is', o: ['larger than 1 micrometre', 'smaller than the exciton Bohr radius', 'equal to the wavelength of light', 'larger than the unit cell only'], a: 1, w: 'Then the electron-hole pair is squeezed and levels become discrete.'},
    {q: 'The colour of gold nanoparticles is due to', o: ['d-d transitions', 'surface plasmon resonance', 'phosphorescence', 'band gap emission'], a: 1, w: 'Collective oscillation of conduction electrons resonating with light.'},
    {q: String.raw`If a quantum dot's radius doubles, the confinement energy term changes by`, o: ['2 times', '1/2', '1/4', '4 times'], a: 2, w: String.raw`It is proportional to $1/r^2$: $(1/2)^2 = 1/4$.`},
    {q: 'Which is NOT a typical quantum dot application?', o: ['QLED displays', 'bio-imaging', 'solar cells', 'jewellery plating'], a: 3, w: 'Jewellery uses bulk metals; the others exploit size-tuned optical properties.'},
    {q: 'A gold sol changes from red to blue on adding salt because', o: ['gold is oxidised', 'particles aggregate and the plasmon band shifts to longer wavelength', 'particles dissolve', 'the band gap increases'], a: 1, w: 'Salt screens the surface charge; coupled plasmons of aggregates absorb near 600 to 650 nm.'},
    {q: 'Bulk gold melts at', o: ['940 °C', '1064 °C', '1200 °C', '660 °C'], a: 1, w: 'The slide quotes about 1080 °C; the accepted value is 1064 °C. About 940 °C is typical of nanoparticles of a few nm.'},
    {q: String.raw`A quantum dot emits at 620 nm. Its band gap is about`, o: ['1.5 eV', '2.0 eV', '2.5 eV', '3.1 eV'], a: 1, w: String.raw`$E = 1240/620 = 2.0$ eV.`},
    {q: 'Spot the error: "Gold nanoparticles are semiconductors with a band gap of 3.4 eV, which is why they are red."', o: ['Correct', 'Wrong: 10 to 100 nm gold particles are metallic; the colour comes from surface plasmon resonance', 'Wrong: they are insulators', 'Wrong: the gap is 1.1 eV'], a: 1, w: 'This repeats a slide error. Only clusters of a few dozen atoms lose metallic behaviour.'},
    {q: 'The ZnS shell on a CdSe quantum dot mainly', o: ['changes its colour to white', 'passivates surface defects, raising brightness and stability', 'makes it magnetic', 'makes it a metal'], a: 1, w: 'Surface dangling bonds trap carriers and quench emission; a wider-gap ZnS shell confines carriers to the core.'},
    {q: String.raw`If a dot's radius is halved, its confinement energy`, o: ['halves', 'doubles', 'becomes four times larger', 'is unchanged'], a: 2, w: String.raw`Confinement $\propto 1/r^2$: $(1/0.5)^2 = 4$.`},
    {q: 'Nano gold on oxide supports is a good catalyst (e.g. CO oxidation) because', o: ['gold becomes radioactive', 'small particles have many low-coordinated surface atoms', 'its band gap is large', 'it is ferromagnetic'], a: 1, w: 'Bulk gold is inert; particles below about 5 nm expose corner and edge atoms that bind reactants.'},
    {q: 'Which quantum dot is preferred where toxicity matters?', o: ['CdSe', 'CdTe', 'InP or carbon dots', 'PbS'], a: 2, w: 'Cd and Pb are toxic heavy metals; InP, carbon and Si dots are Cd-free alternatives.'}
  ],
  exam: [
    {q: 'Compare the properties of bulk gold and nano gold (colour, melting point, reactivity, electrical and optical behaviour) and explain the reasons. Give applications of gold nanoparticles.', m: 10, ans: String.raw`<p><b>Colour:</b> bulk gold is yellow and reflective; 10 to 20 nm particles in water are ruby red because the surface plasmon resonance (collective oscillation of conduction electrons) absorbs green light near 520 nm; larger or aggregated particles absorb at longer wavelength and look purple or blue.</p>
<p><b>Melting point:</b> bulk 1064 °C; nanoparticles melt at much lower temperature (several hundred degrees lower for 2 to 3 nm) because a large fraction of atoms are on the surface with fewer bonds.</p>
<p><b>Reactivity:</b> bulk gold is inert; particles below about 5 nm on oxide supports catalyse CO oxidation and selective oxidations, owing to low-coordinated surface atoms and support interaction.</p>
<p><b>Electrical:</b> bulk is metallic; very small clusters show discrete energy levels (quantum size effect) and behave like molecules.</p>
<p><b>Optical:</b> bulk reflects; nanoparticles absorb and scatter strongly at the SPR band, which shifts with size, shape (rods absorb in the near-IR) and surroundings.</p>
<p><b>Applications:</b> lateral-flow test strips (pregnancy, COVID), colorimetric sensors, drug and gene delivery, photothermal therapy, CT contrast agents, catalysis, decorative glass.</p>`},
    {q: 'What are quantum dots? Explain quantum confinement and how the band gap and emission colour depend on size. Describe one synthesis method and three applications.', m: 10, ans: String.raw`<p><b>Quantum dots:</b> semiconductor nanocrystals (2 to 10 nm) such as CdSe, CdS, PbS, InP, with size-dependent optical and electronic properties.</p>
<p><b>Quantum confinement:</b> when the dot is smaller than the exciton Bohr radius (CdSe about 5.6 nm), the electron and hole are confined in all three dimensions. Like a particle in a box, $E \propto 1/L^2$, so continuous bands become discrete levels and the effective gap increases: $E_g(r) \approx E_g(\text{bulk}) + \frac{h^2}{8r^2}(\frac{1}{m_e^*}+\frac{1}{m_h^*}) - \frac{1.8e^2}{4\pi\varepsilon_0\varepsilon_r r}$.</p>
<p><b>Size and colour:</b> smaller dot, larger gap, shorter emission wavelength: 2 nm CdSe emits blue, about 6 nm emits red. Hence one material gives the whole visible range just by size.</p>
<p><b>Synthesis (hot injection):</b> Se-TOP injected into a Cd precursor in hot TOPO/oleic acid (about 300 °C); burst nucleation then controlled growth; size set by time and temperature; ZnS shell added for stability and brightness.</p>
<p><b>Applications:</b> QLED displays, biological imaging and labelling, QD solar cells and IR photodetectors, LEDs and lasers, single-photon sources.</p>`},
    {q: 'An electron is confined in a one-dimensional box of length 1.5 nm. Calculate the energy of the n = 1 and n = 2 levels in eV and the wavelength of light absorbed in the 1 to 2 transition.', m: 5, ans: String.raw`<p>$E_1 = h^2/(8mL^2) = (6.626\times10^{-34})^2/(8\times9.109\times10^{-31}\times(1.5\times10^{-9})^2) = 2.678\times10^{-20}$ J $= 0.167$ eV.</p>
<p>$E_2 = 4E_1 = 0.669$ eV. $\Delta E = 3E_1 = 8.03\times10^{-20}$ J $= 0.501$ eV.</p>
<p>$\lambda = hc/\Delta E = 1240/0.501 \approx 2.47\times10^{3}$ nm (infrared).</p>`},
    {q: String.raw`(CAT-style, 10 marks) Compare bulk gold and nano gold under at least six properties. Explain the origin of the colour of gold nanoparticles and how it changes with size and aggregation. What are quantum dots, and how does their emission depend on size?`, m: 10, ans: String.raw`<p><b>Comparison:</b> colour (bulk yellow lustrous; nano red, purple, blue, green or orange depending on size, shape, spacing); melting point (1064 °C vs much lower, several hundred degrees lower for 2 to 3 nm); reactivity (inert vs catalytic below about 5 nm, CO oxidation); conductivity (metallic; small clusters develop discrete levels); optical (reflects vs absorbs and scatters at the SPR band); mechanical (malleable, ductile vs properties set by surface); uses (jewellery, contacts vs test strips, biosensors, photothermal therapy, catalysis).</p>
<p><b>Colour:</b> surface plasmon resonance: conduction electrons oscillate collectively with light; for 10 to 50 nm spheres the band is near 520 nm, green is absorbed and the sol looks red. Larger particles or aggregation shift the band to longer wavelength (600 to 650 nm): purple to blue. Shape (rods, prisms) adds longer-wavelength bands.</p>
<p><b>Quantum dots:</b> semiconductor nanocrystals of 2 to 10 nm (CdSe, CdS, InP) smaller than the exciton Bohr radius; confinement gives discrete levels and a size-dependent gap ($\Delta E \propto 1/r^2$). Small dots (2 to 3 nm) emit blue/violet, large dots (5 to 6 nm) emit red/orange. Made by hot-injection, hydrothermal, microwave, ultrasonication routes; used in displays, solar cells, bio-imaging, LEDs, sensors.</p>`},
    {q: String.raw`(CAT-style, 5 marks) Using the Brus equation, estimate the band gap and emission wavelength of a CdSe quantum dot of radius 2.5 nm (bulk $E_g$ = 1.74 eV, $m_e^* = 0.13m_0$, $m_h^* = 0.45m_0$, $\varepsilon_r = 10.6$). Comment on the effect of reducing the radius.`, m: 5, ans: String.raw`<p>Confinement: $\frac{h^2}{8r^2m_0}(1/0.13 + 1/0.45) = 0.0602\times9.915 = 0.597$ eV. (2 marks)</p><p>Coulomb: $1.8e^2/(4\pi\varepsilon_0\varepsilon_rr) = 1.8\times2.307\times10^{-28}/(10.6\times2.5\times10^{-9}) = 1.57\times10^{-20}$ J $= 0.098$ eV. (1 mark)</p><p>$E_g = 1.74 + 0.597 - 0.098 = 2.24$ eV; $\lambda = 1240/2.24 \approx 554$ nm (green). (1 mark)</p><p>Reducing $r$ raises the confinement term as $1/r^2$ (faster than the $1/r$ Coulomb term), so the gap widens and the emission shifts to blue. (1 mark)</p>`},
    {q: 'Explain surface plasmon resonance in gold nanoparticles with a sketch of the absorption spectrum. How do size, shape and aggregation affect the colour? Give two applications based on this effect.', m: 6, ans: String.raw`<p><b>SPR (2 marks):</b> light's oscillating field drives the free conduction electrons of a particle much smaller than the wavelength to oscillate collectively against the positive ion cores; at the resonance frequency absorption is strong.</p>
<p><b>Sketch (1 mark):</b> absorbance against wavelength with a peak near 520 nm for dispersed 10 to 50 nm spheres (sol looks red, green absorbed).</p>
<p><b>Effects (2 marks):</b> larger particles: peak shifts to longer wavelength and broadens; rods: a second longitudinal band in the red/near-IR; aggregation: coupled plasmons absorb at 600 to 650 nm, colour turns purple-blue; the surrounding medium also shifts the band.</p>
<p><b>Applications (1 mark):</b> lateral-flow test strips (pregnancy, COVID), colorimetric sensors for ions and DNA, photothermal cancer therapy, stained glass.</p>`},
    {q: 'Draw the energy level diagrams of a bulk semiconductor, a large quantum dot and a small quantum dot. Use them to explain why the emission colour of CdSe dots changes from red to blue as size decreases.', m: 5, ans: String.raw`<p><b>Diagrams (2 marks):</b> bulk: continuous VB and CB separated by 1.74 eV; large dot: bands with discrete levels near the edges, gap slightly larger; small dot: widely spaced discrete levels, much larger gap.</p>
<p><b>Explanation (3 marks):</b> when the dot is smaller than the exciton Bohr radius (about 5.6 nm for CdSe), the electron and hole are confined; like a particle in a box, their energies scale as $1/L^2$, so the lowest CB level rises and the highest VB level falls. The emitted photon energy equals the effective gap, so smaller dots emit higher-energy (bluer) light: about 6 nm dots emit red (about 630 nm, 1.97 eV) and 2 nm dots blue (about 490 nm, 2.53 eV).</p>`}
  ],
  init: function (root) {
    var m = root.querySelector('[data-x="qd-m"]'), v = root.querySelector('[data-x="qd-v"]'), out = root.querySelector('[data-x="qd-out"]');
    var colour = function (l) {
      if (l < 380) return 'ultraviolet';
      if (l < 450) return 'violet';
      if (l < 495) return 'blue';
      if (l < 570) return 'green';
      if (l < 590) return 'yellow';
      if (l < 620) return 'orange';
      if (l <= 750) return 'red';
      return 'infrared';
    };
    var go = function () {
      var x = parseFloat(v.value);
      if (!(x > 0)) { out.textContent = 'Enter a positive number.'; return; }
      var e, l;
      if (m.value === 'e') { e = x; l = 1239.84 / x; } else { l = x; e = 1239.84 / x; }
      out.textContent = 'E = ' + e.toFixed(3) + ' eV, lambda = ' + l.toFixed(1) + ' nm (' + colour(l) + '). A larger gap means a smaller dot and bluer light.';
    };
    root.querySelector('[data-x="qd-go"]').addEventListener('click', go);
    go();
  }
});

