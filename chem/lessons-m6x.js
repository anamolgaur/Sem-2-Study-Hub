/* CHEM Module 6: IIT and BITS-style challenge set (original questions in their style, linked to the hub lessons) */
COURSE.lessons.push({
  id: 'm6-10',
  mod: 6,
  title: "IIT and BITS-style challenge set: thermodynamics, kinetics, cells and spectra",
  min: 75,
  hy: true,
  html: String.raw`
<p class="lead">Questions written in the style of BITS Pilani's CHEM F111 (General Chemistry) and IIT first-year chemistry. Those courses cover thermodynamics, kinetics, electrochemistry, spectroscopy and quantum chemistry, much like your Modules 1, 2, 4 and 5. Their questions often ask for two or three linked quantities from one setup. Every number here was checked in Python, using the same constants as your course (R = 8.314, F = 96 485, 0.0591 V at 298 K).</p>
<div class="box tip"><p class="t">Where these questions come from</p><ul><li><b>BITS Pilani, CHEM F111 General Chemistry</b>: Quantum theory and atomic structure, bonding and MO theory, spectroscopy, thermodynamics, chemical equilibrium, kinetics, and organic reactivity.</li><li><b>IIT first-year chemistry (CY101-type courses)</b>: Numerical problems on ideal-gas processes, free energy, rate laws, cell EMF and spectroscopy.</li></ul><p>The questions are written fresh in the style of those courses, not copied from their papers. Each one is tied to the lesson in this hub that teaches it, and the answers use the same methods and notation as your own course.</p></div>
<h2>How this fits your course</h2><p>Each question below starts with a link to the lesson it builds on. If a question feels hard, open that lesson first, then come back.</p><div class="tw"><table><tr><th class="l">Your module</th><th class="l">Lessons these questions use</th></tr><tr><td class="l">1. Chemical thermodynamics and kinetics</td><td class="l"><a href="#m1-2">1.2 First law: internal energy and work of expansion</a>, <a href="#m1-3">1.3 Enthalpy, heat capacity and applications of the first law</a>, <a href="#m1-5">1.5 Third law, free energy and the Gibbs-Helmholtz equation</a>, <a href="#m1-7">1.7 Integrated rate equations and half-life</a>, <a href="#m1-8">1.8 Collision theory, Arrhenius equation, temperature and catalysts</a></td></tr><tr><td class="l">2. Energy devices</td><td class="l"><a href="#m2-2">2.2 Nernst equation: EMF numericals, Gibbs energy and equilibrium constant</a>, <a href="#m2-6">2.6 Solar cells: the silicon photovoltaic cell, band gap and efficiency numericals</a></td></tr><tr><td class="l">4. Spectroscopic and diffraction techniques</td><td class="l"><a href="#m4-3">4.3 Beer-Lambert law and numericals</a>, <a href="#m4-6">4.6 Crystallite size by the Scherrer equation, and XRD applications</a></td></tr><tr><td class="l">5. Computational chemistry</td><td class="l"><a href="#m5-2">5.2 Quantum mechanical calculations: Schrödinger equation, methods and basis sets</a>, <a href="#m5-4">5.4 MO energy diagrams of homonuclear diatomics: H₂, He₂, N₂, O₂ and their ions, bond order and magnetism</a></td></tr></table></div>
<div class="box warn"><p class="t">What IIT and BITS ask that your course touches only lightly</p><ul><li><b>Reversible adiabatic processes.</b> For an ideal gas, $TV^{\gamma - 1}$ stays constant. IIT papers pair it with the isothermal case and ask you to compare work done.</li><li><b>Particle in a box.</b> BITS teaches it as the first quantum model; it explains why longer conjugated molecules absorb at longer wavelengths (your UV-Vis lessons).</li><li><b>Linking ΔG, E and K.</b> One cell question can ask for EMF, ΔG and K together: $\Delta G = -nFE$ and $E^\circ = \frac{0.0591}{n}\log K$.</li><li><b>Bond order explains everything.</b> Bond length, bond energy and magnetism of O₂, O₂⁺, O₂⁻ and O₂²⁻ all follow from MO bond order; BITS asks you to rank them.</li></ul></div>
<h2>Module 1: Chemical thermodynamics and kinetics</h2>
<div class="box exam"><p class="t">Q1. Reversible isothermal expansion: q, w, ΔU, ΔH, ΔS (5 marks) <span class="tag">IIT first-year style</span></p><p>2 mol of an ideal gas expands reversibly and isothermally at 300 K from 10 L to 20 L. Find w, q, ΔU, ΔH and ΔS of the gas.</p><p><small>Learn it first: <a href="#m1-2">1.2 First law: internal energy and work of expansion</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Isothermal ideal gas: $\Delta U = 0$ and $\Delta H = 0$ (both depend only on T).</li><li>$w = -2.303\,nRT\log\frac{V_2}{V_1} = -2.303 \times 2 \times 8.314 \times 300 \times \log 2$.</li><li>$w = -3458$ J $\approx -3.46$ kJ (the gas does work).</li><li>$q = -w = +3.46$ kJ.</li><li>$\Delta S = \frac{q_{rev}}{T} = \frac{3458}{300} = 11.53$ J K⁻¹ (same as $nR\ln 2$).</li></ol><p class="ans">Answer: w = −3.46 kJ, q = +3.46 kJ, ΔU = ΔH = 0, ΔS = +11.5 J K⁻¹.</p></div></div></div>
<div class="box exam"><p class="t">Q2. Reversible adiabatic expansion (5 marks) <span class="tag">IIT first-year style</span></p><p>1 mol of a monatomic ideal gas at 300 K doubles its volume reversibly and adiabatically. Find the final temperature and the work done. ($C_v = \frac32R$, $\gamma = \frac53$)</p><p><small>Learn it first: <a href="#m1-3">1.3 Enthalpy, heat capacity and applications of the first law</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Adiabatic reversible: $T_1V_1^{\gamma - 1} = T_2V_2^{\gamma - 1}$, with $\gamma - 1 = \frac23$.</li><li>$T_2 = 300 \times \left(\frac{1}{2}\right)^{2/3} = 300 \times 0.630 = 189$ K.</li><li>$q = 0$, so $w = \Delta U = nC_v\Delta T$.</li><li>$w = 1 \times 1.5 \times 8.314 \times (189 - 300) = -1384$ J.</li><li>Compare: the isothermal doubling of 1 mol at 300 K would give $w = -1729$ J. Less work comes out adiabatically because the gas cools as it expands.</li></ol><p class="ans">Answer: T₂ ≈ 189 K, w ≈ −1.38 kJ.</p></div></div></div>
<div class="box exam"><p class="t">Q3. When does a reaction become spontaneous? (4 marks) <span class="tag">BITS CHEM F111 style</span></p><p>For $\text{CaCO}_3(s) \to \text{CaO}(s) + \text{CO}_2(g)$, ΔH = +178 kJ mol⁻¹ and ΔS = +160 J K⁻¹ mol⁻¹. Assuming both stay constant, above what temperature is the decomposition spontaneous? Find ΔG at 298 K.</p><p><small>Learn it first: <a href="#m1-5">1.5 Third law, free energy and the Gibbs-Helmholtz equation</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Spontaneous when $\Delta G = \Delta H - T\Delta S &lt; 0$, so when $T &gt; \Delta H / \Delta S$.</li><li>Use the same units: ΔS = 0.160 kJ K⁻¹ mol⁻¹.</li><li>$T = 178 / 0.160 = 1112.5$ K (about 839 °C).</li><li>At 298 K: $\Delta G = 178 - 298 \times 0.160 = 178 - 47.7 = +130.3$ kJ mol⁻¹. Not spontaneous at room temperature.</li></ol><p class="ans">Answer: Above about 1113 K. ΔG(298 K) ≈ +130 kJ mol⁻¹.</p></div></div></div>
<div class="box exam"><p class="t">Q4. First-order kinetics: half-life and 90% completion (4 marks) <span class="tag">IIT first-year style</span></p><p>A first-order reaction has a half-life of 30 min. Find the rate constant and the time for 90% completion.</p><p><small>Learn it first: <a href="#m1-7">1.7 Integrated rate equations and half-life</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>$k = \frac{0.693}{t_{1/2}} = \frac{0.693}{30} = 0.0231$ min⁻¹.</li><li>For 90% completion, $[A] = 0.1[A]_0$: $t = \frac{2.303}{k}\log\frac{[A]_0}{[A]} = \frac{2.303}{0.0231}\log 10$.</li><li>$t = 99.7$ min.</li><li>Shortcut: 90% takes $\log 10 / \log 2 = 3.32$ half-lives.</li></ol><p class="ans">Answer: k = 0.0231 min⁻¹; about 99.7 min.</p></div></div></div>
<div class="box exam"><p class="t">Q5. Arrhenius: activation energy from two rate constants (4 marks) <span class="tag">BITS CHEM F111 style</span></p><p>A rate constant doubles when the temperature rises from 300 K to 310 K. Find the activation energy.</p><p><small>Learn it first: <a href="#m1-8">1.8 Collision theory, Arrhenius equation, temperature and catalysts</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>$\log\frac{k_2}{k_1} = \frac{E_a}{2.303R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.</li><li>$\log 2 = 0.301$ and $\frac{1}{300} - \frac{1}{310} = 1.075 \times 10^{-4}$ K⁻¹.</li><li>$E_a = \frac{0.301 \times 2.303 \times 8.314}{1.075 \times 10^{-4}}$.</li><li>$E_a \approx 53.6$ kJ mol⁻¹. This is where the rule of thumb "rate doubles every 10 K near room temperature" comes from.</li></ol><p class="ans">Answer: Eₐ ≈ 53.6 kJ mol⁻¹</p></div></div></div>
<h2>Module 2: Energy devices</h2>
<div class="box exam"><p class="t">Q6. Cell EMF, ΔG and K from one setup (6 marks) <span class="tag">BITS CHEM F111 style</span></p><p>For $\text{Zn}|\text{Zn}^{2+}(0.1\text{ M})\|\text{Cu}^{2+}(0.001\text{ M})|\text{Cu}$ with E° = 1.10 V at 298 K, find E, ΔG and the equilibrium constant K.</p><p><small>Learn it first: <a href="#m2-2">2.2 Nernst equation: EMF numericals, Gibbs energy and equilibrium constant</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Cell reaction: $\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu}$, n = 2, $Q = \frac{[\text{Zn}^{2+}]}{[\text{Cu}^{2+}]} = \frac{0.1}{0.001} = 100$.</li><li>Nernst: $E = 1.10 - \frac{0.0591}{2}\log 100 = 1.10 - 0.0591 = 1.041$ V.</li><li>$\Delta G = -nFE = -2 \times 96485 \times 1.041 = -200.9$ kJ mol⁻¹.</li><li>$\log K = \frac{nE^\circ}{0.0591} = \frac{2 \times 1.10}{0.0591} = 37.2$, so $K \approx 1.7 \times 10^{37}$.</li></ol><p class="ans">Answer: E = 1.041 V, ΔG ≈ −201 kJ mol⁻¹, K ≈ 10^37.2.</p></div></div></div>
<div class="box exam"><p class="t">Q7. Band gap to wavelength (3 marks) <span class="tag">IIT first-year style</span></p><p>Silicon has a band gap of 1.12 eV. What is the longest wavelength of light that can create an electron-hole pair? Can silicon use light of 1300 nm?</p><p><small>Learn it first: <a href="#m2-6">2.6 Solar cells: the silicon photovoltaic cell, band gap and efficiency numericals</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>$\lambda_{max} = \frac{hc}{E_g}$. In handy units, $\lambda(\text{nm}) = \frac{1240}{E(\text{eV})}$.</li><li>$\lambda_{max} = 1240 / 1.12 \approx 1107$ nm (near infrared).</li><li>1300 nm photons carry $1240/1300 = 0.95$ eV, less than 1.12 eV, so they are not absorbed.</li></ol><p class="ans">Answer: About 1107 nm; 1300 nm light cannot be used.</p></div></div></div>
<h2>Module 4: Spectroscopic and diffraction techniques</h2>
<div class="box exam"><p class="t">Q8. Beer-Lambert: concentration and transmittance (4 marks) <span class="tag">BITS CHEM F111 style</span></p><p>A dye has ε = 1.5 × 10⁴ L mol⁻¹ cm⁻¹ at its λmax. A solution in a 1 cm cell shows A = 0.45. Find the concentration and the percentage transmittance. What absorbance would a 2 cm cell show?</p><p><small>Learn it first: <a href="#m4-3">4.3 Beer-Lambert law and numericals</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>$c = \frac{A}{\varepsilon l} = \frac{0.45}{1.5 \times 10^4 \times 1} = 3.0 \times 10^{-5}$ M.</li><li>$A = -\log T$, so $T = 10^{-0.45} = 0.355$, that is 35.5%.</li><li>A is proportional to the path length: a 2 cm cell gives A = 0.90.</li></ol><p class="ans">Answer: 3.0 × 10⁻⁵ M; 35.5% T; A = 0.90 in a 2 cm cell.</p></div></div></div>
<div class="box exam"><p class="t">Q9. XRD: d-spacing and crystallite size (6 marks) <span class="tag">IIT first-year style</span></p><p>Cu Kα X-rays (λ = 1.5406 Å) give a first-order peak at 2θ = 38.2° with a width (FWHM) of 0.40°. Find the d-spacing and the crystallite size (Scherrer, K = 0.9).</p><p><small>Learn it first: <a href="#m4-6">4.6 Crystallite size by the Scherrer equation, and XRD applications</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>θ = 19.1°. Bragg: $d = \frac{n\lambda}{2\sin\theta} = \frac{1.5406}{2 \times 0.3272} = 2.354$ Å.</li><li>Convert the width to radians: $\beta = 0.40 \times \frac{\pi}{180} = 6.98 \times 10^{-3}$ rad.</li><li>Scherrer: $\tau = \frac{K\lambda}{\beta\cos\theta} = \frac{0.9 \times 1.5406}{6.98 \times 10^{-3} \times 0.9449}$.</li><li>$\tau \approx 210$ Å = 21 nm.</li><li>The most common slip is leaving β in degrees, which gives an answer 57 times too small.</li></ol><p class="ans">Answer: d ≈ 2.35 Å; crystallite size ≈ 21 nm.</p></div></div></div>
<h2>Module 5: Computational chemistry</h2>
<div class="box exam"><p class="t">Q10. Rank the oxygen species by bond order (5 marks) <span class="tag">BITS CHEM F111 style</span></p><p>Using MO theory, find the bond order and magnetic behaviour of O₂, O₂⁺, O₂⁻ and O₂²⁻. Rank them by bond length.</p><p><small>Learn it first: <a href="#m5-4">5.4 MO energy diagrams of homonuclear diatomics: H₂, He₂, N₂, O₂ and their ions, bond order and magnetism</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>O₂ has 16 electrons (12 valence). Valence order for O₂: σ2s, σ*2s, σ2p, (π2p)², (π*2p)², σ*2p.</li><li>O₂: 8 bonding, 4 antibonding valence electrons: bond order (8 − 4)/2 = 2. Two unpaired π* electrons: paramagnetic.</li><li>O₂⁺: remove one π* electron: (8 − 3)/2 = 2.5, one unpaired: paramagnetic.</li><li>O₂⁻: add one π* electron: (8 − 5)/2 = 1.5, one unpaired: paramagnetic.</li><li>O₂²⁻: (8 − 6)/2 = 1, all paired: diamagnetic.</li><li>Higher bond order means a shorter, stronger bond.</li></ol><p class="ans">Answer: Bond orders 2, 2.5, 1.5, 1. Bond length: O₂⁺ &lt; O₂ &lt; O₂⁻ &lt; O₂²⁻. Only O₂²⁻ is diamagnetic.</p></div></div></div>
<div class="box exam"><p class="t">Q11. Particle in a box: why dyes are coloured (5 marks) <span class="tag">BITS CHEM F111 style</span></p><p>Model an electron in a conjugated molecule as a particle in a 1-D box of length 1.0 nm. $E_n = \frac{n^2h^2}{8mL^2}$. Find the energy and wavelength of the n = 1 → 2 transition. What happens if the box gets longer?</p><p><small>Learn it first: <a href="#m5-2">5.2 Quantum mechanical calculations: Schrödinger equation, methods and basis sets</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>$\Delta E = (2^2 - 1^2)\frac{h^2}{8mL^2} = \frac{3h^2}{8mL^2}$.</li><li>$= \frac{3 \times (6.626 \times 10^{-34})^2}{8 \times 9.109 \times 10^{-31} \times (10^{-9})^2} = 1.81 \times 10^{-19}$ J.</li><li>In eV: $1.81 \times 10^{-19} / 1.602 \times 10^{-19} = 1.13$ eV.</li><li>$\lambda = 1240 / 1.13 \approx 1099$ nm.</li><li>$\Delta E \propto 1/L^2$: a longer conjugated chain lowers the gap and shifts absorption to longer wavelength (a red shift), as in your UV-Vis lessons.</li></ol><p class="ans">Answer: ΔE ≈ 1.13 eV, λ ≈ 1100 nm. A longer box gives a smaller gap and a longer wavelength.</p></div></div></div>
<div class="box note"><p class="t">Next step</p><p>Do the quiz below, then try the exam questions with a timer: about 1.5 minutes per mark, as in your CATs. They also appear in the Practice centre under the lessons they test.</p></div>
`,
  quiz: [
 {
  "q": "For a reversible isothermal expansion of an ideal gas,",
  "o": [
   "q = 0 and ΔU = w",
   "w = 0 and ΔU = q",
   "ΔU = 0 and q = −w",
   "ΔS = 0"
  ],
  "a": 2,
  "w": "U depends only on T for an ideal gas, so ΔU = 0 and the heat absorbed equals the work done."
 },
 {
  "q": "1 mol of a monatomic gas at 300 K doubles its volume reversibly and adiabatically. T₂ is about",
  "o": [
   "189 K",
   "300 K",
   "238 K",
   "150 K"
  ],
  "a": 0,
  "w": "T₂ = 300 × (1/2)^(2/3)."
 },
 {
  "q": "ΔH = +178 kJ mol⁻¹ and ΔS = +160 J K⁻¹ mol⁻¹. The reaction is spontaneous above",
  "o": [
   "1113 K",
   "298 K",
   "1.11 K",
   "178 K"
  ],
  "a": 0,
  "w": "T = ΔH/ΔS = 178 000 / 160."
 },
 {
  "q": "A first-order reaction with t½ = 30 min reaches 90% completion in about",
  "o": [
   "100 min",
   "45 min",
   "60 min",
   "270 min"
  ],
  "a": 0,
  "w": "3.32 half-lives: 3.32 × 30 ≈ 100 min."
 },
 {
  "q": "k doubles between 300 K and 310 K. Eₐ is about",
  "o": [
   "0.69 kJ mol⁻¹",
   "540 kJ mol⁻¹",
   "54 kJ mol⁻¹",
   "5.4 kJ mol⁻¹"
  ],
  "a": 2,
  "w": "Eₐ = R ln 2 / (1/300 − 1/310) ≈ 53.6 kJ mol⁻¹."
 },
 {
  "q": "For the Daniell cell with [Zn²⁺] = 0.1 M and [Cu²⁺] = 0.001 M (E° = 1.10 V), E is",
  "o": [
   "1.159 V",
   "0.982 V",
   "1.041 V",
   "1.10 V"
  ],
  "a": 2,
  "w": "Q = 100, so E = 1.10 − 0.02955 × 2."
 },
 {
  "q": "A band gap of 1.12 eV absorbs light up to about",
  "o": [
   "1107 nm",
   "1240 nm",
   "557 nm",
   "887 nm"
  ],
  "a": 0,
  "w": "λ = 1240 / 1.12."
 },
 {
  "q": "A = 0.45 corresponds to a transmittance of about",
  "o": [
   "35%",
   "45%",
   "55%",
   "2.8%"
  ],
  "a": 0,
  "w": "T = 10^(−0.45) = 0.355."
 },
 {
  "q": "In the Scherrer equation, the peak width β must be in",
  "o": [
   "radians",
   "degrees",
   "Å",
   "2θ degrees"
  ],
  "a": 0,
  "w": "Using degrees makes the size about 57 times too small."
 },
 {
  "q": "Which oxygen species is diamagnetic?",
  "o": [
   "O₂",
   "O₂⁻",
   "O₂²⁻",
   "O₂⁺"
  ],
  "a": 2,
  "w": "O₂²⁻ fills both π* orbitals, so all electrons are paired."
 }
],
  exam: [
 {
  "q": "2 mol of an ideal gas expands from 10 L to 20 L at 300 K (a) reversibly (b) against a constant external pressure equal to the final pressure. Find w, q, ΔU and ΔS of the gas in each case, and explain why ΔS is the same. (8 marks)",
  "m": 8,
  "ans": "<p>(a) w = −2.303nRT log 2 = −3458 J, q = +3458 J, ΔU = 0, ΔS = 11.53 J K⁻¹.</p><p>(b) P_ext = nRT/V₂ = 2 × 8.314 × 300 / 0.020 m³ = 249 420 Pa. w = −P_ext ΔV = −249 420 × 0.010 = −2494 J; q = +2494 J; ΔU = 0.</p><p>ΔS of the gas is 11.53 J K⁻¹ in both, because S is a state function and the start and end states are the same. Only q and w (path functions) change.</p>"
 },
 {
  "q": "For Zn|Zn²⁺(0.1 M)‖Cu²⁺(0.001 M)|Cu, E° = 1.10 V: write the cell reaction and calculate E, ΔG and K at 298 K. (6 marks)",
  "m": 6,
  "ans": "<p>Zn + Cu²⁺ → Zn²⁺ + Cu, n = 2, Q = 100.</p><p>E = 1.10 − (0.0591/2) log 100 = 1.041 V. ΔG = −2 × 96 485 × 1.041 ≈ −200.9 kJ mol⁻¹. log K = 2 × 1.10 / 0.0591 = 37.2, K ≈ 1.7 × 10³⁷.</p>"
 },
 {
  "q": "A rate constant doubles between 300 K and 310 K. Find Eₐ. By what factor does k increase between 300 K and 320 K? (6 marks)",
  "m": 6,
  "ans": "<p>Eₐ = 2.303R log 2 / (1/300 − 1/310) ≈ 53.6 kJ mol⁻¹.</p><p>For 320 K: log(k₂/k₁) = 53 600 / (2.303 × 8.314) × (1/300 − 1/320) = 2799 × 2.083 × 10⁻⁴ = 0.583, so k₂/k₁ ≈ 3.83.</p>"
 },
 {
  "q": "Cu Kα (1.5406 Å) gives a first-order peak at 2θ = 38.2° with FWHM 0.40°. Find d and the crystallite size (K = 0.9). (6 marks)",
  "m": 6,
  "ans": "<p>d = 1.5406 / (2 sin 19.1°) = 2.354 Å.</p><p>β = 0.40° = 6.98 × 10⁻³ rad. τ = 0.9 × 1.5406 / (6.98 × 10⁻³ × cos 19.1°) ≈ 210 Å = 21 nm.</p>"
 },
 {
  "q": "Draw the MO energy diagram of O₂ and use it to explain its paramagnetism. Find the bond orders of O₂⁺, O₂⁻ and O₂²⁻ and rank all four species by bond energy. (8 marks)",
  "m": 8,
  "ans": "<p>Valence order for O₂: σ2s² σ*2s² σ2p² π2p⁴ π*2p² (σ2p lies below π2p for O₂ and F₂). The two π* electrons sit in different degenerate orbitals with parallel spins (Hund's rule), so O₂ is paramagnetic.</p><p>Bond orders: O₂⁺ 2.5, O₂ 2, O₂⁻ 1.5, O₂²⁻ 1. Bond energy: O₂⁺ &gt; O₂ &gt; O₂⁻ &gt; O₂²⁻ (bond length is the reverse).</p>"
 }
]
});
